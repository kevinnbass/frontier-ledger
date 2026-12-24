# How much lobbying names AI

Table `ai-lobbying-ai-share` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One company, with the lines of its own lobbying reports and how many name AI, for each year from 2021.

Note: Counts lines, not money or time. One line can cover many subjects.

- Rows: 22
- CSV: [ai-lobbying-ai-share.csv](ai-lobbying-ai-share.csv)
- Key: `company`
- Shown on the site at: `#/analysis/ai-lobbying-ai-share`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| company | ai-lobbying-growth | company | 22 | 0 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| company | string | Company or advocacy body the row is counted for, under the stated map of names and units. |
| company_kind | string | Kind of organization: lab, big technology, chips and computing, enterprise software, defense and space, investor or advocacy body. This site’s grouping. |
| lines_2021 | integer | Issue lines on the company’s own reports for 2021. |
| naming_ai_2021 | integer | Those lines that name AI under the word rule, 2021. |
| share_2021_percent | number | Lines naming AI per 100 lines, 2021, one decimal. Blank without an own report. |
| lines_2022 | integer | Issue lines on the company’s own reports for 2022. |
| naming_ai_2022 | integer | Those lines that name AI under the word rule, 2022. |
| share_2022_percent | number | Lines naming AI per 100 lines, 2022, one decimal. Blank without an own report. |
| lines_2023 | integer | Issue lines on the company’s own reports for 2023. |
| naming_ai_2023 | integer | Those lines that name AI under the word rule, 2023. |
| share_2023_percent | number | Lines naming AI per 100 lines, 2023, one decimal. Blank without an own report. |
| lines_2024 | integer | Issue lines on the company’s own reports for 2024. |
| naming_ai_2024 | integer | Those lines that name AI under the word rule, 2024. |
| share_2024_percent | number | Lines naming AI per 100 lines, 2024, one decimal. Blank without an own report. |
| lines_2025 | integer | Issue lines on the company’s own reports for 2025. |
| naming_ai_2025 | integer | Those lines that name AI under the word rule, 2025. |
| share_2025_percent | number | Lines naming AI per 100 lines, 2025, one decimal. Blank without an own report. |
| lines_2026 | integer | Issue lines on the company’s own reports for 2026 (three quarters). |
| naming_ai_2026 | integer | Those lines that name AI under the word rule, 2026. |
| share_2026_percent | number | Lines naming AI per 100 lines, 2026, one decimal. Blank without an own report. |

## Rows

All 22 rows.

