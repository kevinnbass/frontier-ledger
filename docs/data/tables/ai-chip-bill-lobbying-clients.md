# Clients that named each bill

Table `ai-chip-bill-lobbying-clients` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One bill and one lobbying client whose federal reports print its number.

Note: Covers every bill outside the large packages and every bill in Anthropic’s reports. The clients of the other large packages are counted in ai-chip-bill-lobbying and not listed.

- Rows: 12896
- CSV: [ai-chip-bill-lobbying-clients.csv](ai-chip-bill-lobbying-clients.csv)
- Key: `measure_id`, `client`
- Shown on the site at: `#/analysis/lobbied-ai-bills`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| measure_id | ai-chip-bill-lobbying | measure_id | 12272 | 624 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| measure_id | id | Congress and bill, such as us-119-HR3447. |
| bill | string | Number of the bill or resolution, such as H.R. 3447. |
| name | string | Name used on this site: for a few bills the name the reports print, otherwise the title in the official status file. For S. 4707 and S. 4728 it is the short title in the text. |
| client | string | Client as the register prints it, or the name this site uses for an AI or technology company, as of the day of the report. An organization with several entries stands under one name. The register’s entry X Corp. (formerly Twitter) stands as Twitter for 2022, X Corp. for 2023 and 2024 and xAI from 2025. |
| quarters | integer | Quarters in which the client’s reports print the number. |
| first_quarter | string | First quarter whose reports print the number. It can lie before the introduction, because a report counts if it was filed on or after that day. |
| last_quarter | string | Last quarter whose reports print the number. Reports are covered through the third quarter of 2026. |
| reports | integer | Reports that print the number and do not put another act’s title or subject beside it. An amended report counts once. Reports through 2025 are counted as posted by April 10, 2026, and those for 2026 by Dec. 14, 2026. |
| report_url | url | Address of the latest report that names the bill for this client. |

## Rows

First 20 of 12896 rows. The whole table is the CSV.

