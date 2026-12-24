# AI company lobbying reports

Table `ai-lobbying-filings` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One federal lobbying report in force, for an AI company, a large technology company or an advocacy body.

Note: Amounts must not be added across the values of filer. A company’s own report already includes what it pays outside firms. The latest amendment replaces the first report of a quarter.

- Rows: 4916
- CSV: [ai-lobbying-filings.csv](ai-lobbying-filings.csv)
- Key: `filing_uuid`
- Shown on the site at: `#/analysis/ai-lobbying-growth`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| company | ai-lobbying-growth | company | 4916 | 0 |
| filing_url | lobbying-reports | report | 68 | 4848 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| company | string | Company or advocacy body the row is counted for, under the stated map of names and units. |
| company_kind | string | Kind of organization: lab, big technology, chips and computing, enterprise software, defense and space, investor or advocacy body. This site’s grouping. |
| unit | string | Name in the map that the client matched, such as Google or Waymo. |
| filer | string | Who filed: company (its own report), unit of the company, outside firm, or subcontractor of an outside firm. |
| registrant | string | Company or firm that filed, by its name in the register today. An older form can print a former name, such as Facebook, Inc. for Meta Platforms. |
| registrant_id | id | Registrant number in the lobbying register. |
| client_as_filed | string | Client by its name in the register today. An older form can print a former name. |
| year | year | Year the report covers. |
| quarter | string | Quarter the report covers, such as 2025 Q1. |
| amount_usd | usd | Amount on the report. Blank when the report says less than $5,000 or no activity. |
| amount_state | string | amount, less than $5,000, or no activity. |
| printed_amount_usd | usd | Amount printed on a report that is also marked no activity. It enters no sum. |
| amount_kind | string | expenses for a company’s own report; income for a firm’s report. |
| method | string | Reporting method of an own report: A for the lobbying act’s definitions, B or C for the tax code’s. |
| report_type | string | Quarterly, amended or termination report, in words. |
| posted | date | Date the report was posted. |
| filing_uuid | id | Report identifier in the register. |
| filing_url | url | Address of the printed report. |
| replaced | integer | Number of earlier versions this report replaced. |
| replaced_uuids | list | Identifiers of the replaced versions, separated by a semicolon with spaces. |
| first_amount_usd | usd | Amount on the first version, where one was replaced. |

## Rows

First 20 of 4916 rows. The whole table is the CSV.

