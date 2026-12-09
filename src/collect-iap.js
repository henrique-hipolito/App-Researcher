// Verifica compras dentro do app pela página pública, uma requisição por app.
// Por padrão cobre o top N de cada lista e categoria no Brasil e o top N de maior faturamento nos EUA.
// Uso: npm run iap [-- --top 20]
import { appPageUrl, getText, parseHasIap } from './apple.js';
import { openDb, latestRunId } from './db.js';

const topArg = process.argv.indexOf('--top');
const TOP = topArg > -1 ? Number(process.argv[topArg + 1]) : 20;

const db = openDb();
const runId = latestRunId(db, 'rankings');
const targets = db.prepare(`
  SELECT DISTINCT app_id, country FROM rankings
  WHERE run_id = ? AND position <= ? AND (country = 'br' OR list = 'grossing')
    AND NOT EXISTS (SELECT 1 FROM app_iap i WHERE i.app_id = rankings.app_id AND i.country = rankings.country)`).all(runId, TOP);
console.log(`${targets.length} páginas para verificar.`);

const upsert = db.prepare(`
  INSERT INTO app_iap (app_id, country, fetched_at, has_iap) VALUES (?, ?, ?, ?)
  ON CONFLICT (app_id, country) DO UPDATE SET fetched_at = excluded.fetched_at, has_iap = excluded.has_iap`);

let n = 0;
for (const t of targets) {
  let has = null;
  try {
    has = parseHasIap(await getText(appPageUrl(t.app_id, t.country)));
  } catch (err) {
    console.error(`\nerro ${t.country}/${t.app_id}: ${err.message}`);
  }
  upsert.run(t.app_id, t.country, new Date().toISOString(), has === null ? null : has ? 1 : 0);
  process.stdout.write(`\r${++n}/${targets.length}`);
}
console.log('\nPronto.');
