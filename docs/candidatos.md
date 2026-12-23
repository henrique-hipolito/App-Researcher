# Candidatos a app

> Arquivo vivo (passo 5 do plano da versão ampla). Primeira versão em 21/12/2026, a partir de `reports/consolidacao-2026-12-21.md`: 443 agrupamentos de avaliações (Claude Haiku 5.5) de 301 apps, rankings de 22 categorias nos EUA e no Brasil e detalhes das lojas.
> **Tudo aqui é hipótese** até a revisão adversária (passo 6) e a validação barata (passo 7). A Frente D (mudanças recentes) foi feita em 23/12/2026 e trouxe os candidatos 44 a 58; ver [`reports/frente-d-2026-12-23.md`](../reports/frente-d-2026-12-23.md).

## Como ler

- **Frentes:** A = lacuna em app brasileiro · B = lacuna em app estrangeiro · C = funciona lá fora, fraco ou ausente aqui · D = mudança recente.
- **Faturamento #N:** melhor posição do app no ranking de maior faturamento da categoria (top 100), em 15/12/2026. É o melhor sinal de assinatura funcionando que temos.
- **Números entre parênteses** (por exemplo, "lembrete automático 60/500"): quantas das avaliações lidas daquele app citam o tema, segundo o agrupamento. A contagem é aproximada e mede do que se reclama, não quanto da base está insatisfeita (regra 6 da spec).
- **Notas C1 a C4 (1 a 5)** são uma primeira leitura, feita só com dados das lojas.
  - C2 (demanda) usa ranking e volume de avaliações. Ainda não usa volume de busca, Google Trends nem redes.
  - C3 (disposição a pagar) usa a posição em faturamento.
  - Onde falta dado, a nota está marcada com "?".
- **Público estimado:** não medido em nenhum candidato. Fica para a validação.
- **E1** (vende sem venda ativa) e **E2** (cabe a um desenvolvedor sozinho): "sim", "não" ou "risco", quando há um ponto que pode eliminar a ideia e precisa ser checado.

## Dores transversais (valem para quase todos os candidatos)

| Dor | Apps BR | Apps EUA |
|---|---|---|
| Cobrança confusa, teste grátis que cobra | 140 | 179 |
| Travamentos e bugs | 134 | 157 |
| Paywall: versão grátis inútil | 55 | 94 |
| Anúncios em excesso | 50 | 82 |
| Cancelamento ou reembolso difícil | 51 | 65 |
| Atualização piorou o app ("voltar à versão antiga") | 32 | 20 |

Leitura: **confiança e simplicidade são diferencial de execução** em qualquer nicho. Isso inclui preço claro antes do cadastro, teste sem cartão, cancelamento dentro do app, nada de pop-up de avaliação antes do uso e respeito pela interface que o usuário já conhece.

Outro padrão forte nos EUA é a rejeição a conteúdo gerado por IA quando ele substitui o conteúdo de verdade:
- padrões de crochê: 85/500 no YarnPal;
- astrologia: 55/500 no The Pattern;
- receitas: 30/122 no Potto;
- vídeos bíblicos.

"Feito por gente" ou "IA só onde ajuda" pode ser ângulo de marketing.

## Tabela resumida (na numeração original)

| # | Candidato | Frentes | Mercado | E1 | E2 | C1 | C2 | C3 | C4 | Total |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | Registro de quilometragem barato e confiável | B (C?) | EUA (BR?) | sim | risco | 5 | 5 | 5 | 2 | **17** ↓ |
| 2 | Agenda de autônomo com confirmação e lembrete automáticos | A | BR | sim | sim | 5 | 5 | 4 | 1 | **15** ↓ |
| 3 | PDV e estoque para lojinha, com grade e Pix | A | BR | sim | risco | 5 | 4 | 3 | 2 | **14** ↓ |
| 4 | Gestão de pelada e time amador | A, C | BR | sim | sim | 5 | 4 | 3 | 3 | **15** ↓ |
| 5 | Registro de treino que não perde dados (offline + Apple Watch) | A | BR | sim | sim | 5 | 4 | 4 | 1 | **14** ✗ |
| 6 | Rotina do bebê em português, com dois cuidadores | A, C | BR | sim | sim | 5 | 4 | 4 | 2 | **15** ↓ |
| 7 | Acompanhamento de tratamento com GLP-1 | A, C, D | BR | sim | risco | 5 | 5 | 4 | 1 | **15** ↓ |
| 8 | Contador de calorias simples com base brasileira | A, C | BR | sim | sim | 5 | 5 | 4 | 1 | **15** ✗ |
| 9 | Devocional e leitura bíblica com foco (bloqueio de apps) | A, B | BR (EUA) | sim | risco | 5 | 4 | 4 | 1 | **14** ✗ |
| 10 | Rotas e paradas para caminhoneiro | C | BR | sim | risco | 5 | 2 | 2 | 4 | **13** ✗ |
| 11 | Finanças pessoais com lançamento manual e previsão de saldo | A | BR | sim | sim | 4 | 5 | 4 | 1 | **14** ✗ |
| 12 | Escala de plantão para profissionais de saúde | A | BR | sim | sim | 5 | 3 | 4 | 2 | **14** ↓ |
| 13 | Meditação e sono com narração brasileira | A, B, C | BR | sim | risco | 4 | 4 | 4 | 1 | **13** ✗ |
| 14 | Bloqueio de telemarketing e golpe no iPhone | A, B, C | BR | sim | não | 4 | 4 | 3 | 3 | **14** ✗ |
| 15 | Cardápio semanal com preço real de mercado | B, C | EUA, BR | sim | risco | 4 | 4 | 4 | 2 | **14** ↓ |
| 16 | Alfabetização infantil em português | C | BR | sim | risco | 4 | 4 | 2 | 3 | **13** ✗ |
| 17 | Cuidado de plantas em português, com lembretes | B, C | BR | sim | sim | 4 | 4 | 4 | 1 | **13** ✗ |
| 18 | Divisão de despesas com parcelas e Pix | A, B | BR | sim | sim | 3 | 4 | 3 | 3 | **13** ↓ |
| 19 | Orçamento e recibo para prestador de serviço | A, C | BR | sim | sim | 3 | 4 | 4 | 2 | **13** ↓ |
| 20 | Flashcards com repetição espaçada em português | A, B | BR | sim | sim | 5 | 3 | 3 | 2 | **13** ↓ |
| 21 | Carteira de investimentos com renda fixa e IR simples | A | BR | sim | risco | 3 | 4 | 4 | 2 | **13** ↓ |
| 22 | Localizador de indenizações que cobra só no sucesso | B | EUA | sim | risco | 2 | 4 | 4 | 2 | **12** ✗ |
| 23 | Comunicação e agenda para pais separados | C (B) | BR | sim | sim | 4 | 2 | 3 | 4 | **13** ↓ |
| 24 | Mapa rural com limites de imóveis (dados públicos) | C | BR | sim | risco | 3 | 3 | 4 | 3 | **13** ↓ |
| 25 | Autocuidado com bichinho virtual em português | C | BR | sim | sim | 4 | 3 | 3 | 3 | **13** ↓ |
| 26 | Registro de leituras (alternativa a Skoob e Cabeceira) | A, C | BR | sim | sim | 3 | 4 | 2 | 4 | **13** |
| 27 | Cifras e repertório para músicos, sem anúncios | A | BR | sim | risco | 4 | 4 | 3 | 2 | **13** |
| 28 | Alerta de preço honesto (sem spam, sem banco) | A, C | BR | sim | risco | 3 | 4 | 2 | 4 | **13** |
| 29 | Rastreio de encomendas claro | A, B | BR, EUA | sim | risco | 3 | 4 | 3 | 3 | **13** |
| 30 | Astrologia em português, sem chatbot | A, C | BR | sim | sim | 4 | 3 | 3 | 3 | **13** |
| 31 | Crochê e tricô com padrões reais e contador | A, B | BR, EUA | sim | risco | 3 | 3 | 3 | 4 | **13** |
| 32 | Previsão do tempo com alerta de chuva e widget, sem poluição | A, C | BR | sim | risco | 4 | 4 | 2 | 3 | **13** |
| 33 | Scanner e assinatura de PDF com pagamento único | A, B | BR, EUA | sim | sim | 2 | 5 | 4 | 2 | **13** |
| 34 | Fax pelo celular com pagamento por envio | B | EUA | sim | risco | 2 | 4 | 4 | 3 | **13** |
| 35 | Identificação e catálogo de itens para revenda | B (C) | EUA (BR) | sim | sim | 3 | 4 | 4 | 2 | **13** |
| 36 | Impressão pelo celular com compra única | B | EUA | sim | sim | 2 | 4 | 3 | 4 | **13** |
| 37 | Pesca: previsão e registro de capturas sem paywall agressivo | B, C | EUA, BR | sim | sim | 3 | 3 | 3 | 4 | **13** |
| 38 | Monitor de ronco que distingue ronco de ruído | B | EUA, BR | sim | risco | 3 | 3 | 4 | 3 | **13** |
| 39 | Corretor de texto em português (teclado) | C | BR | sim | risco | 4 | 3 | 3 | 3 | **13** |
| 40 | Simulado da prova de habilitação, honesto | A, C, D | BR | sim | sim | 3 | 5 | 3 | 2 | **13** |
| 41 | Teleprompter que salva o vídeo sem pegadinha | A | BR | sim | sim | 3 | 3 | 3 | 3 | **12** |
| 42 | Aprender Libras | C | BR | sim | risco | 3 | 3 | 3 | 3 | **12** |
| 43 | Planejador de viagem que importa reservas, em português | C | BR | sim | sim | 2 | 3 | 3 | 3 | **11** |
| 44 | Bloqueio de apostas que funciona no iPhone | D | BR | sim | risco | 4 | 5 | 3 | 2 | **14** ↓ |
| 45 | Ponto e jornada da empregada doméstica | D | BR | sim | sim | 5 | 3 | 4 | 2 | **14** |
| 46 | Horas, folgas e extras do trabalhador (42 h) | D | BR | sim | sim | 5 | 5 | 3 | 1 | **14** |
| 47 | Gestão para instrutor de trânsito autônomo | D | BR | sim | sim | 5 | 2 | 3 | 2 | **12** |
| 48 | Treino para a prova prática da CNH | D | BR | sim | sim | 2 | 4 | 3 | 3 | **12** |
| 49 | Diário de recarga do carro elétrico | D | BR | sim | sim | 4 | 2 | 2 | 3 | **11** |
| 50 | Aluguéis do locador pessoa física | D | BR | sim | sim | 3 | 3 | 3 | 3 | **12** |
| 51 | Aviso de pedágio free flow | D | BR | sim | não | 3 | 5 | 1 | 1 | **10** |
| 52 | Imposto trimestral para autônomo e locador | D | Reino Unido | sim | risco | 5 | 5 | 4 | 1 | **15** |
| 53 | Comprovante das 80 horas do Medicaid | D | EUA | sim | sim | 5 | 3 | 1 | 2 | **11** |
| 54 | Depois da caneta: manter peso e músculo | D | BR | sim | risco | 4 | 4 | 3 | 2 | **13** |
| 55 | Contador de 90/180 dias na Europa | D | Global | sim | sim | 2 | 3 | 3 | 2 | **10** |
| 56 | Calendário de provas e treino para iniciante | D | BR | sim | risco | 2 | 4 | 2 | 3 | **11** |
| 57 | Receita e teto do MEI | D | BR | sim | sim | 4 | 5 | 2 | 1 | **12** |
| 58 | Gorjetas e horas extras | D | EUA | sim | sim | 5 | 4 | 3 | 1 | **13** |

