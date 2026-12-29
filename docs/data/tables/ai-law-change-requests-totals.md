# Changed AI laws, totals

Table `ai-law-change-requests-totals` of Frontier Ledger. Roster as of 2026-11-26.

One row is: Matches found among state AI laws screened, added up by what the state posts, by best proof or by side.

Note: A law can have papers from several sides, so the rows of sides must not be added.

- Rows: 12
- CSV: [ai-law-change-requests-totals.csv](ai-law-change-requests-totals.csv)
- Key: `row_key`
- Shown on the site at: `#/analysis/who-asked-for-the-change`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| row_key | id | Group and name. |
| group | string | What the state posts, Best proof or Side. In April 2019 the Center for Public Integrity reported on the drafting files of legislatures. |
| name | string | What the row adds up. |
| states | integer | Number of states in this group. |
| laws_changed | integer | Laws screened for changes, of 375 laws looked at including territories. Of these, 57 laws have one version or none on file. |
| with_a_paper | integer | Of these, laws with a counted request or objection. Of 30 laws drawn by lot, one had a request that was missed. |

## Rows

All 12 rows.

| row_key | group | name | states | laws_changed | with_a_paper |
| --- | --- | --- | --- | --- | --- |
| Posts\|Posts the papers | What the state posts | Posts the papers | 11 | 60 | 36 |
| Posts\|Posts them in part | What the state posts | Posts them in part | 7 | 76 | 35 |
| Posts\|Names and sides only | What the state posts | Names and sides only | 10 | 48 | 1 |
| Posts\|Nothing this site could see | What the state posts | Nothing this site could see | 14 | 47 | 4 |
| Proof\|The record names who asked | Best proof | The record names who asked | 2 | 231 | 3 |
| Proof\|The record says the change answers this body’s concern | Best proof | The record says the change answers this body’s concern | 1 | 231 | 8 |
| Proof\|Asked before it came in | Best proof | Asked before it came in | 17 | 231 | 65 |
| Side\|Business | Side | Business | 16 | 231 | 55 |
| Side\|Public offices | Side | Public offices | 9 | 231 | 25 |
| Side\|Rights and consumer groups | Side | Rights and consumer groups | 5 | 231 | 12 |
| Side\|Unions and professions | Side | Unions and professions | 4 | 231 | 9 |
| Side\|Others | Side | Others | 4 | 231 | 7 |
