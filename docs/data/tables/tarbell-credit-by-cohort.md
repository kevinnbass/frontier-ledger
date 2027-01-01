# Credits to Tarbell by year of fellowship

Table `tarbell-credit-by-cohort` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One year of Tarbell fellowships, with the stories read and how many name Tarbell on the page.

Note: All counts are as of December 2026, and pages change. The rows hold every story found, with republished copies and posts, so they add to more than the table by newsroom. No fellow is named. Most of the rise comes with the newsrooms that took later fellows. A missing credit alone breaks no rule.

- Rows: 4
- CSV: [tarbell-credit-by-cohort.csv](tarbell-credit-by-cohort.csv)
- Key: `fellows_of`
- Shown on the site at: `#/analysis/tarbell-credit-over-time`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| fellows_of | id | Year of the fellowship. |
| story_rows | integer | Stories found by fellows of that year during the fellowship, wherever they ran, with republished copies and posts. |
| rows_read | integer | Stories whose page or saved copy could be read. |
| rows_naming_tarbell | integer | Stories read that name Tarbell in text visible without a click. |
| share | number | Stories naming Tarbell divided by stories read, as a fraction from zero to one. |
| share_shown | string | The share as a percentage. |
| rows_not_readable | integer | Stories found but not read. |
| rows_only_after_a_click | integer | Stories that name Tarbell only in a box that opens after a click. Not in rows_naming_tarbell. |
| rows_whose_credit_was_removed | integer | Stories whose earlier copy named Tarbell and whose page no longer does. |
| rows_with_removed_credits | integer | Stories naming Tarbell with the removed credits put back. A floor, because few stories have an early copy. |
| share_with_removed_credits | number | The same count divided by stories read. |
| los_angeles_times | string | Stories naming Tarbell, of stories read, at the Los Angeles Times. |
| time_magazine | string | Stories naming Tarbell, of stories read, at TIME. |
| rise_points_at_25_newsrooms | number | Rise of the share since the year before, in points, at the 25 newsrooms checked one by one. Blank for the first year. |
| points_inside_same_newsrooms | number | Part of that rise from change inside newsrooms with fellows of both years: each newsroom’s change times the mean of its two shares of the stories read. |
| as_of | string | When the pages were as counted. |

## Rows

All 4 rows.

| fellows_of | story_rows | rows_read | rows_naming_tarbell | share | share_shown | rows_not_readable | rows_only_after_a_click | rows_whose_credit_was_removed | rows_with_removed_credits | share_with_removed_credits | los_angeles_times | time_magazine | rise_points_at_25_newsrooms | points_inside_same_newsrooms | as_of |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 2023 | 288 | 286 | 4 | 0.013986 | 1.4% | 2 | 0 | 0 | 4 | 0.013986 | no stories | 0 of 213 |  |  | December 2026 |
| 2024 | 542 | 448 | 57 | 0.127232 | 12.7% | 94 | 1 | 0 | 57 | 0.127232 | no stories | 0 of 109 | 8.8 | 0.0 | December 2026 |
| 2025 | 1447 | 1392 | 319 | 0.229167 | 22.9% | 55 | 107 | 44 | 363 | 0.260776 | 66 of 66 | 0 of 36 | 15.6 | 0.2 | December 2026 |
| 2026 | 1010 | 986 | 412 | 0.417850 | 41.8% | 24 | 17 | 0 | 412 | 0.417850 | 36 of 38 | no stories | 14.8 | 2.1 | December 2026 |
