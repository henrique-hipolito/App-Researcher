# Spec: busca de ideias de app a partir de dados da App Store

> Reescrita em 16/12/2026 para organizar o projeto em quatro frentes (A, B, C e D) e registrar o plano da versão ampla. Este documento é a referência para o Claude: o que o Henrique quer, como trabalhar e o que já se aprendeu. O andamento fica em [`status.md`](status.md).

## Contexto

O Henrique é desenvolvedor (Node.js, integrações, automação) e quer criar um produto digital, app ou site. No início, vai trabalhar sozinho. O modelo de negócio procurado:

- **Sem venda ativa.** O cliente encontra o produto, testa e assina sozinho. A aquisição vem de conteúdo orgânico (TikTok, Reels, SEO, busca na loja) e de tráfego pago.
- **Receita principal por assinatura ou pagamento único.** Anúncio pode complementar a receita, mas não sustentá-la.
- **Público consumidor final**, ou profissional autônomo que compra por conta própria. Nada que dependa de equipe comercial, reunião ou processo de compra de empresa.
- **Mercado:** o foco é o Brasil, mas lançar lá fora (em inglês) também vale, com ou sem uma versão brasileira depois (ver Frente B).

Ainda não há ideia escolhida. O objetivo é gerar e avaliar candidatos de forma sistemática, a partir de dados, e não validar uma ideia prévia.

## O que o Henrique espera do trabalho

Registrado a partir das conversas de 09 a 16/12/2026:

- **Amplitude antes de profundidade.** Em 16/12/2026 ele avaliou o trabalho feito até ali como "raso, resumido e com pouca alternativa". Os erros foram:
  - escolher 5 temas cedo demais, por julgamento;
  - usar poucos apps por tema;
  - tirar uma ideia por tema;
  - contar reclamações por palavra-chave.

  O caminho é uma varredura larga, com muitos candidatos vindos das quatro frentes, e só depois afunilar.
- **Opinião honesta.** Ele pergunta se o resultado faz sentido e se daria resultado. Responder com franqueza, incluindo "não apostaria nisso" quando for o caso, e dizer o que falta para ter confiança.
- **Reclamação não é prova de mercado.** Reclamação mostra o que irrita quem já usa. Não prova que alguém vai trocar de app e pagar. Toda ideia precisa ser cruzada com demanda (busca, ranking), disposição a pagar e um ângulo de distribuição.
- **Separar coleta de análise** para evitar viés (ver "Organização do trabalho em agentes").
- **Entregar, não só planejar.** Avançar sem pedir permissão a cada passo. Perguntar só o que bloqueia, ou decisões que são dele.
- **Idioma:** tudo em português do Brasil: conversa, relatórios, documentos e mensagens de commit.

## As quatro frentes

| Frente | Pergunta | De onde vem a ideia | Para onde lançar |
|---|---|---|---|
| **A. Lacunas em apps brasileiros** | O que os usuários brasileiros reclamam ou pedem nos apps que já usam? | Avaliações brasileiras de apps populares no Brasil | Brasil |
| **B. Lacunas em apps estrangeiros** | O que os usuários de fora reclamam ou pedem nos apps que já usam? | Avaliações americanas (e de outros países, se ampliar) | Lá fora, em inglês, **e/ou** uma versão brasileira, se o problema também existir aqui |
| **C. Funciona lá fora, fraco ou ausente aqui** | Que app relevante nos EUA não tem equivalente brasileiro, ou tem um pouco usado, mal avaliado ou negligenciado? | Comparação de rankings EUA × Brasil por categoria | Brasil (adaptado: idioma, Pix, preço, hábitos locais) |
| **D. Mudanças recentes** | Que mudança recente criou uma rotina nova para muita gente, ainda mal atendida? | Pesquisa na web | Brasil (e lá fora, se a mudança for global) |

Notas:
- **Equivalência com a numeração antiga:** C era a "Frente 2", A e B juntas eram a "Frente 3", e D era a "Frente 1". Relatórios anteriores a 16/12/2026 usam a numeração antiga.
- Um mesmo candidato pode aparecer em mais de uma frente. Isso é um sinal forte, não duplicidade.
- **Concorrência sozinha não elimina uma ideia,** nas quatro frentes. Também não elimina um líder "negligenciado", que um produto com marketing melhor pode superar.
- Apps gigantes (Facebook, WhatsApp, Instagram, Google e afins) ficam de fora.

