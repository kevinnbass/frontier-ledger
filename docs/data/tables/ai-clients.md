# AI lobbying clients

Table `ai-clients` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One year with counts of AI lobbying clients and reports by two text rules.

Note: Counts use the latest quarterly reports in an April 2026 register snapshot; a client can appear in several years, so years must not be added.

- Rows: 10
- CSV: [ai-clients.csv](ai-clients.csv)
- Key: `year`
- Shown on the site at: no page of its own (a study table used inside analysis pages)
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| year | year | The year of lobbying reports. |
| clients_either | integer | Clients whose reports name artificial intelligence or use AI as a standalone term in the issue text, from the latest quarterly reports in an April 2026 register snapshot. |
| reports_either | integer | Reports that name AI or the full phrase. |
| clients_phrase | integer | Clients whose reports use the two words artificial intelligence in the issue text (the stricter rule), from the latest quarterly reports in an April 2026 register snapshot. |
| reports_phrase | integer | Number of that year's lobbying reports whose issue text contains the full phrase artificial intelligence (the stricter rule), from the latest quarterly reports in an April 2026 register snapshot. |

## Rows

All 10 rows.

| year | clients_either | reports_either | clients_phrase | reports_phrase |
| --- | --- | --- | --- | --- |
| 2016 | 7 | 13 | 7 | 13 |
| 2017 | 34 | 86 | 31 | 80 |
| 2018 | 78 | 263 | 70 | 231 |
| 2019 | 126 | 448 | 105 | 375 |
| 2020 | 175 | 615 | 151 | 527 |
| 2021 | 171 | 638 | 143 | 534 |
| 2022 | 197 | 772 | 159 | 625 |
| 2023 | 556 | 1740 | 463 | 1420 |
| 2024 | 807 | 3298 | 640 | 2660 |
| 2025 | 994 | 3995 | 691 | 2872 |
