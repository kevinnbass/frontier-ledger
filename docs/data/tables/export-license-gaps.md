# Export office reports not found

Table `export-license-gaps` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One yearly report of the export office that this site did not find.

Note: Asked on Dec. 25 and again on Dec. 27, 2026, with the same result. Years before fiscal 2017 were not looked for. The same program opened the reports of the other years.

- Rows: 6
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
| chart_requests | integer | Requests of that fiscal year, read by eye from a chart in the report for fiscal 2023. Blank if the chart does not have the year. |
| chart_requests_shown | string | The same as the page shows it. |
| read_day | date | Day of the request. |

## Rows

All 6 rows.

| year | label | asked_url | what_happened | chart_requests | chart_requests_shown | read_day |
| --- | --- | --- | --- | --- | --- | --- |
| 2017 | Fiscal 2017 | https://www.bis.doc.gov/index.php/documents/policy-guidance/2366-bis-annual-report-fy-2017 | The old address leads to the front page of the office’s new site. The report is not on its list. |  | Not found | 2026-12-27 |
| 2018 | Fiscal 2018 | https://www.bis.doc.gov/index.php/documents/pdfs/2401-2018-bis-annual-report/file | The old address leads to the front page of the office’s new site. The report is not on its list. |  | Not found | 2026-12-27 |
| 2019 | Fiscal 2019 | https://www.bis.doc.gov/index.php/documents/pdfs/2540-bis-annual-report-2019/file | The old address leads to the front page of the office’s new site. The report is not on its list. | 33912 | 33,912 | 2026-12-27 |
| 2020 | Fiscal 2020 | https://www.bis.doc.gov/index.php/documents/pdfs/2711-2020-bis-annual-report-final | The old address leads to the front page of the office’s new site. The report is not on its list. | 37474 | 37,474 | 2026-12-27 |
| 2021 | Fiscal 2021 | https://www.bis.doc.gov/index.php/documents/pdfs/3140-annual-report-of-the-bureau-of-industry-and-security-for-fiscal-year-2021/file | The old address leads to the front page of the office’s new site. The report is not on its list. | 40567 | 40,567 | 2026-12-27 |
| 2024 | Fiscal 2024 | https://www.bis.gov/about-bis/annual-reports | The office’s list, read on Dec. 27, 2026, goes from fiscal 2023 to fiscal 2025. Sen. Elizabeth Warren asked the department for “the 2024 Annual Report” in a letter of July 29, 2026. |  | Not found | 2026-12-27 |
