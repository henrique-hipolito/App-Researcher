// Passo 4: agrupa as avaliações de cada app e país em reclamações, pedidos e elogios, com Claude Haiku 5.5 pela Batch API.
// Uma requisição por app e país; o resultado vai para a tabela review_groups.
//
// Teto de gasto: antes de enviar cada lote, o script soma o que já foi gasto (custo real informado pela API) e o pior caso
// do lote (entrada estimada com margem + saída máxima permitida). Se passar de MAX_USD, ele não envia e para.
//
// Uso (PowerShell):
//   npm run group -- --dry-run          monta as requisições e mostra a estimativa; não chama a API nem precisa de chave
//   $env:MAX_USD=1; npm run group -- --test     10 apps e países, para avaliar a qualidade e o custo real
//   $env:MAX_USD=2; npm run group               todo o resto, em lotes de LOTE requisições
//   npm run group -- --report           só gera o relatório com o que já está no banco
// Credencial: $env:ANTHROPIC_API_KEY, ou uma sessão de `ant auth login`.
// Retomável: Ctrl+C a qualquer momento; o lote enviado continua na Anthropic e é retomado na próxima execução.
import { execFileSync } from 'node:child_process';
import { mkdirSync, writeFileSync } from 'node:fs';
import { openDb } from './db.js';

const MODEL = 'claude-haiku-5-5';
// Preços da Batch API (50% de desconto) para prompts de até 100 mil tokens, em USD por milhão de tokens.
// Fonte: platform.claude.com/docs/en/about-claude/pricing, consultada em 20/12/2026.
const PRICE_IN = 0.05;
const PRICE_OUT = 0.25;
const MAX_TOKENS = 4000; // teto de saída por requisição; entra no pior caso do orçamento
const MAX_PROMPT_CHARS = 180_000; // mantém cada prompt bem abaixo de 100 mil tokens (acima disso o preço sobe 5x)
const MAX_REVIEW_CHARS = 1500;
const MIN_REVIEWS = 10; // menos que isso não vale uma requisição
const LOTE = 100;
const TEST_SIZE = 10;
const POLL_MS = 30_000;
const MAX_USD = Number(process.env.MAX_USD ?? 1);
const API = 'https://api.anthropic.com/v1';
const API_VERSION = '2026-10-21';

const args = process.argv.slice(2);
const DRY = args.includes('--dry-run');
const TEST = args.includes('--test');
const ONLY_REPORT = args.includes('--report');
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const usd = (v) => `US$ ${v.toFixed(v < 1 ? 4 : 2)}`;

const db = openDb();

const SYSTEM = `Você analisa avaliações de um app da App Store para um pesquisador que procura ideias de app para lançar.
Agrupe as avaliações em temas e responda sempre em português do Brasil, mesmo que as avaliações estejam em inglês.

- reclamacoes: problemas, frustrações e motivos de nota baixa. Junte avaliações que falam da mesma coisa,
  mas não misture problemas diferentes (por exemplo, "cobrou sem avisar" e "não consigo cancelar" são temas separados).
- pedidos: funções ou mudanças que os usuários pedem explicitamente ("queria que tivesse...", "falta...").
- elogios: o que os usuários mais valorizam.
- qtd: quantas avaliações tratam do tema (contagem aproximada, mas honesta).
- gravidade de uma reclamação: alta se faz o usuário largar o app ou pedir reembolso, media se atrapalha o uso, baixa se é incômodo menor.
- exemplos: até 3 números (#) de avaliações que ilustram bem o tema.
- tema: nome curto, de 2 a 6 palavras. descricao: uma frase concreta, com o detalhe que aparece nas avaliações.
- Ordene cada lista da maior qtd para a menor. Ignore temas citados por uma só avaliação, salvo se forem graves.
- resumo: 2 ou 3 frases sobre a situação do app segundo os usuários.
Use só o que está nas avaliações; não invente.`;

