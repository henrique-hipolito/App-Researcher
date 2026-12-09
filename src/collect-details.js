// Busca os detalhes (lookup) de todos os apps da última coleta de rankings, nos EUA e no Brasil.
// Uso: npm run details
import { COUNTRIES } from './config.js';
import { getJson, lookupUrl, parseLookupResult } from './apple.js';
import { openDb, latestRunId } from './db.js';

const BATCH = 150;
const db = openDb();
const runId = latestRunId(db, 'rankings');
if (!runId) {
  console.error('Nenhuma coleta de rankings concluída. Rode: npm run rankings');
  process.exit(1);
}

const ids = db.prepare('SELECT DISTINCT app_id FROM rankings WHERE run_id = ?').all(runId).map((r) => r.app_id);
console.log(`${ids.length} apps distintos na coleta #${runId}.`);

const upsert = db.prepare(`
  INSERT INTO app_details (app_id, country, fetched_at, exists_in_store, name, artist, primary_genre, genres, price, formatted_price,
    rating_count, avg_rating, languages, has_portuguese, release_date, version_date, url, description)
  VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  ON CONFLICT (app_id, country) DO UPDATE SET
    fetched_at = excluded.fetched_at, exists_in_store = excluded.exists_in_store, name = excluded.name, artist = excluded.artist,
    primary_genre = excluded.primary_genre, genres = excluded.genres, price = excluded.price, formatted_price = excluded.formatted_price,
    rating_count = excluded.rating_count, avg_rating = excluded.avg_rating, languages = excluded.languages,
    has_portuguese = excluded.has_portuguese, release_date = excluded.release_date, version_date = excluded.version_date,
    url = excluded.url, description = excluded.description`);

for (const country of COUNTRIES) {
  let found = 0;
  for (let i = 0; i < ids.length; i += BATCH) {
    const batch = ids.slice(i, i + BATCH);
    const json = await getJson(lookupUrl(batch, country));
    const at = new Date().toISOString();
    const byId = new Map(json.results.filter((r) => r.trackId).map((r) => [String(r.trackId), parseLookupResult(r)]));
    db.exec('BEGIN');
    for (const id of batch) {
      const d = byId.get(id);
      if (d) {
        found++;
        upsert.run(id, country, at, 1, d.name, d.artist, d.primaryGenre, d.genres, d.price, d.formattedPrice, d.ratingCount,
          d.avgRating, d.languages, d.hasPortuguese ? 1 : 0, d.releaseDate, d.versionDate, d.url, d.description);
      } else {
        upsert.run(id, country, at, 0, null, null, null, null, null, null, null, null, null, null, null, null, null, null);
      }
    }
    db.exec('COMMIT');
    process.stdout.write(`\r${country}: ${Math.min(i + BATCH, ids.length)}/${ids.length}`);
  }
  console.log(`\n${country}: ${found} de ${ids.length} disponíveis na loja.`);
}
