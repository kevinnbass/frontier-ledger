# What the lobbying reports name

Table `ai-lobbying-issues` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One issue line of one report, as filed, with the AI words, bill numbers and offices in it.

Note: A line names a subject or a bill. It gives no position. Bill numbers are read by script. They take the Congress of the report’s year unless the text prints another, the name beside the number fits only another Congress’s bill, or the line is copied from an older report.

- Rows: 13812
- CSV: [ai-lobbying-issues.csv](ai-lobbying-issues.csv)
- Key: `line_key`
- Shown on the site at: `#/analysis/ai-lobbying-bills`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| filing_uuid | ai-lobbying-filings | filing_uuid | 13812 | 0 |
| filing_url | lobbying-reports | report | 112 | 13700 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| line_key | id | Report identifier and line number. |
| company | string | Company or advocacy body the row is counted for, under the stated map of names and units. |
| filer | string | Who filed: company, unit of the company, outside firm or subcontractor. |
| registrant | string | Company or firm that filed, by its name in the register today. |
| year | year | Year the report covers. |
| quarter | string | Quarter the report covers. |
| issue_code | id | Three-letter issue code as filed. |
| issue | string | Name of the issue code in the register. |
| text_as_filed | string | Specific lobbying issues as filed, with line breaks closed up. |
| names_ai | string | yes when the text holds one of the AI words, otherwise no. |
| ai_words | list | AI words found, separated by semicolons. |
| bills | list | Bill numbers found, each with its Congress, separated by semicolons. |
| offices | list | Offices contacted as filed, separated by semicolons. |
| filing_uuid | id | Report identifier in the register. |
| line | integer | Place of the line on the report. |
| filing_url | url | Address of the printed report. |

## Rows

First 20 of 13812 rows. The whole table is the CSV.

