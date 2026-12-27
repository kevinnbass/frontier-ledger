# AI companies named in Congress by year

Table `ai-names-in-speeches-by-year` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One AI company or product in one year of the Congressional Record, with the floor speeches that named it.

Note: Do not add the names: one speech can name several. The numbers of all speeches repeat beside every name.

- Rows: 52
- CSV: [ai-names-in-speeches-by-year.csv](ai-names-in-speeches-by-year.csv)
- Key: `name`, `year`
- Shown on the site at: `#/analysis/ai-companies-named-in-congress`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| name | ai-names-in-speeches-totals | name | 52 | 0 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| name | string | Company or product. |
| year | integer | Calendar year. 2026 runs through December 21, 2026. |
| kind | string | company or product. |
| floor_speeches | integer | Speeches on the House and Senate floor that named it. A speech that names several counts once under each. Do not add the names. |
| house | integer | Of these, on the House floor. |
| senate | integer | Of these, on the Senate floor. |
| members | integer | Different members who named it on the floor. |
| by_democrats | integer | Floor speeches by Democrats, by the party of the day. |
| by_republicans | integer | Floor speeches by Republicans, by the party of the day. |
| by_independents | integer | Floor speeches by independents, by the party of the day. |
| extensions | integer | Statements in the Extensions of Remarks that named it. Not in the floor count. |
| handed_in | integer | Senate statements that named it and were handed in and not spoken. The Record prints them between two bullets. Not in the floor count. |
| inserted_only | integer | Items where the name stands only in a letter, article, bill text, list or passage set in small type. Not in the floor count. |
| other_meaning | integer | Items read and left out because the word means another person or thing, such as Claude Pepper or the Gemini space program. |
| verb | integer | Speeches left out because Google, with a capital, only stands for looking something up. A named product, such as Google Maps, counts, and so does a passage on what a search shows or leaves behind. |
| all_floor_speeches | integer | All floor speeches of that year by the same rule, whatever they name. Senate statements that were handed in and not spoken are left out. The same number stands beside every name. The years have about 41,000 in all. A second program, which skips most passages where a member goes on without being named again and keeps statements printed twice, counted 1.1 percent fewer. The share of speeches with one of the names is 0.74 percent by this count and 0.75 percent by the second. |
| all_handed_in | integer | Senate statements of at least 100 words in that year, whatever they name, that were handed in and not spoken. Not in the number of all floor speeches. The same number stands beside every name. |
| ai_floor_speeches | integer | Of all floor speeches, those that say artificial intelligence, spelled out. |
| ai_or_short_floor_speeches | integer | Of all floor speeches, those that say artificial intelligence or the short form AI. |

## Rows

All 52 rows.

