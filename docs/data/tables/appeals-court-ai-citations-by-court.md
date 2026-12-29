# False citations in appeals court papers, by court

Table `appeals-court-ai-citations-by-court` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One federal appeals court, with its cases on false citations and all its opinions of 2026.

Note: Shows where judges wrote about it, not where it is most common.

- Rows: 13
- CSV: [appeals-court-ai-citations-by-court.csv](appeals-court-ai-citations-by-court.csv)
- Key: `court`
- Shown on the site at: `#/analysis/court-opinions-on-invented-citations`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| court | string | Name of the federal appeals court. |
| cases_ai_named | integer | Cases with a false citation in which the court named AI, since 2022. |
| cases_ai_not_named | integer | Cases with a false citation in which it did not, since 2022. |
| opinions_2026 | integer | All its opinions and orders of 2026 in the collection. |
| no_text_2026 | integer | Of those, without text in the collection. |

## Rows

All 13 rows.

| court | cases_ai_named | cases_ai_not_named | opinions_2026 | no_text_2026 |
| --- | --- | --- | --- | --- |
| 1st Circuit | 1 | 0 | 329 | 0 |
| 2nd Circuit | 1 | 3 | 1054 | 18 |
| 3rd Circuit | 1 | 2 | 1028 | 5 |
| 4th Circuit | 1 | 0 | 2065 | 2 |
| 5th Circuit | 4 | 7 | 2360 | 10 |
| 6th Circuit | 2 | 1 | 830 | 1 |
| 7th Circuit | 4 | 0 | 535 | 3 |
| 8th Circuit | 0 | 0 | 950 | 3 |
| 9th Circuit | 1 | 2 | 2899 | 14 |
| 10th Circuit | 12 | 1 | 911 | 3 |
| 11th Circuit | 2 | 0 | 1686 | 9 |
| D.C. Circuit | 0 | 0 | 348 | 2 |
| Federal Circuit | 3 | 0 | 1127 | 2 |
