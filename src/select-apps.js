// Seleciona os apps que terão as avaliações coletadas, a partir dos rankings e dos detalhes.
// Grava a lista na tabela selected_apps e o relatório em reports/selecao-AAAA-MM-DD.md.
// Uso: npm run select
import { mkdirSync, writeFileSync } from 'node:fs';
import { openDb, latestRunId } from './db.js';
import { EXCLUSIONS, GIANTS, LOW_PRIORITY_GENRES, LOW_PRIORITY_MAX, MANUAL_EXCLUSIONS, NICHES, NICHE_MAX, QUOTAS, SUBSCRIPTION } from './selection-rules.js';

const db = openDb();
const runId = latestRunId(db, 'rankings');
if (!runId) {
  console.error('Nenhuma coleta de rankings concluída. Rode: npm run rankings');
  process.exit(1);
}

// 1. Junta tudo de cada app num objeto só.
const apps = new Map();
for (const d of db.prepare('SELECT * FROM app_details WHERE app_id IN (SELECT app_id FROM rankings WHERE run_id = ?)').all(runId)) {
  if (!apps.has(d.app_id)) apps.set(d.app_id, { id: d.app_id, pos: { br: {}, us: {} } });
  if (d.exists_in_store) apps.get(d.app_id)[d.country] = d;
}
for (const r of db.prepare('SELECT country, list, app_id, min(position) AS p FROM rankings WHERE run_id = ? GROUP BY 1, 2, 3').all(runId)) {
  const a = apps.get(r.app_id);
  if (a) a.pos[r.country][r.list] = r.p;
}

const monthsAgo = (iso) => (iso ? (Date.now() - Date.parse(iso)) / (30.44 * 864e5) : null);
const log = (n) => Math.log10(Math.max(n, 1));
const near = (p, max) => (p ? Math.max(0, (max + 1 - p) / max) : 0); // 1 no topo, 0 fora

function exclusion(a) {
  const d = a.br ?? a.us;
  if (!d) return 'fora das duas lojas';
  if (/\bGames\b/.test(`${a.us?.genres ?? ''}, ${a.br?.genres ?? ''}`) || /\bJogos\b/.test(a.br?.genres ?? '')) return 'jogo';
  if (d.primary_genre === 'Developer Tools') return 'ferramenta para desenvolvedores';
  if (MANUAL_EXCLUSIONS[a.id]) return `manual: ${MANUAL_EXCLUSIONS[a.id]}`;
  if (GIANTS.test(d.artist)) return 'gigante';
  const name = [a.br, a.us].filter(Boolean).map((x) => `${x.name} ${x.artist}`).join(' ');
  const text = `${name} ${[a.br, a.us].filter(Boolean).map((x) => (x.description ?? '').slice(0, 600)).join(' ')}`;
  for (const { reason, where, genres, re } of EXCLUSIONS) {
    if (genres && !genres.includes(d.primary_genre)) continue;
    if (!re || re.test(where === 'name' ? name : text)) return reason;
  }
  return null;
}

