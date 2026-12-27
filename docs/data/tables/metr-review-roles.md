# Who did what in METR’s review

Table `metr-review-roles` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One question about who did part of METR’s review of Anthropic’s models, with the answer in METR’s report.

Note: The questions and short answers are this site’s. Each rests on the passage named in the row.

- Rows: 10
- CSV: [metr-review-roles.csv](metr-review-roles.csv)
- Key: `role_id`
- Shown on the site at: `#/analysis/metr-published-record`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| passage_id | metr-published-record | passage_id | 10 | 0 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| role_id | id | Short key for the question. |
| question | string | Question about who did part of the review. |
| answer | string | The answer in a few words. |
| passage_id | id | The passage that supports it. |
| reading | string | That passage in plain words. |
| url | url | Where the passage stands. |

## Rows

All 10 rows.

| role_id | question | answer | passage_id | reading | url |
| --- | --- | --- | --- | --- | --- |
| models | Whose models were reviewed | Anthropic’s | M20 | The title of the report, which names the models reviewed. | https://metr.org/blog/2026-12-22-anthropic-alignment-assessment/ |
| questions | Who chose the questions | METR | M04 | METR could choose what to test. The checklist answer is yes. | https://metr.org/blog/2026-12-22-anthropic-alignment-assessment/#aef-1-checklist |
| methods | Who chose the methods | METR | M05 | METR decided the methods. The checklist answer is yes. | https://metr.org/blog/2026-12-22-anthropic-alignment-assessment/#aef-1-checklist |
| direction | Who directed the AI agents | METR | M23 | METR directed the agents that searched for bad behavior. | https://metr.org/blog/2026-12-22-anthropic-alignment-assessment/#humans-often-provide-only-loose-high-level-direction-to-teams-of-agent-ensembles-and-ensembles-increasingly-get-their-direction-from-each-other |
| experiments | Who carried out the experiments in this report | Anthropic’s AI agents | M01 | Teams of AI agents carried out every experiment. | https://metr.org/blog/2026-12-22-anthropic-alignment-assessment/#we-relied-very-heavily-on-ai-systems-which-often-had-poor-judgment-and-explained-things-poorly |
| second | And in the second report, on monitoring | The agents did most | M21 | In the second report agents did most of the experiments, not all. | https://metr.org/blog/2026-12-22-anthropic-control-assessment/#reliance-on-ai-assistance |
| review | Who reviewed the draft | Anthropic researchers | M27 | A senior Anthropic researcher led a review of the draft. | https://metr.org/blog/2026-12-22-anthropic-alignment-assessment/#improved-drafts-and-review-from-anthropic-late-october-through-late-december |
| cuts | Who could require cuts | Anthropic, within limits | M13 | Anthropic could remove sensitive passages from the report. | https://metr.org/blog/2026-12-22-anthropic-alignment-assessment/#the-nature-and-impact-of-redactions-in-this-report |
| pay | Who paid METR for it | No company, METR says | M06 | METR was not paid for the review. | https://metr.org/blog/2026-12-22-anthropic-alignment-assessment/#aef-1-checklist |
| models-used | Whose models did METR use, at what cost | Anthropic’s, about $100 million at public prices | M24 | METR used Anthropic’s models heavily and gives the cost at public prices. | https://metr.org/blog/2026-12-22-anthropic-alignment-assessment/#setup-and-access |
