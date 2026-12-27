# Lobbying growth by company

Table `ai-lobbying-growth` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One company or advocacy body, with its own lobbying expenses for January to September of 2024, 2025 and 2026.

Note: All amounts are for January to September. For a full year add the four quarters in ai-lobbying-quarters. A company’s own figure already includes what it paid outside firms. Never add firms_2026_usd to it. Microsoft, Nvidia and Oracle report under a tax-code method, marked C, which can count more than method A.

- Rows: 30
- CSV: [ai-lobbying-growth.csv](ai-lobbying-growth.csv)
- Key: `company`
- Shown on the site at: `#/analysis/ai-lobbying-growth`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| company | string | Company or advocacy body the row is counted for, under the stated map of names and units. |
| company_kind | string | Kind of organization: lab, big technology, chips and computing, enterprise software, defense and space, investor or advocacy body. This site’s grouping. |
| own_2024_usd | usd | Own expenses reported for January to September 2024. Covers only the quarters counted in quarters_2024. |
| quarters_2024 | integer | Quarters of January to September 2024 with an own report and an amount. |
| own_2025_usd | usd | Own expenses reported for January to September 2025. Covers only the quarters counted in quarters_2025. |
| quarters_2025 | integer | Quarters of January to September 2025 with an own report and an amount. |
| own_2026_usd | usd | Own expenses reported for January to September 2026. Covers only the quarters counted in quarters_2026. |
| quarters_2026 | integer | Quarters of January to September 2026 with an own report and an amount. |
| change_usd | usd | 2026 amount less the 2024 amount, only with all three quarters in both years. |
| times | number | 2026 amount divided by the 2024 amount, two decimals. |
| compared | string | yes when both years have all three quarters. |
| first_own_report | string | First quarter with an own report, from 2021 Q1. |
| method | list | Reporting methods of the own reports from 2024: A, B or C. |
| firms_2026_usd | usd | Income reported by its outside firms for January to September 2026. Never add to the own amounts. |
| latest_own_filing_url | url | Address of the latest own report. |
| change_label | string | The 2024 and 2026 amounts in millions of dollars. |
| own_2026_label | string | The 2026 amount in millions of dollars, or none. |
| status | string | What the register holds for the comparison. |
| place | integer | Place by times, largest first. |

## Rows

All 30 rows.