### Frente A: lacunas em apps brasileiros
- Apps populares no Brasil, inclusive os que só existem aqui.
- Ler as avaliações de 1 a 3 estrelas (queixas) e as de 2 a 4 (pedidos de função, "só falta…").
- O que interessa:
  - a necessidade que se repete em vários apps;
  - o público ou a situação que os apps atendem mal;
  - o líder que está se desgastando por preço, anúncio, bug ou suporte.

  Bug pontual não interessa.

### Frente B: lacunas em apps estrangeiros
- Apps fortes nos EUA. Para cada lacuna, responder:
  1. Dá para fazer um app melhor para o público de lá?
  2. O mesmo problema existe no Brasil?
- **Lançar lá fora muda as contas:**
  - mercado maior e disposição a pagar maior;
  - concorrência mais forte;
  - o Henrique não tem a vantagem de conhecer o público.

  Registrar isso ao avaliar.

### Frente C: funciona lá fora, fraco ou ausente aqui
- **Sinal principal:** a posição nos rankings (grátis, pagos e maior faturamento) de cada país, por categoria. Faturamento alto indica assinatura funcionando.
- **Sinal secundário:** a diferença no número de avaliações do mesmo app nos dois países. Só conta quando é muito grande: apps saudáveis ficam entre 4 e 20 vezes mais avaliações nos EUA, e acima de cerca de 100 vezes o sinal é forte. Diferenças pequenas enganam, porque apps em inglês acumulam mais avaliações naturalmente.
- Para cada candidato, buscar concorrentes brasileiros que não aparecem nos rankings (Search API) e descrever o que precisaria mudar para funcionar aqui.

### Frente D: mudanças recentes
- **Padrão:** algo mudou há pouco (regulação, produto, tecnologia ou comportamento). Por causa disso, muita gente passou a ter uma tarefa recorrente nova, ainda mal atendida.
- **Janela:** mudanças dos últimos 24 meses, ou já anunciadas para os próximos 12.
- **Onde procurar** (ponto de partida, não limite):
  - Anvisa, ANS, Banco Central, Contran/Senatran, Receita Federal, MEC e INSS;
  - saúde: tratamentos de uso contínuo, como GLP-1;
  - dinheiro: meios de pagamento, impostos e benefícios;
  - trabalho e educação: provas e certificações;
  - tendências de consumo;
  - tecnologias novas com adoção ampla.
- **Para cada mudança:**
  1. Confirmar com data e fonte.
  2. Descrever a rotina nova.
  3. Estimar o público.
  4. Procurar apps que já atendem, no Brasil e fora.
- **Meta:** cerca de 20 mudanças, de 10 a 15 candidatos pontuados.
- Feita por pesquisa na web, sem código.

## Regras da análise

1. **Sem ideia favorita.** Os candidatos precisam sair dos dados. Se um tema conhecido aparecer, que seja porque os dados levaram até ele.
2. **Fato separado de hipótese.** Toda afirmação sobre o momento atual (lei em vigor, lançamento, existência de um app, tamanho de público, preço) precisa de fonte verificada durante a pesquisa. O que não foi verificado fica marcado como hipótese. Nada de inventar.
3. **Concorrência sozinha não elimina** (ver as frentes).
4. **Entregar, não só planejar.** Seguir o plano abaixo e perguntar só o que impede o avanço.
5. **Dizer quando não sabe.** Se faltar dado para um critério, dizer isso em vez de chutar a nota.
6. **Porcentagens de reclamação medem do que se reclama, não quanto da base está insatisfeita.** Quem escreve reclama mais do que quem só dá nota. Por exemplo: o Organizze tem nota 4,6 a 4,8 e cerca de 60% de avaliações escritas recentes de 1 a 3 estrelas.

## Critérios de avaliação

### Eliminatórios (sim ou não)
- **E1. Vende sem venda ativa.** O cliente consegue descobrir, testar e pagar sem falar com ninguém.
- **E2. Cabe a um desenvolvedor sozinho.** O MVP sai em semanas ou poucos meses, sem hardware, sem certificação regulatória pesada e sem parceria institucional obrigatória para começar. Inclui o risco técnico de plataforma: por exemplo, o que o iOS não permite fazer.

### Pontuados (nota de 1 a 5)

