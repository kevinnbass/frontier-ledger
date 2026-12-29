# How witness disclosure forms answer

Table `ai-witness-answers` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One kind of answer, with the number of forms that give it on foreign and on federal money.

Note: Counts forms, not organizations.

- Rows: 5
- CSV: [ai-witness-answers.csv](ai-witness-answers.csv)
- Key: `answer`
- Shown on the site at: `#/analysis/foreign-money-in-ai-witness-forms`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| answer | id | Kind of answer. |
| label | string | The kind in words. |
| foreign | integer | Forms with this answer on foreign governments. |
| federal | integer | Forms with this answer on federal grants and contracts. |
| first_day | date | Day of the first hearing. |
| last_day | date | Day of the last hearing. |
| read_day | date | Day on which the links were tried. |

## Rows

All 5 rows.

| answer | label | foreign | federal | first_day | last_day | read_day |
| --- | --- | --- | --- | --- | --- | --- |
| none | Say none or not applicable | 115 | 95 | 2025-02-12 | 2026-12-10 | 2026-12-26 |
| describes | Describe some | 22 | 40 | 2025-02-12 | 2026-12-10 | 2026-12-26 |
| blank | Left blank | 20 | 19 | 2025-02-12 | 2026-12-10 | 2026-12-26 |
| not asked | Not asked | 3 | 3 | 2025-02-12 | 2026-12-10 | 2026-12-26 |
| other | Point to another document or person | 1 | 4 | 2025-02-12 | 2026-12-10 | 2026-12-26 |
