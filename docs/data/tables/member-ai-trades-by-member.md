# Reported trades by member

Table `member-ai-trades-by-member` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One sitting member who reported a trade in a listed AI or chip company.

Note: Counts of lines, not of money. A member who is absent may have reports that were not read. See member-trade-reports-not-read.

- Rows: 103
- CSV: [member-ai-trades-by-member.csv](member-ai-trades-by-member.csv)
- Key: `bioguide`
- Shown on the site at: `#/analysis/member-ai-trades`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| bioguide | members | bioguide | 103 | 0 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| bioguide | id | Congressional Bioguide ID of the member who filed. |
| member_key | id | Member key used in this site’s addresses. |
| member | string | Member who filed the report. The owner column says whose trade it was. |
| chamber | string | Current chamber on this site’s roster. |
| party | string | Party on this site’s roster. |
| state | string | State on this site’s roster. |
| trades | integer | Reported trades in the listed companies. A trade is one line in a report, whatever its amount. |
| companies | integer | Number of listed companies in those trades. |
| company_names | list | Company names separated by semicolons, most trades first. |
| first_trade | date | Earliest trade date in the member’s rows. |
| last_trade | date | Latest trade date in the member’s rows. |
| purchases | integer | Trades reported as purchases. |
| sales | integer | Trades reported as full or partial sales. |
| exchanges | integer | Trades reported as exchanges. |
| owner_self | integer | Trades whose report gives the filer. |
| owner_spouse | integer | Trades whose report gives a spouse. |
| owner_dependent_child | integer | Trades whose report gives a dependent child. |
| owner_joint | integer | Trades whose report gives joint ownership. |
| owner_trust | integer | Trades whose report gives no owner code and an account line naming a trust. |
| owner_not_stated | integer | Trades whose report gives no owner and no trust. |
| reports | integer | Reports with at least one counted trade. |
| kind_not_legible | integer | Trades whose page shows no mark for purchase, sale or exchange. |

## Rows

All 103 rows.

