// Revisão adversária (passo 6): procura na loja concorrentes dos melhores candidatos que não
// apareceram nos rankings coletados. Só busca e descreve, sem opinião.
// Gera reports/revisao-busca-AAAA-MM-DD.md.
// Uso: npm run review-search             (candidatos 1 a 10)
//      npm run review-search -- --set 2  (candidatos 11 a 25)
// Search API: cerca de 20 chamadas por minuto; o intervalo padrão é 3,5 s.
import { mkdirSync, writeFileSync } from 'node:fs';
import { getJson, parseLookupResult, searchUrl } from './apple.js';
import { openDb } from './db.js';

const DELAY = Number(process.env.REQUEST_DELAY_MS ?? 3500);
const MIN_RATINGS = 50;
const SHOW = 12;

// Candidato → termos de busca por país (como o público buscaria).
const SET1 = {
  '1. Quilometragem': { us: ['mileage tracker', 'mileage log for taxes', 'gps mileage tracker'], br: ['controle de quilometragem', 'registro de km rodados', 'km motorista aplicativo'] },
  '2. Agenda de autônomo com lembrete': { br: ['agenda para manicure', 'agenda salão de beleza', 'agendamento clientes lembrete whatsapp', 'agenda para psicólogo'] },
  '3. PDV e estoque com grade': { br: ['controle de estoque loja de roupas', 'pdv celular', 'sistema de vendas loja', 'controle de estoque grade tamanho'] },
  '4. Pelada e time amador': { br: ['pelada futebol', 'sorteio de times', 'organizar futebol amigos', 'racha futebol'] },
  '5. Registro de treino': { br: ['ficha de treino academia', 'registro de treino', 'treino musculação'], us: ['workout tracker', 'gym log'] },
  '6. Rotina do bebê': { br: ['rotina do bebê', 'amamentação app', 'sono do bebê', 'mamadas e fraldas'] },
  '7. GLP-1': { br: ['ozempic', 'mounjaro', 'glp-1', 'caneta emagrecer controle'] },
  '8. Calorias com base brasileira': { br: ['contador de calorias', 'diário alimentar', 'calorias por foto'] },
  '9. Devocional com foco': { br: ['devocional diário', 'bíblia bloquear apps', 'leitura bíblica plano'], us: ['bible screen time', 'bible app block'] },
  '10. Rotas para caminhoneiro': { br: ['gps caminhão', 'rota caminhoneiro', 'gps para caminhoneiro', 'frete caminhoneiro'] },
};
const SET2 = {
  '11. Finanças com lançamento manual': { br: ['controle financeiro', 'controle de gastos', 'planilha de gastos'] },
  '12. Escala de plantão': { br: ['escala de plantão', 'plantão médico', 'controle de plantões'] },
  '13. Meditação em português': { br: ['meditação guiada', 'meditação para dormir', 'sons para dormir'] },
  '14. Bloqueio de telemarketing': { br: ['bloquear ligações spam', 'bloquear telemarketing', 'identificador de chamadas'] },
  '15. Cardápio com preço': { br: ['cardápio semanal', 'planejar refeições', 'lista de compras receitas'], us: ['budget meal planner', 'meal plan grocery list'] },
  '16. Alfabetização infantil': { br: ['alfabetização infantil', 'aprender a ler crianças', 'jogos de alfabetização'] },
  '17. Cuidado de plantas': { br: ['identificar plantas', 'cuidar de plantas', 'lembrete regar plantas'] },
  '18. Divisão de despesas': { br: ['dividir despesas', 'dividir contas amigos', 'racha conta'] },
  '19. Orçamento e recibo': { br: ['fazer orçamento', 'orçamento e recibo', 'recibo de pagamento'] },
  '20. Flashcards': { br: ['flashcards', 'repetição espaçada', 'flashcards concurso'] },
  '21. Investimentos e IR': { br: ['carteira de investimentos', 'controle de investimentos renda fixa', 'imposto de renda ações'] },
  '22. Indenizações': { us: ['class action settlement', 'settlement finder', 'unclaimed money'] },
  '23. Pais separados': { br: ['guarda compartilhada', 'pais separados', 'coparentalidade'] },
  '24. Mapa rural': { br: ['car imóvel rural', 'mapa fazenda limites', 'medir área terreno'] },
  '25. Autocuidado com bichinho': { br: ['bichinho virtual autocuidado', 'autocuidado', 'diário de humor'] },
};
const set = process.argv.includes('--set') ? process.argv[process.argv.indexOf('--set') + 1] : '1';
const CANDIDATES = set === '2' ? SET2 : SET1;

const db = openDb();
const known = new Set(db.prepare('SELECT app_id FROM selected_apps').all().map((r) => r.app_id));
const inRankings = new Set(db.prepare('SELECT DISTINCT app_id FROM rankings').all().map((r) => r.app_id));
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const fmt = (n) => (n == null ? '–' : Number(n).toLocaleString('pt-BR'));
const today = new Date().toISOString().slice(0, 10);

const out = [`# Revisão adversária: busca de concorrentes na loja, grupo ${set} (${today})`, ''];
out.push(`Busca na Search API da Apple pelos termos que o público usaria, para ${set === '2' ? 'os candidatos 11 a 25' : 'os 10 primeiros'} de \`docs/candidatos.md\`. Lista os apps com ${MIN_RATINGS} ou mais avaliações, do maior para o menor. Marcas: **novo** = não estava nos 303 apps selecionados; (r) = aparece em algum ranking coletado. Datas: lançamento / última versão.`, '');

for (const [cand, byCountry] of Object.entries(CANDIDATES)) {
  out.push(`## ${cand}`, '');
  for (const [country, terms] of Object.entries(byCountry)) {
    const apps = new Map();
    for (const term of terms) {
      try {
        const res = (await getJson(searchUrl(term, country))).results.filter((r) => r.trackId).map(parseLookupResult);
        res.forEach((d, i) => {
          const a = apps.get(d.appId) ?? { ...d, terms: [] };
          a.terms.push(`${term} #${i + 1}`);
          apps.set(d.appId, a);
        });
      } catch (err) {
        out.push(`- erro na busca "${term}" (${country}): ${err.message}`);
      }
      await sleep(DELAY);
    }
    const list = [...apps.values()].filter((a) => (a.ratingCount ?? 0) >= MIN_RATINGS).sort((a, b) => b.ratingCount - a.ratingCount).slice(0, SHOW);
    out.push(`**${country.toUpperCase()}** (termos: ${terms.join('; ')}). ${apps.size} apps distintos, ${list.length} mostrados.`, '');
    out.push('| App | Desenvolvedor | Avaliações | Nota | Preço | Datas | Achado em |', '|---|---|---|---|---|---|---|');
    for (const a of list) {
      const flag = known.has(a.appId) ? '' : ' **novo**';
      const r = inRankings.has(a.appId) ? ' (r)' : '';
      out.push(`| ${a.name}${flag}${r} | ${a.artist ?? ''} | ${fmt(a.ratingCount)} | ${a.avgRating?.toFixed(1) ?? '–'} | ${a.formattedPrice ?? ''} | ${a.releaseDate?.slice(0, 7) ?? ''} / ${a.versionDate?.slice(0, 7) ?? ''} | ${a.terms.slice(0, 2).join('; ')} |`);
    }
    out.push('');
    console.log(`${cand} ${country}: ${apps.size} apps`);
  }
}

mkdirSync('reports', { recursive: true });
const file = `reports/revisao-busca-${today}${set === '2' ? '-grupo2' : ''}.md`;
writeFileSync(file, out.join('\n'));
console.log(`Relatório: ${file}`);
