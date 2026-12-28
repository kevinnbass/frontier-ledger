# Status of the chip export bill

Table `chip-bill-status` of Frontier Ledger. Roster as of 2026-11-26.

One row is: What the official record of the chip export bill S. 6088 showed on the day it was read: before the President, signed, law without a signature or vetoed.

Note: Events after the day in read_on are not in it.

- Rows: 1
- CSV: [chip-bill-status.csv](chip-bill-status.csv)
- Key: `bill`
- Shown on the site at: `#/analysis/chip-bill-words-and-votes`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| bill | id | Number of the bill. |
| presented_on | date | Day the bill was presented to the President. |
| status | string | presented (no signature shown), signed, unsigned (law without a signature) or vetoed. |
| status_day | date | Day of that event. |
| updated_on | date | Day the record itself was last changed, as it prints it. |
| read_on | date | Day this site read the record, in Central time. |
| sentence | string | The sentence on the page, made from status, status_day, updated_on and read_on. |
| source_url | url | Address of the record. |

## Rows

All 1 rows.

| bill | presented_on | status | status_day | updated_on | read_on | sentence | source_url |
| --- | --- | --- | --- | --- | --- | --- | --- |
| S. 6088 | 2026-12-21 | presented | 2026-12-21 | 2026-12-24 | 2026-12-27 | Its official record, last changed on Dec. 24, 2026 and read on Dec. 27, 2026, shows no signature. | https://www.govinfo.gov/bulkdata/BILLSTATUS/119/s/BILLSTATUS-119s6088.xml |
