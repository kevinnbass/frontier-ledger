# AI stock trades, Congress and officials

Table `ai-stock-trades-people` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One member of Congress or executive branch official whose reports were looked up, with trades in AI and chip companies since Jan. 20, 2025.

Note: Both groups are counted by one rule. Say “reported by” the person. A trade can belong to a spouse, a child or a trust. Only trades in trade reports are counted, for both groups. Those that stand only in an annual report have a column of their own. Amounts are ranges. Give the low and the high sum together. A blank count means that it cannot be told, not that there was no trade. A trade here is not a sign of wrongdoing.

- Rows: 569
- CSV: [ai-stock-trades-people.csv](ai-stock-trades-people.csv)
- Key: `person_key`
- Shown on the site at: `#/analysis/ai-stock-trades-congress-and-officials`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| member_key | members | member_key | 533 | 0 |
| official_key | officials-ai-trades-by-official | official_key | 36 | 0 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| person_key | id | Group and ID: member and the Congressional Bioguide ID, or official and the short key. |
| person_group | string | Congress or executive branch. Members are those in office on the roster of Nov. 26, 2026. Two people who left Congress reported such trades and have no row: Marjorie Taylor Greene 60, dated Jan. 21, 2025 to Oct. 24, 2025, and Markwayne Mullin 21, dated Feb. 3, 2025 to Feb. 4, 2026. The Senate confirmed Mullin as Secretary of Homeland Security on March 23, 2026. That department was not looked up. |
| name | string | Person who filed the reports. |
| seat | string | For a member, chamber, state and party on this site’s roster. For an official, the post when the report was filed, in shortened words. Tulsi Gabbard held hers before Walter J. Clayton. |
| chamber | string | House or Senate. Blank for officials. |
| party | string | Party of a member. Blank for officials. |
| state | string | State of a member. Blank for officials. |
| member_key | id | Member key used in this site’s addresses. Blank for officials. |
| official_key | id | Key of the official in officials-ai-trades-by-official. Blank for members. |
| result | string | Trades found, none in the reports read, or cannot be told. It cannot be told if no report opens, or if a member without a trade here has a report that was not read. |
| with_trade | integer | 1 if at least one trade is counted, else 0. |
| trades | integer | Trades counted. A trade is one line on a trade report, in one of the 33 companies of member-ai-trades-by-company, dated Jan. 20, 2025 or later. Shares, options and bonds count. Funds that hold the shares do not. A trade in two reports counts once. A trade report is the periodic transaction report of a member, or OGE Form 278-T of an official. |
| only_in_annual_report | integer | Further trades that stand in no trade report of the person, only in the annual report. They are in no other number of this table. The President’s annual report was signed 185 days or more after each of them. Members’ annual reports were not searched in full. The reports for 2025 of 15 House members among the first twenty rows were opened as a sample. One, by David J. Taylor, lists 17 trades that stand in none of the member’s trade reports, the others none. Blank for all other members. |
| annual_note | string | The same number in words, for the page. |
| purchases | integer | Trades reported as purchases. |
| sales | integer | Trades reported as sales, partial sales included. |
| kind_not_legible | integer | Trades whose kind cannot be read on a scanned page. |
| shares | integer | Trades in shares. |
| options | integer | Trades in options on shares. |
| bonds | integer | Trades in bonds or notes of these companies. |
| other_or_not_stated | integer | Trades for which the form gives another kind of asset or none. |
| total_low_usd | usd | Sum of the low ends of the ranges of all trades, purchases and sales together. Blank without a trade. |
| total_high_usd | usd | Sum of the high ends of the same ranges. The true sum lies between the two. |
| total_high_words | string | The same high sum in words, for the page. |
| amounts_not_legible | integer | Trades whose amount cannot be read on a scanned page. They are in no sum. |
| first_trade | date | Earliest trade counted. |
| last_trade | date | Latest trade counted. |
| last_trade_words | string | The latest day in words, for the page. Blank if all trades are of one day. |
| late_trades | integer | Trades whose first trade report came more than 45 days after the trade. The day of the report is the filing day for a member, as the House or the Senate lists it, and the signing day for an official. |
| late_by_receipt | integer | The same number counted to the day that the ethics office stamped on the report as received. Only the President’s reports carry such a stamp. Blank for all others. |
| late_note | string | A filing extension, if the form prints one. The report of Doug Burgum says “Filer received a 75 day filing extension.” |
| reports_with_trades | integer | Reports in which the counted trades stand. |
| largest_report_trades | integer | Counted trades in the report with the most of them. |
| largest_report_url | url | Official address of that report. Senate links open after accepting the terms on the Senate’s page. |
| reports_not_read | integer | For a member, reports filed since Jan. 20, 2025 that were not read, all of them scanned Senate reports. For an official, reports given out only on request. |
| reports_read_to | date | Last filing day read for a member’s chamber, or the day the index of officials’ reports was read. |

