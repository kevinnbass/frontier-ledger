# Chain of payments

Table `signals-chain` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One step of money from Anthropic to Public First Action (its statements) or from Public First Action to a committee (their filings).

Note: Separate payments, announcements, outside committee receipts and spending. Some describe different steps in a single flow of money.

- Rows: 9
- CSV: [signals-chain.csv](signals-chain.csv)
- Key: none (no set of columns is different in every row)
- Shown on the site at: `#/patterns`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| committee_id | committee-period-totals | committee_id | 7 | 0 |
| committee_id | signals-committees | committee_id | 7 | 0 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| step | string | The step of the chain: Anthropic to Public First Action, or Public First Action to a named committee. |
| date | date | Date of Anthropic's statement, for the first step. |
| amount_usd | usd | Amount in Anthropic's statement, or Public First Action's gifts to the committee as the committee's filings report them. |
| source | url | Address of Anthropic's statement. |
| committee_id | id | FEC ID of the receiving committee. |
| lines | integer | Number of filing lines behind the amount. |

## Rows

All 9 rows.

| step | date | amount_usd | source | committee_id | lines |
| --- | --- | --- | --- | --- | --- |
| Anthropic to Public First Action | 2026-02-12 | 20000000 | https://www.anthropic.com/news/donate-public-first-action |  |  |
| Anthropic to Public First Action | 2026-07-21 | 20000000 | https://www.anthropic.com/news/donation-public-first-action |  |  |
| Public First Action to LATINO VICTORY FUND |  | 2000000 |  | C00562777 | 2 |
| Public First Action to UNIDOSUS ACTION PAC |  | 50000 |  | C00684258 | 1 |
| Public First Action to ABUNDANT FUTURE |  | 3500000 |  | C00922229 | 3 |
| Public First Action to JOBS AND DEMOCRACY PAC |  | 15398985.04 |  | C00928374 | 10 |
| Public First Action to DEFENDING OUR VALUES PAC |  | 7935067.63 |  | C00928390 | 7 |
| Public First Action to PUBLIC FIRST |  | 1000000 |  | C00930503 | 1 |
| Public First Action to COMMONWEALTH TOGETHER PAC |  | 500000 |  | C00933564 | 1 |
