# Lobbying clients by AI and chip export bill

Table `ai-chip-bill-lobbying` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One AI or chip export bill in Congress since 2013, with the lobbying clients whose federal reports print its number.

Note: A client is the company or group a report was filed for. A report names a bill and need not show a side. Large packages are marked in the column package; leave them out to compare bills about AI.

- Rows: 1202
- CSV: [ai-chip-bill-lobbying.csv](ai-chip-bill-lobbying.csv)
- Key: `measure_id`
- Shown on the site at: `#/analysis/lobbied-ai-bills`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| measure_id | id | Congress and bill, such as us-119-HR3447. |
| congress | integer | Number of the Congress. |
| bill | string | Number of the bill or resolution, such as H.R. 3447. |
| name | string | Name used on this site: for a few bills the name the reports print, otherwise the title in the official status file. For S. 4707 and S. 4728 it is the short title in the text. |
| kind | string | What the provisions deal with: AI, chip exports, or AI and chip exports. The list of bills was read on Dec. 23, 2026. |
| introduced | date | Day of introduction. |
| pages | integer | Pages of the latest printed text, from the Government Publishing Office. Looked up for the bills named in a report; blank for the others. |
| package | string | Why the bill is set apart as a large package: defense, spending or budget bill by its title, or more than 200 pages. Blank for other bills. |
| named | string | yes where at least one client’s report prints the number. A bill introduced after Sept. 30, 2026 can only be named in a report for an earlier quarter, filed on or after its introduction. |
| clients | integer | Clients whose reports print the number, each counted once. |
| client_quarters | integer | Clients added up over the quarters in which they named the bill. |
| reports | integer | Reports that print the number and do not put another act’s title or subject beside it. An amended report counts once. Reports through 2025 are counted as posted by April 10, 2026, and those for 2026 by Dec. 14, 2026. |
| number_only | integer | Of the clients, those whose reports print the number with neither the bill’s title nor its subject beside it. |
| first_quarter | string | First quarter whose reports print the number. It can lie before the introduction, because a report counts if it was filed on or after that day. |
| last_quarter | string | Last quarter whose reports print the number. Reports are covered through the third quarter of 2026. |
| place | integer | Place by clients, among large packages or among the other bills. Equal numbers share a place. Blank for bills not named. |
| congress_url | url | Address of the bill on congress.gov. |
| latest_report_url | url | Address of one report from the last quarter that prints the number. |

## Rows

First 20 of 1202 rows. The whole table is the CSV.

