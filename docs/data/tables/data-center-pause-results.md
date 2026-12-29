# What became of state proposals to pause data centers

Table `data-center-pause-results` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One outcome.

Note: Proposals, not bills; states with several proposals stand in several rows.

- Rows: 6
- CSV: [data-center-pause-results.csv](data-center-pause-results.csv)
- Key: `row_id`
- Shown on the site at: `#/analysis/laws-that-pause-data-centers`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| row_id | id | Short name of the outcome. |
| outcome | string | Outcome in words. |
| proposals | integer | State proposals with this outcome. The same bill in both chambers counts once. |
| bills | integer | Bills in these proposals. |
| places | string | States with such a proposal. |
| checked | date | Last day of the search. |
| filed_from | year | First year of filing that was searched. |

## Rows

All 6 rows.

| row_id | outcome | proposals | bills | places | checked | filed_from |
| --- | --- | --- | --- | --- | --- | --- |
| law | Became law | 1 | 2 | New York | 2026-12-26 | 2023 |
| can-move-in-2027 | Can still move in 2027 | 9 | 11 | Missouri, New Jersey, South Carolina, Texas, Virginia | 2026-12-26 | 2023 |
| session-about-to-end | In committee as the session ends | 3 | 6 | Illinois, Michigan, New York | 2026-12-26 | 2023 |
| vetoed | Passed, then vetoed | 1 | 1 | Maine | 2026-12-26 | 2023 |
| voted-down | Voted down | 3 | 3 | New Hampshire, South Dakota | 2026-12-26 | 2023 |
| ended-without-passing | Ended without passing | 12 | 14 | Delaware, Georgia, Maryland, Minnesota, Oklahoma, Pennsylvania, South Carolina, Vermont, Virginia, Wisconsin | 2026-12-26 | 2023 |
