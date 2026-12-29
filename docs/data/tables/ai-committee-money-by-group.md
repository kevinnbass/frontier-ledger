# Money of the AI political committees by group

Table `ai-committee-money-by-group` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One group of AI political committees, with money in, out and left after the 2026 election.

Note: Transfers inside a group are left out.

- Rows: 3
- CSV: [ai-committee-money-by-group.csv](ai-committee-money-by-group.csv)
- Key: `money_group`
- Shown on the site at: `#/analysis/what-the-ai-super-pacs-have-left`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| money_group | id | Group by money and registration. |
| committees | integer | Committees in the group. |
| start_usd | usd | Cash at the start of the first reports. |
| outside_usd | usd | Money from outside donors, as on the page that counts it once. |
| refunds_interest_usd | usd | Refunds and bank interest. |
| received_usd | usd | The two together. Transfers inside the group are left out. |
| paid_out_usd | usd | Payments through November 23, 2026, without transfers inside the group. |
| independent_usd | usd | Spending for or against candidates, as the reports total it. |
| held_usd | usd | Cash on November 23, 2026. |
| held_day | date | Day of that cash. |
| google_usd | usd | Spending in the committees’ names in Google’s report. |

## Rows

All 3 rows.

| money_group | committees | start_usd | outside_usd | refunds_interest_usd | received_usd | paid_out_usd | independent_usd | held_usd | held_day | google_usd |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Leading the Future group | 3 | 0.00 | 75850000.00 | 2184215.54 | 78034215.54 | 49103943.26 | 35100696.39 | 28930272.28 | 2026-11-23 | 2259800 |
| Public First group | 3 | 0.00 | 28766317.67 | 1037128.33 | 29803446.00 | 29480404.08 | 26355636.59 | 323041.92 | 2026-11-23 | 948200 |
| Other committees | 5 | 749890.21 | 17058124.78 | 1689.61 | 17059814.39 | 16789473.15 | 13841809.51 | 1020231.45 | 2026-11-23 | 1523700 |
