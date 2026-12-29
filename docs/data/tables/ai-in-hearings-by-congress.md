# Hearings that name AI, by Congress

Table `ai-in-hearings-by-congress` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One two-year Congress, with its printed hearings and those that name AI.

Note: The last Congress is not over and not yet fully printed.

- Rows: 6
- CSV: [ai-in-hearings-by-congress.csv](ai-in-hearings-by-congress.csv)
- Key: `congress`
- Shown on the site at: `#/analysis/ai-in-congress-hearings`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| congress | id | Number of the two-year Congress. |
| years | string | The two years of the Congress. |
| hearings | integer | Printed hearings held in this time, one a volume. Markups, business meetings and second prints are left out. |
| name_ai | integer | Of these, hearings whose text has the words artificial intelligence. |
| percent | number | That share in percent. |
| house | integer | Printed hearings of the House. |
| house_ai | integer | Of these, naming AI. |
| house_percent | string | That share in percent. Blank where there is no hearing. |
| senate | integer | Printed hearings of the Senate. |
| senate_ai | integer | Of these, naming AI. |
| senate_percent | string | That share in percent. Blank where there is no hearing. |
| once | integer | Hearings that name AI where the words stand once only. |
| five_or_more | integer | Hearings that name AI where the words stand five times or more. |
| only_after | integer | Hearings that name AI where the words stand only in papers printed after the end of the sitting. |
| first_day | date | Day of the first hearing counted. |
| last_day | date | Day of the last hearing counted. |
| same_mix | number | The share in percent if every committee had held the same part of all hearings as in the first Congress of the table. |

## Rows

All 6 rows.

| congress | years | hearings | name_ai | percent | house | house_ai | house_percent | senate | senate_ai | senate_percent | once | five_or_more | only_after | first_day | last_day | same_mix |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 114 | 2015-16 | 2626 | 49 | 1.9 | 1618 | 20 | 1.2 | 958 | 27 | 2.8 | 28 | 6 | 7 | 2015-01-06 | 2016-12-09 | 1.9 |
| 115 | 2017-18 | 2374 | 340 | 14.3 | 1341 | 160 | 11.9 | 933 | 163 | 17.5 | 157 | 73 | 29 | 2017-01-03 | 2018-12-31 | 14.3 |
| 116 | 2019-20 | 2024 | 434 | 21.4 | 1312 | 274 | 20.9 | 673 | 156 | 23.2 | 181 | 116 | 34 | 2019-01-03 | 2020-12-17 | 20.7 |
| 117 | 2021-22 | 2104 | 500 | 23.8 | 1070 | 245 | 22.9 | 978 | 251 | 25.7 | 162 | 145 | 55 | 2021-01-01 | 2022-12-19 | 24.3 |
| 118 | 2023-24 | 2180 | 634 | 29.1 | 1348 | 360 | 26.7 | 779 | 265 | 34.0 | 206 | 201 | 54 | 2023-01-03 | 2024-12-18 | 32.4 |
| 119 | 2025-26 | 1156 | 477 | 41.3 | 705 | 292 | 41.4 | 420 | 176 | 41.9 | 151 | 133 | 24 | 2025-01-03 | 2026-12-09 | 44.5 |
