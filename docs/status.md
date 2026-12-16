# Status do projeto

Atualizado em 16/12/2026. A spec, com as frentes A, B, C e D e o plano da versão ampla, está em [`spec.md`](spec.md).

## Resumo em uma frase

A primeira rodada foi uma varredura estreita: 5 categorias, 5 temas escolhidos à mão, 30 apps e contagem por palavra-chave. Ela gerou achados reais, mas foi avaliada como rasa e com poucas alternativas. **O próximo trabalho é a versão ampla** (spec, "Plano da versão ampla").

## Onde estamos

| Etapa | Situação |
|---|---|
| Coletor de rankings | Pronto. Coleta #1 em 09/12/2026: 5 categorias (6015, 6013, 6017, 6007, 6012) × 3 listas × 2 países, cerca de 2.950 posições e 2.262 apps distintos, sem falhas. |
| Detalhes e compras no app | Prontos. Detalhes de 2.262 apps (2.166 disponíveis nos EUA, 2.041 no Brasil). Compras no app verificadas para 369 apps: no Brasil, 139 com e 130 sem; nos EUA, 81 com e 19 sem. |
| Coletor de avaliações | Pronto e retomável. Coleta de 13/12/2026, feita no PC do Henrique: 14.375 avaliações, 30 apps, 48 combinações de app e país, 6.096 de 1 a 3 estrelas. No servidor da nuvem o feed fica bloqueado. |
| Exportação e importação pelo Git | Prontas. `exports/coleta.json.gz` tem as 14.375 avaliações. |
| Frente C (ex-Frente 2) | Parcial: só o top 30 de faturamento em 5 categorias (`reports/rankings-2026-12-09.md`, `reports/gaps-2026-12-09.md`). Faltam as listas grátis e pagos, as outras categorias e a leitura de avaliações para esses casos. |
| Frente A | Parcial: 5 temas escolhidos à mão, de 4 a 7 apps cada. Leitura completa só em orçamento. |
| Frente B | Praticamente não feita. As avaliações americanas foram coletadas só para comparar com as brasileiras, nunca lidas como oportunidade de lançar lá fora. |
| Frente D (ex-Frente 1) | Não iniciada. Há uma pista a verificar: mudança no processo da CNH. |
| Agrupamento com modelo de linguagem | Não iniciado. O modelo ainda não foi escolhido. |
| Tabela de candidatos (`docs/candidatos.md`) | Não existe. Só há a pontuação de 3 candidatos em `reports/aprofundamento-motoristas-orcamento-2026-12-15.md`. |
| Dashboard local | Não iniciado. |

## Relatórios existentes

Todos usam a numeração antiga das frentes.

| Arquivo | Conteúdo |
|---|---|
| `reports/rankings-2026-12-09.md` | Top 30 de faturamento nos EUA × presença no Brasil, por categoria |
| `reports/gaps-2026-12-09.md` | Parte A: situação no Brasil do top 30 americano (razão de avaliações EUA/BR). Parte B: líderes brasileiros. Parte C: populares no Brasil com nota baixa |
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

### Frente C: rankings EUA × Brasil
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

## Próximos passos

Seguir o plano da versão ampla da spec:

1. Ampliar `src/config.js` para todas as categorias relevantes e rodar a coleta de rankings e detalhes. Pode rodar no servidor; só as avaliações precisam do PC.
2. Criar o script de seleção automática de apps por sinais, substituindo `src/themes.js` como fonte da lista de coleta.
3. Coleta de avaliações no PC do Henrique, em lotes, depois `npm run export` e push.
4. Decidir com o Henrique o modelo de linguagem e a chave, e então agrupar as reclamações e os pedidos.
5. Montar `docs/candidatos.md` com 30 a 50 ideias das frentes A, B, C e D.
6. Revisão adversária, aprofundamento e validação barata dos melhores.
7. Frente D por pesquisa na web, em paralelo. Pistas: mudança na CNH, GLP-1.

## Pendências com o Henrique
- Escolha do modelo de linguagem e da chave de API para o agrupamento.
- PR do branch `claude/laughing-carson-jr0d1y` para o `main`: oferecido, sem resposta.
- Ele vai passar a trabalhar com o Claude Code no próprio PC. O `CLAUDE.md` na raiz tem o contexto para isso.
