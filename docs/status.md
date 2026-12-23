# Status do projeto

Atualizado em 23/12/2026. A spec, com as frentes A, B, C e D e o plano da versão ampla, está em [`spec.md`](spec.md).

## Resumo em uma frase

A primeira rodada foi estreita (5 categorias, 5 temas, 30 apps) e foi avaliada como rasa. **A versão ampla começou: os passos 1 (rankings e detalhes de 22 categorias) e 2 (seleção automática, 303 apps) , 3 (avaliações de 301 dos 303 apps) , 4 (agrupamento das 443 combinações de app e país com Claude Haiku 5.5, por US$ 0,64) e 5 (primeira versão de `docs/candidatos.md`, com 43 candidatos) estão concluídos, e a revisão adversária dos 25 primeiros foi feita em 21/12/2026. Só "pelada e time amador" e "mapa rural" mantiveram a nota; oito foram derrubados. A demanda dos cinco finalistas foi medida no mesmo dia: a agenda de autônomo com lembrete automático ficou na frente, mas a validação de 23/12/2026 a enfraqueceu (15), porque Gendo e InfinitePay já enviam sozinhos; a pelada tem 15, o mapa rural ficou de reserva, e devocional e alfabetização foram derrubados. A Frente D foi feita em 23/12/2026: 24 mudanças e 15 candidatos (44 a 58), nenhum com folga. O sinal mais forte é o bloqueio de apostas no iPhone (15), que depende de um teste técnico.**

## Onde estamos

