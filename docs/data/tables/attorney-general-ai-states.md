# Acts by state

Table `attorney-general-ai-states` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One state, or the District of Columbia, with its acts.

Note: Do not add the states: a joint act counts once under each.

- Rows: 51
- CSV: [attorney-general-ai-states.csv](attorney-general-ai-states.csv)
- Key: `state`
- Shown on the site at: `#/analysis/state-attorneys-general-on-ai`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| state | string | State or the District of Columbia. |
| place | string | state or district. |
| acts | integer | Acts in this list that name the office as taking part. The letter of February 2024 by a task force of 51 offices counts for no state. |
| joint_letters | integer | Joint letters and comments it signed. |
| joint_court_filings | integer | Joint court filings it took part in. |
| lawsuits | integer | Lawsuits it filed, alone or with others. |
| sued | string | yes if it filed at least one of the lawsuits. |
| settlements | integer | Settlements and agreements it took part in. |
| demands | integer | Demands, warnings and investigations it announced. |
| guidance | integer | Guidance on how state law applies to AI. |
| first_suit | date | Day of its first lawsuit in this list. |

## Rows

All 51 rows.

| state | place | acts | joint_letters | joint_court_filings | lawsuits | sued | settlements | demands | guidance | first_suit |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Arkansas | state | 17 | 12 | 2 | 2 | yes | 1 | 0 | 0 | 2026-06-25 |
| Oregon | state | 17 | 11 | 2 | 2 | yes | 1 | 0 | 1 | 2026-11-17 |
| New Mexico | state | 14 | 11 | 0 | 2 | yes | 1 | 0 | 0 | 2026-12-01 |
| Kentucky | state | 12 | 7 | 2 | 2 | yes | 1 | 0 | 0 | 2026-01-08 |
| West Virginia | state | 12 | 7 | 2 | 2 | yes | 1 | 0 | 0 | 2026-10-14 |
| California | state | 21 | 12 | 2 | 1 | yes | 2 | 3 | 1 | 2026-11-16 |
| Utah | state | 17 | 13 | 2 | 1 | yes | 1 | 0 | 0 | 2025-06-30 |
| Vermont | state | 17 | 13 | 2 | 1 | yes | 1 | 0 | 0 | 2025-04-25 |
| Arizona | state | 15 | 12 | 0 | 1 | yes | 1 | 1 | 0 | 2026-10-14 |
| Rhode Island | state | 15 | 11 | 2 | 1 | yes | 1 | 0 | 0 | 2026-12-16 |
| Virginia | state | 15 | 11 | 2 | 1 | yes | 1 | 0 | 0 | 2026-11-23 |
| Idaho | state | 14 | 10 | 2 | 1 | yes | 1 | 0 | 0 | 2026-10-14 |
| New Hampshire | state | 14 | 10 | 2 | 1 | yes | 1 | 0 | 0 | 2026-12-16 |
| Kansas | state | 13 | 8 | 2 | 1 | yes | 1 | 1 | 0 | 2026-10-14 |
| Iowa | state | 12 | 10 | 0 | 1 | yes | 1 | 0 | 0 | 2026-10-14 |
| Montana | state | 12 | 7 | 0 | 1 | yes | 1 | 3 | 0 | 2026-10-14 |
| Texas | state | 11 | 5 | 0 | 1 | yes | 2 | 3 | 0 | 2026-10-23 |
| Nebraska | state | 10 | 8 | 0 | 1 | yes | 1 | 0 | 0 | 2026-10-14 |
| Delaware | state | 18 | 14 | 2 | 0 | no | 2 | 0 | 0 |  |
| Oklahoma | state | 18 | 15 | 2 | 0 | no | 1 | 0 | 0 |  |
| New Jersey | state | 17 | 13 | 2 | 0 | no | 1 | 0 | 1 |  |
| Pennsylvania | state | 17 | 12 | 2 | 0 | no | 3 | 0 | 0 |  |
| Connecticut | state | 16 | 13 | 2 | 0 | no | 1 | 0 | 0 |  |
| Illinois | state | 16 | 13 | 2 | 0 | no | 1 | 0 | 0 |  |
| Minnesota | state | 16 | 13 | 2 | 0 | no | 1 | 0 | 0 |  |
| Hawaii | state | 15 | 12 | 2 | 0 | no | 1 | 0 | 0 |  |
| Maine | state | 15 | 12 | 2 | 0 | no | 1 | 0 | 0 |  |
| Massachusetts | state | 15 | 11 | 1 | 0 | no | 2 | 0 | 1 |  |
| Nevada | state | 15 | 12 | 2 | 0 | no | 1 | 0 | 0 |  |
| South Carolina | state | 15 | 12 | 2 | 0 | no | 1 | 0 | 0 |  |
| Washington | state | 15 | 12 | 2 | 0 | no | 1 | 0 | 0 |  |
| Colorado | state | 14 | 11 | 2 | 0 | no | 1 | 0 | 0 |  |
| District of Columbia | district | 14 | 11 | 2 | 0 | no | 1 | 0 | 0 |  |
| Louisiana | state | 14 | 11 | 2 | 0 | no | 1 | 0 | 0 |  |
| New York | state | 14 | 11 | 2 | 0 | no | 1 | 0 | 0 |  |
| North Carolina | state | 14 | 11 | 2 | 0 | no | 1 | 0 | 0 |  |
| North Dakota | state | 14 | 11 | 2 | 0 | no | 1 | 0 | 0 |  |
| Ohio | state | 14 | 11 | 2 | 0 | no | 1 | 0 | 0 |  |
| South Dakota | state | 14 | 11 | 2 | 0 | no | 1 | 0 | 0 |  |
| Tennessee | state | 14 | 11 | 2 | 0 | no | 1 | 0 | 0 |  |
| Maryland | state | 13 | 11 | 1 | 0 | no | 1 | 0 | 0 |  |
| Michigan | state | 13 | 10 | 2 | 0 | no | 1 | 0 | 0 |  |
| Mississippi | state | 13 | 10 | 2 | 0 | no | 1 | 0 | 0 |  |
| Missouri | state | 11 | 8 | 1 | 0 | no | 1 | 1 | 0 |  |
| Alabama | state | 10 | 8 | 0 | 0 | no | 1 | 1 | 0 |  |
| Florida | state | 10 | 8 | 1 | 0 | no | 1 | 0 | 0 |  |
| Wisconsin | state | 10 | 7 | 2 | 0 | no | 1 | 0 | 0 |  |
| Alaska | state | 9 | 6 | 2 | 0 | no | 1 | 0 | 0 |  |
| Indiana | state | 9 | 6 | 2 | 0 | no | 1 | 0 | 0 |  |
| Georgia | state | 8 | 5 | 2 | 0 | no | 1 | 0 | 0 |  |
| Wyoming | state | 7 | 6 | 0 | 0 | no | 1 | 0 | 0 |  |
