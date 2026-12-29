# Hearings that name AI, by committee

Table `ai-in-hearings-by-committee` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One committee, with its printed hearings and those that name AI, since 2023 and before.

Note: Only committees with a printed hearing since 2023.

- Rows: 45
- CSV: [ai-in-hearings-by-committee.csv](ai-in-hearings-by-committee.csv)
- Key: `committee_key`
- Shown on the site at: `#/analysis/ai-in-congress-hearings`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| committee_key | id | Chamber and committee, in short. Committees that changed their name stand under one name. |
| chamber | string | House, Senate or Joint. |
| hearings | integer | Printed hearings held since January 2023. |
| name_ai | integer | Of these, naming AI. |
| percent | number | That share in percent. |
| before | integer | Printed hearings from 2015 through 2022. |
| before_ai | integer | Of these, naming AI. |
| before_percent | string | That share in percent. Blank where there is no hearing. |

## Rows

All 45 rows.

| committee_key | chamber | hearings | name_ai | percent | before | before_ai | before_percent |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Joint House Administration | Joint | 1 | 1 | 100.0 | 0 | 0 |  |
| Joint Veterans’ Affairs | Joint | 1 | 1 | 100.0 | 4 | 0 | 0.0 |
| Senate Rules | Senate | 11 | 9 | 81.8 | 31 | 0 | 0.0 |
| Senate Armed Services | Senate | 76 | 58 | 76.3 | 238 | 116 | 48.7 |
| Senate Appropriations | Senate | 54 | 40 | 74.1 | 354 | 85 | 24.0 |
| Senate Intelligence (select) | Senate | 19 | 14 | 73.7 | 56 | 25 | 44.6 |
| House Science | House | 54 | 39 | 72.2 | 323 | 103 | 31.9 |
| House Armed Services | House | 104 | 57 | 54.8 | 450 | 133 | 29.6 |
| Senate Commerce | Senate | 115 | 63 | 54.8 | 369 | 125 | 33.9 |
| House Energy and Commerce | House | 121 | 58 | 47.9 | 576 | 75 | 13.0 |
| House Homeland Security | House | 134 | 64 | 47.8 | 315 | 40 | 12.7 |
| Senate Homeland Security | Senate | 88 | 42 | 47.7 | 299 | 25 | 8.4 |
| Senate Finance | Senate | 51 | 23 | 45.1 | 199 | 38 | 19.1 |
| House Financial Services | House | 183 | 81 | 44.3 | 457 | 77 | 16.8 |
| House Appropriations | House | 68 | 30 | 44.1 | 185 | 53 | 28.6 |
| Senate Health and Education | Senate | 51 | 20 | 39.2 | 202 | 21 | 10.4 |
| Commission on China | Joint | 21 | 8 | 38.1 | 40 | 9 | 22.5 |
| House Agriculture | House | 45 | 17 | 37.8 | 153 | 22 | 14.4 |
| Senate Banking | Senate | 73 | 26 | 35.6 | 283 | 59 | 20.8 |
| House House Administration | House | 54 | 19 | 35.2 | 72 | 3 | 4.2 |
| House Rules | House | 3 | 1 | 33.3 | 16 | 1 | 6.2 |
| Senate Foreign Relations | Senate | 70 | 22 | 31.4 | 286 | 38 | 13.3 |
| Joint Economic Committee | Joint | 16 | 5 | 31.2 | 58 | 11 | 19.0 |
| House Transportation | House | 113 | 34 | 30.1 | 236 | 37 | 15.7 |
| Senate Energy | Senate | 74 | 22 | 29.7 | 298 | 26 | 8.7 |
| Senate Judiciary | Senate | 142 | 41 | 28.9 | 143 | 14 | 9.8 |
| Senate Small Business | Senate | 39 | 11 | 28.2 | 90 | 7 | 7.8 |
| House Oversight | House | 217 | 60 | 27.6 | 526 | 28 | 5.3 |
| House Veterans’ Affairs | House | 157 | 43 | 27.4 | 216 | 6 | 2.8 |
| Senate Aging (special) | Senate | 59 | 16 | 27.1 | 99 | 6 | 6.1 |
| House Judiciary | House | 189 | 46 | 24.3 | 331 | 21 | 6.3 |
| House Small Business | House | 89 | 21 | 23.6 | 305 | 18 | 5.9 |
| House Education and Workforce | House | 103 | 23 | 22.3 | 208 | 9 | 4.3 |
| Senate Veterans’ Affairs | Senate | 60 | 11 | 18.3 | 114 | 3 | 2.6 |
| House Ways and Means | House | 73 | 12 | 16.4 | 124 | 5 | 4.0 |
| House Natural Resources | House | 184 | 28 | 15.2 | 175 | 5 | 2.9 |
| Senate Environment | Senate | 95 | 14 | 14.7 | 241 | 2 | 0.8 |
| House Foreign Affairs | House | 147 | 18 | 12.2 | 528 | 26 | 4.9 |
| Senate Budget | Senate | 45 | 5 | 11.1 | 30 | 3 | 10.0 |
| House Budget | House | 14 | 1 | 7.1 | 60 | 22 | 36.7 |
| Senate Indian Affairs | Senate | 29 | 2 | 6.9 | 124 | 1 | 0.8 |
| Helsinki Commission | Joint | 45 | 3 | 6.7 | 135 | 6 | 4.4 |
| Senate Agriculture | Senate | 47 | 2 | 4.3 | 85 | 3 | 3.5 |
| House Not named | House | 1 | 0 | 0.0 | 0 | 0 |  |
| Senate Caucus on International Narcotics Control | Senate | 1 | 0 | 0.0 | 1 | 0 | 0.0 |
