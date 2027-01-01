# Federal court opinions that mention ChatGPT, by year

Table `federal-opinions-chatgpt-by-year` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One year, with the federal court opinions that hold the word ChatGPT and all opinions in the same collection.

Note: A mention of the word, not a finding. The last year is not counted to its end: see last_day.

- Rows: 5
- CSV: [federal-opinions-chatgpt-by-year.csv](federal-opinions-chatgpt-by-year.csv)
- Key: `year`
- Shown on the site at: `#/analysis/court-opinions-on-invented-citations`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| year | string | Year of the opinions. |
| chatgpt_opinions | integer | Opinions of federal courts whose text holds the word ChatGPT. |
| all_opinions | integer | All opinions and orders of the same courts in the same collection. |
| per_10000 | number | Opinions with the word for each 10,000 opinions. |
| chatgpt_appeals | integer | Of those with the word, from appeals courts. |
| chatgpt_district | integer | From district courts. |
| chatgpt_bankruptcy | integer | From bankruptcy courts and their appeal panels. |
| chatgpt_other | integer | From the Supreme Court and the courts for federal claims, trade and taxes. |
| appeals_opinions | integer | All opinions and orders of the 13 appeals courts in the collection. |
| cases_ai_named | integer | Cases in which an appeals court found a false citation and named AI. |
| cases_ai_not_named | integer | Cases in which it found one and did not name AI. |
| last_day | date | Day of the newest opinion of the year in the collection. |

## Rows

All 5 rows.

| year | chatgpt_opinions | all_opinions | per_10000 | chatgpt_appeals | chatgpt_district | chatgpt_bankruptcy | chatgpt_other | appeals_opinions | cases_ai_named | cases_ai_not_named | last_day |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 2022 | 0 | 135454 | 0.0 | 0 | 0 | 0 | 0 | 18004 | 0 | 0 | 2022-12-31 |
| 2023 | 7 | 130915 | 0.5 | 0 | 6 | 1 | 0 | 17318 | 0 | 1 | 2023-12-31 |
| 2024 | 39 | 131022 | 3.0 | 7 | 32 | 0 | 0 | 17118 | 1 | 3 | 2024-12-31 |
| 2025 | 84 | 141602 | 5.9 | 5 | 72 | 5 | 2 | 17571 | 4 | 1 | 2025-12-31 |
| 2026 | 146 | 160721 | 9.1 | 8 | 130 | 5 | 3 | 16122 | 27 | 11 | 2026-12-23 |
