# Speeches in Congress on data centers by year

Table `data-center-speeches-by-year` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One year of the Congressional Record, with the floor speeches that speak of data centers.

Note: 2026 runs through December 21. Speeches, not mentions.

- Rows: 4
- CSV: [data-center-speeches-by-year.csv](data-center-speeches-by-year.csv)
- Key: `year`
- Shown on the site at: `#/analysis/data-centers-in-congress-speeches`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| year | year | Calendar year. 2026 runs through December 21, 2026. |
| floor_speeches | integer | Speeches on the House and Senate floor that speak of data centers. |
| house | integer | Of these, on the House floor. |
| senate | integer | Of these, on the Senate floor. |
| by_democrats | integer | Of these, by Democrats, by the party of the day. |
| by_republicans | integer | Of these, by Republicans, by the party of the day. |
| by_independents | integer | Of these, by independents. All of them are by Bernie Sanders. |
| members | integer | Different members who gave them. |
| three_or_more | integer | Of these, speeches that say the words three times or more. |
| extensions | integer | Statements in the Extensions of Remarks that say the words. Not in the floor count. |
| all_floor_speeches | integer | All floor speeches of that year by the same rule, on any subject. Senate statements that were handed in and not spoken are left out. |
| all_by_democrats | integer | Of all floor speeches, those by Democrats. |
| all_by_republicans | integer | Of all floor speeches, those by Republicans. |
| handed_in | integer | Senate statements of at least 100 words that were handed in and not spoken. The Record prints them between two bullets. Not in the other counts. A count of this Record that keeps them has that many more speeches in all. |
| last_day | date | Last issue of the year that was read. |

## Rows

All 4 rows.

| year | floor_speeches | house | senate | by_democrats | by_republicans | by_independents | members | three_or_more | extensions | all_floor_speeches | all_by_democrats | all_by_republicans | handed_in | last_day |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 2023 | 1 | 1 | 0 | 0 | 1 | 0 | 1 | 0 | 0 | 10086 | 5033 | 5024 | 471 | 2023-12-29 |
| 2024 | 15 | 4 | 11 | 7 | 8 | 0 | 11 | 1 | 3 | 9902 | 4786 | 5058 | 397 | 2024-12-31 |
| 2025 | 70 | 39 | 31 | 31 | 38 | 1 | 44 | 10 | 2 | 11020 | 5811 | 5161 | 357 | 2025-12-30 |
| 2026 | 143 | 85 | 58 | 84 | 53 | 6 | 79 | 63 | 0 | 9679 | 4875 | 4760 | 425 | 2026-12-21 |