| line_key | company | filer | registrant | year | quarter | issue_code | issue | text_as_filed | names_ai | ai_words | bills | offices | filing_uuid | line | filing_url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| d336367a-b4c0-4ef7-98a4-71f4cd844d76-1 | Anthropic | outside firm | AQUIA GROUP, LLC | 2023 | 2023 Q1 | DEF | Defense | Issues related to Artificial Intelligence in the FY24 National Defense Authorization Act. | yes | artificial intelligence |  |  | d336367a-b4c0-4ef7-98a4-71f4cd844d76 | 1 | https://lda.gov/filings/public/filing/d336367a-b4c0-4ef7-98a4-71f4cd844d76/print/ |
| d336367a-b4c0-4ef7-98a4-71f4cd844d76-2 | Anthropic | outside firm | AQUIA GROUP, LLC | 2023 | 2023 Q1 | SCI | Science/Technology | Issues related to Artificial Intelligence and increased funding for NIST in the FY24 Commerce, Justice, State Appropriations Bill. | yes | artificial intelligence |  |  | d336367a-b4c0-4ef7-98a4-71f4cd844d76 | 2 | https://lda.gov/filings/public/filing/d336367a-b4c0-4ef7-98a4-71f4cd844d76/print/ |
| 5db34ca2-7ffb-415d-8052-f58363d4dc50-1 | Anthropic | subcontractor | TOWER 19 | 2023 | 2023 Q1 | SCI | Science/Technology | Issues related to Artificial Intelligence, generally; increased funding for NIST in the FY24 Commerce, Justice, State Appropriations Bill. | yes | artificial intelligence |  | HOUSE OF REPRESENTATIVES; SENATE | 5db34ca2-7ffb-415d-8052-f58363d4dc50 | 1 | https://lda.gov/filings/public/filing/5db34ca2-7ffb-415d-8052-f58363d4dc50/print/ |
| fb186278-c30e-468f-ab11-d6a8b4d03323-1 | Anthropic | outside firm | AQUIA GROUP, LLC | 2023 | 2023 Q2 | SCI | Science/Technology | Issues related to Artificial Intelligence and increased funding for NIST in the FY24 Commerce, Justice, State Appropriations Bill (S. 2321) | yes | artificial intelligence | 118 S. 2321 |  | fb186278-c30e-468f-ab11-d6a8b4d03323 | 1 | https://lda.gov/filings/public/filing/fb186278-c30e-468f-ab11-d6a8b4d03323/print/ |
| fb186278-c30e-468f-ab11-d6a8b4d03323-2 | Anthropic | outside firm | AQUIA GROUP, LLC | 2023 | 2023 Q2 | DEF | Defense | Issues related to Artificial Intelligence in the FY24 National Defense Authorization Act (H.R 2670 & S. 2226) | yes | artificial intelligence | 118 H.R. 2670; 118 S. 2226 |  | fb186278-c30e-468f-ab11-d6a8b4d03323 | 2 | https://lda.gov/filings/public/filing/fb186278-c30e-468f-ab11-d6a8b4d03323/print/ |
| b660ab90-acc4-43df-8c79-b37f1906a92a-1 | Anthropic | subcontractor | TOWER 19 | 2023 | 2023 Q2 | SCI | Science/Technology | Issues related to Artificial Intelligence, generally; increased funding for NIST in the FY24 Commerce, Justice, State Appropriations Bill. | yes | artificial intelligence |  | HOUSE OF REPRESENTATIVES; SENATE | b660ab90-acc4-43df-8c79-b37f1906a92a | 1 | https://lda.gov/filings/public/filing/b660ab90-acc4-43df-8c79-b37f1906a92a/print/ |
| 0698f7f0-5485-46a6-893f-83e1004e1249-1 | Anthropic | outside firm | AQUIA GROUP, LLC | 2023 | 2023 Q3 | SCI | Science/Technology | Issues related to Artificial Intelligence and increased funding for NIST in the FY24 Commerce, Justice, State Appropriations Bill (S. 2321) S. 2714/H.R. 5077 - Creating Resources for Every American To Experiment with Artificial Intelligence Act of 2023 (CREATE AI ACT) | yes | artificial intelligence; AI | 118 S. 2321; 118 S. 2714; 118 H.R. 5077 |  | 0698f7f0-5485-46a6-893f-83e1004e1249 | 1 | https://lda.gov/filings/public/filing/0698f7f0-5485-46a6-893f-83e1004e1249/print/ |
| 0698f7f0-5485-46a6-893f-83e1004e1249-2 | Anthropic | outside firm | AQUIA GROUP, LLC | 2023 | 2023 Q3 | DEF | Defense | Issues related to Artificial Intelligence in the FY24 National Defense Authorization Act (H.R 2670 & S. 2226) | yes | artificial intelligence | 118 H.R. 2670; 118 S. 2226 |  | 0698f7f0-5485-46a6-893f-83e1004e1249 | 2 | https://lda.gov/filings/public/filing/0698f7f0-5485-46a6-893f-83e1004e1249/print/ |
| 005a6c86-a73c-4b92-9b5a-1d4591ea4960-1 | Anthropic | subcontractor | TOWER 19 | 2023 | 2023 Q3 | SCI | Science/Technology | Issues related to Artificial Intelligence, generally; increased funding for NIST in the FY24 Commerce, Justice, State Appropriations Bill. | yes | artificial intelligence |  | HOUSE OF REPRESENTATIVES; SENATE | 005a6c86-a73c-4b92-9b5a-1d4591ea4960 | 1 | https://lda.gov/filings/public/filing/005a6c86-a73c-4b92-9b5a-1d4591ea4960/print/ |
| f1b3cf6b-21d4-4f8b-a0e1-675ecb15ca9c-1 | Anthropic | outside firm | AQUIA GROUP, LLC | 2023 | 2023 Q4 | SCI | Science/Technology | Issues related to Artificial Intelligence and increased funding for NIST in the FY24 Commerce, Justice, State Appropriations Bill (S. 2321) S. 2714/H.R. 5077 - Creating Resources for Every American To Experiment with Artificial Intelligence Act of 2023 (CREATE AI ACT) | yes | artificial intelligence; AI | 118 S. 2321; 118 S. 2714; 118 H.R. 5077 |  | f1b3cf6b-21d4-4f8b-a0e1-675ecb15ca9c | 1 | https://lda.gov/filings/public/filing/f1b3cf6b-21d4-4f8b-a0e1-675ecb15ca9c/print/ |
| f1b3cf6b-21d4-4f8b-a0e1-675ecb15ca9c-2 | Anthropic | outside firm | AQUIA GROUP, LLC | 2023 | 2023 Q4 | DEF | Defense | Issues related to Artificial Intelligence in the FY24 National Defense Authorization Act (H.R 2670 & S. 2226) | yes | artificial intelligence | 118 H.R. 2670; 118 S. 2226 |  | f1b3cf6b-21d4-4f8b-a0e1-675ecb15ca9c | 2 | https://lda.gov/filings/public/filing/f1b3cf6b-21d4-4f8b-a0e1-675ecb15ca9c/print/ |
| c397a154-4413-4d66-bb8d-0ba5ef49e59a-1 | Anthropic | subcontractor | TOWER 19 | 2023 | 2023 Q4 | SCI | Science/Technology | Issues related to Artificial Intelligence, generally; increased funding for NIST in the FY24 Commerce, Justice, State Appropriations Bill. | yes | artificial intelligence |  | HOUSE OF REPRESENTATIVES; SENATE | c397a154-4413-4d66-bb8d-0ba5ef49e59a | 1 | https://lda.gov/filings/public/filing/c397a154-4413-4d66-bb8d-0ba5ef49e59a/print/ |
| 79e6b861-17cd-48ab-9df8-f7bc4d45589f-1 | Anthropic | company | ANTHROPIC | 2024 | 2024 Q1 | CPI | Computer Industry | Issues relating to: the National Institute of Standards and Technology, the National Artificial Intelligence Research Resource, Artificial Intelligence Safety and Governance, and Artificial Intelligence Infrastructure and Resources | yes | artificial intelligence |  | HOUSE OF REPRESENTATIVES; SENATE | 79e6b861-17cd-48ab-9df8-f7bc4d45589f | 1 | https://lda.gov/filings/public/filing/79e6b861-17cd-48ab-9df8-f7bc4d45589f/print/ |
| 79e6b861-17cd-48ab-9df8-f7bc4d45589f-2 | Anthropic | company | ANTHROPIC | 2024 | 2024 Q1 | SCI | Science/Technology | Commerce Justice and Science Appropriations; Issues relating to: the National Institute of Standards and Technology, the National Artificial Intelligence Research Resource, Artificial Intelligence Safety and Governance, and Artificial Intelligence Infrastructure and Resources | yes | artificial intelligence |  | HOUSE OF REPRESENTATIVES; SENATE | 79e6b861-17cd-48ab-9df8-f7bc4d45589f | 2 | https://lda.gov/filings/public/filing/79e6b861-17cd-48ab-9df8-f7bc4d45589f/print/ |
| 0f064ecf-ce2e-47be-b7ab-fc5a8f7cc217-1 | Anthropic | outside firm | AQUIA GROUP, LLC | 2024 | 2024 Q1 | SCI | Science/Technology | Issues related to Artificial Intelligence Creating Resource for Every American To Experiment with Artificial Intelligence Act of 2023 (CREATE AI ACT) | yes | artificial intelligence; AI |  |  | 0f064ecf-ce2e-47be-b7ab-fc5a8f7cc217 | 1 | https://lda.gov/filings/public/filing/0f064ecf-ce2e-47be-b7ab-fc5a8f7cc217/print/ |
| 24706f2c-6477-4c12-b61c-344abc140c4f-1 | Anthropic | subcontractor | TOWER 19 | 2024 | 2024 Q1 | SCI | Science/Technology | Issues related to Artificial Intelligence, generally; Creating Resource for Every American To Experiment with Artificial Intelligence Act of 2023 (CREATE AI ACT) | yes | artificial intelligence; AI |  | HOUSE OF REPRESENTATIVES; SENATE | 24706f2c-6477-4c12-b61c-344abc140c4f | 1 | https://lda.gov/filings/public/filing/24706f2c-6477-4c12-b61c-344abc140c4f/print/ |
| 7f6e8694-cfc1-4ea2-b798-e54b7575afdb-1 | Anthropic | company | ANTHROPIC | 2024 | 2024 Q2 | CPI | Computer Industry | Issues relating to: the National Institute of Standards and Technology, the National Artificial Intelligence Research Resource, Artificial Intelligence Safety and Governance, and Artificial Intelligence Infrastructure and Resources | yes | artificial intelligence |  | HOUSE OF REPRESENTATIVES; SENATE | 7f6e8694-cfc1-4ea2-b798-e54b7575afdb | 1 | https://lda.gov/filings/public/filing/7f6e8694-cfc1-4ea2-b798-e54b7575afdb/print/ |
| 7f6e8694-cfc1-4ea2-b798-e54b7575afdb-2 | Anthropic | company | ANTHROPIC | 2024 | 2024 Q2 | SCI | Science/Technology | Commerce Justice and Science Appropriations; Issues relating to: the National Institute of Standards and Technology, the National Artificial Intelligence Research Resource, Artificial Intelligence Safety and Governance, and Artificial Intelligence Infrastructure and Resources | yes | artificial intelligence |  | HOUSE OF REPRESENTATIVES; SENATE | 7f6e8694-cfc1-4ea2-b798-e54b7575afdb | 2 | https://lda.gov/filings/public/filing/7f6e8694-cfc1-4ea2-b798-e54b7575afdb/print/ |
| 8261f60c-7ed9-4e84-8d7c-30d8628a0874-1 | Anthropic | outside firm | AQUIA GROUP, LLC | 2024 | 2024 Q2 | SCI | Science/Technology | Issues related to Artificial Intelligence Creating Resource for Every American To Experiment with Artificial Intelligence Act of 2023 (CREATE AI ACT) | yes | artificial intelligence; AI |  |  | 8261f60c-7ed9-4e84-8d7c-30d8628a0874 | 1 | https://lda.gov/filings/public/filing/8261f60c-7ed9-4e84-8d7c-30d8628a0874/print/ |
| 1729d5ce-e176-4e23-a7e9-22c497278342-1 | Anthropic | subcontractor | TOWER 19 | 2024 | 2024 Q2 | SCI | Science/Technology | Issues related to Artificial Intelligence, generally; | yes | artificial intelligence |  | HOUSE OF REPRESENTATIVES; SENATE | 1729d5ce-e176-4e23-a7e9-22c497278342 | 1 | https://lda.gov/filings/public/filing/1729d5ce-e176-4e23-a7e9-22c497278342/print/ |
