# Spec: busca de ideias de app para o mercado brasileiro

## Contexto

Sou desenvolvedor (Node.js, integrações, automação) e quero criar um produto digital, app ou site, para o mercado brasileiro. No início, vou trabalhar sozinho. O modelo de negócio que procuro:

- **Sem venda ativa.** O cliente encontra o produto, testa e assina sozinho. A aquisição vem de conteúdo orgânico (TikTok, Reels, SEO) e de tráfego pago.
- **Receita principal por assinatura ou pagamento único.** Anúncio pode complementar a receita, mas não sustentá-la.
- **Público consumidor final**, ou profissional autônomo que compra por conta própria. Nada que dependa de equipe comercial, reunião ou processo de compra de empresa.

Ainda não tenho uma ideia escolhida. O objetivo deste trabalho é gerar e avaliar candidatos de forma sistemática, a partir de dados, e não validar uma ideia que eu já tenha.

## Regras da análise

1. **Sem ponto de partida definido.** Não existe ideia favorita. Os candidatos precisam sair da pesquisa. Se um tema conhecido aparecer, que seja porque os dados levaram até ele.
2. **Fato separado de hipótese.** Toda afirmação sobre o momento atual (lei em vigor, lançamento, existência de um app, tamanho de público) precisa de uma fonte verificada durante a pesquisa. O que não foi verificado fica marcado como hipótese. Nada de inventar.
3. **Concorrência sozinha não elimina uma ideia.** Existir um app parecido não descarta o candidato. O que importa é se a solução atende bem o público brasileiro: idioma, Pix, WhatsApp, preço, nota e reclamações.
4. **Entregar, não só planejar.** Siga a ordem de execução abaixo. Pergunte apenas o que impede o trabalho de avançar.
5. **Dizer quando não sabe.** Se faltar dado para avaliar um critério, diga isso em vez de chutar a nota.

## Critérios de avaliação

### Eliminatórios (sim ou não)

- **E1. Vende sem venda ativa.** O cliente consegue descobrir, testar e pagar sem falar com ninguém.
- **E2. Cabe a um desenvolvedor sozinho.** O MVP sai em semanas ou poucos meses, sem hardware, sem certificação regulatória pesada e sem parceria institucional obrigatória para começar.

### Pontuados (nota de 1 a 5)

| Critério | O que mede | Evidências |
|---|---|---|
| **C1. Recorrência natural** | A pessoa volta ao app por necessidade, todo dia ou toda semana, e não por força de vontade. 5 = tarefa recorrente obrigatória (prazo, vencimento, cobrança, registro exigido). 1 = uso único ou esporádico. | Natureza da rotina e frequência real da tarefa. |
| **C2. Demanda existente** | Pessoas já procuram uma solução. | Google Trends Brasil, volume de busca, perguntas do tipo "existe app para…", vídeos e posts sobre o problema, grupos, Reclame Aqui. |
| **C3. Disposição a pagar** | O público já gasta dinheiro em volta do problema, ou concorrentes (no Brasil ou fora) cobram assinatura com sucesso. | Preços de concorrentes, presença em rankings de faturamento, custo do problema para o usuário. |
| **C4. Lacuna no Brasil** | Não existe solução brasileira, ou as que existem são mal avaliadas, incompletas ou não adaptadas. | Busca nas lojas, notas e volume de avaliações, reclamações. |

A nota total é a soma de C1 a C4, todos com o mesmo peso.

## Frente 1: mudanças recentes que criam rotinas novas

**Padrão procurado:** algo mudou há pouco tempo (regulação, produto, tecnologia ou comportamento). Por causa disso, um grupo grande de pessoas passou a ter uma tarefa recorrente nova, e os apps existentes ainda não atendem bem essa tarefa no Brasil.

**Janela:** mudanças dos últimos 24 meses, ou já anunciadas para os próximos 12.

**Onde procurar** (a lista é um ponto de partida, não um limite):

- Regulação e governo: leis sancionadas e resoluções de Anvisa, ANS, Banco Central, Contran/Senatran, Receita Federal, MEC e INSS.
- Saúde: medicamentos e tratamentos novos de uso contínuo, mudanças no SUS e nos planos de saúde.
- Dinheiro: novos meios de pagamento, crédito, impostos e benefícios.
- Trabalho e educação: novas modalidades de trabalho, exigências, provas e certificações.
- Consumo e comportamento: tendências que viralizaram e produtos que passaram a ser comprados em massa.
- Tecnologia: dispositivos ou serviços novos com adoção ampla.

