# Watchdog recommendations on AI still open

Table `ai-watchdog-follow-up` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One department, or the 19 agencies of one report together, with the recommendations whose later state could be read.

Note: Dates differ. For the 19 agencies, 22 of 35 have uncertain status. An item off a list may still be open. The 19 agencies include some of the departments below; the recommendations are different ones.

- Rows: 6
- CSV: [ai-watchdog-follow-up.csv](ai-watchdog-follow-up.csv)
- Key: `group_id`
- Shown on the site at: `#/analysis/watchdog-reports-on-ai`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| group_id | id | Short name of the group. |
| told | string | Department, or agencies together. |
| reports | integer | Reports with a later state. |
| followed | integer | Recommendations in them. |
| still_open | integer | Listed open, except for the 19 agencies where 31 were unimplemented, nine confirmed open and 22 uncertain. |
| no_longer_open | integer | Implemented or off the list. Absence alone does not prove closure. For the 19 agencies, counts four implemented. |
| oldest_open_report | date | Day of the oldest report with an open recommendation. Blank if the list shows no open item. |
| state_day | date | List date or, at Veterans Affairs, day checked. |
| state_day_in_words | string | The same in words. |
| oldest_open_in_words | string | Day of the oldest report with an open one, in words. |
| state_url | url | Where the state is printed; for Veterans Affairs, one of the pages. |
| watchdog | string | Office that printed the state. |

## Rows

All 6 rows.

| group_id | told | reports | followed | still_open | no_longer_open | oldest_open_report | state_day | state_day_in_words | oldest_open_in_words | state_url | watchdog |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| nineteen | 19 agencies together | 1 | 35 | 31 | 4 | 2023-12-12 | 2025-07-31 | July 2025 | Dec. 12, 2023 | https://files.gao.gov/reports/GAO-25-107933/index.html | Government Accountability Office |
| homeland | Homeland Security | 8 | 50 | 34 | 16 | 2021-05-17 | 2026-03-31 | March 31, 2026 | May 17, 2021 | https://www.oig.dhs.gov/sites/default/files/assets/SAR/2026/oig-sar-oct25-mar26.pdf | Homeland Security inspector general |
| veterans | Veterans Affairs | 4 | 12 | 4 | 8 | 2026-04-30 | 2026-12-24 | Dec. 24, 2026 | April 30, 2026 | https://www.vaoig.gov/reports/review/improvements-needed-vbas-claims-automation-project | Veterans Affairs inspector general |
| treasury | Treasury (IRS) | 2 | 5 | 0 | 5 |  | 2026-09-30 | Sept. 30, 2026 | Off list | https://www.tigta.gov/sites/default/files/100/TIGTA_Semiannual_Report_to_Congress_FALL_2026_508.pdf | Treasury inspector general for taxes |
| justice | Justice | 1 | 5 | 1 | 4 | 2024-12-18 | 2026-08-31 | Aug. 31, 2026 | Dec. 18, 2024 | https://oig.justice.gov/reports/audit-deas-and-fbis-efforts-integrate-artificial-intelligence-and-other-emerging-technology | Justice inspector general |
| nasa | NASA | 1 | 4 | 0 | 4 |  | 2026-11-15 | Nov. 15, 2026 | Off list | https://oig.nasa.gov/wp-content/uploads/2026/11/or-11-26.pdf | NASA inspector general |
