# Why governors vetoed AI bills

Table `ai-bill-veto-reasons` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One reason, with the number of vetoed bills assigned to it by one AI model.

Note: A message can give several reasons; one AI model chose one per message.

- Rows: 9
- CSV: [ai-bill-veto-reasons.csv](ai-bill-veto-reasons.csv)
- Key: `reason`
- Shown on the site at: `#/analysis/ai-bills-governors-vetoed`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| reason | id | Short name of the reason. |
| reason_words | string | The reason in plain words. |
| vetoes | integer | Listed vetoes assigned this reason by one AI model. |

## Rows

All 9 rows.

| reason | reason_words | vetoes |
| --- | --- | --- |
| not needed | Not needed: overlap with a law or proposal, possible without a new law, or no problem to solve | 9 |
| cost or burden | Cost, or a burden on agencies or business | 7 |
| too broad or unclear | Too broad or unclear | 7 |
| would not work | Would not do what it is meant to do | 7 |
| free speech | Free speech | 2 |
| protects companies | Protects companies more than children | 1 |
| too early | Too early | 1 |
| other | Another reason | 2 |
| no message read | No message read | 1 |
