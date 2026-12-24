# Offices AI companies name, by year

Table `ai-company-offices-by-year` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One AI company in one year, with the number of lobbying reports that name each group of offices.

Note: Counts of reports from ai-lobbying-filings and ai-lobbying-issues. A report names an office for the whole quarter and shows no meeting. One report can name several offices, so never add the columns. 2026 has three quarters. Advocacy groups are left out.

- Rows: 117
- CSV: [ai-company-offices-by-year.csv](ai-company-offices-by-year.csv)
- Key: `company_year`
- Shown on the site at: `#/analysis/offices-ai-companies-lobby`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| company_year | id | Company and year. |
| company | string | AI company as in ai-lobbying-filings. |
| company_kind | string | Kind of company, as in ai-lobbying-filings. |
| year | id | Calendar year of the reports. |
| months | integer | Months covered: 9 in 2026. |
| reports | integer | All reports with activity. |
| own_reports | integer | Of them, reports by the company itself. |
| congress | integer | Reports naming the House or the Senate. |
| commerce | integer | Reports naming the Commerce Department or a bureau of it. |
| white_house | integer | Reports naming a White House office. |
| security_council | integer | Reports naming the National Security Council. |
| security_council_words | string | Reports naming the National Security Council, in words. |
| treasury | integer | Reports naming the Treasury or a bureau of it. |
| defense | integer | Reports naming the Defense Department or a part of it. |
| energy | integer | Reports naming the Energy Department. |
| state | integer | Reports naming the State Department or USAID. |
| other_offices | integer | Reports naming any other office. |
| beyond_congress | integer | Reports naming any office besides Congress. |
| congress_only | integer | Reports naming Congress only. |
| no_office | integer | Reports naming no office. |
| beyond_percent | number | Percent of reports that name an office besides Congress. |
| latest_report_url | url | Latest report, the company’s own if there is one. |

## Rows

All 117 rows.

