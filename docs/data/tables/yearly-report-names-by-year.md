# AI labs in yearly reports by year

Table `yearly-report-names-by-year` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One year and one form, with the number of companies that name each lab or model.

Note: anthropic, openai, gemini, llama and deepseek count operating companies found, as minimums for each year and form. Funds and shells stand apart. Gemini, Llama and DeepSeek were counted by script. chatgpt_only and claude_only are at least, and only for 2026.

- Rows: 8
- CSV: [yearly-report-names-by-year.csv](yearly-report-names-by-year.csv)
- Key: `row_id`
- Shown on the site at: `#/analysis/yearly-reports-that-name-ai-labs`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| row_id | id | Form and year of filing. |
| form | string | Form of the yearly report: 10-K, which most companies in the United States use, or 20-F, which is only for foreign companies. |
| year_filed | year | Year in which the report was filed, not the business year it covers. |
| anthropic | integer | Number of operating companies that name Anthropic. |
| openai | integer | Number of operating companies that name OpenAI. |
| gemini | integer | Number of operating companies that name Google’s AI model Gemini. Google’s own parent company is left out. |
| llama | integer | Number of operating companies that name Meta’s AI model Llama. Meta itself is left out. |
| deepseek | integer | Number of operating companies that name DeepSeek, the Chinese AI company or its models. |
| anthropic_funds | integer | Number of funds and trusts that name Anthropic. |
| anthropic_shells | integer | Number of shell companies that name Anthropic. |
| anthropic_all | integer | Operating companies, funds and shells together that name Anthropic. |
| openai_funds | integer | Number of funds and trusts that name OpenAI. |
| openai_shells | integer | Number of shell companies that name OpenAI. |
| openai_all | integer | Operating companies, funds and shells together that name OpenAI. |
| all_filers | integer | Distinct filers of this form, including nonannual reports and amendments. |
| chatgpt_only | integer | Operating companies found that name ChatGPT but not OpenAI. There can be more. Counted only for 2026, blank for earlier years. |
| claude_only | integer | Operating companies found that name the AI model Claude but not Anthropic. There can be more. Counted only for 2026, blank for earlier years. |
| counted_to | date | Last index date covered. Search run Dec. 24, 2026. |

## Rows

All 8 rows.

| row_id | form | year_filed | anthropic | openai | gemini | llama | deepseek | anthropic_funds | anthropic_shells | anthropic_all | openai_funds | openai_shells | openai_all | all_filers | chatgpt_only | claude_only | counted_to |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 10-k-2023 | 10-K | 2023 | 0 | 9 | 0 | 1 | 0 | 0 | 0 | 0 | 3 | 2 | 14 | 7257 |  |  | 2023-12-31 |
| 10-k-2024 | 10-K | 2024 | 6 | 28 | 1 | 1 | 0 | 0 | 0 | 6 | 3 | 1 | 32 | 6779 |  |  | 2024-12-31 |
| 10-k-2025 | 10-K | 2025 | 15 | 40 | 10 | 3 | 5 | 0 | 0 | 15 | 7 | 0 | 47 | 6566 |  |  | 2025-12-31 |
| 10-k-2026 | 10-K | 2026 | 36 | 65 | 29 | 4 | 8 | 3 | 2 | 41 | 15 | 3 | 83 | 6558 | 35 | 14 | 2026-12-23 |
| 20-f-2023 | 20-F | 2023 | 0 | 4 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 4 | 953 |  |  | 2023-12-31 |
| 20-f-2024 | 20-F | 2024 | 3 | 17 | 2 | 0 | 0 | 0 | 0 | 3 | 0 | 0 | 17 | 1003 |  |  | 2024-12-31 |
| 20-f-2025 | 20-F | 2025 | 5 | 21 | 8 | 2 | 19 | 0 | 0 | 5 | 0 | 0 | 21 | 1065 |  |  | 2025-12-31 |
| 20-f-2026 | 20-F | 2026 | 10 | 34 | 17 | 3 | 16 | 0 | 0 | 10 | 0 | 0 | 34 | 1078 | 13 | 8 | 2026-12-23 |
