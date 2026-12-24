# AI names in the inventories, by year

Table `agency-ai-names-by-year` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One company or AI product name, counted by year in the federal AI inventories.

Note: Rows overlap: an entry that names Azure OpenAI counts for OpenAI and for Microsoft, and Gemini and Copilot are parts of the Google and Microsoft rows. Never add rows.

- Rows: 11
- CSV: [agency-ai-names-by-year.csv](agency-ai-names-by-year.csv)
- Key: `name_key`
- Shown on the site at: `#/analysis/agency-ai-use-cases`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| name_key | id | Short key of the name. |
| company | string | Company the name belongs to. |
| name | string | Names counted together in the row. |
| agencies_2023 | integer | Agencies whose 2023 inventory prints the name. |
| agencies_2024 | integer | Agencies whose 2024 inventory prints the name. |
| agencies_2025 | integer | Agencies whose 2025 inventory prints the name, in an entry of its own or in the short form. Each agency counts once. |
| entries_2023 | integer | Own entries of 2023 that print the name. |
| entries_2024 | integer | Own entries of 2024 that print the name. |
| entries_2025 | integer | Own entries of 2025 that print the name. |
| short_lines_2025 | integer | Lines of the 2025 short form that print the name. Do not add them to the entries. |
| in_use_2025 | integer | Own entries of 2025 at the stage in use. |
| pilot_2025 | integer | Own entries of 2025 at the stage pilot or testing. |
| planned_2025 | integer | Own entries of 2025 planned or in development. |
| retired_2025 | integer | Own entries of 2025 marked retired. |
| no_stage_2025 | integer | Own entries of 2025 without a stage. |

## Rows

All 11 rows.

| name_key | company | name | agencies_2023 | agencies_2024 | agencies_2025 | entries_2023 | entries_2024 | entries_2025 | short_lines_2025 | in_use_2025 | pilot_2025 | planned_2025 | retired_2025 | no_stage_2025 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| anthropic | Anthropic | Claude or Anthropic | 0 | 1 | 12 | 0 | 1 | 14 | 26 | 3 | 7 | 2 | 0 | 2 |
| openai | OpenAI | ChatGPT, GPT or OpenAI | 3 | 15 | 26 | 3 | 54 | 98 | 63 | 37 | 29 | 23 | 6 | 3 |
| gemini | Google | Gemini | 0 | 4 | 14 | 0 | 4 | 23 | 32 | 9 | 2 | 8 | 0 | 4 |
| copilot | Microsoft | Copilot | 0 | 12 | 42 | 0 | 21 | 51 | 211 | 14 | 18 | 13 | 0 | 6 |
| meta | Meta | Llama or Meta | 0 | 5 | 7 | 0 | 6 | 8 | 1 | 3 | 3 | 1 | 0 | 1 |
| xai | xAI | Grok or xAI | 0 | 0 | 4 | 0 | 0 | 3 | 3 | 0 | 3 | 0 | 0 | 0 |
| google | Google | Google, any product | 4 | 11 | 28 | 4 | 29 | 59 | 59 | 26 | 8 | 15 | 2 | 8 |
| microsoft | Microsoft | Microsoft, any product | 4 | 23 | 45 | 5 | 117 | 224 | 250 | 112 | 43 | 52 | 8 | 9 |
| amazon | Amazon | Amazon, any product | 3 | 12 | 21 | 3 | 50 | 66 | 13 | 30 | 12 | 18 | 0 | 6 |
| palantir | Palantir | Palantir | 0 | 4 | 7 | 0 | 12 | 27 | 3 | 22 | 5 | 0 | 0 | 0 |
| nvidia | Nvidia | Nvidia | 1 | 0 | 2 | 1 | 0 | 2 | 0 | 0 | 1 | 1 | 0 | 0 |
