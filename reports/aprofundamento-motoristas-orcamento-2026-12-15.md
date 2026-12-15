# Aprofundamento: motoristas de app e orçamento pessoal

15/12/2026. Fontes: avaliações coletadas (ver `reports/analise-reclamacoes-2026-12-15.md`), busca na App Store brasileira em 15/12/2026 e pesquisa na web (links no fim).

## Pontuação

| Candidato | Rotina | Público estimado | E1 | E2 | C1 | C2 | C3 | C4 | Total | Concorrentes no Brasil | Concorrentes fora | Status |
|---|---|---|---|---|---:|---:|---:|---:|---:|---|---|---|
| Avaliador de corridas (R$/km e R$/hora na hora da oferta) | Cada oferta, em cada turno, todo dia | 824 mil motoristas de app como ocupação principal (IBGE, 3º tri/2024), dentro de 1,7 milhão de trabalhadores por app | sim | com risco (ver abaixo) | 5 | 5 | 4 | 2 | 16 | GigU (cerca de 200 mil usuários; iOS lançado em 10/2026, 860 avaliações), Corridex, Rota Pro, Corrida Lucrativa, GiraLucro | Mystro, Gridwise | Demanda e pagamento confirmados; lacuna é hipótese |
| Controle de ganhos e custos do motorista | Registro diário e fechamento semanal | Igual ao acima | sim | sim | 4 | 3 | 3 | 2 | 12 | Drivvo (8,6 mil avaliações), CPMA, calculadora de lucro da GigU (02/2026) | Gridwise, Solo, MileIQ, Everlance | Hipótese |
| Orçamento pessoal simples, com preço honesto e suporte que responde | Lançar gastos e acompanhar vencimentos | Usuários de Mobills (171 mil avaliações), Organizze (46 mil), Minhas Finanças (11 mil), Pierre (12 mil) | sim | sim (MVP manual; Open Finance fica para depois) | 3 | 5 | 4 | 3 | 15 | Mobills, Organizze, Pierre (CloudWalk), Minhas Finanças e dezenas de assistentes de WhatsApp com IA lançados em 2026 | YNAB, Monarch, Copilot, Rocket Money | Insatisfação confirmada; espaço é hipótese |

## 1. Avaliador de corridas

**O que é:** o motorista recebe uma oferta da Uber ou da 99. O app lê a tela e mostra na hora quanto a corrida paga por km e por hora (e, nos melhores, o lucro líquido), em verde ou vermelho, para ele decidir em segundos.

**Fatos:**
- **A GigU (antiga StopClub) domina.**
  - Fundada em 2023. Declara cerca de 200 mil usuários, breakeven e receita mensal de R$ 950 mil em junho. Também declara faturamento de R$ 12,3 milhões em 2025. Os números são informados pela própria empresa.
  - O app de iOS só saiu em 07/10/2026 (860 avaliações, nota 4,7). Antes, o app da StopClub no iOS tinha nota 2,0.
- **Vários apps novos surgiram em 2026:** Corridex, Corrida Lucrativa (06/2026), GiraLucro (06/2026) e Rota Pro (10/2026). Cobram cerca de R$ 10 a R$ 20 por mês.
- **As 78 avaliações brasileiras de 1 a 3 estrelas desses apps reclamam de:** leitura errada (distância incompleta), lentidão, aviso que não aparece no iPhone, aquecimento, falta do InDrive e assinatura que não libera.

**Leitura:**
- A demanda e a disposição a pagar estão provadas pela GigU.
- A lacuna está em fazer o mesmo **com confiabilidade no iPhone** e em cobrir InDrive e 99.
- Mas o líder tem escala e acabou de chegar ao iOS. Entrar exigiria ser claramente melhor em precisão.

**Riscos:**
- **Técnico (E2):** no iPhone, ler a tela de outro app só é possível com gravação de tela (ReplayKit) e reconhecimento de texto, e o iOS limita isso em segundo plano. Parte dos bugs relatados pode ser estrutural. No Android é bem mais viável (serviço de acessibilidade), mas a nossa base de dados é só da App Store.
- **Plataformas:** não encontrei proibição formal da Uber a esses apps. Há, porém, decisão judicial (02/2026) mantendo a exclusão de um motorista por "seleção excessiva" de corridas, o que é um risco indireto para quem usa esse tipo de ferramenta.
- **Regulação:** o PLP 152/2025 (trabalho por aplicativo) segue em tramitação. A última versão encontrada é o substitutivo de 04/2026. Não encontrei regra que obrigue a mostrar o R$/km. Se surgir uma, o valor do avaliador cai.

## 2. Controle de ganhos e custos do motorista

É o modelo americano (Gridwise, Solo, MileIQ). No Brasil, a dedução de quilometragem não existe, então o valor está em "quanto eu lucrei de verdade" e em "quanto meu carro me custa".
- O Drivvo (8,6 mil avaliações) já cobre os custos do veículo.
- A GigU integrou uma calculadora de lucro líquido em 02/2026.
- Sinais de demanda mais fracos que os do avaliador.