Nas linhas 1 a 25, as notas já são as da revisão adversária de 21/12/2026: ↓ = enfraquecido, = = sobreviveu, ✗ = derrubado. Os cinco finalistas (2, 4, 9, 16 e 24) já têm a nota da medição de demanda, que vale sobre a da revisão (a agenda já com a da validação de 23/12/2026). Ver as seções de revisão, demanda e validação. A numeração é a original, então a tabela não está mais em ordem de pontos. Os candidatos 26 a 43 não foram revisados. Os 44 a 58 (Frente D) já nasceram com busca de concorrentes nas duas lojas, mas ainda não passaram pela revisão adversária completa.

## Revisão adversária dos 10 primeiros (21/12/2026)

Objetivo: tentar derrubar cada candidato.
- **Concorrência escondida:** busca na loja pelos termos que o público usaria, com `npm run review-search`; detalhes em `reports/revisao-busca-2026-12-21.md`.
- **Riscos técnicos e regras:** pesquisa na web; fontes no fim desta seção.

A busca achou concorrentes grandes que não estavam nos rankings coletados, o que derrubou ou enfraqueceu 9 dos 10.

### Achado que vale para todos

Os dados são só da App Store. Públicos que usam mais Android aparecem pequenos aqui, e isso pode ser falta de iPhone, não falta de demanda. É hipótese: a fatia de Android no Brasil não foi verificada. Caminhoneiros e peladeiros são os casos mais claros. Se um desses for escolhido, a validação precisa olhar o Google Play.

### Veredito por candidato

| # | Candidato | Antes | Depois | Veredito | O que mudou |
|---|---|---|---|---|---|
| 4 | Pelada e time amador | 16 | **16** | **sobreviveu** | O espaço é ralo. Chega+ (31.669 avaliações) é o único líder de gestão e está perdendo usuários por preço. Appito (2.569) não é atualizado desde 09/2025. Os outros são só sorteadores (Sorteio Fácil, 9.879) ou o Goleiro de Aluguel (11.179), que é outro produto. |
| 1 | Quilometragem (EUA) | 18 | **17** | enfraquecido | O aumento de preço do MileIQ é confirmado pela própria empresa. Mas há alternativas fortes e baratas ou gratuitas: Stride (101.215 avaliações), Everlance (54.276), Driversnote (39.847), Hurdlr (21.191) e TripLog (que diz ter rastreamento grátis desde 2026; é afirmação dele mesmo). No Brasil, a busca por "controle de quilometragem" não achou nenhum app relevante. É mercado americano contra rivais bem financiados. |
| 2 | Agenda de autônomo com lembrete | 16 | **15** | enfraquecido | Muitos concorrentes que não estavam nos dados: Trinks (48.640 avaliações), Tua Agenda (16.187), Beauty Date, Gendo, Salão 365, Belasis, Masters Pro e Agenda de Manicure. O custo do WhatsApp parece viável. Desde 07/2025 a cobrança é por mensagem, e desde 01/10/2026 a mensagem de utilidade é sempre cobrada; as fontes divergem no valor para o Brasil, de cerca de US$ 0,008 a R$ 0,05 por mensagem, a confirmar na tabela da Meta. Com 200 lembretes por mês, seriam cerca de R$ 10, repassáveis no preço. O que falta é saber se os líderes já mandam lembrete por WhatsApp (não verificado). |
| 6 | Rotina do bebê | 16 | **15** | enfraquecido | Já existem vários apps de registro do bebê em português: Meu Bebê Diário da Amamentação (31.552 avaliações), Napper (18.847, sono), Bebê+ da Philips (10.784), Baby Tracker e Sprout. A lacuna "Huckleberry em português" é menor do que parecia. |
| 9 | Devocional com foco | 16 | **15** | enfraquecido | O devocional comum está lotado: Bíblia da Life.Church (1,58 milhão de avaliações), Glorify (325 mil), Bible Path e outros. O ângulo de "ler antes de liberar os apps" é novo: o BibleScroll foi lançado em 02/2026, tem 956 avaliações no BR e já é #4 em faturamento. Bloqueio: as traduções mais usadas (NVI, ARA) exigem licença da Biblica e da SBB. A Screen Time API permite que o próprio usuário autorize o bloqueio desde o iOS 16, mas há relatos de rejeição na revisão da Apple (diretriz 2.5.1). E o BibleScroll pode lançar o português a qualquer momento. |
| 7 | GLP-1 | 16 | **15** | enfraquecido (D confirmada) | A mudança é real: a patente da semaglutida caiu em 20/03/2026, há biossimilares em análise na Anvisa e nenhum aprovado até a última notícia encontrada. Mas a corrida já começou: além de Monju e OzemPro, a busca achou Shotsy, MeuGLP, Inject, GlipOne, MounjaPRO e Tirzepatide AI, quase todos lançados nos últimos 12 meses. |
| 8 | Calorias com base brasileira | 16 | **15** | **derrubado** | Há apps de contar calorias por foto com IA de sobra (fatsecret 22.720 avaliações, BitePal 19.632, Foodvisor, Lifesum, Appediet, Arise, Welmi), além de MyFitnessPal e Yazio. A base TACO pode ser reproduzida com citação da fonte, então não é barreira para ninguém. Não sobra diferencial defensável. |
| 3 | PDV com grade e Pix | 16 | **14** | enfraquecido | PagVendas, do PagSeguro (17.247 avaliações), é gratuito e já emite nota fiscal. My Loja Store tem 7.561. Concorrer com um app grátis de um grande banco, sem nota fiscal no MVP, é difícil. |
| 5 | Registro de treino | 16 | **14** | **derrubado** | O Hevy é exatamente o produto imaginado (registro de treino, Apple Watch, em português): 27.490 avaliações no BR e 110.291 nos EUA, nota 5,0. Também Strong (108.577 EUA), Gym WP (24.950 BR), GymRats e Fitbod. A dor do MFIT é do app do personal, não do mercado. |
| 10 | Rotas para caminhoneiro | 16 | **13** | **derrubado (no iOS)** | Os apps de GPS para caminhão no iPhone brasileiro são minúsculos (TomTom 491 avaliações, Sygic 372, BRASILSAT 566). A demanda, se existir, está no Android, fora dos nossos dados. O custo de rota para caminhão parece baixo: 5 mil requisições grátis por mês na HERE, depois cerca de US$ 2,75 por mil, segundo a tabela oficial (as fontes divergem). Só voltaria com dados do Google Play. |