| Critério | O que mede | Evidências |
|---|---|---|
| **C1. Recorrência natural** | A pessoa volta por necessidade, todo dia ou toda semana, e não por força de vontade. 5 = tarefa recorrente obrigatória (prazo, vencimento, cobrança, registro exigido). 1 = uso único ou esporádico. | Natureza da rotina, frequência real da tarefa. |
| **C2. Demanda existente** | Pessoas já procuram uma solução. | Rankings, volume de avaliações, Google Trends, volume de busca, "existe app para…", vídeos, grupos, Reclame Aqui. |
| **C3. Disposição a pagar** | O público já gasta em volta do problema, ou concorrentes cobram assinatura com sucesso. | Preços, presença em faturamento, custo do problema. |
| **C4. Lacuna no mercado-alvo** | Não existe solução, ou as que existem são mal avaliadas, incompletas, não adaptadas ou negligenciadas. | Busca nas lojas, notas, volume de avaliações, reclamações. |

Total = C1 + C2 + C3 + C4, mesmo peso.

**A acrescentar à tabela** (não pontuado, mas obrigatório): **ângulo de distribuição.** É como o produto seria achado sem venda ativa: termos de busca na loja e no Google, tipo de vídeo curto, comunidade. Em 16/12/2026, a distribuição foi identificada como o maior gargalo e algo que a pesquisa ainda não media.

## Lição da análise: o ângulo importa mais que a função

Nos rankings dos EUA, vários apps quase iguais faturam ao mesmo tempo, cada um com um ângulo próprio:
- menos atrito: Cal AI, foto do prato;
- público ou identidade: STNDRD, Sweat;
- método: MacroFactor;
- tempo de mercado: MyFitnessPal.

Por isso a pergunta não é só "que função falta", mas também "que público ou situação os apps existentes atendem mal".

Outra lição, vista em todos os temas: **confiança é diferencial.** No Brasil, cerca de 20% das reclamações falam de cobrança confusa, teste grátis que cobra, cancelamento impossível e reembolso negado. Isso é diferencial de execução e pode ser usado no marketing.

## Plano da versão ampla (definido em 16/12/2026)

Substitui a ordem de execução anterior.

1. **Rankings amplos.** Todas as categorias relevantes da App Store, nas três listas e nos dois países, top 100.
   - Ficam de fora Jogos (6014) e categorias obsoletas.
   - Candidatas: 6000 Negócios (só o que serve a autônomos), 6002 Utilidades, 6003 Viagem, 6004 Esportes, 6006 Referência, 6007 Produtividade, 6008 Foto e vídeo, 6010 Navegação, 6011 Música, 6012 Estilo de vida, 6013 Saúde e fitness, 6015 Finanças, 6016 Entretenimento, 6017 Educação, 6018 Livros, 6020 Medicina, 6023 Comida e bebida, 6024 Compras, 6027 Design gráfico. Também 6001 Tempo, 6005 Redes sociais e 6009 Notícias, com menos prioridade.
   - **Ids confirmados e coleta feita em 15/12/2026.** As 22 categorias estão em `src/config.js`. Ficaram de fora também 6026 (Para desenvolvedores) e 6021, 6022, 6025 e 6061 (obsoletas ou sem lista própria).
2. **Seleção automática de apps** para coletar avaliações. A lista vira dado, e não mais escolha manual em `src/themes.js`. Sinais:
   - bem colocado no ranking com nota baixa ou muitas reclamações;
   - diferença muito grande de avaliações EUA/Brasil, ou ausente no Brasil;
   - alto em faturamento, o que indica assinatura;
   - líder brasileiro com sinais de desgaste;
   - concorrentes brasileiros achados pela Search API para os candidatos da Frente C.

   Meta: de 150 a 300 apps.
   - **Feito em 16/12/2026:** `npm run select` (sinais, cotas, exclusões e teto por nicho) e `npm run competitors` (Search API). As regras ficam em `src/selection-rules.js` e `src/needs.js`.
3. **Coleta de avaliações no PC do Henrique,** porque o feed é bloqueado no servidor da nuvem. São até 500 por app e país.
   - É longa: cerca de 300 apps × 2 países × 10 páginas, o que dá até 6 mil requisições, várias horas com intervalo de 5 s.
   - O coletor retoma de onde parou, então pode rodar em lotes ao longo de dias.
   - Depois: `npm run export`, push, e `npm run import` do outro lado.
