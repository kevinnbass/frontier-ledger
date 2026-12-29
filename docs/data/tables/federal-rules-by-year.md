# Federal rules by year, and how many name AI

Table `federal-rules-by-year` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One year of the Federal Register’s rules and proposed rules sections.

Note: 2026 is not over: counted through Dec. 23. The sections also hold corrections, agendas and other papers.

- Rows: 8
- CSV: [federal-rules-by-year.csv](federal-rules-by-year.csv)
- Key: `year`
- Shown on the site at: `#/analysis/federal-rules-on-ai`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| year | year | Year of printing. |
| through | date | Last day counted. |
| all_rules | integer | Documents of every kind in the Register’s rules section, by its own count. |
| all_proposed | integer | Documents of every kind in its proposed rules section. |
| all_documents | integer | The two sections together. |
| naming_ai | integer | Documents this search identified as naming AI in the two sections. |
| about_ai | integer | Matches this site classified as about AI. |
| among_other_things | integer | Of these, AI is one of several things. |
| only_mentioned | integer | Of these, AI is only mentioned. |
| chips | integer | Of these, on chips and the trade blacklist. |
| letters_only | integer | Of the documents that name AI, those that write only the letters AI and never the words. |
| naming_per_1000 | number | Documents that name AI for every 1,000 in the two sections. |

## Rows

All 8 rows.

| year | through | all_rules | all_proposed | all_documents | naming_ai | about_ai | among_other_things | only_mentioned | chips | letters_only | naming_per_1000 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 2019 | 2019-12-31 | 2964 | 2132 | 5096 | 11 | 0 | 0 | 11 | 0 | 0 | 2.2 |
| 2020 | 2020-12-31 | 3352 | 2149 | 5501 | 28 | 0 | 11 | 17 | 0 | 3 | 5.1 |
| 2021 | 2021-12-31 | 3257 | 2094 | 5351 | 28 | 0 | 9 | 19 | 0 | 0 | 5.2 |
| 2022 | 2022-12-31 | 3168 | 2044 | 5212 | 39 | 0 | 9 | 28 | 2 | 3 | 7.5 |
| 2023 | 2023-12-31 | 3018 | 2102 | 5120 | 49 | 5 | 12 | 28 | 4 | 3 | 9.6 |
| 2024 | 2024-12-31 | 3248 | 1769 | 5017 | 97 | 13 | 26 | 55 | 3 | 3 | 19.3 |
| 2025 | 2025-12-31 | 2441 | 1498 | 3939 | 62 | 5 | 22 | 31 | 4 | 3 | 15.7 |
| 2026 | 2026-12-23 | 2895 | 1787 | 4682 | 149 | 15 | 40 | 90 | 4 | 19 | 31.8 |
