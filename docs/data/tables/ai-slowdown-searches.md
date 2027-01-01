# Searches for a position on slowing AI

Table `ai-slowdown-searches` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One group searched for a position on slowing AI, with a control search.

Note: A search without a working control shows nothing either way.

- Rows: 8
- CSV: [ai-slowdown-searches.csv](ai-slowdown-searches.csv)
- Key: `search_id`
- Shown on the site at: `#/analysis/who-wants-ai-slowed`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| search_id | id | Number of the row. |
| who | string | Group searched. |
| where | string | What was searched. |
| word | string | Words searched for. |
| found | string | What the search gave. |
| control_word | string | A word that should give results. |
| control_found | string | What the control gave. |
| result | string | What can be said. |
| source_url | url | Address of the search. |
| control_url | url | Address of the control. |
| searched | date | Day of the search. |
| note | string | What else was seen. |

## Rows

All 8 rows.

| search_id | who | where | word | found | control_word | control_found | result | source_url | control_url | searched | note |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| S1 | TechNet | Search on its site | slowdown | Nothing | pause | Pages | No position found | https://www.technet.org/?s=slowdown | https://www.technet.org/?s=pause | 2026-12-30 | The first two pages found for “pause” are about a pause on state AI laws. |
| S2 | Chamber of Progress | Search on its site | slowdown | Pages on other subjects | SB 1047 | Pages | Words on one bill only | https://progresschamber.org/?s=slowdown | https://progresschamber.org/?s=SB+1047 | 2026-12-30 | Fox News quotes the group on the pause bill, Sept. 6, 2026. |
| S3 | Americans for Responsible Innovation | Search on its site | slow | A report on energy | superintelligence | Pages | No position found | https://ari.us/?s=slow | https://ari.us/?s=superintelligence | 2026-12-30 | Its president asks for incident reports, auditors and standards in Fortune, Sept. 17, 2026. |
| S4 | American Edge Project | Search on its site, first page | slow | Pages on other subjects | China | Pages | No position found | https://americanedgeproject.org/?s=slow | https://americanedgeproject.org/?s=China | 2026-12-30 | It warns against a pause on data centers, which is another question. |
| S5 | Redwood Research | Its blog and web searches | slow, pace | Posts by authors | compute | A post by two authors | No position found | https://blog.redwoodresearch.org/p/how-should-we-define-capabilities | https://blog.redwoodresearch.org/p/how-should-we-define-capabilities | 2026-12-30 | No statement by the organization was found. |
| S6 | NetChoice | Search on its site | slowdown | No readable list | moratorium | No readable list | Cannot be said | https://netchoice.org/?s=slowdown | https://netchoice.org/?s=moratorium | 2026-12-30 | The control failed too. |
| S7 | Leading the Future | Its one page | slow | Nothing |  | No news list to test | Cannot be said | https://leadingthefuture.com/ |  | 2026-12-30 | No control was possible. |
| S8 | Public First Action | Its news page | slow | No headline on slowing |  | The search box did not work | Cannot be said | https://publicfirstaction.us/news |  | 2026-12-30 | No control was possible. |
