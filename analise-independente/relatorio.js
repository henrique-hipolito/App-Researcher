// Relatório da análise independente: toda contagem sai de SQL sobre classificacao.db (gerado por classificar.js).
// Lê data/app-researcher.db só para leitura (nomes, categorias, frentes). Grava analise-independente/consolidacao-<data>.md.
//
// Uso: node analise-independente/relatorio.js
import { writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { DatabaseSync } from 'node:sqlite';

const HERE = dirname(fileURLToPath(import.meta.url));
const db = new DatabaseSync(join(HERE, 'classificacao.db'));
db.exec(`ATTACH DATABASE '${join(HERE, '..', 'data', 'app-researcher.db').replace(/'/g, "''")}' AS src`);
// O ATTACH não tem modo só leitura no node:sqlite; este script só faz SELECT em src.

const all = (sql, ...p) => db.prepare(sql).all(...p);
const one = (sql, ...p) => db.prepare(sql).get(...p);
const pct = (a, b) => (b ? `${((100 * a) / b).toFixed(1)}%` : '-');
const esc = (s) => String(s ?? '').replace(/\|/g, '/').replace(/\s+/g, ' ');

const tot = one(`SELECT count(*) n, sum(country='br') br, sum(country='us') us,
  sum(rating<=3) neg, sum(country='br' AND rating<=3) neg_br, sum(country='us' AND rating<=3) neg_us,
  min(classificado_em) ini, max(classificado_em) fim FROM classificacoes`);
if (!tot.n) { console.log('Nada classificado ainda.'); process.exit(0); }
const pend = one(`SELECT count(*) n FROM src.reviews r JOIN src.selected_apps s ON s.app_id = r.app_id
  WHERE r.rating <= 4 AND NOT EXISTS (SELECT 1 FROM classificacoes c WHERE c.review_id = r.review_id AND c.country = r.country)`).n;
const cost = one(`SELECT coalesce(sum(custo_usd),0) v, group_concat(DISTINCT modelo) m FROM lotes`);
const desc = Object.fromEntries(all(`SELECT eixo || ':' || codigo k, descricao FROM taxonomia`).map((r) => [r.k, r.descricao]));

const out = [];
const date = new Date().toISOString().slice(0, 10);
out.push(`# Consolidação independente das avaliações (${date})`, '');
out.push('## Como ler', '');
out.push(`- **Fato:** cada avaliação de 1 a 4 estrelas dos apps selecionados foi classificada uma a uma por ${cost.m ?? "claude-haiku-5-5"} (Batch API) numa lista fixa de códigos (taxonomia.json). As contagens abaixo são SQL sobre essa classificação, não estimativa do modelo.`);
out.push(`- **Limite:** o código de cada avaliação é julgamento de um modelo pequeno. Há exemplos citados por código para conferir. A porcentagem mede do que se reclama, não quanto da base está insatisfeita.`);
out.push(`- **Base:** ${tot.n} avaliações classificadas (BR ${tot.br}, EUA ${tot.us}); negativas de 1 a 3 estrelas: ${tot.neg} (BR ${tot.neg_br}, EUA ${tot.neg_us}). Pendentes: ${pend}. Custo: US$ ${cost.v.toFixed(3)}.`);
out.push(`- **Peso por app:** apps com muitas avaliações pesam mais nas contagens brutas. Por isso cada tabela traz também em quantos apps o código aparece em pelo menos 5% das negativas (mínimo de 3 avaliações).`);
out.push('');

// Base de apps por país: negativas por app, para a métrica "apps onde pesa".
db.exec(`CREATE TEMP TABLE negapp AS SELECT app_id, country, count(*) n FROM classificacoes WHERE rating <= 3 GROUP BY app_id, country`);

function codeTable(eixo, title, note) {
  const rows = all(`
    WITH c AS (
      SELECT k.codigo, k.country, k.app_id, count(*) n FROM codigos k JOIN classificacoes x USING (review_id, country)
      WHERE k.eixo = ? AND x.rating <= 3 GROUP BY k.codigo, k.country, k.app_id)
    SELECT c.codigo,
      sum(CASE WHEN c.country='br' THEN c.n END) br, sum(CASE WHEN c.country='us' THEN c.n END) us,
      sum(CASE WHEN c.country='br' AND c.n >= 3 AND c.n >= 0.05 * a.n THEN 1 ELSE 0 END) apps_br,
      sum(CASE WHEN c.country='us' AND c.n >= 3 AND c.n >= 0.05 * a.n THEN 1 ELSE 0 END) apps_us
    FROM c JOIN negapp a ON a.app_id = c.app_id AND a.country = c.country
    GROUP BY c.codigo ORDER BY coalesce(br,0) * 1.0 / ? DESC`, eixo, tot.neg_br);
  out.push(`## ${title}`, '', note, '');
  out.push('| Código | O que é | BR (n) | BR % neg. | EUA (n) | EUA % neg. | BR/EUA | Apps BR | Apps EUA |', '|---|---|---|---|---|---|---|---|---|');
  for (const r of rows) {
    const br = r.br ?? 0, us = r.us ?? 0;
    const ratio = us ? ((br / tot.neg_br) / (us / tot.neg_us)).toFixed(2) : '-';
    out.push(`| ${r.codigo} | ${esc(desc[`${eixo}:${r.codigo}`])} | ${br} | ${pct(br, tot.neg_br)} | ${us} | ${pct(us, tot.neg_us)} | ${ratio} | ${r.apps_br} | ${r.apps_us} |`);
  }
  out.push('');
}
codeTable('queixa', 'Queixas (avaliações de 1 a 3 estrelas)', 'BR/EUA acima de 1 = proporcionalmente mais citado no Brasil.');
codeTable('lacuna', 'Lacunas e pedidos (1 a 3 estrelas)', 'Só marcado quando a avaliação diz o que falta.');
codeTable('publico', 'Público ou situação (1 a 3 estrelas)', 'Só marcado quando a avaliação diz quem a pessoa é ou em que situação está.');

// Pedidos em avaliações de 4 estrelas (gente que gosta e quer mais).
const r4 = all(`SELECT k.codigo, sum(k.country='br') br, sum(k.country='us') us FROM codigos k JOIN classificacoes x USING (review_id, country)
  WHERE k.eixo = 'lacuna' AND x.rating = 4 GROUP BY k.codigo ORDER BY br DESC`);
const n4 = one(`SELECT sum(country='br') br, sum(country='us') us FROM classificacoes WHERE rating = 4`);
out.push('## Lacunas em avaliações de 4 estrelas', '', `Base: ${n4.br} avaliações BR e ${n4.us} EUA com 4 estrelas. Quem dá 4 e pede algo gosta do app e diz o que faltaria.`, '');
out.push('| Código | BR | EUA |', '|---|---|---|');
for (const r of r4) out.push(`| ${r.codigo} | ${r.br} | ${r.us} |`);
out.push('');

// Gravidade: quanto de cada queixa diz que largou o app.
out.push('## O que faz largar o app (1 a 3 estrelas, Brasil)', '', 'Fração das avaliações com o código em que a pessoa diz que desinstalou, cancelou, pediu reembolso ou trocou de app.', '');
out.push('| Queixa | BR (n) | Largou | % largou |', '|---|---|---|---|');
for (const r of all(`SELECT k.codigo, count(*) n, sum(x.gravidade='largou') l FROM codigos k JOIN classificacoes x USING (review_id, country)
  WHERE k.eixo='queixa' AND x.rating<=3 AND k.country='br' GROUP BY k.codigo HAVING n >= 30 ORDER BY l DESC`))
  out.push(`| ${r.codigo} | ${r.n} | ${r.l} | ${pct(r.l, r.n)} |`);
out.push('');

// Público × lacuna no Brasil: quem pede o quê.
out.push('## Quem pede o quê no Brasil (público × lacuna, 1 a 4 estrelas)', '', 'Pares com pelo menos 5 avaliações.', '');
out.push('| Público | Lacuna | n | Apps |', '|---|---|---|---|');
for (const r of all(`SELECT p.codigo pub, l.codigo lac, count(*) n, count(DISTINCT p.app_id) apps
  FROM codigos p JOIN codigos l ON l.review_id = p.review_id AND l.country = p.country AND l.eixo = 'lacuna'
  WHERE p.eixo = 'publico' AND p.country = 'br' AND l.codigo <> 'outra_lacuna'
  GROUP BY pub, lac HAVING n >= 5 ORDER BY n DESC LIMIT 40`))
  out.push(`| ${r.pub} | ${r.lac} | ${r.n} | ${r.apps} |`);
out.push('');

// Por categoria: lacunas e queixas que mais aparecem no Brasil.
out.push('## Por categoria (Brasil, 1 a 4 estrelas)', '', 'Os 4 códigos de lacuna e de público mais citados em cada categoria, com quantos apps.', '');
const genres = all(`SELECT s.genre, count(*) n FROM classificacoes x JOIN src.selected_apps s ON s.app_id = x.app_id WHERE x.country='br' GROUP BY s.genre ORDER BY n DESC`);
for (const g of genres) {
  const top = (eixo) => all(`SELECT k.codigo, count(*) n, count(DISTINCT k.app_id) apps FROM codigos k JOIN src.selected_apps s ON s.app_id = k.app_id
    WHERE k.eixo = ? AND k.country = 'br' AND s.genre = ? AND k.codigo NOT IN ('outra_lacuna') GROUP BY k.codigo ORDER BY n DESC LIMIT 4`, eixo, g.genre)
    .map((r) => `${r.codigo} ${r.n} (${r.apps} apps)`).join('; ') || '-';
  out.push(`- **${g.genre}** (${g.n} avaliações): lacunas: ${top('lacuna')}. Público: ${top('publico')}.`);
}
out.push('');

// Apps em que cada lacuna mais pesa no Brasil (onde está a oportunidade concreta).
out.push('## Onde cada lacuna aparece (Brasil, 1 a 4 estrelas)', '', 'Até 5 apps por lacuna, com a frente de origem (A = app brasileiro, B = estrangeiro, C = funciona lá fora e é fraco aqui).', '');
for (const { codigo } of all(`SELECT codigo FROM codigos WHERE eixo='lacuna' AND country='br' GROUP BY codigo HAVING count(*) >= 10 ORDER BY count(*) DESC`)) {
  const apps = all(`SELECT s.name, s.fronts, count(*) n FROM codigos k JOIN src.selected_apps s ON s.app_id = k.app_id
    WHERE k.eixo='lacuna' AND k.codigo = ? AND k.country='br' GROUP BY k.app_id ORDER BY n DESC LIMIT 5`, codigo)
    .map((r) => `${esc(r.name).slice(0, 30)} [${r.fronts}] ${r.n}`).join('; ');
  out.push(`- **${codigo}:** ${apps}`);
}
out.push('');

// Textos livres de outra_queixa / outra_lacuna: o que a lista não cobre.
out.push('## O que a lista não cobre (campo "novo", Brasil)', '', 'Descrições curtas do modelo quando usou outra_queixa ou outra_lacuna. Repetições indicam um código que faltou.', '');
for (const r of all(`SELECT lower(novo) t, count(*) n, count(DISTINCT app_id) apps FROM classificacoes WHERE country='br' AND novo IS NOT NULL AND novo <> ''
  GROUP BY t ORDER BY n DESC LIMIT 60`)) out.push(`- ${esc(r.t)} (${r.n}, ${r.apps} apps)`);
out.push('');

// Exemplos para conferência: 2 por código de lacuna e público no Brasil.
out.push('## Exemplos para conferir (Brasil)', '', 'Duas avaliações sorteadas por código. Servem para checar se a classificação faz sentido.', '');
for (const { eixo, codigo } of all(`SELECT DISTINCT eixo, codigo FROM codigos WHERE country='br' AND eixo IN ('lacuna','publico') ORDER BY eixo, codigo`)) {
  out.push(`**${eixo}: ${codigo}**`, '');
  for (const r of all(`SELECT r.rating, r.title, r.content, s.name FROM codigos k JOIN src.reviews r ON r.review_id = k.review_id AND r.country = k.country
    JOIN src.selected_apps s ON s.app_id = k.app_id WHERE k.eixo = ? AND k.codigo = ? AND k.country = 'br' ORDER BY random() LIMIT 2`, eixo, codigo))
    out.push(`- ${esc(r.name).slice(0, 30)}, ★${r.rating}: "${esc(`${r.title ?? ''}. ${r.content ?? ''}`).slice(0, 280)}"`);
  out.push('');
}

const file = join(HERE, `consolidacao-${date}.md`);
writeFileSync(file, out.join('\n'));
console.log(`Relatório: ${file}`);
