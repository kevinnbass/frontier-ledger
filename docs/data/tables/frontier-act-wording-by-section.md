# Shared wording by section of the act

Table `frontier-act-wording-by-section` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One section of the FRONTIER Act, with the eight-word runs it shares with the June 2026 discussion draft.

Note: A run that crosses from one section into the next is not counted here.

- Rows: 9
- CSV: [frontier-act-wording-by-section.csv](frontier-act-wording-by-section.csv)
- Key: `section`
- Shown on the site at: `#/analysis/frontier-act-shared-wording`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| section | integer | Number of the section. |
| label | string | The section with its sign. |
| heading | string | Heading of the section in the act. |
| sequences | integer | Different runs of eight words in a row in this text. |
| shared_with_draft | integer | Runs of the section that also stand in the discussion draft. |
| share_percent | number | Percent of the section’s runs that also stand in the draft. |
| share | string | The same share with its percent sign, for display. |
| shared_with_framework | integer | Runs of the section that also stand in Anthropic’s Advanced AI Framework. |

## Rows

All 9 rows.

| section | label | heading | sequences | shared_with_draft | share_percent | share | shared_with_framework |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | § 1 | Short title | 16 | 2 | 12.50 | 12.50% | 0 |
| 2 | § 2 | Definitions | 1055 | 406 | 38.48 | 38.48% | 14 |
| 3 | § 3 | Rulemaking | 1093 | 282 | 25.80 | 25.80% | 0 |
| 4 | § 4 | Transparency and reporting | 2675 | 1062 | 39.70 | 39.70% | 3 |
| 5 | § 5 | Independent verification | 2679 | 1067 | 39.83 | 39.83% | 1 |
| 6 | § 6 | Cumulative obligations | 32 | 0 | 0.00 | 0.00% | 0 |
| 7 | § 7 | Government accountability office report on the market for independent verification organizations | 169 | 36 | 21.30 | 21.30% | 0 |
| 8 | § 8 | Emergency orders addressing imminent catastrophic risk | 2609 | 60 | 2.30 | 2.30% | 0 |
| 9 | § 9 | Relationship to State laws | 610 | 14 | 2.30 | 2.30% | 0 |
