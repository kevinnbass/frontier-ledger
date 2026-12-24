# Lobbying from abroad, every report

Table `foreign-technology-lobbying-reports` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One quarterly lobbying report for such a company.

Note: Federal lobbying reports, 2021 Q1 to 2026 Q3, posted by Dec. 23, 2026. The report posted last counts. Never add own spending and firms’ income. Reports marked no activity add nothing. 2026 has three quarters. Firms working for another firm are marked subcontractor.

- Rows: 1526
- CSV: [foreign-technology-lobbying-reports.csv](foreign-technology-lobbying-reports.csv)
- Key: `filing_uuid`
- Shown on the site at: `#/analysis/chinese-tech-lobbying`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| company | foreign-technology-lobbying | company | 1526 | 0 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| filing_uuid | id | Number of the report in the register. |
| company | string | Company the lobbying is for. |
| group | id | china, joint venture or chips abroad. |
| filer | string | company, outside firm or subcontractor. |
| registrant | string | Who filed, as printed. |
| client_as_filed | string | Client as printed on the report. |
| year | id | Calendar year of the reports. |
| quarter | string | Quarter the report covers. |
| amount_usd | usd | Expenses of the company or income of the firm. |
| amount_state | string | amount, less than $5,000 or no activity. |
| printed_no_activity_usd | usd | Amount printed on a report marked no activity. |
| posted | date | Day the report was posted. |
| replaced | integer | Earlier versions it replaces. |
| filing_url | url | Printed form of the report at lda.gov. |

## Rows

First 20 of 1526 rows. The whole table is the CSV.