const theme = (extra) => ({
  type: 'object', additionalProperties: false,
  required: ['tema', 'descricao', 'qtd', ...Object.keys(extra), 'exemplos'],
  properties: { tema: { type: 'string' }, descricao: { type: 'string' }, qtd: { type: 'integer' }, ...extra, exemplos: { type: 'array', items: { type: 'integer' } } },
});
const SCHEMA = {
  type: 'object', additionalProperties: false,
  required: ['resumo', 'reclamacoes', 'pedidos', 'elogios'],
  properties: {
    resumo: { type: 'string' },
    reclamacoes: { type: 'array', items: theme({ gravidade: { type: 'string', enum: ['alta', 'media', 'baixa'] } }) },
    pedidos: { type: 'array', items: theme({}) },
    elogios: { type: 'array', items: { type: 'object', additionalProperties: false, required: ['tema', 'qtd'], properties: { tema: { type: 'string' }, qtd: { type: 'integer' } } } },
  },
};

// ---------- credencial e chamadas HTTP (sem dependências, como o resto do projeto) ----------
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

// ---------- montagem das requisições ----------
const appInfo = db.prepare(`
  SELECT s.name, s.genre, s.fronts, s.source, s.score, d.rating_count, d.avg_rating
  FROM selected_apps s LEFT JOIN app_details d ON d.app_id = s.app_id AND d.country = ?
  WHERE s.app_id = ?`);
const reviewsOf = db.prepare(`SELECT review_id, rating, title, content, version FROM reviews WHERE app_id = ? AND country = ? ORDER BY updated DESC`);

function buildRequest(appId, country) {
  const info = appInfo.get(country, appId) ?? {};
  const all = reviewsOf.all(appId, country);
  // Prioriza as negativas se o texto todo não couber no limite do prompt.
  const ordered = [...all.filter((r) => r.rating <= 3), ...all.filter((r) => r.rating > 3)];
  const chosen = new Set();
  let chars = 0;
  for (const r of ordered) {
    const len = Math.min((r.title ?? '').length + (r.content ?? '').length, MAX_REVIEW_CHARS) + 20;
    if (chars + len > MAX_PROMPT_CHARS) break;
    chosen.add(r.review_id);
    chars += len;
  }
  const list = all.filter((r) => chosen.has(r.review_id));
  const ids = list.map((r) => r.review_id);
  const clean = (s) => (s ?? '').replace(/\s+/g, ' ').trim();
  const lines = list.map((r, i) => {
    const text = `${clean(r.title)} | ${clean(r.content)}`.slice(0, MAX_REVIEW_CHARS);
    return `#${i + 1} ★${r.rating} | ${text}`;
  });
  const header = [
    `App: ${info.name ?? appId}`,
    `Categoria: ${info.genre ?? '?'}`,
    `Loja: ${country === 'br' ? 'Brasil' : 'EUA'}${info.rating_count ? ` (${info.rating_count} notas, média ${info.avg_rating?.toFixed(1)})` : ''}`,
    `Avaliações escritas abaixo: ${list.length}${list.length < all.length ? ` de ${all.length} (as mais antigas positivas ficaram de fora pelo tamanho)` : ''}`,
  ].join('\n');
  const content = `${header}\n\n${lines.join('\n')}`;
  return {
    custom_id: `${appId}_${country}`,
    ids,
    chars: content.length + SYSTEM.length,
    params: {
      model: MODEL,
      max_tokens: MAX_TOKENS,
      thinking: { type: 'disabled' }, // tarefa de resumo: pensar só aumentaria a saída paga
      system: SYSTEM,
      messages: [{ role: 'user', content }],
      output_config: { format: { type: 'json_schema', schema: SCHEMA } },
    },
  };
}

function pendingPairs() {
  const rows = db.prepare(`
    SELECT r.app_id, r.country, count(*) AS n, s.score, s.name
    FROM reviews r JOIN selected_apps s ON s.app_id = r.app_id
    WHERE NOT EXISTS (SELECT 1 FROM review_groups g WHERE g.app_id = r.app_id AND g.country = r.country AND g.status IN ('ok', 'recusado'))
    GROUP BY r.app_id, r.country HAVING n >= ?
    ORDER BY s.score DESC, r.country`).all(MIN_REVIEWS);
  if (!TEST) return rows;
  // Amostra do teste: os 5 de maior pontuação em cada país, entre os que têm 100 ou mais avaliações.
  const big = rows.filter((r) => r.n >= 100);
  return [...big.filter((r) => r.country === 'br').slice(0, TEST_SIZE / 2), ...big.filter((r) => r.country === 'us').slice(0, TEST_SIZE / 2)];
}

// Tokens por caractere, medidos com count_tokens (gratuito) em algumas requisições; usado com margem na estimativa.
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

