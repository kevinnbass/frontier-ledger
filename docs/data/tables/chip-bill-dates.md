# Dates in the Chip Security Act’s path

Table `chip-bill-dates` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One dated step for S. 1705, a related House bill or the export controls hearing.

Note: A date beside a date states no cause. The defense bill holds a different provision with the same name.

- Rows: 5
- CSV: [chip-bill-dates.csv](chip-bill-dates.csv)
- Key: `event_id`
- Shown on the site at: `#/analysis/chip-bill-in-committee`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| congress,bill | ai-bills | congress,bill | 3 | 1 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| event_id | id | Short key for the event. |
| date | date | Date of the event. |
| date_label | string | That date as printed. |
| event | string | What happened on that date. |
| congress | integer | Congress. Blank for the hearing. |
| bill | string | Bill number. Blank for the hearing. |
| quotation | string | Exact words of the official action. |
| source | string | Title of the official document behind the row. |
| source_url | url | Address of the official document. |
| source_sha256 | id | SHA-256 of the complete document as saved. |

## Rows

All 5 rows.

| event_id | date | date_label | event | congress | bill | quotation | source | source_url | source_sha256 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| D1 | 2025-05-08 | May 8, 2025 | The Senate sent the bill to the Banking Committee | 119 | S. 1705 | Read twice and referred to the Committee on Banking, Housing, and Urban Affairs. | S. 1705 status file | https://www.govinfo.gov/bulkdata/BILLSTATUS/119/s/BILLSTATUS-119s1705.xml | 22a4d021ce5711dbeae8fd3095e114f0cddc739ebee064dcafe4bfdd1dd8698c |
| D2 | 2026-03-26 | March 26, 2026 | House Foreign Affairs voted 42 to 0 to report a rewritten version of the House bill | 119 | H.R. 3447 | Ordered to be Reported in the Nature of a Substitute by the Yeas and Nays: 42 - 0. | H.R. 3447 status file | https://www.govinfo.gov/bulkdata/BILLSTATUS/119/hr/BILLSTATUS-119hr3447.xml | 5fa06cfe520f15edfe0ca28e57b95375233e53ddad5dbe932757ecb2b860bcd6 |
| D3 | 2026-11-17 | Nov. 17, 2026 | The Senate bill file was last updated. It lists no action after the referral | 119 | S. 1705 |  | S. 1705 status file | https://www.govinfo.gov/bulkdata/BILLSTATUS/119/s/BILLSTATUS-119s1705.xml | 22a4d021ce5711dbeae8fd3095e114f0cddc739ebee064dcafe4bfdd1dd8698c |
| D4 | 2026-12-16 | Dec. 16, 2026 | A House motion to pass the defense bill, which holds a different provision of the same name, failed 205 to 216 | 119 | H.R. 11244 | On motion to suspend the rules and pass the bill Failed by the Yeas and Nays: (2/3 required): 205 - 216 (Roll no. 366). | H.R. 11244 status file | https://www.govinfo.gov/bulkdata/BILLSTATUS/119/hr/BILLSTATUS-119hr11244.xml | d2e1175d625207dac2b090d3529416d607a44b53e588f86d4b552541df90645e |
| D5 | 2026-12-17 | Dec. 17, 2026 | The Commerce Secretary testified before the Banking Committee on export controls |  |  |  | Senate Banking Committee hearing, Dec. 17, 2026 | https://www.banking.senate.gov/hearings/oversight-of-u-s-export-controls | 5c5c30bd1374a6ee977c66588d9a8ccca41491c7e05f8924e493a177488d1968 |
