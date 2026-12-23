// Demanda fora da App Store: Google Play (instalações, notas) e sugestões de busca do Google, no Brasil.
// Uso: npm run demand                (cinco finalistas de 21/12/2026)
//      npm run demand -- --set d     (Frente D; aceita país e idioma por candidato)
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

// Frente D: mudanças recentes. Sem locale = Brasil em português.
const US = { hl: 'en', gl: 'US' }, GB = { hl: 'en', gl: 'GB' };
const FRENTE_D = {
  'Casa com empregada: jornada e ponto': { play: ['empregada doméstica ponto', 'esocial doméstico', 'folha de ponto doméstica'], match: /dom[ée]stic|esocial|ponto|empregad|diarista/i, suggest: ['folha de ponto empregada', 'empregada doméstica 42 horas', 'app empregada doméstica', 'esocial doméstico jornada'] },
  'Instrutor de trânsito autônomo': { play: ['instrutor de trânsito autônomo', 'agenda instrutor de direção', 'aulas de direção instrutor'], match: /instrut|dire[çc][ãa]o|cnh|habilita|autoescola|dirig|volante/i, suggest: ['instrutor autônomo app', 'instrutor de trânsito autônomo', 'aplicativo instrutor', 'contrato instrutor autônomo'] },
  'Aluno da CNH: treino prático e prova': { play: ['simulado detran', 'aprender a dirigir aula prática', 'prova prática direção'], match: /simulad|detran|cnh|dirig|dire[çc][ãa]o|habilita|autoescola/i, ignore: /simulator|bus|truck|parking|3d/i, suggest: ['prova prática cnh', 'como treinar para prova prática', 'simulado detran', 'baliza prova'] },
  'Carro elétrico: recargas e custo': { play: ['carro elétrico recarga custo', 'diário de recarga carro elétrico', 'eletropostos'], match: /el[ée]tri|recarg|carreg|charg|\bev\b|eletropost|tupi|volt/i, ignore: /celular|bateria|battery|crédito|phone|anima/i, suggest: ['app carro elétrico', 'calcular custo recarga', 'controle recarga carro elétrico', 'app byd', 'recarga condomínio carro elétrico'] },
  'Trabalhador: horas, folgas e extras': { play: ['controle de horas trabalhadas', 'calculadora hora extra', 'escala de trabalho folga'], match: /hora|ponto|escala|folga|turno|jornada|trabalh|shift/i, suggest: ['calcular hora extra 42 horas', 'escala 5x2 app', 'app escala de trabalho', 'controle de horas app', 'divisor 210'] },
  'Pedágio free flow': { play: ['free flow pedágio', 'pagar pedágio placa', 'pedágio eletrônico'], match: /ped[áa]g|free ?flow|tag|toll|rodovia|sem parar|veloe|conect|cnh/i, suggest: ['free flow app', 'consultar free flow placa', 'app pedágio', 'como pagar free flow'] },
  'MEI: receita, teto e declaração': { play: ['mei', 'controle faturamento mei', 'das mei'], match: /\bmei\b|empreendedor/i, suggest: ['app mei', 'relatório mensal mei', 'controle faturamento mei', 'teto mei 2027', 'mei nota fiscal pessoa física 2027'] },
  'Locador pessoa física': { play: ['controle de aluguel', 'gestão de aluguéis', 'recibo de aluguel'], match: /alug|locad|inquilin|im[óo]ve|rent|landlord/i, ignore: /carro|car rental|comprar/i, suggest: ['app controle de aluguel', 'recibo de aluguel', 'aluguel reforma tributária', 'planilha aluguel'] },
  'Parar de apostar': { play: ['parar de apostar', 'bloquear apostas', 'gambling blocker'], match: /apost|gambl|\bbet|jogo|v[íi]cio|gamban|block/i, ignore: /palpite|tips|resultado|loteria|slot|casino/i, suggest: ['parar de apostar', 'como parar de apostar', 'app para parar de apostar', 'bloquear bets', 'autoexclusão bets'] },
  'Reino Unido: imposto trimestral (MTD)': { locale: GB, play: ['making tax digital income tax', 'self employed tax', 'landlord tax app'], match: /tax|mtd|account|invoice|book|sole|landlord|expense/i, suggest: ['mtd app', 'making tax digital app', 'free mtd software', 'mtd for landlords'] },
  'EUA: 80 horas do Medicaid e SNAP': { locale: US, play: ['medicaid work requirements', '80 hours tracker', 'volunteer hours tracker'], match: /hour|medicaid|volunt|service|snap|80|ebt/i, suggest: ['medicaid work requirements app', 'medicaid 80 hours', 'snap work requirements proof', 'volunteer hours log'] },
  'EUA: horas extras e gorjetas': { locale: US, play: ['overtime tracker', 'tip tracker', 'no tax on tips'], match: /tip|overtime|hour|shift|pay|wage/i, suggest: ['no tax on overtime calculator', 'tip tracker app', 'overtime tracker', 'no tax on tips log'] },
  'Depois da caneta: manter peso e músculo': { play: ['manter peso depois ozempic', 'contador de proteína', 'caneta emagrecedora'], match: /prote[íi]|peso|glp|ozemp|mounj|caneta|m[úu]scul|protein/i, suggest: ['parar mounjaro', 'desmame mounjaro', 'como manter o peso depois', 'app proteina', 'massa magra mounjaro'] },
  'Schengen 90/180': { locale: GB, play: ['schengen calculator', '90/180 days', 'visa days tracker'], match: /schengen|visa|90|days|residen|stay/i, suggest: ['schengen calculator', '90/180 rule', 'ees app', 'etias'] },
  'Corredor iniciante e calendário de provas': { play: ['calendário de corridas de rua', 'provas de corrida', 'começar a correr'], match: /corr|run|5k|10k|marat|prova/i, ignore: /cavalo|carro|moto|game|race car/i, suggest: ['calendário corrida de rua', 'app corrida iniciante', 'corridas de rua 2027', 'planilha corrida 5km'] },
  'Sair das dívidas': { play: ['sair das dívidas', 'controle de dívidas', 'quitar empréstimo'], match: /d[íi]vid|empr[ée]st|quit|debt|nome|serasa/i, suggest: ['app para sair das dívidas', 'planilha de dívidas', 'como quitar consignado clt', 'desenrola 3.0'] },
  'Produtor rural: notas e livro-caixa': { play: ['nota fiscal produtor rural', 'livro caixa produtor rural', 'gestão fazenda'], match: /rural|nota|fazend|agro|campo|produtor|pecu/i, suggest: ['nota fiscal produtor rural app', 'cnpj produtor rural 2027', 'livro caixa produtor rural'] },
  'Família e telas': { play: ['controle parental', 'tempo de tela filhos', 'tarefas e mesada'], match: /parent|filh|famil|tela|kid|tarefa|mesada|crian/i, suggest: ['controle parental', 'eca digital', 'app tempo de tela', 'combinado de telas'] },
};
const SETS = { finalistas: FINALISTS, d: FRENTE_D };
const set = process.argv.includes('--set') ? process.argv[process.argv.indexOf('--set') + 1] : 'finalistas';
if (!SETS[set]) throw new Error(`Conjunto desconhecido: ${set}`);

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
async function getText(url, lang = 'pt-BR,pt;q=0.9') {
  const res = await fetch(url, { headers: { 'accept-language': lang } });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.text();
}

