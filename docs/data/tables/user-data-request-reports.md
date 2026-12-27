# Reports on government requests

Table `user-data-request-reports` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One of eleven companies and services, with or without a published count of government requests.

Note: Not a ranking: the counts cover different products and periods. None found means on the pages read on Dec. 25, 2026.

- Rows: 11
- CSV: [user-data-request-reports.csv](user-data-request-reports.csv)
- Key: `company`
- Shown on the site at: `#/analysis/government-requests-to-ai-companies`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| company | id | Company or service. |
| report | string | Yes if it publishes a count of government requests; else None found. |
| covers | string | What the count covers, in this site’s words. |
| first_day | date | First day of the oldest report listed; blank where not read. |
| newest_period | string | Newest complete half-year this site could open. |
| requests | integer | Requests in that half-year (Amazon and Google: requests processed), without the lines marked No in user-data-request-lines and without national security orders where the company counts them separately. |
| accounts | integer | Accounts as the company prints them, added up where it prints several lines; for Apple only the line on accounts. The same account can stand in it more than once. Blank where the company prints none. |
| requests_with_data | integer | Requests in which data was handed over; blank where no number is printed. |
| note | string | How the number was read, or where a report was looked for. |
| read_on | date | Day this site read it. |
| url | url | The report, or the page where one was looked for. |
| requests_shown | string | Requests as the page shows them, in words where no report was found. |
| with_data_shown | string | Requests with data as the page shows them, in words where no number is printed. |

## Rows

All 11 rows.

| company | report | covers | first_day | newest_period | requests | accounts | requests_with_data | note | read_on | url | requests_shown | with_data_shown |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Amazon | Yes | Its shop and its cloud service | 2015-01-01 | Jan. to June 2026 | 30911 |  |  | It counts the requests it processed in the half-year. The report gives no number of accounts. It handed over content for 282 requests. | 2026-12-25 | https://d1.awsstatic.com/onedam/marketing-channels/website/aws/en_US/security/pdfs/Amazon_Government_Request_Report_H1_2026.pdf | 30,911 | No number printed |
| Anthropic | Yes | Its services, such as Claude | 2024-01-01 | July to Dec. 2025 | 22 | 63 | 9 | Accounts are those named in the requests. No report for 2026 was listed. | 2026-12-25 | https://assets.claude.com/5d453bc3285b8e0c101b7193b5765419920cee24.pdf | 22 | 9 |
| Apple | Yes | Devices, payments and Apple accounts | 2013-01-01 | July to Dec. 2025 | 75926 | 95241 | 57435 | The sum of six printed totals: devices, payments, accounts, push tokens, emergencies and one warrant about a place and time. | 2026-12-25 | https://www.apple.com/legal/transparency/pdf/requests-2025-h2-en.pdf | 75,926 | 57,435 |
| Character.AI | None found | Its chat characters |  |  |  |  |  | None on its safety pages, its site map, its blog’s first page or in a search of its site. Its home page and help center refused this site’s program. | 2026-12-25 | https://character.ai/safety | None found | None found |
| Google | Yes | Gmail, YouTube and other services | 2009-07-01 | July to Dec. 2025 | 304915 | 748475 |  | The file gives percentages, not a count, for requests with data: about 84% of them. For 2026 it holds only 65 requests so far, and a range of national security letters. | 2026-12-25 | https://storage.googleapis.com/transparencyreport/google-user-data-requests.zip | 304,915 | No number printed |
| Meta | Yes | Its social networks and messengers |  | July to Dec. 2025 | 415977 | 832865 |  | Read through a search service. The company prints a share for requests with data: 77.80%. | 2026-12-25 | https://transparency.meta.com/reports/government-data-requests/ | 415,977 | No number printed |
| Microsoft | Yes | Outlook.com, OneDrive, Xbox and other services | 2013-01-01 | Jan. to June 2026 | 30341 | 107305 | 20165 | The sum of two printed totals: criminal and emergency. 116 civil requests are left out: Microsoft says they come from parties to lawsuits. | 2026-12-25 | https://cdn-dynmedia-1.microsoft.com/is/content/microsoftcorp/Microsoft-GRR-2026-H1 | 30,341 | 20,165 |
| OpenAI | Yes | Its services, such as ChatGPT | 2023-01-01 | Jan. to June 2026 | 794 | 822 | 539 | Accounts are those whose data was handed over. | 2026-12-25 | https://cdn.openai.com/trust-and-transparency/report-2026h1-government-requests-for-user-data.pdf | 794 | 539 |
| Perplexity | None found | Its answer engine |  |  |  |  |  | None in a search of its site. The legal pages themselves refused this site’s program, so a report cannot be ruled out. | 2026-12-25 | https://www.perplexity.ai/hub/legal | None found | None found |
| X | Yes | Accounts on X and Periscope |  | July to Dec. 2024 | 20925 |  | 10581 | An older report. Its report pages refused this site’s program, so a newer one cannot be ruled out. It prints no number of accounts. | 2026-12-25 | https://transparency.x.com/content/dam/transparency-twitter/2025/x-global-transparency-report_h2_2024.pdf | 20,925 | 10,581 |
| xAI | None found | Its services, such as Grok |  |  |  |  |  | Its pages now carry the name SpaceX Super Intelligence. None in its list of legal papers, its page for police requests, its site map or a search of its site. | 2026-12-25 | https://x.ai/legal | None found | None found |
