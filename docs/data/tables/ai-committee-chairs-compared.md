# Next chairs beside all members

Table `ai-committee-chairs-compared` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One group of members, such as the next chairs or all voting members, with gifts and AI bills signed.

Note: The groups overlap: the chairs are also among all members.

- Rows: 5
- CSV: [ai-committee-chairs-compared.csv](ai-committee-chairs-compared.csv)
- Key: `group`
- Shown on the site at: `#/analysis/who-will-run-the-ai-committees`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| group | string | The group of members. |
| members | integer | Members in the group. |
| leaving | integer | Members who do not sit in the next Congress. |
| leaving_per_100 | integer | These among every 100. |
| with_own | integer | Members whose own campaign or leadership PAC has a net gift from people at Anthropic. |
| own_per_100 | integer | These among every 100. |
| own_usd | usd | Sum of these gifts, after refunds. |
| with_joint | integer | Members with such gifts when shares of joint fundraising committees are counted too. |
| joint_per_100 | integer | These among every 100. |
| all_usd | usd | Sum with those shares. |
| joint_not_in_own_usd | usd | Part of the joint shares that went to other participants or is found in no recipient’s report. |
| ai_signed_median | number | AI bills of the 119th Congress signed by the middle member of the group. |
| ai_signed_average | number | Average of the same. |

## Rows

All 5 rows.

| group | members | leaving | leaving_per_100 | with_own | own_per_100 | own_usd | with_joint | joint_per_100 | all_usd | joint_not_in_own_usd | ai_signed_median | ai_signed_average |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| All voting members | 533 | 124 | 23 | 172 | 32 | 3288804.19 | 217 | 41 | 7447047.98 | 1982363.21 | 5 | 6.2 |
| Democrats | 259 | 36 | 14 | 121 | 47 | 2444687.01 | 127 | 49 | 3718296.01 | 502609.00 | 6 | 7.8 |
| Republicans | 271 | 87 | 32 | 49 | 18 | 839107.18 | 88 | 32 | 3723741.97 | 1479754.21 | 3 | 4.6 |
| The new chairs | 18 | 0 | 0 | 9 | 50 | 342310.00 | 10 | 56 | 409810.00 | 27000.00 | 5 | 5.7 |
| The present chairs | 18 | 2 | 11 | 9 | 50 | 236500.00 | 11 | 61 | 558413.22 | 220413.22 | 3.5 | 4.4 |
