# Copyright suits against AI companies by court

Table `ai-copyright-courts` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One federal district court, with its copyright suits against AI companies and the newest docket entry seen.

Note: Entries that nobody has copied to CourtListener are missing.

- Rows: 16
- CSV: [ai-copyright-courts.csv](ai-copyright-courts.csv)
- Key: `court`
- Shown on the site at: `#/analysis/copyright-suits-against-ai-companies`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| court | id | Federal district court. |
| suits | integer | Suits, each counted. |
| pending | integer | Suits that are open or joined with another. |
| read_day | date | Day its dockets were read. |
| newest_entry | date | Newest docket entry seen in any of its suits. |
| oldest_entry_pending | date | Among its pending suits, the one quiet for longest: day of its newest entry. Blank if none is pending. |

## Rows

All 16 rows.

| court | suits | pending | read_day | newest_entry | oldest_entry_pending |
| --- | --- | --- | --- | --- | --- |
| Northern California | 89 | 80 | 2026-12-26 | 2026-12-24 | 2026-09-17 |
| Southern New York | 49 | 48 | 2026-12-26 | 2026-12-23 | 2026-07-30 |
| Central California | 11 | 10 | 2026-12-26 | 2026-12-23 | 2026-12-01 |
| Massachusetts | 5 | 4 | 2026-12-26 | 2026-12-23 | 2026-11-19 |
| Northern Illinois | 4 | 4 | 2026-12-26 | 2026-12-18 | 2026-07-27 |
| Delaware | 3 | 2 | 2026-12-26 | 2026-12-23 | 2026-12-18 |
| Western Washington | 2 | 2 | 2026-12-26 | 2026-12-08 | 2026-11-20 |
| Eastern Michigan | 1 | 0 | 2026-12-26 | 2025-11-24 |  |
| Eastern New York | 1 | 1 | 2026-12-26 | 2026-12-01 | 2026-12-01 |
| Eastern Virginia | 1 | 0 | 2026-12-26 | 2026-07-23 |  |
| Montana | 1 | 1 | 2026-12-26 | 2026-12-22 | 2026-12-22 |
| South Carolina | 1 | 1 | 2026-12-26 | 2026-11-30 | 2026-11-30 |
| Southern Iowa | 1 | 1 | 2026-12-26 | 2026-12-11 | 2026-12-11 |
| Southern Mississippi | 1 | 1 | 2026-12-26 | 2026-12-09 |  |
| Utah | 1 | 0 | 2026-12-26 | 2026-05-01 |  |
| Western North Carolina | 1 | 0 | 2026-12-26 | 2026-05-13 |  |
