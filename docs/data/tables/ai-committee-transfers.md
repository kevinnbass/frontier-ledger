# Transfers between AI committees

Table `ai-committee-transfers` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One payment from one listed committee to another, as the receiving committee reported it.

Note: The money is already in the paying committee’s receipts. Adding it to the receiver’s outside money would count it twice. One gift in kind appears only in the receiver’s report.

- Rows: 24
- CSV: [ai-committee-transfers.csv](ai-committee-transfers.csv)
- Key: `transfer_id`
- Shown on the site at: `#/analysis/ai-committees-counted-once`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| from_id | ai-political-committees | committee_id | 24 | 0 |
| to_id | ai-political-committees | committee_id | 24 | 0 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| transfer_id | id | FEC file number and line number in the receiver’s report. |
| from_id | id | FEC ID of the paying committee. |
| from_committee | string | Name of the paying committee. |
| to_id | id | FEC ID of the receiving committee. |
| to_committee | string | Name of the receiving committee. |
| date | date | Date the receiver reported. |
| amount_usd | usd | Amount the receiver reported. |
| in_kind | boolean | Whether the receiver reported it as a gift in kind. |
| in_payer_report | boolean | Whether the paying committee reported the same date and amount. |
| receiver_filing_url | url | The receiver’s report. |
| payer_filing_url | url | The payer’s report. Blank when it does not list the transfer. |

## Rows

All 24 rows.

