# First sponsors of state AI laws by party

Table `state-ai-law-sponsor-groups` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One party, or committees, or governors’ bills, with the laws they are first sponsor of.

Note: The groups add to all laws. No law is counted for two parties: the first name decides.

- Rows: 6
- CSV: [state-ai-law-sponsor-groups.csv](state-ai-law-sponsor-groups.csv)
- Key: `sponsor_group`
- Shown on the site at: `#/analysis/state-lawmakers-behind-ai-laws`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| sponsor_group | string | Party of the first sponsor, Committee, or Governor’s bill. |
| label | string | The group in words. |
| laws | integer | Laws with a part on AI. |
| share_pct | number | Percent of all such laws. |
| laws_same_text_once | integer | The same, with two bills of one text counted once. |
| lawmakers | integer | Different lawmakers. Blank for committees and governor’s bills. |
| places | integer | States and territories with such a law. |
| most_in | string | The three places with the most such laws. |

## Rows

All 6 rows.

| sponsor_group | label | laws | share_pct | laws_same_text_once | lawmakers | places | most_in |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Democratic | Democrats | 226 | 60.3 | 213 | 154 | 29 | California 59, New York 20, Maryland 18 |
| Republican | Republicans | 117 | 31.2 | 117 | 98 | 27 | Utah 15, Texas 12, North Dakota 10 |
| Nonpartisan | Nebraska lawmakers, elected without party | 3 | 0.8 | 3 | 3 | 1 | Nebraska 3 |
| New Progressive (Puerto Rico) | New Progressive Party, Puerto Rico | 1 | 0.3 | 1 | 1 | 1 | Puerto Rico 1 |
| Committee | A committee, no lawmaker named first | 26 | 6.9 | 26 |  | 10 | Idaho 7, Connecticut 4, Kansas 4 |
| Governor’s bill | Maryland governor’s bills, no lawmaker named first | 2 | 0.5 | 1 |  | 1 | Maryland 2 |