| bioguide | member_key | member | chamber | party | state | trades | companies | company_names | first_trade | last_trade | purchases | sales | exchanges | owner_self | owner_spouse | owner_dependent_child | owner_joint | owner_trust | owner_not_stated | reports | kind_not_legible |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| K000389 | khanna | Ro Khanna | House | D | CA | 1415 | 29 | Micron; Alphabet; Microsoft; Amazon; Salesforce; Broadcom; Apple; Nvidia; Tesla; Meta; Oracle; IBM; Qualcomm; Intel; AMD; Applied Materials; Palantir; Lam Research; Arista; Dell; KLA; Super Micro; TSMC; Vertiv; ASML; Snowflake; Arm; CoreWeave; Anthropic | 2022-12-05 | 2026-11-23 | 711 | 703 | 0 | 0 | 687 | 728 | 0 | 0 | 0 | 48 | 1 |
| M001157 | mccaul | Michael T. McCaul | House | R | TX | 555 | 15 | Alphabet; Meta; Amazon; Microsoft; ASML; Arista; Nvidia; TSMC; Intel; Apple; IBM; Broadcom; AMD; Oracle; Dell | 2022-12-02 | 2026-08-28 | 174 | 375 | 6 | 0 | 381 | 174 | 0 | 0 | 0 | 43 | 0 |
| M001208 | mcbath | Lucy McBath | House | D | GA | 541 | 28 | Alphabet; Amazon; Nvidia; Apple; Meta; Microsoft; Micron; Broadcom; Lam Research; Applied Materials; AMD; Intel; TSMC; Oracle; Arista; KLA; Tesla; Salesforce; ASML; Dell; Qualcomm; Palantir; SpaceX; Vertiv; IBM; CoreWeave; Anthropic; Snowflake | 2019-08-23 | 2026-11-30 | 314 | 227 | 0 | 0 | 448 | 0 | 0 | 0 | 93 | 1 | 0 |
| G000583 | gottheimer | Josh Gottheimer | House | D | NJ | 371 | 19 | Microsoft; Tesla; Apple; Alphabet; Nvidia; AMD; Meta; Salesforce; Broadcom; IBM; Oracle; TSMC; ASML; Lam Research; Arista; Vertiv; Applied Materials; Snowflake; Micron | 2023-01-04 | 2026-11-11 | 164 | 207 | 0 | 0 | 0 | 0 | 371 | 0 | 0 | 41 | 0 |
| F000110 | fields | Cleo Fields | House | D | LA | 192 | 17 | Nvidia; Alphabet; Apple; Microsoft; Amazon; TSMC; Meta; Broadcom; Palantir; AMD; CoreWeave; Oracle; Arm; Intel; Lam Research; Micron; Qualcomm | 2025-02-05 | 2026-10-09 | 188 | 4 | 0 | 0 | 0 | 0 | 0 | 0 | 192 | 22 | 0 |
| C001123 | cisneros | Gilbert Ray Cisneros, Jr. | House | D | CA | 154 | 24 | Microsoft; Nvidia; Amazon; Palantir; AMD; IBM; Tesla; Broadcom; Arista; Oracle; TSMC; Meta; Micron; Vertiv; Alphabet; ASML; Apple; Intel; KLA; Super Micro; Dell; Lam Research; Snowflake; SpaceX | 2025-01-13 | 2026-11-20 | 94 | 60 | 0 | 0 | 0 | 0 | 0 | 154 | 0 | 21 | 0 |
| M001136 | mcclain | Lisa C. McClain | House | R | MI | 143 | 22 | Nvidia; TSMC; Alphabet; Palantir; ASML; Apple; Microsoft; Tesla; Amazon; AMD; Broadcom; Meta; Dell; Salesforce; Vertiv; Arista; Oracle; Applied Materials; IBM; Micron; SpaceX; xAI | 2024-03-11 | 2026-09-30 | 75 | 68 | 0 | 0 | 143 | 0 | 0 | 0 | 0 | 7 | 0 |
| B001327 | bresnahan | Robert P. Bresnahan, Jr. | House | R | PA | 102 | 23 | Nvidia; Intel; Tesla; Microsoft; Meta; Alphabet; Broadcom; Snowflake; Arista; Oracle; Palantir; AMD; Amazon; IBM; Super Micro; Lam Research; Salesforce; Apple; Applied Materials; Dell; Micron; Qualcomm; TSMC | 2025-01-13 | 2025-06-23 | 44 | 58 | 0 | 0 | 0 | 0 | 6 | 0 | 96 | 13 | 0 |
| M001217 | moskowitz | Jared Moskowitz | House | D | FL | 90 | 17 | Broadcom; Amazon; Nvidia; Oracle; Alphabet; Applied Materials; Meta; ASML; Intel; Microsoft; SpaceX; Anthropic; Dell; Qualcomm; TSMC; Apple; Salesforce | 2023-02-13 | 2026-11-27 | 73 | 17 | 0 | 0 | 0 | 46 | 0 | 0 | 44 | 13 | 0 |
| T000490 | taylor | David J. Taylor | House | R | OH | 78 | 8 | Lam Research; Alphabet; Broadcom; Microsoft; Salesforce; Apple; Amazon; IBM | 2025-03-27 | 2026-11-24 | 40 | 38 | 0 | 0 | 0 | 0 | 0 | 77 | 1 | 23 | 0 |
| H001094 | hoyle | Val T. Hoyle | House | D | OR | 67 | 19 | Alphabet; Amazon; Nvidia; Arista; Microsoft; KLA; Apple; Broadcom; Lam Research; Meta; Oracle; Qualcomm; TSMC; ASML; Micron; Salesforce; CoreWeave; Tesla; Vertiv | 2024-10-29 | 2025-09-23 | 42 | 25 | 0 | 0 | 67 | 0 | 0 | 0 | 0 | 2 | 0 |
| T000278 | tuberville | Tommy Tuberville | Senate | R | AL | 62 | 15 | Qualcomm; Apple; Intel; Microsoft; Tesla; Applied Materials; Alphabet; Meta; ASML; Arista; Broadcom; KLA; Nvidia; Oracle; TSMC | 2022-12-01 | 2025-12-17 | 19 | 43 | 0 | 5 | 0 | 0 | 57 | 0 | 0 | 18 | 0 |
| S001229 | shreve | Jefferson Shreve | House | R | IN | 57 | 20 | AMD; Applied Materials; Nvidia; Oracle; Apple; Broadcom; Lam Research; Microsoft; Arista; Meta; Salesforce; Alphabet; Intel; Qualcomm; Amazon; IBM; Micron; Palantir; Snowflake; Tesla | 2025-02-24 | 2025-05-12 | 21 | 36 | 0 | 0 | 0 | 0 | 0 | 57 | 0 | 4 | 0 |
| B001236 | boozman | John Boozman | Senate | R | AR | 53 | 16 | Microsoft; Micron; Meta; Nvidia; Amazon; Applied Materials; Alphabet; Broadcom; Lam Research; Salesforce; Apple; Arista; Oracle; Super Micro; AMD; Palantir | 2024-12-23 | 2026-05-15 | 37 | 16 | 0 | 0 | 0 | 0 | 53 | 0 | 0 | 26 | 0 |
| J000309 | jackson | Jonathan L. Jackson | House | D | IL | 49 | 15 | Amazon; IBM; Meta; ASML; Lam Research; Salesforce; Microsoft; Alphabet; Applied Materials; Arm; Intel; Nvidia; Palantir; Apple; Broadcom | 2023-04-14 | 2026-11-02 | 24 | 25 | 0 | 0 | 14 | 0 | 30 | 0 | 5 | 25 | 0 |
| L000595 | letlow | Julia Letlow | House | R | LA | 45 | 13 | Microsoft; Salesforce; Apple; Meta; Broadcom; Micron; TSMC; Amazon; AMD; IBM; Nvidia; Alphabet; Intel | 2024-10-23 | 2026-02-12 | 26 | 19 | 0 | 0 | 0 | 0 | 0 | 0 | 45 | 2 | 0 |
| J000310 | johnson-tx | Julie Johnson | House | D | TX | 40 | 19 | Alphabet; Microsoft; Palantir; IBM; Apple; Arista; Super Micro; Tesla; ASML; Amazon; Broadcom; Dell; Lam Research; Meta; Micron; Nvidia; Oracle; Salesforce; TSMC | 2025-01-15 | 2025-12-18 | 7 | 33 | 0 | 0 | 0 | 0 | 40 | 0 | 0 | 10 | 0 |
| N000189 | newhouse | Dan Newhouse | House | R | WA | 40 | 15 | Nvidia; Broadcom; Alphabet; AMD; Apple; Applied Materials; Microsoft; Salesforce; Amazon; Tesla; Arista; Dell; Micron; Qualcomm; Vertiv | 2021-11-02 | 2026-12-11 | 20 | 20 | 0 | 0 | 30 | 0 | 0 | 0 | 10 | 7 | 0 |
| C001047 | capito | Shelley Moore Capito | Senate | R | WV | 39 | 7 | Microsoft; Apple; Alphabet; Broadcom; Meta; IBM; Intel | 2023-06-12 | 2026-07-21 | 11 | 28 | 0 | 0 | 39 | 0 | 0 | 0 | 0 | 18 | 0 |
| L000601 | landsman | Greg Landsman | House | D | OH | 39 | 7 | Nvidia; Amazon; Microsoft; Alphabet; Apple; Salesforce; Arista | 2023-01-12 | 2025-03-27 | 12 | 27 | 0 | 0 | 15 | 0 | 24 | 0 | 0 | 5 | 0 |
| P000197 | pelosi | Nancy Pelosi | House | D | CA | 38 | 9 | Nvidia; Apple; Alphabet; Amazon; Intel; Broadcom; Microsoft; Tesla; Salesforce | 2022-12-20 | 2026-07-24 | 22 | 16 | 0 | 0 | 38 | 0 | 0 | 0 | 0 | 13 | 0 |
| S000168 | salazar | Maria Elvira Salazar | House | R | FL | 36 | 10 | IBM; Meta; Nvidia; Qualcomm; Microsoft; Salesforce; Snowflake; SpaceX; Amazon; Apple | 2026-04-06 | 2026-11-30 | 25 | 11 | 0 | 0 | 0 | 0 | 0 | 0 | 36 | 7 | 0 |
| J000307 | james | John James | House | R | MI | 35 | 15 | Alphabet; Nvidia; KLA; Lam Research; AMD; Amazon; Apple; Applied Materials; Broadcom; IBM; Meta; Micron; Microsoft; Anthropic; SpaceX | 2023-11-10 | 2026-11-19 | 18 | 17 | 0 | 0 | 2 | 0 | 0 | 33 | 0 | 4 | 0 |
| S001211 | stanton | Greg Stanton | House | D | AZ | 34 | 16 | Alphabet; AMD; Amazon; Apple; Applied Materials; Broadcom; IBM; Intel; Lam Research; Meta; Microsoft; Nvidia; Oracle; Qualcomm; Salesforce; Tesla | 2023-09-26 | 2023-10-24 | 17 | 17 | 0 | 0 | 34 | 0 | 0 | 0 | 0 | 1 | 0 |
| G000599 | goldman-ny | Daniel S. Goldman | House | D | NY | 32 | 13 | Tesla; Amazon; Apple; Arista; Microsoft; ASML; Alphabet; Nvidia; Salesforce; Snowflake; TSMC; Broadcom; Intel | 2023-01-31 | 2023-07-12 | 20 | 12 | 0 | 0 | 0 | 0 | 0 | 32 | 0 | 5 | 0 |
| A000383 | armstrong | Alan Armstrong | Senate | R | OK | 30 | 23 | ASML; Alphabet; Apple; Lam Research; Microsoft; Nvidia; Tesla; AMD; Amazon; Applied Materials; Arista; Broadcom; Dell; IBM; Intel; KLA; Meta; Micron; Oracle; Palantir; Qualcomm; Salesforce; Vertiv | 2026-03-27 | 2026-03-31 | 29 | 1 | 0 | 30 | 0 | 0 | 0 | 0 | 0 | 1 | 0 |
| K000375 | keating | William R. Keating | House | D | MA | 28 | 7 | Alphabet; Microsoft; Amazon; Meta; KLA; Lam Research; Qualcomm | 2023-02-13 | 2026-11-06 | 14 | 14 | 0 | 0 | 8 | 0 | 0 | 0 | 20 | 12 | 0 |
| R000619 | rulli | Michael A. Rulli | House | R | OH | 28 | 10 | Alphabet; Microsoft; Nvidia; Apple; Meta; Amazon; Palantir; KLA; Micron; Oracle | 2025-01-14 | 2026-11-04 | 13 | 15 | 0 | 0 | 0 | 0 | 0 | 0 | 28 | 5 | 0 |
| W000821 | westerman | Bruce Westerman | House | R | AR | 28 | 11 | ASML; Alphabet; Amazon; Apple; Broadcom; Microsoft; Meta; Nvidia; Oracle; Salesforce; TSMC | 2025-03-03 | 2025-04-21 | 12 | 16 | 0 | 0 | 0 | 0 | 0 | 0 | 28 | 2 | 0 |
| H001096 | hageman | Harriet M. Hageman | House | R | WY | 27 | 17 | Broadcom; Microsoft; Alphabet; Amazon; Nvidia; Oracle; Snowflake; TSMC; AMD; ASML; Apple; IBM; KLA; Micron; Palantir; Salesforce; Tesla | 2026-03-31 | 2026-10-14 | 13 | 14 | 0 | 0 | 27 | 0 | 0 | 0 | 0 | 1 | 0 |
| M001244 | moody | Ashley Moody | Senate | R | FL | 27 | 7 | Super Micro; Applied Materials; Nvidia; AMD; ASML; Micron; Dell | 2025-01-21 | 2025-03-25 | 9 | 18 | 0 | 27 | 0 | 0 | 0 | 0 | 0 | 3 | 0 |
| S000250 | sessions | Pete Sessions | House | R | TX | 27 | 9 | Nvidia; Microsoft; Apple; Alphabet; Amazon; IBM; Salesforce; Snowflake; Tesla | 2023-06-23 | 2026-10-27 | 11 | 16 | 0 | 0 | 21 | 0 | 0 | 0 | 6 | 16 | 0 |
| M001204 | meuser | Daniel Meuser | House | R | PA | 25 | 6 | Nvidia; Alphabet; Apple; Microsoft; Qualcomm; SpaceX | 2023-05-05 | 2026-10-27 | 1 | 24 | 0 | 0 | 20 | 5 | 0 | 0 | 0 | 14 | 0 |
| W000802 | whitehouse | Sheldon Whitehouse | Senate | D | RI | 25 | 8 | Nvidia; Apple; Lam Research; Intel; Micron; Microsoft; Oracle; Tesla | 2023-09-20 | 2026-08-13 | 2 | 23 | 0 | 16 | 9 | 0 | 0 | 0 | 0 | 11 | 0 |
| C001114 | curtis | John R. Curtis | Senate | R | UT | 24 | 11 | Microsoft; AMD; Nvidia; Alphabet; Amazon; Apple; Applied Materials; Lam Research; Meta; KLA; Salesforce | 2022-12-20 | 2023-12-04 | 1 | 23 | 0 | 0 | 0 | 0 | 24 | 0 | 0 | 6 | 0 |
| F000472 | franklin | Scott Franklin | House | R | FL | 24 | 4 | Apple; Alphabet; Microsoft; Amazon | 2023-02-15 | 2026-08-20 | 6 | 18 | 0 | 0 | 10 | 0 | 11 | 0 | 3 | 8 | 0 |
| T000488 | thanedar | Shri Thanedar | House | D | MI | 24 | 5 | Alphabet; Apple; Amazon; Microsoft; Tesla | 2022-08-01 | 2026-01-09 | 0 | 24 | 0 | 0 | 0 | 0 | 0 | 0 | 24 | 4 | 0 |
| M001239 | mcguire | John J. McGuire III | House | R | VA | 22 | 10 | Micron; Microsoft; Nvidia; Apple; Broadcom; Meta; Amazon; Applied Materials; Dell; SpaceX | 2025-06-30 | 2026-11-20 | 17 | 5 | 0 | 0 | 22 | 0 | 0 | 0 | 0 | 9 | 0 |
| W000829 | wied | Tony Wied | House | R | WI | 22 | 8 | Salesforce; Lam Research; AMD; Arista; Amazon; Broadcom; Microsoft; Micron | 2025-02-28 | 2026-11-09 | 7 | 15 | 0 | 0 | 0 | 0 | 22 | 0 | 0 | 10 | 0 |
| H001082 | hern | Kevin Hern | House | R | OK | 21 | 6 | Intel; Microsoft; ASML; Apple; Amazon; Salesforce | 2022-12-01 | 2026-12-15 | 3 | 18 | 0 | 0 | 0 | 2 | 19 | 0 | 0 | 11 | 0 |
| K000398 | kean | Thomas H. Kean, Jr. | House | R | NJ | 20 | 4 | Alphabet; Microsoft; Amazon; Oracle | 2023-12-14 | 2026-10-27 | 7 | 13 | 0 | 0 | 0 | 0 | 0 | 0 | 20 | 14 | 0 |
| T000486 | torres-ny | Ritchie Torres | House | D | NY | 20 | 10 | ASML; Broadcom; Alphabet; Meta; Microsoft; Oracle; Qualcomm; Salesforce; Apple; Nvidia | 2024-09-26 | 2025-07-11 | 10 | 10 | 0 | 0 | 0 | 0 | 0 | 0 | 20 | 1 | 0 |
| H001086 | harshbarger | Diana Harshbarger | House | R | TN | 19 | 9 | Alphabet; Meta; Microsoft; Oracle; Amazon; Apple; Broadcom; KLA; Qualcomm | 2022-11-29 | 2023-02-14 | 7 | 12 | 0 | 0 | 2 | 0 | 11 | 6 | 0 | 3 | 0 |
| D000032 | donalds | Byron Donalds | House | R | FL | 17 | 8 | Alphabet; Amazon; Arista; Broadcom; Lam Research; Meta; Microsoft; Nvidia | 2023-07-05 | 2025-08-07 | 17 | 0 | 0 | 0 | 12 | 0 | 0 | 0 | 5 | 3 | 0 |
| M001220 | mcgarvey | Morgan McGarvey | House | D | KY | 16 | 5 | Nvidia; Amazon; Apple; Tesla; Microsoft | 2023-02-07 | 2024-11-13 | 5 | 11 | 0 | 0 | 13 | 0 | 2 | 0 | 1 | 6 | 0 |
| D000399 | doggett | Lloyd Doggett | House | D | TX | 15 | 1 | IBM | 2022-12-13 | 2026-09-10 | 15 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 15 | 15 | 0 |
| E000296 | evans | Dwight Evans | House | D | PA | 15 | 9 | Intel; Alphabet; Amazon; Micron; Nvidia; IBM; Microsoft; Salesforce; Tesla | 2023-02-28 | 2026-06-10 | 7 | 8 | 0 | 0 | 0 | 0 | 0 | 0 | 15 | 9 | 0 |
| M001213 | moore-ut | Blake D. Moore | House | R | UT | 15 | 5 | Apple; Amazon; Meta; Microsoft; Alphabet | 2023-12-22 | 2024-01-19 | 1 | 14 | 0 | 0 | 0 | 0 | 0 | 0 | 15 | 1 | 0 |
| C001108 | comer | James Comer | House | R | KY | 13 | 9 | Amazon; Arista; Broadcom; Salesforce; Alphabet; Apple; Microsoft; Nvidia; Palantir | 2025-01-02 | 2025-07-03 | 10 | 3 | 0 | 0 | 0 | 0 | 0 | 0 | 13 | 3 | 0 |
| B001319 | britt | Katie Boyd Britt | Senate | R | AL | 12 | 5 | Amazon; Apple; Nvidia; Alphabet; Microsoft | 2025-04-14 | 2025-11-07 | 8 | 4 | 0 | 0 | 12 | 0 | 0 | 0 | 0 | 1 | 0 |
| C001055 | case | Ed Case | House | D | HI | 11 | 1 | Apple | 2024-05-16 | 2026-11-16 | 11 | 0 | 0 | 0 | 11 | 0 | 0 | 0 | 0 | 5 | 0 |
| S001198 | sullivan | Dan Sullivan | Senate | R | AK | 11 | 6 | Alphabet; Amazon; Lam Research; Microsoft; Apple; Meta | 2022-11-30 | 2023-08-22 | 4 | 7 | 0 | 0 | 0 | 0 | 11 | 0 | 0 | 4 | 0 |
| A000372 | allen | Rick W. Allen | House | R | GA | 10 | 6 | TSMC; Alphabet; Broadcom; AMD; Amazon; Microsoft | 2019-08-27 | 2026-08-12 | 10 | 0 | 0 | 0 | 8 | 0 | 0 | 0 | 2 | 5 | 0 |
| G000591 | guest | Michael Guest | House | R | MS | 10 | 7 | Amazon; Nvidia; Tesla; Apple; Arista; Microsoft; Oracle | 2023-08-07 | 2024-11-08 | 10 | 0 | 0 | 0 | 8 | 2 | 0 | 0 | 0 | 4 | 0 |
| K000383 | king | Angus S. King, Jr. | Senate | I | ME | 10 | 8 | Meta; Microsoft; AMD; Alphabet; Applied Materials; Arista; Nvidia; Vertiv | 2025-07-21 | 2026-02-13 | 8 | 2 | 0 | 0 | 10 | 0 | 0 | 0 | 0 | 2 | 0 |
| M000871 | mann | Tracey Mann | House | R | KS | 10 | 5 | Alphabet; Apple; Meta; Microsoft; Nvidia | 2024-08-20 | 2024-09-09 | 5 | 5 | 0 | 0 | 10 | 0 | 0 | 0 | 0 | 1 | 0 |
| M001236 | moore-nc | Tim Moore | House | R | NC | 10 | 4 | Intel; Apple; Super Micro; Nvidia | 2025-04-30 | 2026-03-24 | 6 | 4 | 0 | 0 | 0 | 0 | 0 | 0 | 10 | 6 | 0 |
| M001218 | mccormick-ga | Richard McCormick | House | R | GA | 9 | 2 | Microsoft; Apple | 2023-03-15 | 2026-07-30 | 6 | 3 | 0 | 0 | 0 | 0 | 0 | 0 | 9 | 5 | 0 |
| M001234 | morrison | Kelly Morrison | House | D | MN | 9 | 2 | Meta; Broadcom | 2025-03-21 | 2025-04-11 | 9 | 0 | 0 | 0 | 0 | 0 | 0 | 9 | 0 | 2 | 0 |
| S001201 | suozzi | Thomas R. Suozzi | House | D | NY | 8 | 4 | Nvidia; Apple; AMD; Palantir | 2024-03-04 | 2026-02-18 | 1 | 7 | 0 | 0 | 0 | 0 | 0 | 0 | 8 | 6 | 0 |
| V000139 | vanepps | Matt Van Epps | House | R | TN | 8 | 8 | Alphabet; Amazon; Apple; IBM; Intel; Meta; Microsoft; Nvidia | 2026-06-16 | 2026-06-16 | 0 | 8 | 0 | 0 | 0 | 0 | 0 | 0 | 8 | 1 | 0 |
| F000479 | fetterman | John Fetterman | Senate | D | PA | 7 | 5 | Alphabet; Microsoft; Amazon; Dell; Micron | 2025-05-15 | 2026-03-30 | 6 | 1 | 0 | 0 | 0 | 7 | 0 | 0 | 0 | 3 | 0 |
| C001120 | crenshaw | Dan Crenshaw | House | R | TX | 6 | 4 | Meta; Alphabet; Amazon; Apple | 2026-04-28 | 2026-06-01 | 1 | 5 | 0 | 0 | 0 | 0 | 0 | 0 | 6 | 1 | 0 |
| D000617 | delbene | Suzan K. DelBene | House | D | WA | 6 | 1 | Microsoft | 2022-08-30 | 2024-08-31 | 0 | 6 | 0 | 0 | 5 | 0 | 1 | 0 | 0 | 4 | 0 |
| D000624 | dingell | Debbie Dingell | House | D | MI | 6 | 3 | Apple; Alphabet; Meta | 2022-12-19 | 2025-11-24 | 0 | 6 | 0 | 0 | 0 | 0 | 0 | 6 | 0 | 3 | 0 |
| M000934 | moran-ks | Jerry Moran | Senate | R | KS | 6 | 1 | Alphabet | 2025-05-08 | 2026-06-23 | 3 | 3 | 0 | 4 | 2 | 0 | 0 | 0 | 0 | 4 | 0 |
| W000804 | wittman | Robert J. Wittman | House | R | VA | 6 | 5 | Microsoft; Alphabet; Amazon; Apple; Broadcom | 2023-02-03 | 2023-09-28 | 0 | 6 | 0 | 0 | 0 | 0 | 0 | 0 | 6 | 3 | 0 |
| F000468 | fletcher | Lizzie Fletcher | House | D | TX | 5 | 5 | Alphabet; Apple; KLA; Microsoft; Nvidia | 2026-04-08 | 2026-04-08 | 0 | 5 | 0 | 0 | 0 | 0 | 0 | 0 | 5 | 1 | 0 |
| G000581 | gonzalez | Vicente Gonzalez | House | D | TX | 5 | 2 | Tesla; Apple | 2025-03-04 | 2025-04-07 | 3 | 2 | 0 | 0 | 0 | 0 | 0 | 0 | 5 | 3 | 0 |
| L000397 | lofgren | Zoe Lofgren | House | D | CA | 5 | 5 | ASML; Amazon; Applied Materials; KLA; Qualcomm | 2023-05-25 | 2023-05-26 | 0 | 5 | 0 | 0 | 5 | 0 | 0 | 0 | 0 | 1 | 0 |
| H000273 | hickenlooper | John W. Hickenlooper | Senate | D | CO | 4 | 3 | Palantir; Amazon; Intel | 2023-04-28 | 2025-06-03 | 0 | 4 | 0 | 1 | 1 | 2 | 0 | 0 | 0 | 3 | 0 |
| L000597 | lee-fl | Laurel M. Lee | House | R | FL | 4 | 1 | Apple | 2024-07-05 | 2024-10-07 | 3 | 1 | 0 | 0 | 4 | 0 | 0 | 0 | 0 | 3 | 0 |
| R000305 | ross | Deborah K. Ross | House | D | NC | 4 | 1 | Microsoft | 2023-01-30 | 2024-04-17 | 0 | 4 | 0 | 0 | 0 | 0 | 4 | 0 | 0 | 3 | 0 |
| S000510 | smith | Adam Smith | House | D | WA | 4 | 4 | Alphabet; Apple; Microsoft; Tesla | 2025-08-08 | 2025-08-08 | 0 | 4 | 0 | 0 | 4 | 0 | 0 | 0 | 0 | 1 | 0 |
| W000816 | williams-tx | Roger Williams | House | R | TX | 4 | 3 | Nvidia; Alphabet; Meta | 2019-03-01 | 2022-06-30 | 3 | 1 | 0 | 0 | 4 | 0 | 0 | 0 | 0 | 1 | 0 |
| B001325 | biggs-sc | Sheri Biggs | House | R | SC | 3 | 3 | Apple; Microsoft; TSMC | 2025-03-18 | 2025-03-19 | 0 | 3 | 0 | 0 | 3 | 0 | 0 | 0 | 0 | 1 | 0 |
| L000560 | larsen | Rick Larsen | House | D | WA | 3 | 3 | Alphabet; Intel; Meta | 2021-01-07 | 2026-01-07 | 2 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 3 | 3 | 0 |
| R000612 | rose | John W. Rose | House | R | TN | 3 | 2 | Alphabet; Microsoft | 2025-06-03 | 2025-06-03 | 0 | 3 | 0 | 0 | 0 | 0 | 0 | 0 | 3 | 2 | 0 |
| A000379 | alford | Mark Alford | House | R | MO | 2 | 2 | Amazon; Apple | 2026-03-16 | 2026-03-16 | 0 | 2 | 0 | 0 | 0 | 0 | 0 | 0 | 2 | 1 | 0 |
| B001288 | booker | Cory A. Booker | Senate | D | NJ | 2 | 2 | Amazon; Nvidia | 2026-08-11 | 2026-08-11 | 0 | 2 | 0 | 0 | 2 | 0 | 0 | 0 | 0 | 1 | 0 |
| H001072 | hill | J. French Hill | House | R | AR | 2 | 1 | Intel | 2023-11-22 | 2025-06-23 | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 2 | 0 | 2 | 0 |
| J000305 | jacobs | Sara Jacobs | House | D | CA | 2 | 1 | Qualcomm | 2026-05-06 | 2026-05-07 | 0 | 2 | 0 | 0 | 0 | 0 | 0 | 2 | 0 | 1 | 0 |
| K000376 | kelly-pa | Mike Kelly | House | R | PA | 2 | 2 | Intel; Meta | 2024-04-12 | 2024-11-08 | 0 | 2 | 0 | 0 | 2 | 0 | 0 | 0 | 0 | 2 | 0 |
| M001188 | meng | Grace Meng | House | D | NY | 2 | 1 | Alphabet | 2026-11-20 | 2026-11-20 | 2 | 0 | 0 | 0 | 0 | 1 | 1 | 0 | 0 | 1 | 0 |
| S001185 | sewell | Terri A. Sewell | House | D | AL | 2 | 2 | Apple; Nvidia | 2025-04-10 | 2025-04-10 | 2 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 2 | 1 | 0 |
| T000480 | timmons | William R. Timmons IV | House | R | SC | 2 | 1 | SpaceX | 2026-06-15 | 2026-11-17 | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 2 | 2 | 0 |
| W000798 | walberg | Tim Walberg | House | R | MI | 2 | 2 | Amazon; Apple | 2025-02-07 | 2025-02-07 | 2 | 0 | 0 | 0 | 0 | 0 | 2 | 0 | 0 | 1 | 0 |
| W000830 | whitesides | George Whitesides | House | D | CA | 2 | 2 | Intel; Microsoft | 2025-03-24 | 2025-03-24 | 0 | 2 | 0 | 0 | 0 | 0 | 0 | 0 | 2 | 1 | 0 |
| B000668 | bentz | Cliff Bentz | House | R | OR | 1 | 1 | Intel | 2026-04-09 | 2026-04-09 | 0 | 1 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | 1 | 0 |
| B001316 | burlison | Eric Burlison | House | R | MO | 1 | 1 | Amazon | 2023-02-06 | 2023-02-06 | 0 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 1 | 0 |
| F000459 | fleischmann | Charles J. "Chuck" Fleischmann | House | R | TN | 1 | 1 | Snowflake | 2024-07-09 | 2024-07-09 | 1 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 1 | 0 |
| F000462 | frankel | Lois Frankel | House | D | FL | 1 | 1 | KLA | 2023-09-08 | 2023-09-08 | 0 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 1 | 0 |
| K000392 | kustoff | David Kustoff | House | R | TN | 1 | 1 | Nvidia | 2023-11-29 | 2023-11-29 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 1 | 0 |
| L000607 | liccardo | Sam T. Liccardo | House | D | CA | 1 | 1 | Nvidia | 2026-07-21 | 2026-07-21 | 0 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 1 | 0 |
| L000562 | lynch | Stephen F. Lynch | House | D | MA | 1 | 1 | Nvidia | 2024-05-22 | 2024-05-22 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 1 | 0 |
| M001199 | mast | Brian J. Mast | House | R | FL | 1 | 1 | Amazon | 2024-03-04 | 2024-03-04 | 1 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 1 | 0 |
| M001243 | mccormick | David McCormick | Senate | R | PA | 1 | 1 | Oracle | 2025-04-02 | 2025-04-02 | 0 | 1 | 0 | 1 | 0 | 0 | 0 | 0 | 0 | 1 | 0 |
| M001196 | moulton | Seth Moulton | House | D | MA | 1 | 1 | Amazon | 2022-08-08 | 2022-08-08 | 1 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | 1 | 0 |
| P000595 | peters-mi | Gary C. Peters | Senate | D | MI | 1 | 1 | Intel | 2025-12-12 | 2025-12-12 | 0 | 1 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | 1 | 0 |
| R000621 | randall | Emily Randall | House | D | WA | 1 | 1 | Alphabet | 2025-01-07 | 2025-01-07 | 0 | 1 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | 1 | 0 |
| S001150 | schiff | Adam B. Schiff | Senate | D | CA | 1 | 1 | Apple | 2025-09-22 | 2025-09-22 | 0 | 1 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | 1 | 0 |
| S001224 | self | Keith Self | House | R | TX | 1 | 1 | Nvidia | 2025-01-10 | 2025-01-10 | 1 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | 1 | 0 |
| W000779 | wyden | Ron Wyden | Senate | D | OR | 1 | 1 | Meta | 2022-11-11 | 2022-11-11 | 0 | 1 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | 1 | 0 |
