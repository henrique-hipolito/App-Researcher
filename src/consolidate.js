// Consolida os agrupamentos (review_groups) entre apps: temas transversais e um resumo compacto por nicho.
// Não chama modelo de linguagem: só lê o banco. Gera reports/consolidacao-AAAA-MM-DD.md,
// que é a matéria-prima de docs/candidatos.md.
// Uso: npm run consolidate
import { mkdirSync, writeFileSync } from 'node:fs';
import { openDb, latestRunId } from './db.js';
import { NEEDS } from './needs.js';

const MIN_QTD = 3; // temas com contagem menor são ruído (ver status de 21/12/2026)
const db = openDb();
const runId = latestRunId(db, 'rankings');

// Famílias de dor genéricas, que aparecem em qualquer nicho. Casam com tema + descrição (em português).
const FAMILIES = [
  ['Cobrança confusa, teste grátis que cobra', /cobran|cobrad|teste gr[áa]t|per[íi]odo de teste|renova[çc][ãa]o autom|sem aviso/i],
  ['Cancelamento ou reembolso difícil', /cancel|reembols|estorno/i],
  ['Paywall: quase tudo pago, versão grátis inútil', /paywall|bloquead\w* (por|para|atr[áa]s)|exige (assinatura|pagamento)|vers[ãa]o gratuita|s[óo] (com|no) (plano|premium|assinatura)|atr[áa]s de (paywall|assinatura)/i],
  ['Preço alto', /\bcaro\b|cara\b|pre[çc]o (alto|elevado|abusivo)|aumento de pre[çc]o|valor alto/i],
  ['Anúncios em excesso', /an[úu]nci|propaganda/i],
  ['Travamentos, lentidão e bugs', /trav|fecha sozinho|lent|congel|bug|crash|n[ãa]o abre/i],
  ['Login, cadastro e conta', /login|cadastr|senha|c[óo]digo de verifica|acessar a conta|entrar na conta/i],
  ['Suporte que não responde', /suporte|atendimento/i],
  ['Perda de dados ou progresso', /perd\w* (de )?(dados|progresso|hist[óo]rico|treinos|registros)|sumi|apagad|reset/i],
  ['Sincronização e integração falham', /sincroniz|integra[çc]|open finance|apple watch|healthkit|apple sa[úu]de/i],
  ['Atualização piorou o app', /atualiza[çc][ãa]o|nova vers[ãa]o|redesign|mudan[çc]a de interface/i],
  ['Conteúdo, dados ou resultado imprecisos', /imprecis|incorret|errad|n[ãa]o reconhece|precis[ãa]o/i],
];

const pct = (a, b) => (b ? Math.round((100 * a) / b) : 0);
const fmt = (n) => (n == null ? '–' : Number(n).toLocaleString('pt-BR'));

// Dados por app.
const sel = new Map(db.prepare('SELECT * FROM selected_apps').all().map((s) => [s.app_id, s]));
const det = {};
for (const d of db.prepare('SELECT app_id, country, exists_in_store, rating_count, avg_rating, formatted_price FROM app_details').all()) {
  (det[d.app_id] ??= {})[d.country] = d;
}
const pos = {};
for (const r of db.prepare('SELECT app_id, country, list, min(position) p FROM rankings WHERE run_id = ? GROUP BY 1, 2, 3').all(runId)) {
  ((pos[r.app_id] ??= {})[r.country] ??= {})[r.list] = r.p;
}
const iap = {};
for (const r of db.prepare('SELECT app_id, country, has_iap FROM app_iap').all()) (iap[r.app_id] ??= {})[r.country] = r.has_iap;

// Necessidade (Frente C): concorrentes brasileiros achados pela busca e os apps americanos de referência.
const needOf = {};
for (const r of db.prepare('SELECT DISTINCT need, app_id FROM search_results WHERE relevant = 1').all()) needOf[r.app_id] ??= r.need;
for (const [need, { like }] of Object.entries(NEEDS)) {
  const names = like.split(',').map((s) => s.trim().toLowerCase()).filter(Boolean);
  for (const s of sel.values()) {
    const n = (s.name ?? '').toLowerCase();
    if (names.some((x) => n.startsWith(x))) needOf[s.app_id] ??= need;
  }
}

const groups = db.prepare("SELECT app_id, country, n_reviews, result FROM review_groups WHERE status = 'ok'").all()
  .map((g) => ({ ...g, r: JSON.parse(g.result), s: sel.get(g.app_id) }));

// 1. Famílias genéricas: em quantos apps e com que peso, por país.
const fam = FAMILIES.map(([name]) => ({ name, br: { apps: 0, qtd: 0, rev: 0 }, us: { apps: 0, qtd: 0, rev: 0 }, top: [] }));
const genericTheme = (c) => FAMILIES.findIndex(([, re]) => re.test(`${c.tema} ${c.descricao}`));
for (const g of groups) {
  const seen = new Set();
  for (const c of g.r.reclamacoes) {
    if (c.qtd < MIN_QTD) continue;
    const i = genericTheme(c);
    if (i < 0) continue;
    const f = fam[i][g.country];
    f.qtd += c.qtd;
    if (!seen.has(i)) { seen.add(i); f.apps++; f.rev += g.n_reviews; }
    fam[i].top.push({ g, c, share: c.qtd / g.n_reviews });
  }
}

