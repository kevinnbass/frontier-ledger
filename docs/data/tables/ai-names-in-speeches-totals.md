# AI companies named in Congress, totals

Table `ai-names-in-speeches-totals` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One AI company or product, with the floor speeches in Congress that named it since January 2023.

Note: Do not add the names: one speech can name several. 2026 runs through December 21.

- Rows: 13
- CSV: [ai-names-in-speeches-totals.csv](ai-names-in-speeches-totals.csv)
- Key: `name`
- Shown on the site at: `#/analysis/ai-companies-named-in-congress`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| name | string | Company or product. |
| kind | string | company or product. |
| maker | string | For a product, the company that makes it. |
| y2023 | integer | Floor speeches in 2023 that named it. |
| y2024 | integer | Floor speeches in 2024 that named it. |
| y2025 | integer | Floor speeches in 2025 that named it. |
| y2026 | integer | Floor speeches in 2026 through December 21 that named it. |
| floor_speeches | integer | Speeches on the House and Senate floor that named it. A speech that names several counts once under each. Do not add the names. |
| house | integer | Of these, on the House floor. |
| senate | integer | Of these, on the Senate floor. |
| members | integer | Different members who named it on the floor. |
| by_democrats | integer | Floor speeches by Democrats, by the party of the day. |
| by_republicans | integer | Floor speeches by Republicans, by the party of the day. |
| by_independents | integer | Floor speeches by independents, by the party of the day. |
| extensions | integer | Statements of at least 100 words in the Extensions of Remarks that named it. Not in the floor count. |
| handed_in | integer | Senate statements that named it and were handed in and not spoken. The Record prints them between two bullets. Not in the floor count. |
| inserted_only | integer | Items where the name stands only in a letter, article, bill text, list or passage set in small type, or in the President’s address. Not in the floor count. Anthropic has one, a line in the list of letters the House received: notice from the Secretary of War of a finding that the use of its products in certain purchases of the department presents a significant supply chain risk, printed on March 24, 2026. |
| other_meaning | integer | Items read and left out because the word means another person or thing, such as Claude Pepper or the Gemini space program. |
| verb | integer | Speeches left out because Google, with a capital, only stands for looking something up. A named product, such as Google Maps, counts, and so does a passage on what a search shows or leaves behind. |
| most_by_one_member | integer | Most floor speeches by one member that named it. |
| most_often | string | Member or members with that number, with party and state. |

## Rows

All 13 rows.

| name | kind | maker | y2023 | y2024 | y2025 | y2026 | floor_speeches | house | senate | members | by_democrats | by_republicans | by_independents | extensions | handed_in | inserted_only | other_meaning | verb | most_by_one_member | most_often |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Google | company |  | 19 | 24 | 27 | 26 | 96 | 40 | 56 | 63 | 49 | 44 | 3 | 6 | 1 | 12 | 0 | 37 | 8 | Edward J. Markey (D-MA) |
| Meta | company |  | 9 | 14 | 24 | 21 | 68 | 13 | 55 | 33 | 34 | 25 | 9 | 1 | 0 | 9 | 5 | 0 | 12 | Marsha Blackburn (R-TN) |
| Microsoft | company |  | 10 | 14 | 18 | 13 | 55 | 19 | 36 | 38 | 27 | 24 | 4 | 7 | 1 | 6 | 0 | 0 | 4 | Bernard Sanders (I-VT); Maria Cantwell (D-WA) |
| Nvidia | company |  | 0 | 1 | 8 | 42 | 51 | 27 | 24 | 37 | 40 | 11 | 0 | 0 | 0 | 3 | 0 | 0 | 8 | Charles E. Schumer (D-NY) |
| Huawei | company |  | 9 | 15 | 9 | 2 | 35 | 22 | 13 | 26 | 10 | 25 | 0 | 0 | 0 | 22 | 0 | 0 | 3 | Robert E. Latta (R-OH); Stacey E. Plaskett (D-VI) |
| OpenAI | company |  | 0 | 6 | 4 | 20 | 30 | 13 | 17 | 15 | 13 | 10 | 7 | 0 | 0 | 2 | 0 | 0 | 7 | Bernard Sanders (I-VT) |
| ChatGPT | product | OpenAI | 3 | 10 | 9 | 5 | 27 | 12 | 15 | 18 | 14 | 13 | 0 | 0 | 0 | 1 | 0 | 0 | 5 | David Schweikert (R-AZ) |
| Anthropic | company |  | 0 | 0 | 2 | 15 | 17 | 6 | 11 | 11 | 8 | 4 | 5 | 0 | 0 | 1 | 0 | 0 | 5 | Bernard Sanders (I-VT) |
| DeepSeek | company |  | 0 | 0 | 11 | 0 | 11 | 2 | 9 | 6 | 8 | 3 | 0 | 0 | 0 | 11 | 0 | 0 | 5 | Charles E. Schumer (D-NY) |
| Grok | product | xAI | 0 | 0 | 2 | 3 | 5 | 3 | 2 | 5 | 5 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | one speech each |
| xAI | company |  | 0 | 0 | 1 | 4 | 5 | 3 | 2 | 4 | 1 | 2 | 2 | 0 | 0 | 2 | 0 | 0 | 2 | Bernard Sanders (I-VT) |
| Claude | product | Anthropic | 0 | 0 | 1 | 3 | 4 | 3 | 1 | 3 | 0 | 3 | 1 | 0 | 0 | 0 | 46 | 0 | 2 | David Schweikert (R-AZ) |
| Gemini | product | Google | 0 | 1 | 2 | 0 | 3 | 2 | 1 | 2 | 0 | 3 | 0 | 0 | 0 | 0 | 20 | 0 | 2 | Kevin Kiley (R-CA) |
