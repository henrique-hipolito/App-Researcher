// Junta exports/coleta.json.gz ao banco local. Avaliações já existentes são mantidas; detalhes são atualizados.
// Uso: npm run import
import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { openDb } from './db.js';

const data = JSON.parse(gunzipSync(readFileSync('exports/coleta.json.gz')));
const db = openDb();
const insert = (table, rows, verb) => {
  if (!rows.length) return 0;
  const cols = Object.keys(rows[0]);
  const stmt = db.prepare(`INSERT OR ${verb} INTO ${table} (${cols.join(', ')}) VALUES (${cols.map(() => '?').join(', ')})`);
  let n = 0;
  for (const r of rows) n += Number(stmt.run(...cols.map((c) => r[c])).changes);
  return n;
};
db.exec('BEGIN');
const nr = insert('reviews', data.reviews, 'IGNORE');
insert('theme_apps', data.theme_apps, 'IGNORE');
insert('selected_apps', data.selected_apps ?? [], 'REPLACE');
insert('review_fetches', data.review_fetches ?? [], 'REPLACE');
insert('review_groups', data.review_groups ?? [], 'REPLACE');
insert('llm_batches', data.llm_batches ?? [], 'IGNORE');
insert('app_details', data.app_details, 'REPLACE');
db.exec('COMMIT');
console.log(`Exportação de ${data.exported_at}: ${nr} avaliações novas de ${data.reviews.length}.`);