// 2. Sinais e nota por frente. Cada sinal vira um texto legível no relatório.
function evaluate(a) {
  const br = a.br?.rating_count ?? 0;
  const us = a.us?.rating_count ?? 0;
  const brazilian = br >= 100 && br >= us; // mais avaliações aqui do que lá: produto com público brasileiro
  const sub = SUBSCRIPTION.test(`${a.br?.description ?? ''} ${a.us?.description ?? ''}`);
  const g = { br: a.pos.br.grossing, us: a.pos.us.grossing };
  const ratio = br ? us / br : Infinity;
  const result = {};

  const common = (country, d) => {
    const s = [];
    let score = 0;
    if (g[country]) { s.push(`faturamento #${g[country]} ${country.toUpperCase()}`); score += 2 * near(g[country], 100); }
    if (sub) { s.push('assinatura'); score += 0.5; }
    if (d.rating_count >= 100 && d.avg_rating < 4.5) { s.push(`nota ${d.avg_rating.toFixed(1)}`); score += Math.min(2, (4.5 - d.avg_rating) * 2); }
    const stale = monthsAgo(d.version_date);
    if (stale > 9) { s.push(`sem atualização há ${Math.round(stale)} meses`); score += 1; }
    const age = monthsAgo(d.release_date);
    if (age < 24 && d.rating_count >= 1000) { s.push(`novo e crescendo (${Math.round(age)} meses)`); score += 1; }
    return { s, score };
  };

  // Frente A: usado no Brasil, com dinheiro envolvido, e com avaliações suficientes para ler.
  if (a.br && br >= 200 && (g.br || a.pos.br.paid || (sub && a.pos.br.free <= 50))) {
    const { s, score } = common('br', a.br);
    if (brazilian) s.push('mais avaliações no BR que nos EUA');
    result.A = { signals: s, score: score + (brazilian ? 1.5 : 0) + log(br) / 4 };
  }
  // Frente B: fatura nos EUA e tem avaliações suficientes lá.
  if (a.us && us >= 1000 && g.us <= 60) {
    const { s, score } = common('us', a.us);
    result.B = { signals: s, score: score + log(us) / 4 };
  }
  // Frente C: fatura nos EUA, e no Brasil está indisponível ou quase sem uso.
  if (a.us && us >= 1000 && g.us <= 60 && (!a.br || (ratio >= 100 && !g.br))) {
    const { s, score } = common('us', a.us);
    s.push(a.br ? `${br ? Math.round(ratio) + 'x mais avaliações nos EUA' : 'sem avaliações no BR'}` : 'indisponível no BR');
    result.C = { signals: s, score: score + log(us) / 2 };
  }
  return result;
}

// 3. Aplica exclusões, pontua e escolhe por cota, com teto por categoria.
const excluded = new Map();
const pool = { A: [], B: [], C: [] };
for (const a of apps.values()) {
  const fronts = evaluate(a);
  if (!Object.keys(fronts).length) continue;
  const reason = exclusion(a);
  if (reason) {
    excluded.set(reason, [...(excluded.get(reason) ?? []), a]);
    continue;
  }
  for (const [f, v] of Object.entries(fronts)) pool[f].push({ a, ...v });
}

const nicheOf = (a) => {
  const name = `${a.br?.name ?? ''} ${a.us?.name ?? ''}`;
  return NICHES.find(([, re]) => re.test(name))?.[0] ?? null;
};
const nicheCount = {};
const cutByNiche = {};
const chosen = new Map();
for (const f of ['C', 'A', 'B']) {
  const perGenre = {};
  let n = 0;
  for (const c of pool[f].sort((x, y) => y.score - x.score)) {
    if (n >= QUOTAS[f].total) break;
    const genre = (c.a.us ?? c.a.br).primary_genre;
    const max = LOW_PRIORITY_GENRES.includes(genre) ? LOW_PRIORITY_MAX : QUOTAS[f].perGenre;
    const prev = chosen.get(c.a.id);
    if (!prev) {
      // Um app que já entrou por outra frente não gasta a cota desta.
      if ((perGenre[genre] ?? 0) >= max) continue;
      const niche = nicheOf(c.a);
      const key = `${niche} ${f === 'A' ? 'br' : 'us'}`;
      if (niche && (nicheCount[key] ?? 0) >= NICHE_MAX) {
        (cutByNiche[niche] ??= new Set()).add((c.a.br ?? c.a.us).name);
        continue;
      }
      if (niche) nicheCount[key] = (nicheCount[key] ?? 0) + 1;
      perGenre[genre] = (perGenre[genre] ?? 0) + 1;
      n++;
    }
    const entry = prev ?? { a: c.a, genre, fronts: [], signals: new Set(), score: 0 };
    entry.fronts.push(f);
    c.signals.forEach((s) => entry.signals.add(s));
    entry.score = Math.max(entry.score, c.score);
    chosen.set(c.a.id, entry);
  }
}

