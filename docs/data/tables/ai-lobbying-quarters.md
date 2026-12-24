# AI company lobbying by quarter

Table `ai-lobbying-quarters` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One company and quarter, with its own expenses and its outside firms’ income in separate columns.

Note: Never add own_amount_usd, firms_amount_usd, units_own_amount_usd and subcontract_amount_usd. A company’s own report already includes what it pays firms. Reports of less than $5,000 carry no amount and are counted in their own column.

- Rows: 690
- CSV: [ai-lobbying-quarters.csv](ai-lobbying-quarters.csv)
- Key: `company_quarter`
- Shown on the site at: `#/analysis/ai-lobbying-growth`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| company | ai-lobbying-growth | company | 690 | 0 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| company_quarter | id | Company and quarter. |
| company | string | Company or advocacy body the row is counted for, under the stated map of names and units. |
| company_kind | string | Kind of organization: lab, big technology, chips and computing, enterprise software, defense and space, investor or advocacy body. This site’s grouping. |
| year | year | Year of the quarter. |
| quarter | string | Quarter, such as 2025 Q1. |
| own_amount_usd | usd | Expenses on the company’s own report in force. Includes what it paid outside firms. |
| own_method | string | Reporting method of that report: A, B or C. |
| own_state | string | amount, less than $5,000, no activity, no own report, or no filing found for the whole period. |
| own_printed_usd | usd | Amount printed on an own report that is also marked no activity. It enters no sum. |
| firms_amount_usd | usd | Income the outside firms reported for the company. Never add to own_amount_usd. |
| firms_reports | integer | Reports by outside firms. |
| firms_reports_under_5000 | integer | Firm reports that say less than $5,000. They carry no amount. |
| firms_reports_no_activity | integer | Firm reports marked no activity. |
| units_own_amount_usd | usd | Expenses on own reports of the company’s units, such as LinkedIn or Waymo. Whether the parent’s figure includes them is not stated. |
| units_own_reports | integer | Own reports of units. |
| subcontract_amount_usd | usd | Income of firms working for the company under another firm. The same money can also be in that firm’s report. |
| subcontract_reports | integer | Reports of such subcontractors. |
| filings | integer | All reports in force for the company in the quarter. |
| own_lines | integer | Issue lines on the company’s own report. |
| own_lines_naming_ai | integer | Those lines that name AI under the word rule. |
| own_filing_url | url | Address of the own report. |
| search_url | url | Address of the register search for the client name. |

## Rows

First 20 of 690 rows. The whole table is the CSV.

