# CLAUDE.md

Projeto do Henrique: encontrar ideias de app a partir de dados da App Store (EUA × Brasil). Ele trabalha sozinho e quer um produto que se venda sem venda ativa, com receita por assinatura ou pagamento único.

## Leia antes de qualquer coisa
1. [`docs/spec.md`](docs/spec.md): o que ele quer, as quatro frentes (A, B, C e D), critérios, regras, plano da versão ampla, organização em agentes e endpoints. **É a referência.**
2. [`docs/status.md`](docs/status.md): onde o projeto está, achados, relatórios existentes e próximos passos.
3. Só depois, se precisar, os relatórios em `reports/`. Eles são anteriores a 16/12/2026 e usam a numeração antiga: Frente 1 = D, Frente 2 = C, Frente 3 = A e B.

## Como trabalhar com o Henrique
- **Sempre em português do Brasil:** conversa, relatórios, docs e commits.
- **Amplitude antes de profundidade.** Ele achou a primeira rodada rasa. Não afunilar cedo, trazer várias alternativas e mostrar de qual frente cada uma veio.
- **Opinião franca.** Quando ele perguntar se algo faz sentido, dizer o que se acha de verdade, inclusive "não apostaria", e o que faltaria para ter confiança.
- **Fato separado de hipótese, com fonte.** Nada de inventar números, apps ou leis. Dizer quando falta dado.
- **Entregar, não só planejar.** Avançar e perguntar só o que bloqueia ou o que é decisão dele (por exemplo, o modelo de linguagem e a chave de API).
- **Ao fim de cada etapa:** atualizar `docs/status.md` e, se alguma decisão mudou, `docs/spec.md`. Fazer commit e push. Essas são as memórias do projeto entre sessões.

## Comandos
Node.js 22.13+ (ele usa Node 24 no Windows, PowerShell), ESM, sem dependências, SQLite embutido (`node:sqlite`). Os comandos estão no [README](README.md). Os principais:

```bash
npm run rankings          # rankings → data/app-researcher.db
npm run details           # lookup de todos os apps coletados
npm run select            # seleção automática de apps (regras em src/selection-rules.js)
npm run competitors       # concorrentes brasileiros por busca (src/needs.js; REQUEST_DELAY_MS=3500)
npm run reviews           # avaliações dos apps selecionados (retomável; -- --max 50 para lotes)
npm run group             # agrupamento com Haiku 5.5 pela Batch API (-- --dry-run, -- --test; teto $env:MAX_USD)
npm run consolidate       # cruza os agrupamentos entre apps (sem modelo de linguagem)
npm run review-search     # busca concorrentes dos candidatos na loja (revisão adversária)
npm run demand            # Google Play e sugestões de busca dos finalistas (sem chave)
npm run export            # data → exports/coleta.json.gz (vai para o Git)
npm run import            # exports/coleta.json.gz → data (mescla)
```

## Armadilhas conhecidas
- **O feed de avaliações da Apple é bloqueado em servidores de nuvem:** devolve status 200 com a lista vazia. Ele funciona no PC do Henrique. Se esta sessão for na nuvem, peça para ele rodar `npm run reviews` e `npm run export` e dar push. Depois, `git pull` e `npm run import`.
- **PowerShell:** variáveis se definem com `$env:REQUEST_DELAY_MS=5000` antes do comando. A sintaxe `VAR=x comando` não funciona. Para avaliações, use 5000.
- **`data/` fica fora do Git.** Só `exports/coleta.json.gz` viaja.
- **Caminhos no Windows:** use `fileURLToPath`, nunca `new URL(...).pathname`, que gerava `C:\C:\...`.
- **O repositório no GitHub usa SHA-256** como formato de objeto. Um clone antigo em SHA-1 não consegue fazer push. Se isso acontecer, clone de novo.
- **O campo de idiomas da loja não é confiável** para apps brasileiros (muitos declaram só "EN").
- **Porcentagem de reclamação mede do que se reclama,** não quanto da base está insatisfeita.

## Git
- Branch de trabalho: `claude/laughing-carson-jr0d1y`. Não fazer push em outro branch, nem abrir PR, sem ele pedir.
- Commits pequenos, com mensagem em português.
