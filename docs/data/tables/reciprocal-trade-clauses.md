# How many texts use each clause

Table `reciprocal-trade-clauses` of Frontier Ledger. Roster as of 2026-11-26.

One row is: A test applied independently to all listed agreements.

Note: The same agreement can qualify for several rows. The page explains the transfer clause.

- Rows: 4
- CSV: [reciprocal-trade-clauses.csv](reciprocal-trade-clauses.csv)
- Key: `clause`
- Shown on the site at: `#/analysis/chips-in-the-new-trade-deals`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| clause | string | Short description. |
| agreements | integer | Agreements meeting this test. |
| potential | integer | Agreements read. |
| basis | string | Corresponding field in reciprocal-trade-controls. |
| through | date | Date the list was read. |

## Rows

All 4 rows.

| clause | agreements | potential | basis | through |
| --- | --- | --- | --- | --- |
| Controls article | 10 | 10 | controls | 2026-12-28 |
| Transfer clause | 5 | 10 | transfer_clause | 2026-12-28 |
| All unilateral controls | 3 | 10 | all_unilateral | 2026-12-28 |
| Advanced chip diversion | 1 | 10 | advanced_diversion | 2026-12-28 |
