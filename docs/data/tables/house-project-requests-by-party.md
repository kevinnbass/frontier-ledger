# Project requests in the House, by party

Table `house-project-requests-by-party` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One party in one budget year, with its requests for projects of all kinds and for AI projects.

Note: Sums use the consolidated workbooks and their party codes. AI counts are minimums by name. Never add asked_usd and in_bills_usd.

- Rows: 6
- CSV: [house-project-requests-by-party.csv](house-project-requests-by-party.csv)
- Key: `fiscal_year`, `party`
- Shown on the site at: `#/analysis/ai-projects-members-asked-for`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| fiscal_year | id | Budget year, October to September. |
| party | id | Workbook code. Both parties means code B. A row coded R or D can include members of both parties. |
| members | number | Members who asked for at least one project of any kind, delegates included. |
| requests | number | Requests of any kind. |
| asked_usd | usd | Sum asked in all these requests. |
| ai_members | number | Members who asked for a project with AI in its name. |
| ai_requests | number | Requests with AI in the name. Two members can ask for one project. |
| ai_asked_usd | usd | Sum asked in those requests. A project two members asked for counts twice here. |
| projects_in_bills | number | Rows in the consolidated House workbook, including military construction. Blank for 2026. |
| in_bills_usd | usd | Sum in the consolidated House workbook by party code. Blank for 2026. |
| ai_projects_in_bills | number | Consolidated workbook rows matching AI by name. Blank for 2026. |
| ai_in_bills_usd | usd | Sum of those projects. Blank for 2026. |

## Rows

All 6 rows.

| fiscal_year | party | members | requests | asked_usd | ai_members | ai_requests | ai_asked_usd | projects_in_bills | in_bills_usd | ai_projects_in_bills | ai_in_bills_usd |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 2027 | Democrat | 217 | 4251 | 12296746323.15 | 35 | 42 | 69359897.00 | 4052 | 3018830776.90 | 42 | 31907800.00 |
| 2027 | Republican | 183 | 3069 | 15512966922.89 | 12 | 13 | 44847254.00 | 2622 | 4898522151.00 | 12 | 24216000.00 |
| 2027 | Independent | 1 | 20 | 58472431.06 | 0 | 0 | 0.00 | 13 | 12311549.00 | 0 | 0.00 |
| 2027 | Both parties | 0 | 0 | 0.00 | 0 | 0 | 0.00 | 6 | 267993100.00 | 0 | 0.00 |
| 2026 | Democrat | 216 | 3207 | 9338535284.95 | 11 | 12 | 28750000.00 |  |  |  |  |
| 2026 | Republican | 175 | 2207 | 14056324161.69 | 4 | 4 | 15980000.00 |  |  |  |  |
