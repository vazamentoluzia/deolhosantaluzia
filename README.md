# Site de gastos de campanha — Santa Luzia Do Norte

Projeto React + Vite com painel analítico dos gastos extraídos do PDF enviado na conversa.

## Como rodar

```bash
npm install
npm run dev
```

## Estrutura

- `src/App.tsx`: página principal
- `src/data/gastos.ts`: base de dados agregada por contraparte
- `src/components/StatsCards.tsx`: cartões de resumo
- `src/components/ChartsPanel.tsx`: treemap e ranking
- `src/components/FiltersBar.tsx`: busca e filtros
- `src/components/TransactionsTable.tsx`: tabela detalhada
- `src/utils/format.ts`: utilitários

## Observação

Os nomes foram montados a partir da extração de tabela do PDF e podem conter pequenas irregularidades de espaçamento.
