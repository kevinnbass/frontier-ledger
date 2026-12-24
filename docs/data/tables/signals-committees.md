# Committees Public First Action paid

Table `signals-committees` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One committee Public First Action paid: what it raised, what Public First Action gave, the share, the first gift and its ads.

- Rows: 7
- CSV: [signals-committees.csv](signals-committees.csv)
- Key: `committee_id`
- Shown on the site at: `#/patterns`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| committee | string | Name of the committee Public First Action paid. |
| committee_id | id | FEC ID of the committee. |
| receipts_period | string | Period of the committee's receipts read, as start..end dates. |
| raised_usd | usd | What the committee raised in that period, as filed. |
| from_public_first_action_usd | usd | What Public First Action gave the committee, as the committee's filings report it. |
| share_pct | number | Public First Action's share of the committee's receipts, in percent. |
| first_gift | date | Date of Public First Action's first gift to the committee. |
| ads_for_usd | usd | Original items for candidates, before adjustments and ranking exclusions. |
| ads_against_usd | usd | Original items against candidates, before adjustments and ranking exclusions. |
| ads_on_or_after_first_gift_usd | usd | Original items dated on or after the first Public First Action receipt. |
| ads_before_first_gift_usd | usd | Original items dated before the first Public First Action receipt. |

## Rows

All 7 rows.

| committee | committee_id | receipts_period | raised_usd | from_public_first_action_usd | share_pct | first_gift | ads_for_usd | ads_against_usd | ads_on_or_after_first_gift_usd | ads_before_first_gift_usd |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| ABUNDANT FUTURE | C00922229 | 2025-10-03..2026-11-30 | 5139101 | 3500000 | 68.11 | 2026-04-13 | 2047139.43 | 2676389.08 | 4517979.1 | 205549.41 |
| COMMONWEALTH TOGETHER PAC | C00933564 | 2026-01-01..2026-11-23 | 2893301 | 500000 | 17.28 | 2026-08-03 | 0 | 2222370.33 | 773690.83 | 1448679.5 |
| DEFENDING OUR VALUES PAC | C00928390 | 2025-07-01..2026-11-23 | 8466067.63 | 7935067.63 | 93.73 | 2025-12-24 | 7042548.18 | 838306.92 | 7880855.1 | 0 |
| JOBS AND DEMOCRACY PAC | C00928374 | 2026-01-01..2026-11-23 | 21025723.37 | 15398985.04 | 73.24 | 2026-02-17 | 17875336.49 | 599445 | 18474781.49 | 0 |
| LATINO VICTORY FUND | C00562777 | 2025-01-01..2026-11-23 | 3625644.55 | 2000000 | 55.16 | 2026-06-04 | 1968550 | 1003950 | 2262500 | 710000 |
| PUBLIC FIRST | C00930503 | 2026-01-01..2026-11-23 | 4910655 | 1000000 | 20.36 | 2026-02-24 | 0 | 0 | 0 | 0 |
| UNIDOSUS ACTION PAC | C00684258 | 2025-01-01..2026-11-23 | 691790.83 | 50000 | 7.23 | 2026-10-27 | 364683.19 | 0 | 152935.93 | 211747.26 |
