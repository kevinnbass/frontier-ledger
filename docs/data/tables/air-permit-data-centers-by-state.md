# Data centers with air permits by state

Table `air-permit-data-centers-by-state` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One state with its entries marked as operating in the air permit file.

Note: States report unevenly: the numbers do not rank them. Five years are Dec. 21, 2021 to Dec. 20, 2026.

- Rows: 40
- CSV: [air-permit-data-centers-by-state.csv](air-permit-data-centers-by-state.csv)
- Key: `state`
- Shown on the site at: `#/analysis/data-centers-with-air-permits`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| state | id | State where the sites are. |
| entries | integer | Matching entries marked as operating in this count. |
| major | integer | Of these, major sources. |
| held_below_major | integer | Of these, held below major by the permit. |
| minor | integer | Of these, minor sources. |
| size_not_stated | integer | Of these, without a size class in the file. |
| inspected_in_full | integer | Entries with a recorded full evaluation, including linked repeats. |
| orders | integer | Formal actions with a settlement recorded in the five years. |
| penalties_usd | usd | Penalties in these actions. |
| window_start | date | First day of the five years. |
| window_end | date | Last day of the five years and day of the file. |

## Rows

All 40 rows.

| state | entries | major | held_below_major | minor | size_not_stated | inspected_in_full | orders | penalties_usd | window_start | window_end |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Virginia | 131 | 3 | 113 | 15 | 0 | 81 | 20 | 666721.40 | 2021-12-21 | 2026-12-20 |
| Illinois | 36 | 8 | 2 | 26 | 0 | 9 | 2 | 20000.00 | 2021-12-21 | 2026-12-20 |
| Colorado | 24 | 2 | 11 | 11 | 0 | 16 | 3 | 100000.00 | 2021-12-21 | 2026-12-20 |
| Ohio | 24 | 9 | 12 | 3 | 0 | 20 | 0 | 0.00 | 2021-12-21 | 2026-12-20 |
| Iowa | 17 | 4 | 7 | 5 | 1 | 11 | 0 | 0.00 | 2021-12-21 | 2026-12-20 |
| Nebraska | 17 | 2 | 0 | 13 | 2 | 3 | 0 | 0.00 | 2021-12-21 | 2026-12-20 |
| New Jersey | 17 | 0 | 13 | 4 | 0 | 9 | 2 | 700.00 | 2021-12-21 | 2026-12-20 |
| Pennsylvania | 17 | 0 | 8 | 9 | 0 | 12 | 5 | 12817.55 | 2021-12-21 | 2026-12-20 |
| Minnesota | 16 | 0 | 0 | 5 | 11 | 1 | 0 | 0.00 | 2021-12-21 | 2026-12-20 |
| Arizona | 15 | 0 | 13 | 1 | 1 | 11 | 2 | 0.00 | 2021-12-21 | 2026-12-20 |
| Georgia | 14 | 1 | 13 | 0 | 0 | 12 | 1 | 2000.00 | 2021-12-21 | 2026-12-20 |
| Maryland | 12 | 0 | 5 | 7 | 0 | 4 | 0 | 0.00 | 2021-12-21 | 2026-12-20 |
| North Carolina | 11 | 2 | 4 | 5 | 0 | 7 | 0 | 0.00 | 2021-12-21 | 2026-12-20 |
| Texas | 11 | 11 | 0 | 0 | 0 | 3 | 2 | 16953.00 | 2021-12-21 | 2026-12-20 |
| Oklahoma | 10 | 1 | 2 | 7 | 0 | 2 | 0 | 0.00 | 2021-12-21 | 2026-12-20 |
| Indiana | 9 | 3 | 1 | 2 | 3 | 2 | 0 | 0.00 | 2021-12-21 | 2026-12-20 |
| Missouri | 9 | 2 | 3 | 4 | 0 | 6 | 0 | 0.00 | 2021-12-21 | 2026-12-20 |
| Tennessee | 9 | 1 | 4 | 4 | 0 | 7 | 0 | 0.00 | 2021-12-21 | 2026-12-20 |
| New Hampshire | 6 | 0 | 1 | 5 | 0 | 1 | 0 | 0.00 | 2021-12-21 | 2026-12-20 |
| Delaware | 5 | 0 | 3 | 2 | 0 | 4 | 0 | 0.00 | 2021-12-21 | 2026-12-20 |
| Massachusetts | 5 | 0 | 3 | 2 | 0 | 1 | 1 | 0.00 | 2021-12-21 | 2026-12-20 |
| Nevada | 5 | 2 | 2 | 0 | 1 | 5 | 0 | 0.00 | 2021-12-21 | 2026-12-20 |
| New Mexico | 5 | 0 | 2 | 3 | 0 | 1 | 0 | 0.00 | 2021-12-21 | 2026-12-20 |
| Michigan | 4 | 1 | 3 | 0 | 0 | 3 | 0 | 0.00 | 2021-12-21 | 2026-12-20 |
| Wyoming | 4 | 1 | 2 | 1 | 0 | 1 | 0 | 0.00 | 2021-12-21 | 2026-12-20 |
| Alabama | 3 | 2 | 1 | 0 | 0 | 3 | 0 | 0.00 | 2021-12-21 | 2026-12-20 |
| Mississippi | 3 | 2 | 0 | 1 | 0 | 1 | 0 | 0.00 | 2021-12-21 | 2026-12-20 |
| New York | 3 | 0 | 2 | 1 | 0 | 3 | 0 | 0.00 | 2021-12-21 | 2026-12-20 |
| Arkansas | 2 | 1 | 1 | 0 | 0 | 1 | 0 | 0.00 | 2021-12-21 | 2026-12-20 |
| California | 2 | 1 | 1 | 0 | 0 | 1 | 1 | 18820.00 | 2021-12-21 | 2026-12-20 |
| Idaho | 2 | 0 | 0 | 2 | 0 | 0 | 0 | 0.00 | 2021-12-21 | 2026-12-20 |
| Washington | 2 | 0 | 1 | 0 | 1 | 2 | 0 | 0.00 | 2021-12-21 | 2026-12-20 |
| Connecticut | 1 | 0 | 0 | 1 | 0 | 0 | 0 | 0.00 | 2021-12-21 | 2026-12-20 |
| Florida | 1 | 0 | 1 | 0 | 0 | 1 | 1 | 1749.25 | 2021-12-21 | 2026-12-20 |
| Kansas | 1 | 0 | 1 | 0 | 0 | 1 | 0 | 0.00 | 2021-12-21 | 2026-12-20 |
| Kentucky | 1 | 0 | 1 | 0 | 0 | 1 | 0 | 0.00 | 2021-12-21 | 2026-12-20 |
| Maine | 1 | 0 | 1 | 0 | 0 | 0 | 0 | 0.00 | 2021-12-21 | 2026-12-20 |
| Oregon | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0.00 | 2021-12-21 | 2026-12-20 |
| South Carolina | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 0.00 | 2021-12-21 | 2026-12-20 |
| Wisconsin | 1 | 0 | 1 | 0 | 0 | 1 | 0 | 0.00 | 2021-12-21 | 2026-12-20 |
