# What the AI political committees had left

Table `ai-committee-cash` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One AI political committee, with what it took in, paid out and held after the 2026 election.

Note: Cash on November 23, 2026. Receipts include transfers between the committees.

- Rows: 11
- CSV: [ai-committee-cash.csv](ai-committee-cash.csv)
- Key: `committee_id`
- Shown on the site at: `#/analysis/what-the-ai-super-pacs-have-left`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| committee_id | id | Number of the committee at the Federal Election Commission. |
| committee | string | Name of the committee. |
| money_group | string | Group by money and registration, as in the table of AI political committees. |
| committee_type | string | Super PAC or hybrid PAC. |
| first_day | date | First day of the first report counted. |
| start_usd | usd | Cash at the start of that report. |
| received_usd | usd | All receipts through November 23, 2026, transfers, refunds and interest included. |
| from_listed_usd | usd | Of that, from other committees of this table, one gift in kind of $9,000 included. |
| paid_out_usd | usd | All payments through November 23, 2026. |
| to_listed_usd | usd | Of that, to other committees of this table. The $9,000 in kind stands with the committee that entered it. |
| held_usd | usd | Cash on November 23, 2026. |
| held_day | date | Day of that cash. |
| owed_usd | usd | Debts the committee reported on that day. |
| independent_usd | usd | Spending for or against candidates, as the reports total it. |
| latest_day | date | Last day of the newest report. |
| latest_held_usd | usd | Cash on that last day. |
| google_usd | usd | Spending in the committee’s name in Google’s political ads report. A different measure from the reports. |
| reports | integer | Reports counted, each in its newest version. |
| note | string | Donations of $100,000 or more to groups outside this table that are not federal committees. |
| report_url | url | The report through November 23, 2026. |

## Rows

All 11 rows.

| committee_id | committee | money_group | committee_type | first_day | start_usd | received_usd | from_listed_usd | paid_out_usd | to_listed_usd | held_usd | held_day | owed_usd | independent_usd | latest_day | latest_held_usd | google_usd | reports | note | report_url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| C00916114 | Leading the Future | Leading the Future group | Super PAC | 2025-08-15 | 0.00 | 76021919.08 | 0.00 | 52275749.76 | 47000000.00 | 23746169.32 | 2026-11-23 | 0.00 | 0.00 | 2026-11-23 | 23746169.32 | 0 | 6 | Gave $500,000 to BUILD AMERICAN AI on 2025-10-09; Gave $3,000,000 to AMERICAN MISSION FLORIDA on 2026-03-04 | https://docquery.fec.gov/dcdev/posted/2057215.fec |
| C00923417 | Think Big | Leading the Future group | Super PAC | 2025-10-15 | 0.00 | 25027804.81 | 24500000.00 | 24154724.48 | 0.00 | 873080.33 | 2026-11-23 | 0.00 | 18787298.15 | 2026-11-23 | 873080.33 | 1083500 | 11 |  | https://docquery.fec.gov/dcdev/posted/2054694.fec |
| C00916692 | American Mission | Leading the Future group | Super PAC | 2025-08-20 | 0.00 | 23984491.65 | 22500000.00 | 19673469.02 | 0.00 | 4311022.63 | 2026-11-23 | 0.00 | 16313398.24 | 2026-11-23 | 4311022.63 | 1176300 | 12 |  | https://docquery.fec.gov/dcdev/posted/2057223.fec |
| C00930503 | Public First | Public First group | Super PAC | 2026-01-01 | 0.00 | 4910655.00 | 0.00 | 4694825.78 | 4590000.00 | 215829.22 | 2026-11-23 | 0.00 | 0.00 | 2026-11-23 | 215829.22 | 40400 | 4 |  | https://docquery.fec.gov/dcdev/posted/2056871.fec |
| C00928374 | Jobs and Democracy PAC | Public First group | Super PAC | 2026-01-01 | 0.00 | 21025723.37 | 4239000.00 | 20970375.72 | 9000.00 | 55347.65 | 2026-11-23 | 0.00 | 18474781.49 | 2026-11-23 | 55347.65 | 463600 | 5 |  | https://docquery.fec.gov/dcdev/posted/2056692.fec |
| C00928390 | Defending Our Values PAC | Public First group | Super PAC | 2025-07-01 | 0.00 | 8466067.63 | 360000.00 | 8414202.58 | 0.00 | 51865.05 | 2026-11-23 | 0.00 | 7880855.10 | 2026-11-23 | 51865.05 | 444200 | 10 |  | https://docquery.fec.gov/dcdev/posted/2056666.fec |
| C00922229 | Abundant Future | Other committees | Super PAC | 2025-10-03 | 0.00 | 5139101.00 | 0.00 | 5131018.95 | 0.00 | 8082.05 | 2026-11-23 | 0.00 | 4723398.51 | 2026-11-30 | 0.00 | 175200 | 8 |  | https://docquery.fec.gov/dcdev/posted/2058705.fec |
| C00949487 | Guardrails Alliance | Other committees | Super PAC | 2026-05-04 | 0.00 | 4273688.24 | 0.00 | 4008235.77 | 0.00 | 265452.47 | 2026-11-23 | 0.00 | 3635305.44 | 2026-11-23 | 265452.47 | 666300 | 4 |  | https://docquery.fec.gov/dcdev/posted/2054475.fec |
| C00960328 | Building the Future | Other committees | Super PAC | 2026-08-30 | 0.00 | 4000000.00 | 0.00 | 3994252.22 | 0.00 | 5747.78 | 2026-11-23 | 0.00 | 2510605.56 | 2026-11-23 | 5747.78 | 165200 | 2 |  | https://docquery.fec.gov/dcdev/posted/2057217.fec |
| C00562777 | Latino Victory Fund | Other committees | Hybrid PAC | 2025-01-01 | 749890.21 | 3625644.55 | 0.00 | 3645643.15 | 0.00 | 729891.61 | 2026-11-23 | 0.00 | 2972500.00 | 2026-11-23 | 729891.61 | 517000 | 23 |  | https://docquery.fec.gov/dcdev/posted/2058750.fec |
| C00946855 | Humanity Above AI PAC | Other committees | Hybrid PAC | 2026-04-01 | 0.00 | 21380.60 | 0.00 | 10323.06 | 0.00 | 11057.54 | 2026-11-23 | 223.00 | 0.00 | 2026-11-23 | 11057.54 | 0 | 3 |  | https://docquery.fec.gov/dcdev/posted/2053269.fec |
