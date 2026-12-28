# Export office reports not found

Table `export-license-gaps` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One yearly report of the export office that this site did not find.

Note: Asked on Dec. 25 and again on Dec. 27, 2026, with the same result. Years before fiscal 2017 were not looked for. The same program opened the reports of the other years.

- Rows: 1
- CSV: [export-license-gaps.csv](export-license-gaps.csv)
- Key: `year`
- Shown on the site at: `#/analysis/export-license-requests-and-waits`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| year | id | Fiscal year whose report this site did not find. |
| label | string | The same in words. |
| asked_url | url | Address asked for. |
| what_happened | string | What this site found there. |
| read_day | date | Day of the request. |

## Rows

All 1 rows.

| year | label | asked_url | what_happened | read_day |
| --- | --- | --- | --- | --- |
| 2024 | Fiscal 2024 | https://www.bis.gov/about-bis/annual-reports | The office’s list, read on Dec. 27, 2026, goes from fiscal 2023 to fiscal 2025. Sen. Elizabeth Warren asked the department for “the 2024 Annual Report” in a letter of July 29, 2026. | 2026-12-27 |