## 3. Orçamento pessoal

**Fatos:**
- **As reclamações dos líderes, em 883 avaliações brasileiras de 1 a 3 estrelas:**
  - Organizze encerrou a versão grátis. Preços citados: R$ 35/mês no plano manual e R$ 45 no conectado.
  - Mobills tem anúncios até no plano pago, conta bloqueada e suporte sumido. As reclamações no Reclame Aqui de 07 e 08/2026 estavam sem resposta.
  - A sincronização por Open Finance falha nos dois.
  - Pierre é considerado caro e tem falhas de sincronização.
- **Pedidos recorrentes (avaliações de 2 a 4 estrelas):**
  - planejar receitas e despesas futuras;
  - contas avulsas (água, luz, internet);
  - widgets e lançamento rápido;
  - cartões divididos com outra pessoa e reembolso parcial;
  - vale-alimentação e vale-refeição;
  - fatura que fecha dias antes do vencimento;
  - reclamações de preço ("pagar para economizar?").
- **Concorrência nova:** dezenas de "assistentes financeiros no WhatsApp com IA" lançados em 2026 (Hotmart, App Store), quase todos com poucas avaliações.

**Leitura:**
- O mercado é grande e os líderes estão desgastados, mas o espaço está sendo disputado por muitos apps novos e por um app de uma empresa grande (Pierre, da CloudWalk).
- O ângulo que os dados sugerem é ser **simples, barato, com preço claro e um suporte que responde**, em vez de mais uma IA. Também conta resolver bem as rotinas brasileiras: fatura do cartão, parcelado, vencimentos e Pix.

**Riscos:**
- A recorrência depende de disciplina (C1 = 3).
- O público é sensível a preço.
- Open Finance é caro e instável. Usar agregadores tem custo por conexão, o que não foi verificado.

## Próximos passos sugeridos
- **Avaliador de corridas:** testar a viabilidade técnica no iPhone (ReplayKit + Vision) com um protótipo de 1 a 2 dias, antes de qualquer decisão. Coletar avaliações da GigU iOS e da Rota Pro.
- **Orçamento:** ler as 883 reclamações completas com modelo de linguagem, separando "o que faz trocar de app" de "bug pontual".

## Fontes
- IBGE: número de trabalhadores por aplicativos cresceu 25,4% entre 2022 e 2024: https://agenciadenoticias.ibge.gov.br/agencia-sala-de-imprensa/2012-agencia-de-noticias/noticias/44806-numero-de-trabalhadores-por-aplicativos-cresceu-25-4-entre-2022-e-2024.html
- Agência Brasil, mesmo dado: https://agenciabrasil.ebc.com.br/economia/noticia/2025-10/numero-de-trabalhadores-por-aplicativo-cresce-25-e-chega-17-milhao/
- Startupi, GigU atinge breakeven: https://startupi.com.br/gigu-atinge-breakeven-receita-mensal-de-2-milhoes/
- Portal Tela, plataforma para motoristas de app fatura R$ 12,3 milhões em 2025: https://www.portaltela.com/noticias/economia/2026/04/19/plataforma-para-motoristas-de-app-fatura-r-123-milhoes-em-2025/
- PR Newswire, GigU integra calculadora de lucro líquido: https://www.prweb.com/releases/gigu-integrates-net-profit-calculator-into-its-app-giving-gig-drivers-real-time-visibility-into-what-they-actually-earn-302694309.html
- Tribuna de Minas, ferramentas que alertam o motorista sobre corridas: https://tribunademinas.com.br/colunas/maistendencias/ferramentas-alertam-motoristas-sobre-corrida-que-vale-a-pena-aceitar/
- AutoPapo, exclusão de motorista que recusou 4.421 corridas: https://autopapo.com.br/curta/justica-confirma-exclusao-de-motorista-da-uber-que-recusou-4-421-corridas-no-aplicativo/
- MobileTime, tramitação do PLP 152/2025: https://www.mobiletime.com.br/noticias/08/04/2026/votacao-plp-152-semanas/
- Seu Crédito Digital, Organizze encerra versão gratuita: https://seucreditodigital.com.br/organizze-versao-gratuita/
- Serasa Premium, parceria com o Organizze (preços): https://www.serasa.com.br/premium/blog/organize-suas-financas-com-parceria-organizze/
- Reclame Aqui, Mobills e Open Finance: https://www.reclameaqui.com.br/mobills-educacao-financeira/problemas-de-sincronizacao-e-funcionalidades-apos-ativacao-do-open-finance-na-conta-premium-mobills_ZUZD-DDnkifO6ofj/
- Reclame Aqui, Mobills, divergência de saldo: https://www.reclameaqui.com.br/mobills-educacao-financeira/divergencia-de-saldo-no-aplicativo-mobills-e-falhas-no-suporte_8ec0Z9Jb38txg9Me/
- Seu Crédito Digital, WhatsApp para gerenciar finanças: https://seucreditodigital.com.br/whatsapp-para-gerenciar-financas/
