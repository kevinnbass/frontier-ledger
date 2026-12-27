# Coverage by kind

Table `signals-coverage` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One kind of record, with how many members the record answers for and how many have it in money-and-actions.

- Rows: 8
- CSV: [signals-coverage.csv](signals-coverage.csv)
- Key: `kind`
- Shown on the site at: `#/patterns`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| kind | id | Key of the kind of record, such as employee_gifts. |
| members_with_answer | integer | Number of members for whom this kind was looked up, whether something was found or not. It does not say that the member has it. |
| members_present | integer | Number of serving members whose row in money-and-actions shows this kind above zero, counted from that table. Candidates are left out. Ads count only if they name the member and ran on or after the first gift from Public First Action. Until December 2026 this column held an earlier count, of December 18, 2026, by other rules: any ads in the member's race counted, and gifts and statements found later were missing. |
| members_no_race | integer | Number of members with no race on file for this kind. |

## Rows

All 8 rows.

| kind | members_with_answer | members_present | members_no_race |
| --- | --- | --- | --- |
| employee_gifts | 533 | 217 | 0 |
| anthropac | 533 | 88 | 0 |
| lobbyists | 533 | 230 | 0 |
| lobbied_bills | 533 | 264 | 0 |
| funded_committee_ads | 469 | 12 | 64 |
| statements | 533 | 74 | 0 |
| letters | 533 | 192 | 0 |
| former_staff | 533 | 20 | 0 |