**Para cada mudança:**
1. Confirmar que ela é real, com data e escopo.
2. Descrever a rotina nova que ela cria.
3. Estimar o tamanho do público.
4. Procurar apps que já atendem essa rotina, no Brasil e fora.

**Meta:** levantar cerca de 20 mudanças e pontuar de 10 a 15 candidatos.

## Frente 2: apps que crescem fora e não existem aqui

Comparar os rankings da App Store dos EUA e do Brasil por categoria, com prioridade para a lista de maior faturamento, que indica assinatura funcionando. É candidato o app relevante nos EUA, que cobra assinatura e não tem um equivalente brasileiro bem avaliado. Para cada candidato, descrever o que precisaria mudar para funcionar no Brasil.

## Frente 3: reclamações recorrentes

Coletar avaliações de apps populares no Brasil e fora dele, em categorias de consumo: finanças pessoais, saúde, fitness, educação, produtividade e estilo de vida. Agrupar as reclamações (1 a 3 estrelas) por tema. O que interessa é a necessidade não atendida que se repete em vários apps, não o bug pontual.

Os apps analisados são escolhidos por tema, a partir dos resultados da Frente 2 (ver "Ajustes de 09/12/2026").

## Ferramenta de coleta (Frentes 2 e 3)

**Fonte:** só a App Store. A Google Play fica de fora porque não tem API oficial para avaliações de apps de terceiros, e as bibliotecas de raspagem são instáveis. Limitação aceita: no Brasil, a App Store tem viés para o público de renda mais alta.

**Stack:** Node.js, rodando localmente por comando.

- **Rankings:** feed RSS público da Apple (grátis, pagos e maior faturamento), por país e por categoria.
- **Detalhes do app:** iTunes Lookup API (preço, nota, número de avaliações, idiomas). As compras dentro do app vêm da página pública do app.
- **Busca por termo:** iTunes Search API, para achar concorrentes brasileiros que não aparecem nos rankings.
- **Avaliações:** feed RSS de avaliações por app e por país.

Antes de escrever o código, confirme o formato e os limites atuais de cada endpoint.

**Armazenamento:** SQLite (`node:sqlite`, embutido no Node 22.13+), com a data de cada coleta. O banco fica em `data/`, fora do Git.

**Análise:** agrupamento das reclamações com um modelo de linguagem.

Não construir agendamento, CI ou infraestrutura antes de existir o primeiro relatório útil.

## Ordem de execução

> Revisada em 09/12/2026: a varredura da App Store virou o foco. A Frente 1 fica para um segundo momento.

1. Ferramenta de coleta e Frente 2.
2. Frente 3.
3. Dashboard local.
4. Frente 1, por pesquisa na web, sem código.

## Entregável de cada frente

**Tabela em Markdown, no chat**, e os relatórios gerados salvos em `reports/`. Colunas da tabela de candidatos:

candidato · rotina ou problema · público estimado · E1 · E2 · C1 · C2 · C3 · C4 · total · concorrentes no Brasil · concorrentes fora · evidências (links) · status (confirmado ou hipótese)

**Detalhamento dos 3 melhores:**
- Quem usa e em que momento.
- Por que a pessoa voltaria toda semana.
- O que seria cobrado e por quanto (ordem de grandeza).
- Termos que o público brasileiro usa para buscar o problema.
- Como divulgar de forma orgânica.
- Principais riscos.

## Ajustes de 09/12/2026

### Foco
Varredura da App Store por categoria, nos EUA e no Brasil. Prioridade para apps de assinatura, sem descartar os que não têm assinatura. Duas perguntas guiam a análise:

1. **Funciona lá fora e é fraco aqui.** O app não tem equivalente no Brasil, ou tem um equivalente pouco usado, mal avaliado ou negligenciado, que deixa espaço para entrar com um marketing melhor.
2. **Reclamações como fonte de ideias.** Avaliações de apps populares nos dois países, só no Brasil ou só lá fora, lidas em busca de lacunas ou de ideias totalmente novas. Isso vale tanto para avaliações brasileiras quanto para estrangeiras.