| measure_id | congress | bill | name | kind | introduced | pages | package | named | clients | client_quarters | reports | number_only | first_quarter | last_quarter | place | congress_url | latest_report_url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| us-119-HR1 | 119 | H.R. 1 | One Big Beautiful Bill Act | AI | 2025-05-20 | 330 | defense, spending or budget bill | yes | 2529 | 7657 | 9409 | 145 | 2025 Q1 | 2026 Q3 | 1 | https://www.congress.gov/bill/119th-congress/house-bill/1 | https://lda.gov/filings/public/filing/42945681-212b-4d64-af4d-a08ae29e8468/print/ |
| us-116-HR133 | 116 | H.R. 133 | Consolidated Appropriations Act, 2021 | AI | 2019-01-03 | 2124 | defense, spending or budget bill | yes | 1996 | 1996 | 2657 | 55 | 2020 Q4 | 2020 Q4 | 2 | https://www.congress.gov/bill/116th-congress/house-bill/133 | https://lda.gov/filings/public/filing/b821b65f-724b-4a70-a734-22ad7f77fa0c/print/ |
| us-117-HR2617 | 117 | H.R. 2617 | Consolidated Appropriations Act, 2023 | AI | 2021-04-16 | 1653 | defense, spending or budget bill | yes | 1507 | 1513 | 1882 | 17 | 2021 Q2 | 2022 Q4 | 3 | https://www.congress.gov/bill/117th-congress/house-bill/2617 | https://lda.gov/filings/public/filing/629d1409-94d5-4aab-bd0c-0c4b2da5801b/print/ |
| us-117-HR2471 | 117 | H.R. 2471 | Consolidated Appropriations Act, 2022 | AI | 2021-04-13 | 1068 | defense, spending or budget bill | yes | 972 | 1643 | 1853 | 10 | 2021 Q1 | 2022 Q4 | 4 | https://www.congress.gov/bill/117th-congress/house-bill/2471 | https://lda.gov/filings/public/filing/9a23e01a-c4a2-473a-8918-fa18e0b3b3b3/print/ |
| us-119-HR8800 | 119 | H.R. 8800 | National Defense Authorization Act for Fiscal Year 2027 | AI | 2026-05-13 | 2586 | defense, spending or budget bill | yes | 805 | 1460 | 1730 | 11 | 2026 Q1 | 2026 Q3 | 5 | https://www.congress.gov/bill/119th-congress/house-bill/8800 | https://lda.gov/filings/public/filing/6859d6b8-15d3-4e1d-a662-5ac3950c5196/print/ |
| us-116-HR6395 | 116 | H.R. 6395 | William M. (Mac) Thornberry National Defense Authorization Act for Fiscal Year 2021 | AI | 2020-03-26 | 1480 | defense, spending or budget bill | yes | 772 | 1795 | 2233 | 17 | 2020 Q1 | 2020 Q4 | 6 | https://www.congress.gov/bill/116th-congress/house-bill/6395 | https://lda.gov/filings/public/filing/b821b65f-724b-4a70-a734-22ad7f77fa0c/print/ |
| us-118-HR2670 | 118 | H.R. 2670 | National Defense Authorization Act for Fiscal Year 2024 | AI and chip exports | 2023-04-18 | 973 | defense, spending or budget bill | yes | 758 | 2262 | 2664 | 23 | 2023 Q1 | 2024 Q4 | 7 | https://www.congress.gov/bill/118th-congress/house-bill/2670 | https://lda.gov/filings/public/filing/5ce052f4-e834-4865-abb8-8e81da0a6e34/print/ |
| us-117-S1260 | 117 | S. 1260 | United States Innovation and Competition Act of 2021 | AI and chip exports | 2021-04-20 | 2376 | more than 200 pages | yes | 748 | 3075 | 3997 | 32 | 2021 Q1 | 2022 Q4 | 8 | https://www.congress.gov/bill/117th-congress/senate-bill/1260 | https://lda.gov/filings/public/filing/9a23e01a-c4a2-473a-8918-fa18e0b3b3b3/print/ |
| us-119-S2296 | 119 | S. 2296 | National Defense Authorization Act for Fiscal Year 2026 | AI and chip exports | 2025-07-15 | 3100 | defense, spending or budget bill | yes | 723 | 1680 | 1902 | 40 | 2025 Q2 | 2026 Q3 | 9 | https://www.congress.gov/bill/119th-congress/senate-bill/2296 | https://lda.gov/filings/public/filing/fb756949-98a5-438c-8b23-222a4e8f23d9/print/ |
| us-117-HR7900 | 117 | H.R. 7900 | National Defense Authorization Act for Fiscal Year 2023 | AI | 2022-05-27 | 3854 | defense, spending or budget bill | yes | 719 | 1632 | 1969 | 15 | 2021 Q4 | 2022 Q4 | 10 | https://www.congress.gov/bill/117th-congress/house-bill/7900 | https://lda.gov/filings/public/filing/8dc03c90-cf7d-4bf9-a27f-50a39deaf234/print/ |
| us-117-HR4350 | 117 | H.R. 4350 | National Defense Authorization Act for Fiscal Year 2022 | AI and chip exports | 2021-07-02 | 3268 | defense, spending or budget bill | yes | 702 | 1708 | 1975 | 7 | 2021 Q2 | 2022 Q4 | 11 | https://www.congress.gov/bill/117th-congress/house-bill/4350 | https://lda.gov/filings/public/filing/daa6be74-9f02-4bd9-8d79-fb555468941d/print/ |
| us-119-S4784 | 119 | S. 4784 | National Defense Authorization Act for Fiscal Year 2027 | AI | 2026-06-15 | 1562 | defense, spending or budget bill | yes | 699 | 1258 | 1495 | 6 | 2026 Q2 | 2026 Q3 | 12 | https://www.congress.gov/bill/119th-congress/senate-bill/4784 | https://lda.gov/filings/public/filing/b0a07596-7760-40bc-97cc-88eb984f2da1/print/ |
| us-116-S4049 | 116 | S. 4049 | National Defense Authorization Act for Fiscal Year 2021 | AI | 2020-06-23 | 1824 | defense, spending or budget bill | yes | 687 | 1635 | 2063 | 12 | 2020 Q1 | 2020 Q4 | 13 | https://www.congress.gov/bill/116th-congress/senate-bill/4049 | https://lda.gov/filings/public/filing/b821b65f-724b-4a70-a734-22ad7f77fa0c/print/ |
| us-117-HR4521 | 117 | H.R. 4521 | United States Innovation and Competition Act of 2021 | AI and chip exports | 2021-07-19 | 2326 | more than 200 pages | yes | 666 | 1795 | 2222 | 12 | 2021 Q3 | 2022 Q4 | 14 | https://www.congress.gov/bill/117th-congress/house-bill/4521 | https://lda.gov/filings/public/filing/9a23e01a-c4a2-473a-8918-fa18e0b3b3b3/print/ |
| us-118-HR8070 | 118 | H.R. 8070 | National Defense Authorization Act for Fiscal Year 2025 | AI | 2024-04-18 | 1484 | defense, spending or budget bill | yes | 659 | 1576 | 1869 | 25 | 2024 Q1 | 2024 Q4 | 15 | https://www.congress.gov/bill/118th-congress/house-bill/8070 | https://lda.gov/filings/public/filing/7e22d071-56fe-44dc-9a7d-e44f43e738a6/print/ |
| us-116-HR2500 | 116 | H.R. 2500 | National Defense Authorization Act for Fiscal Year 2020 | AI and chip exports | 2019-05-02 | 1976 | defense, spending or budget bill | yes | 652 | 1954 | 2416 | 20 | 2019 Q1 | 2020 Q4 | 16 | https://www.congress.gov/bill/116th-congress/house-bill/2500 | https://lda.gov/filings/public/filing/ceafe5ab-c346-4c35-8b47-0443716b471b/print/ |
| us-119-HR3838 | 119 | H.R. 3838 | National Defense Authorization Act for Fiscal Year 2026 | AI | 2025-06-09 | 1772 | defense, spending or budget bill | yes | 620 | 1431 | 1626 | 32 | 2025 Q2 | 2026 Q3 | 17 | https://www.congress.gov/bill/119th-congress/house-bill/3838 | https://lda.gov/filings/public/filing/fb756949-98a5-438c-8b23-222a4e8f23d9/print/ |
| us-117-HR4502 | 117 | H.R. 4502 | Labor, Health and Human Services, Education, Agriculture, Rural Development, Energy and Water Development, Financial Services and General Government, Interior, Environment, Military Construction, Veterans Affairs, Transportation, and Housing and Urban Development Appropriations Act, 2022 | AI | 2021-07-19 | 1039 | defense, spending or budget bill | yes | 614 | 1653 | 1803 | 16 | 2021 Q1 | 2022 Q4 | 18 | https://www.congress.gov/bill/117th-congress/house-bill/4502 | https://lda.gov/filings/public/filing/9a23e01a-c4a2-473a-8918-fa18e0b3b3b3/print/ |
| us-118-S2226 | 118 | S. 2226 | National Defense Authorization Act for Fiscal Year 2024 | AI and chip exports | 2023-07-11 | 2376 | defense, spending or budget bill | yes | 609 | 1575 | 1851 | 37 | 2023 Q1 | 2024 Q4 | 19 | https://www.congress.gov/bill/118th-congress/senate-bill/2226 | https://lda.gov/filings/public/filing/5ce052f4-e834-4865-abb8-8e81da0a6e34/print/ |
| us-116-S1790 | 116 | S. 1790 | National Defense Authorization Act for Fiscal Year 2020 | AI and chip exports | 2019-06-11 | 1119 | defense, spending or budget bill | yes | 584 | 1629 | 1975 | 14 | 2019 Q1 | 2020 Q4 | 20 | https://www.congress.gov/bill/116th-congress/senate-bill/1790 | https://lda.gov/filings/public/filing/b821b65f-724b-4a70-a734-22ad7f77fa0c/print/ |
