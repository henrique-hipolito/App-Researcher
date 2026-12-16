// Procura, na loja brasileira, quem já atende cada necessidade da Frente C (src/needs.js).
// Até PER_NEED apps por necessidade entram na lista de coleta de avaliações, com source = 'busca'.
// Uso: npm run competitors   (a Search API tolera cerca de 20 chamadas por minuto: use REQUEST_DELAY_MS=3500)
import { mkdirSync, writeFileSync } from 'node:fs';
import { getJson, lookupUrl, parseLookupResult, searchUrl } from './apple.js';
import { openDb, saveDetails } from './db.js';
import { NEEDS } from './needs.js';
import { GIANTS } from './selection-rules.js';

const PER_NEED = 2;
const MIN_RATINGS = 100;
const db = openDb();
const at = new Date().toISOString();
const insResult = db.prepare('INSERT OR REPLACE INTO search_results (need, term, country, position, app_id, relevant, fetched_at) VALUES (?, ?, ?, ?, ?, ?, ?)');
const clearTerm = db.prepare("DELETE FROM search_results WHERE term = ? AND country = 'br'");

// 1. Busca.
const found = new Map(); // necessidade → Map(id → detalhes BR)
const failures = [];
for (const [need, { terms, match, games }] of Object.entries(NEEDS)) {
  const hits = new Map();
  for (const term of terms) {
    try {
      const results = (await getJson(searchUrl(term, 'br'))).results.filter((r) => r.trackId).map(parseLookupResult);
      clearTerm.run(term);
      results.forEach((d, i) => {
        const game = !games && /\b(Games|Jogos)\b/.test(d.genres);
        const relevant = !game && !GIANTS.test(d.artist) && match.test(`${d.name} ${(d.description ?? '').slice(0, 250)}`);
        insResult.run(need, term, 'br', i + 1, d.appId, relevant ? 1 : 0, at);
        saveDetails(db, d.appId, 'br', d);
        if (relevant) hits.set(d.appId, d);
      });
    } catch (err) {
      failures.push(term);
      console.error(`erro "${term}": ${err.message}`);
    }
  }
  found.set(need, hits);
  console.log(`${need}: ${hits.size} relevantes`);
}

// 2. Avaliações nos EUA, para separar produto brasileiro de app estrangeiro traduzido.
const ids = [...new Set([...found.values()].flatMap((m) => [...m.keys()]))];
const us = new Map();
for (let i = 0; i < ids.length; i += 150) {
  const batch = ids.slice(i, i + 150);
  const json = await getJson(lookupUrl(batch, 'us'));
  const got = new Map(json.results.filter((r) => r.trackId).map((r) => [String(r.trackId), parseLookupResult(r)]));
  for (const id of batch) {
    saveDetails(db, id, 'us', got.get(id) ?? null);
    us.set(id, got.get(id)?.ratingCount ?? 0);
  }
}

// 3. Escolha e relatório.
const esc = (s) => String(s ?? '').replace(/\|/g, '/');
const num = (n) => n.toLocaleString('pt-BR');
db.exec("BEGIN; DELETE FROM selected_apps WHERE source = 'busca'");
const ins = db.prepare("INSERT OR IGNORE INTO selected_apps (app_id, source, name, genre, fronts, signals, score, main_country, selected_at) VALUES (?, 'busca', ?, ?, 'C', ?, 0, 'br', ?)");
let added = 0;
const rows = [];
for (const [need, hits] of found) {
  const all = [...hits.values()].sort((a, b) => b.ratingCount - a.ratingCount);
  const local = all.filter((d) => d.ratingCount >= us.get(d.appId));
  const strong = local.filter((d) => d.ratingCount >= MIN_RATINGS);
  for (const d of strong.slice(0, PER_NEED)) added += Number(ins.run(d.appId, d.name, d.primaryGenre, `concorrente: ${need}`, at).changes);
  const small = local.filter((d) => d.ratingCount > 0 && d.ratingCount < MIN_RATINGS);
  const show = (d) => `${esc(d.name)} (${num(d.ratingCount)}; ${d.avgRating?.toFixed(1) ?? '-'})`;
  rows.push({ need, like: NEEDS[need].like, best: strong[0]?.ratingCount ?? 0, strong: strong.length, local: strong.slice(0, 4).map(show).join('; ') || '**nenhum**', small: small.length ? `${small.length}: ${small.slice(0, 3).map(show).join('; ')}` : '-', foreign: all.filter((d) => !local.includes(d) && d.ratingCount >= MIN_RATINGS).slice(0, 3).map(show).join('; ') || '-' });
}
db.exec('COMMIT');

rows.sort((a, b) => a.best - b.best);
const out = ['# Concorrentes no Brasil, por necessidade (Frente C)', '', `Gerado em ${at.slice(0, 10)}. Fonte: Search API da App Store brasileira, termos em \`src/needs.js\`.`, '',
  'Da necessidade com concorrência mais fraca para a mais forte. Entre parênteses: avaliações no Brasil e nota.', '',
  `- **Público brasileiro:** mais avaliações no Brasil que nos EUA e pelo menos ${MIN_RATINGS}.`,
  '- **Concorrência fraca não prova oportunidade.** Pode ser que ninguém precise disso aqui, ou que os termos de busca estejam ruins.',
  '- **Vários apps pequenos** dizem que outros já tentaram e não cresceram. É um sinal de alerta sobre demanda ou distribuição.',
  '- A busca devolve até 25 apps por termo. Um concorrente pode existir e não aparecer.', '',
  '| Necessidade | Referência nos EUA | Qtd. | Público brasileiro | Pequenos (1 a 99 avaliações) | Estrangeiros usados aqui |', '|---|---|---:|---|---|---|',
  ...rows.map((r) => `| ${r.need} | ${r.like} | ${r.strong} | ${r.local} | ${r.small} | ${r.foreign} |`), ''];
if (failures.length) out.push(`Termos que falharam: ${failures.join(', ')}`, '');
mkdirSync('reports', { recursive: true });
const file = `reports/concorrentes-${at.slice(0, 10)}.md`;
writeFileSync(file, out.join('\n'));
console.log(`\n${added} concorrentes incluídos na coleta. ${failures.length} falha(s). Relatório salvo em ${file}`);
