# Copyright registrations with AI material by year

Table `ai-copyright-by-year` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One year, with the copyright registrations that say AI generated some of the material and all registrations.

Note: The last year is not counted to its end and will grow.

- Rows: 6
- CSV: [ai-copyright-by-year.csv](ai-copyright-by-year.csv)
- Key: `period`
- Shown on the site at: `#/analysis/works-registered-as-made-with-ai`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| period | string | Year of the registration day, and all years together. |
| months | string | whole year, or through which day. |
| registrations | integer | Registrations that say AI generated some of the material. |
| all_registrations | integer | All registrations in the catalog, as the Copyright Office’s search counts them. |
| share_percent | number | The first as a share of all, in percent. |
| left_out | integer | Registrations that the search found and that are not counted. |
| other_words | integer | Registrations outside the search whose field for material left out has the word AI in another wording. Not counted. Some only quote a title. |
| supplementary | integer | Counted registrations that correct or add to an earlier one. |
| last_day | date | Newest registration day among those counted. |

## Rows

All 6 rows.

| period | months | registrations | all_registrations | share_percent | left_out | other_words | supplementary | last_day |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 2022 | whole year | 7 | 435697 | 0.002 | 0 | 5 | 0 | 2022-12-30 |
| 2023 | whole year | 392 | 441329 | 0.09 | 21 | 51 | 54 | 2023-12-31 |
| 2024 | whole year | 1640 | 422828 | 0.39 | 54 | 159 | 3 | 2024-12-31 |
| 2025 | whole year | 6148 | 465162 | 1.32 | 157 | 673 | 7 | 2025-12-31 |
| 2026 | through 2026-12-23 | 5796 | 318888 | 1.82 | 402 | 646 | 4 | 2026-12-23 |
| 2022 to 2026 | through 2026-12-23 | 13983 | 2083904 | 0.67 | 634 | 1534 | 68 | 2026-12-23 |
