# AI bills lobbied on and sides on record

Table `ai-bill-sides-by-client` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One company, trade group or union with the California AI bills it lobbied on and those where a side is on record.

Note: Each is counted on the bills it lobbied on itself. The bills differ from one to another.

- Rows: 12
- CSV: [ai-bill-sides-by-client.csv](ai-bill-sides-by-client.csv)
- Key: `client`
- Shown on the site at: `#/analysis/amazon-on-california-ai-bills`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| client | id | Company, trade group or union. |
| kind | string | AI company, trade group or union. |
| bills_lobbied | integer | California AI bills that its own or its lobbying firms’ reports name. |
| side_in_reports | integer | Those on which a committee or floor report gives its side. |
| for_in_reports | integer | For, with or without conditions. |
| against_in_reports | integer | Against, with or without conditions. |
| no_side_in_reports | integer | Those without a side in these reports. |
| side_anywhere | integer | Those with a side in these reports or in letters, statements, sponsors’ releases or the press, as far as this site found them. |
| bills_shared_with_amazon | integer | Those of its bills that Amazon lobbied on as well. |
| side_on_those | integer | Those of the shared bills on which a committee or floor report gives its side. |
| lobbying_reports_searched | integer | Quarterly lobbying reports since 2019, its own and its lobbying firms’, whose text was searched for words of a side. |
| lobbying_reports_with_a_side | integer | Those that put such a word beside a bill. |
| first_period | string | First quarter with an AI bill. |
| lobbying_through | date | Last day of the last quarter counted. |

## Rows

All 12 rows.

| client | kind | bills_lobbied | side_in_reports | for_in_reports | against_in_reports | no_side_in_reports | side_anywhere | bills_shared_with_amazon | side_on_those | lobbying_reports_searched | lobbying_reports_with_a_side | first_period | lobbying_through |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Amazon | AI company | 56 | 0 | 0 | 0 | 56 | 0 | 56 | 0 | 173 | 0 | 2019 Q2 | 2026-09-30 |
| Meta | AI company | 47 | 0 | 0 | 0 | 47 | 0 | 34 | 0 | 129 | 0 | 2020 Q2 | 2026-09-30 |
| Google | AI company | 44 | 3 | 1 | 2 | 41 | 3 | 34 | 2 | 109 | 0 | 2020 Q1 | 2026-09-30 |
| Microsoft | AI company | 21 | 3 | 3 | 0 | 18 | 4 | 17 | 2 | 69 | 0 | 2023 Q1 | 2026-09-30 |
| OpenAI | AI company | 19 | 2 | 2 | 0 | 17 | 6 | 14 | 1 | 20 | 0 | 2024 Q2 | 2026-09-30 |
| IBM | AI company | 13 | 1 | 0 | 1 | 12 | 1 | 12 | 1 | 87 | 0 | 2023 Q4 | 2026-09-30 |
| Anthropic | AI company | 9 | 3 | 3 | 0 | 6 | 3 | 8 | 3 | 15 | 0 | 2024 Q3 | 2026-09-30 |
| Apple | AI company | 9 | 0 | 0 | 0 | 9 | 0 | 8 | 0 | 62 | 0 | 2020 Q1 | 2026-09-30 |
| TechNet | Trade group | 81 | 61 | 14 | 47 | 20 | 61 | 48 | 42 | 80 | 0 | 2019 Q2 | 2026-09-30 |
| California Chamber of Commerce | Trade group | 79 | 54 | 6 | 48 | 25 | 54 | 49 | 40 | 114 | 0 | 2020 Q1 | 2026-09-30 |
| California Nurses Association | Union | 76 | 15 | 14 | 1 | 61 | 15 | 42 | 13 | 43 | 0 | 2019 Q1 | 2026-09-30 |
| SEIU California | Union | 29 | 20 | 19 | 1 | 9 | 20 | 22 | 14 | 104 | 0 | 2019 Q1 | 2026-09-30 |
