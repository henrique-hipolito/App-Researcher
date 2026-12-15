# Status do projeto

Atualizado em 15/12/2026. A spec está em [`spec.md`](spec.md).

## Onde estamos

| Etapa | Situação |
|---|---|
| Ferramenta de coleta: rankings | Pronta. Coleta #1 feita em 09/12/2026: 5 categorias × 3 listas × 2 países, sem falhas. |
| Ferramenta de coleta: detalhes e compras no app | Pronta. Detalhes de 2.262 apps (2.166 disponíveis nos EUA, 2.041 no Brasil). Compras no app verificadas para 369 apps. |
| Frente 2: relatórios | Feitos: `reports/rankings-2026-12-09.md` e `reports/gaps-2026-12-09.md`. Falta a tabela de candidatos com as notas C1 a C4. |
| Frente 3: coleta de avaliações | Feita em 13/12/2026, a partir do computador do Henrique: 14.375 avaliações, 30 apps, 48 combinações de app e país. Daqui do servidor o feed fica bloqueado (lista vazia), então a coleta deve ser rodada localmente. |
| Frente 3: análise | Primeira leitura feita: `reports/analise-reclamacoes-2026-12-15.md` e `reports/reviews-2026-12-15.md`. O agrupamento completo com modelo de linguagem ainda não começou. |
| Dashboard local | Não iniciado. |
| Frente 1 (pesquisa de mudanças recentes) | Adiada para um segundo momento. |

## Comandos

Ver o [README](../README.md).

## Achados até agora (hipóteses, salvo indicação)

Os números de avaliações, posições e datas de lançamento são fatos da coleta de 09/12/2026. As interpretações são hipóteses.

- **Motoristas e entregadores de app.** MileIQ, Everlance, Gridwise e Solo estão no top 30 de maior faturamento em Finanças nos EUA e indisponíveis no Brasil. A busca brasileira só encontrou apps pequenos: Corridex (674 avaliações), Corrida Lucrativa (152), CPMA (95, nota 3,0), GiraLucro (89).
- **Companheiro para quem usa GLP-1 (Ozempic, Mounjaro).** É um nicho novo e já disputado: Monju (lançado em maio de 2026, 28.785 avaliações, #6 em faturamento em Saúde e fitness), OzemPro (outubro de 2025, 18.940), MeuGLP (2.615), Shotsy (2.731), entre outros.
- **Treino estruturado por assinatura.** LADDER é o #1 em faturamento em Saúde e fitness nos EUA, sem português. No Brasil lideram Befit (#3 em faturamento, 17.783 avaliações), Hevy e Gym WP.
- **Temas com concorrência brasileira forte:** orçamento pessoal (Mobills, 171 mil avaliações; Organizze; Pierre), prova de habilitação (Simulado Detran Simulados CNH, 36 mil; Simulado Provas CNH, 32 mil) e contador de calorias (MyFitnessPal, 100 mil no Brasil; Yazio, 72 mil).
- **Sinais a investigar:**
  - Aprender Libras: Lingvano, de língua de sinais, tem 123 mil avaliações nos EUA e não tem português. No Brasil, Hand Talk tem 2,8 mil e LibrasLab 4,9 mil.
  - Astrologia: Co-Star e CHANI não têm português. No Brasil o líder tem 23 mil avaliações.

## Achados da Frente 3 (15/12/2026)

- **Padrão em todos os temas:** no Brasil, cerca de 20% das avaliações de 1 a 3 estrelas falam de cobrança confusa, cancelamento ou reembolso (cerca de 10% nos EUA em calorias e treino).
- **Motoristas:** no Brasil, o produto que vende é o avaliador de corrida (R$/km em tempo real), e os existentes erram e travam.
- **Orçamento:** os líderes brasileiros (Mobills, Organizze) estão se desgastando: preço subiu, plano grátis acabou, há anúncios no plano pago e sobram queixas de suporte e de Open Finance.

- **Orçamento (leitura completa das 883 reclamações):** as principais queixas são bugs (30%), Open Finance que falha (28%), paywall e preço (21%) e cobrança indevida (15%). Hipótese: um app de lançamento manual, rápido e barato para quem está saindo do Mobills e do Organizze por preço ou anúncios. Ver `reports/orcamento-reclamacoes-2026-12-15.md`.

Detalhes em `reports/analise-reclamacoes-2026-12-15.md`.

## Cuidados conhecidos

- O campo de idiomas da loja não é confiável para apps brasileiros: muitos declaram só "EN".
- "Ausente do ranking" significa fora do top 100 das 5 categorias coletadas. O app pode estar em outra categoria.
- A App Store tem viés para o público de renda mais alta. Isso pesa nos temas de público majoritariamente Android, como motoristas de app.

## Próximos passos

1. Aprofundamento feito (`reports/aprofundamento-motoristas-orcamento-2026-12-15.md`). Próximo: protótipo técnico do avaliador de corridas no iPhone e leitura completa das reclamações de orçamento.
2. Verificar a mudança no processo da CNH (Frente 1).
3. Escolher o modelo de linguagem e agrupar as reclamações dos finalistas.
4. Montar a tabela de candidatos com as notas C1 a C4 e o detalhamento dos 3 melhores.
5. Dashboard local.
