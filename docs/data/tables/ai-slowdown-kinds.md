# Kinds of position on slowing AI

Table `ai-slowdown-kinds` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One kind of position on slowing AI, with the number of speakers and positions.

Note: headline_count counts a group and the people who speak for it once. The counts describe what a search found, not public opinion.

- Rows: 6
- CSV: [ai-slowdown-kinds.csv](ai-slowdown-kinds.csv)
- Key: `kind`
- Shown on the site at: `#/analysis/who-wants-ai-slowed`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| kind | id | pause, ban, deal, pacing, if or against. |
| kind_label | string | The kind in words. |
| what_it_asks | string | What a position of this kind asks for. |
| headline_count | integer | Speakers of this kind in the headline numbers, a group and its people once. |
| speakers | integer | Speakers whose furthest-going request is of this kind. |
| positions | integer | Counted positions of this kind. |
| checked | date | Last day of the search. |

## Rows

All 6 rows.

| kind | kind_label | what_it_asks | headline_count | speakers | positions | checked |
| --- | --- | --- | --- | --- | --- | --- |
| pause | Pause AI development | Stop or pause work on advanced AI now, or a law that does so | 12 | 14 | 17 | 2026-12-30 |
| ban | Ban superintelligence or self-improving AI | No superintelligence, or no AI that improves itself, while other AI goes on | 4 | 5 | 6 | 2026-12-30 |
| deal | International deal | Governments agree across borders to slow or halt AI | 3 | 4 | 6 | 2026-12-30 |
| pacing | Slower pace | A cap on computing power, a waiting period or a slower pace, without a stop | 19 | 21 | 26 | 2026-12-30 |
| if | Slow on a condition | Slow or pause only if others do, or if a system proves unsafe | 0 | 2 | 5 | 2026-12-30 |
| against | Against slowing | No slowdown, pause or stop | 21 | 22 | 27 | 2026-12-30 |