4. **Agrupamento das reclamações e dos pedidos com um modelo de linguagem,** por app, por tema e por país.
   - Saída estruturada: dor ou pedido, contagem, exemplos citados, país, apps afetados, e se é "faz trocar de app" ou "bug pontual".
   - Modelo decidido em 20/12/2026: Claude Haiku 5.5, pela Batch API, com resumo por app e país. Custo estimado abaixo de US$ 1. Proteções de gasto: créditos pré-pagos sem recarga automática, limite mensal num workspace próprio no Console e teto em dólares no próprio script (`MAX_USD`). A chave fica numa variável de ambiente, nunca no Git.
5. **Tabela de candidatos com 30 a 50 ideias** vindas das frentes A, B, C e D, cada uma marcada com a(s) frente(s) de origem e com as notas C1 a C4 e o ângulo de distribuição. Fica num arquivo vivo, `docs/candidatos.md`.
   - **Primeira versão em 21/12/2026:** 43 candidatos das frentes A, B e C (a D ainda não foi feita), a partir de `npm run consolidate`. Notas só com dados das lojas; volume de busca e público ainda não medidos.
6. **Revisão adversária** dos 10 melhores: uma passada que tenta derrubar cada ideia.
7. **Aprofundamento dos 3 a 5 que sobrarem** (detalhamento abaixo) e **validação barata antes de programar**: volume de busca, teste de palavras-chave na loja, landing page, vídeos curtos e, quando houver risco técnico, um protótipo de 1 a 2 dias.
8. **Dashboard local** (página web que lê o banco, sem infraestrutura extra).
9. **Frente D** pode correr em paralelo, por pesquisa na web, a qualquer momento.

Não construir agendamento, CI ou infraestrutura antes de ter a tabela de candidatos útil.

## Organização do trabalho em agentes

Objetivo: quem escolhe e coleta os dados não deve ser quem julga as ideias.

| Papel | Faz | Lê | Escreve |
|---|---|---|---|
| **Coleta** | Scripts determinísticos, sem opinião: rankings, detalhes, seleção de apps por sinais, avaliações, exportação | `src/`, esta spec | `data/` e `exports/` (dados) e relatórios descritivos em `reports/` |
| **Análise** | Agrupa reclamações e pedidos e monta a tabela de candidatos | Esta spec e os dados. **Não** a conversa anterior nem as conclusões de outras sessões | `reports/` e `docs/candidatos.md` |
| **Revisão** | Tenta derrubar os melhores candidatos: concorrência escondida, risco técnico, demanda fraca, distribuição | Esta spec, `docs/candidatos.md`, a web | Seção de revisão em `docs/candidatos.md` |

Cada sessão começa do zero. Por isso tudo o que importa precisa estar escrito em arquivo: spec, status, relatórios e tabela.

## Ferramenta de coleta

**Fonte:** só a App Store.
- A Google Play fica de fora: não tem API oficial para avaliações de terceiros, e as bibliotecas de raspagem são instáveis.
- **Limitação aceita:** no Brasil, a App Store tem viés para o público de renda mais alta. Isso pesa em temas de público majoritariamente Android, como motoristas de app.

**Stack:** Node.js 22.13+ (o Henrique usa Node 24 no Windows), ESM, **sem dependências**. Usa o SQLite embutido (`node:sqlite`), rodando com `--disable-warning=ExperimentalWarning` (já embutido nos scripts do `package.json`).

**Armazenamento:** `data/app-researcher.db`, fora do Git. Para levar a coleta de uma máquina para outra: `npm run export` gera `exports/coleta.json.gz`, que vai para o Git, e `npm run import` faz a mesclagem do outro lado.

**Arquivos:**
- `src/config.js`: países, categorias, listas, intervalo entre requisições (`REQUEST_DELAY_MS`, padrão 1.500 ms) e caminho do banco. O caminho usa `fileURLToPath` por causa do Windows.
- `src/apple.js`: chamadas e parsers.
  - `getJson` espera o intervalo mínimo entre requisições e tenta de novo em 429 e 5xx, com espera exponencial.
- `src/db.js`: schema. Tabelas:
  - `runs`;
  - `rankings` (PK run_id, country, genre_id, list, position);
  - `app_details` (PK app_id, country);
  - `app_iap`;
  - `reviews` (PK review_id, country);
  - `theme_apps` (PK theme, app_id).
