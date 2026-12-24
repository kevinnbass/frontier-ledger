# Named bills

Table `bills` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One numbered bill named in the study's lobbying reports for Anthropic.

Note: Report links document disclosure of an issue. They do not establish an official position or explain a vote.

- Rows: 41
- CSV: [bills.csv](bills.csv)
- Key: `congress`, `bill`
- Shown on the site at: `#/bills`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| congress | integer | Number of the Congress the bill belongs to. |
| bill | string | Bill number, such as H.R. 2670. |
| title | string | The bill's title. |
| introduced | date | Date the bill was introduced. |
| congress_url | url | Address of the bill on congress.gov. |
| related_bill | string | Number of a matched companion bill, where one is matched. |
| title_match | boolean | Whether the companion bill's title matches. |
| matched_sponsors | integer | Number of sponsors and cosponsors matched to roster members. |
| reports | integer | Number of lobbying reports for Anthropic that name the bill. |
| report_links | list | Addresses of those lobbying reports, separated by a vertical bar. |

## Rows

All 41 rows.

| congress | bill | title | introduced | congress_url | related_bill | title_match | matched_sponsors | reports | report_links |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 118 | H.R. 2670 | National Defense Authorization Act for Fiscal Year 2024 | 2023-04-18 | https://www.congress.gov/bill/118th-congress/house-bill/2670 |  |  | 2 | 3 | https://lda.gov/filings/public/filing/fb186278-c30e-468f-ab11-d6a8b4d03323/print/ \| https://lda.gov/filings/public/filing/0698f7f0-5485-46a6-893f-83e1004e1249/print/ \| https://lda.gov/filings/public/filing/f1b3cf6b-21d4-4f8b-a0e1-675ecb15ca9c/print/ |
| 118 | S. 2226 | National Defense Authorization Act for Fiscal Year 2024 | 2023-07-11 | https://www.congress.gov/bill/118th-congress/senate-bill/2226 |  |  | 1 | 3 | https://lda.gov/filings/public/filing/fb186278-c30e-468f-ab11-d6a8b4d03323/print/ \| https://lda.gov/filings/public/filing/0698f7f0-5485-46a6-893f-83e1004e1249/print/ \| https://lda.gov/filings/public/filing/f1b3cf6b-21d4-4f8b-a0e1-675ecb15ca9c/print/ |
| 118 | S. 2321 | Commerce, Justice, Science, and Related Agencies Appropriations Act, 2024 | 2023-07-13 | https://www.congress.gov/bill/118th-congress/senate-bill/2321 |  |  | 1 | 3 | https://lda.gov/filings/public/filing/fb186278-c30e-468f-ab11-d6a8b4d03323/print/ \| https://lda.gov/filings/public/filing/0698f7f0-5485-46a6-893f-83e1004e1249/print/ \| https://lda.gov/filings/public/filing/f1b3cf6b-21d4-4f8b-a0e1-675ecb15ca9c/print/ |
| 118 | H.R. 5077 | Creating Resources for Every American To Experiment with Artificial Intelligence Act of 2023 | 2023-07-28 | https://www.congress.gov/bill/118th-congress/house-bill/5077 |  |  | 54 | 4 | https://lda.gov/filings/public/filing/0698f7f0-5485-46a6-893f-83e1004e1249/print/ \| https://lda.gov/filings/public/filing/f1b3cf6b-21d4-4f8b-a0e1-675ecb15ca9c/print/ \| https://lda.gov/filings/public/filing/7faf57ef-0e44-46c9-811e-072803e04924/print/ \| https://lda.gov/filings/public/filing/1c17fdd1-10f1-465f-8368-06fa84557e1d/print/ |
| 118 | S. 2714 | CREATE AI Act of 2023 | 2023-07-27 | https://www.congress.gov/bill/118th-congress/senate-bill/2714 |  |  | 4 | 4 | https://lda.gov/filings/public/filing/0698f7f0-5485-46a6-893f-83e1004e1249/print/ \| https://lda.gov/filings/public/filing/f1b3cf6b-21d4-4f8b-a0e1-675ecb15ca9c/print/ \| https://lda.gov/filings/public/filing/7faf57ef-0e44-46c9-811e-072803e04924/print/ \| https://lda.gov/filings/public/filing/1c17fdd1-10f1-465f-8368-06fa84557e1d/print/ |
| 118 | H.R. 9497 | AI Advancement and Reliability Act of 2024 | 2024-09-09 | https://www.congress.gov/bill/118th-congress/house-bill/9497 |  |  | 11 | 2 | https://lda.gov/filings/public/filing/7faf57ef-0e44-46c9-811e-072803e04924/print/ \| https://lda.gov/filings/public/filing/1c17fdd1-10f1-465f-8368-06fa84557e1d/print/ |
| 118 | S. 4178 | Future of Artificial Intelligence Innovation Act of 2024 | 2024-04-18 | https://www.congress.gov/bill/118th-congress/senate-bill/4178 |  |  | 8 | 2 | https://lda.gov/filings/public/filing/7faf57ef-0e44-46c9-811e-072803e04924/print/ \| https://lda.gov/filings/public/filing/1c17fdd1-10f1-465f-8368-06fa84557e1d/print/ |
| 119 | H.R. 1 | An act to provide for reconciliation pursuant to title II of H. Con. Res. 14. | 2025-05-20 | https://www.congress.gov/bill/119th-congress/house-bill/1 |  |  | 1 | 2 | https://lda.gov/filings/public/filing/3021d048-40e2-4dd5-9ed9-1e44b7b1219b/print/ \| https://lda.gov/filings/public/filing/df03939f-9d1d-4d6f-8798-54d9204993d7/print/ |
| 119 | S. 2296 | National Defense Authorization Act for Fiscal Year 2026 | 2025-07-15 | https://www.congress.gov/bill/119th-congress/senate-bill/2296 |  |  | 1 | 1 | https://lda.gov/filings/public/filing/ba2fc44f-6b7a-42c0-abc8-a833ef824d69/print/ |
| 119 | S. 1071 | National Defense Authorization Act for Fiscal Year 2026 | 2025-03-14 | https://www.congress.gov/bill/119th-congress/senate-bill/1071 |  |  | 2 | 1 | https://lda.gov/filings/public/filing/b0e6f976-3cb6-499d-885e-9ae42150c81e/print/ |
| 119 | S. 3150 | GAIN AI Act of 2025 | 2025-11-06 | https://www.congress.gov/bill/119th-congress/senate-bill/3150 | H.R. 5885 | true | 6 | 1 | https://lda.gov/filings/public/filing/b0e6f976-3cb6-499d-885e-9ae42150c81e/print/ |
| 119 | H.R. 4776 | Standardizing Permitting and Expediting Economic Development Act | 2025-07-25 | https://www.congress.gov/bill/119th-congress/house-bill/4776 |  |  | 15 | 1 | https://lda.gov/filings/public/filing/f1f12efe-e53f-4396-886b-2fb674e4e22e/print/ |
| 119 | H.R. 5885 | GAIN AI Act of 2025 | 2025-10-31 | https://www.congress.gov/bill/119th-congress/house-bill/5885 | S. 3150 | true | 5 | 1 | https://lda.gov/filings/public/filing/f1f12efe-e53f-4396-886b-2fb674e4e22e/print/ |
| 119 | H.R. 6875 | AI OVERWATCH Act | 2025-12-18 | https://www.congress.gov/bill/119th-congress/house-bill/6875 | S. 4456 | true | 45 | 8 | https://lda.gov/filings/public/filing/342832c2-08e4-49cf-99d3-8c0a79549a6c/print/ \| https://lda.gov/filings/public/filing/90cc74f3-1bd5-40c1-bba0-8d6e00fbb200/print/ \| https://lda.gov/filings/public/filing/eae91755-71b5-4876-89fa-b65a1e0fb75a/print/ \| https://lda.gov/filings/public/filing/812e5787-90df-48ef-a801-500468d63047/print/ \| https://lda.gov/filings/public/filing/9389667a-a5ea-4572-bf77-a71207627990/print/ \| https://lda.gov/filings/public/filing/7c921e66-2c9a-4838-afc6-82fc4633c673/print/ \| https://lda.gov/filings/public/filing/2cc797fa-e091-4272-96a3-bc0f11dc1c3e/print/ \| https://lda.gov/filings/public/filing/d0b9f104-2212-4fcc-8304-5c978c366768/print/ |
| 119 | H.R. 7757 | KIDS Act | 2026-03-03 | https://www.congress.gov/bill/119th-congress/house-bill/7757 |  |  | 2 | 2 | https://lda.gov/filings/public/filing/90cc74f3-1bd5-40c1-bba0-8d6e00fbb200/print/ \| https://lda.gov/filings/public/filing/812e5787-90df-48ef-a801-500468d63047/print/ |
| 119 | S. 4046 | Economy of the Future Commission Act of 2026 | 2026-03-11 | https://www.congress.gov/bill/119th-congress/senate-bill/4046 |  |  | 2 | 2 | https://lda.gov/filings/public/filing/90cc74f3-1bd5-40c1-bba0-8d6e00fbb200/print/ \| https://lda.gov/filings/public/filing/812e5787-90df-48ef-a801-500468d63047/print/ |
| 119 | H.R. 8170 | MATCH Act | 2026-04-02 | https://www.congress.gov/bill/119th-congress/house-bill/8170 | S. 4281 | true | 32 | 5 | https://lda.gov/filings/public/filing/812e5787-90df-48ef-a801-500468d63047/print/ \| https://lda.gov/filings/public/filing/9389667a-a5ea-4572-bf77-a71207627990/print/ \| https://lda.gov/filings/public/filing/7c921e66-2c9a-4838-afc6-82fc4633c673/print/ \| https://lda.gov/filings/public/filing/2cc797fa-e091-4272-96a3-bc0f11dc1c3e/print/ \| https://lda.gov/filings/public/filing/d0b9f104-2212-4fcc-8304-5c978c366768/print/ |
| 119 | S. 1705 | Chip Security Act | 2025-05-08 | https://www.congress.gov/bill/119th-congress/senate-bill/1705 | H.R. 3447 | false | 23 | 5 | https://lda.gov/filings/public/filing/812e5787-90df-48ef-a801-500468d63047/print/ \| https://lda.gov/filings/public/filing/9389667a-a5ea-4572-bf77-a71207627990/print/ \| https://lda.gov/filings/public/filing/7c921e66-2c9a-4838-afc6-82fc4633c673/print/ \| https://lda.gov/filings/public/filing/2cc797fa-e091-4272-96a3-bc0f11dc1c3e/print/ \| https://lda.gov/filings/public/filing/d0b9f104-2212-4fcc-8304-5c978c366768/print/ |
| 119 | S. 3062 | GUARD Act | 2025-10-28 | https://www.congress.gov/bill/119th-congress/senate-bill/3062 |  |  | 21 | 2 | https://lda.gov/filings/public/filing/812e5787-90df-48ef-a801-500468d63047/print/ \| https://lda.gov/filings/public/filing/d0b9f104-2212-4fcc-8304-5c978c366768/print/ |
| 119 | S. 3108 | AI-Related Job Impacts Clarity Act | 2025-11-05 | https://www.congress.gov/bill/119th-congress/senate-bill/3108 |  |  | 4 | 1 | https://lda.gov/filings/public/filing/812e5787-90df-48ef-a801-500468d63047/print/ |
| 119 | S. 4476 | Workforce Transparency Act of 2026 | 2026-04-30 | https://www.congress.gov/bill/119th-congress/senate-bill/4476 |  |  | 2 | 1 | https://lda.gov/filings/public/filing/812e5787-90df-48ef-a801-500468d63047/print/ |
| 119 | S. 4615 | Intelligence Authorization Act for Fiscal Year 2027 | 2026-05-20 | https://www.congress.gov/bill/119th-congress/senate-bill/4615 |  |  | 1 | 1 | https://lda.gov/filings/public/filing/812e5787-90df-48ef-a801-500468d63047/print/ |
| 119 | S. 4656 | Secure and Accountable Military AI Act of 2026 | 2026-06-02 | https://www.congress.gov/bill/119th-congress/senate-bill/4656 |  |  | 1 | 1 | https://lda.gov/filings/public/filing/812e5787-90df-48ef-a801-500468d63047/print/ |
| 119 | S. 4707 | Responsible Artificial Intelligence Defense Act of 2026 | 2026-06-08 | https://www.congress.gov/bill/119th-congress/senate-bill/4707 |  |  | 2 | 1 | https://lda.gov/filings/public/filing/812e5787-90df-48ef-a801-500468d63047/print/ |
| 119 | S. 4728 | Combat Emerging Threats to Critical Infrastructure Act of 2026 | 2026-06-10 | https://www.congress.gov/bill/119th-congress/senate-bill/4728 |  |  | 1 | 1 | https://lda.gov/filings/public/filing/812e5787-90df-48ef-a801-500468d63047/print/ |
| 119 | H.R. 3447 | Chip Security Act | 2025-05-15 | https://www.congress.gov/bill/119th-congress/house-bill/3447 | S. 1705 | false | 45 | 3 | https://lda.gov/filings/public/filing/9389667a-a5ea-4572-bf77-a71207627990/print/ \| https://lda.gov/filings/public/filing/7c921e66-2c9a-4838-afc6-82fc4633c673/print/ \| https://lda.gov/filings/public/filing/2cc797fa-e091-4272-96a3-bc0f11dc1c3e/print/ |
| 119 | S. 4281 | Multilateral Alignment of Technology Controls on Hardware (MATCH) Act | 2026-04-13 | https://www.congress.gov/bill/119th-congress/senate-bill/4281 | H.R. 8170 | true | 16 | 4 | https://lda.gov/filings/public/filing/9389667a-a5ea-4572-bf77-a71207627990/print/ \| https://lda.gov/filings/public/filing/7c921e66-2c9a-4838-afc6-82fc4633c673/print/ \| https://lda.gov/filings/public/filing/2cc797fa-e091-4272-96a3-bc0f11dc1c3e/print/ \| https://lda.gov/filings/public/filing/d0b9f104-2212-4fcc-8304-5c978c366768/print/ |
| 119 | S. 4456 | AI OVERWATCH Act | 2026-04-30 | https://www.congress.gov/bill/119th-congress/senate-bill/4456 | H.R. 6875 | true | 13 | 2 | https://lda.gov/filings/public/filing/9389667a-a5ea-4572-bf77-a71207627990/print/ \| https://lda.gov/filings/public/filing/2cc797fa-e091-4272-96a3-bc0f11dc1c3e/print/ |
| 119 | H.R. 8800 | National Defense Authorization Act for Fiscal Year 2027 | 2026-05-13 | https://www.congress.gov/bill/119th-congress/house-bill/8800 |  |  | 2 | 3 | https://lda.gov/filings/public/filing/2cc797fa-e091-4272-96a3-bc0f11dc1c3e/print/ \| https://lda.gov/filings/public/filing/d0b9f104-2212-4fcc-8304-5c978c366768/print/ \| https://lda.gov/filings/public/filing/7b077098-cf19-45e1-a46c-f609c31f41de/print/ |
| 119 | H.R. 5360 | AWARE Act | 2025-09-15 | https://www.congress.gov/bill/119th-congress/house-bill/5360 |  |  | 8 | 1 | https://lda.gov/filings/public/filing/d0b9f104-2212-4fcc-8304-5c978c366768/print/ |
| 119 | H.R. 7688 | DPA Modernization Act of 2026 | 2026-02-25 | https://www.congress.gov/bill/119th-congress/house-bill/7688 |  |  | 5 | 1 | https://lda.gov/filings/public/filing/d0b9f104-2212-4fcc-8304-5c978c366768/print/ |
| 119 | H.R. 9340 | Ratepayer Protection Act | 2026-06-18 | https://www.congress.gov/bill/119th-congress/house-bill/9340 |  |  | 43 | 1 | https://lda.gov/filings/public/filing/d0b9f104-2212-4fcc-8304-5c978c366768/print/ |
| 119 | H.R. 9925 | FRONTIER Act | 2026-07-23 | https://www.congress.gov/bill/119th-congress/house-bill/9925 |  |  | 13 | 1 | https://lda.gov/filings/public/filing/d0b9f104-2212-4fcc-8304-5c978c366768/print/ |
| 119 | S. 1748 | Kids Online Safety Act | 2025-05-14 | https://www.congress.gov/bill/119th-congress/senate-bill/1748 |  |  | 76 | 1 | https://lda.gov/filings/public/filing/d0b9f104-2212-4fcc-8304-5c978c366768/print/ |
| 119 | S. 3741 | Biosecurity Modernization and Innovation Act of 2026 | 2026-01-29 | https://www.congress.gov/bill/119th-congress/senate-bill/3741 |  |  | 10 | 1 | https://lda.gov/filings/public/filing/d0b9f104-2212-4fcc-8304-5c978c366768/print/ |
| 119 | S. 4784 | National Defense Authorization Act for Fiscal Year 2027 | 2026-06-15 | https://www.congress.gov/bill/119th-congress/senate-bill/4784 |  |  | 1 | 2 | https://lda.gov/filings/public/filing/d0b9f104-2212-4fcc-8304-5c978c366768/print/ \| https://lda.gov/filings/public/filing/7b077098-cf19-45e1-a46c-f609c31f41de/print/ |
| 119 | S. 5028 | Ratepayer Protection Act | 2026-07-16 | https://www.congress.gov/bill/119th-congress/senate-bill/5028 |  |  | 17 | 1 | https://lda.gov/filings/public/filing/d0b9f104-2212-4fcc-8304-5c978c366768/print/ |
| 119 | S. 5051 | AI AGENT Act of 2026 | 2026-07-21 | https://www.congress.gov/bill/119th-congress/senate-bill/5051 |  |  | 1 | 1 | https://lda.gov/filings/public/filing/d0b9f104-2212-4fcc-8304-5c978c366768/print/ |
| 119 | S. 5061 | Secure A.I. Development Act of 2026 | 2026-07-21 | https://www.congress.gov/bill/119th-congress/senate-bill/5061 |  |  | 1 | 1 | https://lda.gov/filings/public/filing/d0b9f104-2212-4fcc-8304-5c978c366768/print/ |
| 119 | S. 5105 | Collaboration on Adversarial Threats and Security Risks Act | 2026-07-23 | https://www.congress.gov/bill/119th-congress/senate-bill/5105 |  |  | 2 | 1 | https://lda.gov/filings/public/filing/d0b9f104-2212-4fcc-8304-5c978c366768/print/ |
| 119 | S. 5252 | BLADE Act | 2026-08-05 | https://www.congress.gov/bill/119th-congress/senate-bill/5252 |  |  | 6 | 1 | https://lda.gov/filings/public/filing/d0b9f104-2212-4fcc-8304-5c978c366768/print/ |
