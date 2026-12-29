# California AI laws, by step

Table `california-ai-law-steps` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One step at which sentences on AI came into California laws after the first version.

Note: The step is read from the Legislature’s own history of the bill. One law can stand in several rows.

- Rows: 4
- CSV: [california-ai-law-steps.csv](california-ai-law-steps.csv)
- Key: `step`
- Shown on the site at: `#/analysis/ai-laws-words-that-came-later`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| step | string | The step in the making of the law at which the sentence came in. |
| laws | integer | Laws in which sentences on AI came in at this step. |
| laws_in_all | integer | California laws compared. |
| sentences | integer | Sentences on AI that came in new or changed at this step. |
| sentences_without_the_law_with_most | integer | The same without the one law that has the most later sentences. |

## Rows

All 4 rows.

| step | laws | laws_in_all | sentences | sentences_without_the_law_with_most |
| --- | --- | --- | --- | --- |
| Amended by the bill’s own author | 35 | 59 | 160 | 149 |
| Amended by a committee | 34 | 59 | 100 | 100 |
| Amended on the floor, after the third reading | 24 | 59 | 258 | 162 |
| Second reading without a named author or committee | 1 | 59 | 1 | 1 |
