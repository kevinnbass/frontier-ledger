# Money asked for and given to the export control bureau

Table `bis-funding-amounts` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One amount for the Bureau of Industry and Security at one step of a fiscal year’s budget.

Note: Requests, proposals, drafts and enacted sums are different things and are not added. Each amount covers all the Bureau’s operations.

- Rows: 6
- CSV: [bis-funding-amounts.csv](bis-funding-amounts.csv)
- Key: `step_id`
- Shown on the site at: `#/analysis/bis-funding-vote`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| step_id | id | Short key for the step. |
| fiscal_year | year | Fiscal year of the money. |
| step | string | Document or stage. |
| status | string | Requested, proposed, draft or enacted. |
| amount_usd | usd | Amount for the Bureau’s operations and administration. |
| bar_label | string | Label used in the picture. |
| quotation | string | Exact words with the amount. |
| source | string | Title of the official document behind the row. |
| source_date | date | Date of that document. Blank for the budget volumes and annual reports, which cover a fiscal year. |
| page | string | PDF page or pages of that document. Blank for a web text or data file. |
| source_url | url | Address of the official document. |
| source_sha256 | id | SHA-256 of the complete document as saved. |

## Rows

All 6 rows.

| step_id | fiscal_year | step | status | amount_usd | bar_label | quotation | source | source_date | page | source_url | source_sha256 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| F1 | 2025 | Enacted for the year before | Enacted | 191000000 | Fiscal 2025 · Enacted | $191,000,000 | Senate Report 119-44 | 2025-07-17 | 14 | https://www.appropriations.senate.gov/wp-content/uploads/media/doc/fy26_cjs_senate_report.pdf | b2147931e0f62e4b7d11c08977cacf3dba57576ef23d69744e6b48c46538f0c7 |
| F2 | 2026 | President’s budget request | Requested | 303000000 | Fiscal 2026 · Requested | $303,000,000, of which $122,000,000 shall remain available until expended | Budget of the U.S. Government, fiscal 2026, Appendix, Commerce |  | 11 | https://www.govinfo.gov/content/pkg/BUDGET-2026-APP/pdf/BUDGET-2026-APP-2-6.pdf | 017c84c4c0c2bf6fee03201775d1abe9ec76fbbf1c9bc8732c3446e38a7f4bb3 |
| F3 | 2026 | Senate Appropriations Committee bill | Proposed | 211000000 | Fiscal 2026 · Proposed | The Committee’s recommendation provides $211,000,000 for the Bureau of Industry and Security [BIS]. | Senate Report 119-44 | 2025-07-17 | 14 | https://www.appropriations.senate.gov/wp-content/uploads/media/doc/fy26_cjs_senate_report.pdf | b2147931e0f62e4b7d11c08977cacf3dba57576ef23d69744e6b48c46538f0c7 |
| F4 | 2026 | Public Law 119-74 | Enacted | 235000000 | Fiscal 2026 · Enacted | $235,000,000, of which $94,000,000 | Public Law 119-74 | 2026-01-23 | 3 | https://www.govinfo.gov/content/pkg/PLAW-119publ74/pdf/PLAW-119publ74.pdf | 932d086758adb86542fe62f0ba7eb936d580907cfbb69e2a4f47d50a11501684 |
| F5 | 2027 | President’s budget request | Requested | 450000000 | Fiscal 2027 · Requested | $450,000,000, of which $180,000,000 shall remain available until expended | Budget of the U.S. Government, fiscal 2027, Appendix, Commerce |  | 11 | https://www.govinfo.gov/content/pkg/BUDGET-2027-APP/pdf/BUDGET-2027-APP-2-6.pdf | a7c7e12eddd33612364194b0e9138b43da42e2894375da02ba315688ef3ab301 |
| F6 | 2027 | Senate Appropriations Committee draft | Draft | 414189000 | Fiscal 2027 · Draft | $414,189,000 | Senate Appropriations Committee draft for fiscal 2027 | 2026-11-12 | 4–5 | https://www.appropriations.senate.gov/wp-content/uploads/media/doc/cjsfy2027.pdf | 1d67ee92bf369543086e8f18368ce65417e1d3301ab0d66981e4c8bb0b43f662 |
