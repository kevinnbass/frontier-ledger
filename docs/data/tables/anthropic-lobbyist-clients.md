# Other clients of Anthropic’s lobbyists

Table `anthropic-lobbyist-clients` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One other client for which the same firm named one of Anthropic’s outside lobbyists.

Note: Federal lobbying reports, 2025 Q1 to 2026 Q3, posted by Dec. 23, 2026. A client counts when the same firm’s report for the same quarter names the same person. Sharing a lobbyist is usual and shows no conflict. Clients who are private persons have no row.

- Rows: 1399
- CSV: [anthropic-lobbyist-clients.csv](anthropic-lobbyist-clients.csv)
- Key: `row_key`
- Shown on the site at: `#/analysis/anthropics-lobbyists-other-clients`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| lobbyist_id | anthropic-outside-lobbyists | lobbyist_id | 1399 | 0 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| row_key | id | Person and client. |
| lobbyist_id | id | Number of the person in the lobbying register. |
| lobbyist | string | Name as printed. |
| firm | string | Outside firm that files the reports. |
| client | string | Client as printed on the latest report. |
| technology_company | string | Name on the page’s list of technology companies. Blank for others. |
| first_quarter | string | First quarter counted. |
| last_quarter | string | Last quarter counted. |
| quarters | integer | Quarters with both clients. |
| quarters_named | string | List of the quarters with both clients. |
| reports | integer | Reports for the client that name the person. |
| latest_report_url | url | Latest report for the client that names the person. |

## Rows

First 20 of 1399 rows. The whole table is the CSV.

