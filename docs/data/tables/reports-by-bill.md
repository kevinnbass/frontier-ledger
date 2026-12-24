# Reports by bill

Table `reports-by-bill` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One lobbying report for Anthropic that names one bill.

Note: Match roles and lobbying reports to bills on both congress and bill.

- Rows: 83
- CSV: [reports-by-bill.csv](reports-by-bill.csv)
- Key: `congress`, `bill`, `report`
- Shown on the site at: `#/bills`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| congress,bill | bills | congress,bill | 83 | 0 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| congress | integer | Number of the Congress the bill belongs to. |
| bill | string | Bill number named in the report. |
| report | id | Identifier of the lobbying report (LDA filing UUID). |
| quarter | string | Quarter the report covers, such as 2023 Q2. |
| posted | date | Date the report was posted. |
| form | string | Report type code, such as Q2. |
| registrant | string | The registrant that filed the report. |
| in_house | boolean | Whether Anthropic filed the report itself (true) or an outside firm did. |
| url | url | Address of the lobbying report. |

## Rows

All 83 rows.

| congress | bill | report | quarter | posted | form | registrant | in_house | url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 118 | H.R. 2670 | fb186278-c30e-468f-ab11-d6a8b4d03323 | 2023 Q2 | 2023-07-20 | Q2 | AQUIA GROUP, LLC | false | https://lda.gov/filings/public/filing/fb186278-c30e-468f-ab11-d6a8b4d03323/print/ |
| 118 | H.R. 2670 | 0698f7f0-5485-46a6-893f-83e1004e1249 | 2023 Q3 | 2023-10-20 | Q3 | AQUIA GROUP, LLC | false | https://lda.gov/filings/public/filing/0698f7f0-5485-46a6-893f-83e1004e1249/print/ |
| 118 | H.R. 2670 | f1b3cf6b-21d4-4f8b-a0e1-675ecb15ca9c | 2023 Q4 | 2024-01-22 | Q4 | AQUIA GROUP, LLC | false | https://lda.gov/filings/public/filing/f1b3cf6b-21d4-4f8b-a0e1-675ecb15ca9c/print/ |
| 118 | S. 2226 | fb186278-c30e-468f-ab11-d6a8b4d03323 | 2023 Q2 | 2023-07-20 | Q2 | AQUIA GROUP, LLC | false | https://lda.gov/filings/public/filing/fb186278-c30e-468f-ab11-d6a8b4d03323/print/ |
| 118 | S. 2226 | 0698f7f0-5485-46a6-893f-83e1004e1249 | 2023 Q3 | 2023-10-20 | Q3 | AQUIA GROUP, LLC | false | https://lda.gov/filings/public/filing/0698f7f0-5485-46a6-893f-83e1004e1249/print/ |
| 118 | S. 2226 | f1b3cf6b-21d4-4f8b-a0e1-675ecb15ca9c | 2023 Q4 | 2024-01-22 | Q4 | AQUIA GROUP, LLC | false | https://lda.gov/filings/public/filing/f1b3cf6b-21d4-4f8b-a0e1-675ecb15ca9c/print/ |
| 118 | S. 2321 | fb186278-c30e-468f-ab11-d6a8b4d03323 | 2023 Q2 | 2023-07-20 | Q2 | AQUIA GROUP, LLC | false | https://lda.gov/filings/public/filing/fb186278-c30e-468f-ab11-d6a8b4d03323/print/ |
| 118 | S. 2321 | 0698f7f0-5485-46a6-893f-83e1004e1249 | 2023 Q3 | 2023-10-20 | Q3 | AQUIA GROUP, LLC | false | https://lda.gov/filings/public/filing/0698f7f0-5485-46a6-893f-83e1004e1249/print/ |
| 118 | S. 2321 | f1b3cf6b-21d4-4f8b-a0e1-675ecb15ca9c | 2023 Q4 | 2024-01-22 | Q4 | AQUIA GROUP, LLC | false | https://lda.gov/filings/public/filing/f1b3cf6b-21d4-4f8b-a0e1-675ecb15ca9c/print/ |
| 118 | H.R. 5077 | 0698f7f0-5485-46a6-893f-83e1004e1249 | 2023 Q3 | 2023-10-20 | Q3 | AQUIA GROUP, LLC | false | https://lda.gov/filings/public/filing/0698f7f0-5485-46a6-893f-83e1004e1249/print/ |
| 118 | H.R. 5077 | f1b3cf6b-21d4-4f8b-a0e1-675ecb15ca9c | 2023 Q4 | 2024-01-22 | Q4 | AQUIA GROUP, LLC | false | https://lda.gov/filings/public/filing/f1b3cf6b-21d4-4f8b-a0e1-675ecb15ca9c/print/ |
| 118 | H.R. 5077 | 7faf57ef-0e44-46c9-811e-072803e04924 | 2024 Q3 | 2024-10-18 | Q3 | ANTHROPIC | true | https://lda.gov/filings/public/filing/7faf57ef-0e44-46c9-811e-072803e04924/print/ |
| 118 | H.R. 5077 | 1c17fdd1-10f1-465f-8368-06fa84557e1d | 2024 Q4 | 2025-01-21 | Q4 | ANTHROPIC | true | https://lda.gov/filings/public/filing/1c17fdd1-10f1-465f-8368-06fa84557e1d/print/ |
| 118 | S. 2714 | 0698f7f0-5485-46a6-893f-83e1004e1249 | 2023 Q3 | 2023-10-20 | Q3 | AQUIA GROUP, LLC | false | https://lda.gov/filings/public/filing/0698f7f0-5485-46a6-893f-83e1004e1249/print/ |
| 118 | S. 2714 | f1b3cf6b-21d4-4f8b-a0e1-675ecb15ca9c | 2023 Q4 | 2024-01-22 | Q4 | AQUIA GROUP, LLC | false | https://lda.gov/filings/public/filing/f1b3cf6b-21d4-4f8b-a0e1-675ecb15ca9c/print/ |
| 118 | S. 2714 | 7faf57ef-0e44-46c9-811e-072803e04924 | 2024 Q3 | 2024-10-18 | Q3 | ANTHROPIC | true | https://lda.gov/filings/public/filing/7faf57ef-0e44-46c9-811e-072803e04924/print/ |
| 118 | S. 2714 | 1c17fdd1-10f1-465f-8368-06fa84557e1d | 2024 Q4 | 2025-01-21 | Q4 | ANTHROPIC | true | https://lda.gov/filings/public/filing/1c17fdd1-10f1-465f-8368-06fa84557e1d/print/ |
| 118 | H.R. 9497 | 7faf57ef-0e44-46c9-811e-072803e04924 | 2024 Q3 | 2024-10-18 | Q3 | ANTHROPIC | true | https://lda.gov/filings/public/filing/7faf57ef-0e44-46c9-811e-072803e04924/print/ |
| 118 | H.R. 9497 | 1c17fdd1-10f1-465f-8368-06fa84557e1d | 2024 Q4 | 2025-01-21 | Q4 | ANTHROPIC | true | https://lda.gov/filings/public/filing/1c17fdd1-10f1-465f-8368-06fa84557e1d/print/ |
| 118 | S. 4178 | 7faf57ef-0e44-46c9-811e-072803e04924 | 2024 Q3 | 2024-10-18 | Q3 | ANTHROPIC | true | https://lda.gov/filings/public/filing/7faf57ef-0e44-46c9-811e-072803e04924/print/ |
| 118 | S. 4178 | 1c17fdd1-10f1-465f-8368-06fa84557e1d | 2024 Q4 | 2025-01-21 | Q4 | ANTHROPIC | true | https://lda.gov/filings/public/filing/1c17fdd1-10f1-465f-8368-06fa84557e1d/print/ |
| 119 | H.R. 1 | 3021d048-40e2-4dd5-9ed9-1e44b7b1219b | 2025 Q2 | 2025-07-21 | Q2 | ANTHROPIC | true | https://lda.gov/filings/public/filing/3021d048-40e2-4dd5-9ed9-1e44b7b1219b/print/ |
| 119 | H.R. 1 | df03939f-9d1d-4d6f-8798-54d9204993d7 | 2025 Q2 | 2025-08-01 | 2A | ANTHROPIC | true | https://lda.gov/filings/public/filing/df03939f-9d1d-4d6f-8798-54d9204993d7/print/ |
| 119 | S. 2296 | ba2fc44f-6b7a-42c0-abc8-a833ef824d69 | 2025 Q3 | 2025-10-20 | Q3 | ANTHROPIC | true | https://lda.gov/filings/public/filing/ba2fc44f-6b7a-42c0-abc8-a833ef824d69/print/ |
| 119 | S. 1071 | b0e6f976-3cb6-499d-885e-9ae42150c81e | 2025 Q4 | 2026-01-20 | Q4 | FIERCE GOVERNMENT RELATIONS | false | https://lda.gov/filings/public/filing/b0e6f976-3cb6-499d-885e-9ae42150c81e/print/ |
| 119 | S. 3150 | b0e6f976-3cb6-499d-885e-9ae42150c81e | 2025 Q4 | 2026-01-20 | Q4 | FIERCE GOVERNMENT RELATIONS | false | https://lda.gov/filings/public/filing/b0e6f976-3cb6-499d-885e-9ae42150c81e/print/ |
| 119 | H.R. 4776 | f1f12efe-e53f-4396-886b-2fb674e4e22e | 2025 Q4 | 2026-01-20 | Q4 | ANTHROPIC | true | https://lda.gov/filings/public/filing/f1f12efe-e53f-4396-886b-2fb674e4e22e/print/ |
| 119 | H.R. 5885 | f1f12efe-e53f-4396-886b-2fb674e4e22e | 2025 Q4 | 2026-01-20 | Q4 | ANTHROPIC | true | https://lda.gov/filings/public/filing/f1f12efe-e53f-4396-886b-2fb674e4e22e/print/ |
| 119 | H.R. 6875 | 342832c2-08e4-49cf-99d3-8c0a79549a6c | 2026 Q1 | 2026-04-19 | Q1 | AQUIA GROUP INC. | false | https://lda.gov/filings/public/filing/342832c2-08e4-49cf-99d3-8c0a79549a6c/print/ |
| 119 | H.R. 6875 | 90cc74f3-1bd5-40c1-bba0-8d6e00fbb200 | 2026 Q1 | 2026-04-20 | Q1 | ANTHROPIC | true | https://lda.gov/filings/public/filing/90cc74f3-1bd5-40c1-bba0-8d6e00fbb200/print/ |
| 119 | H.R. 6875 | eae91755-71b5-4876-89fa-b65a1e0fb75a | 2026 Q2 | 2026-07-19 | Q2 | AQUIA GROUP INC. | false | https://lda.gov/filings/public/filing/eae91755-71b5-4876-89fa-b65a1e0fb75a/print/ |
| 119 | H.R. 6875 | 812e5787-90df-48ef-a801-500468d63047 | 2026 Q2 | 2026-07-20 | Q2 | ANTHROPIC | true | https://lda.gov/filings/public/filing/812e5787-90df-48ef-a801-500468d63047/print/ |
| 119 | H.R. 6875 | 9389667a-a5ea-4572-bf77-a71207627990 | 2026 Q2 | 2026-07-20 | Q2 | FIERCE GOVERNMENT RELATIONS | false | https://lda.gov/filings/public/filing/9389667a-a5ea-4572-bf77-a71207627990/print/ |
| 119 | H.R. 6875 | 7c921e66-2c9a-4838-afc6-82fc4633c673 | 2026 Q3 | 2026-10-18 | Q3 | AQUIA GROUP INC. | false | https://lda.gov/filings/public/filing/7c921e66-2c9a-4838-afc6-82fc4633c673/print/ |
| 119 | H.R. 6875 | 2cc797fa-e091-4272-96a3-bc0f11dc1c3e | 2026 Q3 | 2026-10-20 | Q3 | FIERCE GOVERNMENT RELATIONS | false | https://lda.gov/filings/public/filing/2cc797fa-e091-4272-96a3-bc0f11dc1c3e/print/ |
| 119 | H.R. 6875 | d0b9f104-2212-4fcc-8304-5c978c366768 | 2026 Q3 | 2026-10-20 | Q3 | ANTHROPIC | true | https://lda.gov/filings/public/filing/d0b9f104-2212-4fcc-8304-5c978c366768/print/ |
| 119 | H.R. 7757 | 90cc74f3-1bd5-40c1-bba0-8d6e00fbb200 | 2026 Q1 | 2026-04-20 | Q1 | ANTHROPIC | true | https://lda.gov/filings/public/filing/90cc74f3-1bd5-40c1-bba0-8d6e00fbb200/print/ |
| 119 | H.R. 7757 | 812e5787-90df-48ef-a801-500468d63047 | 2026 Q2 | 2026-07-20 | Q2 | ANTHROPIC | true | https://lda.gov/filings/public/filing/812e5787-90df-48ef-a801-500468d63047/print/ |
| 119 | S. 4046 | 90cc74f3-1bd5-40c1-bba0-8d6e00fbb200 | 2026 Q1 | 2026-04-20 | Q1 | ANTHROPIC | true | https://lda.gov/filings/public/filing/90cc74f3-1bd5-40c1-bba0-8d6e00fbb200/print/ |
| 119 | S. 4046 | 812e5787-90df-48ef-a801-500468d63047 | 2026 Q2 | 2026-07-20 | Q2 | ANTHROPIC | true | https://lda.gov/filings/public/filing/812e5787-90df-48ef-a801-500468d63047/print/ |
| 119 | H.R. 8170 | 812e5787-90df-48ef-a801-500468d63047 | 2026 Q2 | 2026-07-20 | Q2 | ANTHROPIC | true | https://lda.gov/filings/public/filing/812e5787-90df-48ef-a801-500468d63047/print/ |
| 119 | H.R. 8170 | 9389667a-a5ea-4572-bf77-a71207627990 | 2026 Q2 | 2026-07-20 | Q2 | FIERCE GOVERNMENT RELATIONS | false | https://lda.gov/filings/public/filing/9389667a-a5ea-4572-bf77-a71207627990/print/ |
| 119 | H.R. 8170 | 7c921e66-2c9a-4838-afc6-82fc4633c673 | 2026 Q3 | 2026-10-18 | Q3 | AQUIA GROUP INC. | false | https://lda.gov/filings/public/filing/7c921e66-2c9a-4838-afc6-82fc4633c673/print/ |
| 119 | H.R. 8170 | 2cc797fa-e091-4272-96a3-bc0f11dc1c3e | 2026 Q3 | 2026-10-20 | Q3 | FIERCE GOVERNMENT RELATIONS | false | https://lda.gov/filings/public/filing/2cc797fa-e091-4272-96a3-bc0f11dc1c3e/print/ |
| 119 | H.R. 8170 | d0b9f104-2212-4fcc-8304-5c978c366768 | 2026 Q3 | 2026-10-20 | Q3 | ANTHROPIC | true | https://lda.gov/filings/public/filing/d0b9f104-2212-4fcc-8304-5c978c366768/print/ |
| 119 | S. 1705 | 812e5787-90df-48ef-a801-500468d63047 | 2026 Q2 | 2026-07-20 | Q2 | ANTHROPIC | true | https://lda.gov/filings/public/filing/812e5787-90df-48ef-a801-500468d63047/print/ |
| 119 | S. 1705 | 9389667a-a5ea-4572-bf77-a71207627990 | 2026 Q2 | 2026-07-20 | Q2 | FIERCE GOVERNMENT RELATIONS | false | https://lda.gov/filings/public/filing/9389667a-a5ea-4572-bf77-a71207627990/print/ |
| 119 | S. 1705 | 7c921e66-2c9a-4838-afc6-82fc4633c673 | 2026 Q3 | 2026-10-18 | Q3 | AQUIA GROUP INC. | false | https://lda.gov/filings/public/filing/7c921e66-2c9a-4838-afc6-82fc4633c673/print/ |
| 119 | S. 1705 | 2cc797fa-e091-4272-96a3-bc0f11dc1c3e | 2026 Q3 | 2026-10-20 | Q3 | FIERCE GOVERNMENT RELATIONS | false | https://lda.gov/filings/public/filing/2cc797fa-e091-4272-96a3-bc0f11dc1c3e/print/ |
| 119 | S. 1705 | d0b9f104-2212-4fcc-8304-5c978c366768 | 2026 Q3 | 2026-10-20 | Q3 | ANTHROPIC | true | https://lda.gov/filings/public/filing/d0b9f104-2212-4fcc-8304-5c978c366768/print/ |
| 119 | S. 3062 | 812e5787-90df-48ef-a801-500468d63047 | 2026 Q2 | 2026-07-20 | Q2 | ANTHROPIC | true | https://lda.gov/filings/public/filing/812e5787-90df-48ef-a801-500468d63047/print/ |
| 119 | S. 3062 | d0b9f104-2212-4fcc-8304-5c978c366768 | 2026 Q3 | 2026-10-20 | Q3 | ANTHROPIC | true | https://lda.gov/filings/public/filing/d0b9f104-2212-4fcc-8304-5c978c366768/print/ |
| 119 | S. 3108 | 812e5787-90df-48ef-a801-500468d63047 | 2026 Q2 | 2026-07-20 | Q2 | ANTHROPIC | true | https://lda.gov/filings/public/filing/812e5787-90df-48ef-a801-500468d63047/print/ |
| 119 | S. 4476 | 812e5787-90df-48ef-a801-500468d63047 | 2026 Q2 | 2026-07-20 | Q2 | ANTHROPIC | true | https://lda.gov/filings/public/filing/812e5787-90df-48ef-a801-500468d63047/print/ |
| 119 | S. 4615 | 812e5787-90df-48ef-a801-500468d63047 | 2026 Q2 | 2026-07-20 | Q2 | ANTHROPIC | true | https://lda.gov/filings/public/filing/812e5787-90df-48ef-a801-500468d63047/print/ |
| 119 | S. 4656 | 812e5787-90df-48ef-a801-500468d63047 | 2026 Q2 | 2026-07-20 | Q2 | ANTHROPIC | true | https://lda.gov/filings/public/filing/812e5787-90df-48ef-a801-500468d63047/print/ |
| 119 | S. 4707 | 812e5787-90df-48ef-a801-500468d63047 | 2026 Q2 | 2026-07-20 | Q2 | ANTHROPIC | true | https://lda.gov/filings/public/filing/812e5787-90df-48ef-a801-500468d63047/print/ |
| 119 | S. 4728 | 812e5787-90df-48ef-a801-500468d63047 | 2026 Q2 | 2026-07-20 | Q2 | ANTHROPIC | true | https://lda.gov/filings/public/filing/812e5787-90df-48ef-a801-500468d63047/print/ |
| 119 | H.R. 3447 | 9389667a-a5ea-4572-bf77-a71207627990 | 2026 Q2 | 2026-07-20 | Q2 | FIERCE GOVERNMENT RELATIONS | false | https://lda.gov/filings/public/filing/9389667a-a5ea-4572-bf77-a71207627990/print/ |
| 119 | H.R. 3447 | 7c921e66-2c9a-4838-afc6-82fc4633c673 | 2026 Q3 | 2026-10-18 | Q3 | AQUIA GROUP INC. | false | https://lda.gov/filings/public/filing/7c921e66-2c9a-4838-afc6-82fc4633c673/print/ |
| 119 | H.R. 3447 | 2cc797fa-e091-4272-96a3-bc0f11dc1c3e | 2026 Q3 | 2026-10-20 | Q3 | FIERCE GOVERNMENT RELATIONS | false | https://lda.gov/filings/public/filing/2cc797fa-e091-4272-96a3-bc0f11dc1c3e/print/ |
| 119 | S. 4281 | 9389667a-a5ea-4572-bf77-a71207627990 | 2026 Q2 | 2026-07-20 | Q2 | FIERCE GOVERNMENT RELATIONS | false | https://lda.gov/filings/public/filing/9389667a-a5ea-4572-bf77-a71207627990/print/ |
| 119 | S. 4281 | 7c921e66-2c9a-4838-afc6-82fc4633c673 | 2026 Q3 | 2026-10-18 | Q3 | AQUIA GROUP INC. | false | https://lda.gov/filings/public/filing/7c921e66-2c9a-4838-afc6-82fc4633c673/print/ |
| 119 | S. 4281 | 2cc797fa-e091-4272-96a3-bc0f11dc1c3e | 2026 Q3 | 2026-10-20 | Q3 | FIERCE GOVERNMENT RELATIONS | false | https://lda.gov/filings/public/filing/2cc797fa-e091-4272-96a3-bc0f11dc1c3e/print/ |
| 119 | S. 4281 | d0b9f104-2212-4fcc-8304-5c978c366768 | 2026 Q3 | 2026-10-20 | Q3 | ANTHROPIC | true | https://lda.gov/filings/public/filing/d0b9f104-2212-4fcc-8304-5c978c366768/print/ |
| 119 | S. 4456 | 9389667a-a5ea-4572-bf77-a71207627990 | 2026 Q2 | 2026-07-20 | Q2 | FIERCE GOVERNMENT RELATIONS | false | https://lda.gov/filings/public/filing/9389667a-a5ea-4572-bf77-a71207627990/print/ |
| 119 | S. 4456 | 2cc797fa-e091-4272-96a3-bc0f11dc1c3e | 2026 Q3 | 2026-10-20 | Q3 | FIERCE GOVERNMENT RELATIONS | false | https://lda.gov/filings/public/filing/2cc797fa-e091-4272-96a3-bc0f11dc1c3e/print/ |
| 119 | H.R. 8800 | 2cc797fa-e091-4272-96a3-bc0f11dc1c3e | 2026 Q3 | 2026-10-20 | Q3 | FIERCE GOVERNMENT RELATIONS | false | https://lda.gov/filings/public/filing/2cc797fa-e091-4272-96a3-bc0f11dc1c3e/print/ |
| 119 | H.R. 8800 | d0b9f104-2212-4fcc-8304-5c978c366768 | 2026 Q3 | 2026-10-20 | Q3 | ANTHROPIC | true | https://lda.gov/filings/public/filing/d0b9f104-2212-4fcc-8304-5c978c366768/print/ |
| 119 | H.R. 8800 | 7b077098-cf19-45e1-a46c-f609c31f41de | 2026 Q3 | 2026-10-21 | Q3 | NAVIGATORS GLOBAL LLC (FORMERLY DC NAVIGATORS, LLC) | false | https://lda.gov/filings/public/filing/7b077098-cf19-45e1-a46c-f609c31f41de/print/ |
| 119 | H.R. 5360 | d0b9f104-2212-4fcc-8304-5c978c366768 | 2026 Q3 | 2026-10-20 | Q3 | ANTHROPIC | true | https://lda.gov/filings/public/filing/d0b9f104-2212-4fcc-8304-5c978c366768/print/ |
| 119 | H.R. 7688 | d0b9f104-2212-4fcc-8304-5c978c366768 | 2026 Q3 | 2026-10-20 | Q3 | ANTHROPIC | true | https://lda.gov/filings/public/filing/d0b9f104-2212-4fcc-8304-5c978c366768/print/ |
| 119 | H.R. 9340 | d0b9f104-2212-4fcc-8304-5c978c366768 | 2026 Q3 | 2026-10-20 | Q3 | ANTHROPIC | true | https://lda.gov/filings/public/filing/d0b9f104-2212-4fcc-8304-5c978c366768/print/ |
| 119 | H.R. 9925 | d0b9f104-2212-4fcc-8304-5c978c366768 | 2026 Q3 | 2026-10-20 | Q3 | ANTHROPIC | true | https://lda.gov/filings/public/filing/d0b9f104-2212-4fcc-8304-5c978c366768/print/ |
| 119 | S. 1748 | d0b9f104-2212-4fcc-8304-5c978c366768 | 2026 Q3 | 2026-10-20 | Q3 | ANTHROPIC | true | https://lda.gov/filings/public/filing/d0b9f104-2212-4fcc-8304-5c978c366768/print/ |
| 119 | S. 3741 | d0b9f104-2212-4fcc-8304-5c978c366768 | 2026 Q3 | 2026-10-20 | Q3 | ANTHROPIC | true | https://lda.gov/filings/public/filing/d0b9f104-2212-4fcc-8304-5c978c366768/print/ |
| 119 | S. 4784 | d0b9f104-2212-4fcc-8304-5c978c366768 | 2026 Q3 | 2026-10-20 | Q3 | ANTHROPIC | true | https://lda.gov/filings/public/filing/d0b9f104-2212-4fcc-8304-5c978c366768/print/ |
| 119 | S. 4784 | 7b077098-cf19-45e1-a46c-f609c31f41de | 2026 Q3 | 2026-10-21 | Q3 | NAVIGATORS GLOBAL LLC (FORMERLY DC NAVIGATORS, LLC) | false | https://lda.gov/filings/public/filing/7b077098-cf19-45e1-a46c-f609c31f41de/print/ |
| 119 | S. 5028 | d0b9f104-2212-4fcc-8304-5c978c366768 | 2026 Q3 | 2026-10-20 | Q3 | ANTHROPIC | true | https://lda.gov/filings/public/filing/d0b9f104-2212-4fcc-8304-5c978c366768/print/ |
| 119 | S. 5051 | d0b9f104-2212-4fcc-8304-5c978c366768 | 2026 Q3 | 2026-10-20 | Q3 | ANTHROPIC | true | https://lda.gov/filings/public/filing/d0b9f104-2212-4fcc-8304-5c978c366768/print/ |
| 119 | S. 5061 | d0b9f104-2212-4fcc-8304-5c978c366768 | 2026 Q3 | 2026-10-20 | Q3 | ANTHROPIC | true | https://lda.gov/filings/public/filing/d0b9f104-2212-4fcc-8304-5c978c366768/print/ |
| 119 | S. 5105 | d0b9f104-2212-4fcc-8304-5c978c366768 | 2026 Q3 | 2026-10-20 | Q3 | ANTHROPIC | true | https://lda.gov/filings/public/filing/d0b9f104-2212-4fcc-8304-5c978c366768/print/ |
| 119 | S. 5252 | d0b9f104-2212-4fcc-8304-5c978c366768 | 2026 Q3 | 2026-10-20 | Q3 | ANTHROPIC | true | https://lda.gov/filings/public/filing/d0b9f104-2212-4fcc-8304-5c978c366768/print/ |