## Rows

First 20 of 569 rows. The whole table is the CSV.

| person_key | person_group | name | seat | chamber | party | state | member_key | official_key | result | with_trade | trades | only_in_annual_report | annual_note | purchases | sales | kind_not_legible | shares | options | bonds | other_or_not_stated | total_low_usd | total_high_usd | total_high_words | amounts_not_legible | first_trade | last_trade | last_trade_words | late_trades | late_by_receipt | late_note | reports_with_trades | largest_report_trades | largest_report_url | reports_not_read | reports_read_to |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| member:K000389 | Congress | Ro Khanna | House, California, Democrat | House | Democrat | CA | khanna |  | trades found | 1 | 790 |  |  | 399 | 390 | 1 | 704 | 64 | 8 | 14 | 3885789 | 18825000 | at most $18,825,000 | 1 | 2025-01-22 | 2026-11-23 | to Nov. 23, 2026 | 0 |  |  | 23 | 93 | https://disclosures-clerk.house.gov/public_disc/ptr-pdfs/2025/8220906.pdf | 0 | 2026-12-22 |
| official:trump | Executive branch | Donald J. Trump | President |  |  |  |  | trump | trades found | 1 | 754 | 1140 | 1,140 more only in an annual report | 482 | 272 | 0 | 719 | 0 | 35 | 0 | 134127754 | 521230000 | at most $521,230,000 | 0 | 2025-02-10 | 2026-09-24 | to Sept. 24, 2026 | 562 | 632 |  | 15 | 281 | https://extapps2.oge.gov/201/Presiden.nsf/PAS+Index/405E4EC4E27BE8D185258DF7002DD1C0/$FILE/Trump%2C%20Donald%20J.-05.08.2026-278T(2).pdf | 0 | 2026-12-23 |
| member:M001208 | Congress | Lucy McBath | House, Georgia, Democrat | House | Democrat | GA | mcbath |  | trades found | 1 | 337 | 0 |  | 179 | 158 | 0 | 337 | 0 | 0 | 0 | 337337 | 5055000 | at most $5,055,000 | 0 | 2025-01-24 | 2026-11-30 | to Nov. 30, 2026 | 320 |  |  | 1 | 337 | https://disclosures-clerk.house.gov/public_disc/ptr-pdfs/2026/20035402.pdf | 0 | 2026-12-22 |
| member:M001157 | Congress | Michael T. McCaul | House, Texas, Republican | House | Republican | TX | mccaul |  | trades found | 1 | 195 |  |  | 55 | 140 | 0 | 89 | 0 | 0 | 106 | 5575195 | 14350000 | at most $14,350,000 | 0 | 2025-01-21 | 2026-08-28 | to Aug. 28, 2026 | 8 |  |  | 17 | 35 | https://disclosures-clerk.house.gov/public_disc/ptr-pdfs/2025/8221173.pdf | 0 | 2026-12-22 |
| member:F000110 | Congress | Cleo Fields | House, Louisiana, Democrat | House | Democrat | LA | fields |  | trades found | 1 | 192 | 0 |  | 188 | 4 | 0 | 192 | 0 | 0 | 0 | 11449192 | 30110000 | at most $30,110,000 | 0 | 2025-02-05 | 2026-10-09 | to Oct. 9, 2026 | 0 |  |  | 22 | 45 | https://disclosures-clerk.house.gov/public_disc/ptr-pdfs/2025/20030803.pdf | 0 | 2026-12-22 |
| member:C001123 | Congress | Gilbert Ray Cisneros, Jr. | House, California, Democrat | House | Democrat | CA | cisneros |  | trades found | 1 | 153 | 0 |  | 94 | 59 | 0 | 152 | 1 | 0 | 0 | 700153 | 3575000 | at most $3,575,000 | 0 | 2025-01-24 | 2026-11-20 | to Nov. 20, 2026 | 5 |  |  | 21 | 22 | https://disclosures-clerk.house.gov/public_disc/ptr-pdfs/2025/20033619.pdf | 0 | 2026-12-22 |
| member:M001136 | Congress | Lisa C. McClain | House, Michigan, Republican | House | Republican | MI | mcclain |  | trades found | 1 | 117 | 0 |  | 54 | 63 | 0 | 116 | 0 | 0 | 1 | 813117 | 3270000 | at most $3,270,000 | 0 | 2025-01-22 | 2026-09-30 | to Sept. 30, 2026 | 40 |  |  | 7 | 51 | https://disclosures-clerk.house.gov/public_disc/ptr-pdfs/2025/20033446.pdf | 0 | 2026-12-22 |
| member:G000583 | Congress | Josh Gottheimer | House, New Jersey, Democrat | House | Democrat | NJ | gottheimer |  | trades found | 1 | 100 | 0 |  | 44 | 56 | 0 | 75 | 25 | 0 | 0 | 11702100 | 39480000 | at most $39,480,000 | 0 | 2025-01-21 | 2026-11-11 | to Nov. 11, 2026 | 0 |  |  | 17 | 19 | https://disclosures-clerk.house.gov/public_disc/ptr-pdfs/2025/20027901.pdf | 0 | 2026-12-22 |
| member:B001327 | Congress | Robert P. Bresnahan, Jr. | House, Pennsylvania, Republican | House | Republican | PA | bresnahan |  | trades found | 1 | 95 | 0 |  | 43 | 52 | 0 | 95 | 0 | 0 | 0 | 200095 | 1650000 | at most $1,650,000 | 0 | 2025-01-21 | 2025-06-23 | to June 23, 2025 | 0 |  |  | 13 | 17 | https://disclosures-clerk.house.gov/public_disc/ptr-pdfs/2025/20029034.pdf | 0 | 2026-12-22 |
| member:T000490 | Congress | David J. Taylor | House, Ohio, Republican | House | Republican | OH | taylor |  | trades found | 1 | 78 | 17 | 17 more only in an annual report | 40 | 38 | 0 | 78 | 0 | 0 | 0 | 176078 | 1415000 | at most $1,415,000 | 0 | 2025-03-27 | 2026-11-24 | to Nov. 24, 2026 | 2 |  |  | 23 | 11 | https://disclosures-clerk.house.gov/public_disc/ptr-pdfs/2026/20034138.pdf | 0 | 2026-12-22 |
| member:S001229 | Congress | Jefferson Shreve | House, Indiana, Republican | House | Republican | IN | shreve |  | trades found | 1 | 57 | 0 |  | 21 | 36 | 0 | 57 | 0 | 0 | 0 | 4620057 | 10350000 | at most $10,350,000 | 0 | 2025-02-24 | 2025-05-12 | to May 12, 2025 | 0 |  |  | 4 | 25 | https://disclosures-clerk.house.gov/public_disc/ptr-pdfs/2025/20030387.pdf | 0 | 2026-12-22 |
| member:M001217 | Congress | Jared Moskowitz | House, Florida, Democrat | House | Democrat | FL | moskowitz |  | trades found | 1 | 53 | 0 |  | 40 | 13 | 0 | 53 | 0 | 0 | 0 | 236053 | 1240000 | at most $1,240,000 | 0 | 2025-03-10 | 2026-11-27 | to Nov. 27, 2026 | 0 |  |  | 7 | 13 | https://disclosures-clerk.house.gov/public_disc/ptr-pdfs/2026/20037985.pdf | 0 | 2026-12-22 |
| member:B001236 | Congress | John Boozman | Senate, Arkansas, Republican | Senate | Republican | AR | boozman |  | trades found | 1 | 50 |  |  | 35 | 15 | 0 | 50 | 0 | 0 | 0 | 50050 | 750000 | at most $750,000 | 0 | 2025-02-04 | 2026-05-15 | to May 15, 2026 | 0 |  |  | 24 | 6 | https://efdsearch.senate.gov/search/view/ptr/4b5c15fa-74ca-4e12-a0c4-3dd9ef5124b7/ | 0 | 2026-09-09 |
| member:H001094 | Congress | Val T. Hoyle | House, Oregon, Democrat | House | Democrat | OR | hoyle |  | trades found | 1 | 43 | 0 |  | 18 | 25 | 0 | 43 | 0 | 0 | 0 | 176043 | 940000 | at most $940,000 | 0 | 2025-01-24 | 2025-09-23 | to Sept. 23, 2025 | 25 |  |  | 2 | 25 | https://disclosures-clerk.house.gov/public_disc/ptr-pdfs/2025/20032070.pdf | 0 | 2026-12-22 |
| member:J000310 | Congress | Julie Johnson | House, Texas, Democrat | House | Democrat | TX | johnson-tx |  | trades found | 1 | 37 | 0 |  | 5 | 32 | 0 | 37 | 0 | 0 | 0 | 107037 | 730000 | at most $730,000 | 0 | 2025-01-28 | 2025-12-18 | to Dec. 18, 2025 | 0 |  |  | 10 | 17 | https://disclosures-clerk.house.gov/public_disc/ptr-pdfs/2025/20030296.pdf | 0 | 2026-12-22 |
| member:S000168 | Congress | Maria Elvira Salazar | House, Florida, Republican | House | Republican | FL | salazar |  | trades found | 1 | 36 | 0 |  | 25 | 11 | 0 | 36 | 0 | 0 | 0 | 134036 | 785000 | at most $785,000 | 0 | 2026-04-06 | 2026-11-30 | to Nov. 30, 2026 | 0 |  |  | 7 | 11 | https://disclosures-clerk.house.gov/public_disc/ptr-pdfs/2026/20035562.pdf | 0 | 2026-12-22 |
| member:J000309 | Congress | Jonathan L. Jackson | House, Illinois, Democrat | House | Democrat | IL | jackson |  | trades found | 1 | 31 | 0 |  | 13 | 18 | 0 | 31 | 0 | 0 | 0 | 290031 | 1000000 | at most $1,000,000 | 0 | 2025-03-03 | 2026-11-02 | to Nov. 2, 2026 | 7 |  |  | 14 | 8 | https://disclosures-clerk.house.gov/public_disc/ptr-pdfs/2025/20030860.pdf | 0 | 2026-12-22 |
| member:L000595 | Congress | Julia Letlow | House, Louisiana, Republican | House | Republican | LA | letlow |  | trades found | 1 | 31 | 0 |  | 15 | 16 | 0 | 31 | 0 | 0 | 0 | 31031 | 465000 | at most $465,000 | 0 | 2025-01-24 | 2026-02-12 | to Feb. 12, 2026 | 22 |  |  | 2 | 23 | https://disclosures-clerk.house.gov/public_disc/ptr-pdfs/2026/20030977.pdf | 0 | 2026-12-22 |
| member:A000383 | Congress | Alan Armstrong | Senate, Oklahoma, Republican | Senate | Republican | OK | armstrong |  | trades found | 1 | 30 |  |  | 29 | 1 | 0 | 30 | 0 | 0 | 0 | 566030 | 1540000 | at most $1,540,000 | 0 | 2026-03-27 | 2026-03-31 | to March 31, 2026 | 30 |  |  | 1 | 30 | https://efdsearch.senate.gov/search/view/ptr/fda235b3-bad7-4637-8fa1-053f354d929c/ | 0 | 2026-09-09 |
| member:W000821 | Congress | Bruce Westerman | House, Arkansas, Republican | House | Republican | AR | westerman |  | trades found | 1 | 28 | 0 |  | 12 | 16 | 0 | 28 | 0 | 0 | 0 | 140028 | 700000 | at most $700,000 | 0 | 2025-03-03 | 2025-04-21 | to April 21, 2025 | 0 |  |  | 2 | 17 | https://disclosures-clerk.house.gov/public_disc/ptr-pdfs/2025/20030146.pdf | 0 | 2026-12-22 |