| transfer_id | from_id | from_committee | to_id | to_committee | date | amount_usd | in_kind | in_payer_report | receiver_filing_url | payer_filing_url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1939888:4 | C00916114 | Leading the Future | C00916692 | American Mission | 2025-12-15 | 5000000.00 | false | true | https://docquery.fec.gov/dcdev/posted/1939888.fec | https://docquery.fec.gov/dcdev/posted/1939734.fec |
| 1939862:4 | C00916114 | Leading the Future | C00923417 | Think Big | 2025-12-15 | 5000000.00 | false | true | https://docquery.fec.gov/dcdev/posted/1939862.fec | https://docquery.fec.gov/dcdev/posted/1939734.fec |
| 2020738:5 | C00930503 | Public First | C00928374 | Jobs and Democracy PAC | 2026-02-11 | 100000.00 | false | true | https://docquery.fec.gov/dcdev/posted/2020738.fec | https://docquery.fec.gov/dcdev/posted/2020829.fec |
| 2007298:7 | C00930503 | Public First | C00928390 | Defending Our Values PAC | 2026-02-11 | 300000.00 | false | true | https://docquery.fec.gov/dcdev/posted/2007298.fec | https://docquery.fec.gov/dcdev/posted/2020829.fec |
| 2020738:6 | C00930503 | Public First | C00928374 | Jobs and Democracy PAC | 2026-02-17 | 40000.00 | false | true | https://docquery.fec.gov/dcdev/posted/2020738.fec | https://docquery.fec.gov/dcdev/posted/2020829.fec |
| 2020738:11 | C00930503 | Public First | C00928374 | Jobs and Democracy PAC | 2026-02-19 | 9000.00 | true | false | https://docquery.fec.gov/dcdev/posted/2020738.fec |  |
| 1954867:3 | C00916114 | Leading the Future | C00916692 | American Mission | 2026-02-24 | 5000000.00 | false | true | https://docquery.fec.gov/dcdev/posted/1954867.fec | https://docquery.fec.gov/dcdev/posted/1963186.fec |
| 1970692:3 | C00916114 | Leading the Future | C00923417 | Think Big | 2026-02-24 | 5000000.00 | false | true | https://docquery.fec.gov/dcdev/posted/1970692.fec | https://docquery.fec.gov/dcdev/posted/1963186.fec |
| 2020738:7 | C00930503 | Public First | C00928374 | Jobs and Democracy PAC | 2026-03-04 | 500000.00 | false | true | https://docquery.fec.gov/dcdev/posted/2020738.fec | https://docquery.fec.gov/dcdev/posted/2020829.fec |
| 2020738:8 | C00930503 | Public First | C00928374 | Jobs and Democracy PAC | 2026-03-05 | 100000.00 | false | true | https://docquery.fec.gov/dcdev/posted/2020738.fec | https://docquery.fec.gov/dcdev/posted/2020829.fec |
| 1985777:3 | C00916114 | Leading the Future | C00916692 | American Mission | 2026-05-19 | 5000000.00 | false | true | https://docquery.fec.gov/dcdev/posted/1985777.fec | https://docquery.fec.gov/dcdev/posted/1993396.fec |
| 1986310:3 | C00916114 | Leading the Future | C00923417 | Think Big | 2026-05-19 | 5000000.00 | false | true | https://docquery.fec.gov/dcdev/posted/1986310.fec | https://docquery.fec.gov/dcdev/posted/1993396.fec |
| 2056808:6 | C00930503 | Public First | C00928374 | Jobs and Democracy PAC | 2026-05-22 | 750000.00 | false | true | https://docquery.fec.gov/dcdev/posted/2056808.fec | https://docquery.fec.gov/dcdev/posted/2020830.fec |
| 2056808:7 | C00930503 | Public First | C00928374 | Jobs and Democracy PAC | 2026-05-26 | 150000.00 | false | true | https://docquery.fec.gov/dcdev/posted/2056808.fec | https://docquery.fec.gov/dcdev/posted/2020830.fec |
| 2056808:8 | C00930503 | Public First | C00928374 | Jobs and Democracy PAC | 2026-06-03 | 400000.00 | false | true | https://docquery.fec.gov/dcdev/posted/2056808.fec | https://docquery.fec.gov/dcdev/posted/2020830.fec |
| 2000718:3 | C00916114 | Leading the Future | C00916692 | American Mission | 2026-06-08 | 5000000.00 | false | true | https://docquery.fec.gov/dcdev/posted/2000718.fec | https://docquery.fec.gov/dcdev/posted/1993396.fec |
| 2047623:3 | C00916114 | Leading the Future | C00923417 | Think Big | 2026-06-08 | 5000000.00 | false | true | https://docquery.fec.gov/dcdev/posted/2047623.fec | https://docquery.fec.gov/dcdev/posted/1993396.fec |
| 2056821:3 | C00930503 | Public First | C00928374 | Jobs and Democracy PAC | 2026-06-12 | 2000000.00 | false | true | https://docquery.fec.gov/dcdev/posted/2056821.fec | https://docquery.fec.gov/dcdev/posted/2020830.fec |
| 2014406:3 | C00916114 | Leading the Future | C00916692 | American Mission | 2026-08-03 | 2500000.00 | false | true | https://docquery.fec.gov/dcdev/posted/2014406.fec | https://docquery.fec.gov/dcdev/posted/2022785.fec |
| 2014935:3 | C00916114 | Leading the Future | C00923417 | Think Big | 2026-08-03 | 2500000.00 | false | true | https://docquery.fec.gov/dcdev/posted/2014935.fec | https://docquery.fec.gov/dcdev/posted/2022785.fec |
| 2033002:3 | C00916114 | Leading the Future | C00923417 | Think Big | 2026-09-14 | 2000000.00 | false | true | https://docquery.fec.gov/dcdev/posted/2033002.fec | https://docquery.fec.gov/dcdev/posted/2022785.fec |
| 2056692:5 | C00930503 | Public First | C00928374 | Jobs and Democracy PAC | 2026-10-21 | 100000.00 | false | true | https://docquery.fec.gov/dcdev/posted/2056692.fec | https://docquery.fec.gov/dcdev/posted/2056871.fec |
| 2056692:6 | C00930503 | Public First | C00928374 | Jobs and Democracy PAC | 2026-10-26 | 90000.00 | false | true | https://docquery.fec.gov/dcdev/posted/2056692.fec | https://docquery.fec.gov/dcdev/posted/2056871.fec |
| 2056666:3 | C00930503 | Public First | C00928390 | Defending Our Values PAC | 2026-10-26 | 60000.00 | false | true | https://docquery.fec.gov/dcdev/posted/2056666.fec | https://docquery.fec.gov/dcdev/posted/2056871.fec |
