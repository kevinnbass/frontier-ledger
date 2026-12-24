# Lines first filed with Anthropic, amended

Table `first-filed-then-amended` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One contribution that named Anthropic as employer only in the first version of a report, from the study's BK1 entry.

Note: The contributions ledger and the study's Anthropic-only category totals retain these 12 lines ($56,500) as first filed. The giving-by-employer comparison uses the amended reports and excludes these lines. Neither amendment explains the changes.

- Rows: 12
- CSV: [first-filed-then-amended.csv](first-filed-then-amended.csv)
- Key: `record_key`
- Shown on the site at: `#/member/banks`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| record_key | contributions | record_key | 12 | 0 |
| bioguide | members | bioguide | 12 | 0 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| record_key | id | Unique key linking the first-filed entry to contributions.record_key. The employer comparison omits it. |
| bioguide | id | The member's Bioguide ID; joins members.bioguide. |
| member | string | The member's name as the site shows it. |
| contributor | string | The giver's name as the site shows it on the ledger row. |
| committee | string | The committee that filed both reports, as its filings name it. |
| committee_id | id | FEC ID of that committee. |
| date | date | Date of the gift, the same in both reports. |
| amount_usd | usd | Amount of the gift, the same in both reports. |
| occupation | string | Occupation as both reports print it. |
| first_filed_report | id | FEC file number of the report as first filed. |
| first_filed_received | date | Day the FEC received the report as first filed (the gifts study's record, filed_day). |
| employer_first_filed | string | Employer as the report first filed prints it. |
| amended_report | id | FEC file number of the amended report. |
| amended_received | date | Day the FEC received the amended report. |
| employer_amended | string | Employer as the amended report prints it. |
| giver_date_amount_occupation_unchanged | string | yes when the giver's name, the date, the amount and the occupation read the same in both reports, else no. |
| other_fields_unchanged | string | yes when every field of the line but the employer reads the same in both reports, else no. |

## Rows

All 12 rows.

| record_key | bioguide | member | contributor | committee | committee_id | date | amount_usd | occupation | first_filed_report | first_filed_received | employer_first_filed | amended_report | amended_received | employer_amended | giver_date_amount_occupation_unchanged | other_fields_unchanged |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| e-B001299-3 | B001299 | Jim Banks | BRICKEN, TRENTON | BANKS FOR SENATE | C00577999 | 2026-04-09 | 3500.00 | RESEARCHER | 1994865 | 2026-07-15 | ANTHROPIC | 2011599 | 2026-09-11 | INFORMATION REQUESTED | yes | yes |
| e-B001299-4 | B001299 | Jim Banks | BRICKEN, TRENTON | BANKS FOR SENATE | C00577999 | 2026-04-09 | 3500.00 | RESEARCHER | 1994865 | 2026-07-15 | ANTHROPIC | 2011599 | 2026-09-11 | INFORMATION REQUESTED | yes | yes |
| e-B001299-5 | B001299 | Jim Banks | DANIEL, ZIEGLER | BANKS FOR SENATE | C00577999 | 2026-04-09 | 3500.00 | MACHINE LEARNING RESEARCHER | 1994865 | 2026-07-15 | ANTHROPIC PBC | 2011599 | 2026-09-11 | INFORMATION REQUESTED | yes | yes |
| e-B001299-6 | B001299 | Jim Banks | DANIEL, ZIEGLER | BANKS FOR SENATE | C00577999 | 2026-04-09 | 3500.00 | MACHINE LEARNING RESEARCHER | 1994865 | 2026-07-15 | ANTHROPIC PBC | 2011599 | 2026-09-11 | INFORMATION REQUESTED | yes | yes |
| e-B001299-7 | B001299 | Jim Banks | CHEN, BRIAN | BANKS FOR SENATE | C00577999 | 2026-04-10 | 3500.00 | RESEARCH ENGINEER | 1994865 | 2026-07-15 | ANTHROPIC | 2011599 | 2026-09-11 | INFORMATION REQUESTED | yes | yes |
| e-B001299-8 | B001299 | Jim Banks | LOFGREN, PETER | BANKS FOR SENATE | C00577999 | 2026-04-16 | 3500.00 | TECHNICAL STAFF | 1994865 | 2026-07-15 | ANTHROPIC | 2011599 | 2026-09-11 | INFORMATION REQUESTED | yes | yes |
| e-B001299-9 | B001299 | Jim Banks | LOFGREN, PETER | BANKS FOR SENATE | C00577999 | 2026-04-16 | 3500.00 | TECHNICAL STAFF | 1994865 | 2026-07-15 | ANTHROPIC | 2011599 | 2026-09-11 | INFORMATION REQUESTED | yes | yes |
| e-B001299-10 | B001299 | Jim Banks | LEIKE, JAN | BANKS FOR SENATE | C00577999 | 2026-04-17 | 3500.00 | MEMBER OF TECHNICAL STAFF | 1994865 | 2026-07-15 | ANTHROPIC | 2011599 | 2026-09-11 | INFORMATION REQUESTED | yes | yes |
| e-B001299-11 | B001299 | Jim Banks | LEIKE, JAN | BANKS FOR SENATE | C00577999 | 2026-04-17 | 3500.00 | MEMBER OF TECHNICAL STAFF | 1994865 | 2026-07-15 | ANTHROPIC | 2011599 | 2026-09-11 | INFORMATION REQUESTED | yes | yes |
| e-B001299-12 | B001299 | Jim Banks | EVANS, MONTY | BANKS VICTORY FUND | C00734913 | 2026-06-21 | 9000.00 | MEMBER OF TECHNICAL STAFF | 1994622 | 2026-07-15 | ANTHROPIC PBC | 2011598 | 2026-09-11 | INFORMATION REQUESTED | yes | yes |
| e-B001299-13 | B001299 | Jim Banks | EHRLICH, JACOB | BANKS VICTORY FUND | C00734913 | 2026-06-23 | 8000.00 | MTS | 1994622 | 2026-07-15 | ANTHROPIC | 2011598 | 2026-09-11 | INFORMATION REQUESTED | yes | yes |
| e-B001299-14 | B001299 | Jim Banks | LOFGREN, PETER | BANKS VICTORY FUND | C00734913 | 2026-06-23 | 8000.00 | TECHNICAL STAFF | 1994622 | 2026-07-15 | ANTHROPIC | 2011598 | 2026-09-11 | INFORMATION REQUESTED | yes | yes |
