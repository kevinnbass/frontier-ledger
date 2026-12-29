# AI companies named in hearings

Table `ai-companies-in-hearings` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One of ten companies, with the hearings since 2023 that name AI and the company.

Note: Named is neither praise nor blame, and often on matters other than AI.

- Rows: 10
- CSV: [ai-companies-in-hearings.csv](ai-companies-in-hearings.csv)
- Key: `company`
- Shown on the site at: `#/analysis/ai-in-congress-hearings`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| company | id | Name of the company searched for. |
| y2023 | integer | Hearings of 2023 that name AI and the company. |
| y2024 | integer | Hearings of 2024 that name AI and the company. |
| y2025 | integer | Hearings of 2025 that name AI and the company. |
| y2026 | integer | Hearings of 2026 that name AI and the company. |
| hearings | integer | All such hearings since January 2023. |
| of | integer | Printed hearings since January 2023 that name AI. |
| percent | number | Share of these in percent. |
| house | integer | Of the hearings that name the company, those of the House. |
| senate | integer | Those of the Senate. |
| once | integer | Those where the company’s name stands once only. |
| first_day | date | Day of the first of these hearings. |
| last_day | date | Day of the last of these hearings. |

## Rows

All 10 rows.

| company | y2023 | y2024 | y2025 | y2026 | hearings | of | percent | house | senate | once | first_day | last_day |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Google | 90 | 84 | 98 | 31 | 303 | 1111 | 27.3 | 166 | 128 | 141 | 2023-01-03 | 2026-07-30 |
| Microsoft | 72 | 63 | 85 | 20 | 240 | 1111 | 21.6 | 140 | 95 | 131 | 2023-01-03 | 2026-07-14 |
| Amazon | 50 | 43 | 78 | 19 | 190 | 1111 | 17.1 | 109 | 77 | 101 | 2023-01-03 | 2026-07-14 |
| Huawei | 49 | 30 | 38 | 12 | 129 | 1111 | 11.6 | 67 | 57 | 45 | 2023-01-03 | 2026-09-02 |
| Meta | 33 | 27 | 52 | 13 | 125 | 1111 | 11.3 | 64 | 61 | 50 | 2023-01-03 | 2026-07-29 |
| OpenAI | 21 | 20 | 35 | 12 | 88 | 1111 | 7.9 | 48 | 39 | 43 | 2023-02-14 | 2026-09-15 |
| Nvidia | 6 | 12 | 25 | 10 | 53 | 1111 | 4.8 | 32 | 19 | 25 | 2023-07-18 | 2026-07-30 |
| Anthropic | 4 | 8 | 20 | 18 | 50 | 1111 | 4.5 | 30 | 19 | 22 | 2023-05-16 | 2026-09-15 |
| DeepSeek | 0 | 1 | 41 | 5 | 47 | 1111 | 4.2 | 32 | 15 | 22 | 2024-09-12 | 2026-07-21 |
| xAI | 1 | 0 | 7 | 3 | 11 | 1111 | 1.0 | 4 | 7 | 6 | 2023-04-27 | 2026-06-25 |
