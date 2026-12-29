# AI tools of high impact, by agency

Table `high-impact-ai-by-agency` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One agency that lists, or listed, entries marked deployed and high-impact, with how many have the five checks done.

Note: budget_in_use counts the same agency in an older file. Never add it to in_use.

- Rows: 12
- CSV: [high-impact-ai-by-agency.csv](high-impact-ai-by-agency.csv)
- Key: `agency`
- Shown on the site at: `#/analysis/high-impact-ai-tools`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| agency | string | Name of the agency. |
| agency_code | id | Short code of the agency in the budget office’s file. |
| list_day | date | List date where given, Justice file modification date or date the budget office retrieved the copy it supplies. |
| list_source | string | Agency’s own list, or the budget office’s copy where the agency’s site refused. |
| entries | integer | All AI uses in that list, at every stage. At least 63 marked deployed were first presumed to be of high impact, then ruled out; in the budget office’s file 426 have no answer on it. |
| in_use | integer | Entries marked as marked deployed and of high impact. Since the January lists, five entries of Homeland Security left this group and two joined; four of Veterans Affairs left. |
| all_five | integer | Of these, entries with yes to the five checks that apply to every entry. |
| some_done | integer | Entries with yes to one to four of the five. |
| none_yet | integer | Entries with an answer but no yes to any of the five. |
| no_answer | integer | Entries with no answer to any of the eight questions. |
| budget_in_use | integer | Entries marked deployed and of high impact in the budget office’s joined file, in its version of May 14, 2026. |
| budget_all_five | integer | Of these, entries with yes to all five in that file. |
| budget_no_answer | integer | Of these, entries with no answer in that file. |
| list_url | url | The list, as posted on Dec. 24, 2026. |

## Rows

All 12 rows.

| agency | agency_code | list_day | list_source | entries | in_use | all_five | some_done | none_yet | no_answer | budget_in_use | budget_all_five | budget_no_answer | list_url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Department of Veterans Affairs | VA | 2026-04-03 | Agency’s own list | 367 | 90 | 90 | 0 | 0 | 0 | 94 | 0 | 94 | https://department.va.gov/ai/wp-content/uploads/sites/26/2026/04/VA-AI-Use-Case-Inventory-2025-Web-Compliance-Updates.xlsx |
| Department of Justice | DOJ | 2026-01-28 | Agency’s own list | 314 | 73 | 0 | 0 | 73 | 0 | 73 | 0 | 0 | https://www.justice.gov/media/1426076/dl?inline |
| Department of Homeland Security | DHS | 2026-06-12 | Agency’s own list | 235 | 35 | 35 | 0 | 0 | 0 | 38 | 26 | 0 | https://www.dhs.gov/sites/default/files/2026-07/26_0612_mgmt_cx_2025-june-update-dhs-ai-use-case-inventory.xlsx |
| Social Security Administration | SSA | 2026-02-17 | Budget office’s copy | 33 | 8 | 7 | 0 | 1 | 0 | 8 | 7 | 0 | https://github.com/ombegov/2025-Federal-Agency-AI-Use-Case-Inventory/blob/06c7ebeef5b376524211042bd9673b2a7fefd3e3/Data/2025_individually_reported_AI_use_cases.csv |
| Department of State | STATE | 2026-02-17 | Budget office’s copy | 60 | 2 | 0 | 2 | 0 | 0 | 2 | 0 | 0 | https://github.com/ombegov/2025-Federal-Agency-AI-Use-Case-Inventory/blob/06c7ebeef5b376524211042bd9673b2a7fefd3e3/Data/2025_individually_reported_AI_use_cases.csv |
| Department of Agriculture | USDA |  | Agency’s own list | 162 | 1 | 0 | 1 | 0 | 0 | 1 | 0 | 0 | https://www.usda.gov/sites/default/files/documents/usda-ai-use-case-inventory.csv |
| Department of Labor | DOL | 2026-04-13 | Budget office’s copy | 41 | 1 | 0 | 1 | 0 | 0 | 1 | 0 | 0 | https://github.com/ombegov/2025-Federal-Agency-AI-Use-Case-Inventory/blob/06c7ebeef5b376524211042bd9673b2a7fefd3e3/Data/2025_individually_reported_AI_use_cases.csv |
| Environmental Protection Agency | EPA | 2026-05-04 | Agency’s own list | 26 | 1 | 0 | 1 | 0 | 0 | 1 | 0 | 0 | https://www.epa.gov/system/files/other-files/2026-01/epas-2025-ai-use-cases-all-use-cases.csv |
| Federal Deposit Insurance Corporation | FDIC | 2026-04-13 | Budget office’s copy | 50 | 1 | 0 | 0 | 0 | 1 | 1 | 0 | 1 | https://github.com/ombegov/2025-Federal-Agency-AI-Use-Case-Inventory/blob/06c7ebeef5b376524211042bd9673b2a7fefd3e3/Data/2025_individually_reported_AI_use_cases.csv |
| National Aeronautics and Space Administration | NASA | 2026-05-14 | Agency’s own list | 412 | 1 | 0 | 1 | 0 | 0 | 1 | 0 | 1 | https://www.nasa.gov/wp-content/uploads/2023/09/omb-individual-use-case-report-publishable-20260513.xlsx?emrc=6b2ce058d720e |
| Department of Energy | DOE | 2026-04-03 | Agency’s own list | 340 | 0 | 0 | 0 | 0 | 0 | 2 | 0 | 0 | https://www.energy.gov/sites/default/files/2026-04/DOE%202025%20AI%20Use%20Case%20Inventory_PublicReportingV2.xlsx |
| National Credit Union Administration | NCUA |  | Agency’s own list | 3 | 0 | 0 | 0 | 0 | 0 | 5 | 0 | 5 | https://ncua.gov/files/artificial-intelligence/individual-ncua-ai-use-case-inventory.csv |
