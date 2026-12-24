# Backers of the six bills beside all other members

Table `model-testing-gift-groups` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One group of members, with how many had gifts from people who name Anthropic.

Note: Backers and all other members together are the 533 members in the study. The rows by chamber split the same people. The last row adds the 13 members who back the FRONTIER Act and none of the six bills. Rows overlap and must not be added.

- Rows: 7
- CSV: [model-testing-gift-groups.csv](model-testing-gift-groups.csv)
- Key: `group_id`
- Shown on the site at: `#/analysis/model-testing-bills-gifts`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| group_id | id | Short key for the group. |
| group | string | The group in words. |
| members | integer | Members in the group. |
| with_gift | integer | Members with a positive total of gifts from people whose filings name Anthropic. |
| with_gift_share | number | Second count divided by the first. |
| employee_usd | usd | Those gifts added for the group. |
| with_40000 | integer | Members with $40,000 or more in those gifts. |
| gifts_from | date | First gift date counted. |
| reports_received_through | date | Reports received through this date are counted. |

## Rows

All 7 rows.

| group_id | group | members | with_gift | with_gift_share | employee_usd | with_40000 | gifts_from | reports_received_through |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| backers | Backers of the six bills | 12 | 10 | 0.833333 | 578957.14 | 6 | 2025-01-01 | 2026-12-09 |
| others | All other members | 521 | 204 | 0.391555 | 6845555.84 | 63 | 2025-01-01 | 2026-12-09 |
| senate-backers | Senate backers | 7 | 6 | 0.857143 | 409600.00 | 4 | 2025-01-01 | 2026-12-09 |
| senate-others | Other senators | 93 | 57 | 0.612903 | 3257932.00 | 34 | 2025-01-01 | 2026-12-09 |
| house-backers | House backers | 5 | 4 | 0.800000 | 169357.14 | 2 | 2025-01-01 | 2026-12-09 |
| house-others | Other House members | 428 | 147 | 0.343458 | 3587623.84 | 29 | 2025-01-01 | 2026-12-09 |
| with-frontier | Backers of the six bills or the FRONTIER Act | 25 | 16 | 0.640000 | 771364.32 | 8 | 2025-01-01 | 2026-12-09 |
