# Bills in the lobbying reports

Table `ai-lobbying-bills` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One bill named by number in these reports, with how many companies’ reports name it.

Note: Only bills named by number count. A bill named by title alone is missed. A report names a bill, not a position on it.

- Rows: 1042
- CSV: [ai-lobbying-bills.csv](ai-lobbying-bills.csv)
- Key: `bill_key`
- Shown on the site at: `#/analysis/ai-lobbying-bills`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| congress,bill | ai-bills | congress,bill | 155 | 887 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| bill_key | id | Congress and bill number. |
| congress | integer | Congress of the bill. |
| bill | string | Bill number as Congress prints it, such as S. 1705. |
| title | string | Title in the government’s bill status data. |
| name | string | Name used on this site. For a few bills it is the name the reports print, otherwise the title. A bill is shown under its last name, also where a report used an earlier one. |
| names_ai_or_chips | string | yes when the title names AI, chips or semiconductors. |
| introduced | date | Date introduced. |
| companies | integer | Companies and bodies with a report naming the bill, by any filer. |
| companies_in_own_reports | integer | Companies and bodies whose own reports name it. |
| reports | integer | Reports naming it. |
| lines | integer | Issue lines naming it. |
| first_quarter | string | First quarter named. A number that first carried a bill on another subject counts from the quarter in which it carried this one. |
| last_quarter | string | Last quarter named. |
| company_names | list | Those companies and bodies, separated by semicolons. |
| congress_url | url | Address of the bill at congress.gov. |
| example_filing_url | url | Address of the latest report naming it. |
| companies_any_version | integer | Companies and groups whose reports name this bill or another bill with the same name, each counted once. |
| place | integer | Place by companies, then reports. |
| ai_place | integer | Place among bills whose title names AI, chips or semiconductors. Blank for others. |

## Rows

First 20 of 1042 rows. The whole table is the CSV.