| company_year | company | company_kind | year | months | reports | own_reports | congress | commerce | white_house | security_council | security_council_words | treasury | defense | energy | state | other_offices | beyond_congress | congress_only | no_office | beyond_percent | latest_report_url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| AMD 2021 | AMD | chips and computing | 2021 | 12 | 8 | 4 | 8 | 4 | 1 | 1 | Security Council: 1 | 0 | 1 | 0 | 2 | 1 | 4 | 4 | 0 | 50.0 | https://lda.gov/filings/public/filing/0e6858e8-9e1d-4a91-bda3-4db0a5f3fad9/print/ |
| AMD 2022 | AMD | chips and computing | 2022 | 12 | 8 | 4 | 8 | 7 | 0 | 0 | Security Council: 0 | 0 | 3 | 0 | 1 | 0 | 7 | 1 | 0 | 87.5 | https://lda.gov/filings/public/filing/b063a327-23fa-4dff-b931-194b51120ffb/print/ |
| AMD 2023 | AMD | chips and computing | 2023 | 12 | 11 | 4 | 11 | 8 | 4 | 2 | Security Council: 2 | 1 | 4 | 0 | 4 | 2 | 9 | 2 | 0 | 81.8 | https://lda.gov/filings/public/filing/31b04cb5-f48e-4535-85f7-c6627f2646c1/print/ |
| AMD 2024 | AMD | chips and computing | 2024 | 12 | 12 | 4 | 12 | 12 | 8 | 4 | Security Council: 4 | 4 | 0 | 1 | 4 | 2 | 12 | 0 | 0 | 100.0 | https://lda.gov/filings/public/filing/3443dddc-e250-422d-8f42-bb4a323d8a23/print/ |
| AMD 2025 | AMD | chips and computing | 2025 | 12 | 20 | 4 | 16 | 15 | 7 | 0 | Security Council: 0 | 2 | 3 | 8 | 4 | 3 | 19 | 0 | 1 | 95.0 | https://lda.gov/filings/public/filing/d9d2dcbb-128e-4adc-bc99-0ff7df908150/print/ |
| AMD 2026 | AMD | chips and computing | 2026 | 9 | 18 | 3 | 15 | 9 | 3 | 1 | Security Council: 1 | 2 | 1 | 3 | 4 | 3 | 11 | 6 | 1 | 61.1 | https://lda.gov/filings/public/filing/c692bbed-7197-4810-96fd-9287baccf557/print/ |
| Amazon 2021 | Amazon | big technology | 2021 | 12 | 98 | 4 | 96 | 4 | 10 | 4 | Security Council: 4 | 8 | 5 | 4 | 4 | 18 | 29 | 67 | 2 | 29.6 | https://lda.gov/filings/public/filing/8b5642d0-7521-4b52-b53e-674f0c480ddf/print/ |
| Amazon 2022 | Amazon | big technology | 2022 | 12 | 119 | 4 | 115 | 5 | 8 | 4 | Security Council: 4 | 8 | 4 | 4 | 4 | 21 | 30 | 85 | 4 | 25.2 | https://lda.gov/filings/public/filing/2046deaf-bd5d-42dd-b10f-fbedbe06e99a/print/ |
| Amazon 2023 | Amazon | big technology | 2023 | 12 | 127 | 4 | 123 | 5 | 17 | 4 | Security Council: 4 | 8 | 4 | 4 | 4 | 24 | 34 | 89 | 4 | 26.8 | https://lda.gov/filings/public/filing/cfba1d3c-fb67-43a9-895a-7f3dc5a83491/print/ |
| Amazon 2024 | Amazon | big technology | 2024 | 12 | 114 | 4 | 109 | 4 | 10 | 4 | Security Council: 4 | 8 | 5 | 4 | 4 | 21 | 29 | 80 | 5 | 25.4 | https://lda.gov/filings/public/filing/2d06ab44-9b9e-4a24-888b-4bc6b431bfba/print/ |
| Amazon 2025 | Amazon | big technology | 2025 | 12 | 105 | 4 | 100 | 4 | 21 | 4 | Security Council: 4 | 8 | 8 | 4 | 4 | 29 | 39 | 61 | 5 | 37.1 | https://lda.gov/filings/public/filing/ea7b9ed1-5e08-4c31-a04b-fe04480d73d2/print/ |
| Amazon 2026 | Amazon | big technology | 2026 | 9 | 80 | 3 | 72 | 6 | 21 | 3 | Security Council: 3 | 6 | 6 | 3 | 3 | 25 | 39 | 36 | 5 | 48.8 | https://lda.gov/filings/public/filing/f57759bc-7305-428e-83b4-7c4ce6195bbf/print/ |
| Andreessen Horowitz 2023 | Andreessen Horowitz | investor | 2023 | 12 | 10 | 4 | 10 | 0 | 4 | 0 | Security Council: 0 | 0 | 0 | 0 | 0 | 4 | 4 | 6 | 0 | 40.0 | https://lda.gov/filings/public/filing/e314ab65-a15d-4e02-bdcc-7161781bf08b/print/ |
| Andreessen Horowitz 2024 | Andreessen Horowitz | investor | 2024 | 12 | 13 | 4 | 13 | 3 | 8 | 3 | Security Council: 3 | 4 | 0 | 0 | 0 | 1 | 8 | 5 | 0 | 61.5 | https://lda.gov/filings/public/filing/cd767674-e3d9-422a-8456-4225edbc36ca/print/ |
| Andreessen Horowitz 2025 | Andreessen Horowitz | investor | 2025 | 12 | 24 | 4 | 19 | 6 | 10 | 4 | Security Council: 4 | 1 | 0 | 0 | 0 | 2 | 11 | 9 | 4 | 45.8 | https://lda.gov/filings/public/filing/0666da41-0293-4b2a-a2b6-f8b29e1803a2/print/ |
| Andreessen Horowitz 2026 | Andreessen Horowitz | investor | 2026 | 9 | 25 | 3 | 22 | 3 | 10 | 3 | Security Council: 3 | 0 | 0 | 0 | 0 | 3 | 10 | 12 | 3 | 40.0 | https://lda.gov/filings/public/filing/91f6f1d1-adbe-4a66-9f36-f5702c45b3d6/print/ |
| Anduril 2021 | Anduril | defense and space | 2021 | 12 | 17 | 4 | 17 | 0 | 2 | 0 | Security Council: 0 | 0 | 8 | 0 | 0 | 4 | 10 | 7 | 0 | 58.8 | https://lda.gov/filings/public/filing/398e0f44-ffde-4144-a473-16095502d306/print/ |
| Anduril 2022 | Anduril | defense and space | 2022 | 12 | 19 | 4 | 19 | 0 | 0 | 0 | Security Council: 0 | 0 | 11 | 0 | 2 | 4 | 11 | 8 | 0 | 57.9 | https://lda.gov/filings/public/filing/b3f7abbe-c73f-4e56-92fb-39cbc8924b55/print/ |
| Anduril 2023 | Anduril | defense and space | 2023 | 12 | 22 | 4 | 22 | 1 | 0 | 0 | Security Council: 0 | 0 | 11 | 0 | 4 | 4 | 11 | 11 | 0 | 50.0 | https://lda.gov/filings/public/filing/8624008e-2761-45e1-8aae-eee275d13859/print/ |
| Anduril 2024 | Anduril | defense and space | 2024 | 12 | 20 | 4 | 20 | 0 | 2 | 0 | Security Council: 0 | 0 | 7 | 0 | 4 | 4 | 9 | 11 | 0 | 45.0 | https://lda.gov/filings/public/filing/e4abf872-194e-4cf2-9a60-efc9a339140f/print/ |
| Anduril 2025 | Anduril | defense and space | 2025 | 12 | 20 | 4 | 20 | 0 | 5 | 4 | Security Council: 4 | 0 | 4 | 0 | 4 | 8 | 9 | 11 | 0 | 45.0 | https://lda.gov/filings/public/filing/e373758d-f313-4e6e-881a-30cd6805e72e/print/ |
| Anduril 2026 | Anduril | defense and space | 2026 | 9 | 15 | 3 | 14 | 2 | 3 | 3 | Security Council: 3 | 0 | 6 | 0 | 4 | 4 | 7 | 7 | 1 | 46.7 | https://lda.gov/filings/public/filing/02c70cbc-8414-40c2-8d7b-ef76aa9b44af/print/ |
| Anthropic 2023 | Anthropic | lab | 2023 | 12 | 8 | 0 | 4 | 0 | 0 | 0 | Security Council: 0 | 0 | 0 | 0 | 0 | 0 | 0 | 4 | 4 | 0.0 | https://lda.gov/filings/public/filing/f1b3cf6b-21d4-4f8b-a0e1-675ecb15ca9c/print/ |
| Anthropic 2024 | Anthropic | lab | 2024 | 12 | 12 | 4 | 8 | 0 | 2 | 0 | Security Council: 0 | 0 | 0 | 1 | 0 | 0 | 2 | 6 | 4 | 16.7 | https://lda.gov/filings/public/filing/1c17fdd1-10f1-465f-8368-06fa84557e1d/print/ |
| Anthropic 2025 | Anthropic | lab | 2025 | 12 | 18 | 4 | 13 | 4 | 8 | 0 | Security Council: 0 | 2 | 0 | 1 | 0 | 1 | 8 | 5 | 5 | 44.4 | https://lda.gov/filings/public/filing/f1f12efe-e53f-4396-886b-2fb674e4e22e/print/ |
| Anthropic 2026 | Anthropic | lab | 2026 | 9 | 30 | 3 | 25 | 3 | 12 | 3 | Security Council: 3 | 5 | 2 | 0 | 1 | 1 | 12 | 15 | 3 | 40.0 | https://lda.gov/filings/public/filing/d0b9f104-2212-4fcc-8304-5c978c366768/print/ |
| Apple 2021 | Apple | big technology | 2021 | 12 | 38 | 4 | 37 | 4 | 5 | 0 | Security Council: 0 | 3 | 1 | 0 | 3 | 6 | 7 | 30 | 1 | 18.4 | https://lda.gov/filings/public/filing/2b35a04d-233b-4a96-ab31-e3ae77706c51/print/ |
| Apple 2022 | Apple | big technology | 2022 | 12 | 38 | 4 | 37 | 5 | 10 | 1 | Security Council: 1 | 3 | 0 | 0 | 0 | 5 | 14 | 23 | 1 | 36.8 | https://lda.gov/filings/public/filing/9b97b4b5-7f40-4c47-a3ae-39e00c2336a6/print/ |
| Apple 2023 | Apple | big technology | 2023 | 12 | 38 | 4 | 36 | 6 | 10 | 2 | Security Council: 2 | 4 | 0 | 0 | 2 | 9 | 15 | 23 | 0 | 39.5 | https://lda.gov/filings/public/filing/3b9f9d68-50a7-4fea-9f20-ee35c61931f1/print/ |
| Apple 2024 | Apple | big technology | 2024 | 12 | 37 | 4 | 36 | 4 | 8 | 0 | Security Council: 0 | 4 | 0 | 1 | 1 | 6 | 15 | 21 | 1 | 40.5 | https://lda.gov/filings/public/filing/1719922a-5373-42dc-9dbe-5154db132d18/print/ |
| Apple 2025 | Apple | big technology | 2025 | 12 | 44 | 4 | 44 | 4 | 8 | 2 | Security Council: 2 | 8 | 2 | 3 | 0 | 7 | 15 | 29 | 0 | 34.1 | https://lda.gov/filings/public/filing/35943c7d-b1b5-4870-b30c-bbb55437f76e/print/ |
| Apple 2026 | Apple | big technology | 2026 | 9 | 37 | 3 | 37 | 4 | 17 | 0 | Security Council: 0 | 8 | 4 | 0 | 0 | 4 | 22 | 15 | 0 | 59.5 | https://lda.gov/filings/public/filing/7dc30c1c-4c0d-4ea1-85ad-4f246e3d2e0e/print/ |
| Cohere 2023 | Cohere | lab | 2023 | 12 | 2 | 0 | 2 | 0 | 2 | 2 | Security Council: 2 | 0 | 0 | 0 | 0 | 0 | 2 | 0 | 0 | 100.0 | https://lda.gov/filings/public/filing/3f0e3e0b-7efd-41b4-8252-554e0bcc7d9c/print/ |
| Cohere 2024 | Cohere | lab | 2024 | 12 | 5 | 0 | 5 | 2 | 3 | 3 | Security Council: 3 | 0 | 0 | 0 | 0 | 0 | 5 | 0 | 0 | 100.0 | https://lda.gov/filings/public/filing/3bbacf53-1aec-4d07-b273-ea6524f52e1b/print/ |
| Cohere 2025 | Cohere | lab | 2025 | 12 | 4 | 0 | 4 | 3 | 4 | 0 | Security Council: 0 | 0 | 2 | 0 | 0 | 0 | 4 | 0 | 0 | 100.0 | https://lda.gov/filings/public/filing/5f0ea7f8-b153-411f-8512-11d5105a6e3c/print/ |
| Cohere 2026 | Cohere | lab | 2026 | 9 | 3 | 0 | 3 | 3 | 3 | 0 | Security Council: 0 | 0 | 3 | 0 | 0 | 0 | 3 | 0 | 0 | 100.0 | https://lda.gov/filings/public/filing/18e64ef3-3c85-480c-b694-575e9909e4c2/print/ |
| CoreWeave 2023 | CoreWeave | chips and computing | 2023 | 12 | 2 | 0 | 2 | 0 | 0 | 0 | Security Council: 0 | 0 | 0 | 0 | 0 | 0 | 0 | 2 | 0 | 0.0 | https://lda.gov/filings/public/filing/dbd44672-c41e-4aa8-b9b1-6438333a51b8/print/ |
| CoreWeave 2024 | CoreWeave | chips and computing | 2024 | 12 | 4 | 0 | 4 | 0 | 0 | 0 | Security Council: 0 | 0 | 0 | 2 | 0 | 0 | 2 | 2 | 0 | 50.0 | https://lda.gov/filings/public/filing/1ad11348-c9dc-4c57-a22a-a91858a9b999/print/ |
| CoreWeave 2025 | CoreWeave | chips and computing | 2025 | 12 | 8 | 3 | 8 | 4 | 3 | 0 | Security Council: 0 | 0 | 0 | 6 | 0 | 1 | 8 | 0 | 0 | 100.0 | https://lda.gov/filings/public/filing/6e2b5a8d-baa7-466e-a73e-a18d5c439079/print/ |
| CoreWeave 2026 | CoreWeave | chips and computing | 2026 | 9 | 9 | 3 | 9 | 9 | 4 | 1 | Security Council: 1 | 0 | 0 | 6 | 0 | 1 | 9 | 0 | 0 | 100.0 | https://lda.gov/filings/public/filing/0767e535-382d-47c5-a623-f8dffa542c4f/print/ |
| Databricks 2025 | Databricks | enterprise software | 2025 | 12 | 2 | 0 | 1 | 0 | 0 | 0 | Security Council: 0 | 0 | 0 | 0 | 0 | 1 | 1 | 1 | 0 | 50.0 | https://lda.gov/filings/public/filing/dc5758fd-647c-4188-a250-0dadff4f792f/print/ |
| Databricks 2026 | Databricks | enterprise software | 2026 | 9 | 6 | 0 | 6 | 3 | 3 | 0 | Security Council: 0 | 0 | 3 | 0 | 0 | 3 | 6 | 0 | 0 | 100.0 | https://lda.gov/filings/public/filing/56d38543-14a7-47c4-9746-8dad95f6e674/print/ |
| Google 2021 | Google | big technology | 2021 | 12 | 101 | 4 | 89 | 3 | 19 | 0 | Security Council: 0 | 0 | 4 | 0 | 0 | 15 | 28 | 68 | 5 | 27.7 | https://lda.gov/filings/public/filing/9ea75699-1e1d-4123-a3a0-eedabcb3faea/print/ |
| Google 2022 | Google | big technology | 2022 | 12 | 97 | 4 | 89 | 0 | 8 | 0 | Security Council: 0 | 0 | 4 | 0 | 0 | 14 | 25 | 71 | 1 | 25.8 | https://lda.gov/filings/public/filing/26343dff-b793-4f79-bec2-fde78654accb/print/ |
| Google 2023 | Google | big technology | 2023 | 12 | 96 | 4 | 92 | 1 | 2 | 0 | Security Council: 0 | 0 | 4 | 1 | 0 | 16 | 20 | 76 | 0 | 20.8 | https://lda.gov/filings/public/filing/02eb4ef5-94d0-49ec-b89d-7a154264acd9/print/ |
| Google 2024 | Google | big technology | 2024 | 12 | 99 | 4 | 94 | 4 | 2 | 0 | Security Council: 0 | 0 | 4 | 0 | 0 | 14 | 20 | 79 | 0 | 20.2 | https://lda.gov/filings/public/filing/813a7bb1-ae99-4e3b-b2de-89b8952b6cec/print/ |
| Google 2025 | Google | big technology | 2025 | 12 | 104 | 4 | 90 | 2 | 16 | 3 | Security Council: 3 | 4 | 4 | 0 | 1 | 15 | 29 | 70 | 5 | 27.9 | https://lda.gov/filings/public/filing/25432e67-591b-4e9f-85ae-4437532f7e7e/print/ |
| Google 2026 | Google | big technology | 2026 | 9 | 92 | 3 | 81 | 9 | 19 | 1 | Security Council: 1 | 6 | 11 | 2 | 0 | 20 | 35 | 57 | 0 | 38.0 | https://lda.gov/filings/public/filing/08837d92-519d-4607-b01a-9186702f755c/print/ |
| Hugging Face 2023 | Hugging Face | lab | 2023 | 12 | 3 | 0 | 3 | 1 | 3 | 0 | Security Council: 0 | 0 | 0 | 0 | 0 | 0 | 3 | 0 | 0 | 100.0 | https://lda.gov/filings/public/filing/12995196-75cc-4324-8e5c-563720657f36/print/ |
| Hugging Face 2024 | Hugging Face | lab | 2024 | 12 | 4 | 0 | 4 | 3 | 2 | 0 | Security Council: 0 | 0 | 0 | 0 | 0 | 1 | 3 | 1 | 0 | 75.0 | https://lda.gov/filings/public/filing/c74f4e33-ccc4-42d0-88fb-6767b808a2ed/print/ |
| Hugging Face 2025 | Hugging Face | lab | 2025 | 12 | 4 | 0 | 4 | 0 | 1 | 0 | Security Council: 0 | 0 | 0 | 0 | 0 | 0 | 1 | 3 | 0 | 25.0 | https://lda.gov/filings/public/filing/c962bc6b-7706-44b6-841c-5ee0018175f0/print/ |
| Hugging Face 2026 | Hugging Face | lab | 2026 | 9 | 1 | 0 | 1 | 1 | 1 | 0 | Security Council: 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 100.0 | https://lda.gov/filings/public/filing/cb7f16be-d9fd-4511-8538-0e3e83c646e6/print/ |
| IBM 2021 | IBM | enterprise software | 2021 | 12 | 30 | 4 | 30 | 8 | 15 | 5 | Security Council: 5 | 6 | 9 | 3 | 2 | 11 | 22 | 8 | 0 | 73.3 | https://lda.gov/filings/public/filing/12e1eeeb-453b-462f-931a-e23f22d53296/print/ |
| IBM 2022 | IBM | enterprise software | 2022 | 12 | 30 | 4 | 28 | 8 | 18 | 7 | Security Council: 7 | 5 | 13 | 2 | 2 | 8 | 24 | 6 | 0 | 80.0 | https://lda.gov/filings/public/filing/0ed48515-fac5-4efa-8a4a-67d656ac4922/print/ |
| IBM 2023 | IBM | enterprise software | 2023 | 12 | 25 | 4 | 25 | 11 | 12 | 7 | Security Council: 7 | 4 | 10 | 3 | 3 | 8 | 19 | 6 | 0 | 76.0 | https://lda.gov/filings/public/filing/f8b4b581-df7a-42c0-bbf4-a0c5df00d233/print/ |
| IBM 2024 | IBM | enterprise software | 2024 | 12 | 30 | 4 | 30 | 14 | 12 | 4 | Security Council: 4 | 5 | 3 | 0 | 4 | 8 | 19 | 11 | 0 | 63.3 | https://lda.gov/filings/public/filing/6bc49003-9118-4434-844e-410f509b5b7c/print/ |
| IBM 2025 | IBM | enterprise software | 2025 | 12 | 32 | 4 | 32 | 5 | 14 | 2 | Security Council: 2 | 7 | 1 | 2 | 3 | 9 | 16 | 16 | 0 | 50.0 | https://lda.gov/filings/public/filing/35074faa-ba24-4d83-bf61-94dc3762cd66/print/ |
| IBM 2026 | IBM | enterprise software | 2026 | 9 | 24 | 3 | 23 | 3 | 10 | 0 | Security Council: 0 | 4 | 0 | 1 | 3 | 6 | 11 | 12 | 1 | 45.8 | https://lda.gov/filings/public/filing/6d7982e9-70c2-4174-a144-2cf04ed652a9/print/ |
| Intel 2021 | Intel | chips and computing | 2021 | 12 | 44 | 4 | 44 | 3 | 12 | 0 | Security Council: 0 | 2 | 6 | 4 | 4 | 10 | 23 | 21 | 0 | 52.3 | https://lda.gov/filings/public/filing/083ff7a4-ff8b-46fc-8d75-5172287d3f82/print/ |
| Intel 2022 | Intel | chips and computing | 2022 | 12 | 57 | 4 | 57 | 6 | 15 | 1 | Security Council: 1 | 6 | 4 | 4 | 7 | 10 | 25 | 32 | 0 | 43.9 | https://lda.gov/filings/public/filing/0788f557-5d15-4a29-a365-4aee7311f17b/print/ |
| Intel 2023 | Intel | chips and computing | 2023 | 12 | 40 | 4 | 40 | 4 | 11 | 0 | Security Council: 0 | 4 | 4 | 5 | 8 | 12 | 19 | 21 | 0 | 47.5 | https://lda.gov/filings/public/filing/f5cb9c8c-4a4a-429a-a912-78ae021ac3cb/print/ |
| Intel 2024 | Intel | chips and computing | 2024 | 12 | 36 | 4 | 36 | 4 | 4 | 0 | Security Council: 0 | 4 | 4 | 8 | 8 | 12 | 12 | 24 | 0 | 33.3 | https://lda.gov/filings/public/filing/a964a021-00d5-4a70-9dcc-e9d099f3e8ad/print/ |
| Intel 2025 | Intel | chips and computing | 2025 | 12 | 26 | 4 | 26 | 4 | 4 | 0 | Security Council: 0 | 3 | 4 | 7 | 7 | 8 | 8 | 18 | 0 | 30.8 | https://lda.gov/filings/public/filing/639306f6-fbee-45b2-90f7-3f3fcc857856/print/ |
| Intel 2026 | Intel | chips and computing | 2026 | 9 | 12 | 3 | 12 | 3 | 3 | 0 | Security Council: 0 | 3 | 3 | 6 | 6 | 6 | 6 | 6 | 0 | 50.0 | https://lda.gov/filings/public/filing/19c908a4-64e9-4eda-a3d9-f4aa5dcb8726/print/ |
| Meta 2021 | Meta | big technology | 2021 | 12 | 97 | 4 | 97 | 8 | 13 | 0 | Security Council: 0 | 16 | 0 | 0 | 4 | 12 | 25 | 72 | 0 | 25.8 | https://lda.gov/filings/public/filing/193ab137-373b-487d-847a-25986168fc90/print/ |
| Meta 2022 | Meta | big technology | 2022 | 12 | 101 | 4 | 101 | 9 | 10 | 0 | Security Council: 0 | 14 | 0 | 0 | 4 | 12 | 23 | 78 | 0 | 22.8 | https://lda.gov/filings/public/filing/c393044f-5425-486a-9ef7-75844656ec3f/print/ |
| Meta 2023 | Meta | big technology | 2023 | 12 | 92 | 4 | 92 | 11 | 4 | 0 | Security Council: 0 | 6 | 4 | 0 | 4 | 10 | 13 | 79 | 0 | 14.1 | https://lda.gov/filings/public/filing/4c2699f5-77ce-4938-9f9e-df55f95355da/print/ |
| Meta 2024 | Meta | big technology | 2024 | 12 | 82 | 4 | 82 | 8 | 4 | 0 | Security Council: 0 | 7 | 4 | 2 | 4 | 8 | 11 | 71 | 0 | 13.4 | https://lda.gov/filings/public/filing/8c335706-41da-41f0-9688-dcd4de46bae2/print/ |
| Meta 2025 | Meta | big technology | 2025 | 12 | 84 | 4 | 81 | 10 | 8 | 0 | Security Council: 0 | 11 | 4 | 4 | 4 | 8 | 16 | 68 | 0 | 19.0 | https://lda.gov/filings/public/filing/d2731b37-be9a-4cff-9b43-e1c213bca777/print/ |
| Meta 2026 | Meta | big technology | 2026 | 9 | 69 | 3 | 64 | 9 | 11 | 0 | Security Council: 0 | 8 | 3 | 3 | 3 | 8 | 16 | 53 | 0 | 23.2 | https://lda.gov/filings/public/filing/de1c1bae-7ae1-4902-8168-8c6c78696409/print/ |
| Microsoft 2021 | Microsoft | big technology | 2021 | 12 | 100 | 4 | 99 | 8 | 17 | 5 | Security Council: 5 | 8 | 8 | 8 | 4 | 20 | 33 | 66 | 1 | 33.0 | https://lda.gov/filings/public/filing/754c9669-958d-4b99-8570-7e06658e0748/print/ |
| Microsoft 2022 | Microsoft | big technology | 2022 | 12 | 88 | 4 | 88 | 8 | 13 | 7 | Security Council: 7 | 8 | 4 | 8 | 4 | 16 | 21 | 67 | 0 | 23.9 | https://lda.gov/filings/public/filing/69ba930f-415b-4b23-bff4-6e28851c8eaa/print/ |
| Microsoft 2023 | Microsoft | big technology | 2023 | 12 | 87 | 4 | 87 | 4 | 8 | 4 | Security Council: 4 | 8 | 4 | 4 | 6 | 12 | 16 | 71 | 0 | 18.4 | https://lda.gov/filings/public/filing/2e9b1efb-dd3b-45b3-920b-47c138c1992f/print/ |
| Microsoft 2024 | Microsoft | big technology | 2024 | 12 | 88 | 4 | 88 | 5 | 8 | 4 | Security Council: 4 | 8 | 8 | 4 | 4 | 15 | 23 | 65 | 0 | 26.1 | https://lda.gov/filings/public/filing/767443d1-5a99-4c09-a8ca-d092aa1dcbf7/print/ |
| Microsoft 2025 | Microsoft | big technology | 2025 | 12 | 86 | 4 | 79 | 5 | 11 | 4 | Security Council: 4 | 6 | 8 | 7 | 4 | 16 | 23 | 57 | 6 | 26.7 | https://lda.gov/filings/public/filing/9d83af86-eb8b-4eb0-b43e-22f1aa9aff25/print/ |
| Microsoft 2026 | Microsoft | big technology | 2026 | 9 | 64 | 3 | 59 | 4 | 6 | 3 | Security Council: 3 | 3 | 6 | 5 | 3 | 14 | 18 | 41 | 5 | 28.1 | https://lda.gov/filings/public/filing/ad3bb2ee-1374-49e2-b90c-be6f247cfad8/print/ |
| Nvidia 2022 | Nvidia | chips and computing | 2022 | 12 | 1 | 0 | 1 | 1 | 0 | 0 | Security Council: 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 100.0 | https://lda.gov/filings/public/filing/505ca99a-add0-43eb-9f20-8cf3eeefcb1b/print/ |
| Nvidia 2023 | Nvidia | chips and computing | 2023 | 12 | 7 | 0 | 7 | 4 | 0 | 0 | Security Council: 0 | 0 | 0 | 0 | 0 | 0 | 4 | 3 | 0 | 57.1 | https://lda.gov/filings/public/filing/14fa853d-a37d-4b95-9bce-27294bc278e2/print/ |
| Nvidia 2024 | Nvidia | chips and computing | 2024 | 12 | 8 | 0 | 8 | 4 | 0 | 0 | Security Council: 0 | 0 | 0 | 0 | 0 | 0 | 4 | 4 | 0 | 50.0 | https://lda.gov/filings/public/filing/4714a672-12f9-4c91-8a98-298b3fdfd28e/print/ |
| Nvidia 2025 | Nvidia | chips and computing | 2025 | 12 | 18 | 4 | 18 | 7 | 8 | 4 | Security Council: 4 | 5 | 3 | 4 | 2 | 0 | 10 | 8 | 0 | 55.6 | https://lda.gov/filings/public/filing/e76ce48d-8b5c-46c3-b47e-6c146ad0909e/print/ |
| Nvidia 2026 | Nvidia | chips and computing | 2026 | 9 | 18 | 3 | 18 | 3 | 6 | 3 | Security Council: 3 | 3 | 3 | 3 | 1 | 0 | 7 | 11 | 0 | 38.9 | https://lda.gov/filings/public/filing/017c32c9-d63b-43f1-bf16-8e1e70da4b7d/print/ |
| OpenAI 2023 | OpenAI | lab | 2023 | 12 | 2 | 1 | 2 | 1 | 1 | 0 | Security Council: 0 | 0 | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 50.0 | https://lda.gov/filings/public/filing/5d928e9c-a1a2-4688-baf6-837d1abb6492/print/ |
| OpenAI 2024 | OpenAI | lab | 2024 | 12 | 14 | 4 | 13 | 4 | 4 | 0 | Security Council: 0 | 0 | 1 | 1 | 2 | 0 | 4 | 9 | 1 | 28.6 | https://lda.gov/filings/public/filing/8fb2c55d-721f-4ccb-bccc-5f0a31fa7063/print/ |
| OpenAI 2025 | OpenAI | lab | 2025 | 12 | 19 | 4 | 17 | 6 | 14 | 0 | Security Council: 0 | 1 | 0 | 0 | 0 | 1 | 14 | 4 | 1 | 73.7 | https://lda.gov/filings/public/filing/8fd00332-8a97-439d-9348-bef9437f524d/print/ |
| OpenAI 2026 | OpenAI | lab | 2026 | 9 | 15 | 3 | 14 | 2 | 7 | 0 | Security Council: 0 | 0 | 0 | 0 | 1 | 1 | 7 | 7 | 1 | 46.7 | https://lda.gov/filings/public/filing/81e83fa3-9a11-4cbd-be37-3032cb4696f4/print/ |
| Oracle 2021 | Oracle | enterprise software | 2021 | 12 | 75 | 4 | 74 | 4 | 12 | 2 | Security Council: 2 | 1 | 16 | 2 | 4 | 11 | 26 | 48 | 1 | 34.7 | https://lda.gov/filings/public/filing/d3e93c6c-0e93-4050-8ddc-5abd0828ea0e/print/ |
| Oracle 2022 | Oracle | enterprise software | 2022 | 12 | 94 | 4 | 93 | 4 | 10 | 4 | Security Council: 4 | 4 | 23 | 6 | 8 | 19 | 32 | 61 | 1 | 34.0 | https://lda.gov/filings/public/filing/1967876d-f989-419d-8d52-8cf214e6c616/print/ |
| Oracle 2023 | Oracle | enterprise software | 2023 | 12 | 87 | 4 | 85 | 7 | 4 | 0 | Security Council: 0 | 5 | 13 | 1 | 7 | 5 | 17 | 68 | 2 | 19.5 | https://lda.gov/filings/public/filing/4c26b11f-de9d-4211-b6bc-c2a390a27407/print/ |
| Oracle 2024 | Oracle | enterprise software | 2024 | 12 | 81 | 4 | 80 | 8 | 10 | 0 | Security Council: 0 | 0 | 11 | 2 | 4 | 8 | 22 | 58 | 1 | 27.2 | https://lda.gov/filings/public/filing/94de922f-db37-4da9-99d4-87289b678251/print/ |
| Oracle 2025 | Oracle | enterprise software | 2025 | 12 | 82 | 4 | 81 | 8 | 8 | 1 | Security Council: 1 | 1 | 4 | 4 | 2 | 15 | 20 | 61 | 1 | 24.4 | https://lda.gov/filings/public/filing/fca4ccfa-6e73-4166-b994-ae9cc40c5f96/print/ |
| Oracle 2026 | Oracle | enterprise software | 2026 | 9 | 61 | 3 | 60 | 6 | 7 | 1 | Security Council: 1 | 1 | 3 | 3 | 4 | 19 | 22 | 38 | 1 | 36.1 | https://lda.gov/filings/public/filing/a2ea0747-61b3-4459-94aa-4c80380c8dcc/print/ |
| Palantir 2021 | Palantir | defense and space | 2021 | 12 | 34 | 4 | 33 | 0 | 1 | 0 | Security Council: 0 | 0 | 0 | 0 | 1 | 9 | 9 | 24 | 1 | 26.5 | https://lda.gov/filings/public/filing/7957ee8f-2422-4946-a3c8-5e4d33ff07e4/print/ |
| Palantir 2022 | Palantir | defense and space | 2022 | 12 | 34 | 4 | 31 | 0 | 0 | 0 | Security Council: 0 | 0 | 2 | 1 | 0 | 6 | 8 | 24 | 2 | 23.5 | https://lda.gov/filings/public/filing/fa2f8ef3-9acf-41a9-b9dd-deea06ada46c/print/ |
| Palantir 2023 | Palantir | defense and space | 2023 | 12 | 31 | 4 | 31 | 0 | 4 | 0 | Security Council: 0 | 0 | 1 | 0 | 0 | 6 | 10 | 21 | 0 | 32.3 | https://lda.gov/filings/public/filing/1e8c949d-8bce-4938-860a-ebb477f09caf/print/ |
| Palantir 2024 | Palantir | defense and space | 2024 | 12 | 30 | 2 | 29 | 4 | 1 | 0 | Security Council: 0 | 0 | 0 | 0 | 5 | 4 | 7 | 22 | 1 | 23.3 | https://lda.gov/filings/public/filing/46e299b1-24c9-4504-b153-91f770d16c06/print/ |
| Palantir 2025 | Palantir | defense and space | 2025 | 12 | 37 | 3 | 36 | 0 | 7 | 2 | Security Council: 2 | 1 | 3 | 0 | 4 | 6 | 16 | 21 | 0 | 43.2 | https://lda.gov/filings/public/filing/78fd65d8-3745-4ce9-bcee-3a2d4910ddb4/print/ |
| Palantir 2026 | Palantir | defense and space | 2026 | 9 | 35 | 3 | 30 | 0 | 5 | 0 | Security Council: 0 | 0 | 3 | 0 | 1 | 3 | 9 | 25 | 1 | 25.7 | https://lda.gov/filings/public/filing/54b20269-2926-4f4d-bf39-78464b63ee24/print/ |
| Salesforce 2021 | Salesforce | enterprise software | 2021 | 12 | 26 | 4 | 19 | 5 | 6 | 0 | Security Council: 0 | 0 | 1 | 0 | 6 | 17 | 23 | 3 | 0 | 88.5 | https://lda.gov/filings/public/filing/75300177-7f95-4cf1-8c9d-f1d7bd7b8b30/print/ |
| Salesforce 2022 | Salesforce | enterprise software | 2022 | 12 | 24 | 4 | 20 | 5 | 6 | 0 | Security Council: 0 | 0 | 0 | 0 | 3 | 19 | 23 | 1 | 0 | 95.8 | https://lda.gov/filings/public/filing/8cf9ae73-e6ec-4a6c-b038-d4c6e24add6f/print/ |
| Salesforce 2023 | Salesforce | enterprise software | 2023 | 12 | 24 | 4 | 22 | 5 | 5 | 0 | Security Council: 0 | 0 | 0 | 2 | 0 | 12 | 17 | 7 | 0 | 70.8 | https://lda.gov/filings/public/filing/eaac5f3e-93d1-4944-b90e-1ec84ede843d/print/ |
| Salesforce 2024 | Salesforce | enterprise software | 2024 | 12 | 28 | 4 | 24 | 8 | 4 | 1 | Security Council: 1 | 0 | 0 | 3 | 1 | 14 | 21 | 7 | 0 | 75.0 | https://lda.gov/filings/public/filing/cb044ad6-92ec-46ff-8746-c87ab7763454/print/ |
| Salesforce 2025 | Salesforce | enterprise software | 2025 | 12 | 31 | 4 | 30 | 6 | 4 | 0 | Security Council: 0 | 2 | 0 | 1 | 0 | 14 | 18 | 13 | 0 | 58.1 | https://lda.gov/filings/public/filing/333db955-277d-4f68-af02-29546d6ab3aa/print/ |
| Salesforce 2026 | Salesforce | enterprise software | 2026 | 9 | 20 | 3 | 18 | 9 | 8 | 0 | Security Council: 0 | 0 | 3 | 0 | 0 | 8 | 11 | 8 | 1 | 55.0 | https://lda.gov/filings/public/filing/18647dac-e9b4-4467-b7de-7083e4d047e2/print/ |
| Scale AI 2021 | Scale AI | lab | 2021 | 12 | 3 | 3 | 3 | 0 | 0 | 0 | Security Council: 0 | 0 | 3 | 0 | 0 | 0 | 3 | 0 | 0 | 100.0 | https://lda.gov/filings/public/filing/d444dc01-b1e1-4c90-a745-685f98e844a6/print/ |
| Scale AI 2022 | Scale AI | lab | 2022 | 12 | 11 | 4 | 11 | 0 | 0 | 0 | Security Council: 0 | 0 | 8 | 0 | 0 | 0 | 8 | 3 | 0 | 72.7 | https://lda.gov/filings/public/filing/d7813b85-3338-4d7a-b94e-b0693ba07b05/print/ |
| Scale AI 2023 | Scale AI | lab | 2023 | 12 | 10 | 4 | 10 | 0 | 0 | 0 | Security Council: 0 | 0 | 4 | 0 | 0 | 0 | 4 | 6 | 0 | 40.0 | https://lda.gov/filings/public/filing/d65faad8-2efa-40c0-ac3b-d7aaef186ede/print/ |
| Scale AI 2024 | Scale AI | lab | 2024 | 12 | 8 | 4 | 8 | 0 | 0 | 0 | Security Council: 0 | 0 | 0 | 0 | 0 | 0 | 0 | 8 | 0 | 0.0 | https://lda.gov/filings/public/filing/98c396b5-66c1-421c-8364-c253b9b48b06/print/ |
| Scale AI 2025 | Scale AI | lab | 2025 | 12 | 12 | 4 | 10 | 0 | 5 | 0 | Security Council: 0 | 0 | 2 | 0 | 0 | 2 | 5 | 7 | 0 | 41.7 | https://lda.gov/filings/public/filing/98a16ae4-617d-4f0a-a326-513fdf87c063/print/ |
| Scale AI 2026 | Scale AI | lab | 2026 | 9 | 11 | 3 | 8 | 0 | 3 | 0 | Security Council: 0 | 0 | 3 | 3 | 0 | 2 | 5 | 5 | 1 | 45.5 | https://lda.gov/filings/public/filing/1d49ce7b-d5b3-49d5-b741-2a044e864c7d/print/ |
| SpaceX 2021 | SpaceX | defense and space | 2021 | 12 | 51 | 4 | 50 | 8 | 11 | 4 | Security Council: 4 | 0 | 4 | 0 | 4 | 25 | 25 | 26 | 0 | 49.0 | https://lda.gov/filings/public/filing/8860f798-eded-4ff5-aaea-6613f1adc0cc/print/ |
| SpaceX 2022 | SpaceX | defense and space | 2022 | 12 | 54 | 4 | 49 | 8 | 9 | 4 | Security Council: 4 | 0 | 4 | 0 | 4 | 26 | 27 | 27 | 0 | 50.0 | https://lda.gov/filings/public/filing/9b016114-e539-4daf-ae7f-fe03ff1df763/print/ |
| SpaceX 2023 | SpaceX | defense and space | 2023 | 12 | 46 | 4 | 38 | 8 | 8 | 4 | Security Council: 4 | 0 | 4 | 0 | 4 | 20 | 20 | 22 | 4 | 43.5 | https://lda.gov/filings/public/filing/640b9c4e-f0f1-4b02-84c1-06204c8b7fff/print/ |
| SpaceX 2024 | SpaceX | defense and space | 2024 | 12 | 43 | 4 | 40 | 7 | 7 | 4 | Security Council: 4 | 0 | 4 | 0 | 4 | 14 | 14 | 28 | 1 | 32.6 | https://lda.gov/filings/public/filing/393e5b2a-5568-4cd2-abcf-03aa3c13ff3c/print/ |
| SpaceX 2025 | SpaceX | defense and space | 2025 | 12 | 37 | 4 | 37 | 6 | 5 | 4 | Security Council: 4 | 0 | 8 | 0 | 4 | 5 | 11 | 26 | 0 | 29.7 | https://lda.gov/filings/public/filing/9701f7c2-074a-4587-9430-8eba8a06bfe4/print/ |
| SpaceX 2026 | SpaceX | defense and space | 2026 | 9 | 27 | 3 | 25 | 4 | 4 | 3 | Security Council: 3 | 2 | 6 | 0 | 3 | 3 | 7 | 19 | 1 | 25.9 | https://lda.gov/filings/public/filing/7db1c6c7-b560-4ee1-ba97-e7c44bf47b2b/print/ |
| xAI 2025 | xAI | lab | 2025 | 12 | 12 | 0 | 12 | 2 | 8 | 0 | Security Council: 0 | 0 | 0 | 1 | 8 | 4 | 8 | 4 | 0 | 66.7 | https://lda.gov/filings/public/filing/fa2a0a38-227d-4dc3-befb-ff2122c3651c/print/ |
| xAI 2026 | xAI | lab | 2026 | 9 | 8 | 0 | 8 | 5 | 5 | 0 | Security Council: 0 | 0 | 0 | 2 | 4 | 2 | 5 | 3 | 0 | 62.5 | https://lda.gov/filings/public/filing/9cf343dc-7d63-46a3-978f-dcb854e1b198/print/ |