| company | company_kind | unit | filer | registrant | registrant_id | client_as_filed | year | quarter | amount_usd | amount_state | printed_amount_usd | amount_kind | method | report_type | posted | filing_uuid | filing_url | replaced | replaced_uuids | first_amount_usd |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Anthropic | lab | Anthropic | outside firm | AQUIA GROUP, LLC | 401104982 | ANTHROPIC, PBC | 2023 | 2023 Q1 | 50000 | amount |  | income |  | quarterly report | 2023-04-20 | d336367a-b4c0-4ef7-98a4-71f4cd844d76 | https://lda.gov/filings/public/filing/d336367a-b4c0-4ef7-98a4-71f4cd844d76/print/ | 0 |  |  |
| Anthropic | lab | Anthropic | subcontractor | TOWER 19 | 401105158 | AQUIA GROUP ON BEHALF OF ANTHROPIC, PBC | 2023 | 2023 Q1 | 20000 | amount |  | income |  | quarterly report | 2023-04-21 | 5db34ca2-7ffb-415d-8052-f58363d4dc50 | https://lda.gov/filings/public/filing/5db34ca2-7ffb-415d-8052-f58363d4dc50/print/ | 0 |  |  |
| Anthropic | lab | Anthropic | outside firm | AQUIA GROUP, LLC | 401104982 | ANTHROPIC, PBC | 2023 | 2023 Q2 | 50000 | amount |  | income |  | quarterly report | 2023-07-20 | fb186278-c30e-468f-ab11-d6a8b4d03323 | https://lda.gov/filings/public/filing/fb186278-c30e-468f-ab11-d6a8b4d03323/print/ | 0 |  |  |
| Anthropic | lab | Anthropic | subcontractor | TOWER 19 | 401105158 | AQUIA GROUP ON BEHALF OF ANTHROPIC, PBC | 2023 | 2023 Q2 | 20000 | amount |  | income |  | quarterly report | 2023-07-20 | b660ab90-acc4-43df-8c79-b37f1906a92a | https://lda.gov/filings/public/filing/b660ab90-acc4-43df-8c79-b37f1906a92a/print/ | 0 |  |  |
| Anthropic | lab | Anthropic | outside firm | AQUIA GROUP, LLC | 401104982 | ANTHROPIC, PBC | 2023 | 2023 Q3 | 50000 | amount |  | income |  | quarterly report | 2023-10-20 | 0698f7f0-5485-46a6-893f-83e1004e1249 | https://lda.gov/filings/public/filing/0698f7f0-5485-46a6-893f-83e1004e1249/print/ | 0 |  |  |
| Anthropic | lab | Anthropic | subcontractor | TOWER 19 | 401105158 | AQUIA GROUP ON BEHALF OF ANTHROPIC, PBC | 2023 | 2023 Q3 | 20000 | amount |  | income |  | quarterly report | 2023-10-23 | 005a6c86-a73c-4b92-9b5a-1d4591ea4960 | https://lda.gov/filings/public/filing/005a6c86-a73c-4b92-9b5a-1d4591ea4960/print/ | 0 |  |  |
| Anthropic | lab | Anthropic | outside firm | AQUIA GROUP, LLC | 401104982 | ANTHROPIC, PBC | 2023 | 2023 Q4 | 50000 | amount |  | income |  | quarterly report | 2024-01-22 | f1b3cf6b-21d4-4f8b-a0e1-675ecb15ca9c | https://lda.gov/filings/public/filing/f1b3cf6b-21d4-4f8b-a0e1-675ecb15ca9c/print/ | 0 |  |  |
| Anthropic | lab | Anthropic | subcontractor | TOWER 19 | 401105158 | AQUIA GROUP ON BEHALF OF ANTHROPIC, PBC | 2023 | 2023 Q4 | 20000 | amount |  | income |  | quarterly report | 2024-01-22 | c397a154-4413-4d66-bb8d-0ba5ef49e59a | https://lda.gov/filings/public/filing/c397a154-4413-4d66-bb8d-0ba5ef49e59a/print/ | 0 |  |  |
| Anthropic | lab | Anthropic | company | ANTHROPIC | 401108320 | ANTHROPIC | 2024 | 2024 Q1 | 100000 | amount |  | expenses | A | quarterly report | 2024-04-22 | 79e6b861-17cd-48ab-9df8-f7bc4d45589f | https://lda.gov/filings/public/filing/79e6b861-17cd-48ab-9df8-f7bc4d45589f/print/ | 0 |  |  |
| Anthropic | lab | Anthropic | outside firm | AQUIA GROUP, LLC | 401104982 | ANTHROPIC, PBC | 2024 | 2024 Q1 | 60000 | amount |  | income |  | quarterly report | 2024-04-22 | 0f064ecf-ce2e-47be-b7ab-fc5a8f7cc217 | https://lda.gov/filings/public/filing/0f064ecf-ce2e-47be-b7ab-fc5a8f7cc217/print/ | 0 |  |  |
| Anthropic | lab | Anthropic | subcontractor | TOWER 19 | 401105158 | AQUIA GROUP ON BEHALF OF ANTHROPIC, PBC | 2024 | 2024 Q1 | 20000 | amount |  | income |  | quarterly report | 2024-04-22 | 24706f2c-6477-4c12-b61c-344abc140c4f | https://lda.gov/filings/public/filing/24706f2c-6477-4c12-b61c-344abc140c4f/print/ | 0 |  |  |
| Anthropic | lab | Anthropic | company | ANTHROPIC | 401108320 | ANTHROPIC | 2024 | 2024 Q2 | 150000 | amount |  | expenses | A | quarterly report | 2024-07-22 | 7f6e8694-cfc1-4ea2-b798-e54b7575afdb | https://lda.gov/filings/public/filing/7f6e8694-cfc1-4ea2-b798-e54b7575afdb/print/ | 0 |  |  |
| Anthropic | lab | Anthropic | outside firm | AQUIA GROUP, LLC | 401104982 | ANTHROPIC, PBC | 2024 | 2024 Q2 | 60000 | amount |  | income |  | quarterly report | 2024-07-20 | 8261f60c-7ed9-4e84-8d7c-30d8628a0874 | https://lda.gov/filings/public/filing/8261f60c-7ed9-4e84-8d7c-30d8628a0874/print/ | 0 |  |  |
| Anthropic | lab | Anthropic | subcontractor | TOWER 19 | 401105158 | AQUIA GROUP ON BEHALF OF ANTHROPIC, PBC | 2024 | 2024 Q2 | 20000 | amount |  | income |  | quarterly report | 2024-07-19 | 1729d5ce-e176-4e23-a7e9-22c497278342 | https://lda.gov/filings/public/filing/1729d5ce-e176-4e23-a7e9-22c497278342/print/ | 0 |  |  |
| Anthropic | lab | Anthropic | company | ANTHROPIC | 401108320 | ANTHROPIC | 2024 | 2024 Q3 | 220000 | amount |  | expenses | A | quarterly report | 2024-10-18 | 7faf57ef-0e44-46c9-811e-072803e04924 | https://lda.gov/filings/public/filing/7faf57ef-0e44-46c9-811e-072803e04924/print/ | 0 |  |  |
| Anthropic | lab | Anthropic | outside firm | AQUIA GROUP, LLC | 401104982 | ANTHROPIC, PBC | 2024 | 2024 Q3 | 60000 | amount |  | income |  | quarterly report | 2024-10-21 | b2c9b667-ca08-41e4-a098-a435a8407c32 | https://lda.gov/filings/public/filing/b2c9b667-ca08-41e4-a098-a435a8407c32/print/ | 0 |  |  |
| Anthropic | lab | Anthropic | subcontractor | TOWER 19 | 401105158 | AQUIA GROUP ON BEHALF OF ANTHROPIC, PBC | 2024 | 2024 Q3 | 20000 | amount |  | income |  | quarterly report | 2024-10-17 | 35798b6e-a853-45e4-8c5e-e344c91e45ca | https://lda.gov/filings/public/filing/35798b6e-a853-45e4-8c5e-e344c91e45ca/print/ | 0 |  |  |
| Anthropic | lab | Anthropic | company | ANTHROPIC | 401108320 | ANTHROPIC | 2024 | 2024 Q4 | 250000 | amount |  | expenses | A | quarterly report | 2025-01-21 | 1c17fdd1-10f1-465f-8368-06fa84557e1d | https://lda.gov/filings/public/filing/1c17fdd1-10f1-465f-8368-06fa84557e1d/print/ | 0 |  |  |
| Anthropic | lab | Anthropic | outside firm | AQUIA GROUP, LLC | 401104982 | ANTHROPIC, PBC | 2024 | 2024 Q4 | 60000 | amount |  | income |  | quarterly report | 2025-01-21 | e6eb1ed6-321e-4b77-ae7b-0426a7da2113 | https://lda.gov/filings/public/filing/e6eb1ed6-321e-4b77-ae7b-0426a7da2113/print/ | 0 |  |  |
| Anthropic | lab | Anthropic | subcontractor | TOWER 19 | 401105158 | AQUIA GROUP ON BEHALF OF ANTHROPIC, PBC | 2024 | 2024 Q4 | 20000 | amount |  | income |  | quarterly report | 2025-01-21 | f1ed972c-83de-47aa-b1d1-a72f9dfae7c0 | https://lda.gov/filings/public/filing/f1ed972c-83de-47aa-b1d1-a72f9dfae7c0/print/ | 0 |  |  |
