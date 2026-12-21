// Análise independente: classifica cada avaliação de 1 a 4 estrelas na lista única de taxonomia.json,
// com Claude Haiku 5.5 pela Batch API. As contagens saem depois por SQL (relatorio.js), não do modelo.
//
// Não altera nada do projeto: lê data/app-researcher.db só para leitura e grava em analise-independente/classificacao.db.
//
// Uso (PowerShell, na raiz do repositório):
//   node analise-independente/classificar.js --dry-run         monta tudo e estima o custo; não chama a API
//   $env:MAX_USD=0.1; node analise-independente/classificar.js --test    12 requisições, para conferir a qualidade
//   $env:MAX_USD=2; node analise-independente/classificar.js            todo o resto
// Credencial: $env:ANTHROPIC_API_KEY ou uma sessão de `ant auth login`.
// Retomável: o lote enviado continua na Anthropic e é recolhido na próxima execução.
import { execFileSync } from 'node:child_process';
import { readFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { DatabaseSync } from 'node:sqlite';

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = join(HERE, '..');
const MODEL = 'claude-haiku-5-5';
// Batch API, prompts de até 100 mil tokens, USD por milhão (mesma fonte do projeto, consultada em 20/12/2026).
const PRICE_IN = 0.05;
const PRICE_OUT = 0.25;
const PER_REQ = 60; // avaliações por requisição
const MAX_REVIEW_CHARS = 1200;
const OUT_PER_REVIEW = 70; // teto de saída por avaliação; entra no pior caso
const LOTE = 150;
const TEST_REQS = 12;
const POLL_MS = 30_000;
const MAX_USD = Number(process.env.MAX_USD ?? 0.5);
const API = 'https://api.anthropic.com/v1';
const API_VERSION = '2026-10-21';

const args = process.argv.slice(2);
const DRY = args.includes('--dry-run');
const TEST = args.includes('--test');
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const usd = (v) => `US$ ${v.toFixed(v < 1 ? 4 : 2)}`;

const TAX = JSON.parse(readFileSync(join(HERE, 'taxonomia.json'), 'utf8'));
const mainPath = join(ROOT, 'data', 'app-researcher.db');
if (!existsSync(mainPath)) { console.error(`Banco não encontrado: ${mainPath}`); process.exit(1); }
const src = new DatabaseSync(mainPath, { readOnly: true });
const db = new DatabaseSync(join(HERE, 'classificacao.db'));
db.exec(`
  CREATE TABLE IF NOT EXISTS lotes (batch_id TEXT PRIMARY KEY, criado_em TEXT, modelo TEXT, n INTEGER, pior_usd REAL,
    status TEXT, ids TEXT, custo_usd REAL);
  CREATE TABLE IF NOT EXISTS classificacoes (review_id TEXT, country TEXT, app_id TEXT, rating INTEGER, gravidade TEXT,
    novo TEXT, modelo TEXT, batch_id TEXT, taxonomia TEXT, classificado_em TEXT, PRIMARY KEY (review_id, country));
  CREATE TABLE IF NOT EXISTS codigos (review_id TEXT, country TEXT, app_id TEXT, eixo TEXT, codigo TEXT,
    PRIMARY KEY (review_id, country, eixo, codigo));
  CREATE INDEX IF NOT EXISTS codigos_cod ON codigos (eixo, codigo, country);
  CREATE TABLE IF NOT EXISTS taxonomia (eixo TEXT, codigo TEXT, descricao TEXT, versao TEXT, PRIMARY KEY (eixo, codigo));
`);
db.exec('DELETE FROM taxonomia');
const insTax = db.prepare('INSERT INTO taxonomia VALUES (?, ?, ?, ?)');
for (const eixo of ['queixa', 'lacuna', 'publico']) for (const [c, d] of Object.entries(TAX[eixo])) insTax.run(eixo, c, d, TAX.versao);

const list = (eixo) => Object.entries(TAX[eixo]).map(([c, d]) => `- ${c}: ${d}`).join('\n');
const SYSTEM = `Você classifica avaliações de apps da App Store (Brasil e EUA) para um pesquisador que procura ideias de app.
Cada avaliação vem numerada (#n), com a nota em estrelas. Para CADA avaliação, devolva um item com:

- n: o número da avaliação.
- q (queixa): de 1 a 3 códigos, do mais importante para o menos. Use sem_queixa se não houver queixa concreta.
- l (lacuna): de 0 a 3 códigos para o que falta ou o que a pessoa pede. Só marque se a avaliação disser isso (pedido explícito, "falta", "queria que tivesse", "não tem").
- p (público): de 0 a 3 códigos para quem a pessoa é ou em que situação está, só se a avaliação disser. Não deduza pelo idioma ou pelo país.
- g (gravidade): "largou" se diz que desinstalou, cancelou, pediu reembolso, trocou de app ou vai trocar; "atrapalha" se o problema impede ou atrapalha o uso; "leve" se é incômodo menor; "nenhuma" se não há queixa.
- novo: se usar outra_queixa ou outra_lacuna, descreva em até 8 palavras, em português, o que é. Senão, "".

Códigos de queixa:
${list('queixa')}

Códigos de lacuna:
${list('lacuna')}

Códigos de público:
${list('publico')}

Regras: um item por avaliação, na ordem, sem pular nenhuma. Use só o que está escrito; não invente.`;

const SCHEMA = {
  type: 'object', additionalProperties: false, required: ['itens'],
  properties: {
    itens: {
      type: 'array',
      items: {
        type: 'object', additionalProperties: false, required: ['n', 'q', 'l', 'p', 'g', 'novo'],
        properties: {
          n: { type: 'integer' },
          q: { type: 'array', items: { type: 'string', enum: Object.keys(TAX.queixa) } },
          l: { type: 'array', items: { type: 'string', enum: Object.keys(TAX.lacuna) } },
          p: { type: 'array', items: { type: 'string', enum: Object.keys(TAX.publico) } },
          g: { type: 'string', enum: ['largou', 'atrapalha', 'leve', 'nenhuma'] },
          novo: { type: 'string' },
        },
      },
    },
  },
};

// ---------- credencial e HTTP (copiado de src/group-reviews.js, que roda código ao ser importado) ----------
let authHeaders;
function auth() {
  if (authHeaders) return authHeaders;
  if (process.env.ANTHROPIC_API_KEY) return (authHeaders = { 'x-api-key': process.env.ANTHROPIC_API_KEY });
  try {
    const token = execFileSync('ant', ['auth', 'print-credentials', '--access-token'], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();
    if (token) return (authHeaders = { Authorization: `Bearer ${token}` });
  } catch {}
  console.error('Sem credencial. Defina $env:ANTHROPIC_API_KEY ou rode `ant auth login` num terminal seu.');
  process.exit(1);
}
async function api(path, { method = 'GET', body, raw = false } = {}) {
  const url = path.startsWith('http') ? path : API + path;
  const res = await fetch(url, {
    method,
    headers: { ...auth(), 'anthropic-version': API_VERSION, ...(body ? { 'content-type': 'application/json' } : {}) },
    body: body ? JSON.stringify(body) : undefined,
  });
  if (!res.ok) throw new Error(`${method} ${path}: HTTP ${res.status} ${(await res.text()).slice(0, 500)}`);
  return raw ? res.text() : res.json();
}

// ---------- o que falta classificar ----------
const done = new Set(db.prepare('SELECT review_id || \'|\' || country AS k FROM classificacoes').all().map((r) => r.k));
const inFlight = new Set();
for (const { ids } of db.prepare(`SELECT ids FROM lotes WHERE status = 'enviado'`).all())
  for (const arr of Object.values(JSON.parse(ids))) for (const k of arr) inFlight.add(k);

const reviews = src.prepare(`
  SELECT r.review_id, r.country, r.app_id, r.rating, r.title, r.content, s.name, s.genre
  FROM reviews r JOIN selected_apps s ON s.app_id = r.app_id
  WHERE r.rating <= 4
  ORDER BY s.genre, r.app_id, r.country, r.rating, r.updated DESC`).all()
  .filter((r) => !done.has(`${r.review_id}|${r.country}`) && !inFlight.has(`${r.review_id}|${r.country}`));

const clean = (s) => (s ?? '').replace(/\s+/g, ' ').trim();
function buildRequests(rows) {
  const groups = new Map();
  for (const r of rows) {
    const k = `${r.app_id}_${r.country}`;
    if (!groups.has(k)) groups.set(k, []);
    groups.get(k).push(r);
  }
  const reqs = [];
  for (const [k, rs] of groups) {
    for (let i = 0; i < rs.length; i += PER_REQ) {
      const part = rs.slice(i, i + PER_REQ);
      const f = part[0];
      const lines = part.map((r, j) => `#${j + 1} ★${r.rating} | ${`${clean(r.title)} | ${clean(r.content)}`.slice(0, MAX_REVIEW_CHARS)}`);
      const content = `App: ${f.name}\nCategoria: ${f.genre}\nLoja: ${f.country === 'br' ? 'Brasil' : 'EUA'}\nAvaliações: ${part.length}\n\n${lines.join('\n')}`;
      const maxTokens = part.length * OUT_PER_REVIEW + 300;
      reqs.push({
        custom_id: `${k}_${i / PER_REQ}`,
        rows: part,
        chars: content.length + SYSTEM.length,
        maxTokens,
        params: {
          model: MODEL,
          max_tokens: maxTokens,
          thinking: { type: 'disabled' }, // classificação simples: pensar só aumentaria a saída paga
          system: SYSTEM,
          messages: [{ role: 'user', content }],
          output_config: { format: { type: 'json_schema', schema: SCHEMA } },
        },
      });
    }
  }
  return reqs;
}

async function calibrate(reqs) {
  if (DRY) return 1 / 2.5; // sem API: hipótese conservadora de 2,5 caracteres por token
  let tok = 0, chars = 0;
  for (const r of reqs.slice(0, 3)) {
    const { input_tokens } = await api('/messages/count_tokens', {
      method: 'POST', body: { model: MODEL, system: r.params.system, messages: r.params.messages, output_config: r.params.output_config },
    });
    tok += input_tokens;
    chars += r.chars;
  }
  return tok / chars;
}

const spent = () => db.prepare('SELECT coalesce(sum(custo_usd), 0) AS v FROM lotes').get().v;
const inFlightWorst = () => db.prepare(`SELECT coalesce(sum(pior_usd), 0) AS v FROM lotes WHERE status = 'enviado'`).get().v;

// ---------- recolhe resultados ----------
const insCls = db.prepare(`INSERT OR REPLACE INTO classificacoes VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`);
const insCod = db.prepare(`INSERT OR IGNORE INTO codigos VALUES (?, ?, ?, ?, ?)`);
const delCod = db.prepare(`DELETE FROM codigos WHERE review_id = ? AND country = ?`);
const ratingOf = src.prepare('SELECT rating FROM reviews WHERE review_id = ? AND country = ?');

async function collect(batchId) {
  console.log(`Lote ${batchId}: aguardando a Anthropic (normalmente menos de 1 hora; Ctrl+C pode, retoma depois).`);
  let b;
  for (;;) {
    b = await api(`/messages/batches/${batchId}`);
    const c = b.request_counts;
    if (b.processing_status === 'ended') break;
    console.log(`  ${new Date().toLocaleTimeString('pt-BR')}  processando ${c.processing}, prontas ${c.succeeded}, com erro ${c.errored}`);
    await sleep(POLL_MS);
  }
  const text = await api(b.results_url, { raw: true });
  const idsById = JSON.parse(db.prepare('SELECT ids FROM lotes WHERE batch_id = ?').get(batchId).ids);
  let cost = 0, okReq = 0, badReq = 0, okRev = 0, missing = 0;
  const now = new Date().toISOString();
  db.exec('BEGIN');
  for (const line of text.split('\n').filter(Boolean)) {
    const { custom_id, result } = JSON.parse(line);
    if (result.type !== 'succeeded') { badReq++; continue; } // fica pendente para a próxima execução
    const m = result.message;
    cost += (m.usage.input_tokens * PRICE_IN + m.usage.output_tokens * PRICE_OUT) / 1e6;
    if (m.stop_reason !== 'end_turn') { badReq++; continue; }
    let parsed;
    try { parsed = JSON.parse(m.content.find((x) => x.type === 'text')?.text ?? ''); } catch { badReq++; continue; }
    okReq++;
    const keys = idsById[custom_id] ?? [];
    const seen = new Set();
    for (const it of parsed.itens) {
      const key = keys[it.n - 1];
      if (!key || seen.has(key)) continue;
      seen.add(key);
      const [reviewId, country] = key.split('|');
      const appId = custom_id.split('_')[0];
      const q = it.q.length ? it.q.slice(0, 3) : ['sem_queixa'];
      insCls.run(reviewId, country, appId, ratingOf.get(reviewId, country)?.rating ?? null, it.g, it.novo || null,
        m.model ?? MODEL, batchId, TAX.versao, now);
      delCod.run(reviewId, country);
      for (const c of q) insCod.run(reviewId, country, appId, 'queixa', c);
      for (const c of it.l.slice(0, 3)) insCod.run(reviewId, country, appId, 'lacuna', c);
      for (const c of it.p.slice(0, 3)) insCod.run(reviewId, country, appId, 'publico', c);
      okRev++;
    }
    missing += keys.length - seen.size; // avaliações que o modelo pulou: ficam pendentes
  }
  db.prepare(`UPDATE lotes SET status = 'concluido', custo_usd = ? WHERE batch_id = ?`).run(cost, batchId);
  db.exec('COMMIT');
  console.log(`Lote ${batchId}: ${okReq} requisições ok, ${badReq} com problema; ${okRev} avaliações gravadas, ${missing} puladas (ficam pendentes).`);
  console.log(`Custo real do lote: ${usd(cost)}. Total gasto: ${usd(spent())}.`);
}

// ---------- execução ----------
if (!DRY) for (const { batch_id } of db.prepare(`SELECT batch_id FROM lotes WHERE status = 'enviado'`).all()) await collect(batch_id);

let reqs = buildRequests(reviews);
if (!reqs.length) { console.log('Nada pendente. Rode: node analise-independente/relatorio.js'); process.exit(0); }
if (TEST) {
  // Amostra: 6 requisições de apps diferentes em cada país, espalhadas pelas categorias.
  const pick = (c) => { const seen = new Set(); return reqs.filter((r) => r.rows[0].country === c && !seen.has(r.rows[0].genre) && seen.add(r.rows[0].genre)); };
  reqs = [...pick('br').slice(0, TEST_REQS / 2), ...pick('us').slice(0, TEST_REQS / 2)];
}
const ratio = await calibrate(reqs);
const nRev = reqs.reduce((s, r) => s + r.rows.length, 0);
const inTok = reqs.reduce((s, r) => s + r.chars, 0) * ratio;
const worst = (rs) => rs.reduce((s, r) => s + (r.chars * ratio * 1.2 * PRICE_IN + r.maxTokens * PRICE_OUT) / 1e6, 0);
const typical = (rs) => rs.reduce((s, r) => s + (r.chars * ratio * PRICE_IN + r.rows.length * 30 * PRICE_OUT) / 1e6, 0);
const byCountry = (c) => reqs.reduce((s, r) => s + (r.rows[0].country === c ? r.rows.length : 0), 0);
console.log(`${nRev} avaliações pendentes (BR ${byCountry('br')}, EUA ${byCountry('us')}) em ${reqs.length} requisições${TEST ? ' (amostra de teste)' : ''}.`);
console.log(`Entrada estimada: ${(inTok / 1e6).toFixed(2)} milhões de tokens (${(1 / ratio).toFixed(2)} caracteres por token${DRY ? ', hipótese' : ', medido'}).`);
console.log(`Custo provável: ${usd(typical(reqs))} (supõe ~30 tokens de saída por avaliação). Pior caso: ${usd(worst(reqs))}.`);
console.log(`Já gasto: ${usd(spent())}. Teto (MAX_USD): ${usd(MAX_USD)}.`);
if (DRY) {
  console.log(`\n--dry-run: nada foi enviado. Prompt de sistema com ${SYSTEM.length} caracteres. Início da primeira requisição:\n`);
  console.log(reqs[0].params.messages[0].content.slice(0, 900));
  process.exit(0);
}

for (let i = 0; i < reqs.length; i += LOTE) {
  const chunk = reqs.slice(i, i + LOTE);
  const w = worst(chunk);
  if (spent() + inFlightWorst() + w > MAX_USD) {
    console.log(`\nParado pelo teto: gasto ${usd(spent())} + pior caso do próximo lote ${usd(w)} passaria de ${usd(MAX_USD)}.`);
    console.log(`Faltam ${reqs.length - i} requisições. Para seguir: $env:MAX_USD=<valor>; node analise-independente/classificar.js`);
    break;
  }
  const b = await api('/messages/batches', { method: 'POST', body: { requests: chunk.map(({ custom_id, params }) => ({ custom_id, params })) } });
  db.prepare(`INSERT INTO lotes (batch_id, criado_em, modelo, n, pior_usd, status, ids) VALUES (?, ?, ?, ?, ?, 'enviado', ?)`)
    .run(b.id, new Date().toISOString(), MODEL, chunk.length, w,
      JSON.stringify(Object.fromEntries(chunk.map((r) => [r.custom_id, r.rows.map((x) => `${x.review_id}|${x.country}`)]))));
  console.log(`\nLote ${b.id} enviado: ${chunk.length} requisições, pior caso ${usd(w)}.`);
  await collect(b.id);
}
console.log('\nPara o relatório: node analise-independente/relatorio.js');
