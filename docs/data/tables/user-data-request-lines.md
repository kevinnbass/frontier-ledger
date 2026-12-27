# Lines of the request reports

Table `user-data-request-lines` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One kind of request in one company’s report for one half-year.

Note: Not in the sums (No in counted): requests to preserve data, Microsoft’s civil requests, Apple’s on content providers. The papers read of Amazon, Microsoft, OpenAI and X do not say whether requests to preserve data are in their counts. Meta’s line was read through a search service.

- Rows: 61
- CSV: [user-data-request-lines.csv](user-data-request-lines.csv)
- Key: `line_id`
- Shown on the site at: `#/analysis/government-requests-to-ai-companies`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| company | user-data-request-reports | company | 61 | 0 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| line_id | id | Company, half-year and number of the line. |
| company | string | Name of the company. |
| period | string | Half-year the report covers. |
| kind | string | Kind of request, close to the company’s own words. |
| requests | integer | Requests received; for Amazon and Google, requests processed. |
| accounts | integer | Accounts, or devices, cards or tokens where the note says so. |
| requests_with_data | integer | Requests in which data was handed over; blank where not printed as a number. |
| counted | string | Yes if the line is in this site’s sums; No for requests to preserve data, for civil requests from parties to lawsuits and for requests about those who offer apps, music or podcasts. |
| note | string | What the line does not say by itself. |
| url | url | Address of the company’s report. |

## Rows

All 61 rows.

