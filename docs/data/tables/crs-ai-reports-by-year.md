# Those reports by year

Table `crs-ai-reports-by-year` of Frontier Ledger. Roster as of 2026-11-26.

One row is: Year of the oldest saved version.

Note: 2026 ends with Dec. 23. A title can name two subjects, so the parts can add up to more than the reports.

- Rows: 6
- CSV: [crs-ai-reports-by-year.csv](crs-ai-reports-by-year.csv)
- Key: `year`
- Shown on the site at: `#/analysis/what-congress-experts-write-on-ai`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| year | year | Year of oldest version in the copy. |
| reports | integer | Reports counted by oldest version in the copy. |
| name_ai | integer | Titles naming AI, a kind of AI or an AI company. |
| name_chips | integer | Those that name chips. A title can name two subjects. |
| name_data_centers | integer | Those that name data centers. |
| through_day | date | Last day covered. |

## Rows

All 6 rows.

| year | reports | name_ai | name_chips | name_data_centers | through_day |
| --- | --- | --- | --- | --- | --- |
| 2021 | 3 | 1 | 2 | 0 | 2021-12-31 |
| 2022 | 2 | 0 | 2 | 0 | 2022-12-31 |
| 2023 | 17 | 14 | 4 | 0 | 2023-12-31 |
| 2024 | 6 | 6 | 0 | 0 | 2024-12-31 |
| 2025 | 16 | 10 | 3 | 4 | 2025-12-31 |
| 2026 | 32 | 26 | 2 | 4 | 2026-12-23 |
