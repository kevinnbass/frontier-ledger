# AI contracts by fiscal year

Table `ai-contracts-by-year` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One fiscal year of these contracts.

Note: A contract can have actions in several years, so contracts cannot be added up over years.

- Rows: 4
- CSV: [ai-contracts-by-year.csv](ai-contracts-by-year.csv)
- Key: `fiscal_year`
- Shown on the site at: `#/analysis/who-sells-ai-to-the-government`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| fiscal_year | integer | Fiscal year, October through September. |
| starts | date | First day of the fiscal year. |
| ends | date | Last day of the fiscal year. |
| awards_with_action | integer | Contracts with at least one action in the year. |
| awards_signed | integer | Contracts whose first action is in the year. |
| obligated_usd | usd | Net obligations of the year. |
| defense_usd | usd | Net obligations on Defense awards, including awards made earlier. |
| defense_money_usd | usd | Net obligations funded by Defense, whichever agency made the award. |
| read_on | date | Day the records were read. |

## Rows

All 4 rows.

| fiscal_year | starts | ends | awards_with_action | awards_signed | obligated_usd | defense_usd | defense_money_usd | read_on |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 2023 | 2022-10-01 | 2023-09-30 | 288 | 173 | 198817268.73 | 107678691.59 | 128465646.34 | 2026-12-24 |
| 2024 | 2023-10-01 | 2024-09-30 | 348 | 213 | 322046073.89 | 193772380.87 | 221771914.58 | 2026-12-24 |
| 2025 | 2024-10-01 | 2025-09-30 | 368 | 198 | 368173566.35 | 297211331.15 | 303308280.16 | 2026-12-24 |
| 2026 | 2025-10-01 | 2026-09-30 | 421 | 225 | 688673615.36 | 422386349.59 | 496250481.95 | 2026-12-24 |
