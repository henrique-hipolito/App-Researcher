# App-Researcher

Varredura da App Store (EUA x Brasil) para encontrar ideias de app. A spec completa está em [`docs/spec.md`](docs/spec.md).

Requer Node.js 22.13 ou superior. Usa o SQLite embutido do Node (`node:sqlite`), sem dependências externas.

```bash
npm run rankings                    # coleta os rankings em data/app-researcher.db
npm run report:rankings -- --top 30 # gera reports/rankings-AAAA-MM-DD.md
```

O escopo (países, categorias, listas, intervalo entre requisições) fica em `src/config.js`.
