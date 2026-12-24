# Data center lobbying by year

Table `data-center-lobbying-by-year` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One year of lobbying reports that named data centers.

Note: Quarterly reports for 2016 to September 2026, read Dec. 23, 2026. A client counts if a report’s description says data center in any spelling. The search of the register finds whole words, so the counts for 2026 are at least so high. New registrations are left out. A client can appear in several years, so years must not be added. The newest year has nine months.

- Rows: 11
- CSV: [data-center-lobbying-by-year.csv](data-center-lobbying-by-year.csv)
- Key: `year`
- Shown on the site at: `#/analysis/data-center-lobbying`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| year | year | Year of the reports. |
| months | string | Months covered. |
| clients | integer | Clients that named data centers. |
| clients_to_september | integer | Clients that named them in the first three quarters of the year. |
| clients_new | integer | Clients that had not named them in any earlier year since 2016. |
| reports | integer | Reports that named them, corrections included. |
| energy_clients | integer | Clients that named them under the heading Energy/Nuclear. |
| tax_clients | integer | Clients that named them under Taxation/Internal Revenue Code. |
| environment_clients | integer | Clients that named them under Environment/Superfund. |

## Rows

All 11 rows.

| year | months | clients | clients_to_september | clients_new | reports | energy_clients | tax_clients | environment_clients |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 2016 | All year | 24 | 22 | 24 | 97 | 12 | 0 | 1 |
| 2017 | All year | 19 | 19 | 3 | 84 | 7 | 0 | 1 |
| 2018 | All year | 12 | 10 | 1 | 61 | 3 | 0 | 1 |
| 2019 | All year | 15 | 15 | 5 | 65 | 4 | 0 | 2 |
| 2020 | All year | 16 | 16 | 2 | 72 | 5 | 0 | 1 |
| 2021 | All year | 11 | 9 | 3 | 54 | 4 | 0 | 2 |
| 2022 | All year | 13 | 13 | 2 | 58 | 3 | 0 | 1 |
| 2023 | All year | 16 | 14 | 5 | 68 | 4 | 0 | 1 |
| 2024 | All year | 44 | 38 | 32 | 174 | 30 | 0 | 2 |
| 2025 | All year | 114 | 91 | 74 | 401 | 73 | 1 | 7 |
| 2026 | January to September | 209 | 209 | 109 | 608 | 110 | 13 | 15 |