| name | year | kind | floor_speeches | house | senate | members | by_democrats | by_republicans | by_independents | extensions | handed_in | inserted_only | other_meaning | verb | all_floor_speeches | all_handed_in | ai_floor_speeches | ai_or_short_floor_speeches |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Anthropic | 2023 | company | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 10086 | 471 | 85 | 128 |
| Anthropic | 2024 | company | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 9902 | 397 | 80 | 144 |
| Anthropic | 2025 | company | 2 | 1 | 1 | 2 | 0 | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 11020 | 357 | 139 | 344 |
| Anthropic | 2026 | company | 15 | 5 | 10 | 10 | 8 | 3 | 4 | 0 | 0 | 1 | 0 | 0 | 9679 | 425 | 150 | 361 |
| OpenAI | 2023 | company | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 10086 | 471 | 85 | 128 |
| OpenAI | 2024 | company | 6 | 4 | 2 | 2 | 2 | 4 | 0 | 0 | 0 | 0 | 0 | 0 | 9902 | 397 | 80 | 144 |
| OpenAI | 2025 | company | 4 | 2 | 2 | 4 | 1 | 2 | 1 | 0 | 0 | 1 | 0 | 0 | 11020 | 357 | 139 | 344 |
| OpenAI | 2026 | company | 20 | 7 | 13 | 12 | 10 | 4 | 6 | 0 | 0 | 1 | 0 | 0 | 9679 | 425 | 150 | 361 |
| Nvidia | 2023 | company | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 10086 | 471 | 85 | 128 |
| Nvidia | 2024 | company | 1 | 1 | 0 | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 9902 | 397 | 80 | 144 |
| Nvidia | 2025 | company | 8 | 2 | 6 | 6 | 8 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 11020 | 357 | 139 | 344 |
| Nvidia | 2026 | company | 42 | 24 | 18 | 33 | 31 | 11 | 0 | 0 | 0 | 2 | 0 | 0 | 9679 | 425 | 150 | 361 |
| Google | 2023 | company | 19 | 10 | 9 | 19 | 7 | 12 | 0 | 1 | 1 | 3 | 0 | 14 | 10086 | 471 | 85 | 128 |
| Google | 2024 | company | 24 | 11 | 13 | 19 | 13 | 11 | 0 | 4 | 0 | 3 | 0 | 10 | 9902 | 397 | 80 | 144 |
| Google | 2025 | company | 27 | 7 | 20 | 20 | 20 | 7 | 0 | 1 | 0 | 0 | 0 | 10 | 11020 | 357 | 139 | 344 |
| Google | 2026 | company | 26 | 12 | 14 | 23 | 9 | 14 | 3 | 0 | 0 | 7 | 0 | 3 | 9679 | 425 | 150 | 361 |
| Microsoft | 2023 | company | 10 | 3 | 7 | 10 | 4 | 6 | 0 | 2 | 0 | 1 | 0 | 0 | 10086 | 471 | 85 | 128 |
| Microsoft | 2024 | company | 14 | 4 | 10 | 11 | 6 | 8 | 0 | 1 | 0 | 0 | 0 | 0 | 9902 | 397 | 80 | 144 |
| Microsoft | 2025 | company | 18 | 6 | 12 | 15 | 11 | 6 | 1 | 2 | 0 | 2 | 0 | 0 | 11020 | 357 | 139 | 344 |
| Microsoft | 2026 | company | 13 | 6 | 7 | 11 | 6 | 4 | 3 | 2 | 1 | 3 | 0 | 0 | 9679 | 425 | 150 | 361 |
| Meta | 2023 | company | 9 | 3 | 6 | 9 | 4 | 5 | 0 | 0 | 0 | 2 | 1 | 0 | 10086 | 471 | 85 | 128 |
| Meta | 2024 | company | 14 | 2 | 12 | 8 | 8 | 6 | 0 | 0 | 0 | 0 | 2 | 0 | 9902 | 397 | 80 | 144 |
| Meta | 2025 | company | 24 | 3 | 21 | 15 | 12 | 7 | 5 | 1 | 0 | 4 | 1 | 0 | 11020 | 357 | 139 | 344 |
| Meta | 2026 | company | 21 | 5 | 16 | 15 | 10 | 7 | 4 | 0 | 0 | 4 | 1 | 0 | 9679 | 425 | 150 | 361 |
| xAI | 2023 | company | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 10086 | 471 | 85 | 128 |
| xAI | 2024 | company | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 9902 | 397 | 80 | 144 |
| xAI | 2025 | company | 1 | 1 | 0 | 1 | 0 | 1 | 0 | 0 | 0 | 1 | 0 | 0 | 11020 | 357 | 139 | 344 |
| xAI | 2026 | company | 4 | 2 | 2 | 3 | 1 | 1 | 2 | 0 | 0 | 1 | 0 | 0 | 9679 | 425 | 150 | 361 |
| DeepSeek | 2023 | company | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 10086 | 471 | 85 | 128 |
| DeepSeek | 2024 | company | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 9902 | 397 | 80 | 144 |
| DeepSeek | 2025 | company | 11 | 2 | 9 | 6 | 8 | 3 | 0 | 0 | 0 | 7 | 0 | 0 | 11020 | 357 | 139 | 344 |
| DeepSeek | 2026 | company | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 3 | 0 | 0 | 9679 | 425 | 150 | 361 |
| Huawei | 2023 | company | 9 | 3 | 6 | 8 | 2 | 7 | 0 | 0 | 0 | 4 | 0 | 0 | 10086 | 471 | 85 | 128 |
| Huawei | 2024 | company | 15 | 12 | 3 | 11 | 3 | 12 | 0 | 0 | 0 | 4 | 0 | 0 | 9902 | 397 | 80 | 144 |
| Huawei | 2025 | company | 9 | 6 | 3 | 9 | 4 | 5 | 0 | 0 | 0 | 5 | 0 | 0 | 11020 | 357 | 139 | 344 |
| Huawei | 2026 | company | 2 | 1 | 1 | 2 | 1 | 1 | 0 | 0 | 0 | 8 | 0 | 0 | 9679 | 425 | 150 | 361 |
| ChatGPT | 2023 | product | 3 | 1 | 2 | 3 | 2 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 10086 | 471 | 85 | 128 |
| ChatGPT | 2024 | product | 10 | 8 | 2 | 6 | 4 | 6 | 0 | 0 | 0 | 0 | 0 | 0 | 9902 | 397 | 80 | 144 |
| ChatGPT | 2025 | product | 9 | 2 | 7 | 8 | 6 | 3 | 0 | 0 | 0 | 0 | 0 | 0 | 11020 | 357 | 139 | 344 |
| ChatGPT | 2026 | product | 5 | 1 | 4 | 5 | 2 | 3 | 0 | 0 | 0 | 1 | 0 | 0 | 9679 | 425 | 150 | 361 |
| Claude | 2023 | product | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 18 | 0 | 10086 | 471 | 85 | 128 |
| Claude | 2024 | product | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 11 | 0 | 9902 | 397 | 80 | 144 |
| Claude | 2025 | product | 1 | 1 | 0 | 1 | 0 | 1 | 0 | 0 | 0 | 0 | 5 | 0 | 11020 | 357 | 139 | 344 |
| Claude | 2026 | product | 3 | 2 | 1 | 2 | 0 | 2 | 1 | 0 | 0 | 0 | 12 | 0 | 9679 | 425 | 150 | 361 |
| Gemini | 2023 | product | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 8 | 0 | 10086 | 471 | 85 | 128 |
| Gemini | 2024 | product | 1 | 1 | 0 | 1 | 0 | 1 | 0 | 0 | 0 | 0 | 8 | 0 | 9902 | 397 | 80 | 144 |
| Gemini | 2025 | product | 2 | 1 | 1 | 2 | 0 | 2 | 0 | 0 | 0 | 0 | 1 | 0 | 11020 | 357 | 139 | 344 |
| Gemini | 2026 | product | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 3 | 0 | 9679 | 425 | 150 | 361 |
| Grok | 2023 | product | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 10086 | 471 | 85 | 128 |
| Grok | 2024 | product | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 9902 | 397 | 80 | 144 |
| Grok | 2025 | product | 2 | 1 | 1 | 2 | 2 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 11020 | 357 | 139 | 344 |
| Grok | 2026 | product | 3 | 2 | 1 | 3 | 3 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 9679 | 425 | 150 | 361 |
