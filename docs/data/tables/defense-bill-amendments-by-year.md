# House defense bill amendments by year

Table `defense-bill-amendments-by-year` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One yearly House defense bill, with the amendments filed and let onto the floor.

Note: ai_ columns count the amendments about AI, named_ columns all that name it.

- Rows: 8
- CSV: [defense-bill-amendments-by-year.csv](defense-bill-amendments-by-year.csv)
- Key: `fiscal_year`
- Shown on the site at: `#/analysis/ai-amendments-to-the-defense-bill`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| fiscal_year | integer | Fiscal year the bill covers. |
| bill | string | Number of the House bill. |
| house_majority | string | Party with the House majority when the bill was debated. |
| ai_filed | integer | Minimum filed about AI, found in Rules Committee summaries. |
| ai_allowed | integer | Minimum allowed among AI amendments found in the summaries. |
| ai_withdrawn | integer | Those the sponsors withdrew. |
| ai_allowed_pct | integer | Percent allowed among AI amendments found by summary. |
| all_filed | integer | Amendments on all subjects filed. |
| all_allowed | integer | Those let onto the floor. |
| all_allowed_pct | integer | Percent of all amendments let onto the floor. |
| named_filed | integer | Amendments whose summary names AI, in passing or not. |
| named_allowed | integer | Those let onto the floor. |
| read_on | date | Day the page was read. |
| url | url | The committee’s page. |

## Rows

All 8 rows.

| fiscal_year | bill | house_majority | ai_filed | ai_allowed | ai_withdrawn | ai_allowed_pct | all_filed | all_allowed | all_allowed_pct | named_filed | named_allowed | read_on | url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 2027 | H.R. 8800 | Republicans | 43 | 9 | 0 | 21 | 1400 | 320 | 23 | 47 | 11 | 2026-12-25 | https://rules.house.gov/bill/119/hr-8800 |
| 2026 | H.R. 3838 | Republicans | 19 | 6 | 0 | 32 | 1170 | 298 | 25 | 22 | 9 | 2026-12-25 | https://rules.house.gov/bill/119/hr-3838 |
| 2025 | H.R. 8070 | Republicans | 18 | 7 | 2 | 39 | 1387 | 350 | 25 | 23 | 10 | 2026-12-25 | https://rules.house.gov/bill/118/hr-8070 |
| 2024 | H.R. 2670 | Republicans | 8 | 3 | 1 | 38 | 1558 | 370 | 24 | 9 | 4 | 2026-12-25 | https://rules.house.gov/bill/118/hr-2670 |
| 2023 | H.R. 7900 | Democrats | 3 | 2 | 1 | 67 | 1230 | 650 | 53 | 4 | 3 | 2026-12-25 | https://rules.house.gov/bill/117/hr-7900 |
| 2022 | H.R. 4350 | Democrats | 4 | 3 | 1 | 75 | 860 | 476 | 55 | 7 | 5 | 2026-12-25 | https://rules.house.gov/bill/117/hr-4350 |
| 2021 | H.R. 6395 | Democrats | 9 | 9 | 0 | 100 | 752 | 407 | 54 | 9 | 9 | 2026-12-25 | https://rules.house.gov/bill/116/hr-6395 |
| 2020 | H.R. 2500 | Democrats | 2 | 2 | 0 | 100 | 683 | 439 | 64 | 2 | 2 | 2026-12-25 | https://rules.house.gov/bill/116/hr-2500 |
