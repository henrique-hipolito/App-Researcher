// Exporta avaliações, detalhes e temas para exports/coleta.json.gz, um arquivo que vai para o Git.
// Assim os dados coletados num computador chegam a qualquer outro com um git pull.
// Uso: npm run export
import { mkdirSync, writeFileSync } from 'node:fs';
import { gzipSync } from 'node:zlib';
import { openDb } from './db.js';

const db = openDb();
const data = {
  exported_at: new Date().toISOString(),
  reviews: db.prepare('SELECT * FROM reviews').all(),
  theme_apps: db.prepare('SELECT * FROM theme_apps').all(),
  app_details: db.prepare('SELECT * FROM app_details WHERE app_id IN (SELECT app_id FROM theme_apps)').all(),
};
mkdirSync('exports', { recursive: true });
const buf = gzipSync(JSON.stringify(data));
writeFileSync('exports/coleta.json.gz', buf);
console.log(`exports/coleta.json.gz: ${data.reviews.length} avaliações, ${data.app_details.length} detalhes (${(buf.length / 1e6).toFixed(1)} MB)`);
console.log('Agora rode: git add exports && git commit -m "Atualiza coleta" && git push');
