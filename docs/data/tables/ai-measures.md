# AI bills and resolutions

Table `ai-measures` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One quarter with counts of AI bills and resolutions.

Note: Counts titles only, without simple and concurrent resolutions, through Dec. 4, 2026. ai-chip-bills-by-congress counts every bill with a provision on AI and gives more.

- Rows: 8
- CSV: [ai-measures.csv](ai-measures.csv)
- Key: `quarter`
- Shown on the site at: no page of its own (a study table used inside analysis pages)
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| quarter | string | The quarter, written YYYY-Q1 to YYYY-Q4. |
| all_measures | integer | All bills and resolutions introduced in the quarter. |
| ai_titles | integer | Measures in the quarter with AI in the title under the study's rule. |
| democratic | integer | AI measures with a Democratic sponsor. |
| republican | integer | AI measures with a Republican sponsor. |
| independent | integer | AI measures with an independent sponsor. |
| partial_through | date | For a quarter not yet over, the last date counted (2026-12-04). |

## Rows

All 8 rows.

| quarter | all_measures | ai_titles | democratic | republican | independent | partial_through |
| --- | --- | --- | --- | --- | --- | --- |
| 2025-Q1 | 3846 | 17 | 6 | 11 | 0 |  |
| 2025-Q2 | 2771 | 24 | 8 | 16 | 0 |  |
| 2025-Q3 | 2202 | 30 | 11 | 19 | 0 |  |
| 2025-Q4 | 1907 | 41 | 24 | 17 | 0 |  |
| 2026-Q1 | 2009 | 37 | 21 | 15 | 1 |  |
| 2026-Q2 | 2153 | 55 | 28 | 26 | 1 |  |
| 2026-Q3 | 1847 | 66 | 38 | 27 | 1 |  |
| 2026-Q4 | 799 | 18 | 11 | 7 | 0 | 2026-12-04 |