// "5 mil+", "1 mi+", "500+" → número mínimo de instalações.
export function parseInstalls(label) {
  const m = label?.match(/([\d.,]+)\s*(mil|mi|bi|K|M|B)?\+?/);
  if (!m) return null;
  const mult = { mil: 1e3, mi: 1e6, bi: 1e9, K: 1e3, M: 1e6, B: 1e9 }[m[2]] ?? 1;
  return Number(m[1].replace(/\./g, '').replace(',', '.')) * mult;
}

export function parseDetails(html) {
  const installsLabel = html.match(/<div class="ClM7O">([^<]*)<\/div><div class="g1rdde">[Dd]ownloads/)?.[1];
  return {
    name: decode(html.match(/<title[^>]*>([^<]*)/)?.[1])?.replace(/ [–-] (Apps no Google Play|Apps on Google Play)$/, ''),
    rating: Number(html.match(/"ratingValue":"([\d.]+)"/)?.[1]) || null,
    ratings: Number(html.match(/"ratingCount":"(\d+)"/)?.[1]) || null,
    installsLabel: installsLabel?.replace(/&nbsp;|\u00a0/g, ' ') ?? null,
    installs: parseInstalls(installsLabel?.replace(/\u00a0/g, ' ')),
    updated: html.match(/(?:Atualizado em|Updated on)<\/div><div[^>]*>([^<]*)/)?.[1] ?? '',
    iap: />(Compras no app|In-app purchases)</.test(html),
    ads: />(Contém anúncios|Contains ads)</.test(html),
  };
}

