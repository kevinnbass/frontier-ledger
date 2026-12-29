# Hearings that name AI, by year

Table `ai-in-hearings-by-year` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One year of printed congressional hearings, with the number that name AI.

Note: Named is not about. The last two years are not yet fully printed.

- Rows: 12
- CSV: [ai-in-hearings-by-year.csv](ai-in-hearings-by-year.csv)
- Key: `year`
- Shown on the site at: `#/analysis/ai-in-congress-hearings`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| year | id | Year in which the hearing was held. |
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
| calendar | string | Hearings of this year in the calendars of 28 committees, without nominations. Blank for the years not compared. |
| calendar_printed | string | Of these, hearings for which a printed volume was found by Dec. 26, 2026. |

## Rows

All 12 rows.

| year | hearings | name_ai | percent | house | house_ai | house_percent | senate | senate_ai | senate_percent | once | five_or_more | only_after | first_day | last_day | calendar | calendar_printed |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 2015 | 1515 | 19 | 1.3 | 912 | 8 | 0.9 | 576 | 11 | 1.9 | 13 | 1 | 3 | 2015-01-06 | 2015-12-17 |  |  |
| 2016 | 1111 | 30 | 2.7 | 706 | 12 | 1.7 | 382 | 16 | 4.2 | 15 | 5 | 4 | 2016-01-06 | 2016-12-09 |  |  |
| 2017 | 1312 | 128 | 9.8 | 757 | 56 | 7.4 | 509 | 65 | 12.8 | 70 | 20 | 11 | 2017-01-03 | 2017-12-20 |  |  |
| 2018 | 1062 | 212 | 20.0 | 584 | 104 | 17.8 | 424 | 98 | 23.1 | 87 | 53 | 18 | 2018-01-03 | 2018-12-31 |  |  |
| 2019 | 1350 | 292 | 21.6 | 889 | 182 | 20.5 | 434 | 107 | 24.7 | 128 | 74 | 22 | 2019-01-03 | 2019-12-19 |  |  |
| 2020 | 674 | 142 | 21.1 | 423 | 92 | 21.7 | 239 | 49 | 20.5 | 53 | 42 | 12 | 2020-01-03 | 2020-12-17 |  |  |
| 2021 | 1188 | 279 | 23.5 | 616 | 143 | 23.2 | 548 | 134 | 24.5 | 90 | 85 | 32 | 2021-01-01 | 2021-12-16 |  |  |
| 2022 | 916 | 221 | 24.1 | 454 | 102 | 22.5 | 430 | 117 | 27.2 | 72 | 60 | 23 | 2022-01-05 | 2022-12-19 |  |  |
| 2023 | 1268 | 341 | 26.9 | 780 | 192 | 24.6 | 465 | 142 | 30.5 | 119 | 108 | 26 | 2023-01-03 | 2023-12-14 | 776 | 745 |
| 2024 | 912 | 293 | 32.1 | 568 | 168 | 29.6 | 314 | 123 | 39.2 | 87 | 93 | 28 | 2024-01-03 | 2024-12-18 | 625 | 540 |
| 2025 | 832 | 355 | 42.7 | 507 | 217 | 42.8 | 311 | 134 | 43.1 | 105 | 94 | 20 | 2025-01-03 | 2025-12-18 | 608 | 519 |
| 2026 | 324 | 122 | 37.7 | 198 | 75 | 37.9 | 109 | 42 | 38.5 | 46 | 39 | 4 | 2026-01-07 | 2026-12-09 |  |  |
