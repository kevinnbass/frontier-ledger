# Offices AI companies name, as printed

Table `ai-company-offices-as-printed` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One federal office named in one AI company’s lobbying reports of one year.

Note: Counts of reports from ai-lobbying-filings and ai-lobbying-issues. A report names an office for the whole quarter and shows no meeting. One report can name several offices, so never add the columns. 2026 has three quarters. Office names as the register prints them.

- Rows: 1833
- CSV: [ai-company-offices-as-printed.csv](ai-company-offices-as-printed.csv)
- Key: `row_key`
- Shown on the site at: `#/analysis/offices-ai-companies-lobby`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| row_key | id | Company, year and office. |
| company | string | AI company the reports are for. |
| year | id | Calendar year of the reports. |
| office | string | Office as the register prints it. |
| office_group | id | Group used on the page, or other. |
| reports_naming | integer | Reports that name it. |
| own_reports_naming | integer | Of them, the company’s own. |
| reports | integer | All reports of the company in the year. |
| latest_report_url | url | Latest report that names it. |

## Rows

First 20 of 1833 rows. The whole table is the CSV.

| row_key | company | year | office | office_group | reports_naming | own_reports_naming | reports | latest_report_url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| AMD 2021 Commerce, Dept of (DOC) | AMD | 2021 | Commerce, Dept of (DOC) | commerce | 4 | 4 | 8 | https://lda.gov/filings/public/filing/0e6858e8-9e1d-4a91-bda3-4db0a5f3fad9/print/ |
| AMD 2021 Defense, Dept of (DOD) | AMD | 2021 | Defense, Dept of (DOD) | defense | 1 | 1 | 8 | https://lda.gov/filings/public/filing/56ee1d2a-2f91-4bb4-bc98-0b1deddd34c9/print/ |
| AMD 2021 Executive Office of the President (EOP) | AMD | 2021 | Executive Office of the President (EOP) | white_house | 1 | 1 | 8 | https://lda.gov/filings/public/filing/56ee1d2a-2f91-4bb4-bc98-0b1deddd34c9/print/ |
| AMD 2021 Federal Trade Commission (FTC) | AMD | 2021 | Federal Trade Commission (FTC) | other | 1 | 1 | 8 | https://lda.gov/filings/public/filing/0573c409-bfa1-4c86-aac1-4a01b058ab21/print/ |
| AMD 2021 Government Accountability Office (GAO) | AMD | 2021 | Government Accountability Office (GAO) | other | 1 | 1 | 8 | https://lda.gov/filings/public/filing/0573c409-bfa1-4c86-aac1-4a01b058ab21/print/ |
| AMD 2021 HOUSE OF REPRESENTATIVES | AMD | 2021 | HOUSE OF REPRESENTATIVES | congress | 8 | 4 | 8 | https://lda.gov/filings/public/filing/0e6858e8-9e1d-4a91-bda3-4db0a5f3fad9/print/ |
| AMD 2021 Natl Economic Council (NEC) | AMD | 2021 | Natl Economic Council (NEC) | white_house | 1 | 1 | 8 | https://lda.gov/filings/public/filing/56ee1d2a-2f91-4bb4-bc98-0b1deddd34c9/print/ |
| AMD 2021 Natl Science Foundation (NSF) | AMD | 2021 | Natl Science Foundation (NSF) | other | 1 | 1 | 8 | https://lda.gov/filings/public/filing/0573c409-bfa1-4c86-aac1-4a01b058ab21/print/ |
| AMD 2021 Natl Security Agency (NSA) | AMD | 2021 | Natl Security Agency (NSA) | defense | 1 | 1 | 8 | https://lda.gov/filings/public/filing/56ee1d2a-2f91-4bb4-bc98-0b1deddd34c9/print/ |
| AMD 2021 Natl Security Council (NSC) | AMD | 2021 | Natl Security Council (NSC) | white_house | 1 | 1 | 8 | https://lda.gov/filings/public/filing/56ee1d2a-2f91-4bb4-bc98-0b1deddd34c9/print/ |
| AMD 2021 SENATE | AMD | 2021 | SENATE | congress | 8 | 4 | 8 | https://lda.gov/filings/public/filing/0e6858e8-9e1d-4a91-bda3-4db0a5f3fad9/print/ |
| AMD 2021 State, Dept of (DOS) | AMD | 2021 | State, Dept of (DOS) | state | 2 | 2 | 8 | https://lda.gov/filings/public/filing/56ee1d2a-2f91-4bb4-bc98-0b1deddd34c9/print/ |
| AMD 2021 White House Office | AMD | 2021 | White House Office | white_house | 1 | 1 | 8 | https://lda.gov/filings/public/filing/56ee1d2a-2f91-4bb4-bc98-0b1deddd34c9/print/ |
| AMD 2022 Commerce, Dept of (DOC) | AMD | 2022 | Commerce, Dept of (DOC) | commerce | 7 | 4 | 8 | https://lda.gov/filings/public/filing/b063a327-23fa-4dff-b931-194b51120ffb/print/ |
| AMD 2022 Defense, Dept of (DOD) | AMD | 2022 | Defense, Dept of (DOD) | defense | 3 | 3 | 8 | https://lda.gov/filings/public/filing/b063a327-23fa-4dff-b931-194b51120ffb/print/ |
| AMD 2022 HOUSE OF REPRESENTATIVES | AMD | 2022 | HOUSE OF REPRESENTATIVES | congress | 8 | 4 | 8 | https://lda.gov/filings/public/filing/b063a327-23fa-4dff-b931-194b51120ffb/print/ |
| AMD 2022 SENATE | AMD | 2022 | SENATE | congress | 8 | 4 | 8 | https://lda.gov/filings/public/filing/b063a327-23fa-4dff-b931-194b51120ffb/print/ |
| AMD 2022 State, Dept of (DOS) | AMD | 2022 | State, Dept of (DOS) | state | 1 | 1 | 8 | https://lda.gov/filings/public/filing/b063a327-23fa-4dff-b931-194b51120ffb/print/ |
| AMD 2023 Bureau of Industry and Security (BIS) | AMD | 2023 | Bureau of Industry and Security (BIS) | commerce | 2 | 2 | 11 | https://lda.gov/filings/public/filing/31b04cb5-f48e-4535-85f7-c6627f2646c1/print/ |
| AMD 2023 Commerce, Dept of (DOC) | AMD | 2023 | Commerce, Dept of (DOC) | commerce | 8 | 4 | 11 | https://lda.gov/filings/public/filing/31b04cb5-f48e-4535-85f7-c6627f2646c1/print/ |
