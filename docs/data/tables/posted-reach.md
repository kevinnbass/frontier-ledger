# Where the joint committees’ money went

Table `posted-reach` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One amount showing where a joint committee's money went, as the recipients report it.

- Rows: 17
- CSV: [posted-reach.csv](posted-reach.csv)
- Key: `set`, `joint_committee_or_recipient`, `what`, `amount_usd`
- Shown on the site at: no page of its own (a study table used inside analysis pages)
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| set | id | Key of the set of cards posted on X that this row belongs to (one person per set); several keys are joined by a comma and a space. |
| joint_committee_or_recipient | id | FEC ID of the joint committee or the recipient. |
| what | string | What the amount is: given to the joint committee, what own committees report receiving, and similar. |
| amount_usd | usd | The amount as the recipients report it. |
| origin | string | The research file, and line where given, from which the site read this row (a path in the research record, not an address on this site). |

## Rows

All 17 rows.

| set | joint_committee_or_recipient | what | amount_usd | origin |
| --- | --- | --- | --- | --- |
| ossoff | C00750919 | given to the joint committee | 212999.00 | research/money-trace-20261126/dossier-ossoff/jfc_reach.csv |
| ossoff | C00750919 | own committees report receiving | 81000.00 | research/money-trace-20261126/dossier-ossoff/jfc_reach.csv |
| ossoff | C00041269 | party committee: Georgia Federal Elections Committee | 103499.00 | research/money-trace-20261126/complete/k2/where_it_went_by_member.tsv:71 |
| ossoff | C00042366 | party committee: DSCC | 28500.00 | research/money-trace-20261126/complete/k2/where_it_went_by_member.tsv:71 |
| elsayed | C00958066 | given to the joint committee | 144800.00 | research/money-trace-20261126/dossier-elsayed/jfc_reach.csv |
| elsayed | C00958066 | own committees report receiving | 10500.00 | research/money-trace-20261126/dossier-elsayed/jfc_reach.csv |
| warner | C00895219 | given to the joint committee | 50000.00 | research/money-trace-20261126/dossier-warner/jfc_reach.csv |
| warner | C00895219 | own committees report receiving | 35000.00 | research/money-trace-20261126/dossier-warner/jfc_reach.csv |
| warner | C00155952 | party committee: Democratic Party of Virginia | 15000.00 | research/money-trace-20261126/complete/k2/where_it_went_by_member.tsv:90 |
| ricketts | C00832949 | given to the joint committee | 100000.00 | research/money-trace-20261126/dossier-ricketts/jfc_reach.csv |
| ricketts | C00832949 | own committees report receiving | 67000.00 | research/money-trace-20261126/dossier-ricketts/jfc_reach.csv |
| ricketts | C00961375 | given to the joint committee | 100000.00 | research/money-trace-20261126/dossier-ricketts/jfc_reach.csv |
| ricketts | C00961375 | own committees report receiving | 0.00 | research/money-trace-20261126/dossier-ricketts/jfc_reach.csv |
| ricketts | C00027466 | party committee: NRSC | 33000.00 | research/money-trace-20261126/complete/k2/where_it_went_by_member.tsv:79 |
| ricketts | C00027466 | party committee: NRSC | 100000.00 | research/money-trace-20261126/complete/k2/where_it_went_by_member.tsv:79 |
| britt | C00823930 | given to the joint committee | 57000.00 | research/money-trace-20261126/dossier-britt/jfc_reach.csv |
| britt | C00823930 | own committees report receiving | 0.00 | research/money-trace-20261126/dossier-britt/jfc_reach.csv |
