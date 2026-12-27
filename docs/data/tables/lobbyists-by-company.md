# Lobbyists by company

Table `lobbyists-by-company` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One of six companies, with counts of the people named on its lobbying reports and registrations and the past posts they list.

Note: The posts in lobbyists-by-company overlap. One person can have served in several places. ai-lobbyists-former-posts counts people on quarterly reports alone, from 2021 on, so its numbers differ.

- Rows: 6
- CSV: [lobbyists-by-company.csv](lobbyists-by-company.csv)
- Key: `company`
- Shown on the site at: `#/government`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| company | string | The company whose lobbyists are counted. |
| lobbyists_named | integer | Number of people named as lobbyists on its reports and registrations, from 2023 through the third quarter of 2026. |
| in_house | integer | Number of those who are its own staff. |
| past_post_listed | integer | Number who list a past government post. |
| white_house | integer | Number who list a White House post. |
| any_federal_agency | integer | Number who list a post in any federal agency. |
| state | integer | Number who list a post at the State Department. |
| defense | integer | Number who list a post in defense. |
| intelligence | integer | Number who list a post in intelligence. |
| commerce | integer | Number who list a post at Commerce. |
| homeland | integer | Number who list a post at Homeland Security. |
| justice | integer | Number who list a post at Justice. |
| treasury | integer | Number who list a post at Treasury. |
| other_agencies | integer | Number who list a post in other executive agencies. |
| congress | integer | Number who list a post in Congress; the posts overlap, one person can count in several columns. |

## Rows

All 6 rows.

| company | lobbyists_named | in_house | past_post_listed | white_house | any_federal_agency | state | defense | intelligence | commerce | homeland | justice | treasury | other_agencies | congress |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Anthropic | 49 | 10 | 39 | 11 | 18 | 3 | 1 | 1 | 2 | 0 | 1 | 2 | 6 | 32 |
| Nvidia | 43 | 6 | 31 | 6 | 10 | 0 | 1 | 0 | 1 | 2 | 0 | 1 | 3 | 29 |
| Microsoft | 132 | 21 | 63 | 10 | 14 | 1 | 0 | 0 | 1 | 1 | 1 | 0 | 3 | 59 |
| Google/Alphabet | 102 | 12 | 60 | 5 | 14 | 1 | 0 | 0 | 1 | 2 | 1 | 1 | 5 | 57 |
| Amazon | 169 | 40 | 84 | 7 | 18 | 0 | 0 | 1 | 3 | 2 | 1 | 1 | 6 | 81 |
| Goldman Sachs | 46 | 10 | 25 | 1 | 4 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 3 | 24 |
