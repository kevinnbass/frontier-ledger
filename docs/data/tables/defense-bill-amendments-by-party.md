# House defense bill amendments by sponsors’ party

Table `defense-bill-amendments-by-party` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One yearly House defense bill and one kind of sponsor.

Note: The party is the one the Rules Committee prints. Amendments without a party there, or by an Independent, are left out.

- Rows: 24
- CSV: [defense-bill-amendments-by-party.csv](defense-bill-amendments-by-party.csv)
- Key: `row_id`
- Shown on the site at: `#/analysis/ai-amendments-to-the-defense-bill`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| fiscal_year | defense-bill-amendments-by-year | fiscal_year | 24 | 0 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| row_id | id | Fiscal year and kind of sponsor. |
| fiscal_year | integer | Fiscal year the bill covers. |
| sponsors | string | Republicans, Democrats or Both parties. |
| ai_filed | integer | Minimum filed about AI, found in Rules Committee summaries. |
| ai_allowed | integer | Minimum allowed among AI amendments found in the summaries. |
| all_filed | integer | Amendments on all subjects filed. |
| all_allowed | integer | Those let onto the floor. |
| all_allowed_pct | integer | Percent of all amendments let onto the floor. |

## Rows

All 24 rows.

| row_id | fiscal_year | sponsors | ai_filed | ai_allowed | all_filed | all_allowed | all_allowed_pct |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 2027-republicans | 2027 | Republicans | 16 | 5 | 535 | 210 | 39 |
| 2027-both-parties | 2027 | Both parties | 11 | 2 | 359 | 67 | 19 |
| 2027-democrats | 2027 | Democrats | 16 | 2 | 506 | 43 | 8 |
| 2026-republicans | 2026 | Republicans | 6 | 4 | 443 | 180 | 41 |
| 2026-both-parties | 2026 | Both parties | 3 | 1 | 283 | 77 | 27 |
| 2026-democrats | 2026 | Democrats | 10 | 1 | 444 | 41 | 9 |
| 2025-republicans | 2025 | Republicans | 4 | 4 | 572 | 194 | 34 |
| 2025-both-parties | 2025 | Both parties | 4 | 1 | 359 | 84 | 23 |
| 2025-democrats | 2025 | Democrats | 10 | 2 | 456 | 72 | 16 |
| 2024-republicans | 2024 | Republicans | 3 | 2 | 637 | 213 | 33 |
| 2024-both-parties | 2024 | Both parties | 3 | 1 | 369 | 80 | 22 |
| 2024-democrats | 2024 | Democrats | 2 | 0 | 552 | 77 | 14 |
| 2023-republicans | 2023 | Republicans | 0 | 0 | 368 | 84 | 23 |
| 2023-both-parties | 2023 | Both parties | 0 | 0 | 315 | 219 | 70 |
| 2023-democrats | 2023 | Democrats | 3 | 2 | 547 | 347 | 63 |
| 2022-republicans | 2022 | Republicans | 1 | 1 | 287 | 97 | 34 |
| 2022-both-parties | 2022 | Both parties | 2 | 1 | 215 | 147 | 68 |
| 2022-democrats | 2022 | Democrats | 1 | 1 | 358 | 232 | 65 |
| 2021-republicans | 2021 | Republicans | 0 | 0 | 144 | 46 | 32 |
| 2021-both-parties | 2021 | Both parties | 6 | 6 | 281 | 174 | 62 |
| 2021-democrats | 2021 | Democrats | 3 | 3 | 324 | 187 | 58 |
| 2020-republicans | 2020 | Republicans | 1 | 1 | 145 | 62 | 43 |
| 2020-both-parties | 2020 | Both parties | 0 | 0 | 136 | 94 | 69 |
| 2020-democrats | 2020 | Democrats | 1 | 1 | 401 | 283 | 71 |