const spent = () => db.prepare(`SELECT coalesce(sum(cost_usd), 0) AS v FROM llm_batches`).get().v;
const inFlightWorst = () => db.prepare(`SELECT coalesce(sum(worst_usd), 0) AS v FROM llm_batches WHERE status = 'enviado'`).get().v;

// ---------- resultados ----------
const saveGroup = db.prepare(`
  INSERT OR REPLACE INTO review_groups (app_id, country, model, batch_id, status, n_reviews, result, input_tokens, output_tokens, cost_usd, finished_at)
  VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`);

async function collect(batchId) {
  console.log(`Lote ${batchId}: aguardando a Anthropic processar (normalmente menos de 1 hora; Ctrl+C pode, retoma depois).`);
  let b;
  for (;;) {
    b = await api(`/messages/batches/${batchId}`);
    const c = b.request_counts;
    if (b.processing_status === 'ended') break;
    console.log(`  ${new Date().toLocaleTimeString('pt-BR')}  processando ${c.processing}, prontas ${c.succeeded}, com erro ${c.errored}`);
    await sleep(POLL_MS);
  }
  const text = await api(b.results_url, { raw: true });
  const idsById = JSON.parse(db.prepare('SELECT ids FROM llm_batches WHERE batch_id = ?').get(batchId).ids);
  let cost = 0, ok = 0, bad = 0;
  const now = new Date().toISOString();
  db.exec('BEGIN');
  for (const line of text.split('\n').filter(Boolean)) {
    const { custom_id, result } = JSON.parse(line);
    const [appId, country] = custom_id.split('_');
    if (result.type !== 'succeeded') { bad++; continue; } // erro ou expirado: fica pendente para a próxima execução
    const m = result.message;
    const c = (m.usage.input_tokens * PRICE_IN + m.usage.output_tokens * PRICE_OUT) / 1e6;
    cost += c;
    const ids = idsById[custom_id] ?? [];
    let status = 'ok', parsed = null;
    if (m.stop_reason === 'refusal') status = 'recusado';
    else if (m.stop_reason === 'max_tokens') status = 'cortado';
    else {
      try {
        parsed = JSON.parse(m.content.find((x) => x.type === 'text')?.text ?? '');
        for (const t of [...parsed.reclamacoes, ...parsed.pedidos]) t.exemplos = t.exemplos.map((i) => ids[i - 1]).filter(Boolean);
      } catch { status = 'erro'; }
    }
    status === 'ok' ? ok++ : bad++;
    saveGroup.run(appId, country, m.model ?? MODEL, batchId, status, ids.length, parsed ? JSON.stringify(parsed) : null,
      m.usage.input_tokens, m.usage.output_tokens, c, now);
  }
  db.prepare(`UPDATE llm_batches SET status = 'concluido', cost_usd = ? WHERE batch_id = ?`).run(cost, batchId);
  db.exec('COMMIT');
  console.log(`Lote ${batchId}: ${ok} ok, ${bad} com problema. Custo real: ${usd(cost)}. Total gasto até agora: ${usd(spent())}.`);
}

// ---------- relatório ----------
function report() {
  const rows = db.prepare(`
    SELECT g.*, s.name, s.genre, s.fronts, s.source FROM review_groups g JOIN selected_apps s ON s.app_id = g.app_id
    WHERE g.status = 'ok' ORDER BY s.genre, s.score DESC, g.country`).all();
  if (!rows.length) return console.log('Nada agrupado ainda.');
  const date = new Date().toISOString().slice(0, 10);
  const out = [
    `# Agrupamento das avaliações (${date})`, '',
    `Modelo: ${MODEL}. ${rows.length} combinações de app e país. Custo total: ${usd(spent())}.`, '',
    'As contagens (qtd) são do modelo de linguagem: aproximadas, servem para ordenar os temas, não como estatística.',
    'Frentes: A = lacuna em app brasileiro, B = lacuna em app estrangeiro, C = funciona lá fora e é fraco aqui.', '',
  ];
  let genre = null;
  for (const r of rows) {
    if (r.genre !== genre) out.push(`## ${(genre = r.genre)}`, '');
    const g = JSON.parse(r.result);
    out.push(`### ${r.name} [${r.country.toUpperCase()}], frente ${r.fronts}, ${r.n_reviews} avaliações`, '', g.resumo, '');
    if (g.reclamacoes.length) {
      out.push('| Reclamação | Qtd. | Gravidade | Descrição |', '|---|---|---|---|');
      for (const t of g.reclamacoes.slice(0, 6)) out.push(`| ${t.tema} | ${t.qtd} | ${t.gravidade} | ${t.descricao.replace(/\|/g, '/')} |`);
      out.push('');
    }
    if (g.pedidos.length) out.push(`**Pedidos:** ${g.pedidos.slice(0, 5).map((t) => `${t.tema} (${t.qtd})`).join('; ')}.`, '');
    if (g.elogios.length) out.push(`**Elogios:** ${g.elogios.slice(0, 4).map((t) => `${t.tema} (${t.qtd})`).join('; ')}.`, '');
  }
  mkdirSync('reports', { recursive: true });
  const file = `reports/agrupamento-${TEST ? 'teste-' : ''}${date}.md`;
  writeFileSync(file, out.join('\n'));
  console.log(`Relatório: ${file}`);
}

