# National security ranges

Table `national-security-request-ranges` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One range of national security orders that a company printed for one period.

Note: A range is not a number. Companies may print only ranges.

- Rows: 19
- CSV: [national-security-request-ranges.csv](national-security-request-ranges.csv)
- Key: `range_id`
- Shown on the site at: `#/analysis/government-requests-to-ai-companies`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| company | user-data-request-reports | company | 19 | 0 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| range_id | id | Company and number of the range. |
| company | string | Name of the company. |
| period | string | Half-year or year. |
| kind | string | Orders under the Foreign Intelligence Surveillance Act (FISA), national security letters, or all together. |
| requests_range | string | Orders received, as the range the company prints. |
| accounts_range | string | Accounts, as the range the company prints; blank where it prints none. |
| url | url | Address of the company’s report. |

## Rows

All 19 rows.

| range_id | company | period | kind | requests_range | accounts_range | url |
| --- | --- | --- | --- | --- | --- | --- |
| openai-1 | OpenAI | Jan. to June 2023 | All kinds together | 0-249 | 0-249 | https://cdn.openai.com/trust-and-transparency/report-2023h1-government-requests-for-user-data.pdf |
| openai-2 | OpenAI | July to Dec. 2023 | All kinds together | 0-249 | 0-249 | https://cdn.openai.com/trust-and-transparency/report-2023h2-government-requests-for-user-data.pdf |
| openai-3 | OpenAI | Jan. to June 2024 | All kinds together | 0-249 | 0-249 | https://cdn.openai.com/trust-and-transparency/report-2024h1-government-requests-for-user-data.pdf |
| openai-4 | OpenAI | July to Dec. 2024 | All kinds together | 0-249 | 0-249 | https://cdn.openai.com/trust-and-transparency/report-2024h2-government-requests-for-user-data.pdf |
| openai-5 | OpenAI | Jan. to June 2025 | All kinds together | 0-249 | 0-249 | https://cdn.openai.com/trust-and-transparency/report-2025h1-government-requests-for-user-data.pdf |
| openai-6 | OpenAI | July to Dec. 2025 | All kinds together | 0-249 | 0-249 | https://cdn.openai.com/trust-and-transparency/report-2025h2-government-requests-for-user-data.pdf |
| openai-7 | OpenAI | Jan. to June 2026 | All kinds together | 250-499 | 250-499 | https://cdn.openai.com/trust-and-transparency/report-2026h1-government-requests-for-user-data.pdf |
| anthropic-1 | Anthropic | 2023 | All kinds together | 0-99 | 0-99 | https://assets.anthropic.com/m/670b32af84ad8a00/original/Anthropic-Government-Requests-Report-Jan-June-2024.pdf |
| anthropic-2 | Anthropic | 2024 | All kinds together | 0-99 | 0-99 | https://assets.claude.com/b9033aa9eaf5af8a8f29e4b5587cce316b5e81a6.pdf |
| google-1 | Google | July to Dec. 2025 | FISA orders for content | 0-499 | 211,000-211,499 | https://storage.googleapis.com/transparencyreport/google-user-data-requests.zip |
| google-2 | Google | July to Dec. 2025 | FISA orders for other data | 0-499 | 61,500-61,999 | https://storage.googleapis.com/transparencyreport/google-user-data-requests.zip |
| google-3 | Google | July to Dec. 2025 | National security letters | 500-999 | 1,500-1,999 | https://storage.googleapis.com/transparencyreport/google-user-data-requests.zip |
| apple-1 | Apple | July to Dec. 2025 | FISA orders for content | 500-999 | 77,500-77,999 | https://www.apple.com/legal/transparency/pdf/requests-2025-h2-en.pdf |
| apple-2 | Apple | July to Dec. 2025 | FISA orders for other data | 500-999 | 61,500-61,999 | https://www.apple.com/legal/transparency/pdf/requests-2025-h2-en.pdf |
| apple-3 | Apple | July to Dec. 2025 | National security letters | 0-499 | 1,500-1,999 | https://www.apple.com/legal/transparency/pdf/requests-2025-h2-en.pdf |
| microsoft-1 | Microsoft | July to Dec. 2025 | FISA orders for content | 0-499 | 35,500-35,999 | https://www.microsoft.com/en-us/corporate-responsibility/reports/government-requests/customer-data |
| microsoft-2 | Microsoft | July to Dec. 2025 | FISA orders for other data | 0-499 | 0-499 | https://www.microsoft.com/en-us/corporate-responsibility/reports/government-requests/customer-data |
| microsoft-3 | Microsoft | July to Dec. 2025 | National security letters | 0-499 | 500-999 | https://www.microsoft.com/en-us/corporate-responsibility/reports/government-requests/customer-data |
| amazon-1 | Amazon | Jan. to June 2026 | All kinds together | 0-249 |  | https://d1.awsstatic.com/onedam/marketing-channels/website/aws/en_US/security/pdfs/Amazon_Government_Request_Report_H1_2026.pdf |
