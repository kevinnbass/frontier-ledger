# Members who posted beside everyone else, by chamber

Table `posts-in-48-hours-comparison` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One chamber and one kind of gift, for members found posting and for all other members.

Note: Members whose accounts could not be checked are among the others.

- Rows: 12
- CSV: [posts-in-48-hours-comparison.csv](posts-in-48-hours-comparison.csv)
- Key: `row_id`
- Shown on the site at: `#/analysis/posts-in-48-hours`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| row_id | id | Short key for the row. |
| chamber | string | House, Senate or both. |
| gifts_from | string | Kind of giver: people who name Anthropic, AnthroPAC, lobbyists on Anthropic’s reports, or any of the three. |
| posted | integer | Members found posting. |
| posted_with_gift | integer | Of those, members with a gift of this kind. |
| posted_share | number | Members found posting who had such a gift, as a share of one. |
| not_found | integer | All other members. |
| not_found_with_gift | integer | Of those, members with a gift of this kind. |
| not_found_share | number | All other members who had such a gift, as a share of one. |
| posted_without_joint | integer | Members found posting with a gift, if employee gifts taken in by joint fundraisers are left out. The study made this count for the first total only. |

## Rows

All 12 rows.

| row_id | chamber | gifts_from | posted | posted_with_gift | posted_share | not_found | not_found_with_gift | not_found_share | posted_without_joint |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| house-employees | House | Employees | 36 | 18 | 0.500000 | 397 | 133 | 0.335013 |  |
| house-anthropac | House | AnthroPAC | 36 | 7 | 0.194444 | 397 | 50 | 0.125945 |  |
| house-lobbyists | House | Lobbyists | 36 | 13 | 0.361111 | 397 | 121 | 0.304786 |  |
| house-any | House | Any of the three | 36 | 25 | 0.694444 | 397 | 200 | 0.503778 |  |
| senate-employees | Senate | Employees | 26 | 21 | 0.807692 | 74 | 42 | 0.567568 |  |
| senate-anthropac | Senate | AnthroPAC | 26 | 10 | 0.384615 | 74 | 22 | 0.297297 |  |
| senate-lobbyists | Senate | Lobbyists | 26 | 18 | 0.692308 | 74 | 34 | 0.459459 |  |
| senate-any | Senate | Any of the three | 26 | 24 | 0.923077 | 74 | 50 | 0.675676 |  |
| all-employees | Both chambers | Employees | 62 | 39 | 0.629032 | 471 | 175 | 0.371550 |  |
| all-anthropac | Both chambers | AnthroPAC | 62 | 17 | 0.274194 | 471 | 72 | 0.152866 |  |
| all-lobbyists | Both chambers | Lobbyists | 62 | 31 | 0.500000 | 471 | 155 | 0.329087 |  |
| all-any | Both chambers | Any of the three | 62 | 49 | 0.790323 | 471 | 250 | 0.530786 | 47 |
