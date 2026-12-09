# App-Researcher

Varredura da App Store (EUA x Brasil) para encontrar ideias de app. A spec completa está em [`docs/spec.md`](docs/spec.md).

Requer Node.js 22.13 ou superior. Usa o SQLite embutido do Node (`node:sqlite`), sem dependências externas.

```bash
npm run rankings                    # coleta os rankings em data/app-researcher.db
npm run report:rankings -- --top 30 # gera reports/rankings-AAAA-MM-DD.md
npm run details                     # detalhes (lookup) de todos os apps coletados, nos EUA e no Brasil
npm run iap -- --top 20             # compras dentro do app, pela página pública (lento: 1 página por app)
npm run report:gaps -- --top 30     # gera reports/gaps-AAAA-MM-DD.md
```

O escopo (países, categorias, listas, intervalo entre requisições) fica em `src/config.js`.
