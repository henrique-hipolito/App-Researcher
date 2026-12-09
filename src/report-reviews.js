// Resumo das avaliações coletadas por tema, com as reclamações (1 a 3 estrelas) mais votadas de cada app.
// O agrupamento das reclamações por tema fica para a etapa com modelo de linguagem.
// Uso: npm run report:reviews [-- --samples 5]
import { mkdirSync, writeFileSync } from 'node:fs';
import { THEMES } from './themes.js';
import { openDb } from './db.js';

const i = process.argv.indexOf('--samples');
const SAMPLES = i > -1 ? Number(process.argv[i + 1]) : 5;

const db = openDb();
const stats = db.prepare(`
  SELECT count(*) AS n, sum(rating <= 3) AS low, round(avg(rating), 2) AS avg, min(updated) AS first, max(updated) AS last
  FROM reviews WHERE app_id = ? AND country = ?`);
const details = db.prepare('SELECT * FROM app_details WHERE app_id = ? AND country = ?');
const samples = db.prepare(`
  SELECT rating, title, content, updated, vote_sum FROM reviews
  WHERE app_id = ? AND country = ? AND rating <= 3
  ORDER BY vote_sum DESC, length(content) DESC LIMIT ?`);

const esc = (s) => String(s ?? '').replace(/\|/g, '/').replace(/\s+/g, ' ').trim();
const cut = (s, n) => (s.length > n ? s.slice(0, n - 1) + '…' : s);
const num = (n) => (n == null ? '-' : n.toLocaleString('pt-BR'));

const today = new Date().toISOString().slice(0, 10);
const out = ['# Avaliações por tema', '', `Gerado em ${today}. Fonte: feed RSS de avaliações da App Store (até 500 mais recentes por app e país).`, ''];
const body = [];

for (const [theme, { label, apps }] of Object.entries(THEMES)) {
  out.push(`## ${label}`, '', '| App | País | Notas na loja | Média na loja | Coletadas | % 1–3★ | Período |', '|---|---|---:|---:|---:|---:|---|');
  body.push(`## ${label}: reclamações mais votadas`, '');
  for (const [id, name] of Object.entries(apps)) {
    for (const country of ['br', 'us']) {
      const d = details.get(id, country);
      const s = stats.get(id, country);
      if (!d?.exists_in_store) continue;
      const pct = s.n ? Math.round((100 * s.low) / s.n) + '%' : '-';
      const period = s.n ? `${s.first.slice(0, 10)} a ${s.last.slice(0, 10)}` : '-';
      out.push(`| ${esc(name)} | ${country.toUpperCase()} | ${num(d.rating_count)} | ${d.avg_rating?.toFixed(1) ?? '-'} | ${num(s.n)} | ${pct} | ${period} |`);
      const rows = s.n ? samples.all(id, country, SAMPLES) : [];
      if (rows.length) {
        body.push(`### ${esc(name)} (${country.toUpperCase()})`, '');
        for (const r of rows) body.push(`- ${r.rating}★ **${cut(esc(r.title), 80)}**: ${cut(esc(r.content), 300)}`);
        body.push('');
      }
    }
  }
  out.push('');
}

const text = [...out, ...body].join('\n');
mkdirSync('reports', { recursive: true });
const file = `reports/reviews-${today}.md`;
writeFileSync(file, text);
console.log(text);
console.error(`\nRelatório salvo em ${file}`);
