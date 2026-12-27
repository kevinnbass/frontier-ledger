# Speeches in Congress on data centers by topic

Table `data-center-speeches-by-topic` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One topic that members tied to data centers in floor speeches since January 2023.

Note: Do not add the topics: one speech can have several.

- Rows: 8
- CSV: [data-center-speeches-by-topic.csv](data-center-speeches-by-topic.csv)
- Key: `topic`
- Shown on the site at: `#/analysis/data-centers-in-congress-speeches`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| topic | id | Topic as it stands in the table of speeches. |
| name | string | Topic as shown on the page. |
| floor_speeches | integer | Floor speeches with this topic. One speech can have several: do not add the topics. |
| house | integer | Of these, on the House floor. |
| senate | integer | Of these, on the Senate floor. |
| by_democrats | integer | Of these, by Democrats, by the party of the day. |
| by_republicans | integer | Of these, by Republicans, by the party of the day. |
| by_independents | integer | Of these, by independents. All of them are by Bernie Sanders. |
| members | integer | Different members who gave them. |
| y2023 | integer | Of these, in 2023. |
| y2024 | integer | Of these, in 2024. |
| y2025 | integer | Of these, in 2025. |
| y2026 | integer | Of these, in 2026, through December 21. |

## Rows

All 8 rows.

| topic | name | floor_speeches | house | senate | by_democrats | by_republicans | by_independents | members | y2023 | y2024 | y2025 | y2026 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| power prices and who pays | Power prices, or who pays | 100 | 56 | 44 | 62 | 33 | 5 | 56 | 0 | 0 | 21 | 79 |
| power demand or supply only | Power demand or supply, prices not named beside it | 58 | 29 | 29 | 18 | 40 | 0 | 38 | 0 | 5 | 41 | 12 |
| land, water, air or noise | Land, water, air or noise | 48 | 31 | 17 | 38 | 5 | 5 | 28 | 0 | 0 | 6 | 42 |
| China | China | 22 | 14 | 8 | 4 | 18 | 0 | 17 | 0 | 1 | 11 | 10 |
| a pause or ban on building | A pause or ban on building | 21 | 8 | 13 | 14 | 2 | 5 | 14 | 0 | 0 | 0 | 21 |
| taxes | Taxes | 14 | 8 | 6 | 10 | 4 | 0 | 12 | 0 | 0 | 2 | 12 |
| jobs and wages | Jobs and wages | 9 | 7 | 2 | 2 | 7 | 0 | 8 | 0 | 0 | 0 | 9 |
| none of these | None of these | 39 | 22 | 17 | 24 | 15 | 0 | 27 | 1 | 9 | 6 | 23 |