| line_id | company | period | kind | requests | accounts | requests_with_data | counted | note | url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| openai-2023h1-1 | OpenAI | Jan. to June 2023 | Content | 0 | 0 | 0 | Yes |  | https://cdn.openai.com/trust-and-transparency/report-2023h1-government-requests-for-user-data.pdf |
| openai-2023h1-2 | OpenAI | Jan. to June 2023 | Non-content | 6 | 7 | 3 | Yes |  | https://cdn.openai.com/trust-and-transparency/report-2023h1-government-requests-for-user-data.pdf |
| openai-2023h1-3 | OpenAI | Jan. to June 2023 | Emergency | 0 | 0 | 0 | Yes |  | https://cdn.openai.com/trust-and-transparency/report-2023h1-government-requests-for-user-data.pdf |
| openai-2023h2-1 | OpenAI | July to Dec. 2023 | Content | 0 | 0 | 0 | Yes |  | https://cdn.openai.com/trust-and-transparency/report-2023h2-government-requests-for-user-data.pdf |
| openai-2023h2-2 | OpenAI | July to Dec. 2023 | Non-content | 14 | 20 | 5 | Yes |  | https://cdn.openai.com/trust-and-transparency/report-2023h2-government-requests-for-user-data.pdf |
| openai-2023h2-3 | OpenAI | July to Dec. 2023 | Emergency | 0 | 0 | 0 | Yes |  | https://cdn.openai.com/trust-and-transparency/report-2023h2-government-requests-for-user-data.pdf |
| openai-2024h1-1 | OpenAI | Jan. to June 2024 | Content | 8 | 11 | 6 | Yes |  | https://cdn.openai.com/trust-and-transparency/report-2024h1-government-requests-for-user-data.pdf |
| openai-2024h1-2 | OpenAI | Jan. to June 2024 | Non-content | 29 | 49 | 18 | Yes |  | https://cdn.openai.com/trust-and-transparency/report-2024h1-government-requests-for-user-data.pdf |
| openai-2024h1-3 | OpenAI | Jan. to June 2024 | Emergency | 0 | 0 | 0 | Yes |  | https://cdn.openai.com/trust-and-transparency/report-2024h1-government-requests-for-user-data.pdf |
| openai-2024h2-1 | OpenAI | July to Dec. 2024 | Content | 13 | 17 | 10 | Yes |  | https://cdn.openai.com/trust-and-transparency/report-2024h2-government-requests-for-user-data.pdf |
| openai-2024h2-2 | OpenAI | July to Dec. 2024 | Non-content | 57 | 114 | 43 | Yes |  | https://cdn.openai.com/trust-and-transparency/report-2024h2-government-requests-for-user-data.pdf |
| openai-2024h2-3 | OpenAI | July to Dec. 2024 | Emergency | 1 | 1 | 1 | Yes |  | https://cdn.openai.com/trust-and-transparency/report-2024h2-government-requests-for-user-data.pdf |
| openai-2025h1-1 | OpenAI | Jan. to June 2025 | Content | 26 | 41 | 23 | Yes |  | https://cdn.openai.com/trust-and-transparency/report-2025h1-government-requests-for-user-data.pdf |
| openai-2025h1-2 | OpenAI | Jan. to June 2025 | Non-content | 119 | 147 | 81 | Yes |  | https://cdn.openai.com/trust-and-transparency/report-2025h1-government-requests-for-user-data.pdf |
| openai-2025h1-3 | OpenAI | Jan. to June 2025 | Emergency | 1 | 2 | 1 | Yes |  | https://cdn.openai.com/trust-and-transparency/report-2025h1-government-requests-for-user-data.pdf |
| openai-2025h2-1 | OpenAI | July to Dec. 2025 | Content | 75 | 84 | 62 | Yes |  | https://cdn.openai.com/trust-and-transparency/report-2025h2-government-requests-for-user-data.pdf |
| openai-2025h2-2 | OpenAI | July to Dec. 2025 | Non-content | 224 | 307 | 146 | Yes |  | https://cdn.openai.com/trust-and-transparency/report-2025h2-government-requests-for-user-data.pdf |
| openai-2025h2-3 | OpenAI | July to Dec. 2025 | Emergency | 10 | 1 | 1 | Yes |  | https://cdn.openai.com/trust-and-transparency/report-2025h2-government-requests-for-user-data.pdf |
| openai-2026h1-1 | OpenAI | Jan. to June 2026 | Content | 146 | 130 | 88 | Yes |  | https://cdn.openai.com/trust-and-transparency/report-2026h1-government-requests-for-user-data.pdf |
| openai-2026h1-2 | OpenAI | Jan. to June 2026 | Non-content | 620 | 679 | 441 | Yes |  | https://cdn.openai.com/trust-and-transparency/report-2026h1-government-requests-for-user-data.pdf |
| openai-2026h1-3 | OpenAI | Jan. to June 2026 | Emergency | 28 | 13 | 10 | Yes |  | https://cdn.openai.com/trust-and-transparency/report-2026h1-government-requests-for-user-data.pdf |
| anthropic-2024h1-1 | Anthropic | Jan. to June 2024 | Content | 0 | 0 | 0 | Yes |  | https://assets.anthropic.com/m/670b32af84ad8a00/original/Anthropic-Government-Requests-Report-Jan-June-2024.pdf |
| anthropic-2024h1-2 | Anthropic | Jan. to June 2024 | Non-content | 1 | 228 |  | Yes | The report prints 228 in the column for requests with data. That is the number of accounts; it names 1 request. Left blank here. | https://assets.anthropic.com/m/670b32af84ad8a00/original/Anthropic-Government-Requests-Report-Jan-June-2024.pdf |
| anthropic-2024h1-3 | Anthropic | Jan. to June 2024 | Emergency | 0 | 0 | 0 | Yes |  | https://assets.anthropic.com/m/670b32af84ad8a00/original/Anthropic-Government-Requests-Report-Jan-June-2024.pdf |
| anthropic-2024h2-1 | Anthropic | July to Dec. 2024 | Content | 0 | 0 | 0 | Yes |  | https://assets.anthropic.com/m/604a7603983db0b9/original/Anthropic-Government-Requests-Report.pdf |
| anthropic-2024h2-2 | Anthropic | July to Dec. 2024 | Non-content | 1 | 1 | 0 | Yes |  | https://assets.anthropic.com/m/604a7603983db0b9/original/Anthropic-Government-Requests-Report.pdf |
| anthropic-2024h2-3 | Anthropic | July to Dec. 2024 | Emergency | 0 | 0 | 0 | Yes |  | https://assets.anthropic.com/m/604a7603983db0b9/original/Anthropic-Government-Requests-Report.pdf |
| anthropic-2025h1-1 | Anthropic | Jan. to June 2025 | Content | 0 | 0 | 0 | Yes |  | https://assets.claude.com/b9033aa9eaf5af8a8f29e4b5587cce316b5e81a6.pdf |
| anthropic-2025h1-2 | Anthropic | Jan. to June 2025 | Non-content | 0 | 0 | 0 | Yes |  | https://assets.claude.com/b9033aa9eaf5af8a8f29e4b5587cce316b5e81a6.pdf |
| anthropic-2025h1-3 | Anthropic | Jan. to June 2025 | Emergency | 0 | 0 | 0 | Yes |  | https://assets.claude.com/b9033aa9eaf5af8a8f29e4b5587cce316b5e81a6.pdf |
| anthropic-2025h2-1 | Anthropic | July to Dec. 2025 | Content | 2 | 8 | 2 | Yes |  | https://assets.claude.com/5d453bc3285b8e0c101b7193b5765419920cee24.pdf |
| anthropic-2025h2-2 | Anthropic | July to Dec. 2025 | Non-content | 20 | 55 | 7 | Yes |  | https://assets.claude.com/5d453bc3285b8e0c101b7193b5765419920cee24.pdf |
| anthropic-2025h2-3 | Anthropic | July to Dec. 2025 | Emergency | 0 | 0 | 0 | Yes |  | https://assets.claude.com/5d453bc3285b8e0c101b7193b5765419920cee24.pdf |
| anthropic-2025h2-4 | Anthropic | July to Dec. 2025 | Preservation | 7 | 29 |  | No | Asks the company to keep data, not to hand it over. | https://assets.claude.com/5d453bc3285b8e0c101b7193b5765419920cee24.pdf |
| google-2025h2-1 | Google | July to Dec. 2025 | Other Legal Requests | 239149 | 614677 |  | Yes |  | https://storage.googleapis.com/transparencyreport/google-user-data-requests.zip |
| google-2025h2-2 | Google | July to Dec. 2025 | Preservation Requests | 26047 | 61283 |  | No | Asks the company to keep data, not to hand it over. | https://storage.googleapis.com/transparencyreport/google-user-data-requests.zip |
| google-2025h2-3 | Google | July to Dec. 2025 | Emergency Disclosure Requests | 11560 | 18330 |  | Yes |  | https://storage.googleapis.com/transparencyreport/google-user-data-requests.zip |
| google-2025h2-4 | Google | July to Dec. 2025 | Other Court Orders | 3675 | 12595 |  | Yes |  | https://storage.googleapis.com/transparencyreport/google-user-data-requests.zip |
| google-2025h2-5 | Google | July to Dec. 2025 | Police Requests | 13 | 12 |  | Yes |  | https://storage.googleapis.com/transparencyreport/google-user-data-requests.zip |
| google-2025h2-6 | Google | July to Dec. 2025 | Requests for data of local subsidiary | 29 | 45 |  | Yes |  | https://storage.googleapis.com/transparencyreport/google-user-data-requests.zip |
| google-2025h2-7 | Google | July to Dec. 2025 | CLOUD ACT - OPOs | 67 | 67 |  | Yes |  | https://storage.googleapis.com/transparencyreport/google-user-data-requests.zip |
| google-2025h2-8 | Google | July to Dec. 2025 | CLOUD Act - IPA CDRs | 42 | 41 |  | Yes |  | https://storage.googleapis.com/transparencyreport/google-user-data-requests.zip |
| google-2025h2-9 | Google | July to Dec. 2025 | Pen Register Orders | 794 | 1904 |  | Yes |  | https://storage.googleapis.com/transparencyreport/google-user-data-requests.zip |
| google-2025h2-10 | Google | July to Dec. 2025 | Search Warrants | 22060 | 37724 |  | Yes |  | https://storage.googleapis.com/transparencyreport/google-user-data-requests.zip |
| google-2025h2-11 | Google | July to Dec. 2025 | Subpoenas | 27521 | 63073 |  | Yes |  | https://storage.googleapis.com/transparencyreport/google-user-data-requests.zip |
| google-2025h2-12 | Google | July to Dec. 2025 | Wiretap Orders | 5 | 7 |  | Yes |  | https://storage.googleapis.com/transparencyreport/google-user-data-requests.zip |
| apple-2025h2-1 | Apple | July to Dec. 2025 | Device | 29948 | 536317 | 20284 | Yes | The accounts column counts devices. | https://www.apple.com/legal/transparency/pdf/requests-2025-h2-en.pdf |
| apple-2025h2-2 | Apple | July to Dec. 2025 | Payment card or account | 9905 | 91540 | 7058 | Yes | The accounts column counts card or payment numbers. | https://www.apple.com/legal/transparency/pdf/requests-2025-h2-en.pdf |
| apple-2025h2-3 | Apple | July to Dec. 2025 | Account | 32240 | 95241 | 27109 | Yes |  | https://www.apple.com/legal/transparency/pdf/requests-2025-h2-en.pdf |
| apple-2025h2-4 | Apple | July to Dec. 2025 | Push token | 489 | 867 | 332 | Yes | The accounts column counts tokens, the codes used to send notices to an app. | https://www.apple.com/legal/transparency/pdf/requests-2025-h2-en.pdf |
| apple-2025h2-5 | Apple | July to Dec. 2025 | Emergency | 3343 |  | 2652 | Yes |  | https://www.apple.com/legal/transparency/pdf/requests-2025-h2-en.pdf |
| apple-2025h2-6 | Apple | July to Dec. 2025 | Preservation | 10072 | 36342 |  | No | Asks the company to keep data, not to hand it over. | https://www.apple.com/legal/transparency/pdf/requests-2025-h2-en.pdf |
| apple-2025h2-7 | Apple | July to Dec. 2025 | Digital content provider | 189 |  | 103 | No | Asks about those who offer apps, music or podcasts, not about customers. Left out of the sums. | https://www.apple.com/legal/transparency/pdf/requests-2025-h2-en.pdf |
| apple-2025h2-8 | Apple | July to Dec. 2025 | Place and time (geofence) | 1 |  | 0 | Yes | A U.S. warrant that asks who was at a set place and time. Apple says it has no such data to provide. | https://www.apple.com/legal/transparency/pdf/requests-2025-h2-en.pdf |
| microsoft-2026h1-1 | Microsoft | Jan. to June 2026 | Criminal | 29466 | 106007 | 19558 | Yes |  | https://cdn-dynmedia-1.microsoft.com/is/content/microsoftcorp/Microsoft-GRR-2026-H1 |
| microsoft-2026h1-2 | Microsoft | Jan. to June 2026 | Emergency | 875 | 1298 | 607 | Yes |  | https://cdn-dynmedia-1.microsoft.com/is/content/microsoftcorp/Microsoft-GRR-2026-H1 |
| microsoft-2026h1-3 | Microsoft | Jan. to June 2026 | Civil | 116 | 168 | 64 | No | Left out of the sums: Microsoft says these come from parties to lawsuits. | https://cdn-dynmedia-1.microsoft.com/is/content/microsoftcorp/Microsoft-GRR-2026-H1 |
| amazon-2026h1-1 | Amazon | Jan. to June 2026 | Amazon without its cloud service | 28601 |  |  | Yes | Content was handed over for 281. For the rest the report does not say whether data or nothing was given. | https://d1.awsstatic.com/onedam/marketing-channels/website/aws/en_US/security/pdfs/Amazon_Government_Request_Report_H1_2026.pdf |
| amazon-2026h1-2 | Amazon | Jan. to June 2026 | Amazon’s cloud service (AWS) | 2310 |  |  | Yes | Content was handed over for 1. For the rest the report does not say whether data or nothing was given. | https://d1.awsstatic.com/onedam/marketing-channels/website/aws/en_US/security/pdfs/Amazon_Government_Request_Report_H1_2026.pdf |
| x-2024h2-1 | X | July to Dec. 2024 | All kinds together | 20925 |  | 10581 | Yes |  | https://transparency.x.com/content/dam/transparency-twitter/2025/x-global-transparency-report_h2_2024.pdf |
| meta-2025h2-1 | Meta | July to Dec. 2025 | All kinds together | 415977 | 832865 |  | Yes | Read through a search service, not on the page itself. | https://transparency.meta.com/reports/government-data-requests/ |