Apps gigantes (Facebook, WhatsApp e afins) ficam de fora da análise.

### Como medir "pouco usado no Brasil"
- **Sinal principal:** a posição nos rankings de cada país (grátis, pagos, maior faturamento), comparada entre EUA e Brasil.
- **Sinal secundário:** a diferença no número de avaliações do mesmo app nos dois países. Só conta quando a diferença é muito grande, porque apps em inglês naturalmente acumulam muito mais avaliações.

### Escopo inicial
Categorias de consumo: finanças, saúde e fitness, educação, produtividade e estilo de vida. Os 100 primeiros de cada lista. A ampliação vem aos poucos.

### Dashboard
Página web local que lê o banco, sem infraestrutura extra.

### Temas da Frente 3 (decididos em 09/12/2026)
Calorias e dieta, treino por assinatura, orçamento pessoal, motoristas e entregadores de app, e prova de habilitação. A lista de apps de cada tema fica em `src/themes.js`.

### Lição da análise: o ângulo importa mais que a função
Nos rankings dos EUA, vários apps quase iguais faturam ao mesmo tempo, cada um com um ângulo próprio: menos atrito (Cal AI, foto do prato), público ou identidade (STNDRD, Sweat), método (MacroFactor) ou tempo de mercado (MyFitnessPal). Na análise das reclamações, a pergunta principal passa a ser qual público ou situação os apps existentes atendem mal no Brasil, e não só qual função falta.

### Em aberto
O modelo de linguagem para agrupar as reclamações e a chave de API serão decididos quando essa etapa começar.

## Endpoints verificados em 09/12/2026

| Uso | Endpoint | O que foi observado |
|---|---|---|
| Rankings (legado) | `https://itunes.apple.com/{pais}/rss/{lista}/limit=100/genre={id}/json`, com `lista` = `topfreeapplications`, `toppaidapplications` ou `topgrossingapplications` | Funciona nos EUA e no Brasil, com filtro por categoria e com a lista de maior faturamento. Devolve no máximo 100 itens (`limit=200` também retorna 100). Campos: nome, id, preço, categoria, desenvolvedor, data de lançamento. |
| Rankings (novo) | `https://rss.marketingtools.apple.com/api/v2/{pais}/apps/{top-free,top-paid}/100/apps.json` | Funciona, mas não tem a lista de maior faturamento nem filtro por categoria. O domínio antigo `rss.applemarketingtools.com` redireciona para este. Não será usado. |
| Detalhes | `https://itunes.apple.com/lookup?id={ids}&country={pais}` | Aceita vários ids separados por vírgula. Traz `userRatingCount`, `averageUserRating`, `price`, `genres`, `description`, `currentVersionReleaseDate` e `languageCodesISO2A`. **Não** informa compras dentro do app. |
| Compras dentro do app | `https://apps.apple.com/{pais}/app/id{id}` (HTML) | A página traz `"hasInAppPurchases":true` em JSON embutido. Os preços das assinaturas não aparecem no HTML estático. |
| Avaliações | `https://itunes.apple.com/{pais}/rss/customerreviews/page={1..10}/id={id}/sortby=mostrecent/json` | 50 por página, 10 páginas: no máximo 500 avaliações recentes por app e por país. A página 11 retorna 400. Campos: nota, título, texto, versão, data, votos. **Instável:** em 09/12/2026, depois de cerca de mil requisições no dia, passou a devolver status 200 com a lista vazia para qualquer app. |
| Busca | `https://itunes.apple.com/search?term={termo}&country={pais}&entity=software` | Funciona. Usada para achar concorrentes fora dos rankings. |

IDs de categoria: 6015 Finanças, 6013 Saúde e fitness, 6017 Educação, 6007 Produtividade, 6012 Estilo de vida.

Limites de requisição: a Apple não publica limites para esses endpoints. A ideia é usar um intervalo conservador entre as chamadas e ajustar de acordo com o que acontecer na prática.

## Fora do escopo

- B2B com venda consultiva, ERPs e ferramentas para nichos profissionais pequenos.
- Jogos.
- Ideias cuja única receita seja anúncio.