// 2. Resumo compacto por categoria e app: temas específicos (não genéricos) com qtd >= MIN_QTD.
const line = (c) => `${c.tema} (${c.qtd}${c.gravidade ? `, ${c.gravidade}` : ''})`;
const byGenre = new Map();
for (const g of groups) {
  const genre = g.s?.genre ?? '?';
  if (!byGenre.has(genre)) byGenre.set(genre, new Map());
  const m = byGenre.get(genre);
  if (!m.has(g.app_id)) m.set(g.app_id, []);
  m.get(g.app_id).push(g);
}

const out = [];
const today = new Date().toISOString().slice(0, 10);
out.push(`# Consolidação dos agrupamentos (${today})`, '');
out.push(`Fonte: ${groups.length} agrupamentos de app e país (Claude Haiku 5.5, 21/12/2026), rankings da coleta ${runId} e detalhes das lojas.`);
out.push(`Temas com contagem abaixo de ${MIN_QTD} foram descartados como ruído. As contagens são do modelo e aproximadas: servem para ordenar, não como estatística. Porcentagem = qtd do tema / avaliações lidas daquele app e país; mede do que se reclama, não quanto da base está insatisfeita.`, '');

out.push('## 1. Dores transversais (aparecem em muitos nichos)', '');
out.push('Apps com o tema entre as reclamações (qtd ≥ 3). "Avaliações" é a soma das avaliações lidas desses apps.', '');
out.push('| Dor | Apps BR | Apps EUA | Qtd BR | Qtd EUA | Maior peso (app, país, % das avaliações) |', '|---|---|---|---|---|---|');
for (const f of [...fam].sort((a, b) => b.br.apps + b.us.apps - (a.br.apps + a.us.apps))) {
  const top = f.top.filter((t) => t.g.n_reviews >= 100).sort((a, b) => b.share - a.share).slice(0, 4)
    .map((t) => `${t.g.s?.name?.slice(0, 28)} ${t.g.country.toUpperCase()} ${Math.round(100 * t.share)}%`).join('; ');
  out.push(`| ${f.name} | ${f.br.apps} | ${f.us.apps} | ${fmt(f.br.qtd)} | ${fmt(f.us.qtd)} | ${top} |`);
}
out.push('');

out.push('## 2. Por categoria e app', '');
out.push('Por app: frentes, sinais da seleção, nota e nº de avaliações nas lojas (BR / EUA), melhor posição em faturamento (BR / EUA), necessidade da Frente C quando houver. Por país: avaliações lidas, dores genéricas presentes (iniciais) e os temas específicos de reclamação (R) e pedido (P).', '');
const famAbbr = ['cobrança', 'cancelar', 'paywall', 'preço', 'anúncios', 'bugs', 'login', 'suporte', 'perda', 'sincron.', 'atualiz.', 'imprecisão'];
for (const [genre, apps] of [...byGenre].sort((a, b) => a[0].localeCompare(b[0]))) {
  out.push(`### ${genre}`, '');
  for (const [appId, gs] of apps) {
    const s = gs[0].s ?? {};
    const d = det[appId] ?? {};
    const p = pos[appId] ?? {};
    const rating = (x) => (x?.exists_in_store ? `${x.avg_rating?.toFixed(1) ?? '–'}★ ${fmt(x.rating_count)}` : 'ausente');
    const need = needOf[appId] ? ` · necessidade: ${needOf[appId]}` : '';
    out.push(`**${s.name}** (${appId}) · frentes ${s.fronts ?? '–'} · BR ${rating(d.br)} / EUA ${rating(d.us)} · faturamento BR ${p.br?.grossing ?? '–'} / EUA ${p.us?.grossing ?? '–'}${need}`);
    if (s.signals) out.push(`  sinais: ${s.signals}`);
    for (const g of gs.sort((a, b) => a.country.localeCompare(b.country))) {
      const gen = new Set();
      const spec = [];
      for (const c of g.r.reclamacoes) {
        if (c.qtd < MIN_QTD) continue;
        const i = genericTheme(c);
        if (i >= 0) gen.add(famAbbr[i]); else spec.push(line(c));
      }
      const peds = g.r.pedidos.filter((c) => c.qtd >= MIN_QTD).map(line);
      out.push(`- ${g.country.toUpperCase()} (${g.n_reviews} lidas)${gen.size ? ` · genéricas: ${[...gen].join(', ')}` : ''}`);
      if (spec.length) out.push(`  R: ${spec.join('; ')}`);
      if (peds.length) out.push(`  P: ${peds.join('; ')}`);
    }
    out.push('');
  }
}

mkdirSync('reports', { recursive: true });
const file = `reports/consolidacao-${today}.md`;
writeFileSync(file, out.join('\n'));
console.log(`${groups.length} agrupamentos consolidados. Relatório: ${file}`);