| company_quarter | company | company_kind | year | quarter | own_amount_usd | own_method | own_state | own_printed_usd | firms_amount_usd | firms_reports | firms_reports_under_5000 | firms_reports_no_activity | units_own_amount_usd | units_own_reports | subcontract_amount_usd | subcontract_reports | filings | own_lines | own_lines_naming_ai | own_filing_url | search_url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Anthropic 2021 Q1 | Anthropic | lab | 2021 | 2021 Q1 |  |  | no own report |  |  | 0 | 0 | 0 |  | 0 |  | 0 | 0 | 0 | 0 |  | https://lda.gov/api/v1/filings/?client_name=anthropic |
| Anthropic 2021 Q2 | Anthropic | lab | 2021 | 2021 Q2 |  |  | no own report |  |  | 0 | 0 | 0 |  | 0 |  | 0 | 0 | 0 | 0 |  | https://lda.gov/api/v1/filings/?client_name=anthropic |
| Anthropic 2021 Q3 | Anthropic | lab | 2021 | 2021 Q3 |  |  | no own report |  |  | 0 | 0 | 0 |  | 0 |  | 0 | 0 | 0 | 0 |  | https://lda.gov/api/v1/filings/?client_name=anthropic |
| Anthropic 2021 Q4 | Anthropic | lab | 2021 | 2021 Q4 |  |  | no own report |  |  | 0 | 0 | 0 |  | 0 |  | 0 | 0 | 0 | 0 |  | https://lda.gov/api/v1/filings/?client_name=anthropic |
| Anthropic 2022 Q1 | Anthropic | lab | 2022 | 2022 Q1 |  |  | no own report |  |  | 0 | 0 | 0 |  | 0 |  | 0 | 0 | 0 | 0 |  | https://lda.gov/api/v1/filings/?client_name=anthropic |
| Anthropic 2022 Q2 | Anthropic | lab | 2022 | 2022 Q2 |  |  | no own report |  |  | 0 | 0 | 0 |  | 0 |  | 0 | 0 | 0 | 0 |  | https://lda.gov/api/v1/filings/?client_name=anthropic |
| Anthropic 2022 Q3 | Anthropic | lab | 2022 | 2022 Q3 |  |  | no own report |  |  | 0 | 0 | 0 |  | 0 |  | 0 | 0 | 0 | 0 |  | https://lda.gov/api/v1/filings/?client_name=anthropic |
| Anthropic 2022 Q4 | Anthropic | lab | 2022 | 2022 Q4 |  |  | no own report |  |  | 0 | 0 | 0 |  | 0 |  | 0 | 0 | 0 | 0 |  | https://lda.gov/api/v1/filings/?client_name=anthropic |
| Anthropic 2023 Q1 | Anthropic | lab | 2023 | 2023 Q1 |  |  | no own report |  | 50000 | 1 | 0 | 0 |  | 0 | 20000 | 1 | 2 | 0 | 0 |  | https://lda.gov/api/v1/filings/?client_name=anthropic |
| Anthropic 2023 Q2 | Anthropic | lab | 2023 | 2023 Q2 |  |  | no own report |  | 50000 | 1 | 0 | 0 |  | 0 | 20000 | 1 | 2 | 0 | 0 |  | https://lda.gov/api/v1/filings/?client_name=anthropic |
| Anthropic 2023 Q3 | Anthropic | lab | 2023 | 2023 Q3 |  |  | no own report |  | 50000 | 1 | 0 | 0 |  | 0 | 20000 | 1 | 2 | 0 | 0 |  | https://lda.gov/api/v1/filings/?client_name=anthropic |
| Anthropic 2023 Q4 | Anthropic | lab | 2023 | 2023 Q4 |  |  | no own report |  | 50000 | 1 | 0 | 0 |  | 0 | 20000 | 1 | 2 | 0 | 0 |  | https://lda.gov/api/v1/filings/?client_name=anthropic |
| Anthropic 2024 Q1 | Anthropic | lab | 2024 | 2024 Q1 | 100000 | A | amount |  | 60000 | 1 | 0 | 0 |  | 0 | 20000 | 1 | 3 | 2 | 2 | https://lda.gov/filings/public/filing/79e6b861-17cd-48ab-9df8-f7bc4d45589f/print/ | https://lda.gov/api/v1/filings/?client_name=anthropic |
| Anthropic 2024 Q2 | Anthropic | lab | 2024 | 2024 Q2 | 150000 | A | amount |  | 60000 | 1 | 0 | 0 |  | 0 | 20000 | 1 | 3 | 2 | 2 | https://lda.gov/filings/public/filing/7f6e8694-cfc1-4ea2-b798-e54b7575afdb/print/ | https://lda.gov/api/v1/filings/?client_name=anthropic |
| Anthropic 2024 Q3 | Anthropic | lab | 2024 | 2024 Q3 | 220000 | A | amount |  | 60000 | 1 | 0 | 0 |  | 0 | 20000 | 1 | 3 | 2 | 2 | https://lda.gov/filings/public/filing/7faf57ef-0e44-46c9-811e-072803e04924/print/ | https://lda.gov/api/v1/filings/?client_name=anthropic |
| Anthropic 2024 Q4 | Anthropic | lab | 2024 | 2024 Q4 | 250000 | A | amount |  | 60000 | 1 | 0 | 0 |  | 0 | 20000 | 1 | 3 | 2 | 2 | https://lda.gov/filings/public/filing/1c17fdd1-10f1-465f-8368-06fa84557e1d/print/ | https://lda.gov/api/v1/filings/?client_name=anthropic |
| Anthropic 2025 Q1 | Anthropic | lab | 2025 | 2025 Q1 | 360000 | A | amount |  | 60000 | 1 | 0 | 0 |  | 0 | 20000 | 1 | 3 | 2 | 2 | https://lda.gov/filings/public/filing/1fc93141-c0f8-4174-98dd-850afbed1b12/print/ | https://lda.gov/api/v1/filings/?client_name=anthropic |
| Anthropic 2025 Q2 | Anthropic | lab | 2025 | 2025 Q2 | 920000 | A | amount |  | 150000 | 2 | 0 | 0 |  | 0 | 20000 | 1 | 4 | 3 | 2 | https://lda.gov/filings/public/filing/df03939f-9d1d-4d6f-8798-54d9204993d7/print/ | https://lda.gov/api/v1/filings/?client_name=anthropic |
| Anthropic 2025 Q3 | Anthropic | lab | 2025 | 2025 Q3 | 1010000 | A | amount |  | 150000 | 2 | 0 | 0 |  | 0 | 20000 | 1 | 4 | 7 | 7 | https://lda.gov/filings/public/filing/ba2fc44f-6b7a-42c0-abc8-a833ef824d69/print/ | https://lda.gov/api/v1/filings/?client_name=anthropic |
| Anthropic 2025 Q4 | Anthropic | lab | 2025 | 2025 Q4 | 840000 | A | amount |  | 240000 | 5 | 0 | 0 |  | 0 | 20000 | 1 | 7 | 2 | 2 | https://lda.gov/filings/public/filing/f1f12efe-e53f-4396-886b-2fb674e4e22e/print/ | https://lda.gov/api/v1/filings/?client_name=anthropic |
