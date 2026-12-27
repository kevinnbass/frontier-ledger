# The word for AI by month and week

Table `super-intelligence-by-period` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One month or week, with the papers that say super intelligence, artificial intelligence or both.

Note: Months and weeks count the same papers: use one kind. The row before the order was in print holds search answers, not papers read.

- Rows: 17
- CSV: [super-intelligence-by-period.csv](super-intelligence-by-period.csv)
- Key: `period_id`
- Shown on the site at: `#/analysis/super-intelligence-in-federal-papers`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| period_id | id | Short key of the period. |
| kind | string | month, week, or before the order was in print. Never add rows of different kinds. |
| period | string | The period in words, 2026. |
| from | date | First day of the month or week. |
| to | date | Last day of the month or week. |
| papers | integer | Papers that name the technology with the new word, the old word or both. |
| with_new_word | integer | Those that say super intelligence or SI, alone or beside the old word. |
| only_new | integer | Those that say only super intelligence or SI. |
| both | integer | Those that say both. |
| only_old | integer | Those that say only artificial intelligence or AI. |
| counted_by | string | How the row was counted. The row before the order was in print holds answers of a search for the written-out words alone, not papers read. |

## Rows

All 17 rows.

| period_id | kind | period | from | to | papers | with_new_word | only_new | both | only_old | counted_by |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| october | month | October | 2026-10-02 | 2026-10-31 | 37 | 12 | 5 | 7 | 25 | papers read |
| november | month | November | 2026-11-01 | 2026-11-30 | 41 | 23 | 11 | 12 | 18 | papers read |
| december | month | December | 2026-12-01 | 2026-12-23 | 27 | 16 | 8 | 8 | 11 | papers read |
| week-2026-09-28 | week | Oct. 2 | 2026-10-02 | 2026-10-02 | 1 | 1 | 1 | 0 | 0 | papers read |
| week-2026-10-05 | week | Oct. 5 to Oct. 9 | 2026-10-05 | 2026-10-09 | 7 | 0 | 0 | 0 | 7 | papers read |
| week-2026-10-12 | week | Oct. 12 to Oct. 16 | 2026-10-12 | 2026-10-16 | 7 | 1 | 1 | 0 | 6 | papers read |
| week-2026-10-19 | week | Oct. 19 to Oct. 23 | 2026-10-19 | 2026-10-23 | 9 | 2 | 2 | 0 | 7 | papers read |
| week-2026-10-26 | week | Oct. 26 to Oct. 30 | 2026-10-26 | 2026-10-30 | 13 | 8 | 1 | 7 | 5 | papers read |
| week-2026-11-02 | week | Nov. 2 to Nov. 6 | 2026-11-02 | 2026-11-06 | 8 | 4 | 2 | 2 | 4 | papers read |
| week-2026-11-09 | week | Nov. 9 to Nov. 13 | 2026-11-09 | 2026-11-13 | 9 | 6 | 4 | 2 | 3 | papers read |
| week-2026-11-16 | week | Nov. 16 to Nov. 20 | 2026-11-16 | 2026-11-20 | 14 | 7 | 3 | 4 | 7 | papers read |
| week-2026-11-23 | week | Nov. 23 to Nov. 27 | 2026-11-23 | 2026-11-27 | 8 | 6 | 2 | 4 | 2 | papers read |
| week-2026-11-30 | week | Nov. 30 to Dec. 4 | 2026-11-30 | 2026-12-04 | 7 | 3 | 1 | 2 | 4 | papers read |
| week-2026-12-07 | week | Dec. 7 to Dec. 11 | 2026-12-07 | 2026-12-11 | 8 | 5 | 2 | 3 | 3 | papers read |
| week-2026-12-14 | week | Dec. 14 to Dec. 18 | 2026-12-14 | 2026-12-18 | 9 | 5 | 3 | 2 | 4 | papers read |
| week-2026-12-21 | week | Dec. 21 to Dec. 23 | 2026-12-21 | 2026-12-23 | 5 | 3 | 2 | 1 | 2 | papers read |
| before | before the order was in print | Sept. 1 to Oct. 1 | 2026-09-01 | 2026-10-01 | 30 | 0 | 0 | 0 | 30 | search answers for the written-out words, papers not read |
