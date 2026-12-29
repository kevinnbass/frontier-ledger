# SEC staff letters that name AI by year

Table `sec-letters-by-year` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One year, with all SEC staff letters and those that name AI.

Note: Letters come out late, so the last year will grow.

- Rows: 7
- CSV: [sec-letters-by-year.csv](sec-letters-by-year.csv)
- Key: `year`
- Shown on the site at: `#/analysis/sec-letters-to-ai-companies`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| year | year | Year of the letter. |
| all_letters | integer | All staff letters in the public file. |
| ai_letters | integer | Those whose own text names AI. |
| share_percent | number | The second as a share of the first, in percent. |
| ai_companies | integer | Companies that got them. |
| left_out | integer | Letters the search found that are not counted. |
| last_day | date | Day of the newest staff letter in the file. |

## Rows

All 7 rows.

| year | all_letters | ai_letters | share_percent | ai_companies | left_out | last_day |
| --- | --- | --- | --- | --- | --- | --- |
| 2020 | 6160 | 12 | 0.2 | 8 | 13 | 2020-12-31 |
| 2021 | 8062 | 23 | 0.3 | 20 | 12 | 2021-12-31 |
| 2022 | 7730 | 29 | 0.4 | 24 | 18 | 2022-12-30 |
| 2023 | 7823 | 42 | 0.5 | 31 | 28 | 2023-12-29 |
| 2024 | 7921 | 106 | 1.3 | 83 | 64 | 2024-12-31 |
| 2025 | 5075 | 85 | 1.7 | 68 | 47 | 2025-12-31 |
| 2026 | 1468 | 12 | 0.8 | 7 | 21 | 2026-12-15 |