| Etapa | Situação |
|---|---|
| Rankings amplos (passo 1) | **Concluído na noite de 15/12/2026** (16/12 em UTC, data usada nos arquivos): 22 categorias × 3 listas × 2 países, 132 listas sem falhas, 13.062 posições e 9.530 apps distintos. Está no banco do PC do Henrique como coleta #1. A coleta estreita de 09/12/2026 não está nesse banco, só nos relatórios. |
| Detalhes e compras no app | Detalhes dos 9.530 apps (9.172 disponíveis nos EUA, 8.569 no Brasil). Compras no app não foram verificadas nesta coleta, então aparecem como "?" no relatório. Na de 09/12 foram 369 apps. |
| Seleção automática (passo 2) | **Concluída em 16/12/2026:** 250 apps por sinais (A: 100, B: 120, C: 80, com repetidos entre frentes) e 53 concorrentes brasileiros achados por busca. Total de 303. |
| Coleta da versão ampla (passo 3) | **Concluída em 20/12/2026** no PC do Henrique: 488 de 495 combinações de app e país. O banco tem 133.031 avaliações, das quais 126.518 são dos apps selecionados (53.118 BR e 73.400 EUA). 301 dos 303 apps têm avaliações, 249 têm 100 ou mais e 166 têm 450 ou mais. Sem avaliações: Unfollowers e DIABLO Super Biker. Ficaram vazias 7 combinações de apps pequenos, com notas mas sem texto. O Home AI veio vazio na primeira passada e completo na segunda. O feed não bloqueou. |
| Coletor de avaliações | Pronto e retomável. Coleta de 13/12/2026, feita no PC do Henrique: 14.375 avaliações, 30 apps, 48 combinações de app e país, 6.096 de 1 a 3 estrelas. No servidor da nuvem o feed fica bloqueado. |
| Exportação e importação pelo Git | Prontas. `exports/coleta.json.gz` tem 133.031 avaliações e 638 detalhes (14,1 MB). |
| Frente C (ex-Frente 2) | Parcial: top 30 de faturamento nas 22 categorias (`reports/rankings-2026-12-16.md`, `reports/gaps-2026-12-16.md`). As listas grátis e pagos foram coletadas, mas ainda não analisadas. Falta a leitura de avaliações. |
| Frente A | Parcial: 5 temas escolhidos à mão, de 4 a 7 apps cada. Leitura completa só em orçamento. |
| Frente B | Praticamente não feita. As avaliações americanas foram coletadas só para comparar com as brasileiras, nunca lidas como oportunidade de lançar lá fora. |
| Frente D (ex-Frente 1) | **Concluída em 23/12/2026** (`reports/frente-d-2026-12-23.md`): 24 mudanças e 15 candidatos com concorrentes já buscados nas duas lojas. Não medido: volume de busca. Pouco cobertos: ANS, MEC, INSS e tecnologias novas. |
| Agrupamento com modelo de linguagem | Script pronto em 20/12/2026 (`npm run group`, `src/group-reviews.js`), sem chamada paga ainda. Faz um resumo por app e país com Claude Haiku 5.5 pela Batch API e gera saída em JSON validado por esquema. Tem teto de gasto (`$env:MAX_USD`, padrão US$ 1): antes de cada lote, soma o gasto real com o pior caso do lote e para se passar do teto. A simulação (`-- --dry-run`) deu 443 combinações pendentes, custo provável de cerca de US$ 0,54 e pior caso de US$ 0,99, supondo 2,5 caracteres por token. Teste de 21/12/2026 (`-- --test`, 10 combinações): 10 ok, custo real de US$ 0,0152 (a previsão era US$ 0,0136), razão medida de 2,17 caracteres por token e cerca de 4 minutos na Batch API. Relatório em `reports/agrupamento-teste-2026-12-21.md`. Qualidade conferida: os exemplos citados batem com as avaliações reais (25 conferidos, inclusive temas inesperados como "iPhone Duo" no GameChanger), e as contagens ficam perto de uma busca por palavra-chave (Sua Música, anúncios: modelo 200, busca 203; App Dual, pedido de avaliação: 22 contra 18). Limites: as contagens são aproximadas, e apps com poucas avaliações geram temas de 1 ocorrência, que são ruído. Execução completa em 21/12/2026 (`$env:MAX_USD=2`): 443 de 443 ok, nenhuma recusa nem resposta cortada, 6 lotes, cerca de 10 minutos e custo real de US$ 0,64 (9,16 milhões de tokens de entrada e 0,74 milhão de saída; a maior saída foi de 3.182 tokens, abaixo do teto de 4.000). Relatório em `reports/agrupamento-2026-12-21.md`, com 22 categorias e 443 seções. Saíram 4.137 temas de reclamação, dos quais 776 têm contagem de até 2 (ruído a filtrar na consolidação). Os 17.674 exemplos citados existem todos no banco. |
| Tabela de candidatos (`docs/candidatos.md`) | Primeira versão em 21/12/2026: 43 candidatos das frentes A, B e C, com E1, E2, C1 a C4, ângulo de distribuição, evidências e riscos. Saiu de `npm run consolidate` (`src/consolidate.js`, `reports/consolidacao-2026-12-21.md`), que cruza os agrupamentos com rankings e notas e descarta temas com contagem até 2. Os 10 primeiros, por total: quilometragem (18; B), agenda de autônomo com lembrete automático, PDV com grade e Pix, pelada e time amador, registro de treino offline, rotina do bebê, GLP-1, calorias com base brasileira, devocional com foco e rotas para caminhoneiro (16 cada). Tudo é hipótese: falta volume de busca, público e protótipos dos riscos técnicos. |
| Dashboard local | Não iniciado. |

## Relatórios existentes

Os anteriores a 16/12/2026 usam a numeração antiga das frentes.