- `src/collect-*.js` e `src/report-*.js`: um comando por etapa (ver o README).
- `src/collect-reviews.js`:
  - lê a lista de `selected_apps` e coleta primeiro o país principal de cada app;
  - retoma de onde parou: pula app e país já concluídos (tabela `review_fetches`) ou com 450 ou mais avaliações;
  - para sozinho depois de 5 apps seguidos sem avaliações, sinal de bloqueio;
  - tenta de novo quando o feed vem vazio;
  - só coleta num país se a loja tiver pelo menos 30 avaliações.
- `src/selection-rules.js` e `src/select-apps.js`: seleção automática. Grava em `selected_apps`.
- `src/needs.js` e `src/find-competitors.js`: necessidades da Frente C, termos de busca em português e concorrentes achados. Grava em `search_results` e `selected_apps`.
- `src/themes.js`: lista manual da primeira rodada. Só é usada com `npm run reviews -- --themes` e em `npm run report:reviews`.

## Endpoints verificados em 09/12/2026

| Uso | Endpoint | O que foi observado |
|---|---|---|
| Rankings (legado, **usado**) | `https://itunes.apple.com/{pais}/rss/{lista}/limit=100/genre={id}/json`, com `lista` = `topfreeapplications`, `toppaidapplications` ou `topgrossingapplications` | Funciona nos EUA e no Brasil, com filtro por categoria e com a lista de maior faturamento. Devolve no máximo 100 itens (`limit=200` também retorna 100). Campos: nome, id, preço, categoria, desenvolvedor, data de lançamento. |
| Rankings (novo, **não usado**) | `https://rss.marketingtools.apple.com/api/v2/{pais}/apps/{top-free,top-paid}/100/apps.json` | Sem lista de faturamento e sem filtro por categoria. `rss.applemarketingtools.com` redireciona para este. |
| Detalhes | `https://itunes.apple.com/lookup?id={ids}&country={pais}` | Até cerca de 200 ids por chamada (usamos 150). Traz `userRatingCount`, `averageUserRating`, `price`, `genres`, `description`, `currentVersionReleaseDate` e `languageCodesISO2A`. **Não** informa compras dentro do app. |
| Compras dentro do app | `https://apps.apple.com/{pais}/app/id{id}` (HTML) | `"hasInAppPurchases":true` no JSON embutido. Os preços das assinaturas não aparecem no HTML estático. É lento: uma página por app. |
| Avaliações | `https://itunes.apple.com/{pais}/rss/customerreviews/page={1..10}/id={id}/sortby=mostrecent/json` | 50 por página, 10 páginas: no máximo 500 avaliações recentes por app e país. A página 11 retorna 400. Campos: nota, título, texto, versão, data, votos. **Bloqueado no servidor da nuvem:** devolve status 200 com a lista vazia. No PC do Henrique, no Brasil, funcionou em 13/12/2026 (14.375 avaliações). |
| Busca | `https://itunes.apple.com/search?term={termo}&country={pais}&entity=software` | Funciona. Usada para achar concorrentes fora dos rankings. |

A Apple não publica limites. Usar um intervalo conservador: 5.000 ms para avaliações no PC.

## Cuidados com os dados

- O campo de idiomas da loja não é confiável para apps brasileiros: muitos declaram só "EN".
- "Ausente do ranking" significa fora do top 100 das categorias coletadas. O app pode estar em outra categoria.
- Nota média alta na loja convive com muitas avaliações escritas negativas (ver a regra 6).
- Números de empresas (usuários, faturamento) vindos de imprensa ou release são "declarados pela empresa", não fatos verificados.

## Entregáveis

**Tabela de candidatos** (em `docs/candidatos.md` e resumida no chat). Colunas:

candidato · frente(s) · rotina ou problema · mercado-alvo · público estimado · E1 · E2 · C1 · C2 · C3 · C4 · total · ângulo de distribuição · concorrentes no mercado-alvo · concorrentes fora · evidências (links) · status (confirmado ou hipótese)

**Detalhamento dos melhores:**
- Quem usa e em que momento.
- Por que a pessoa voltaria toda semana.
- O que seria cobrado e por quanto (ordem de grandeza).
- Termos que o público usa para buscar o problema.
- Como divulgar de forma orgânica.
- Principais riscos, inclusive os técnicos.
- O que validaria a ideia antes de programar.

Os relatórios gerados ficam em `reports/`, com a data no nome.

## Fora do escopo

- B2B com venda consultiva, ERPs e ferramentas para nichos profissionais pequenos.
- Jogos.
- Ideias cuja única receita seja anúncio.
- Apps gigantes como referência de lacuna (Facebook, WhatsApp e afins).