### Conclusão franca

- **Pelada e time amador é o único dos 10 que saiu inteiro.** Antes de programar, falta medir quanto um organizador paga (o Chega+ cobra, e as reclamações são de preço) e quanto do público está no Android.
- **Agenda de autônomo e devocional com foco** continuam vivos, mas só com um ângulo claro:
  - agenda: lembrete por WhatsApp incluso, com preço justo;
  - devocional: bloqueio de apps em português, com uma tradução licenciada ou em domínio público.
- **Quilometragem** tem os melhores números de faturamento, mas eu não apostaria nela para um desenvolvedor sozinho: é mercado americano, rastreamento em segundo plano difícil e concorrentes com versões grátis.
- **Derrubados:** registro de treino (Hevy), calorias (saturado de IA) e caminhoneiro no iPhone.
- Como os 10 caíram para 13 a 16 pontos, os candidatos 11 a 17 (15 pontos, ainda não revisados) passam a competir de igual para igual. **Eles precisam da mesma varredura antes de escolher os 3 a 5 para aprofundar.**

### Fontes da revisão (consultadas em 21/12/2026)

- WhatsApp:
  - [preços da plataforma, Meta](https://developers.facebook.com/docs/whatsapp/pricing);
  - [tabela em US$ de jan/2026, Manychat](https://help.manychat.com/hc/en-us/articles/14281380243740);
  - [estimativa em R$, Message Central](https://www.messagecentral.com/blog/whatsapp-business-api-pricing-brazil).
- MileIQ:
  - [aumento de preço, suporte do MileIQ](https://support.mileiq.com/hc/en-us/articles/48521755984788-Update-MileIQ-subscription-price-increase);
  - [alternativas, segundo a TripLog](https://www.triplog.net/blog/mileiq-alternatives) (concorrente);
  - [Everlance](https://www.everlance.com/alternatives/mileiq) (concorrente).
- Semaglutida:
  - [Agência Gov e Anvisa, pedidos de registro](https://agenciagov.ebc.com.br/noticias/202603/anvisa-divulga-atualizacao-sobre-pedidos-de-registro-de-semaglutida);
  - [CNN Brasil, patente](https://www.cnnbrasil.com.br/saude/patente-do-ozempic-expira-hoje-preco-do-remedio-vai-cair/);
  - [Olhar Digital, biossimilares](https://olhardigital.com.br/2026/03/20/medicina-e-saude/ozempic-sem-patente-brasil-aflito-por-genericos-novas-canetas-chegam-em-breve/).
- Bloqueio de chamadas no iOS:
  - [documentação do CallKit](https://developer.apple.com/documentation/callkit/identifying-and-blocking-calls.md);
  - [fórum: limite de cerca de 2 milhões de números](https://developer.apple.com/forums/thread/769594).

  Afeta o candidato 14: o iOS só bloqueia números um a um, sem prefixo.
- Screen Time API:
  - [Family Controls](https://developer.apple.com/documentation/familycontrols.md);
  - [fórum sobre rejeições](https://developer.apple.com/forums/thread/716531).
- Bíblia:
  - [NVI não é domínio público, BibleGateway](https://biblegateway.com/versions/Nova-Versão-Internacional-NVI-PT-Bíblia);
  - [SBB e ARA, fórum OpenLP](https://discuss.openlp.org/d/1747-almeida-revista-e-atualizada) (fonte de segunda mão).
- [HERE, preços de rota para caminhão](https://developers.here.com/plans).
- [Tabela TACO: reprodução permitida com citação (PDF da tabela via NESCON/UFMG)](https://www.nescon.medicina.ufmg.br/biblioteca/imagem/1549.pdf).

## Revisão adversária dos candidatos 11 a 25 (21/12/2026)

Mesmo método: busca na loja (`npm run review-search -- --set 2`, detalhes em `reports/revisao-busca-2026-12-21-grupo2.md`) e pesquisa na web para os riscos principais. As avaliações citadas são da loja brasileira, salvo indicação. Nenhum concorrente foi instalado ou testado.

| # | Candidato | Antes | Depois | Veredito | O que mudou |
|---|---|---|---|---|---|
| 24 | Mapa rural | 14 | **14** | **sobreviveu, com risco nos dados** | A busca só achou medidores de área: GPS Fields (32.045 avaliações, #9 em faturamento) e três pequenos. Nenhum mostra, pelo nome, limites de imóveis. Os dados existem: a base do CAR pode ser baixada, mas por município e com captcha, e é autodeclarada, com sobreposições. O Incra publica os imóveis certificados. Falta verificar os termos de uso e se o público usa iPhone. |
| 16 | Alfabetização em português | 15 | **14** | enfraquecido, segue vivo | Há gigantes de jogos infantis (Bimi Boo 121.738, Lingokids 91.083, LogicLike 32.692). Os focados em ler são menores: Alfabeto ABC (5.125) e Aprenda a ler e escrever (1.088, sem atualização desde 10/2020). |
| 12 | Escala de plantão | 15 | **14** | enfraquecido | Além do Plantãozinho (33.793, nota 4,9), há Pega Plantão (11.028, nota 4,9), Rosta, Shifter e Supershift. O público paga (Plantãozinho é #5 em faturamento), mas os líderes são bem avaliados e a lacuna é de detalhe. |
| 15 | Cardápio com preço | 15 | **14** | enfraquecido | EUA lotado: ReciMe (355.506), AnyList (82.237), eMeals (52.863), Eat This Much (22.224). No Brasil os apps de cardápio são pequenos (445 e 270 avaliações): pode ser lacuna ou falta de demanda. O preço real de mercado segue sem fonte. |
| 23 | Pais separados | 14 | **13** | enfraquecido | A lacuna é real: só apareceu o Os Nossos, com 68 avaliações desde 2020. Mas isso também sugere pouca procura. O Tribunal de Justiça do Paraná lançou um app gratuito, o Guarda no Celular. |
| 25 | Autocuidado com bichinho | 14 | **13** | enfraquecido | Já há imitadores em português: Catzy (1.013) e TeddyCare (746), além de Dear Me (10.510, rotina). A página do Finch encontrada lista só inglês, sem data. |
| 18 | Divisão de despesas | 14 | **13** | enfraquecido | O tricount (4.912, nota 4,9) é alternativa forte ao Splitwise (7.610). Parcelas e Pix são funções que qualquer um dos dois pode adicionar. |
| 19 | Orçamento e recibo | 14 | **13** | enfraquecido | Muitos apps pequenos quase iguais. O Recibo de Pagamento tem 8.609 avaliações e só chega a #97 em faturamento, sinal de receita baixa. |
| 20 | Flashcards | 14 | **13** | enfraquecido | Noji (9.088, só #92 em faturamento), AlgoApp (8.984), Brainscape (5.322) e Cogni (2.354) já oferecem flashcards com nota 4,8. |
| 21 | Investimentos e IR | 14 | **13** | enfraquecido | A busca é dominada por bancos e corretoras, então ser encontrado sem anúncio é difícil. Os rivais diretos não ficaram bem mapeados. O risco de errar o IR continua. |
| 11 | Finanças manual | 15 | **14** | **derrubado** | Além dos quatro líderes, há MoneyNote (22.395), Minhas Finanças (11.236), Gestor de Orçamento (7.960), Meu Orçamento, Despezzas e Fleur, com notas de 4,5 a 4,9. |
| 14 | Bloqueio de telemarketing | 15 | **14** | **derrubado (risco técnico)** | O iOS só bloqueia números listados um a um, sem prefixo. E a Anatel revogou em 2025 a obrigação do prefixo 0303, que facilitaria a identificação. Há ainda Truecaller, Hiya, Sync.ME e outros. |
| 13 | Meditação em português | 15 | **13** | **derrubado** | A premissa caiu: Meditopia (188.254), Zen (47.523), Atma, da Telefônica (36.817), e Lojong (25.236) já têm página em português e notas de 4,8 a 4,9. |
| 17 | Cuidado de plantas | 15 | **13** | **derrubado** | A dona do PictureThis já tem o app de lembretes: Plant Parent (8.336, #30 em faturamento). Há ainda PlantIn (24.819) e PlantApp (12.389). |
| 22 | Indenizações (EUA) | 14 | **12** | **derrubado** | Settlemate (76.302 nos EUA), PayMe (38.679) e Payout (11.990) cresceram em menos de 2 anos. E cobrar no sucesso exige saber quando o usuário recebeu, o que o app não vê. |

### Proposta de finalistas (decisão do Henrique)

Critério: lacuna que resistiu à busca, ângulo claro e trabalho possível para uma pessoa. Não é só a ordem dos pontos; a nota de lacuna continua sendo julgamento.

1. **Pelada e time amador (16).** A melhor aposta até aqui. Dúvida: quanto o organizador paga e quanto do público está no Android.
2. **Agenda de autônomo com lembrete por WhatsApp (15).** Público que já paga, mas mercado cheio. Dúvida: se os líderes já incluem o lembrete automático.
3. **Devocional com foco (15).** Ângulo novo. Dúvidas: licença da tradução e aprovação da Apple.
4. **Mapa rural (14).** Menos concorrência. Dúvidas: qualidade e uso permitido dos dados, e Android.
5. **Alfabetização em português (14).** Dúvida: custo de produzir conteúdo bom.

Ficam de fora, apesar da pontuação igual ou maior:
- **quilometragem (17):** mercado americano com rivais grátis;
- **GLP-1 (15):** corrida já cheia;
- **bebê (15):** vários apps em português;
- **plantão e cardápio (14):** o primeiro tem líderes sem dor grave; o segundo não tem fonte de preço.

**Nenhum dos cinco está validado.** O próximo filtro é a demanda fora da loja: busca, Trends e Google Play.

### Fontes desta revisão (consultadas em 21/12/2026, por resumo de busca; as páginas não foram lidas na íntegra)

- CAR e Incra:
  - [estudo do MapBiomas: download por município, com captcha](https://brasil.mapbiomas.org/wp-content/uploads/sites/4/2023/08/Categoria_Negocios_-_Luis_Henrique_Rosati_Rocha.pdf);
  - [estudo da UFU sobre a base do CAR](https://seer.ufu.br/index.php/revistabrasileiracartografia/article/download/78527/42456/379090);
  - [imóveis certificados, gov.br](https://www.gov.br/pt-br/servicos/obter-coordenadas-e-baixar-os-arquivos-dos-imoveis-ruras-certificados).
- Prefixo 0303:
  - [Teletime, 14/08/2025](https://teletime.com.br/14/08/2025/anatel-responde-criticas-fim-0303/);
  - [Folha de Pernambuco](https://www.folhape.com.br/economia/anatel-justifica-fim-da-obrigatoriedade-do-uso-do-0303/431884/).
- Pais separados: [IBDFAM, app do TJPR](https://ibdfam.org.br/noticias/tjpr-lanca-aplicativo-para-apoiar-os-cuidados-compartilhados-com-os-filhos).
- Finch: [página na App Store da Suécia](https://apps.apple.com/se/app/id1528595748?l=sv).

## Demanda fora da App Store: os cinco finalistas (21/12/2026)

Fontes: Google Play e sugestões de busca (`npm run demand`, dados em `reports/demanda-2026-12-21.md`), Google Trends (Brasil, 5 anos) e releitura das avaliações já coletadas. Os concorrentes não foram instalados.

| # | Finalista | Antes | Depois | Veredito |
|---|---|---|---|---|
| 2 | Agenda de autônomo com lembrete automático | 15 | **16** | **subiu: a mais forte** |
| 4 | Pelada e time amador | 16 | **15** | segue, com dúvida de receita |
| 24 | Mapa rural | 14 | **13** | reserva |
| 9 | Devocional com foco | 15 | **14** | **derrubado** |
| 16 | Alfabetização em português | 14 | **13** | **derrubado** |

### Agenda de autônomo: a dor está escrita pelos clientes da líder
- **45 de 500 avaliações** do Minha Agenda no iPhone (09/2024 a 12/2026) pedem envio automático de lembrete, confirmação ou mensagem. Foram lidas uma a uma. Hoje o usuário precisa clicar cliente por cliente. Uma pessoa aceita pagar mais por isso, uma diz que está "quase migrando" e uma ficou um tempo sem renovar.
- O app tem mais de 1 milhão de instalações no Android e cobra de R$ 22,90 a R$ 649,90 por item.
- No Trends, "app de agendamento" subiu (5,5 → 8,7 entre o primeiro e o último ano); "agenda online" caiu (42 → 32), mas o termo mistura agenda escolar.
- **Contra:** há dezenas de agendas. O Booksy (R$ 99,99 por mês) diz incluir disparo de mensagens. Um comparativo diz que a Trinks parte de R$ 55 por mês, com WhatsApp à parte. E o Minha Agenda pode lançar a função a qualquer momento.
- **Ângulo:** agenda simples para quem trabalha sozinho, com lembrete automático incluso, abaixo do preço do Booksy.
- **Falta provar:** o envio pelo WhatsApp oficial (de qual número sai a mensagem, aprovação da Meta, custo real) e se agendas pequenas já fazem isso.

### Pelada: a dor é real, a receita é duvidosa
- **34 de 500 avaliações** do Chega+ citam o preço de cerca de R$ 99 ou R$ 100, quase todas contra; a maioria é da época em que a cobrança começou (10/2023), mas ainda aparecem em 2026. Valores que os usuários sugerem: R$ 9,90, R$ 10 e R$ 30 por mês, ou R$ 120 por ano.
- Chega+ tem mais de 500 mil instalações no Android. Mas há pelo menos dez organizadores de pelada com no máximo 10 mil. **Entrar é fácil; crescer, não.**
- Busca baixa: "sorteio de times" cresceu (6 → 10), mas é cerca de um quinto de "agenda online". "Organizar pelada" não gera nenhuma sugestão no Google. O crescimento teria de vir do convite no grupo.
- **Conta simples (hipótese):** a R$ 20 por mês, R$ 5 mil brutos exigem 250 grupos pagantes.

### Mapa rural: reserva
- Medir terreno tem procura enorme (quatro medidores com 5 milhões ou mais de instalações no mundo). Limites de imóveis é outra coisa, e não foi provada.
- "Consulta car" subiu (23 → 40), mas pode misturar buscas sobre carro.
- O governo já tem o app Meu Imóvel Rural, que mostra os limites do CAR e do SIGEF **dos imóveis do próprio usuário**. Sobraria ver os vizinhos, o que depende dos dados e das regras de uso.

### Devocional com foco: derrubado
- A premissa de ângulo novo caiu. O FaithLocked bloqueia os apps até a pessoa orar, tem página em português no Google Play e usa a Bíblia Livre. O Bible Break faz algo parecido, também com página em português. No iPhone há pelo menos seis do gênero; Ore+ e Bible Lock parecem ter português.
- "Devocional" é o termo mais buscado dos cinco grupos, de longe, mas "app devocional" é quase zero e os gigantes são gratuitos.
- Achado útil: a licença não era barreira. A Bíblia Livre é CC BY e pode ser usada com crédito.

### Alfabetização: derrubada
- É muito buscada ("aprender a ler" fica acima de "agenda online"), mas o público espera grátis. O EduEdu, de um instituto, é gratuito, completo, alinhado à BNCC, com mais de 1 milhão de instalações e nota 4,8.
- O pago típico é barato e único: Silabando, com mais de 5 milhões de instalações, cobra R$ 27,99.
- "Jogos de alfabetização" caiu (23 → 13).

### Recomendação
*(Superada em parte pela validação de 23/12/2026, abaixo.)* **Concentrar na agenda, com a pelada como segunda opção.** Antes de programar o produto:
1. testar um envio automático pelo WhatsApp oficial e medir custo e aprovação;
2. instalar de três a cinco agendas concorrentes e ver quem já envia sozinho, e por quanto;
3. pôr no ar uma página simples com preço e medir cadastros de manicures, barbeiros e esteticistas.

### Limites
- O Trends dá interesse relativo, não volume, e os termos são ambíguos. As médias comparam os 12 primeiros e os 12 últimos meses.
- Instalações são faixas acumuladas e, em apps estrangeiros, incluem outros países.
- Quem escreve avaliação não representa toda a base.

### Fontes (21/12/2026)
- [Trends: comparação 1](https://trends.google.com/trends/explore?date=today%205-y&geo=BR&q=sorteio%20de%20times,agenda%20online,devocional,cadastro%20ambiental%20rural,jogos%20de%20alfabetiza%C3%A7%C3%A3o), [2](https://trends.google.com/trends/explore?date=today%205-y&geo=BR&q=agenda%20online,sorteio%20de%20times,medir%20terreno,app%20devocional,bloquear%20aplicativos) e [3](https://trends.google.com/trends/explore?date=today%205-y&geo=BR&q=agenda%20online,aprender%20a%20ler,jogos%20de%20alfabetiza%C3%A7%C3%A3o,app%20de%20agendamento,consulta%20car)
- [Preços do Booksy](https://biz.booksy.com/pt-br/precos); [comparativo com a Trinks](https://hackceleration.com/pt/labs/melhor/agenda-online-para-salao-de-beleza) (terceiro)
- [Meu Imóvel Rural](https://www.gov.br/pt-br/apps/meu-imovel-rural)
- [FaithLocked no Google Play](https://play.google.com/store/apps/details?id=app.faithlocked.android&hl=pt_BR); [Bible Lock](https://apps.apple.com/app/id6754575475) e [Ore+](https://apps.apple.com/us/app/-/id6757608193) na App Store
- [Licença da Bíblia Livre](https://ebible.org/porbr2018/copyright.htm)

## Validação da agenda de autônomo (23/12/2026)

**Veredito: enfraquecida, de 16 para 15. Não programar ainda.** A dor é real, mas a frase "ninguém resolve" é falsa: há quem envie lembrete sozinho, barato ou grátis. Nenhum app foi instalado; os dados vêm das páginas oficiais, das lojas e das avaliações.

### Quem já envia lembrete sozinho

| App | Automático? | Canal | Preço para 1 profissional | O que dizem as avaliações |
|---|---|---|---|---|
| **Gendo** (500 mil+ instalações) | **sim** | WhatsApp do próprio profissional e e-mail | Básico: de R$ 39,90 por R$ 29,94 por mês no anual, com cupom até 31/12/2026; 100 notificações por mês | falha no envio (01/2024 e 03/2026); franquia menor que a anunciada (06/2026); "tudo se paga" (06/2025) |
| **InfinitePay** | **sim**, na véspera | não informado | **grátis** (ganha nos pagamentos) | não lidas |
| **Tua Agenda** (100 mil+) | sim, com custo extra por canal | WhatsApp e SMS, segundo usuários | R$ 19,90 por mês, mais mensagens | "cobra caro por mensagens" (06/2026); mensagem cobrada e não entregue (11/2025) |
| **Trinks** (500 mil+) | sim, como item adicional | WhatsApp, SMS, e-mail | R$ 76 ou R$ 110 na faixa de 1 a 2 (a página não deixou claro qual é anual); adicional sem preço | pouca menção |
| **Booksy Biz** (1 mi+) | sim, sem taxa extra | não informado; usuários pedem WhatsApp até 05/2026 | R$ 99,99 por mês mais impostos | falta WhatsApp |
| **SetTime** (10 mil+) | sim, no plano Pro | SMS e WhatsApp | a partir de R$ 104,99 por item (período não verificado) | sem avaliações no iPhone |
| **Avec** | sim, por assistente de IA | WhatsApp | sob consulta | – |
| **Minha Agenda** (1 mi+) | **não** | abre o WhatsApp, um cliente por vez | a partir de R$ 22,90 por item | 45 de 500 pedem o envio automático |
| Agenda para Manicures, Beauty Agenda, Agenda Pro | **não** | um toque por cliente | a partir de R$ 9,90 a R$ 14,90 por item | – |

**Leitura:** os simples e queridos não automatizam; os que automatizam cobram por mensagem ou têm queixas de entrega. Existe um meio-termo, mas é estreito. O Minha Agenda recebe esse pedido desde 2024 e não atendeu; o motivo é desconhecido, e pode ser custo ou dificuldade.

### WhatsApp oficial: dá para fazer, com atrito
- **Número:** o profissional pode manter o app WhatsApp Business e ligar o mesmo número à API (coexistência). A página lida não lista países, então falta confirmar o Brasil.
- **Para o Henrique:** ser Tech Provider exige verificação da empresa na Meta e App Review com dois vídeos. Falta saber se é preciso CNPJ.
- **Para o cliente:** conectar a conta e cadastrar um cartão na Meta. **É muito atrito para uma manicure.** Trabalhar por meio de um parceiro da Meta talvez evite o cartão; não verificado.
- **Limite:** 250 pessoas diferentes por dia para conta nova. Sobra para uma autônoma, mas seria pouco se todos usassem um só número do app.
- **Custo:** a página da Meta cita US$ 0,0068 por mensagem de utilidade no Brasil, num exemplo, não na tabela. São cerca de US$ 1,40 por 200 lembretes. A tabela em reais não foi obtida.
- **Categoria:** lembrete sem promoção parece se encaixar em utilidade. É inferência; a página não cita agendamento.

### O que ainda poderia salvar a ideia
**Ângulo possível (hipótese):** lembrete que sai do número do aplicativo, sem o profissional configurar nada, com mensagens inclusas num preço fixo. Contra: o cliente recebe de um número desconhecido, um bloqueio afeta todos os usuários, e falta ver se a política da Meta permite.

**Testes, do mais barato ao mais caro. Parar no primeiro que falhar:**
1. **Conversar com 8 a 10 autônomas** que usam Minha Agenda ou caderno. Perguntar quanto perdem com faltas, se conhecem o Gendo e por que não usam. Seguir se pelo menos 5 já tentaram resolver e não ficaram satisfeitas.
2. **Usar o Gendo e a InfinitePay por uma semana**, com clientes de teste: configuração, entrega e custo. Parar se um deles for simples e entregar bem.
3. **Página com preço (R$ 29,90)** e botão de cadastro, com cerca de R$ 200 em anúncios. Seguir se 5% ou mais dos visitantes deixarem contato.
4. **Só então**, protótipo do envio pela Meta.

Os cortes (5 pessoas, 5%) são critérios escolhidos aqui, não padrões de mercado.

### Fontes (23/12/2026)
- [Planos do Gendo](https://www.gendo.app/br/planos) (um [comparativo](https://hackceleration.com/pt/labs/melhor/agenda-online-para-salao-de-beleza) cita R$ 49,98 e 50 notificações no plano mensal), [InfinitePay](https://www.infinitepay.io/agendamento-automatico), [Trinks](https://negocios.trinks.com/planos/), [Booksy](https://biz.booksy.com/pt-br/precos), [Avec](https://negocios.avec.app/funcionalidade/avec-ia), [Tua Agenda](https://apps.apple.com/br/app/id1450752252)
- Meta: [preços](https://developers.facebook.com/docs/whatsapp/pricing), [coexistência](https://developers.facebook.com/docs/whatsapp/embedded-signup/custom-flows/onboarding-business-app-users/), [limites](https://developers.facebook.com/docs/whatsapp/messaging-limits), [Tech Provider](https://developers.facebook.com/docs/whatsapp/solution-providers/get-started-for-tech-providers)
- Avaliações do iPhone no Brasil, lidas do feed público da Apple em 23/12/2026

## Detalhe dos candidatos

Formato: problema · evidências dos dados · concorrentes no mercado-alvo e fora · ângulo de distribuição · riscos e o que falta saber.

### 1. Registro de quilometragem barato e confiável (B; C a verificar)
- **Problema:** quem dirige a trabalho precisa registrar os quilômetros rodados para dedução ou reembolso. A tarefa é recorrente e obrigatória.
- **Evidências:**
  - MileIQ é **#1 em faturamento** em Finanças nos EUA, com 117.705 avaliações e ausente no Brasil;
  - "aumento abusivo do preço" aparece em 105/500 avaliações, e "viagens não registradas" em 38/500.
- **Concorrentes:**
  - EUA: MileIQ. Outros, como Everlance, Stride e TripLog, não estão nos dados coletados (hipótese).
  - BR: nenhum nos dados.
- **Ângulo de distribuição:** busca na loja ("mileage tracker", "mileage log"), comparação de preço com o MileIQ e vídeos para motoristas de aplicativo e autônomos.
- **Riscos:**
  - O rastreamento em segundo plano no iOS (localização e consumo de bateria) é o coração do produto e o motivo das falhas do líder. Pede um protótipo antes.
  - Mercado americano: sem vantagem de conhecer o público.
  - No Brasil, não se sabe se a dedução de quilômetros tem o mesmo peso (hipótese, não verificado). Motorista de aplicativo e representante comercial são públicos possíveis.

### 2. Agenda de autônomo com confirmação e lembrete automáticos (A)
- **Problema:** manicure, cabeleireiro, esteticista, psicólogo e personal precisam confirmar horários e reduzir faltas. É uma tarefa diária.
- **Evidências:** o mesmo pedido aparece nos dois líderes brasileiros:
  - Minha Agenda pra profissionais: faturamento #15 em Produtividade, 22.802 avaliações, "sem envio automático de lembretes" em 60/500;
  - Salon Soft: faturamento #15 em Negócios, 12/111.
- **Concorrentes:** Minha Agenda e Salon Soft (BR). Fora: não coletado.
- **Ângulo de distribuição:** busca ("agenda para manicure", "agenda para salão"), vídeos curtos de profissionais de beleza, comunidades de nicho e indicação entre colegas.
- **Riscos:**
  - O lembrete automático por WhatsApp exige a API oficial: custo por mensagem e aprovação da Meta, o que pode ser o motivo de os líderes não oferecerem. A alternativa por SMS ou notificação ao cliente final é pior.
  - Precisa checar custo e regras da WhatsApp Business Platform antes.

### 3. PDV e estoque para lojinha, com grade de cor e tamanho e Pix (A)
- **Problema:** loja pequena de roupa, calçado ou acessório que vende pelo celular e precisa de estoque confiável.
- **Evidências:**
  - Kyte: faturamento #7 em Negócios, 3.494 avaliações, nota 4,3. Reclamações: "estoque que não atualiza ou some" 27/500. Pedidos: "variações de cor e tamanho" 24, Pix 9, nota fiscal 7.
  - Nex: #13, estoque não atualiza.
  - Infor+: #28, "versão web ou desktop" 60/500.
- **Concorrentes:** Kyte, Nex e Infor+ (BR).
- **Ângulo de distribuição:** busca ("controle de estoque loja de roupas", "PDV celular"), vídeos para quem vende no Instagram e em feiras.
- **Riscos:**
  - A emissão de nota fiscal (NFC-e) é pesada (credenciamento por estado) e deve ficar fora do MVP, mas pode ser decisiva para parte do público.
  - Exige confiabilidade alta: perder estoque é fatal.

### 4. Gestão de pelada e time amador (A, C)
- **Problema:** organizar a pelada semanal: lista de presença, sorteio equilibrado, mensalidade, ranking e estatísticas.
- **Evidências:**
  - Chega+: faturamento #30 em Esportes, 31.669 avaliações. "Preço mais justo" é pedido em 30/500, e "migração para concorrentes" aparece em 18/500.
  - Appito: "estatísticas defensivas" 18/500.
  - Copa Fácil: #13.
  - EUA: GameChanger é #2 em faturamento, com 928 mil avaliações; TeamSnap é #22.
- **Concorrentes:** Chega+, Appito e Copa Fácil (BR); GameChanger e TeamSnap (EUA, outro esporte e outro público).
- **Ângulo de distribuição:** é viral por natureza: cada grupo traz de 15 a 30 jogadores, e o convite vai pelo WhatsApp. Também vídeos de resenha e ranking.
- **Riscos:**
  - Disposição a pagar de quem organiza (um pagante por grupo).
  - O líder já cobra e está perdendo usuários por preço, o que é sinal ambíguo: há demanda, mas o preço tolerado é baixo.

### 5. Registro de treino que não perde dados: offline e Apple Watch (A)
- **Problema:** quem treina musculação quer registrar séries e cargas sem depender da internet e sem perder o histórico.
- **Evidências:**
  - MFIT Personal: 145.761 avaliações. "Treino não salvo" 35/500, "sem modo offline" 30, "versão para Apple Watch" 40, "registro retroativo" 25.
  - App "Treino": "treinos não são registrados" 18/500.
  - Befit: faturamento #3 em Saúde e fitness; pedem cardio.
  - LADDER é #1 nos EUA.
- **Concorrentes:** Befit, MFIT, Treino e Treino App (BR). Hevy e Strong, de fora, não estão nos dados (hipótese).
- **Ângulo de distribuição:** busca ("ficha de treino", "registro de treino academia"), vídeos de academia e influenciadores de musculação.
- **Riscos:**
  - O MFIT é o app que o personal trainer usa com o aluno (B2B2C): o aluno pode não ter liberdade de trocar.
  - Mercado de apps de treino lotado lá fora.

### 6. Rotina do bebê em português, com dois cuidadores (A, C)
- **Problema:** registrar sono, mamadas, fraldas e marcos do bebê, compartilhando com o outro responsável. É uma tarefa diária e obrigatória nos primeiros meses.
- **Evidências:**
  - Huckleberry: #2 em faturamento em Medicina nos EUA. Brasileiros pedem português; nos EUA, "contas separadas para cuidadores" aparece 9 vezes.
  - BR: BLW Brasil é **#1** em Comida e bebida (alimentação), Kinedu #14, Blumy #35 (sono), Enxovaly #35.
- **Concorrentes:** Blumy (sono), BLW Brasil e Kinedu (outros recortes) no BR; Huckleberry (EUA).
- **Ângulo de distribuição:** busca ("rotina do bebê", "app sono bebê"), vídeos de mães e pais, grupos de gestantes.
- **Riscos:**
  - Uso por fase: o cliente sai quando a criança cresce, o que pede aquisição contínua.
  - Conteúdo de sono infantil esbarra em orientação de saúde.

### 7. Acompanhamento de tratamento com GLP-1 (A, C, D)
- **Problema:** quem usa Ozempic, Mounjaro e similares registra doses, aplicações, peso e sintomas toda semana.
- **Evidências:**
  - Monju: faturamento #7 em Saúde e fitness, 29.560 avaliações em 7 meses.
  - OzemPro: #49, 19.160 avaliações. Pedem a volta da "calculadora de doses" (12).
  - MeAgain: #54 nos EUA.
- **Concorrentes:** Monju e OzemPro (BR); MeAgain (EUA).
- **Ângulo de distribuição:** busca ("controle ozempic", "mounjaro app"), comunidades de pacientes e vídeos de jornada.
- **Riscos:**
  - Já há dois brasileiros crescendo rápido (C4 baixo).
  - Calculadora de dose é orientação médica, com risco regulatório e ético.
  - Mudança confirmada na Frente D (23/12/2026): a Anvisa aprovou dois genéricos de semaglutida em agosto de 2026. Preço e chegada às farmácias não foram confirmados.

### 8. Contador de calorias simples com base brasileira (A, C)
- **Problema:** registrar o que se come de forma rápida, com alimentos e porções brasileiras.
- **Evidências:**
  - Yazio: faturamento #11 BR. "Gamificação e pop-ups intrusivos" 22/500; funções gratuitas foram tiradas.
  - MyFitnessPal: #20 BR. Pedem o layout antigo (22) e registro por foto com IA (10).
  - Tecnonutri, com 26 mil avaliações, tem erro ao assinar.
  - Noom e Cronometer: brasileiros pedem português e base brasileira.
- **Concorrentes:** Yazio, MyFitnessPal, Tecnonutri e BeFitWay (#17, novo).
- **Ângulo de distribuição:** busca ("contador de calorias"), vídeos de antes e depois, nutricionistas.
- **Riscos:** mercado muito disputado. O diferencial seria a execução (simples, sem pop-up, base TACO e registro por foto), o que é fácil de copiar.

### 9. Devocional e leitura bíblica com foco (A, B)
- **Problema:** o hábito diário de leitura bíblica e oração.
- **Evidências:**
  - Glorify: faturamento #9 em Referência no BR, 325 mil avaliações. "Recursos básicos agora pagos" 38/500.
  - BibleScroll: #13 EUA e **#4 BR** (bloqueia apps até ler). Brasileiros pedem "versões em português" (14/151).
  - Bíblia: Versículos: #15 BR e #10 EUA.
  - From Bible (widgets): #8 BR.
- **Concorrentes:** Glorify, From Bible, Bíblia JFA Offline (391 mil avaliações) e BibleScroll.
- **Ângulo de distribuição:** igrejas e grupos (o boca a boca é forte), vídeos curtos de versículos, busca.
- **Riscos:**
  - Licença das traduções bíblicas: as mais usadas no Brasil têm direitos autorais (hipótese, não verificado). Traduções em domínio público limitam a oferta.
  - O bloqueio de apps no iOS depende da Screen Time API, que tem regras próprias.

### 10. Rotas e paradas para caminhoneiro (C)
- **Problema:** rotas que respeitam altura, peso e eixos, e paradas seguras, postos e balanças.
- **Evidências:**
  - Trucker Path: **#2 em faturamento** em Navegação nos EUA, com 160.727 avaliações e ausente no Brasil.
  - CoPilot: "rotas inadequadas para veículos grandes" 38/471.
  - BR: WikiRota (#47, 2.123 avaliações). Pedem "suporte a caminhões e eixos".
- **Concorrentes:** WikiRota (BR); Trucker Path e CoPilot (EUA).
- **Ângulo de distribuição:** grupos de caminhoneiros, postos de estrada, vídeos de estrada.
- **Riscos:**
  - Roteamento para caminhão exige dados de mapa com restrições (APIs pagas, como HERE e TomTom), o que pesa no custo.
  - Disposição a pagar de caminhoneiro autônomo no Brasil é desconhecida (C3 com "?").

### 11. Finanças pessoais com lançamento manual e previsão de saldo (A)
- **Evidências:**
  - Minhas Economias: #16. "Voltar à versão antiga" 70/500 e "lançamento manual sem banco" 30/500.
  - Organizze: #4. Pedem previsão de saldo (10).
  - Pierre: **#2**. Pedem lançamentos futuros (12) e conta de casal (8).
  - Mobills: #3.
- **Ângulo de distribuição:** busca ("controle financeiro"), vídeos de finanças pessoais. O público que rejeita conexão com o banco é um nicho claro.
- **Riscos:** uma das categorias mais disputadas do Brasil. O que diferencia é a execução, não a função.

### 12. Escala de plantão para profissionais de saúde (A)
- **Evidências:** Plantãozinho: faturamento **#5** em Medicina, 33.793 avaliações. Pedem:
  - "sincronizar com calendário" (12);
  - "repetição personalizada" (8);
  - "data de pagamento por plantão" (6);
  - e reclamam de backup falho (9).
- **Ângulo de distribuição:** grupos de médicos, enfermeiros e residentes; busca ("escala de plantão").
- **Riscos:** o líder é bem avaliado (4,9★). A lacuna é de detalhe, não de dor grave.

### 13. Meditação e sono com narração brasileira (A, B, C)
- **Evidências:**
  - Headspace BR: "conteúdo em português limitado" 12/500 e "narração em português ruim" 8.
  - Insight Timer BR: "inglês ou português de Portugal" 14/500.
  - Calm BR: "falta de conteúdo novo" 22.
  - Nos EUA, os três estão no top 20 de faturamento.
- **Riscos:** exige produção contínua de áudio. Voz sintética é mal vista; narração humana custa caro.

### 14. Bloqueio de telemarketing e golpe no iPhone (A, B, C)
- **Evidências:**
  - Whoscall BR (75 mil avaliações): "não bloqueia chamadas no iPhone" 45/500 e "bloqueio por prefixo ou DDD" 6.
  - Robokiller: #5 nos EUA; pedem bloqueio por código de área (9).
- **Riscos:**
  - O iOS só permite bloquear números listados (Call Directory), não padrões. Bloquear por prefixo exige listas enormes.
  - Precisa de um protótipo para saber se o limite do iOS mata a ideia.
  - Não verificado: a existência e a regra de prefixos obrigatórios de telemarketing no Brasil.

### 15. Cardápio semanal com preço real de mercado (B, C)
- **Evidências:**
  - Nos EUA, TapCook #4, Whipp #5 e Potto #17, todos com menos de 12 meses no ar.
  - Whipp: "preços estimados diferentes dos reais" 22/90.
  - Potto: "receitas genéricas geradas por IA" 30/122.
  - BR: Garfinho #14 (infantil).
- **Riscos:** preço real de supermercado brasileiro é dado difícil de obter. Sem isso, o diferencial cai.

### 16. Alfabetização infantil em português (C)
- **Evidências:**
  - Nos EUA, Reading.com #21 (85 mil avaliações) e Epic #33 (520 mil).
  - No BR, o equivalente é fraco: "Aprenda a ler e escrever" tem 1.088 avaliações, e Alfabeto ABC tem 5 mil.
  - PlayKids (#39 BR) está se desgastando: saudade do layout antigo 45/500 e conteúdo agora pago 30/500.
- **Riscos:** conteúdo pedagógico de qualidade é trabalhoso. Pais pagam, mas comparam com YouTube gratuito.

### 17. Cuidado de plantas em português, com lembretes (B, C)
- **Evidências:** PictureThis: #5 EUA e #24 BR. Brasileiros pedem lembretes de rega (8), jardim compartilhado (6) e português (4). Nos EUA, "conselhos que prejudicam plantas" 16/500.
- **Riscos:** a identificação por foto depende de um modelo próprio ou de uma API paga. O líder pode traduzir melhor a qualquer momento.

### 18. Divisão de despesas com parcelas e Pix (A, B)
- **Evidências:** Splitwise: faturamento **#5 BR** em Finanças. Brasileiros pedem compras parceladas (22/500) e chave Pix (4); nos EUA, o limite de lançamentos incomoda (25).
- **Ângulo de distribuição:** viral (cada grupo convida os outros), em viagens, repúblicas e casais.
- **Riscos:** pagamento por pessoa é baixo e pouca gente paga em cada grupo.

### 19. Orçamento e recibo para prestador de serviço (A, C)
- **Evidências:**
  - Agenda Boa: #12 BR.
  - Nos EUA, Invoice Fly #8, Invoice Simple #10, Joist #15 e Invoice2go #16. Joist: "remoção de funções" 22 e aumentos de preço 12.
  - Recibo de Pagamento: 8.609 avaliações no BR.
- **Ângulo de distribuição:** busca ("fazer orçamento", "recibo"), vídeos para pedreiro, eletricista e técnico.
- **Riscos:** função simples, muitos apps pequenos; o diferencial é marca e confiança.

### 20. Flashcards com repetição espaçada em português (A, B)
- **Evidências:**
  - AnkiMobile: faturamento #19 BR, nota 3,6. Brasileiros pedem tradução (14); nos EUA, "nova interface poluída" aparece em 60/350.
  - Quizlet BR: pedem repetição espaçada (9).
  - Qconcursos (#6 BR) mostra o tamanho do público de concurseiros.
- **Riscos:** o Anki é gratuito no Android e no computador; o público avançado é fiel a ele.

### 21. Carteira de investimentos com renda fixa e IR simples (A)
- **Evidências:**
  - TradeMap: #14. "Versão gratuita mais útil" 35/500 e "nova interface pior" 22.
  - Grana (IR da bolsa): #9.
  - Dividendos: pedem carteira de renda fixa (8) e cadastro manual (6).
- **Riscos:** cálculo de IR tem responsabilidade (erro custa caro ao usuário). Integração com corretoras é difícil.

### 22. Localizador de indenizações que cobra só no sucesso (B)
- **Evidências:**
  - Nos EUA, Settlemate #15, Collect #16 e PayMe #31, todos com menos de 2 anos.
  - Reclamações dominantes: pagar antes de ver se há direito (PayMe 45/500) e "nenhum pagamento recebido" (Settlemate 95/500).
  - Pedido explícito de cobrança por percentual recuperado.
- **Riscos:**
  - Cobrar no sucesso exige saber quando o usuário recebeu, o que o app não vê.
  - Mercado americano.
  - No Brasil, os apps parecidos (valores a receber do Banco Central) são vistos como golpe.

### 23. Comunicação e agenda para pais separados (C, B)
- **Evidências:** nos EUA, TalkingParents #23 e AppClose #21. Nenhum equivalente brasileiro apareceu nos dados.
- **Riscos:** a demanda no Brasil não foi medida (C2 com "?"). Nos EUA, parte do uso vem de ordem judicial, o que não foi verificado para o Brasil.

### 24. Mapa rural com limites de imóveis (C)
- **Evidências:**
  - Nos EUA, onX Hunt é **#1**, LandGlide #3 ("dados de proprietários desatualizados" 40/500) e onX Offroad #5.
  - BR: GPS Fields Area Measure é #9 em Utilidades, com 32 mil avaliações (medição de área).
- **Riscos:** depende de os dados de limites de imóveis rurais brasileiros serem públicos e utilizáveis (o CAR e o SIGEF são candidatos, mas isso não foi verificado). Sem dados, não existe produto.

### 25. Autocuidado com bichinho virtual em português (C)
- **Evidências:** Finch: #15 em Saúde e fitness nos EUA, 787 mil avaliações. Brasileiros pedem português (27/150).
- **Riscos:** o Finch pode lançar o português a qualquer momento e acabar com a lacuna.

### 26 a 43 (resumo)

| # | Candidato | Evidência principal | Risco principal |
|---|---|---|---|
| 26 | Registro de leituras | Cabeceira (31 mil avaliações): "telas em branco" 120/500; Skoob (60 mil): layout e funções removidas; Shelfy #22 EUA | Pouca disposição a pagar no BR (nenhum app de leitura brasileiro no ranking de faturamento) |
| 27 | Cifras e repertório | Cifra Club #6 BR: anúncios 60/500, organizar listas 14, dividir tela 12, offline removido 10 | Direitos das cifras e líder dominante |
| 28 | Alerta de preço honesto | Buscapé e Zoom: notificações que ignoram a configuração (85/500 cada), alerta que não funciona 18 a 25, cashback preso ao Banco Pan 60/500; HotStock #7 EUA | Coletar preços das lojas (termos de uso, bloqueio); usuário espera grátis |
| 29 | Rastreio de encomendas | Rastreamento Encomendas #3 BR com só 1.215 avaliações; Parcels Hub EUA: "informação vaga" 40/332 | Acesso aos dados das transportadoras e dos Correios |
| 30 | Astrologia em português | The Pattern: BR pede português 22/58, EUA rejeita IA 55/500; Horos: sinastria removida 20/500; Astrolink #24 BR | Nicho com muitos apps gratuitos |
| 31 | Crochê e tricô | YarnPal #38 EUA, #50 BR: padrões de IA 85/500, vídeos 30, busca 25 | Produção de conteúdo real |
| 32 | Clima sem poluição | Climatempo #28 BR: versão paga sem anúncios 25, widget 10; Storm Shield #18 e RadarScope #11 EUA | Fonte de dados de radar no Brasil (custo) |
| 33 | Scanner com pagamento único | Scanner App #3 BR, iScanner #5, CamScanner #7; cobrança e paywall | Saturado; o iOS tem scanner nativo |
| 34 | Fax por envio | FAX from iPhone #6 EUA, FaxFree #18; pedem pagamento por envio (12) | Custo por página da API de fax; mercado em declínio |
| 35 | Itens para revenda | AntiqSnap #9, ThriftAI #14, SellRaze #5 EUA; Peça Rara (brechó BR) | Google Lens grátis faz parte do trabalho |
| 36 | Impressão com compra única | Smart Printer #13 EUA: assinatura obrigatória para imprimir 120/500 | O iOS já imprime nativamente (AirPrint); esses apps vivem de confusão do usuário, o que é eticamente duvidoso |
| 37 | Pesca | Fishbrain #7 EUA: "Pro caro" 40, capturas pagas 35; BR quase sem oferta | Conteúdo local de pesca no Brasil |
| 38 | Ronco | SnoreLab #4 EUA, #13 BR: "detecta qualquer ruído como ronco" 20/500 | Qualidade da detecção de áudio |
| 39 | Corretor em português | Grammarly: BR pede português 22/172 | Teclados com IA e o próprio iOS competem |
| 40 | Simulado de habilitação | Simulado Detran #20 BR (paywall para ver o resultado); DMV #17 e Zutobi #20 EUA | Mudança confirmada (Res. Contran 1.020/2025), mas o curso teórico oficial é grátis e os líderes são fortes |
| 41 | Teleprompter honesto | Teleprompter VILO #18 BR: pagar para salvar o vídeo 38/310 | Nicho pequeno |
| 42 | Libras | Lingvano #28 EUA; Hand Talk com falhas; LibrasLab com 4.941 avaliações | Conteúdo especializado e disposição a pagar |
| 43 | Viagem em português | TripIt #17 EUA: BR pede português 14/315 | Uso esporádico (C1 baixo) |

### 44 a 58 (Frente D, 23/12/2026)

Mudanças, fontes, concorrentes e riscos de cada um em [`reports/frente-d-2026-12-23.md`](../reports/frente-d-2026-12-23.md).

| # | Ângulo de distribuição | Concorrentes principais | O que derruba |
|---|---|---|---|
| 44 | "Bloquear bets no celular", relatos em vídeo, familiares | Bet Block, Gamban, BetBlocker (grátis), Watchover, Exclusio, BloqBet | Bloquear em todo navegador é possível (DNS), mas não há trava garantida contra desligar, e rivais novos já prometem isso. Ver [validação](../reports/validacao-bloqueio-apostas-2026-12-23.md) |
| 45 | Modelo de folha de ponto de 42 h no Google | eSocial Doméstico (oficial), Doméstica App, Já Tô Aqui | Nicho pequeno, suporte pesado, onda de apps novos |
| 46 | Calculadora de hora extra com 42 h | Ponto Fácil, Punch in | Rivais bons e baratos |
| 47 | Grupos de instrutores, busca | Conduzir, AgendaInstrutor, Rumo (grátis) | Número de instrutores desconhecido |
| 48 | "Baliza prova detran" | YouTube, apps pequenos | Uso de poucas semanas |
| 49 | Grupos de donos de elétricos | My EV (grátis), apps de recarga | Ninguém parece procurar |
| 50 | "Recibo de aluguel" | Dez ou mais apps sem avaliações, planilhas | A reforma não atinge o pequeno locador |
| 51 | "Consultar free flow placa" | CNH do Brasil, Pedágio Digital, Sem Parar | Sem acesso aos dados; oficial é grátis |
| 52 | "Free MTD software" | Sage (grátis), QuickBooks, FreeAgent | Integração com o HMRC e rivais grátis |
| 53 | "Medicaid 80 hours" | Log80 e my80hours (grátis) | Público de baixa renda |
| 54 | "Desmame mounjaro", manter o peso | Monju, OzemPro, MyFitnessPal | Rivais acrescentam a função; limite médico |
| 55 | "Schengen calculator" | Schengen Calculator, Schengen Simple | Uso esporádico |
| 56 | "Corridas de rua 2027" por cidade | Ticket Sports, TFSports, Strava | Dados das provas; rivais grátis |
| 57 | "Teto MEI 2027" | App MEI (oficial), MaisMei | Já resolvido de graça |
| 58 | "Tip tracker app" | ServerLife, TipTracker | Rivais fortes; valor oficial vem do empregador |

## Descartados nesta rodada (e por quê)

- **Medidores de batimento e pressão pela câmera** (Heart Beat, Heartica, BP Mate, Pulsação). As próprias avaliações dizem que as leituras não são confiáveis, há risco à saúde, e o lugar é de pseudociência.
- **Relatórios de seguidores do Instagram.** Risco de plataforma: contas bloqueadas (40/500) e dados que não carregam (120/500).
- **Controle remoto e espelhamento de TV.** Vivem de paywall sobre função básica, com muitas falhas de conexão.
- **Sitly (babás).** Marketplace de dois lados, difícil de começar sozinho.
- **Comunicação escola e família** (ClassApp, ClipEscola, ClassDojo). Quem compra é a escola: venda ativa (E1).
- **Apps institucionais** (CNH do Brasil, VIDaaS, Serasa). Não são lacunas que um app independente preenche.
- **Limpeza de armazenamento, tradutores e transcrição.** Muito saturados. Cleanup é #1 nos EUA e no BR; tradutores e transcrição sofrem concorrência de IA nativa. A transcrição em português (Otter: BR pede português 12) fica registrada, mas não pontuada.
- **Álbum de figurinhas da Copa 2026.** Sazonal; o evento já passou.

## O que falta para ter confiança

1. **Demanda fora da loja (C2).** Feita para os cinco finalistas em 21/12/2026; falta para os demais. Volume de busca e Google Trends para os termos de cada candidato, no Brasil e nos EUA. Hoje a nota de demanda vem só de ranking e avaliações.
2. **Público estimado.** Nenhum foi medido.
3. **Frente D:** feita em 23/12/2026 (24 mudanças, 15 candidatos). Falta medir volume de busca do 44 e do 45.
4. **Riscos técnicos com protótipo de 1 a 2 dias:**
   - rastreamento em segundo plano (1);
   - WhatsApp Business (2);
   - Call Directory do iOS (14);
   - dados de imóveis rurais (24);
   - Screen Time API (9);
   - testar os rivais do bloqueio de apostas em um iPhone (44; roteiro em `reports/validacao-bloqueio-apostas-2026-12-23.md`).
5. **Revisão adversária:** feita para os 25 primeiros em 21/12/2026 (seções acima). Os candidatos 26 a 43 não foram revisados.

## Fontes

- `reports/consolidacao-2026-12-21.md`: resumo por app e país, gerado por `npm run consolidate`.
- `reports/agrupamento-2026-12-21.md`: agrupamento completo, com resumos e exemplos.
- Banco `data/app-researcher.db`, tabelas `review_groups`, `rankings`, `app_details` e `selected_apps`. Os exemplos citados em cada tema apontam para avaliações reais (`review_id`).
