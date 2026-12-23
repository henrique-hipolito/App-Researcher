# App-Researcher

Varredura da App Store (EUA x Brasil) para encontrar ideias de app. A spec completa está em [`docs/spec.md`](docs/spec.md), o andamento em [`docs/status.md`](docs/status.md) e o contexto para o Claude Code em [`CLAUDE.md`](CLAUDE.md).

Requer Node.js 22.13 ou superior. Usa o SQLite embutido do Node (`node:sqlite`), sem dependências externas.

```bash
npm run rankings                    # coleta os rankings em data/app-researcher.db
npm run report:rankings -- --top 30 # gera reports/rankings-AAAA-MM-DD.md
npm run details                     # detalhes (lookup) de todos os apps coletados, nos EUA e no Brasil
npm run iap -- --top 20             # compras dentro do app, pela página pública (lento: 1 página por app)
npm run report:gaps -- --top 30     # gera reports/gaps-AAAA-MM-DD.md
npm run select                      # escolhe, por sinais, os apps que terão avaliações coletadas (regras em src/selection-rules.js)
npm run competitors                 # busca concorrentes brasileiros das necessidades de src/needs.js
npm run reviews -- --max 50         # avaliações dos apps selecionados, em lotes (retomável; só funciona fora da nuvem)
npm run group -- --dry-run          # agrupamento com Claude Haiku 5.5: só estimativa, sem chamar a API
npm run group -- --test             # agrupa 10 apps e países (precisa de $env:ANTHROPIC_API_KEY; teto em $env:MAX_USD, padrão 1)
npm run group                       # agrupa o resto pela Batch API, parando se o teto de gasto for atingido
npm run consolidate                 # cruza os agrupamentos entre apps → reports/consolidacao-AAAA-MM-DD.md
npm run review-search               # revisão adversária: busca concorrentes dos candidatos na loja (termos em src/review-search.js; -- --set 2 para os candidatos 11 a 25; -- --set d para a Frente D)
npm run demand                      # Google Play e sugestões de busca dos finalistas → reports/demanda-AAAA-MM-DD.md (-- --set d para a Frente D)
npm run report:reviews              # gera reports/reviews-AAAA-MM-DD.md
```

O escopo (países, categorias, listas, intervalo entre requisições) fica em `src/config.js`.

## Coletar num computador e analisar em outro

Os dados ficam em `data/app-researcher.db`, que não vai para o Git. Para levar a coleta para outro lugar:

```bash
npm run export   # gera exports/coleta.json.gz (vai para o Git)
git add exports && git commit -m "Atualiza coleta" && git push
```

Do outro lado: `git pull` e depois `npm run import`.

No Windows (PowerShell), o intervalo entre requisições se define com `$env:REQUEST_DELAY_MS=5000` antes do comando.
