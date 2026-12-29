# Where AI hearings can be read

Table `ai-hearing-record-kinds` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One kind of official text, with the number of hearings on AI or chips.

Note: Video and prepared statements are not counted.

- Rows: 3
- CSV: [ai-hearing-record-kinds.csv](ai-hearing-record-kinds.csv)
- Key: `record`
- Shown on the site at: `#/analysis/what-is-missing-from-ai-hearing-records`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| record | id | Kind of official text found for the hearing: printed, House transcript only, or none found. |
| label | string | The kind in words. |
| hearings | integer | Hearings on AI or chips since 2023. |
| held_2026 | integer | Of these, hearings held in 2026. |
| first_day | date | Day of the first hearing. |
| last_day | date | Day of the last hearing. |
| search_day | date | Day of the search. |

## Rows

All 3 rows.

| record | label | hearings | held_2026 | first_day | last_day | search_day |
| --- | --- | --- | --- | --- | --- | --- |
| printed | Printed record online | 105 | 12 | 2023-03-08 | 2026-12-10 | 2026-12-26 |
| House transcript only | Transcript on the House site only | 11 | 3 | 2023-03-08 | 2026-12-10 | 2026-12-26 |
| none found | Neither found | 27 | 21 | 2023-03-08 | 2026-12-10 | 2026-12-26 |
