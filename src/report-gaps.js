// Relatório de lacunas EUA x Brasil, a partir da última coleta de rankings e dos detalhes (lookup).
// Parte A: top de maior faturamento dos EUA e como cada app está no Brasil.
// Parte B: quem lidera cada categoria no Brasil (o concorrente local).
// Parte C: líderes brasileiros com nota baixa, candidatos à análise de reclamações.
// Uso: npm run report:gaps [-- --top 30]
import { mkdirSync, writeFileSync } from 'node:fs';
import { GENRES } from './config.js';
import { openDb, latestRunId } from './db.js';

const arg = (name, def) => {
  const i = process.argv.indexOf(name);
  return i > -1 ? Number(process.argv[i + 1]) : def;
};
const TOP_US = arg('--top', 30);
const TOP_BR = 10;

const db = openDb();
const runId = latestRunId(db, 'rankings');
const run = db.prepare('SELECT * FROM runs WHERE id = ?').get(runId);

const details = db.prepare('SELECT * FROM app_details WHERE app_id = ? AND country = ?');
const iap = db.prepare('SELECT has_iap FROM app_iap WHERE app_id = ? AND country = ?');
const bestPos = db.prepare(`
  SELECT r.list, r.position, r.genre_id FROM rankings r
  WHERE r.run_id = ? AND r.country = ? AND r.app_id = ?
  ORDER BY r.position LIMIT 1`);
const topList = db.prepare(`
  SELECT position, app_id, name FROM rankings
  WHERE run_id = ? AND country = ? AND genre_id = ? AND list = ? AND position <= ?
  ORDER BY position`);

const esc = (s) => String(s ?? '').replace(/\|/g, '/');
const num = (n) => (n == null ? '-' : n.toLocaleString('pt-BR'));
const stars = (n) => (n == null || n === 0 ? '-' : n.toFixed(1));
const yesNo = (v) => (v == null ? '?' : v ? 'sim' : 'não');
const posLabel = (p) => (p ? `${p.list} #${p.position}${p.genre_id ? ` (${GENRES[p.genre_id] ?? p.genre_id})` : ''}` : '-');

// Classifica a situação do app no Brasil.
function brStatus(br, brPos) {
  if (!br || !br.exists_in_store) return 'indisponível no BR';
  if (!br.has_portuguese) return brPos ? 'sem português, mas ranqueia' : 'sem português';
  return brPos ? 'presente' : 'em português, fora dos rankings';
}

const out = [
  '# Lacunas EUA x Brasil',
  '',
  `Coleta #${runId} (${run.started_at.slice(0, 10)}). Fontes: feed RSS de rankings, iTunes Lookup e página pública da App Store.`,
  '',
  'Como ler:',
  '- **Razão EUA/BR**: avaliações nos EUA divididas pelas do Brasil. Apps em inglês acumulam naturalmente mais avaliações; só uma razão muito alta (centenas) indica uso baixo no Brasil.',
  `- **Melhor posição no BR**: a melhor posição em qualquer lista e categoria coletada (top 100 de ${Object.keys(GENRES).length} categorias).`,
  '- **Português**: idiomas declarados pelo desenvolvedor na loja.',
  '',
];

const statusCount = {};
const partA = [];
for (const [genreId, genreName] of Object.entries(GENRES)) {
  partA.push(`### ${genreName}`, '', '| # EUA | App | Aval. EUA | Nota EUA | Aval. BR | Razão EUA/BR | Português | Melhor posição no BR | Situação |', '|---:|---|---:|---:|---:|---:|---|---|---|');
  for (const r of topList.all(runId, 'us', Number(genreId), 'grossing', TOP_US)) {
    const us = details.get(r.app_id, 'us');
    const br = details.get(r.app_id, 'br');
    const p = bestPos.get(runId, 'br', r.app_id);
    const st = brStatus(br, p);
    statusCount[st] = (statusCount[st] ?? 0) + 1;
    const ratio = br?.rating_count ? Math.round((us?.rating_count ?? 0) / br.rating_count) : null;
    partA.push(`| ${r.position} | ${esc(r.name)} | ${num(us?.rating_count)} | ${stars(us?.avg_rating)} | ${num(br?.rating_count)} | ${ratio == null ? '-' : ratio + 'x'} | ${br?.exists_in_store ? yesNo(br.has_portuguese) : '-'} | ${posLabel(p)} | ${st} |`);
  }
  partA.push('');
}

out.push('## Resumo da parte A', '', '| Situação no Brasil | Apps |', '|---|---:|',
  ...Object.entries(statusCount).sort((a, b) => b[1] - a[1]).map(([k, v]) => `| ${k} | ${v} |`), '');
out.push(`## A. Top ${TOP_US} de maior faturamento nos EUA, situação no Brasil`, '', ...partA);

out.push(`## B. Líderes no Brasil (top ${TOP_BR} de maior faturamento e de grátis)`, '');
const weak = [];
for (const [genreId, genreName] of Object.entries(GENRES)) {
  out.push(`### ${genreName}`, '', '| Lista | # BR | App | Aval. BR | Nota BR | Português | Compras no app | Posição nos EUA |', '|---|---:|---|---:|---:|---|---|---|');
  for (const list of ['grossing', 'free']) {
    for (const r of topList.all(runId, 'br', Number(genreId), list, TOP_BR)) {
      const br = details.get(r.app_id, 'br');
      const usPos = bestPos.get(runId, 'us', r.app_id);
      const i = iap.get(r.app_id, 'br');
      out.push(`| ${list} | ${r.position} | ${esc(r.name)} | ${num(br?.rating_count)} | ${stars(br?.avg_rating)} | ${yesNo(br?.has_portuguese)} | ${yesNo(i?.has_iap)} | ${posLabel(usPos)} |`);
    }
  }
  out.push('');
}

// C. Apps no top 20 brasileiro (qualquer lista) com nota abaixo de 4,2 e pelo menos 500 avaliações.
const weakRows = db.prepare(`
  SELECT r.genre_id, r.app_id, min(r.position) AS best, group_concat(DISTINCT r.list) AS lists,
         d.name, d.rating_count, d.avg_rating
  FROM rankings r JOIN app_details d ON d.app_id = r.app_id AND d.country = 'br'
  WHERE r.run_id = ? AND r.country = 'br' AND r.position <= 20 AND d.avg_rating < 4.2 AND d.rating_count >= 500
  GROUP BY r.genre_id, r.app_id
  ORDER BY d.avg_rating`).all(runId);
out.push('## C. Populares no Brasil com nota baixa (top 20, nota < 4,2, 500+ avaliações)', '',
  'Candidatos a ter as avaliações analisadas na Frente A.', '',
  '| Categoria | App | Melhor posição | Listas | Aval. BR | Nota BR |', '|---|---|---:|---|---:|---:|',
  ...weakRows.map((w) => `| ${GENRES[w.genre_id]} | ${esc(w.name)} | ${w.best} | ${w.lists} | ${num(w.rating_count)} | ${stars(w.avg_rating)} |`), '');

const text = out.join('\n');
mkdirSync('reports', { recursive: true });
const file = `reports/gaps-${run.started_at.slice(0, 10)}.md`;
writeFileSync(file, text);
console.log(text);
console.error(`\nRelatório salvo em ${file}`);
