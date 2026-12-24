# Gifts to presidential library foundations

Table `ai-company-library-gifts` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One presidential foundation and one company, or its in-house lobbyists, with the gifts reported.

Note: A lobbyist’s own gifts are not the company’s. The last year covers only the first half. The kind is the one the company chose: IBM filed $50 to the Thomas Jefferson Foundation here, though Jefferson has no library in the National Archives’ system of presidential libraries.

- Rows: 13
- CSV: [ai-company-library-gifts.csv](ai-company-library-gifts.csv)
- Key: `library_key`
- Shown on the site at: `#/analysis/ai-company-library-gifts`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| company | ai-company-event-totals | company | 13 | 0 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| library_key | id | Foundation, company and kind of filer. |
| foundation | string | Presidential foundation, with spellings joined. The law asks for gifts to a foundation once they reach $200 in a half year. Smaller ones appear where a company listed them. |
| company | string | Company the row is counted for. A unit that files for itself, such as Waymo, counts for its owner. |
| filer_kind | string | company, or in-house lobbyist (a lobbyist the company itself employs). |
| usd_2021 | usd | Amount for 2021. |
| usd_2022 | usd | Amount for 2022. |
| usd_2023 | usd | Amount for 2023. |
| usd_2024 | usd | Amount for 2024. |
| usd_2025 | usd | Amount for 2025. |
| usd_2026_first_half | usd | Amount for January to June 2026. |
| total_usd | usd | Sum of the years shown. |
| payments | integer | Number of payment lines. |
| first_date | date | Date of the first payment. |
| last_date | date | Date of the last payment. |
| payees_as_filed | list | Payee names as the reports print them, separated by a semicolon. |
| report_urls | list | Addresses of the reports, separated by a semicolon with spaces. |

## Rows

All 13 rows.

