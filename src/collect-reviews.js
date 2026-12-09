// Coleta até 500 avaliações recentes por app e país, para os apps de src/themes.js.
// Só coleta num país se a loja dele tiver pelo menos MIN_RATINGS_TO_COLLECT avaliações.
// Uso: npm run reviews [-- --theme calorias]
import { COUNTRIES } from './config.js';
import { THEMES, MIN_RATINGS_TO_COLLECT } from './themes.js';
import { getJson, lookupUrl, parseLookupResult, reviewsUrl, parseReviews } from './apple.js';
import { openDb, saveDetails } from './db.js';

const MAX_PAGES = 10;
const themeArg = process.argv.indexOf('--theme');
const only = themeArg > -1 ? process.argv[themeArg + 1] : null;

const db = openDb();
const insertTheme = db.prepare('INSERT OR REPLACE INTO theme_apps (theme, app_id, label) VALUES (?, ?, ?)');
const upsertReview = db.prepare(`
  INSERT INTO reviews (review_id, app_id, country, fetched_at, rating, title, content, version, updated, vote_sum, vote_count, author)
  VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  ON CONFLICT (review_id, country) DO UPDATE SET fetched_at = excluded.fetched_at, vote_sum = excluded.vote_sum, vote_count = excluded.vote_count`);

for (const [theme, { label, apps }] of Object.entries(THEMES)) {
  if (only && theme !== only) continue;
  console.log(`\n== ${label}`);
  const ids = Object.keys(apps);
  ids.forEach((id) => insertTheme.run(theme, id, apps[id]));

  for (const country of COUNTRIES) {
    const json = await getJson(lookupUrl(ids, country));
    const found = new Map(json.results.filter((r) => r.trackId).map((r) => [String(r.trackId), parseLookupResult(r)]));
    for (const id of ids) {
      const d = found.get(id) ?? null;
      saveDetails(db, id, country, d);
      const tag = `${apps[id]} [${country}]`;
      if (!d || d.ratingCount < MIN_RATINGS_TO_COLLECT) {
        console.log(`pula ${tag}: ${d ? `${d.ratingCount} avaliações` : 'indisponível'}`);
        continue;
      }
      let total = 0;
      for (let page = 1; page <= MAX_PAGES; page++) {
        let reviews;
        try {
          reviews = parseReviews(await getJson(reviewsUrl(id, country, page), { retries: 2 }));
        } catch (err) {
          if (!String(err.message).includes('HTTP 400')) console.error(`erro ${tag} página ${page}: ${err.message}`);
          break;
        }
        if (!reviews.length) break;
        const at = new Date().toISOString();
        db.exec('BEGIN');
        for (const r of reviews) {
          upsertReview.run(r.reviewId, id, country, at, r.rating, r.title, r.content, r.version, r.updated, r.voteSum, r.voteCount, r.author);
        }
        db.exec('COMMIT');
        total += reviews.length;
        if (reviews.length < 50) break;
      }
      if (total === 0) console.log(`VAZIO ${tag}: o feed não devolveu avaliações (${d.ratingCount} notas na loja)`);
      else console.log(`ok   ${tag}: ${total} avaliações (${d.ratingCount} notas na loja)`);
    }
  }
}
