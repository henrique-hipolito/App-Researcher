// Compara EUA x Brasil na última coleta de rankings.
// Para cada categoria, lista os apps do top de maior faturamento dos EUA
// e mostra onde (ou se) aparecem nos rankings brasileiros da mesma categoria.
// Uso: npm run report:rankings [-- --top 50]
import { mkdirSync, writeFileSync } from 'node:fs';
import { GENRES } from './config.js';
import { openDb, latestRunId } from './db.js';

const topArg = process.argv.indexOf('--top');
const TOP = topArg > -1 ? Number(process.argv[topArg + 1]) : 50;

const db = openDb();
const runId = latestRunId(db, 'rankings');
if (!runId) {
  console.error('Nenhuma coleta de rankings concluída. Rode: npm run rankings');
  process.exit(1);
}
const run = db.prepare('SELECT * FROM runs WHERE id = ?').get(runId);

const pos = db.prepare(`
  SELECT list, position FROM rankings
  WHERE run_id = ? AND country = ? AND genre_id = ? AND app_id = ?`);
const usGrossing = db.prepare(`
  SELECT position, app_id, name, artist FROM rankings
  WHERE run_id = ? AND country = 'us' AND genre_id = ? AND list = 'grossing' AND position <= ?
  ORDER BY position`);

const fmt = (rows) => {
  const m = Object.fromEntries(rows.map((r) => [r.list, r.position]));
  return ['grossing', 'free', 'paid'].map((l) => (m[l] ? `${l} #${m[l]}` : null)).filter(Boolean).join(', ');
};

const lines = [
  `# Rankings EUA x Brasil`,
  ``,
  `Coleta #${runId} (${run.started_at.slice(0, 10)}). Top ${TOP} de maior faturamento nos EUA, por categoria.`,
  `"Ausente" = fora do top 100 brasileiro de grátis, pagos e maior faturamento da mesma categoria.`,
  `Atenção: o app pode existir no Brasil em outra categoria ou abaixo do top 100.`,
  ``,
];
const summary = [];

for (const [genreId, genreName] of Object.entries(GENRES)) {
  const rows = usGrossing.all(runId, Number(genreId), TOP);
  let absent = 0;
  const table = [
    `| # EUA | App | Desenvolvedor | EUA (outras listas) | Brasil |`,
    `|---:|---|---|---|---|`,
  ];
  for (const r of rows) {
    const us = fmt(pos.all(runId, 'us', Number(genreId), r.app_id).filter((x) => x.list !== 'grossing'));
    const br = fmt(pos.all(runId, 'br', Number(genreId), r.app_id));
    if (!br) absent++;
    table.push(`| ${r.position} | ${r.name.replace(/\|/g, '/')} | ${(r.artist ?? '').replace(/\|/g, '/')} | ${us || '-'} | ${br || '**ausente**'} |`);
  }
  summary.push(`| ${genreName} | ${rows.length} | ${absent} |`);
  lines.push(`## ${genreName}`, ``, `${absent} de ${rows.length} ausentes no Brasil.`, ``, ...table, ``);
}

lines.splice(6, 0, `| Categoria | Apps analisados | Ausentes no BR |`, `|---|---:|---:|`, ...summary, ``);

const out = lines.join('\n');
mkdirSync('reports', { recursive: true });
const file = `reports/rankings-${run.started_at.slice(0, 10)}.md`;
writeFileSync(file, out);
console.log(out);
console.error(`\nRelatório salvo em ${file}`);
