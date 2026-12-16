// Coleta até 500 avaliações recentes por app e país, para os apps de selected_apps (npm run select e npm run competitors).
// Primeiro o país principal de todos os apps, depois o outro. Retomável: pode parar com Ctrl+C e rodar de novo.
// Só coleta num país se a loja dele tiver pelo menos MIN_RATINGS_TO_COLLECT avaliações.
// Uso: npm run reviews [-- --max 50]   (--max: quantos apps e países coletar nesta rodada)
//      npm run reviews -- --themes     (lista antiga, de src/themes.js)
import { COUNTRIES } from './config.js';
import { THEMES, MIN_RATINGS_TO_COLLECT } from './themes.js';
import { getJson, lookupUrl, parseLookupResult, reviewsUrl, parseReviews } from './apple.js';
import { openDb, saveDetails } from './db.js';

const MAX_PAGES = 10;
const DONE_AT = 450; // com isso já coletado, o app/país é considerado completo e é pulado
const EMPTY_RETRIES = 2; // o feed às vezes devolve lista vazia; tenta de novo antes de desistir
const STOP_AFTER_EMPTY = 5; // tantos apps seguidos sem nada indicam bloqueio do feed
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const maxArg = process.argv.indexOf('--max');
const MAX = maxArg > -1 ? Number(process.argv[maxArg + 1]) : Infinity;

const db = openDb();
const countReviews = db.prepare('SELECT count(*) AS n FROM reviews WHERE app_id = ? AND country = ?');
const lastFetch = db.prepare('SELECT max(finished_at) AS at FROM review_fetches WHERE app_id = ? AND country = ?');
const markDone = db.prepare('INSERT OR REPLACE INTO review_fetches (app_id, country, finished_at, total) VALUES (?, ?, ?, ?)');
const upsertReview = db.prepare(`
  INSERT INTO reviews (review_id, app_id, country, fetched_at, rating, title, content, version, updated, vote_sum, vote_count, author)
  VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  ON CONFLICT (review_id, country) DO UPDATE SET fetched_at = excluded.fetched_at, vote_sum = excluded.vote_sum, vote_count = excluded.vote_count`);

// Fila: [id, nome, país], com o país principal de cada app antes.
let queue;
if (process.argv.includes('--themes')) {
  const insertTheme = db.prepare('INSERT OR REPLACE INTO theme_apps (theme, app_id, label) VALUES (?, ?, ?)');
  queue = Object.entries(THEMES).flatMap(([theme, { apps }]) => Object.entries(apps).map(([id, name]) => {
    insertTheme.run(theme, id, name);
    return { id, name, main: 'br' };
  }));
} else {
  queue = db.prepare('SELECT app_id AS id, name, main_country AS main FROM selected_apps ORDER BY score DESC').all();
  if (!queue.length) {
    console.error('Nenhum app selecionado. Rode: npm run select e npm run competitors');
    process.exit(1);
  }
}
const jobs = [
  ...queue.map((q) => ({ ...q, country: q.main })),
  ...COUNTRIES.flatMap((c) => queue.filter((q) => q.main !== c).map((q) => ({ ...q, country: c }))),
];

// Atualiza os detalhes em lote, uma vez por rodada.
const details = new Map();
for (const country of COUNTRIES) {
  for (let i = 0; i < queue.length; i += 150) {
    const batch = queue.slice(i, i + 150).map((q) => q.id);
    const json = await getJson(lookupUrl(batch, country));
    const found = new Map(json.results.filter((r) => r.trackId).map((r) => [String(r.trackId), parseLookupResult(r)]));
    for (const id of batch) {
      saveDetails(db, id, country, found.get(id) ?? null);
      details.set(`${id} ${country}`, found.get(id) ?? null);
    }
  }
}

const isDone = ({ id, country }) => {
  const d = details.get(`${id} ${country}`);
  if (!d || d.ratingCount < MIN_RATINGS_TO_COLLECT) return true;
  return Boolean(lastFetch.get(id, country).at) || countReviews.get(id, country).n >= DONE_AT;
};
const pending = jobs.filter((j) => !isDone(j));
console.log(`${queue.length} apps. Faltam ${pending.length} combinações de app e país.${pending.length > MAX ? ` Esta rodada: ${MAX}.` : ''}`);

let emptyInARow = 0;
let n = 0;
for (const { id, name, country } of pending.slice(0, MAX)) {
  const d = details.get(`${id} ${country}`);
  const tag = `[${++n}/${Math.min(pending.length, MAX)}] ${name} [${country}]`;
  let total = 0;
  let failed = false;
  for (let page = 1; page <= MAX_PAGES; page++) {
    let reviews = [];
    let end = false;
    for (let attempt = 0; attempt <= EMPTY_RETRIES && !reviews.length; attempt++) {
      if (attempt) await sleep(15000 * attempt);
      try {
        reviews = parseReviews(await getJson(reviewsUrl(id, country, page), { retries: 2 }));
      } catch (err) {
        end = true;
        if (!String(err.message).includes('HTTP 400')) {
          failed = true;
          console.error(`erro ${tag} página ${page}: ${err.message}`);
        }
        break;
      }
    }
    if (end || !reviews.length) break;
    const at = new Date().toISOString();
    db.exec('BEGIN');
    for (const r of reviews) {
      upsertReview.run(r.reviewId, id, country, at, r.rating, r.title, r.content, r.version, r.updated, r.voteSum, r.voteCount, r.author);
    }
    db.exec('COMMIT');
    total += reviews.length;
    if (reviews.length < 50) break;
  }
  if (total > 0) {
    emptyInARow = 0;
    // Terminou sem erro: não volta a este app, mesmo que a loja tenha poucas avaliações escritas.
    if (!failed) markDone.run(id, country, new Date().toISOString(), total);
    console.log(`${failed ? 'parc' : 'ok  '} ${tag}: ${total} avaliações (${d.ratingCount} notas na loja)`);
  } else {
    console.log(`VAZIO ${tag}: o feed não devolveu avaliações (${d.ratingCount} notas na loja)`);
    if (++emptyInARow >= STOP_AFTER_EMPTY) {
      console.error(`\n${STOP_AFTER_EMPTY} apps seguidos sem avaliações: o feed parece bloqueado. Espere algumas horas e rode de novo.`);
      process.exit(1);
    }
  }
}
console.log(`\nRodada concluída. Faltam ${jobs.filter((j) => !isDone(j)).length} combinações.`);
