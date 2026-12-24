# Late trade reports by member

Table `late-ai-stock-reports-by-member` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One sitting member with at least one such trade.

Note: Share is of all the member’s trades in member-ai-trades.

- Rows: 40
- CSV: [late-ai-stock-reports-by-member.csv](late-ai-stock-reports-by-member.csv)
- Key: `bioguide`
- Shown on the site at: `#/analysis/late-ai-stock-reports`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| bioguide | members | bioguide | 40 | 0 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| bioguide | id | Congressional Bioguide ID of the member who filed. |
| member_key | id | Member key used in this site’s addresses. |
| member | string | Member who filed the reports. |
| chamber | string | Current chamber on this site’s roster. |
| party | string | Party on this site’s roster. |
| state | string | State on this site’s roster. |
| late_trades | integer | Trades first reported more than 45 days after the trade. |
| all_trades | integer | All the member’s trades in member-ai-trades. |
| late_share_pct | number | Late trades as a percentage of all trades. |
| longest_days | integer | Most days from a trade to its first report. |
| over_a_year | integer | Trades first reported more than 365 days after the trade. |
| spouse_or_child | integer | Late trades whose report gives a spouse or dependent child as owner. |
| reports | integer | Reports with at least one late trade. |
| latest_late_report | date | Filing date of the latest report with a late trade. |
| cannot_be_told | integer | Further trades for which the first report cannot be told. |

## Rows

All 40 rows.