| library_key | foundation | company | filer_kind | usd_2021 | usd_2022 | usd_2023 | usd_2024 | usd_2025 | usd_2026_first_half | total_usd | payments | first_date | last_date | payees_as_filed | report_urls |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| obama-apple-company | Barack Obama Foundation | Apple | company | 0.00 | 0.00 | 3000000.00 | 3000000.00 | 0.00 | 0.00 | 6000000.00 | 2 | 2023-04-03 | 2024-01-19 | THE BARACK OBAMA FOUNDATION | https://lda.gov/filings/public/contribution/06bcff41-9213-41c0-8185-74b55a084a84/print/ ; https://lda.gov/filings/public/contribution/06c05666-c970-41f5-b6e7-28fccb1e8723/print/ |
| reagan-palantir-company | Ronald Reagan Presidential Foundation and Institute | Palantir | company | 0.00 | 150000.00 | 1666672.00 | 1666664.00 | 1716664.00 | 0.00 | 5200000.00 | 12 | 2022-01-05 | 2025-12-16 | RONALD REAGAN PRESIDENTIAL FOUNDATION AND INSTITUTE; THE RONALD REAGAN PRESIDENTIAL FOUNDATION AND INSTITUTE | https://lda.gov/filings/public/contribution/01114ce2-b289-4f23-b099-22c607fbb6af/print/ ; https://lda.gov/filings/public/contribution/07035304-3084-4799-88b9-4cb59f67148c/print/ ; https://lda.gov/filings/public/contribution/5340143a-e7e3-4650-9337-b6f8ad47dd69/print/ ; https://lda.gov/filings/public/contribution/018d5bba-3b8c-4097-bad6-c94bc6985af9/print/ ; https://lda.gov/filings/public/contribution/7d945fbf-9b3e-4d1e-b2f1-c19cdcd99695/print/ ; https://lda.gov/filings/public/contribution/63dd57f4-d707-4620-9af2-88922702c8da/print/ ; https://lda.gov/filings/public/contribution/810e27dc-0359-4d63-ae22-0c36db7d7eaf/print/ |
| george-w-bush-google-company | George W. Bush Foundation | Google | company | 0.00 | 0.00 | 0.00 | 150000.00 | 350000.00 | 0.00 | 500000.00 | 5 | 2024-06-27 | 2025-06-26 | GEORGE W. BUSH FOUNDATION | https://lda.gov/filings/public/contribution/a17e1768-be6f-4c1f-b2ff-bbc82c80dfb2/print/ ; https://lda.gov/filings/public/contribution/bd034571-ccfd-4eaf-a175-f5d1a1e37d1e/print/ |
| reagan-oracle-company | Ronald Reagan Presidential Foundation and Institute | Oracle | company | 0.00 | 0.00 | 0.00 | 100000.00 | 0.00 | 0.00 | 100000.00 | 1 | 2024-04-10 | 2024-04-10 | THE RONALD REAGAN FOUNDATION AND INSTITUTE | https://lda.gov/filings/public/contribution/2180a96e-b919-48ad-adf7-ac615d4e5a02/print/ |
| reagan-meta-company | Ronald Reagan Presidential Foundation and Institute | Meta | company | 0.00 | 0.00 | 0.00 | 0.00 | 75000.00 | 0.00 | 75000.00 | 2 | 2025-05-06 | 2025-12-18 | THE RONALD REAGAN PRESIDENTIAL FOUNDATION AND INSTITUTE | https://lda.gov/filings/public/contribution/d57e2849-4535-4af7-b8f4-fedfcca976d3/print/ ; https://lda.gov/filings/public/contribution/2a08fabf-607f-4c21-a4d9-4f945fb27108/print/ |
| theodore-roosevelt-google-company | Theodore Roosevelt Presidential Library Foundation | Google | company | 0.00 | 0.00 | 0.00 | 15000.00 | 10000.00 | 0.00 | 25000.00 | 2 | 2024-08-22 | 2025-01-30 | THEODORE ROOSEVELT PRESIDENTIAL LIBRARY FOUNDATION | https://lda.gov/filings/public/contribution/7e39679c-3d35-4a91-b3db-4779c580ae15/print/ ; https://lda.gov/filings/public/contribution/bd034571-ccfd-4eaf-a175-f5d1a1e37d1e/print/ |
| obama-palantir-in-house | Barack Obama Foundation | Palantir | in-house lobbyist | 0.00 | 11200.00 | 0.00 | 0.00 | 0.00 | 0.00 | 11200.00 | 13 | 2022-01-18 | 2022-12-27 | OBAMA FOUNDATION | https://lda.gov/filings/public/contribution/e1cb5f4f-7a10-4bc3-a717-3ea6ee53f2fe/print/ ; https://lda.gov/filings/public/contribution/9a1f9047-423b-48f0-a5d9-c00a67cd0703/print/ |
| johnson-ibm-company | Lyndon Baines Johnson Foundation | IBM | company | 150.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 150.00 | 1 | 2021-03-11 | 2021-03-11 | LYNDON BAINES JOHNSON FOUNDATION | https://lda.gov/filings/public/contribution/e2ad9090-cd01-4309-92b0-9c1cefe08110/print/ |
| george-barbara-bush-ibm-company | George and Barbara Bush Foundation | IBM | company | 125.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 125.00 | 1 | 2021-05-17 | 2021-05-17 | THE GEORGE AND BARBARA BUSH FOUNDATION | https://lda.gov/filings/public/contribution/e2ad9090-cd01-4309-92b0-9c1cefe08110/print/ |
| reagan-ibm-company | Ronald Reagan Presidential Foundation and Institute | IBM | company | 100.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 100.00 | 1 | 2021-02-26 | 2021-02-26 | RONALD REAGAN PRESIDENTIAL FOUNDATION AND INSTITUTE | https://lda.gov/filings/public/contribution/e2ad9090-cd01-4309-92b0-9c1cefe08110/print/ |
| eisenhower-ibm-company | Eisenhower Foundation | IBM | company | 75.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 75.00 | 1 | 2021-02-26 | 2021-02-26 | EISENHOWER FOUNDATION | https://lda.gov/filings/public/contribution/e2ad9090-cd01-4309-92b0-9c1cefe08110/print/ |
| kennedy-ibm-company | John F. Kennedy Library Foundation | IBM | company | 50.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 50.00 | 1 | 2021-02-26 | 2021-02-26 | JOHN FITZGERALD KENNEDY LIBRARY FOUNDATION, INC. | https://lda.gov/filings/public/contribution/e2ad9090-cd01-4309-92b0-9c1cefe08110/print/ |
| jefferson-ibm-company | Thomas Jefferson Foundation | IBM | company | 50.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 50.00 | 1 | 2021-02-26 | 2021-02-26 | THOMAS JEFFERSON FOUNDATION | https://lda.gov/filings/public/contribution/e2ad9090-cd01-4309-92b0-9c1cefe08110/print/ |