| company | company_kind | own_2024_usd | quarters_2024 | own_2025_usd | quarters_2025 | own_2026_usd | quarters_2026 | change_usd | times | compared | first_own_report | method | firms_2026_usd | latest_own_filing_url | change_label | own_2026_label | status | place |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Anthropic | lab | 470000 | 3 | 2290000 | 3 | 5640000 | 3 | 5170000 | 12.00 | yes | 2024 Q1 | A | 2410000 | https://lda.gov/filings/public/filing/d0b9f104-2212-4fcc-8304-5c978c366768/print/ | $0.47M to $5.64M | $5.64M | own reports in all quarters compared | 1 |
| Americans for Responsible Innovation | advocacy body | 500000 | 3 | 1040000 | 3 | 1710000 | 3 | 1210000 | 3.42 | yes | 2024 Q1 | A | 550000 | https://lda.gov/filings/public/filing/bc5fb431-e543-4c7c-9854-96995c9e9a28/print/ | $0.50M to $1.71M | $1.71M | own reports in all quarters compared | 2 |
| Scale AI | lab | 530000 | 3 | 720000 | 3 | 1650000 | 3 | 1120000 | 3.11 | yes | 2021 Q2 | A | 330000 | https://lda.gov/filings/public/filing/1d49ce7b-d5b3-49d5-b741-2a044e864c7d/print/ | $0.53M to $1.65M | $1.65M | own reports in all quarters compared | 3 |
| OpenAI | lab | 1250000 | 3 | 2100000 | 3 | 3750000 | 3 | 2500000 | 3.00 | yes | 2023 Q4 | A | 1020000 | https://lda.gov/filings/public/filing/81e83fa3-9a11-4cbd-be37-3032cb4696f4/print/ | $1.25M to $3.75M | $3.75M | own reports in all quarters compared | 4 |
| Salesforce | enterprise software | 2590000 | 3 | 3240000 | 3 | 4010000 | 3 | 1420000 | 1.55 | yes | 2021 Q1 | A | 1120000 | https://lda.gov/filings/public/filing/18647dac-e9b4-4467-b7de-7083e4d047e2/print/ | $2.59M to $4.01M | $4.01M | own reports in all quarters compared | 5 |
| Andreessen Horowitz | investor | 1390000 | 3 | 2820000 | 3 | 2140000 | 3 | 750000 | 1.54 | yes | 2023 Q1 | A | 1445000 | https://lda.gov/filings/public/filing/91f6f1d1-adbe-4a66-9f36-f5702c45b3d6/print/ | $1.39M to $2.14M | $2.14M | own reports in all quarters compared | 6 |
| Apple | big technology | 6160000 | 3 | 7570000 | 3 | 8310000 | 3 | 2150000 | 1.35 | yes | 2021 Q1 | A | 2800000 | https://lda.gov/filings/public/filing/7dc30c1c-4c0d-4ea1-85ad-4f246e3d2e0e/print/ | $6.16M to $8.31M | $8.31M | own reports in all quarters compared | 7 |
| AMD | chips and computing | 2130000 | 3 | 3180000 | 3 | 2800000 | 3 | 670000 | 1.31 | yes | 2021 Q1 | A | 1090000 | https://lda.gov/filings/public/filing/c692bbed-7197-4810-96fd-9287baccf557/print/ | $2.13M to $2.80M | $2.80M | own reports in all quarters compared | 8 |
| Anduril | defense and space | 1310000 | 3 | 1690000 | 3 | 1500000 | 3 | 190000 | 1.15 | yes | 2021 Q1 | A | 690000 | https://lda.gov/filings/public/filing/02c70cbc-8414-40c2-8d7b-ef76aa9b44af/print/ | $1.31M to $1.50M | $1.50M | own reports in all quarters compared | 9 |
| SpaceX | defense and space | 2150000 | 3 | 2210000 | 3 | 2310000 | 3 | 160000 | 1.07 | yes | 2021 Q1 | A | 1360000 | https://lda.gov/filings/public/filing/7db1c6c7-b560-4ee1-ba97-e7c44bf47b2b/print/ | $2.15M to $2.31M | $2.31M | own reports in all quarters compared | 10 |
| Google | big technology | 9240000 | 3 | 9750000 | 3 | 9660000 | 3 | 420000 | 1.05 | yes | 2021 Q1 | A | 5040000 | https://lda.gov/filings/public/filing/08837d92-519d-4607-b01a-9186702f755c/print/ | $9.24M to $9.66M | $9.66M | own reports in all quarters compared | 11 |
| Microsoft | big technology | 7174000 | 3 | 6940000 | 3 | 7520000 | 3 | 346000 | 1.05 | yes | 2021 Q1 | C | 3012500 | https://lda.gov/filings/public/filing/ad3bb2ee-1374-49e2-b90c-be6f247cfad8/print/ | $7.17M to $7.52M | $7.52M | own reports in all quarters compared | 12 |
| Meta | big technology | 18850000 | 3 | 19790000 | 3 | 18950000 | 3 | 100000 | 1.01 | yes | 2021 Q1 | A | 3150000 | https://lda.gov/filings/public/filing/de1c1bae-7ae1-4902-8168-8c6c78696409/print/ | $18.85M to $18.95M | $18.95M | own reports in all quarters compared | 13 |
| Amazon | big technology | 13200000 | 3 | 13190000 | 3 | 13230000 | 3 | 30000 | 1.00 | yes | 2021 Q1 | A | 4075000 | https://lda.gov/filings/public/filing/f57759bc-7305-428e-83b4-7c4ce6195bbf/print/ | $13.20M to $13.23M | $13.23M | own reports in all quarters compared | 14 |
| Center for AI Safety Action Fund | advocacy body | 200000 | 3 | 230000 | 3 | 200000 | 3 | 0 | 1.00 | yes | 2023 Q3 | A | 0 | https://lda.gov/filings/public/filing/21b00daa-f44b-460b-81f3-c0af663630b6/print/ | $0.20M to $0.20M | $0.20M | own reports in all quarters compared | 15 |
| Oracle | enterprise software | 7340000 | 3 | 6900000 | 3 | 7010000 | 3 | -330000 | 0.96 | yes | 2021 Q1 | C | 3760000 | https://lda.gov/filings/public/filing/a2ea0747-61b3-4459-94aa-4c80380c8dcc/print/ | $7.34M to $7.01M | $7.01M | own reports in all quarters compared | 16 |
| Intel | chips and computing | 5220000 | 3 | 2990000 | 3 | 2450000 | 3 | -2770000 | 0.47 | yes | 2021 Q1 | A | 390000 | https://lda.gov/filings/public/filing/19c908a4-64e9-4eda-a3d9-f4aa5dcb8726/print/ | $5.22M to $2.45M | $2.45M | own reports in all quarters compared | 17 |
| IBM | enterprise software | 4130000 | 3 | 3020000 | 3 | 1830000 | 3 | -2300000 | 0.44 | yes | 2021 Q1 | A | 770000 | https://lda.gov/filings/public/filing/6d7982e9-70c2-4174-a144-2cf04ed652a9/print/ | $4.13M to $1.83M | $1.83M | own reports in all quarters compared | 18 |
| Palantir | defense and space | 3270000 | 2 | 2870000 | 2 | 6170000 | 3 |  |  | no | 2021 Q1 | A | 2980000 | https://lda.gov/filings/public/filing/54b20269-2926-4f4d-bf39-78464b63ee24/print/ |  | $6.17M | own amounts in 5 of the 6 quarters compared |  |
| Nvidia | chips and computing |  | 0 | 3510000 | 3 | 4690000 | 3 |  |  | no | 2025 Q1 | C | 1350000 | https://lda.gov/filings/public/filing/017c32c9-d63b-43f1-bf16-8e1e70da4b7d/print/ |  | $4.69M | first own report 2025 Q1 |  |
| CoreWeave | chips and computing |  | 0 | 190000 | 2 | 550000 | 3 |  |  | no | 2025 Q2 | A | 480000 | https://lda.gov/filings/public/filing/0767e535-382d-47c5-a623-f8dffa542c4f/print/ |  | $0.55M | first own report 2025 Q2 |  |
| Encode AI | advocacy body |  | 0 | 150000 | 3 | 360000 | 3 |  |  | no | 2025 Q1 | A | 330000 | https://lda.gov/filings/public/filing/3849773b-d50d-45a5-adc7-86c54a3da52e/print/ |  | $0.36M | first own report 2025 Q1 |  |
| Cohere | lab |  | 0 |  | 0 |  | 0 |  |  | no |  |  | 180000 |  |  | none | reports by outside firms only |  |
| Databricks | enterprise software |  | 0 |  | 0 |  | 0 |  |  | no |  |  | 360000 |  |  | none | reports by outside firms only |  |
| Hugging Face | lab |  | 0 |  | 0 |  | 0 |  |  | no |  |  | 60000 |  |  | none | reports by outside firms only |  |
| Leading the Future | advocacy body |  | 0 |  | 0 |  | 0 |  |  | no |  |  | 0 |  |  | none | no filing found |  |
| Mistral AI | lab |  | 0 |  | 0 |  | 0 |  |  | no |  |  | 0 |  |  | none | no filing found |  |
| Perplexity | lab |  | 0 |  | 0 |  | 0 |  |  | no |  |  | 0 |  |  | none | no filing found |  |
| Public First Action | advocacy body |  | 0 |  | 0 |  | 0 |  |  | no |  |  | 0 |  |  | none | no filing found |  |
| xAI | lab |  | 0 |  | 0 |  | 0 |  |  | no |  |  | 210000 |  |  | none | no report under its own name; X Corp., which it bought in 2025, reported $0.38M |  |
