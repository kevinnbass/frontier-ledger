# California layoff notices by year

Table `california-layoff-by-year` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One year of the state’s list, all employers and the 33 companies.

Note: 2022 begins with July 8. 2026 ends with Dec. 21. The year is that of the day the state received the notice; its newest file gives the day it processed it.

- Rows: 5
- CSV: [california-layoff-by-year.csv](california-layoff-by-year.csv)
- Key: `year`
- Shown on the site at: `#/analysis/tech-layoff-notices-in-california`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| year | id | Year the state received or processed the notices. |
| first_day | date | First day with a notice. |
| last_day | date | Last day with a notice. |
| workers_all | integer | Workers in the notices of all employers. |
| work_sites_all | integer | Lines of the list, all employers. |
| workers_listed_companies | integer | Workers in notices of the 33 companies under their own names. |
| companies_with_notice | integer | How many of the 33 had a notice that year. |

## Rows

All 5 rows.

| year | first_day | last_day | workers_all | work_sites_all | workers_listed_companies | companies_with_notice |
| --- | --- | --- | --- | --- | --- | --- |
| 2022 | 2022-07-08 | 2022-12-29 | 38484 | 563 | 3694 | 5 |
| 2023 | 2023-01-03 | 2023-12-29 | 89417 | 1580 | 10237 | 12 |
| 2024 | 2024-01-03 | 2024-12-31 | 95818 | 1809 | 9308 | 10 |
| 2025 | 2025-01-03 | 2025-12-30 | 94555 | 1587 | 6137 | 11 |
| 2026 | 2026-01-05 | 2026-12-21 | 78284 | 1473 | 11622 | 9 |
