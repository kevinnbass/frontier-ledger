# Coverage by kind

Table `signals-coverage` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One kind of record, with how many members the record answers for.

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
| members_with_answer | integer | Number of members for whom the record answers this kind. |
| members_present | integer | Number of members for whom this kind is present. |
| members_no_race | integer | Number of members with no race on file for this kind. |

## Rows

All 8 rows.

| kind | members_with_answer | members_present | members_no_race |
| --- | --- | --- | --- |
| employee_gifts | 533 | 212 | 0 |
| anthropac | 533 | 88 | 0 |
| lobbyists | 533 | 213 | 0 |
| lobbied_bills | 533 | 262 | 0 |
| funded_committee_ads | 469 | 46 | 64 |
| statements | 533 | 80 | 0 |
| letters | 533 | 192 | 0 |
| former_staff | 533 | 20 | 0 |