| Arquivo | Conteúdo |
|---|---|
| `reports/validacao-bloqueio-apostas-2026-12-23.md` | **Candidato 44:** o que a Apple permite, rivais novos, cobertura da lista e roteiro de teste no iPhone |
| `reports/frente-d-2026-12-23.md` | **Frente D:** mudanças recentes, candidatos 44 a 58, armadilhas e fontes |
| `reports/revisao-busca-2026-12-23-frente-d.md` e `reports/demanda-2026-12-23-frente-d.md` | **Frente D:** concorrentes na App Store e no Google Play, com sugestões de busca |
| `reports/rankings-2026-12-09.md` | Top 30 de faturamento nos EUA × presença no Brasil, por categoria |
| `reports/gaps-2026-12-09.md` | Parte A: situação no Brasil do top 30 americano (razão de avaliações EUA/BR). Parte B: líderes brasileiros. Parte C: populares no Brasil com nota baixa |
| `reports/rankings-2026-12-16.md` | **Versão ampla:** top 30 de faturamento nos EUA × Brasil, 22 categorias |
| `reports/gaps-2026-12-16.md` | **Versão ampla:** mesmas partes A, B e C, 22 categorias |
| `reports/selecao-2026-12-16.md` | **Versão ampla:** os 250 apps escolhidos, com os sinais, os cortados por nicho e os excluídos por regra |
| `reports/concorrentes-2026-12-16.md` | **Versão ampla:** 46 necessidades da Frente C, da concorrência brasileira mais fraca para a mais forte |
| `reports/reviews-2026-12-15.md` | Tabela por tema e avaliações negativas mais votadas |
| `reports/analise-reclamacoes-2026-12-15.md` | Primeira leitura dos 5 temas, por palavra-chave mais cerca de 260 avaliações lidas |
| `reports/aprofundamento-motoristas-orcamento-2026-12-15.md` | Pontuação: avaliador de corridas 16, orçamento simples 15, controle de ganhos do motorista 12, com fontes da web |
| `reports/orcamento-reclamacoes-2026-12-15.md` | Leitura completa das 883 reclamações brasileiras de orçamento, em 13 categorias |

## Apps da primeira rodada (`src/themes.js`)

- **Calorias:** Cal AI, MacroFactor, Lose It, MyFitnessPal, Yazio, Foodvisor, Monju.
- **Treino:** LADDER, STNDRD, Befit, Hevy, Gym WP.
- **Orçamento:** Rocket Money, YNAB, Mobills, Organizze, Pierre.
- **Motoristas:** Gridwise, Solo, MileIQ, Corridex, Corrida Lucrativa, GiraLucro, CPMA.
- **Habilitação:** Zutobi, DMV Practice, Simulado Provas CNH, Simulado Detran Simulados CNH, Simulado CNH Prova 2026, Simulado Detran.SP.

## Achados até agora

Os números de avaliações, posições e datas são fatos da coleta. As interpretações são hipóteses, salvo indicação.

