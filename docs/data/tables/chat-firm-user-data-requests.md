# Requests to OpenAI and Anthropic

Table `chat-firm-user-data-requests` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One half-year in OpenAI’s or Anthropic’s reports on government requests for user data.

Note: OpenAI from January 2023 to June 2026, Anthropic from January 2024 to December 2025. The two companies count accounts differently.

- Rows: 11
- CSV: [chat-firm-user-data-requests.csv](chat-firm-user-data-requests.csv)
- Key: `row_id`
- Shown on the site at: `#/analysis/government-requests-to-ai-companies`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| company | user-data-request-reports | company | 11 | 0 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| row_id | id | Company and half-year. |
| company | string | OpenAI or Anthropic. |
| period | string | Half-year the report covers. |
| first_day | date | First day of that half-year. |
| last_day | date | Last day of that half-year. |
| requests | integer | Requests received: content, other data and emergencies together. |
| content_requests | integer | Requests for content, such as what a user typed. |
| non_content_requests | integer | Requests for other data, such as a name or an email address. |
| emergency_requests | integer | Requests in an emergency with danger of death or serious injury. |
| requests_with_data | integer | Requests in which the company handed over data. Blank where the report’s number cannot be a number of requests. |
| accounts | integer | Accounts, as the company counts them; see the next column. |
| accounts_mean | string | What the company counts as accounts. |
| note | string | What stands out in the report. |
| url | url | Address of the company’s report. |
| with_data_shown | string | Requests with data as the page shows them, in words where there is no usable number. |

## Rows

All 11 rows.

| row_id | company | period | first_day | last_day | requests | content_requests | non_content_requests | emergency_requests | requests_with_data | accounts | accounts_mean | note | url | with_data_shown |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| openai-2023h1 | OpenAI | Jan. to June 2023 | 2023-01-01 | 2023-06-30 | 6 | 0 | 6 | 0 | 3 | 7 | Accounts whose data was handed over |  | https://cdn.openai.com/trust-and-transparency/report-2023h1-government-requests-for-user-data.pdf | 3 |
| openai-2023h2 | OpenAI | July to Dec. 2023 | 2023-07-01 | 2023-12-31 | 14 | 0 | 14 | 0 | 5 | 20 | Accounts whose data was handed over |  | https://cdn.openai.com/trust-and-transparency/report-2023h2-government-requests-for-user-data.pdf | 5 |
| openai-2024h1 | OpenAI | Jan. to June 2024 | 2024-01-01 | 2024-06-30 | 37 | 8 | 29 | 0 | 24 | 60 | Accounts whose data was handed over |  | https://cdn.openai.com/trust-and-transparency/report-2024h1-government-requests-for-user-data.pdf | 24 |
| openai-2024h2 | OpenAI | July to Dec. 2024 | 2024-07-01 | 2024-12-31 | 71 | 13 | 57 | 1 | 54 | 132 | Accounts whose data was handed over |  | https://cdn.openai.com/trust-and-transparency/report-2024h2-government-requests-for-user-data.pdf | 54 |
| openai-2025h1 | OpenAI | Jan. to June 2025 | 2025-01-01 | 2025-06-30 | 146 | 26 | 119 | 1 | 105 | 190 | Accounts whose data was handed over |  | https://cdn.openai.com/trust-and-transparency/report-2025h1-government-requests-for-user-data.pdf | 105 |
| openai-2025h2 | OpenAI | July to Dec. 2025 | 2025-07-01 | 2025-12-31 | 309 | 75 | 224 | 10 | 209 | 392 | Accounts whose data was handed over |  | https://cdn.openai.com/trust-and-transparency/report-2025h2-government-requests-for-user-data.pdf | 209 |
| openai-2026h1 | OpenAI | Jan. to June 2026 | 2026-01-01 | 2026-06-30 | 794 | 146 | 620 | 28 | 539 | 822 | Accounts whose data was handed over |  | https://cdn.openai.com/trust-and-transparency/report-2026h1-government-requests-for-user-data.pdf | 539 |
| anthropic-2024h1 | Anthropic | Jan. to June 2024 | 2024-01-01 | 2024-06-30 | 1 | 0 | 1 | 0 |  | 228 | Accounts named in the requests | The report prints 228 in the column for requests with data. That is the number of accounts; it names 1 request. Left blank here. | https://assets.anthropic.com/m/670b32af84ad8a00/original/Anthropic-Government-Requests-Report-Jan-June-2024.pdf | Unclear in the report |
| anthropic-2024h2 | Anthropic | July to Dec. 2024 | 2024-07-01 | 2024-12-31 | 1 | 0 | 1 | 0 | 0 | 1 | Accounts named in the requests |  | https://assets.anthropic.com/m/604a7603983db0b9/original/Anthropic-Government-Requests-Report.pdf | 0 |
| anthropic-2025h1 | Anthropic | Jan. to June 2025 | 2025-01-01 | 2025-06-30 | 0 | 0 | 0 | 0 | 0 | 0 | Accounts named in the requests |  | https://assets.claude.com/b9033aa9eaf5af8a8f29e4b5587cce316b5e81a6.pdf | 0 |
| anthropic-2025h2 | Anthropic | July to Dec. 2025 | 2025-07-01 | 2025-12-31 | 22 | 2 | 20 | 0 | 9 | 63 | Accounts named in the requests |  | https://assets.claude.com/5d453bc3285b8e0c101b7193b5765419920cee24.pdf | 9 |