| bill_key | congress | bill | title | name | names_ai_or_chips | introduced | companies | companies_in_own_reports | reports | lines | first_quarter | last_quarter | company_names | congress_url | example_filing_url | companies_any_version | place | ai_place |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 119-hr1 | 119 | H.R. 1 | An act to provide for reconciliation pursuant to title II of H. Con. Res. 14. | One Big Beautiful Bill Act | no | 2025-05-20 | 14 | 13 | 75 | 82 | 2025 Q2 | 2026 Q3 | Amazon; Americans for Responsible Innovation; Anduril; Anthropic; Apple; Encode AI; Google; IBM; Meta; Microsoft; Oracle; Palantir; Salesforce; SpaceX | https://www.congress.gov/bill/119th-congress/house-bill/1 | https://lda.gov/filings/public/filing/f57759bc-7305-428e-83b4-7c4ce6195bbf/print/ | 14 | 1 |  |
| 119-s2296 | 119 | S. 2296 | National Defense Authorization Act for Fiscal Year 2026 | National Defense Authorization Act for Fiscal Year 2026 | no | 2025-07-15 | 14 | 12 | 55 | 66 | 2025 Q2 | 2026 Q3 | Amazon; AMD; Anduril; Anthropic; Center for AI Safety Action Fund; Cohere; Encode AI; Intel; Microsoft; Nvidia; Oracle; Palantir; Salesforce; SpaceX | https://www.congress.gov/bill/119th-congress/senate-bill/2296 | https://lda.gov/filings/public/filing/a2ea0747-61b3-4459-94aa-4c80380c8dcc/print/ | 17 | 2 |  |
| 119-hr3838 | 119 | H.R. 3838 | Streamlining Procurement for Effective Execution and Delivery and National Defense Authorization Act for Fiscal Year 2026 | National Defense Authorization Act for Fiscal Year 2026 | no | 2025-06-09 | 14 | 9 | 48 | 53 | 2025 Q2 | 2026 Q3 | Amazon; Anduril; Center for AI Safety Action Fund; Cohere; Encode AI; Google; IBM; Intel; Microsoft; Nvidia; Oracle; Palantir; Salesforce; SpaceX | https://www.congress.gov/bill/119th-congress/house-bill/3838 | https://lda.gov/filings/public/filing/08837d92-519d-4607-b01a-9186702f755c/print/ | 17 | 3 |  |
| 119-s4784 | 119 | S. 4784 | An original bill to authorize appropriations for fiscal year 2027 for military activities of the Department of Defense, for military construction, and for defense activities of the Department of Energy, to prescribe military personnel strengths for such fiscal year, and for other purposes. | National Defense Authorization Act for Fiscal Year 2027 | no | 2026-06-15 | 13 | 8 | 52 | 59 | 2026 Q2 | 2026 Q3 | Amazon; AMD; Anduril; Anthropic; Apple; Cohere; Google; Intel; Microsoft; Nvidia; Oracle; Salesforce; SpaceX | https://www.congress.gov/bill/119th-congress/senate-bill/4784 | https://lda.gov/filings/public/filing/f57759bc-7305-428e-83b4-7c4ce6195bbf/print/ | 13 | 4 |  |
| 117-hr5376 | 117 | H.R. 5376 | Inflation Reduction Act of 2022 | Inflation Reduction Act of 2022 | no | 2021-09-27 | 12 | 8 | 117 | 175 | 2021 Q3 | 2024 Q4 | Amazon; AMD; Anduril; Apple; Google; IBM; Intel; Meta; Microsoft; Oracle; Salesforce; SpaceX | https://www.congress.gov/bill/117th-congress/house-bill/5376 | https://lda.gov/filings/public/filing/b40af986-4184-4ea2-b11b-00e34d588c24/print/ | 12 | 5 |  |
| 118-hr2670 | 118 | H.R. 2670 | National Defense Authorization Act for Fiscal Year 2024 | National Defense Authorization Act for Fiscal Year 2024 | no | 2023-04-18 | 12 | 8 | 83 | 101 | 2023 Q2 | 2024 Q4 | Amazon; AMD; Anduril; Anthropic; Google; IBM; Intel; Meta; Microsoft; Oracle; Palantir; SpaceX | https://www.congress.gov/bill/118th-congress/house-bill/2670 | https://lda.gov/filings/public/filing/813a7bb1-ae99-4e3b-b2de-89b8952b6cec/print/ | 13 | 6 |  |
| 118-s2226 | 118 | S. 2226 | National Defense Authorization Act for Fiscal Year 2024 | National Defense Authorization Act for Fiscal Year 2024 | no | 2023-07-11 | 12 | 7 | 62 | 67 | 2023 Q2 | 2024 Q4 | Amazon; AMD; Anduril; Anthropic; Apple; Google; IBM; Intel; Microsoft; Oracle; Palantir; SpaceX | https://www.congress.gov/bill/118th-congress/senate-bill/2226 | https://lda.gov/filings/public/filing/9caca1ef-d345-4db6-9801-3457c2f45c2b/print/ | 13 | 7 |  |
| 119-hr8800 | 119 | H.R. 8800 | National Defense Authorization Act for Fiscal Year 2027 | National Defense Authorization Act for Fiscal Year 2027 | no | 2026-05-13 | 12 | 8 | 52 | 67 | 2026 Q2 | 2026 Q3 | Amazon; AMD; Anduril; Anthropic; Cohere; Google; Intel; Microsoft; Nvidia; Oracle; Salesforce; SpaceX | https://www.congress.gov/bill/119th-congress/house-bill/8800 | https://lda.gov/filings/public/filing/f7329d8b-c666-43ec-adeb-502e791c050c/print/ | 13 | 8 |  |
| 118-hr8070 | 118 | H.R. 8070 | Servicemember Quality of Life Improvement and National Defense Authorization Act for Fiscal Year 2025 | National Defense Authorization Act for Fiscal Year 2025 | no | 2024-04-18 | 12 | 6 | 51 | 65 | 2024 Q2 | 2024 Q4 | Amazon; AMD; Anduril; Apple; Cohere; IBM; Intel; Meta; Microsoft; Oracle; Palantir; SpaceX | https://www.congress.gov/bill/118th-congress/house-bill/8070 | https://lda.gov/filings/public/filing/e726ea50-44b6-4bbc-8f70-1f9c4781b013/print/ | 12 | 9 |  |
| 117-hr7900 | 117 | H.R. 7900 | National Defense Authorization Act for Fiscal Year 2023 | National Defense Authorization Act for Fiscal Year 2023 | no | 2022-05-27 | 11 | 8 | 50 | 80 | 2022 Q2 | 2023 Q1 | Amazon; AMD; Anduril; Apple; Google; Intel; Microsoft; Oracle; Palantir; Scale AI; SpaceX | https://www.congress.gov/bill/117th-congress/house-bill/7900 | https://lda.gov/filings/public/filing/ee15200e-5bf6-4f72-8db9-f76b0e886e9e/print/ | 11 | 10 |  |
| 117-hr4350 | 117 | H.R. 4350 | National Defense Authorization Act for Fiscal Year 2022 | National Defense Authorization Act for Fiscal Year 2022 | no | 2021-07-02 | 11 | 6 | 46 | 54 | 2021 Q2 | 2022 Q4 | Amazon; AMD; Anduril; Google; IBM; Intel; Microsoft; Oracle; Palantir; Scale AI; SpaceX | https://www.congress.gov/bill/117th-congress/house-bill/4350 | https://lda.gov/filings/public/filing/69ba930f-415b-4b23-bff4-6e28851c8eaa/print/ | 12 | 11 |  |
| 117-s1260 | 117 | S. 1260 | United States Innovation and Competition Act of 2021 | United States Innovation and Competition Act of 2021 | no | 2021-04-20 | 10 | 8 | 207 | 290 | 2021 Q2 | 2024 Q4 | Amazon; AMD; Apple; Google; IBM; Intel; Meta; Microsoft; Salesforce; SpaceX | https://www.congress.gov/bill/117th-congress/senate-bill/1260 | https://lda.gov/filings/public/filing/c7ae04be-62b6-4f2e-953d-777221d6a77e/print/ | 10 | 12 |  |
| 117-hr4521 | 117 | H.R. 4521 | United States Innovation and Competition Act of 2021 | United States Innovation and Competition Act of 2021 | no | 2021-07-19 | 10 | 6 | 90 | 143 | 2021 Q4 | 2023 Q1 | Amazon; AMD; Apple; Google; IBM; Intel; Meta; Microsoft; Salesforce; SpaceX | https://www.congress.gov/bill/117th-congress/house-bill/4521 | https://lda.gov/filings/public/filing/dcb616b0-3e12-49e1-a3df-d6a687061274/print/ | 10 | 13 |  |
| 117-hr8152 | 117 | H.R. 8152 | American Data Privacy and Protection Act | American Data Privacy and Protection Act | no | 2022-06-21 | 9 | 7 | 58 | 64 | 2022 Q2 | 2024 Q4 | Amazon; Apple; Google; IBM; Intel; Meta; Microsoft; Salesforce; SpaceX | https://www.congress.gov/bill/117th-congress/house-bill/8152 | https://lda.gov/filings/public/filing/2d06ab44-9b9e-4a24-888b-4bc6b431bfba/print/ | 9 | 14 |  |
| 118-s2714 | 118 | S. 2714 | CREATE AI Act of 2024 | CREATE AI Act of 2024 | yes | 2023-07-27 | 9 | 6 | 33 | 38 | 2023 Q3 | 2025 Q1 | Amazon; Anthropic; Cohere; CoreWeave; Google; IBM; Microsoft; OpenAI; Oracle | https://www.congress.gov/bill/118th-congress/senate-bill/2714 | https://lda.gov/filings/public/filing/3b7a7019-8d9e-4008-8aa9-76f98dbb8077/print/ | 9 | 15 | 1 |
| 118-s4178 | 118 | S. 4178 | Future of Artificial Intelligence Innovation Act of 2024 | Future of Artificial Intelligence Innovation Act of 2024 | yes | 2024-04-18 | 9 | 7 | 24 | 26 | 2024 Q1 | 2024 Q4 | Amazon; Anthropic; Cohere; Google; IBM; Meta; Microsoft; OpenAI; Salesforce | https://www.congress.gov/bill/118th-congress/senate-bill/4178 | https://lda.gov/filings/public/filing/ce41a448-0660-4e51-ba6c-176516049a4e/print/ | 9 | 16 | 2 |
| 117-hr2617 | 117 | H.R. 2617 | Consolidated Appropriations Act, 2023 | Consolidated Appropriations Act, 2023 | no | 2021-04-16 | 9 | 5 | 23 | 31 | 2022 Q4 | 2022 Q4 | Amazon; AMD; Anduril; Google; Intel; Meta; Microsoft; Oracle; Palantir | https://www.congress.gov/bill/117th-congress/house-bill/2617 | https://lda.gov/filings/public/filing/fd9af0af-b3f5-4fe6-9656-12943fb085fd/print/ | 9 | 17 |  |
| 117-s1605 | 117 | S. 1605 | National Defense Authorization Act for Fiscal Year 2022 | National Defense Authorization Act for Fiscal Year 2022 | no | 2021-05-13 | 9 | 5 | 14 | 17 | 2021 Q4 | 2022 Q4 | Amazon; Anduril; Google; IBM; Meta; Microsoft; Oracle; Scale AI; SpaceX | https://www.congress.gov/bill/117th-congress/senate-bill/1605 | https://lda.gov/filings/public/filing/c393044f-5425-486a-9ef7-75844656ec3f/print/ | 12 | 18 |  |
| 117-hr3843 | 117 | H.R. 3843 | Merger Filing Fee Modernization Act of 2022 | Merger Filing Fee Modernization Act of 2022 | no | 2021-06-11 | 8 | 7 | 93 | 98 | 2021 Q2 | 2023 Q1 | Amazon; Apple; Google; IBM; Intel; Meta; Microsoft; Oracle | https://www.congress.gov/bill/117th-congress/house-bill/3843 | https://lda.gov/filings/public/filing/49eddc5e-3f33-4da6-aaf5-c7e6e175534f/print/ | 8 | 19 |  |
| 118-hr4365 | 118 | H.R. 4365 | Department of Defense Appropriations Act, 2024 | Department of Defense Appropriations Act, 2024 | no | 2023-06-27 | 8 | 5 | 57 | 69 | 2023 Q2 | 2024 Q4 | Amazon; Anduril; Google; Microsoft; Oracle; Palantir; Salesforce; SpaceX | https://www.congress.gov/bill/118th-congress/house-bill/4365 | https://lda.gov/filings/public/filing/767443d1-5a99-4c09-a8ca-d092aa1dcbf7/print/ | 8 | 20 |  |