// ---------- execução ----------
if (ONLY_REPORT) { report(); process.exit(0); }

// 1. Retoma lotes enviados antes e ainda não recolhidos.
if (!DRY) for (const { batch_id } of db.prepare(`SELECT batch_id FROM llm_batches WHERE status = 'enviado'`).all()) await collect(batch_id);

// 2. Monta o que falta.
const pairs = pendingPairs();
if (!pairs.length) { console.log('Nada pendente.'); report(); process.exit(0); }
const reqs = pairs.map((p) => buildRequest(p.app_id, p.country));
const ratio = await calibrate(reqs);
const worst = (rs) => rs.reduce((s, r) => s + (r.chars * ratio * 1.2 * PRICE_IN + MAX_TOKENS * PRICE_OUT) / 1e6, 0);
const typical = (rs) => rs.reduce((s, r) => s + (r.chars * ratio * PRICE_IN + 800 * PRICE_OUT) / 1e6, 0);
const big = reqs.filter((r) => r.chars * ratio * 1.2 > 100_000);
console.log(`${reqs.length} combinações de app e país pendentes${TEST ? ' (amostra de teste)' : ''}.`);
console.log(`Entrada estimada: ${(reqs.reduce((s, r) => s + r.chars, 0) * ratio / 1e6).toFixed(2)} milhões de tokens (${(1 / ratio).toFixed(2)} caracteres por token${DRY ? ', hipótese' : ', medido'}).`);
console.log(`Custo provável: ${usd(typical(reqs))}. Pior caso (toda saída no teto de ${MAX_TOKENS} tokens): ${usd(worst(reqs))}.`);
console.log(`Já gasto: ${usd(spent())}. Teto (MAX_USD): ${usd(MAX_USD)}.`);
if (big.length) console.log(`Atenção: ${big.length} prompts podem passar de 100 mil tokens, onde o preço do Haiku sobe 5x.`);
if (DRY) {
  console.log('\n--dry-run: nada foi enviado. Exemplo do início do primeiro prompt:\n');
  console.log(reqs[0].params.messages[0].content.slice(0, 1200));
  process.exit(0);
}

// 3. Envia em lotes, conferindo o teto antes de cada um.
for (let i = 0; i < reqs.length; i += LOTE) {
  const chunk = reqs.slice(i, i + LOTE);
  const w = worst(chunk);
  if (spent() + inFlightWorst() + w > MAX_USD) {
    console.log(`\nParado pelo teto: gasto ${usd(spent())} + pior caso do próximo lote ${usd(w)} passaria de ${usd(MAX_USD)}.`);
    console.log(`Faltam ${reqs.length - i} combinações. Para seguir, aumente o teto: $env:MAX_USD=<valor>; npm run group`);
    break;
  }
  const b = await api('/messages/batches', { method: 'POST', body: { requests: chunk.map(({ custom_id, params }) => ({ custom_id, params })) } });
  db.prepare(`INSERT INTO llm_batches (batch_id, created_at, model, n, worst_usd, status, ids) VALUES (?, ?, ?, ?, ?, 'enviado', ?)`)
    .run(b.id, new Date().toISOString(), MODEL, chunk.length, w, JSON.stringify(Object.fromEntries(chunk.map((r) => [r.custom_id, r.ids]))));
  console.log(`\nLote ${b.id} enviado: ${chunk.length} requisições, pior caso ${usd(w)}.`);
  await collect(b.id);
}
report();
