# Copyright suits against AI companies by year

Table `ai-copyright-years` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One year, with the copyright suits against AI companies first filed in it.

Note: The last year runs to Dec. 26, 2026.

- Rows: 7
- CSV: [ai-copyright-years.csv](ai-copyright-years.csv)
- Key: `year`
- Shown on the site at: `#/analysis/copyright-suits-against-ai-companies`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| year | year | Year the suit was first filed. |
| suits | integer | Suits, each counted. |
| pending | integer | Suits that are open or joined with another. |
| ended | integer | Suits that are over. |
| counted_once | integer | Suits with each joined group counted as one. |

## Rows

All 7 rows.

| year | suits | pending | ended | counted_once |
| --- | --- | --- | --- | --- |
| 2020 | 1 | 1 | 0 | 1 |
| 2021 | 0 | 0 | 0 | 0 |
| 2022 | 2 | 2 | 0 | 1 |
| 2023 | 14 | 14 | 0 | 7 |
| 2024 | 22 | 17 | 5 | 15 |
| 2025 | 40 | 35 | 5 | 32 |
| 2026 | 93 | 86 | 7 | 81 |