| company | company_kind | lines_2021 | naming_ai_2021 | share_2021_percent | lines_2022 | naming_ai_2022 | share_2022_percent | lines_2023 | naming_ai_2023 | share_2023_percent | lines_2024 | naming_ai_2024 | share_2024_percent | lines_2025 | naming_ai_2025 | share_2025_percent | lines_2026 | naming_ai_2026 | share_2026_percent |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Anthropic | lab | 0 | 0 |  | 0 | 0 |  | 0 | 0 |  | 8 | 8 | 100.0 | 14 | 13 | 92.9 | 15 | 15 | 100.0 |
| Center for AI Safety Action Fund | advocacy body | 0 | 0 |  | 0 | 0 |  | 3 | 3 | 100.0 | 6 | 6 | 100.0 | 6 | 6 | 100.0 | 9 | 9 | 100.0 |
| Nvidia | chips and computing | 0 | 0 |  | 0 | 0 |  | 0 | 0 |  | 0 | 0 |  | 20 | 20 | 100.0 | 15 | 15 | 100.0 |
| OpenAI | lab | 0 | 0 |  | 0 | 0 |  | 3 | 3 | 100.0 | 11 | 11 | 100.0 | 12 | 12 | 100.0 | 9 | 9 | 100.0 |
| Americans for Responsible Innovation | advocacy body | 0 | 0 |  | 0 | 0 |  | 0 | 0 |  | 10 | 10 | 100.0 | 21 | 18 | 85.7 | 21 | 19 | 90.5 |
| CoreWeave | chips and computing | 0 | 0 |  | 0 | 0 |  | 0 | 0 |  | 0 | 0 |  | 9 | 9 | 100.0 | 12 | 10 | 83.3 |
| Scale AI | lab | 3 | 3 | 100.0 | 9 | 9 | 100.0 | 11 | 11 | 100.0 | 12 | 12 | 100.0 | 18 | 18 | 100.0 | 15 | 12 | 80.0 |
| Encode AI | advocacy body | 0 | 0 |  | 0 | 0 |  | 0 | 0 |  | 0 | 0 |  | 11 | 1 | 9.1 | 3 | 2 | 66.7 |
| Oracle | enterprise software | 66 | 12 | 18.2 | 80 | 12 | 15.0 | 78 | 20 | 25.6 | 59 | 23 | 39.0 | 60 | 35 | 58.3 | 44 | 29 | 65.9 |
| Salesforce | enterprise software | 24 | 4 | 16.7 | 22 | 3 | 13.6 | 14 | 4 | 28.6 | 14 | 4 | 28.6 | 15 | 4 | 26.7 | 7 | 4 | 57.1 |
| AMD | chips and computing | 11 | 0 | 0.0 | 12 | 0 | 0.0 | 12 | 3 | 25.0 | 12 | 4 | 33.3 | 11 | 3 | 27.3 | 6 | 3 | 50.0 |
| Intel | chips and computing | 45 | 0 | 0.0 | 59 | 0 | 0.0 | 65 | 4 | 6.2 | 60 | 7 | 11.7 | 58 | 18 | 31.0 | 43 | 18 | 41.9 |
| Google | big technology | 66 | 4 | 6.1 | 68 | 4 | 5.9 | 70 | 14 | 20.0 | 76 | 20 | 26.3 | 73 | 22 | 30.1 | 57 | 22 | 38.6 |
| Microsoft | big technology | 52 | 4 | 7.7 | 52 | 4 | 7.7 | 52 | 7 | 13.5 | 52 | 8 | 15.4 | 52 | 8 | 15.4 | 39 | 11 | 28.2 |
| Andreessen Horowitz | investor | 0 | 0 |  | 0 | 0 |  | 23 | 7 | 30.4 | 30 | 8 | 26.7 | 32 | 8 | 25.0 | 26 | 6 | 23.1 |
| Amazon | big technology | 92 | 7 | 7.6 | 92 | 8 | 8.7 | 92 | 4 | 4.3 | 91 | 13 | 14.3 | 88 | 16 | 18.2 | 69 | 13 | 18.8 |
| IBM | enterprise software | 41 | 12 | 29.3 | 36 | 5 | 13.9 | 34 | 7 | 20.6 | 37 | 21 | 56.8 | 26 | 10 | 38.5 | 18 | 3 | 16.7 |
| Apple | big technology | 58 | 0 | 0.0 | 52 | 0 | 0.0 | 54 | 2 | 3.7 | 53 | 7 | 13.2 | 52 | 8 | 15.4 | 39 | 6 | 15.4 |
| Meta | big technology | 60 | 9 | 15.0 | 56 | 8 | 14.3 | 38 | 4 | 10.5 | 40 | 4 | 10.0 | 40 | 4 | 10.0 | 30 | 3 | 10.0 |
| SpaceX | defense and space | 16 | 0 | 0.0 | 16 | 0 | 0.0 | 19 | 0 | 0.0 | 20 | 0 | 0.0 | 28 | 0 | 0.0 | 27 | 2 | 7.4 |
| Anduril | defense and space | 11 | 0 | 0.0 | 14 | 0 | 0.0 | 17 | 0 | 0.0 | 16 | 0 | 0.0 | 19 | 0 | 0.0 | 18 | 0 | 0.0 |
| Palantir | defense and space | 8 | 0 | 0.0 | 10 | 0 | 0.0 | 15 | 2 | 13.3 | 4 | 2 | 50.0 | 5 | 0 | 0.0 | 6 | 0 | 0.0 |