// 4. Grava. Os concorrentes achados por busca (source "busca") são de outro comando e ficam.
const at = new Date().toISOString();
db.exec("BEGIN; DELETE FROM selected_apps WHERE source = 'sinais'");
const ins = db.prepare('INSERT OR REPLACE INTO selected_apps (app_id, source, name, genre, fronts, signals, score, main_country, selected_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)');
for (const e of chosen.values()) {
  e.fronts.sort();
  const main = e.fronts[0] === 'A' ? 'br' : 'us';
  ins.run(e.a.id, 'sinais', (e.a[main] ?? e.a.us ?? e.a.br).name, e.genre, e.fronts.join(','), [...e.signals].join('; '), e.score, main, at);
}
db.exec('COMMIT');

// 5. Relatório.
const esc = (s) => String(s ?? '').replace(/\|/g, '/');
const num = (n) => (n == null ? '-' : n.toLocaleString('pt-BR'));
const out = [`# Seleção automática de apps`, '',
  `Gerado em ${at.slice(0, 10)} sobre a coleta de rankings #${runId}. Regras em \`src/selection-rules.js\` e \`src/select-apps.js\`.`, '',
  `**${chosen.size} apps por sinais.** Os concorrentes brasileiros achados por busca ficam em \`reports/concorrentes-AAAA-MM-DD.md\`.`, '',
  '| Frente | Elegíveis | Escolhidos (inclui repetidos entre frentes) |', '|---|---:|---:|',
  ...['A', 'B', 'C'].map((f) => `| ${f} | ${pool[f].length} | ${[...chosen.values()].filter((e) => e.fronts.includes(f)).length} |`), '',
  'A escolha diz onde vale ler reclamações. Não é avaliação de oportunidade.', ''];
const genres = [...new Set([...chosen.values()].map((e) => e.genre))].sort();
for (const genre of genres) {
  out.push(`## ${genre}`, '', '| App | Frentes | Aval. BR | Aval. EUA | Sinais |', '|---|---|---:|---:|---|');
  for (const e of [...chosen.values()].filter((x) => x.genre === genre).sort((x, y) => y.score - x.score)) {
    out.push(`| ${esc((e.a.br ?? e.a.us).name)} | ${e.fronts.join(', ')} | ${num(e.a.br?.rating_count)} | ${num(e.a.us?.rating_count)} | ${esc([...e.signals].join('; '))} |`);
  }
  out.push('');
}
out.push('## Cortados pelo teto por nicho', '', `No máximo ${NICHE_MAX} apps de cada nicho com muitos clones na frente A, e o mesmo nas frentes B e C.`, '',
  ...Object.entries(cutByNiche).map(([n, l]) => `- **${n}** (${l.size}): ${[...l].slice(0, 12).map(esc).join('; ')}${l.size > 12 ? '…' : ''}`), '');
out.push('## Excluídos por regra', '', 'Apps que tinham sinal, mas caíram numa regra de exclusão. Serve para conferir se alguma regra está errando.', '');
for (const [reason, list] of [...excluded].sort((x, y) => y[1].length - x[1].length)) {
  const names = list.sort((x, y) => Math.max(y.br?.rating_count ?? 0, y.us?.rating_count ?? 0) - Math.max(x.br?.rating_count ?? 0, x.us?.rating_count ?? 0)).map((a) => esc((a.br ?? a.us)?.name ?? a.id));
  out.push(`- **${reason}** (${list.length}): ${names.join('; ')}`);
}
mkdirSync('reports', { recursive: true });
const file = `reports/selecao-${at.slice(0, 10)}.md`;
writeFileSync(file, out.join('\n') + '\n');
console.log(out.slice(0, 12).join('\n'));
console.log(`Relatório salvo em ${file}`);