### Varredura ampla (passo 1, 22 categorias)
- **Top 30 de faturamento nos EUA, 660 apps:** 305 presentes no Brasil, 106 sem português mas ranqueando, 100 sem português, 99 indisponíveis e 50 em português mas fora dos rankings.
- **Mais ausências nos rankings brasileiros** (de 30): Esportes 24, Finanças 23, Navegação 18, Comida e bebida 16, Medicina 15, Compras 14, Saúde e fitness 14.
- **Ausência não é oportunidade por si só.** Boa parte são serviços presos aos EUA (bancos, streaming, NFL, telefonia). O passo 2 precisa separar isso.
- **Populares no Brasil com nota baixa:** 35 apps (parte C do relatório). Muitos são de governo, banco ou plano de saúde, em que o problema é do serviço e não do app.
- **Grupos que apareceram e ainda não foram investigados** (pistas, não candidatos):
  - coparentalidade: TalkingParents (#23 em Produtividade) e AppClose (#21);
  - orçamento e fatura para autônomo de obra: SimplyWise (#12 em Negócios), Invoice Maker (#14), Joist (#15), Invoice2go (#16);
  - navegação por atividade: caça, pesca, off-road, caminhão e motorhome (onX, HuntWise, Trucker Path, Hammer, RV LIFE);
  - planejamento de refeições: Whipp (#5 em Comida e bebida), TapCook (#4), Potto (#17), eMeals (#20);
  - alfabetização infantil: Reading.com (#21 em Educação);
  - autocuidado com bichinho virtual: Finch (#15 em Saúde e fitness, 786 mil avaliações nos EUA e 2,4 mil no Brasil);
  - revenda de usados: ThriftAI (#14 em Compras).

### Concorrência brasileira por necessidade (passo 2)
Busca na loja brasileira por 46 necessidades atendidas por apps fortes nos EUA (`reports/concorrentes-2026-12-16.md`).
- **Sem nenhum app de público brasileiro com 100 ou mais avaliações:** pais separados, motorhome e camping, registro de quilometragem, análise de rótulos, exportar conversas, cancelar assinaturas, feiras e produtor local, mapa para mato, golfe, fax.
- **Alerta:** em várias delas já há apps brasileiros minúsculos. Em pais separados são 8, e o maior, Os Nossos, tem 67 avaliações. Outros tentaram e não cresceram. Pode ser falta de demanda, de produto ou de distribuição, e os dados ainda não dizem qual.
- **Concorrência forte:** CNH, orçamento e recibo para autônomo, treino, GLP-1, comunicação escolar, leitura.
- **Método:** a primeira versão da busca mostrava "nenhum" em TDAH, tempestade e alfabetização por erro de filtro. Antes de usar um "nenhum" como argumento, conferir na loja.

### Frente C: rankings EUA × Brasil (coleta de 09/12, 5 categorias)
- **Do top 30 de faturamento americano nas 5 categorias (150 apps):** 75 presentes no Brasil, 30 sem português, 22 indisponíveis, 16 em português mas fora dos rankings, 7 sem português mas ranqueando.
- **Razão de avaliações EUA/BR:** apps saudáveis ficam entre 4 e 20 vezes. Acima de cerca de 100 vezes é sinal forte.
- **Motoristas:** MileIQ, Everlance, Gridwise e Solo estão no top 30 de faturamento em Finanças nos EUA e indisponíveis no Brasil. No Brasil, o produto que vende é outro (ver Frente A).
- **Treino por assinatura:** LADDER é o #1 em faturamento em Saúde e fitness nos EUA, sem português. No Brasil lideram Befit (#3 em faturamento, 17.783 avaliações), Hevy e Gym WP.
- **GLP-1 (Ozempic, Mounjaro):** nicho novo e já disputado. Monju (lançado em 05/2026, 28.785 avaliações, #6 em faturamento em Saúde e fitness), OzemPro (10/2025, 18.940), MeuGLP (2.615), Shotsy (2.731). Também é um caso de Frente D. Ainda não foram coletadas avaliações de OzemPro, MeuGLP e Shotsy.
- **Sinais não investigados:**
  - Libras: Lingvano tem 123 mil avaliações nos EUA e não tem português. No Brasil, Hand Talk tem 2,8 mil e LibrasLab 4,9 mil.
  - Astrologia: Co-Star e CHANI não têm português. No Brasil o líder tem 23 mil avaliações.
- **Temas com concorrência brasileira forte:**
  - orçamento: Mobills, 171 mil avaliações;
  - CNH: dois simuladores com 36 mil e 32 mil;
  - calorias: MyFitnessPal com 100 mil no Brasil e Yazio com 72 mil.

### Frente A: reclamações brasileiras
- **Padrão em todos os temas:** cerca de 20% das reclamações brasileiras de 1 a 3 estrelas falam de cobrança confusa:
  - anúncio mensal e cobrança anual;
  - teste grátis que cobra;
  - sem cancelamento no app;
  - reembolso de 7 dias negado;
  - suporte mudo.

  Nos EUA, cerca de 10% em calorias e treino.
- **Orçamento** (leitura completa das 883):
  - temas das queixas: bugs 30%, Open Finance que falha 28%, paywall e preço 21%, cobrança 15%, suporte 13%, dados errados 10%, IA fraca 7%;
  - Mobills: anúncio até para assinantes, limite no grátis, suporte por robô;
  - Organizze: fim do plano grátis, preço de R$ 9,90 para R$ 32,90 por mês;
  - Pierre: IA que erra valores, CPF pedido na entrada, login falho no iOS;
  - **hipótese:** app manual-first, rápido e barato para quem está saindo desses apps;
  - **opinião do Claude em 16/12/2026:** compete com a planilha grátis e com dezenas de apps, sem vantagem clara. No máximo uma renda pequena.
- **Motoristas:**
  - o produto brasileiro é o avaliador de corrida (lê a tela da Uber ou da 99 e mostra R$/km), por R$ 10 a 20 por mês;
  - a GigU lidera (declara cerca de 200 mil usuários e R$ 12,3 milhões de faturamento em 2025; iOS desde 07/10/2026);
  - os apps existentes erram a leitura e travam;
  - risco técnico alto no iPhone (ReplayKit e OCR, limites em segundo plano) e público majoritariamente Android.
- **Calorias:** as queixas são de cobrança e anúncio, não de função faltando. Muito disputado.
- **Treino:** Hevy é quase sem queixas. Befit e Gym WP concentram cobrança, perda de dados e IA ruim.
- **Habilitação:**
  - o app oficial Detran.SP está quebrado no iOS;
  - os líderes têm anúncio no meio do simulado;
  - o uso é temporário, o que pesa contra assinatura.

### Avaliação franca de 16/12/2026
- Os dados são reais, mas as ideias que saíram são fracas como aposta: reclamações genéricas de qualquer app de finanças, um app manual que compete com planilha e um avaliador de corridas com risco técnico.
- Faltaram três coisas:
  - **amplitude:** mais categorias, mais apps, frentes B e D;
  - **um agrupamento de verdade** com modelo de linguagem;
  - **demanda e distribuição:** busca, palavras-chave na loja, validação barata.

## Comece aqui: decidir o que validar

As quatro frentes têm candidatos. Nenhum passou com folga, então o próximo passo é teste barato, não mais lista. Opções, da que o Claude faria primeiro para a última:
1. **Bloqueio de apostas no iPhone (44; escolhido pelo Henrique em 23/12/2026):** a pesquisa técnica baixou a nota para 14. Bloquear em todo navegador é possível por DNS; impedir a pessoa de desligar não tem caminho garantido pela Apple; e rivais novos (Watchover, Exclusio) já prometem os dois. **Não fazer protótipo ainda:** primeiro testar os rivais em um iPhone, cerca de uma hora, com o roteiro de `reports/validacao-bloqueio-apostas-2026-12-23.md`. **Aguardando o Henrique:** ele escolheu testar os rivais; a ficha é `reports/teste-rivais-bloqueio-apostas.md`.
2. **Ponto da empregada doméstica (45):** página com folha de ponto de 42 h grátis, preço visível e lista de espera.
3. **Agenda de autônomo (2):** os quatro testes já definidos em `docs/candidatos.md`.

Em paralelo, medir o volume de busca do 44 e do 45.

Achados da Frente D que valem para tudo:
- **Mudança recente não garante espaço vazio.** Em poucas semanas surgem vários apps, quase todos sem avaliações. A barreira é ser encontrado, não programar.
- **Muita notícia de lei está desatualizada.** A "nota obrigatória do MEI em 2027" foi contornada pela Resolução CGSN 195/2026, e a CBS foi adiada para 01/03/2027 em 21/12/2026. Ler a norma ou a página oficial.

Lições das etapas anteriores:
- **Procurar concorrente antes de dar nota de lacuna (C4).** Quase todas as notas caíram quando a busca foi feita depois. Olhar App Store, Google Play e o que o governo ou os bancos já oferecem de graça.
- **Olhar o Google Play sempre.** Só a App Store esconde concorrentes e público (havia dezenas de apps de pelada no Android). `src/demand.js` e `src/review-search.js` têm os termos no próprio arquivo; basta acrescentar os novos (a Frente D usa `-- --set d`).
- **"Ninguém faz" precisa de prova.** Conferir a página oficial de planos dos rivais. Na agenda, a líder não enviava lembrete sozinha, mas o Gendo e a InfinitePay enviavam.
- **Contar pedidos lendo as avaliações,** não só por palavra-chave.
- **Google Trends** abre no navegador, mas pode responder 429; tentar de novo depois. Os termos são ambíguos.
- GLP-1 (candidato 7) já foi revisado: a mudança é real, mas a corrida está cheia. CNH (candidato 40): mudança confirmada, líderes fortes e curso oficial grátis; segue em 13.

## Próximos passos

Seguir o plano da versão ampla da spec:

1. ~~Ampliar `src/config.js` e rodar a coleta de rankings e detalhes.~~ Feito em 15/12/2026.
2. ~~Criar a seleção automática de apps por sinais.~~ Feito em 16/12/2026.
3. ~~Coleta de avaliações no PC do Henrique, depois `npm run export` e push.~~ Feito em 20/12/2026.
4. **(concluído em 21/12/2026)** Agrupamento das 443 combinações com Haiku 5.5, por US$ 0,64.
5. **(concluído em 21/12/2026)** `docs/candidatos.md` com 43 candidatos das frentes A, B e C.
6. **(em andamento)** Revisão adversária. Os 10 primeiros foram revisados em 21/12/2026 (`npm run review-search`, `reports/revisao-busca-2026-12-21.md` e uma seção em `docs/candidatos.md`). A busca na loja achou concorrentes grandes fora dos rankings, como Hevy, Trinks, PagVendas, Stride, apps de bebê em português e oito apps de GLP-1. Sobreviveu inteiro: pelada e time amador (16). Enfraquecidos: quilometragem (17, EUA), agenda de autônomo (15), devocional com foco (15), rotina do bebê (15), GLP-1 (15; a queda da patente em 20/03/2026 foi confirmada) e PDV (14). Derrubados: registro de treino, calorias e caminhoneiro no iOS. Achado geral: os dados são só da App Store, então públicos que usam mais Android parecem menores do que são (hipótese).
   Os candidatos 11 a 25 foram revisados no mesmo dia (`npm run review-search -- --set 2`, `reports/revisao-busca-2026-12-21-grupo2.md`). Manteve a nota: mapa rural (14). Derrubados: finanças manual, meditação, bloqueio de telemarketing, plantas e indenizações. Os outros nove foram enfraquecidos.
   **Finalistas propostos (não validados):** pelada, agenda de autônomo, devocional com foco, mapa rural e alfabetização.
   O Henrique confirmou os cinco. Demanda medida em 21/12/2026 (`npm run demand`, `reports/demanda-2026-12-21.md` e seção em `docs/candidatos.md`). Achado principal: 45 de 500 avaliações do Minha Agenda pedem envio automático de mensagens.
   **Validação da agenda (23/12/2026):** seção em `docs/candidatos.md`. O Gendo já envia lembrete pelo WhatsApp do profissional no plano mais barato, e a InfinitePay envia de graça. Não programar ainda; há quatro testes baratos definidos, que dependem do Henrique (conversas, uso dos rivais, página com preço).
   **Próximo:** ver "Comece aqui". As conversas com autônomas podem correr em paralelo.
7. **(concluído em 23/12/2026)** Frente D por pesquisa na web.

## Pendências com o Henrique
- Agrupamento: concluído em 21/12/2026 (US$ 0,64). Registro da estimativa anterior: o modelo já foi escolhido (Haiku 5.5, em 20/12/2026). Estimativa de 20/12/2026 (hipótese, preços da Batch API, com 50% de desconto, em USD): as avaliações dos selecionados somam 20,5 milhões de caracteres, cerca de 7,6 milhões de tokens. Resumo por app e país das avaliações de todas as notas: Haiku 5.5 cerca de US$ 0,60, Sonnet 5.5 cerca de US$ 11, Opus 5.5 cerca de US$ 23. Etiquetar cada avaliação custa o dobro. A consolidação final com Opus 5.5 fica em torno de US$ 5. Sugestão: Sonnet na primeira passada e Opus na consolidação, de US$ 20 a 30 com margem, depois de um teste de cerca de US$ 1 em 10 apps.
- `npm run export` não leva os rankings, só avaliações, temas e detalhes dos apps dos temas. Enquanto a análise for no PC dele, não atrapalha. Para analisar em outra máquina, é preciso coletar de novo ou ampliar a exportação.
- `npm run report:reviews` ainda usa a lista antiga de temas. A coleta nova terminou; falta adaptar o relatório para `selected_apps`.
- DIABLO Super Biker entrou pela busca de concorrentes, mas parece jogo. Conferir o filtro de jogos em `src/find-competitors.js`.
- `reports/independente/etapa1-lista-de-temas.md`, de outra sessão, foi parar no commit e9dd386. Falta ele dizer se tira do Git (o arquivo fica no disco).
- PR do branch `claude/laughing-carson-jr0d1y` para o `main`: oferecido, sem resposta.
- Ele vai passar a trabalhar com o Claude Code no próprio PC. O `CLAUDE.md` na raiz tem o contexto para isso.
