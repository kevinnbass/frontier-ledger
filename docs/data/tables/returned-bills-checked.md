# Returned bills, checked by eye

Table `returned-bills-checked` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One check by eye of the rule that finds returned bills: two readers with a draw each, then all.

Note: Rows ending in -all changed the other tables: pairs taken out, bills added. The draws are parts of what was read then, so never add them to the -all rows.

- Rows: 6
- CSV: [returned-bills-checked.csv](returned-bills-checked.csv)
- Key: `check_id`
- Shown on the site at: `#/analysis/ai-bills-that-come-back`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| check_id | id | pairs or unpaired, with 1 or 2 for the reader, or all. |
| what | string | What was read by eye. |
| reader | string | Who read: the first or second reader a random draw, or all of them read. |
| drawn | integer | Number that was read. |
| out_of | integer | Number from which they were drawn. |
| wrong | integer | Clearly wrong: a pair of different bills, or a bill that had come back unseen. |
| doubtful | integer | Open to argument. Blank where all were read and each was decided. |
| bills_changed | integer | Older bills that lost their only pair, or gained their first, after all were read. |

## Rows

All 6 rows.

| check_id | what | reader | drawn | out_of | wrong | doubtful | bills_changed |
| --- | --- | --- | --- | --- | --- | --- | --- |
| pairs-1 | Pairs found by the rule | First reader, a draw | 60 | 317 | 1 | 2 |  |
| unpaired-1 | AI bills without a pair | First reader, a draw | 60 | 225 | 0 | 2 |  |
| pairs-2 | Pairs found by the rule | Second reader, a draw | 60 | 249 | 0 | 2 |  |
| unpaired-2 | AI bills without a pair | Second reader, a draw | 60 | 230 | 2 | 3 |  |
| pairs-all | Pairs found by the rule | All read | 317 | 317 | 9 |  | 5 |
| unpaired-all | AI bills without a pair | All read | 230 | 230 | 11 |  | 11 |
