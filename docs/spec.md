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
4. **Entregar, não só planejar.** Comece executando a Frente 1. Pergunte apenas o que impede o trabalho de avançar.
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

Coletar avaliações de 1 a 3 estrelas de apps populares no Brasil, em categorias de consumo: finanças pessoais, saúde, fitness, educação, produtividade e estilo de vida. Agrupar as reclamações por tema. O que interessa é a necessidade não atendida que se repete em vários apps, não o bug pontual.

## Ferramenta de coleta (Frentes 2 e 3)

**Fonte:** só a App Store. A Google Play fica de fora porque não tem API oficial para avaliações de apps de terceiros, e as bibliotecas de raspagem são instáveis. Limitação aceita: no Brasil, a App Store tem viés para o público de renda mais alta.

**Stack:** Node.js, rodando localmente por comando.

- **Rankings:** feed RSS público da Apple (grátis, pagos e maior faturamento), por país e por categoria.
- **Detalhes do app:** iTunes Search/Lookup API (preço, nota, número de avaliações, compras dentro do app).
- **Avaliações:** feed RSS de avaliações por app e por país.

Antes de escrever o código, confirme o formato e os limites atuais de cada endpoint.

**Armazenamento:** arquivos JSON ou um SQLite simples, com a data de cada coleta.

**Análise:** agrupamento das reclamações com um modelo de linguagem.

Não construir agendamento, CI ou infraestrutura antes de existir o primeiro relatório útil.

## Ordem de execução

1. Frente 1, por pesquisa na web, sem código.
2. Ferramenta de coleta e Frente 2.
3. Frente 3.

## Entregável de cada frente

**Tabela em Markdown, no chat**, com as colunas:

candidato · rotina ou problema · público estimado · E1 · E2 · C1 · C2 · C3 · C4 · total · concorrentes no Brasil · concorrentes fora · evidências (links) · status (confirmado ou hipótese)

**Detalhamento dos 3 melhores:**
- Quem usa e em que momento.
- Por que a pessoa voltaria toda semana.
- O que seria cobrado e por quanto (ordem de grandeza).
- Termos que o público brasileiro usa para buscar o problema.
- Como divulgar de forma orgânica.
- Principais riscos.

## Fora do escopo

- B2B com venda consultiva, ERPs e ferramentas para nichos profissionais pequenos.
- Jogos.
- Ideias cuja única receita seja anúncio.
