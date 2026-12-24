# AI measure referrals

Table `ai-referrals` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One committee with its count of AI measure referrals through November 23.

Note: A measure can appear more than once.

- Rows: 31
- CSV: [ai-referrals.csv](ai-referrals.csv)
- Key: `committee_id`
- Shown on the site at: no page of its own (a study table used inside analysis pages)
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| committee_id | panels | code | 31 | 0 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| committee_id | id | Code of the committee, such as IF00. |
| committee | string | Name of the committee. |
| chamber | string | House or Senate. |
| measures | integer | Number of AI measures referred to the committee through November 23; a measure can appear more than once. |

## Rows

All 31 rows.

| committee_id | committee | chamber | measures |
| --- | --- | --- | --- |
| IF00 | Energy and Commerce Committee | House | 55 |
| SSCM | Commerce, Science, and Transportation Committee | Senate | 49 |
| SY00 | Science, Space, and Technology Committee | House | 43 |
| JU00 | Judiciary Committee | House | 20 |
| GO00 | Oversight and Government Reform Committee | House | 18 |
| ED00 | Education and Workforce Committee | House | 17 |
| FA00 | Foreign Affairs Committee | House | 15 |
| SSHR | Health, Education, Labor, and Pensions Committee | Senate | 15 |
| HM00 | Homeland Security Committee | House | 11 |
| SSJU | Judiciary Committee | Senate | 11 |
| WM00 | Ways and Means Committee | House | 10 |
| SSAS | Armed Services Committee | Senate | 9 |
| AS00 | Armed Services Committee | House | 8 |
| SSBK | Banking, Housing, and Urban Affairs Committee | Senate | 8 |
| SSGA | Homeland Security and Governmental Affairs Committee | Senate | 7 |
| SM00 | Small Business Committee | House | 6 |
| IG00 | Intelligence (Permanent Select) Committee | House | 5 |
| BA00 | Financial Services Committee | House | 5 |
| HA00 | Committee on House Administration | House | 5 |
| SSFI | Finance Committee | Senate | 5 |
| VR00 | Veterans' Affairs Committee | House | 4 |
| SSEG | Energy and Natural Resources Committee | Senate | 4 |
| SSRA | Rules and Administration Committee | Senate | 4 |
| SSSB | Small Business and Entrepreneurship Committee | Senate | 4 |
| AG00 | Agriculture Committee | House | 2 |
| PW00 | Transportation and Infrastructure Committee | House | 2 |
| II00 | Natural Resources Committee | House | 1 |
| SLIN | Intelligence (Select) Committee | Senate | 1 |
| SSAF | Agriculture, Nutrition, and Forestry Committee | Senate | 1 |
| SSEV | Environment and Public Works Committee | Senate | 1 |
| SSFR | Foreign Relations Committee | Senate | 1 |