const today = new Date().toISOString().slice(0, 10);
const out = [`# Demanda fora da App Store: Google Play e sugestões de busca (${today})`, '',
  'Brasil, em português, salvo indicação de outro país. Instalações são a faixa pública do Google Play ("5 mil+" = pelo menos 5 mil) e, pelo que se sabe, são mundiais e acumuladas, não usuários ativos. '
  + 'Sugestões do Google mostram que as pessoas buscam a frase, mas não quantas.', ''];
const cache = new Map();
let errors = 0;

for (const [cand, { play, suggest, match, ignore, locale }] of Object.entries(SETS[set])) {
  const { hl, gl } = locale ?? { hl: 'pt_BR', gl: 'BR' };
  const lang = locale ? 'en' : undefined;
  out.push(`## ${cand}${locale ? ` (loja ${gl})` : ''}`, '');
  const found = new Map();
  await pool(play, async (term) => {
    try {
      const html = await getText(`https://play.google.com/store/search?q=${encodeURIComponent(term)}&c=apps&hl=${hl}&gl=${gl}`, lang);
      const ids = [...new Set([...html.matchAll(/\/store\/apps\/details\?id=([\w.]+)/g)].map((m) => m[1]))].slice(0, PER_TERM);
      ids.forEach((id, i) => found.set(id, [...(found.get(id) ?? []), `${term} #${i + 1}`]));
    } catch (err) { errors++; out.push(`- erro na busca "${term}": ${err.message}`); }
  });
  const apps = (await pool([...found], async ([id, terms]) => {
    try {
      const key = `${id}|${gl}`;
      if (!cache.has(key)) cache.set(key, parseDetails(await getText(`https://play.google.com/store/apps/details?id=${id}&hl=${hl}&gl=${gl}`, lang)));
      return { id, terms, ...cache.get(key) };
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
      const [, list] = JSON.parse(await getText(`https://suggestqueries.google.com/complete/search?client=firefox&hl=${hl.replace('_', '-')}&gl=${gl.toLowerCase()}&oe=utf8&q=${encodeURIComponent(q)}`, lang));
      return `- "${q}": ${list.length ? list.join('; ') : 'nenhuma'}`;
    } catch (err) { errors++; return `- "${q}": erro (${err.message})`; }
  }));
  out.push('');
  console.log(`${cand}: ${apps.length} apps`);
}

mkdirSync('reports', { recursive: true });
const file = `reports/demanda-${today}${set === 'finalistas' ? '' : `-frente-${set}`}.md`;
writeFileSync(file, out.join('\n'));
console.log(`Relatório: ${file} (${errors} erros)`);
