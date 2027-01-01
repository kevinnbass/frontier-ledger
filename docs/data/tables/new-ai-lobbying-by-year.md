# New lobbying registrations on AI by year

Table `new-ai-lobbying-by-year` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One year, with the new registrations that name artificial intelligence and all new registrations.

Note: The last year is not counted to its end. Those that name AI are counted as found: there may be more.

- Rows: 7
- CSV: [new-ai-lobbying-by-year.csv](new-ai-lobbying-by-year.csv)
- Key: `year`
- Shown on the site at: `#/analysis/new-lobbying-registrations-on-ai`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| year | year | Year under which the register files the form. |
| months | string | so far for the year not counted to its end. |
| all_registrations | integer | All new registrations of the year, as lda.gov counts them. |
| registrations | integer | Those found to name artificial intelligence. There may be more. |
| share_percent | number | Share of all that was found to name it, in percent. The true share may be higher. |
| clients | integer | Clients found behind them, each counted once. There may be more. |
| new_clients | integer | Clients for which this site found no filing of an earlier year. |
| known_clients | integer | Clients found with an older filing. |
| clients_abroad | integer | Clients found with an address outside the United States and Puerto Rico. |
| full_words | integer | Registrations found that write out artificial intelligence, misspelled or not. The rest say AI only. |

## Rows

All 7 rows.

| year | months | all_registrations | registrations | share_percent | clients | new_clients | known_clients | clients_abroad | full_words |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 2020 |  | 4287 | 19 | 0.4 | 15 | 10 | 5 | 0 | 18 |
| 2021 |  | 5188 | 34 | 0.7 | 28 | 16 | 12 | 2 | 28 |
| 2022 |  | 3928 | 28 | 0.7 | 26 | 12 | 14 | 0 | 21 |
| 2023 |  | 4271 | 79 | 1.8 | 65 | 41 | 24 | 3 | 59 |
| 2024 |  | 3994 | 89 | 2.2 | 82 | 45 | 37 | 4 | 55 |
| 2025 |  | 6998 | 241 | 3.4 | 201 | 103 | 98 | 7 | 132 |
| 2026 | not the whole year | 5313 | 247 | 4.6 | 216 | 112 | 104 | 7 | 129 |