| filing_uuid | company | group | filer | registrant | client_as_filed | year | quarter | amount_usd | amount_state | printed_no_activity_usd | posted | replaced | filing_url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 9c67e403-6655-404e-8988-8f67bc8ff09f | Alibaba | china | company | ALIBABA GROUP HOLDING LIMITED | ALIBABA GROUP HOLDING LIMITED | 2021 | 2021 Q1 | 770000 | amount |  | 2021-04-20 | 0 | https://lda.gov/filings/public/filing/9c67e403-6655-404e-8988-8f67bc8ff09f/print/ |
| 921b0400-bff2-44a7-9743-574d84dc41f8 | Alibaba | china | outside firm | BAKER & HOSTETLER LLP | ALIBABA GROUP HOLDING LIMITED | 2021 | 2021 Q1 | 50000 | amount |  | 2021-04-20 | 0 | https://lda.gov/filings/public/filing/921b0400-bff2-44a7-9743-574d84dc41f8/print/ |
| d091be7b-ed95-459f-8693-86d0c3a2cdcc | Alibaba | china | outside firm | GREENBERG TRAURIG, LLP | ALIBABA GROUP HOLDING LIMITED | 2021 | 2021 Q1 | 50000 | amount |  | 2021-04-20 | 0 | https://lda.gov/filings/public/filing/d091be7b-ed95-459f-8693-86d0c3a2cdcc/print/ |
| 172f09c7-4604-450d-aa65-29f50ff160f4 | Alibaba | china | outside firm | MERCURY PUBLIC AFFAIRS, LLC | ALIBABA GROUP HOLDING LIMITED | 2021 | 2021 Q1 | 90000 | amount |  | 2021-04-20 | 0 | https://lda.gov/filings/public/filing/172f09c7-4604-450d-aa65-29f50ff160f4/print/ |
| 14dda7ea-611a-4ebd-9070-4cc84b15777d | Alibaba | china | outside firm | SIDLEY AUSTIN LLP | ALIBABA GROUP HOLDING LIMITED | 2021 | 2021 Q1 |  | no activity |  | 2021-04-16 | 0 | https://lda.gov/filings/public/filing/14dda7ea-611a-4ebd-9070-4cc84b15777d/print/ |
| 6dcf9e0d-6632-4ae2-97fb-b3989f67781f | Alibaba | china | outside firm | STORY PARTNERS, LLC | ALIBABA GROUP HOLDING LIMITED | 2021 | 2021 Q1 |  | less than $5,000 |  | 2021-04-20 | 0 | https://lda.gov/filings/public/filing/6dcf9e0d-6632-4ae2-97fb-b3989f67781f/print/ |
| cd62b8af-50c1-4b57-97a3-7b7b88ee8ff4 | Alibaba | china | outside firm | THE DUBERSTEIN GROUP INC. | ALIBABA GROUP HOLDING LIMITED | 2021 | 2021 Q1 | 60000 | amount |  | 2021-04-20 | 0 | https://lda.gov/filings/public/filing/cd62b8af-50c1-4b57-97a3-7b7b88ee8ff4/print/ |
| 175c2ba2-7e0d-4727-bf13-ad9a404a2fe1 | Alibaba | china | company | ALIBABA GROUP HOLDING LIMITED | ALIBABA GROUP HOLDING LIMITED | 2021 | 2021 Q2 | 750000 | amount |  | 2021-07-20 | 0 | https://lda.gov/filings/public/filing/175c2ba2-7e0d-4727-bf13-ad9a404a2fe1/print/ |
| a0a0287a-db68-4b48-bfde-599d4e1c6866 | Alibaba | china | outside firm | BAKER & HOSTETLER LLP | ALIBABA GROUP HOLDING LIMITED | 2021 | 2021 Q2 | 50000 | amount |  | 2021-07-16 | 0 | https://lda.gov/filings/public/filing/a0a0287a-db68-4b48-bfde-599d4e1c6866/print/ |
| 3999717d-656d-4f9e-9a6f-9659c0da0184 | Alibaba | china | outside firm | GREENBERG TRAURIG, LLP | ALIBABA GROUP HOLDING LIMITED | 2021 | 2021 Q2 | 50000 | amount |  | 2021-07-20 | 0 | https://lda.gov/filings/public/filing/3999717d-656d-4f9e-9a6f-9659c0da0184/print/ |
| 3ace8f0e-49ff-49f4-b891-308e246cd81d | Alibaba | china | outside firm | HOLLAND & KNIGHT LLP | ALIBABA GROUP HOLDING LIMITED | 2021 | 2021 Q2 |  | no activity | 80000 | 2021-07-17 | 0 | https://lda.gov/filings/public/filing/3ace8f0e-49ff-49f4-b891-308e246cd81d/print/ |
| 32c03d8a-d3d7-41e8-8a53-c03d810e21a4 | Alibaba | china | outside firm | MERCURY PUBLIC AFFAIRS, LLC | ALIBABA GROUP HOLDING LIMITED | 2021 | 2021 Q2 | 80000 | amount |  | 2021-07-19 | 0 | https://lda.gov/filings/public/filing/32c03d8a-d3d7-41e8-8a53-c03d810e21a4/print/ |
| 1a46ad2c-4b68-444a-87c9-5dcbc2da2484 | Alibaba | china | outside firm | SIDLEY AUSTIN LLP | ALIBABA GROUP HOLDING LIMITED | 2021 | 2021 Q2 |  | no activity |  | 2021-07-19 | 0 | https://lda.gov/filings/public/filing/1a46ad2c-4b68-444a-87c9-5dcbc2da2484/print/ |
| 6dc85560-6ea7-465d-a07f-00599be2cb58 | Alibaba | china | outside firm | STORY PARTNERS, LLC | ALIBABA GROUP HOLDING LIMITED | 2021 | 2021 Q2 |  | no activity |  | 2021-07-20 | 0 | https://lda.gov/filings/public/filing/6dc85560-6ea7-465d-a07f-00599be2cb58/print/ |
| 66925306-f5ae-42f9-aea4-7d7134851090 | Alibaba | china | company | ALIBABA GROUP HOLDING LIMITED | ALIBABA GROUP HOLDING LIMITED | 2021 | 2021 Q3 | 820000 | amount |  | 2021-10-20 | 0 | https://lda.gov/filings/public/filing/66925306-f5ae-42f9-aea4-7d7134851090/print/ |
| 031a8b9e-f743-412f-959b-8dfc61048147 | Alibaba | china | outside firm | BROWNSTEIN HYATT FARBER SCHRECK, LLP | ALIBABA GROUP HOLDING LIMITED | 2021 | 2021 Q3 | 80000 | amount |  | 2021-10-20 | 0 | https://lda.gov/filings/public/filing/031a8b9e-f743-412f-959b-8dfc61048147/print/ |
| 663bc5ec-8b02-4caa-bd79-2c6b480602f7 | Alibaba | china | outside firm | GREENBERG TRAURIG, LLP | ALIBABA GROUP HOLDING LIMITED | 2021 | 2021 Q3 | 60000 | amount |  | 2021-10-20 | 0 | https://lda.gov/filings/public/filing/663bc5ec-8b02-4caa-bd79-2c6b480602f7/print/ |
| 08110741-de11-4658-a90a-16251f24b2b3 | Alibaba | china | outside firm | HOLLAND & KNIGHT LLP | ALIBABA GROUP HOLDING LIMITED | 2021 | 2021 Q3 |  | no activity | 80000 | 2021-10-15 | 0 | https://lda.gov/filings/public/filing/08110741-de11-4658-a90a-16251f24b2b3/print/ |
| 3c2163c2-a77a-44d6-9220-5d2b83c893ab | Alibaba | china | outside firm | MERCURY PUBLIC AFFAIRS, LLC | ALIBABA GROUP HOLDING LIMITED | 2021 | 2021 Q3 | 80000 | amount |  | 2021-10-20 | 0 | https://lda.gov/filings/public/filing/3c2163c2-a77a-44d6-9220-5d2b83c893ab/print/ |
| 648f02f8-dd6a-4c69-972b-f3bc23986147 | Alibaba | china | outside firm | SIDLEY AUSTIN LLP | ALIBABA GROUP HOLDING LIMITED | 2021 | 2021 Q3 |  | no activity |  | 2021-10-18 | 0 | https://lda.gov/filings/public/filing/648f02f8-dd6a-4c69-972b-f3bc23986147/print/ |