| row_key | lobbyist_id | lobbyist | firm | client | technology_company | first_quarter | last_quarter | quarters | quarters_named | reports | latest_report_url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 145627-93a617a26a | 145627 | AUSTIN AGRELLA | Aquia Group | AMAZON WEB SERVICES | Amazon | 2025 Q1 | 2025 Q4 | 4 | 2025 Q1; 2025 Q2; 2025 Q3; 2025 Q4 | 4 | https://lda.gov/filings/public/filing/96671fdb-ac7e-4b50-b372-0eafe57dbe3d/print/ |
| 145627-a308e06202 | 145627 | AUSTIN AGRELLA | Aquia Group | CHAOS INDUSTRIES |  | 2025 Q1 | 2026 Q3 | 7 | 2025 Q1; 2025 Q2; 2025 Q3; 2025 Q4; 2026 Q1; 2026 Q2; 2026 Q3 | 7 | https://lda.gov/filings/public/filing/e1cdff76-9644-4eaf-a77e-b853c46cfd2c/print/ |
| 145627-46975fc7f7 | 145627 | AUSTIN AGRELLA | Aquia Group | EDGERUNNER AI, INC |  | 2025 Q1 | 2026 Q3 | 7 | 2025 Q1; 2025 Q2; 2025 Q3; 2025 Q4; 2026 Q1; 2026 Q2; 2026 Q3 | 7 | https://lda.gov/filings/public/filing/8f9818a6-f65e-4b88-85cc-a65b255040ff/print/ |
| 145627-1589e46e7c | 145627 | AUSTIN AGRELLA | Aquia Group | FOUNDRY ROBOTICS |  | 2026 Q2 | 2026 Q3 | 2 | 2026 Q2; 2026 Q3 | 2 | https://lda.gov/filings/public/filing/8b684e2b-3d58-4dc4-938b-ba215dcc78d8/print/ |
| 145627-181438e65d | 145627 | AUSTIN AGRELLA | Aquia Group | HELSING INC. |  | 2025 Q4 | 2026 Q3 | 4 | 2025 Q4; 2026 Q1; 2026 Q2; 2026 Q3 | 4 | https://lda.gov/filings/public/filing/9725c761-6075-41cc-b1b8-60f04534ad0b/print/ |
| 145627-87b2087c7e | 145627 | AUSTIN AGRELLA | Aquia Group | HOWARD ENERGY PARTNERS |  | 2025 Q1 | 2026 Q3 | 7 | 2025 Q1; 2025 Q2; 2025 Q3; 2025 Q4; 2026 Q1; 2026 Q2; 2026 Q3 | 7 | https://lda.gov/filings/public/filing/16976b19-9963-49d4-a996-2651bc3824dd/print/ |
| 145627-2d7b5250ac | 145627 | AUSTIN AGRELLA | Aquia Group | ICON TECHNOLOGY, INC. |  | 2025 Q4 | 2026 Q3 | 4 | 2025 Q4; 2026 Q1; 2026 Q2; 2026 Q3 | 4 | https://lda.gov/filings/public/filing/43d9aadc-7e23-4da6-b267-9f3411dc1031/print/ |
| 145627-2e2764a19d | 145627 | AUSTIN AGRELLA | Aquia Group | IMBUE | Imbue | 2025 Q1 | 2026 Q3 | 7 | 2025 Q1; 2025 Q2; 2025 Q3; 2025 Q4; 2026 Q1; 2026 Q2; 2026 Q3 | 7 | https://lda.gov/filings/public/filing/af3f89fc-52d9-46df-8815-b2d783e9b134/print/ |
| 145627-e1605fffba | 145627 | AUSTIN AGRELLA | Aquia Group | KAIZEN LABORATORIES INC. |  | 2026 Q2 | 2026 Q3 | 2 | 2026 Q2; 2026 Q3 | 2 | https://lda.gov/filings/public/filing/63af1dfb-20c4-4716-bbc1-8a8673ac8683/print/ |
| 145627-af03e75489 | 145627 | AUSTIN AGRELLA | Aquia Group | KRAUS HAMDANI AEROSPACE |  | 2025 Q1 | 2026 Q2 | 6 | 2025 Q1; 2025 Q2; 2025 Q3; 2025 Q4; 2026 Q1; 2026 Q2 | 6 | https://lda.gov/filings/public/filing/648774f7-851d-42c5-92e6-ccf8f5871d4a/print/ |
| 145627-87a907c366 | 145627 | AUSTIN AGRELLA | Aquia Group | LILT |  | 2025 Q3 | 2026 Q3 | 5 | 2025 Q3; 2025 Q4; 2026 Q1; 2026 Q2; 2026 Q3 | 5 | https://lda.gov/filings/public/filing/d68d6ea0-f755-425f-a87f-e11f3eac1409/print/ |
| 145627-f49eafc5f2 | 145627 | AUSTIN AGRELLA | Aquia Group | MEXICO PACIFIC |  | 2025 Q1 | 2025 Q3 | 3 | 2025 Q1; 2025 Q2; 2025 Q3 | 3 | https://lda.gov/filings/public/filing/4c4eb9ee-1908-4bc9-8db0-f9d7807e235e/print/ |
| 145627-a715d64f28 | 145627 | AUSTIN AGRELLA | Aquia Group | QUASISTATICS INC. |  | 2025 Q1 | 2026 Q3 | 7 | 2025 Q1; 2025 Q2; 2025 Q3; 2025 Q4; 2026 Q1; 2026 Q2; 2026 Q3 | 7 | https://lda.gov/filings/public/filing/f3b004c9-7d7b-47d9-9a37-df86f257caad/print/ |
| 145627-41ee6b703f | 145627 | AUSTIN AGRELLA | Aquia Group | SAFIRE TECHNOLOGY GROUP |  | 2026 Q1 | 2026 Q3 | 3 | 2026 Q1; 2026 Q2; 2026 Q3 | 3 | https://lda.gov/filings/public/filing/a00571fc-2c7c-43ea-bf7c-94801c811baf/print/ |
| 145627-cb817f20cb | 145627 | AUSTIN AGRELLA | Aquia Group | SHIFT 5 |  | 2025 Q1 | 2026 Q3 | 7 | 2025 Q1; 2025 Q2; 2025 Q3; 2025 Q4; 2026 Q1; 2026 Q2; 2026 Q3 | 7 | https://lda.gov/filings/public/filing/a2e3190a-b05c-4f6a-8ec0-461f6c023674/print/ |
| 145627-3365f86e38 | 145627 | AUSTIN AGRELLA | Aquia Group | SOUTHERN COMPANY SERVICES, INC. |  | 2025 Q1 | 2026 Q3 | 7 | 2025 Q1; 2025 Q2; 2025 Q3; 2025 Q4; 2026 Q1; 2026 Q2; 2026 Q3 | 7 | https://lda.gov/filings/public/filing/0a71e7e5-5d04-40a3-8c21-5b907642bad5/print/ |
| 145627-597deeb3f7 | 145627 | AUSTIN AGRELLA | Aquia Group | TEN08 ENERGY |  | 2025 Q1 | 2025 Q3 | 3 | 2025 Q1; 2025 Q2; 2025 Q3 | 3 | https://lda.gov/filings/public/filing/4a5c7c80-f599-4a26-845a-a323901229a9/print/ |
| 145627-d1a1b202be | 145627 | AUSTIN AGRELLA | Aquia Group | UNSTRUCTURED TECHNOLOGIES INC. |  | 2025 Q1 | 2026 Q3 | 7 | 2025 Q1; 2025 Q2; 2025 Q3; 2025 Q4; 2026 Q1; 2026 Q2; 2026 Q3 | 7 | https://lda.gov/filings/public/filing/2e87fa94-782f-449b-8e15-2fd18dddd81f/print/ |
| 145627-5f445bdcbe | 145627 | AUSTIN AGRELLA | Aquia Group | VENUS AEROSPACE |  | 2025 Q1 | 2026 Q3 | 7 | 2025 Q1; 2025 Q2; 2025 Q3; 2025 Q4; 2026 Q1; 2026 Q2; 2026 Q3 | 7 | https://lda.gov/filings/public/filing/971194ee-344f-4595-b7b4-3e2fa6d60388/print/ |
| 145627-d69dd8a2e2 | 145627 | AUSTIN AGRELLA | Aquia Group | VISIONARY SOLUTIONS |  | 2025 Q1 | 2026 Q3 | 7 | 2025 Q1; 2025 Q2; 2025 Q3; 2025 Q4; 2026 Q1; 2026 Q2; 2026 Q3 | 7 | https://lda.gov/filings/public/filing/c86457d5-4989-4a52-946a-e4b47618deb2/print/ |
