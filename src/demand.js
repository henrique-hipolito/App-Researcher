// Demanda fora da App Store: Google Play (instalações, notas) e sugestões de busca do Google, no Brasil.
// Uso: npm run demand
// Lê páginas públicas, até 4 ao mesmo tempo, com intervalo em cada fila (REQUEST_DELAY_MS, padrão 500). Não usa conta nem chave.
import { mkdirSync, writeFileSync } from 'node:fs';

const DELAY = Number(process.env.REQUEST_DELAY_MS ?? 500);
const WORKERS = 4;
const PER_TERM = 20; // apps abertos por termo
const SHOW = 25;

// play: termos buscados na loja; suggest: começos de frase para o autocompletar;
// match / ignore: palavras que o nome do app precisa ter / não pode ter (a busca do Google mistura outros assuntos).
const FINALISTS = {
  'Pelada e time amador': {
    play: ['organizar pelada futebol', 'chega+ futebol', 'sorteio de times futebol'],
    match: /pelad|sorte(io|ia|ador)|chega\+|racha|futrua|partida|appito|gerador de times|time equilibrado|tira time|organiza/i,
    suggest: ['aplicativo pelada', 'app futebol', 'sorteio de times', 'organizar pelada', 'lista de pelada', 'chega mais app'],
  },
  'Agenda de autônomo com lembrete': {
    play: ['agenda para manicure', 'agendamento de clientes', 'agenda salão barbearia'],
    suggest: ['app de agendamento', 'agenda online', 'aplicativo para agendar clientes', 'agenda para manicure', 'agendamento whatsapp', 'lembrete whatsapp'],
  },
  'Devocional com foco': {
    play: ['devocional diário', 'bible app blocker', 'bloquear apps até orar'],
    match: /b[ií]bl|devoc|ora[çr]|f[ée]\b|glorify|pray|faith|jesus|deus|crist/i,
    suggest: ['app devocional', 'devocional diario', 'bloquear aplicativos', 'app que bloqueia', 'aplicativo biblia bloqueia'],
  },
  'Mapa rural': {
    play: ['cadastro ambiental rural CAR', 'meu imóvel rural', 'mapa de fazendas divisas', 'medir área terreno gps'],
    match: /rural|medi|área|terreno|fazenda|campo|field|gps|mapa|divisa|land/i,
    ignore: /farmville|landlord|dear farm|rurais|farm(ing|ville)? (sim|life|island)|simulator|homestead|harvest|fazenda feliz|big farm|game|jogo/i,
    suggest: ['app car rural', 'consulta car', 'mapa de fazendas', 'dono de terreno', 'medir terreno', 'aplicativo divisa'],
  },
  'Alfabetização em português': {
    play: ['alfabetização infantil', 'aprender a ler', 'jogos de sílabas'],
    suggest: ['app alfabetização', 'jogos de alfabetização', 'aprender a ler', 'aplicativo para aprender a ler', 'jogo de sílabas'],
  },
};

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const fmt = (n) => (n == null ? '–' : Number(n).toLocaleString('pt-BR'));
const decode = (s) => s?.replace(/&amp;/g, '&').replace(/&#39;/g, "'").replace(/&quot;/g, '"');
const cell = (s) => String(s ?? '').replace(/\|/g, '/');
// Executa fn sobre os itens com no máximo WORKERS filas; devolve os resultados na ordem.
async function pool(items, fn) {
  const results = []; let next = 0;
  await Promise.all(Array.from({ length: WORKERS }, async () => {
    while (next < items.length) { const i = next++; results[i] = await fn(items[i]); await sleep(DELAY); }
  }));
  return results;
}
async function getText(url) {
  const res = await fetch(url, { headers: { 'accept-language': 'pt-BR,pt;q=0.9' } });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.text();
}

// "5 mil+", "1 mi+", "500+" → número mínimo de instalações.
export function parseInstalls(label) {
  const m = label?.match(/([\d.,]+)\s*(mil|mi|bi)?\+?/);
  if (!m) return null;
  const mult = { mil: 1e3, mi: 1e6, bi: 1e9 }[m[2]] ?? 1;
  return Number(m[1].replace(/\./g, '').replace(',', '.')) * mult;
}

export function parseDetails(html) {
  const installsLabel = html.match(/<div class="ClM7O">([^<]*)<\/div><div class="g1rdde">[Dd]ownloads/)?.[1];
  return {
    name: decode(html.match(/<title[^>]*>([^<]*)/)?.[1])?.replace(/ [–-] Apps no Google Play$/, ''),
    rating: Number(html.match(/"ratingValue":"([\d.]+)"/)?.[1]) || null,
    ratings: Number(html.match(/"ratingCount":"(\d+)"/)?.[1]) || null,
    installsLabel: installsLabel?.replace(/&nbsp;|\u00a0/g, ' ') ?? null,
    installs: parseInstalls(installsLabel?.replace(/\u00a0/g, ' ')),
    updated: html.match(/Atualizado em<\/div><div[^>]*>([^<]*)/)?.[1] ?? '',
    iap: html.includes('>Compras no app<'),
    ads: html.includes('>Contém anúncios<'),
  };
}

const today = new Date().toISOString().slice(0, 10);
const out = [`# Demanda fora da App Store: Google Play e sugestões de busca (${today})`, '',
  'Brasil, em português. Instalações são a faixa pública do Google Play ("5 mil+" = pelo menos 5 mil) e, pelo que se sabe, são mundiais e acumuladas, não usuários ativos. '
  + 'Sugestões do Google mostram que as pessoas buscam a frase, mas não quantas.', ''];
const cache = new Map();
let errors = 0;

for (const [cand, { play, suggest, match, ignore }] of Object.entries(FINALISTS)) {
  out.push(`## ${cand}`, '');
  const found = new Map();
  await pool(play, async (term) => {
    try {
      const html = await getText(`https://play.google.com/store/search?q=${encodeURIComponent(term)}&c=apps&hl=pt_BR&gl=BR`);
      const ids = [...new Set([...html.matchAll(/\/store\/apps\/details\?id=([\w.]+)/g)].map((m) => m[1]))].slice(0, PER_TERM);
      ids.forEach((id, i) => found.set(id, [...(found.get(id) ?? []), `${term} #${i + 1}`]));
    } catch (err) { errors++; out.push(`- erro na busca "${term}": ${err.message}`); }
  });
  const apps = (await pool([...found], async ([id, terms]) => {
    try {
      if (!cache.has(id)) cache.set(id, parseDetails(await getText(`https://play.google.com/store/apps/details?id=${id}&hl=pt_BR&gl=BR`)));
      return { id, terms, ...cache.get(id) };
    } catch (err) { errors++; out.push(`- erro no app ${id}: ${err.message}`); return null; }
  })).filter((x) => x && !ignore?.test(x.name) && (match?.test(x.name) ?? true));
  apps.sort((a, b) => (b.installs ?? 0) - (a.installs ?? 0) || (b.ratings ?? 0) - (a.ratings ?? 0));
  out.push(`**Google Play** (termos: ${play.join('; ')}). ${apps.length} apps do assunto, ${Math.min(SHOW, apps.length)} mostrados.`, '');
  out.push('| App | Instalações | Avaliações | Nota | Compras / anúncios | Atualizado | Achado em |', '|---|---|---|---|---|---|---|');
  for (const a of apps.slice(0, SHOW)) {
    out.push(`| [${cell(a.name)}](https://play.google.com/store/apps/details?id=${a.id}) | ${a.installsLabel ?? '–'} | ${fmt(a.ratings)} | ${a.rating?.toFixed(1) ?? '–'} | ${[a.iap && 'compras', a.ads && 'anúncios'].filter(Boolean).join(', ') || '–'} | ${a.updated} | ${a.terms.slice(0, 2).join('; ')} |`);
  }
  out.push('', '**Sugestões do Google:**', '');
  out.push(...await pool(suggest, async (q) => {
    try {
      const [, list] = JSON.parse(await getText(`https://suggestqueries.google.com/complete/search?client=firefox&hl=pt-BR&gl=br&oe=utf8&q=${encodeURIComponent(q)}`));
      return `- "${q}": ${list.length ? list.join('; ') : 'nenhuma'}`;
    } catch (err) { errors++; return `- "${q}": erro (${err.message})`; }
  }));
  out.push('');
  console.log(`${cand}: ${apps.length} apps`);
}

mkdirSync('reports', { recursive: true });
const file = `reports/demanda-${today}.md`;
writeFileSync(file, out.join('\n'));
console.log(`Relatório: ${file} (${errors} erros)`);
