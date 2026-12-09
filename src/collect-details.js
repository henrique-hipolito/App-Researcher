// Busca os detalhes (lookup) de todos os apps da última coleta de rankings, nos EUA e no Brasil.
// Uso: npm run details
import { COUNTRIES } from './config.js';
import { getJson, lookupUrl, parseLookupResult } from './apple.js';
import { openDb, latestRunId, saveDetails } from './db.js';

const BATCH = 150;
const db = openDb();
const runId = latestRunId(db, 'rankings');
if (!runId) {
  console.error('Nenhuma coleta de rankings concluída. Rode: npm run rankings');
  process.exit(1);
}

const ids = db.prepare('SELECT DISTINCT app_id FROM rankings WHERE run_id = ?').all(runId).map((r) => r.app_id);
console.log(`${ids.length} apps distintos na coleta #${runId}.`);

for (const country of COUNTRIES) {
  let found = 0;
  for (let i = 0; i < ids.length; i += BATCH) {
    const batch = ids.slice(i, i + BATCH);
    const json = await getJson(lookupUrl(batch, country));
    const byId = new Map(json.results.filter((r) => r.trackId).map((r) => [String(r.trackId), parseLookupResult(r)]));
    db.exec('BEGIN');
    for (const id of batch) {
      const d = byId.get(id);
      if (d) found++;
      saveDetails(db, id, country, d ?? null);
    }
    db.exec('COMMIT');
    process.stdout.write(`\r${country}: ${Math.min(i + BATCH, ids.length)}/${ids.length}`);
  }
  console.log(`\n${country}: ${found} de ${ids.length} disponíveis na loja.`);
}
