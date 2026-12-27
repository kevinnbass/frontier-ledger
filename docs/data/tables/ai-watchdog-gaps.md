# Watchdog sites that refused

Table `ai-watchdog-gaps` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One official site that refused this site’s program.

Note: Asked on Dec. 24, 2026. The same program opened the other sites.

- Rows: 10
- CSV: [ai-watchdog-gaps.csv](ai-watchdog-gaps.csv)
- Key: `site`
- Shown on the site at: `#/analysis/watchdog-reports-on-ai`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| site | id | Address of the site that refused. |
| watchdog | string | Whose site it is. |
| answer | string | Code of the refusal. |
| asked_url | url | Address asked for. |
| missing | string | What this page lacks for that reason. |
| read_day | date | Day of the request. |

## Rows

All 10 rows.

| site | watchdog | answer | asked_url | missing | read_day |
| --- | --- | --- | --- | --- | --- |
| gao.gov | Government Accountability Office | 403 | https://www.gao.gov/products/gao-21-519sp | The state of each GAO recommendation as printed today, and several GAO reports, most of them from before December 2024. | 2026-12-24 |
| oversight.gov | All inspectors general | 406 | https://www.oversight.gov/reports/federal?search_api_fulltext=facial+recognition | The joint list of inspector general reports and open recommendations. | 2026-12-24 |
| oig.doc.gov | Commerce inspector general | 403 | https://www.oig.doc.gov/OIGPublications/OIG-24-036-A_Final%20Report%20on%20BIS%20China%20MCF%20Strategy.pdf | Reports on the office that enforces the chip export rules, one of them of September 2024 on China. | 2026-12-24 |
| dodig.mil | Defense inspector general | 403 | https://www.dodig.mil/reports.html/ | Reports on the Defense Department’s management of AI. | 2026-12-24 |
| media.defense.gov | Defense inspector general | 403 | https://media.defense.gov/2024/Nov/18/2003585216/-1/-1/1/DODIG-2025-039_REDACTED.PDF | The files of those reports. | 2026-12-24 |
| stateoig.gov | State inspector general | 403 | https://www.stateoig.gov/reports | Reports and their open recommendations. | 2026-12-24 |
| dni.gov | Intelligence community inspector general | 403 | https://www.dni.gov/index.php/who-we-are/organizations/icig/icig-related-menus/icig-related-links/unclassified-ic-ig-reports | Unclassified reports. | 2026-12-24 |
| uspsoig.gov | Postal Service inspector general | 406 | https://www.uspsoig.gov/reports | Reports. | 2026-12-24 |
| usdaoig.oversight.gov | Agriculture inspector general | 406 | https://usdaoig.oversight.gov/reports/inspection-evaluation/cybersecurity-artificial-intelligence-technology-usda | A report on the security of AI at the department. | 2026-12-24 |
| oig.ed.gov | Education inspector general | 406 | https://oig.ed.gov/reports | Reports. | 2026-12-24 |
