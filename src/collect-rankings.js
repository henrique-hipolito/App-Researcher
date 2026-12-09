// Coleta os rankings (grátis, pagos, maior faturamento) por país e categoria.
// Uso: npm run rankings
import { COUNTRIES, GENRES, LISTS, LIMIT } from './config.js';
import { getJson, rankingUrl, parseRankingEntry } from './apple.js';
import { openDb } from './db.js';

const db = openDb();
const now = () => new Date().toISOString();
const runId = Number(db.prepare('INSERT INTO runs (kind, started_at) VALUES (?, ?)').run('rankings', now()).lastInsertRowid);

const insert = db.prepare(`
  INSERT INTO rankings (run_id, collected_at, country, genre_id, list, position, app_id, name, artist, price, currency, category, release_date)
  VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`);

const failures = [];
for (const country of COUNTRIES) {
  for (const [genreId, genreName] of Object.entries(GENRES)) {
    for (const [listKey, listFeed] of Object.entries(LISTS)) {
      const label = `${country} · ${genreName} · ${listKey}`;
      try {
        const json = await getJson(rankingUrl(country, listFeed, genreId, LIMIT));
        const entries = [].concat(json.feed?.entry ?? []);
        const at = now();
        db.exec('BEGIN');
        entries.forEach((e, i) => {
          const r = parseRankingEntry(e, i + 1);
          insert.run(runId, at, country, Number(genreId), listKey, r.position, r.appId, r.name, r.artist, r.price, r.currency, r.category, r.releaseDate);
        });
        db.exec('COMMIT');
        console.log(`ok   ${label}: ${entries.length} apps`);
      } catch (err) {
        failures.push(label);
        console.error(`erro ${label}: ${err.message}`);
      }
    }
  }
}

db.prepare('UPDATE runs SET finished_at = ?, notes = ? WHERE id = ?')
  .run(now(), failures.length ? `falhas: ${failures.join('; ')}` : null, runId);
console.log(`\nColeta #${runId} concluída. ${failures.length} falha(s).`);