| bioguide | member_key | member | chamber | party | state | late_trades | all_trades | late_share_pct | longest_days | over_a_year | spouse_or_child | reports | latest_late_report | cannot_be_told |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| M001208 | mcbath | Lucy McBath | House | D | GA | 524 | 541 | 96.9 | 2678 | 339 | 435 | 1 | 2026-12-22 | 0 |
| M001136 | mcclain | Lisa C. McClain | House | R | MI | 66 | 143 | 46.2 | 520 | 8 | 66 | 2 | 2025-10-23 | 0 |
| H001094 | hoyle | Val T. Hoyle | House | D | OR | 49 | 67 | 73.1 | 318 | 0 | 49 | 1 | 2025-09-12 | 0 |
| L000595 | letlow | Julia Letlow | House | R | LA | 36 | 45 | 80.0 | 447 | 14 | 0 | 1 | 2026-01-13 | 0 |
| A000383 | armstrong | Alan Armstrong | Senate | R | OK | 30 | 30 | 100.0 | 116 | 0 | 0 | 1 | 2026-07-21 | 0 |
| H001096 | hageman | Harriet M. Hageman | House | R | WY | 22 | 27 | 81.5 | 237 | 0 | 22 | 1 | 2026-11-23 | 0 |
| L000601 | landsman | Greg Landsman | House | D | OH | 21 | 39 | 53.8 | 580 | 10 | 7 | 1 | 2024-08-14 | 0 |
| M001157 | mccaul | Michael T. McCaul | House | R | TX | 18 | 555 | 3.2 | 549 | 6 | 18 | 4 | 2026-10-14 | 4 |
| J000307 | james | John James | House | R | MI | 17 | 35 | 48.6 | 297 | 0 | 0 | 1 | 2024-09-02 | 0 |
| R000619 | rulli | Michael A. Rulli | House | R | OH | 14 | 28 | 50.0 | 570 | 6 | 0 | 1 | 2026-08-07 | 0 |
| B001319 | britt | Katie Boyd Britt | Senate | R | AL | 12 | 12 | 100.0 | 287 | 0 | 12 | 1 | 2026-01-26 | 0 |
| T000486 | torres-ny | Ritchie Torres | House | D | NY | 11 | 20 | 55.0 | 328 | 0 | 0 | 1 | 2025-08-20 | 0 |
| M000871 | mann | Tracey Mann | House | R | KS | 10 | 10 | 100.0 | 723 | 10 | 10 | 1 | 2026-08-13 | 0 |
| D000032 | donalds | Byron Donalds | House | R | FL | 9 | 17 | 52.9 | 492 | 8 | 4 | 1 | 2024-11-08 | 0 |
| N000189 | newhouse | Dan Newhouse | House | R | WA | 9 | 40 | 22.5 | 570 | 6 | 0 | 1 | 2023-05-26 | 0 |
| C001055 | case | Ed Case | House | D | HI | 7 | 11 | 63.6 | 690 | 4 | 7 | 1 | 2026-04-06 | 0 |
| J000309 | jackson | Jonathan L. Jackson | House | D | IL | 7 | 49 | 14.3 | 175 | 0 | 7 | 1 | 2025-08-25 | 0 |
| M001204 | meuser | Daniel Meuser | House | R | PA | 7 | 25 | 28.0 | 371 | 1 | 7 | 2 | 2025-08-20 | 0 |
| M001217 | moskowitz | Jared Moskowitz | House | D | FL | 7 | 90 | 7.8 | 404 | 3 | 0 | 1 | 2024-08-21 | 0 |
| C001123 | cisneros | Gilbert Ray Cisneros, Jr. | House | D | CA | 5 | 154 | 3.2 | 49 | 0 | 0 | 1 | 2026-09-04 | 0 |
| C001114 | curtis | John R. Curtis | Senate | R | UT | 4 | 24 | 16.7 | 47 | 0 | 0 | 1 | 2023-08-07 | 0 |
| F000472 | franklin | Scott Franklin | House | R | FL | 4 | 24 | 16.7 | 520 | 1 | 3 | 1 | 2025-07-03 | 0 |
| W000816 | williams-tx | Roger Williams | House | R | TX | 4 | 4 | 100.0 | 1930 | 4 | 4 | 1 | 2024-06-12 | 0 |
| A000372 | allen | Rick W. Allen | House | R | GA | 3 | 10 | 30.0 | 1444 | 3 | 1 | 1 | 2023-08-10 | 0 |
| B001325 | biggs-sc | Sheri Biggs | House | R | SC | 3 | 3 | 100.0 | 201 | 0 | 3 | 1 | 2025-10-05 | 0 |
| C001120 | crenshaw | Dan Crenshaw | House | R | TX | 2 | 6 | 33.3 | 79 | 0 | 0 | 1 | 2026-07-16 | 0 |
| D000617 | delbene | Suzan K. DelBene | House | D | WA | 2 | 6 | 33.3 | 288 | 0 | 2 | 1 | 2023-06-14 | 0 |
| E000296 | evans | Dwight Evans | House | D | PA | 2 | 15 | 13.3 | 155 | 0 | 0 | 1 | 2025-04-02 | 0 |
| G000599 | goldman-ny | Daniel S. Goldman | House | D | NY | 2 | 32 | 6.2 | 47 | 0 | 0 | 1 | 2023-04-17 | 0 |
| G000583 | gottheimer | Josh Gottheimer | House | D | NJ | 2 | 371 | 0.5 | 46 | 0 | 0 | 1 | 2023-05-19 | 0 |
| H000273 | hickenlooper | John W. Hickenlooper | Senate | D | CO | 2 | 4 | 50.0 | 384 | 1 | 2 | 1 | 2026-05-05 | 0 |
| M001218 | mccormick-ga | Richard McCormick | House | R | GA | 2 | 9 | 22.2 | 917 | 2 | 0 | 1 | 2025-09-17 | 0 |
| T000490 | taylor | David J. Taylor | House | R | OH | 2 | 78 | 2.6 | 46 | 0 | 0 | 1 | 2025-09-02 | 0 |
| W000798 | walberg | Tim Walberg | House | R | MI | 2 | 2 | 100.0 | 481 | 2 | 0 | 1 | 2026-06-03 | 0 |
| K000376 | kelly-pa | Mike Kelly | House | R | PA | 1 | 2 | 50.0 | 63 | 0 | 1 | 1 | 2024-06-14 | 0 |
| L000560 | larsen | Rick Larsen | House | D | WA | 1 | 3 | 33.3 | 869 | 1 | 0 | 1 | 2023-05-26 | 0 |
| M001196 | moulton | Seth Moulton | House | D | MA | 1 | 1 | 100.0 | 172 | 0 | 1 | 1 | 2023-01-27 | 0 |
| T000488 | thanedar | Shri Thanedar | House | D | MI | 1 | 24 | 4.2 | 216 | 0 | 0 | 1 | 2026-08-13 | 0 |
| W000829 | wied | Tony Wied | House | R | WI | 1 | 22 | 4.5 | 51 | 0 | 0 | 1 | 2026-07-24 | 0 |
| W000804 | wittman | Robert J. Wittman | House | R | VA | 1 | 6 | 16.7 | 109 | 0 | 0 | 1 | 2023-09-30 | 0 |