| measure_id | bill | name | client | quarters | first_quarter | last_quarter | reports | report_url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| us-119-HR1 | H.R. 1 | One Big Beautiful Bill Act | TRUSTAGE | 7 | 2025 Q1 | 2026 Q3 | 7 | https://lda.gov/filings/public/filing/2e3342d3-139a-4479-9b89-991e1886fb4d/print/ |
| us-119-HR1 | H.R. 1 | One Big Beautiful Bill Act | 3M COMPANY | 6 | 2025 Q2 | 2026 Q3 | 13 | https://lda.gov/filings/public/filing/c780c098-4077-4caa-9cdf-b18cb4dbb8a2/print/ |
| us-119-HR1 | H.R. 1 | One Big Beautiful Bill Act | A.O. SMITH CORPORATION | 6 | 2025 Q2 | 2026 Q3 | 6 | https://lda.gov/filings/public/filing/2d19840d-6e85-4bbf-9240-968a8c223f90/print/ |
| us-119-HR1 | H.R. 1 | One Big Beautiful Bill Act | ABBVIE INC. | 6 | 2025 Q2 | 2026 Q3 | 10 | https://lda.gov/filings/public/filing/e97206aa-df1d-4241-84ee-de8959ca6cd9/print/ |
| us-119-HR1 | H.R. 1 | One Big Beautiful Bill Act | ACA INTERNATIONAL | 6 | 2025 Q2 | 2026 Q3 | 6 | https://lda.gov/filings/public/filing/f1aabc9a-5b97-451f-a0a0-6c55a9ca9b10/print/ |
| us-119-HR1 | H.R. 1 | One Big Beautiful Bill Act | ACADEMY OF ADOPTION AND ASSISTED REPRODUCTION ATTORNEYS (FKA AM AC ADPT ATTNYS) | 6 | 2025 Q2 | 2026 Q3 | 11 | https://lda.gov/filings/public/filing/2c6053e1-ab4e-4ae2-80b0-9093a6041966/print/ |
| us-119-HR1 | H.R. 1 | One Big Beautiful Bill Act | ACADIA PHARMACEUTICALS | 6 | 2025 Q2 | 2026 Q3 | 6 | https://lda.gov/filings/public/filing/40af1c6b-9956-46d1-811f-51b0cfcd7b8a/print/ |
| us-119-HR1 | H.R. 1 | One Big Beautiful Bill Act | ACCELERATE STRATEGIES LLC ON BEHALF OF PACIFIC H2 LLC | 6 | 2025 Q2 | 2026 Q3 | 6 | https://lda.gov/filings/public/filing/26c984af-7e47-47d9-95c1-d37c07e7a91d/print/ |
| us-119-HR1 | H.R. 1 | One Big Beautiful Bill Act | ACCENTURE LLP | 6 | 2025 Q2 | 2026 Q3 | 7 | https://lda.gov/filings/public/filing/55be0f71-e872-4e2b-95d7-f136bcb7b11e/print/ |
| us-119-HR1 | H.R. 1 | One Big Beautiful Bill Act | ADVANSIX INC. | 6 | 2025 Q2 | 2026 Q3 | 6 | https://lda.gov/filings/public/filing/f552bfcf-2784-4e75-83eb-f7c70f5848a1/print/ |
| us-119-HR1 | H.R. 1 | One Big Beautiful Bill Act | ADVOCATES FOR COMMUNITY HEALTH | 6 | 2025 Q2 | 2026 Q3 | 8 | https://lda.gov/filings/public/filing/3730442f-7e1c-4dab-bb26-f429e6af0618/print/ |
| us-119-HR1 | H.R. 1 | One Big Beautiful Bill Act | AEROSTAR INTERNATIONAL, LLC | 6 | 2025 Q2 | 2026 Q3 | 6 | https://lda.gov/filings/public/filing/796db10e-93c7-404e-a9c6-302b37284e75/print/ |
| us-119-HR1 | H.R. 1 | One Big Beautiful Bill Act | AFL-CIO | 6 | 2025 Q2 | 2026 Q3 | 6 | https://lda.gov/filings/public/filing/81e8f17a-e7cc-456f-9c97-fd1429a14646/print/ |
| us-119-HR1 | H.R. 1 | One Big Beautiful Bill Act | AGRILOGIC CONSULTING, LLC | 6 | 2025 Q2 | 2026 Q3 | 6 | https://lda.gov/filings/public/filing/2cc87a8d-3f4c-4e70-89c0-aedc6ce42803/print/ |
| us-119-HR1 | H.R. 1 | One Big Beautiful Bill Act | AICPA ASSOCIATION OF INTERNATIONAL CERTIFIED PROFESSIONAL ACCOUNTANTS | 6 | 2025 Q2 | 2026 Q3 | 17 | https://lda.gov/filings/public/filing/ada0c03e-b709-42f9-b2db-868bf39474f2/print/ |
| us-119-HR1 | H.R. 1 | One Big Beautiful Bill Act | AIR LINE PILOTS ASSOCIATION | 6 | 2025 Q2 | 2026 Q3 | 6 | https://lda.gov/filings/public/filing/1e7e7a63-4672-4c30-b042-2b73ef127a5a/print/ |
| us-119-HR1 | H.R. 1 | One Big Beautiful Bill Act | AIR SPACE INTELLIGENCE | 6 | 2025 Q2 | 2026 Q3 | 8 | https://lda.gov/filings/public/filing/7888786c-7067-4175-bf6f-f32874d56322/print/ |
| us-119-HR1 | H.R. 1 | One Big Beautiful Bill Act | AIR TRANSPORT ASSOCIATION OF AMERICA, INC. (D/B/A AIRLINES FOR AMERICA) | 6 | 2025 Q2 | 2026 Q3 | 16 | https://lda.gov/filings/public/filing/a37344dc-3859-47c8-b8b4-63c22ca85b21/print/ |
| us-119-HR1 | H.R. 1 | One Big Beautiful Bill Act | AIRCRAFT OWNERS & PILOTS ASSOCIATION | 6 | 2025 Q2 | 2026 Q3 | 6 | https://lda.gov/filings/public/filing/2120521d-34de-4d24-88db-504961c6ecd7/print/ |
| us-119-HR1 | H.R. 1 | One Big Beautiful Bill Act | ALASKA AIRLINES INC | 6 | 2025 Q2 | 2026 Q3 | 12 | https://lda.gov/filings/public/filing/c93b756c-4eed-4e6c-bd29-733da831b966/print/ |
