# Texas data centers by first day

Table `texas-data-centers-by-period` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One year, or span of years, in which registrations in the Texas list began.

Note: The list may leave out data centers that lost the break. A first day is not always the day a data center was new to the list. 2026 is counted to its newest first day, December 15, 2026.

- Rows: 8
- CSV: [texas-data-centers-by-period.csv](texas-data-centers-by-period.csv)
- Key: `period`
- Shown on the site at: `#/analysis/texas-data-center-tax-breaks`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| period | id | Year or years of the first day. |
| last_year | year | Last year of the period. |
| in_force | integer | Registrations in force on the day the list was saved. |
| large_in_force | integer | Those of them that are large data center projects. |
| ended | integer | Registrations whose printed end date had come. |
| all_listed | integer | All rows of the list. |

## Rows

All 8 rows.

| period | last_year | in_force | large_in_force | ended | all_listed |
| --- | --- | --- | --- | --- | --- |
| 2013 to 2019 | 2019 | 8 | 3 | 1 | 9 |
| 2020 | 2020 | 1 | 0 | 1 | 2 |
| 2021 | 2021 | 6 | 0 | 0 | 6 |
| 2022 | 2022 | 17 | 10 | 4 | 21 |
| 2023 | 2023 | 7 | 3 | 0 | 7 |
| 2024 | 2024 | 16 | 8 | 8 | 24 |
| 2025 | 2025 | 49 | 40 | 0 | 49 |
| 2026 | 2026 | 118 | 91 | 0 | 118 |
