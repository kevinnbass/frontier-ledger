# AI stock trades by member and committee

Table `ai-stock-trades-by-seat` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One sitting member and one of the twelve committees they sat on since January 2023.

Note: A trade on a day with two seats stands in both rows. Do not add the rows of one member.

- Rows: 487
- CSV: [ai-stock-trades-by-seat.csv](ai-stock-trades-by-seat.csv)
- Key: `seat_key`
- Shown on the site at: `#/analysis/ai-stock-trades-by-committee`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| committee_code | ai-stock-trades-by-committee | group_key | 487 | 0 |
| bioguide | members | bioguide | 487 | 0 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| seat_key | id | Member and committee. |
| bioguide | id | Congressional Bioguide ID. |
| member_key | id | Member key used in this site’s addresses. |
| member | string | Member on this site’s roster. |
| party | string | Party on this site’s roster. |
| state | string | State on this site’s roster. |
| committee_code | id | Committee, as in ai-stock-trades-by-committee. |
| committee_chamber | string | Chamber of the committee. |
| committee | string | Name of the committee. |
| first_listed | date | Date of the first saved membership list since January 2023 that names the member. The seat can be older. |
| last_listed | date | Date of the last saved list that names the member. |
| congresses | list | Congresses in which the lists name the member. |
| listed_now | string | Yes if the latest saved list names the member. |
| trades_while_member | integer | Reported trades in listed AI and chip companies dated on a day the member held the seat. |
| companies | integer | Number of listed companies in those trades. |
| purchases | integer | Of those trades, purchases. |
| sales | integer | Of those trades, full or partial sales. |
| spouse_or_child | integer | Of those trades, with a spouse or dependent child as owner. |
| all_trades_since_2023 | integer | All the member’s reported trades in listed companies dated from Jan. 3, 2023. |

## Rows

All 487 rows.

| seat_key | bioguide | member_key | member | party | state | committee_code | committee_chamber | committee | first_listed | last_listed | congresses | listed_now | trades_while_member | companies | purchases | sales | spouse_or_child | all_trades_since_2023 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| K000389\|HSAS | K000389 | khanna | Ro Khanna | D | CA | HSAS | House | House Armed Services | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 1372 | 29 | 702 | 669 | 1372 | 1372 |
| K000389\|HSZS | K000389 | khanna | Ro Khanna | D | CA | HSZS | House | House Select Committee on China | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 1372 | 29 | 702 | 669 | 1372 | 1372 |
| M001157\|HSFA | M001157 | mccaul | Michael T. McCaul | R | TX | HSFA | House | House Foreign Affairs | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 535 | 15 | 166 | 363 | 535 | 535 |
| G000583\|HLIG | G000583 | gottheimer | Josh Gottheimer | D | NJ | HLIG | House | House Intelligence | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 371 | 19 | 164 | 207 | 0 | 371 |
| G000583\|HSBA | G000583 | gottheimer | Josh Gottheimer | D | NJ | HSBA | House | House Financial Services | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 371 | 19 | 164 | 207 | 0 | 371 |
| F000110\|HSBA | F000110 | fields | Cleo Fields | D | LA | HSBA | House | House Financial Services | 2025-01-21 | 2026-12-22 | 119 | yes | 192 | 17 | 188 | 4 | 0 | 192 |
| C001123\|HSAS | C001123 | cisneros | Gilbert Ray Cisneros, Jr. | D | CA | HSAS | House | House Armed Services | 2025-01-21 | 2026-12-22 | 119 | yes | 154 | 24 | 94 | 60 | 0 | 154 |
| M001136\|HSBA | M001136 | mcclain | Lisa C. McClain | R | MI | HSBA | House | House Financial Services | 2025-01-21 | 2026-12-22 | 119 | yes | 118 | 22 | 55 | 63 | 118 | 143 |
| M001217\|HSFA | M001217 | moskowitz | Jared Moskowitz | D | FL | HSFA | House | House Foreign Affairs | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 90 | 17 | 73 | 17 | 46 | 90 |
| T000278\|SSAS | T000278 | tuberville | Tommy Tuberville | R | AL | SSAS | Senate | Senate Armed Services | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 59 | 15 | 18 | 41 | 0 | 59 |
| S001229\|HSFA | S001229 | shreve | Jefferson Shreve | R | IN | HSFA | House | House Foreign Affairs | 2025-01-28 | 2026-07-12 | 119 | no | 57 | 20 | 21 | 36 | 0 | 57 |
| J000309\|HSFA | J000309 | jackson | Jonathan L. Jackson | D | IL | HSFA | House | House Foreign Affairs | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 49 | 15 | 24 | 25 | 14 | 49 |
| J000310\|HSFA | J000310 | johnson-tx | Julie Johnson | D | TX | HSFA | House | House Foreign Affairs | 2025-01-28 | 2026-12-22 | 119 | yes | 40 | 19 | 7 | 33 | 0 | 40 |
| C001047\|SSCM | C001047 | capito | Shelley Moore Capito | R | WV | SSCM | Senate | Senate Commerce, Science, and Transportation | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 39 | 7 | 11 | 28 | 39 | 39 |
| S000168\|HSBA | S000168 | salazar | Maria Elvira Salazar | R | FL | HSBA | House | House Financial Services | 2025-01-21 | 2026-12-22 | 119 | yes | 36 | 10 | 25 | 11 | 0 | 36 |
| S000168\|HSFA | S000168 | salazar | Maria Elvira Salazar | R | FL | HSFA | House | House Foreign Affairs | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 36 | 10 | 25 | 11 | 0 | 36 |
| S001211\|HSFA | S001211 | stanton | Greg Stanton | D | AZ | HSFA | House | House Foreign Affairs | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 34 | 16 | 17 | 17 | 34 | 34 |
| J000307\|HSFA | J000307 | james | John James | R | MI | HSFA | House | House Foreign Affairs | 2023-02-17 | 2024-12-17 | 118 | no | 33 | 13 | 16 | 17 | 0 | 35 |
| N000189\|HSZS | N000189 | newhouse | Dan Newhouse | R | WA | HSZS | House | House Select Committee on China | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 32 | 15 | 12 | 20 | 30 | 32 |
| K000375\|HSAS | K000375 | keating | William R. Keating | D | MA | HSAS | House | House Armed Services | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 28 | 7 | 14 | 14 | 8 | 28 |
| K000375\|HSFA | K000375 | keating | William R. Keating | D | MA | HSFA | House | House Foreign Affairs | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 28 | 7 | 14 | 14 | 8 | 28 |
| R000619\|HSIF | R000619 | rulli | Michael A. Rulli | R | OH | HSIF | House | House Energy and Commerce | 2025-01-21 | 2026-12-22 | 119 | yes | 28 | 10 | 13 | 15 | 0 | 28 |
| S000250\|HSBA | S000250 | sessions | Pete Sessions | R | TX | HSBA | House | House Financial Services | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 27 | 9 | 11 | 16 | 21 | 27 |
| M001136\|HSAS | M001136 | mcclain | Lisa C. McClain | R | MI | HSAS | House | House Armed Services | 2023-02-17 | 2024-12-17 | 118 | no | 25 | 13 | 20 | 5 | 25 | 143 |
| M001204\|HSBA | M001204 | meuser | Daniel Meuser | R | PA | HSBA | House | House Financial Services | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 25 | 6 | 1 | 24 | 25 | 25 |
| F000472\|HSSY | F000472 | franklin | Scott Franklin | R | FL | HSSY | House | House Science, Space, and Technology | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 24 | 4 | 6 | 18 | 10 | 24 |
| C001114\|HSIF | C001114 | curtis | John R. Curtis | R | UT | HSIF | House | House Energy and Commerce | 2023-02-17 | 2024-12-17 | 118 | no | 23 | 11 | 0 | 23 | 0 | 23 |
| M001239\|HSAS | M001239 | mcguire | John J. McGuire III | R | VA | HSAS | House | House Armed Services | 2025-01-21 | 2026-12-22 | 119 | yes | 22 | 10 | 17 | 5 | 22 | 22 |
| K000398\|HSFA | K000398 | kean | Thomas H. Kean, Jr. | R | NJ | HSFA | House | House Foreign Affairs | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 20 | 4 | 7 | 13 | 0 | 20 |
| T000486\|HSBA | T000486 | torres-ny | Ritchie Torres | D | NY | HSBA | House | House Financial Services | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 20 | 10 | 10 | 10 | 0 | 20 |
| T000486\|HSZS | T000486 | torres-ny | Ritchie Torres | D | NY | HSZS | House | House Select Committee on China | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 20 | 10 | 10 | 10 | 0 | 20 |
| J000307\|HSIF | J000307 | james | John James | R | MI | HSIF | House | House Energy and Commerce | 2024-05-01 | 2026-12-22 | 118; 119 | yes | 19 | 15 | 2 | 17 | 2 | 35 |
| K000398\|HSIF | K000398 | kean | Thomas H. Kean, Jr. | R | NJ | HSIF | House | House Energy and Commerce | 2025-01-21 | 2026-12-22 | 119 | yes | 18 | 4 | 6 | 12 | 0 | 20 |
| D000032\|HSBA | D000032 | donalds | Byron Donalds | R | FL | HSBA | House | House Financial Services | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 17 | 8 | 17 | 0 | 12 | 17 |
| H001086\|HSIF | H001086 | harshbarger | Diana Harshbarger | R | TN | HSIF | House | House Energy and Commerce | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 16 | 9 | 4 | 12 | 1 | 16 |
| L000601\|HSIF | L000601 | landsman | Greg Landsman | D | OH | HSIF | House | House Energy and Commerce | 2025-01-21 | 2026-12-22 | 119 | yes | 13 | 7 | 1 | 12 | 6 | 39 |
| B001319\|SSBK | B001319 | britt | Katie Boyd Britt | R | AL | SSBK | Senate | Senate Banking, Housing, and Urban Affairs | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 12 | 5 | 8 | 4 | 12 | 12 |
| K000383\|SLIN | K000383 | king | Angus S. King, Jr. | I | ME | SLIN | Senate | Senate Intelligence | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 10 | 8 | 8 | 2 | 10 | 10 |
| K000383\|SSAS | K000383 | king | Angus S. King, Jr. | I | ME | SSAS | Senate | Senate Armed Services | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 10 | 8 | 8 | 2 | 10 | 10 |
| M001236\|HSBA | M001236 | moore-nc | Tim Moore | R | NC | HSBA | House | House Financial Services | 2025-01-21 | 2026-12-22 | 119 | yes | 10 | 4 | 6 | 4 | 0 | 10 |
| M001218\|HSAS | M001218 | mccormick-ga | Richard McCormick | R | GA | HSAS | House | House Armed Services | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 9 | 2 | 6 | 3 | 0 | 9 |
| M001218\|HSSY | M001218 | mccormick-ga | Richard McCormick | R | GA | HSSY | House | House Science, Space, and Technology | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 9 | 2 | 6 | 3 | 0 | 9 |
| V000139\|HSSY | V000139 | vanepps | Matt Van Epps | R | TN | HSSY | House | House Science, Space, and Technology | 2026-02-03 | 2026-12-22 | 119 | yes | 8 | 8 | 0 | 8 | 0 | 8 |
| F000479\|SSCM | F000479 | fetterman | John Fetterman | D | PA | SSCM | Senate | Senate Commerce, Science, and Transportation | 2025-01-17 | 2026-12-22 | 119 | yes | 7 | 5 | 6 | 1 | 7 | 7 |
| M001218\|HSFA | M001218 | mccormick-ga | Richard McCormick | R | GA | HSFA | House | House Foreign Affairs | 2023-02-17 | 2026-04-15 | 118; 119 | no | 7 | 2 | 6 | 1 | 0 | 9 |
| S001198\|SSAS | S001198 | sullivan | Dan Sullivan | R | AK | SSAS | Senate | Senate Armed Services | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 7 | 5 | 2 | 5 | 0 | 7 |
| S001198\|SSCM | S001198 | sullivan | Dan Sullivan | R | AK | SSCM | Senate | Senate Commerce, Science, and Transportation | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 7 | 5 | 2 | 5 | 0 | 7 |
| A000372\|HSIF | A000372 | allen | Rick W. Allen | R | GA | HSIF | House | House Energy and Commerce | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 6 | 3 | 6 | 0 | 6 | 6 |
| C001120\|HLIG | C001120 | crenshaw | Dan Crenshaw | R | TX | HLIG | House | House Intelligence | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 6 | 4 | 1 | 5 | 0 | 6 |
| C001120\|HSIF | C001120 | crenshaw | Dan Crenshaw | R | TX | HSIF | House | House Energy and Commerce | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 6 | 4 | 1 | 5 | 0 | 6 |
| M000934\|SLIN | M000934 | moran-ks | Jerry Moran | R | KS | SLIN | Senate | Senate Intelligence | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 6 | 1 | 3 | 3 | 2 | 6 |
| M000934\|SSCM | M000934 | moran-ks | Jerry Moran | R | KS | SSCM | Senate | Senate Commerce, Science, and Transportation | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 6 | 1 | 3 | 3 | 2 | 6 |
| W000804\|HSAS | W000804 | wittman | Robert J. Wittman | R | VA | HSAS | House | House Armed Services | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 6 | 5 | 0 | 6 | 0 | 6 |
| W000804\|HSZS | W000804 | wittman | Robert J. Wittman | R | VA | HSZS | House | House Select Committee on China | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 6 | 5 | 0 | 6 | 0 | 6 |
| D000624\|HSIF | D000624 | dingell | Debbie Dingell | D | MI | HSIF | House | House Energy and Commerce | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 5 | 2 | 0 | 5 | 0 | 5 |
| F000468\|HSIF | F000468 | fletcher | Lizzie Fletcher | D | TX | HSIF | House | House Energy and Commerce | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 5 | 5 | 0 | 5 | 0 | 5 |
| G000581\|HSBA | G000581 | gonzalez | Vicente Gonzalez | D | TX | HSBA | House | House Financial Services | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 5 | 2 | 3 | 2 | 0 | 5 |
| L000397\|HSSY | L000397 | lofgren | Zoe Lofgren | D | CA | HSSY | House | House Science, Space, and Technology | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 5 | 5 | 0 | 5 | 5 | 5 |
| H000273\|SSCM | H000273 | hickenlooper | John W. Hickenlooper | D | CO | SSCM | Senate | Senate Commerce, Science, and Transportation | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 4 | 3 | 0 | 4 | 3 | 4 |
| R000305\|HSSY | R000305 | ross | Deborah K. Ross | D | NC | HSSY | House | House Science, Space, and Technology | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 4 | 1 | 0 | 4 | 0 | 4 |
| S000510\|HSAS | S000510 | smith | Adam Smith | D | WA | HSAS | House | House Armed Services | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 4 | 4 | 0 | 4 | 4 | 4 |
| B001325\|HSFA | B001325 | biggs-sc | Sheri Biggs | R | SC | HSFA | House | House Foreign Affairs | 2025-01-28 | 2026-12-22 | 119 | yes | 3 | 3 | 0 | 3 | 3 | 3 |
| B001325\|HSSY | B001325 | biggs-sc | Sheri Biggs | R | SC | HSSY | House | House Science, Space, and Technology | 2025-01-21 | 2026-12-22 | 119 | yes | 3 | 3 | 0 | 3 | 3 | 3 |
| R000612\|HSBA | R000612 | rose | John W. Rose | R | TN | HSBA | House | House Financial Services | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 3 | 2 | 0 | 3 | 0 | 3 |
| B001288\|SSFR | B001288 | booker | Cory A. Booker | D | NJ | SSFR | Senate | Senate Foreign Relations | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 2 | 2 | 0 | 2 | 2 | 2 |
| H001072\|HLIG | H001072 | hill | J. French Hill | R | AR | HLIG | House | House Intelligence | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 2 | 1 | 1 | 1 | 0 | 2 |
| H001072\|HSBA | H001072 | hill | J. French Hill | R | AR | HSBA | House | House Financial Services | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 2 | 1 | 1 | 1 | 0 | 2 |
| J000305\|HSAS | J000305 | jacobs | Sara Jacobs | D | CA | HSAS | House | House Armed Services | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 2 | 1 | 0 | 2 | 0 | 2 |
| J000305\|HSFA | J000305 | jacobs | Sara Jacobs | D | CA | HSFA | House | House Foreign Affairs | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 2 | 1 | 0 | 2 | 0 | 2 |
| K000398\|HSSY | K000398 | kean | Thomas H. Kean, Jr. | R | NJ | HSSY | House | House Science, Space, and Technology | 2023-02-17 | 2024-12-17 | 118 | no | 2 | 2 | 1 | 1 | 0 | 20 |
| T000480\|HSBA | T000480 | timmons | William R. Timmons IV | R | SC | HSBA | House | House Financial Services | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 2 | 1 | 1 | 1 | 0 | 2 |
| W000830\|HSAS | W000830 | whitesides | George Whitesides | D | CA | HSAS | House | House Armed Services | 2025-01-21 | 2026-12-22 | 119 | yes | 2 | 2 | 0 | 2 | 0 | 2 |
| W000830\|HSSY | W000830 | whitesides | George Whitesides | D | CA | HSSY | House | House Science, Space, and Technology | 2025-01-21 | 2026-12-22 | 119 | yes | 2 | 2 | 0 | 2 | 0 | 2 |
| B000668\|HSIF | B000668 | bentz | Cliff Bentz | R | OR | HSIF | House | House Energy and Commerce | 2025-01-21 | 2026-12-22 | 119 | yes | 1 | 1 | 0 | 1 | 1 | 1 |
| F000459\|HSSY | F000459 | fleischmann | Charles J. "Chuck" Fleischmann | R | TN | HSSY | House | House Science, Space, and Technology | 2023-05-14 | 2026-12-22 | 118; 119 | yes | 1 | 1 | 1 | 0 | 0 | 1 |
| H001072\|HSFA | H001072 | hill | J. French Hill | R | AR | HSFA | House | House Foreign Affairs | 2023-02-17 | 2024-12-17 | 118 | no | 1 | 1 | 1 | 0 | 0 | 2 |
| L000607\|HSBA | L000607 | liccardo | Sam T. Liccardo | D | CA | HSBA | House | House Financial Services | 2025-01-21 | 2026-12-22 | 119 | yes | 1 | 1 | 0 | 1 | 0 | 1 |
| L000562\|HSBA | L000562 | lynch | Stephen F. Lynch | D | MA | HSBA | House | House Financial Services | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 1 | 1 | 1 | 0 | 0 | 1 |
| M001199\|HSFA | M001199 | mast | Brian J. Mast | R | FL | HSFA | House | House Foreign Affairs | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 1 | 1 | 1 | 0 | 1 | 1 |
| M001243\|SSBK | M001243 | mccormick | David McCormick | R | PA | SSBK | Senate | Senate Banking, Housing, and Urban Affairs | 2025-01-17 | 2026-12-22 | 119 | yes | 1 | 1 | 0 | 1 | 0 | 1 |
| M001243\|SSFR | M001243 | mccormick | David McCormick | R | PA | SSFR | Senate | Senate Foreign Relations | 2025-01-17 | 2026-12-22 | 119 | yes | 1 | 1 | 0 | 1 | 0 | 1 |
| P000595\|SSAS | P000595 | peters-mi | Gary C. Peters | D | MI | SSAS | Senate | Senate Armed Services | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 1 | 1 | 0 | 1 | 1 | 1 |
| P000595\|SSCM | P000595 | peters-mi | Gary C. Peters | D | MI | SSCM | Senate | Senate Commerce, Science, and Transportation | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 1 | 1 | 0 | 1 | 1 | 1 |
| S001224\|HSFA | S001224 | self | Keith Self | R | TX | HSFA | House | House Foreign Affairs | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 1 | 1 | 1 | 0 | 1 | 1 |
| S001224\|HSSY | S001224 | self | Keith Self | R | TX | HSSY | House | House Science, Space, and Technology | 2025-01-21 | 2026-12-22 | 119 | yes | 1 | 1 | 1 | 0 | 1 | 1 |
| A000379\|HSAS | A000379 | alford | Mark Alford | R | MO | HSAS | House | House Armed Services | 2023-02-17 | 2024-12-17 | 118 | no | 0 | 0 | 0 | 0 | 0 | 2 |
| A000382\|SSBK | A000382 | alsobrooks | Angela D. Alsobrooks | D | MD | SSBK | Senate | Senate Banking, Housing, and Urban Affairs | 2025-01-17 | 2026-12-22 | 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| A000380\|HSFA | A000380 | amo | Gabe Amo | D | RI | HSFA | House | House Foreign Affairs | 2024-03-06 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| A000380\|HSSY | A000380 | amo | Gabe Amo | D | RI | HSSY | House | House Science, Space, and Technology | 2024-03-06 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| A000148\|HSIF | A000148 | auchincloss | Jake Auchincloss | D | MA | HSIF | House | House Energy and Commerce | 2025-01-21 | 2026-12-22 | 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| A000148\|HSZS | A000148 | auchincloss | Jake Auchincloss | D | MA | HSZS | House | House Select Committee on China | 2023-02-17 | 2024-12-17 | 118 | no | 0 | 0 | 0 | 0 | 0 | 0 |
| B001291\|HSSY | B001291 | babin | Brian Babin | R | TX | HSSY | House | House Science, Space, and Technology | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| B001298\|HSAS | B001298 | bacon | Don Bacon | R | NE | HSAS | House | House Armed Services | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| B001307\|HSFA | B001307 | baird | James R. Baird | R | IN | HSFA | House | House Foreign Affairs | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| B001307\|HSSY | B001307 | baird | James R. Baird | R | IN | HSSY | House | House Science, Space, and Technology | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| B001306\|HSIF | B001306 | balderson | Troy Balderson | R | OH | HSIF | House | House Energy and Commerce | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| B001230\|SSCM | B001230 | baldwin | Tammy Baldwin | D | WI | SSCM | Senate | Senate Commerce, Science, and Transportation | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| B001299\|HSAS | B001299 | banks | Jim Banks | R | IN | HSAS | House | House Armed Services | 2023-02-17 | 2024-12-17 | 118 | no | 0 | 0 | 0 | 0 | 0 | 0 |
| B001299\|HSZS | B001299 | banks | Jim Banks | R | IN | HSZS | House | House Select Committee on China | 2023-02-17 | 2024-12-17 | 118 | no | 0 | 0 | 0 | 0 | 0 | 0 |
| B001299\|SSAS | B001299 | banks | Jim Banks | R | IN | SSAS | Senate | Senate Armed Services | 2025-01-17 | 2026-12-22 | 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| B001299\|SSBK | B001299 | banks | Jim Banks | R | IN | SSBK | Senate | Senate Banking, Housing, and Urban Affairs | 2025-01-17 | 2026-12-22 | 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| B001282\|HSBA | B001282 | barr | Andy Barr | R | KY | HSBA | House | House Financial Services | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| B001282\|HSFA | B001282 | barr | Andy Barr | R | KY | HSFA | House | House Foreign Affairs | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| B001282\|HSZS | B001282 | barr | Andy Barr | R | KY | HSZS | House | House Select Committee on China | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| B001300\|HSIF | B001300 | barragan | Nanette Diaz Barragán | D | CA | HSIF | House | House Energy and Commerce | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| B001261\|SSFR | B001261 | barrasso | John Barrasso | R | WY | SSFR | Senate | Senate Foreign Relations | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| B001322\|HSFA | B001322 | baumgartner | Michael Baumgartner | R | WA | HSFA | House | House Foreign Affairs | 2025-01-28 | 2026-12-22 | 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| B001281\|HSBA | B001281 | beatty | Joyce Beatty | D | OH | HSBA | House | House Financial Services | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| B001323\|HSSY | B001323 | begich | Nicholas J. Begich III | R | AK | HSSY | House | House Science, Space, and Technology | 2025-01-21 | 2026-12-22 | 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| B001324\|HSAS | B001324 | bell | Wesley Bell | D | MO | HSAS | House | House Armed Services | 2025-01-21 | 2026-12-22 | 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| B001324\|HSFA | B001324 | bell | Wesley Bell | D | MO | HSFA | House | House Foreign Affairs | 2026-07-15 | 2026-12-22 | 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| B001267\|SLIN | B001267 | bennet | Michael F. Bennet | D | CO | SLIN | Senate | Senate Intelligence | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| B001287\|HLIG | B001287 | bera | Ami Bera | D | CA | HLIG | House | House Intelligence | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| B001287\|HSFA | B001287 | bera | Ami Bera | D | CA | HSFA | House | House Foreign Affairs | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| B001287\|HSSY | B001287 | bera | Ami Bera | D | CA | HSSY | House | House Science, Space, and Technology | 2023-02-17 | 2023-03-12 | 118 | no | 0 | 0 | 0 | 0 | 0 | 0 |
| B001301\|HSAS | B001301 | bergman | Jack Bergman | R | MI | HSAS | House | House Armed Services | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| B001292\|HSSY | B001292 | beyer | Donald S. Beyer, Jr. | D | VA | HSSY | House | House Science, Space, and Technology | 2026-02-03 | 2026-02-03 | 119 | no | 0 | 0 | 0 | 0 | 0 | 0 |
| B000740\|HSSY | B000740 | bice | Stephanie I. Bice | R | OK | HSSY | House | House Science, Space, and Technology | 2023-02-17 | 2024-12-17 | 118 | no | 0 | 0 | 0 | 0 | 0 | 0 |
| B001257\|HSIF | B001257 | bilirakis | Gus M. Bilirakis | R | FL | HSIF | House | House Energy and Commerce | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| B001257\|HSZS | B001257 | bilirakis | Gus M. Bilirakis | R | FL | HSZS | House | House Select Committee on China | 2025-03-04 | 2026-12-22 | 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| B001243\|SSCM | B001243 | blackburn | Marsha Blackburn | R | TN | SSCM | Senate | Senate Commerce, Science, and Transportation | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| B001328\|HSBA | B001328 | blair | Everton Blair Jr. | D | GA | HSBA | House | House Financial Services | 2026-11-04 | 2026-12-22 | 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| B001277\|SSAS | B001277 | blumenthal | Richard Blumenthal | D | CT | SSAS | Senate | Senate Armed Services | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| B001303\|HSIF | B001303 | bluntrochester | Lisa Blunt Rochester | D | DE | HSIF | House | House Energy and Commerce | 2023-02-17 | 2024-12-17 | 118 | no | 0 | 0 | 0 | 0 | 0 | 0 |
| B001303\|SSBK | B001303 | bluntrochester | Lisa Blunt Rochester | D | DE | SSBK | Senate | Senate Banking, Housing, and Urban Affairs | 2025-01-17 | 2026-12-22 | 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| B001303\|SSCM | B001303 | bluntrochester | Lisa Blunt Rochester | D | DE | SSCM | Senate | Senate Commerce, Science, and Transportation | 2025-01-17 | 2026-12-22 | 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| B001278\|HSSY | B001278 | bonamici | Suzanne Bonamici | D | OR | HSSY | House | House Science, Space, and Technology | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| B001313\|HSZS | B001313 | brown | Shontel M. Brown | D | OH | HSZS | House | House Select Committee on China | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| B001305\|SLIN | B001305 | budd | Ted Budd | R | NC | SLIN | Senate | Senate Intelligence | 2025-01-28 | 2026-12-22 | 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| B001305\|SSAS | B001305 | budd | Ted Budd | R | NC | SSAS | Senate | Senate Armed Services | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| B001305\|SSCM | B001305 | budd | Ted Budd | R | NC | SSCM | Senate | Senate Commerce, Science, and Transportation | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| B001309\|HSFA | B001309 | burchett | Tim Burchett | R | TN | HSFA | House | House Foreign Affairs | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| B001326\|HSBA | B001326 | bynum | Janelle S. Bynum | D | OR | HSBA | House | House Financial Services | 2025-01-21 | 2026-12-22 | 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| C001039\|HSIF | C001039 | cammack | Kat Cammack | R | FL | HSIF | House | House Energy and Commerce | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| C000127\|SSCM | C000127 | cantwell | Maria Cantwell | D | WA | SSCM | Senate | Senate Commerce, Science, and Transportation | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| C001112\|HSAS | C001112 | carbajal | Salud O. Carbajal | D | CA | HSAS | House | House Armed Services | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| C001072\|HLIG | C001072 | carson | André Carson | D | IN | HLIG | House | House Intelligence | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| C001072\|HSZS | C001072 | carson | André Carson | D | IN | HSZS | House | House Select Committee on China | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| C001125\|HSIF | C001125 | carter | Troy A. Carter | D | LA | HSIF | House | House Energy and Commerce | 2025-01-21 | 2026-12-22 | 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| C001103\|HSIF | C001103 | carter-ga | Earl L. "Buddy" Carter | R | GA | HSIF | House | House Energy and Commerce | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| C001117\|HSBA | C001117 | casten | Sean Casten | D | IL | HSBA | House | House Financial Services | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| C001117\|HSSY | C001117 | casten | Sean Casten | D | IL | HSSY | House | House Science, Space, and Technology | 2023-02-17 | 2024-12-17 | 118 | no | 0 | 0 | 0 | 0 | 0 | 0 |
| C001066\|HSIF | C001066 | castor | Kathy Castor | D | FL | HSIF | House | House Energy and Commerce | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| C001066\|HSZS | C001066 | castor | Kathy Castor | D | FL | HSZS | House | House Select Committee on China | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| C001091\|HLIG | C001091 | castro | Joaquin Castro | D | TX | HLIG | House | House Intelligence | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| C001091\|HSFA | C001091 | castro | Joaquin Castro | D | TX | HSFA | House | House Foreign Affairs | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| C001067\|HSIF | C001067 | clarke | Yvette D. Clarke | D | NY | HSIF | House | House Energy and Commerce | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| C001061\|HSBA | C001061 | cleaver | Emanuel Cleaver | D | MO | HSBA | House | House Financial Services | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| C001118\|HLIG | C001118 | cline | Ben Cline | R | VA | HLIG | House | House Intelligence | 2025-02-02 | 2026-12-22 | 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| C001118\|HSZS | C001118 | cline | Ben Cline | R | VA | HSZS | House | House Select Committee on China | 2024-06-28 | 2024-12-17 | 118 | no | 0 | 0 | 0 | 0 | 0 | 0 |
| C001068\|HLIG | C001068 | cohen | Steve Cohen | D | TN | HLIG | House | House Intelligence | 2025-09-11 | 2026-12-22 | 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| C001035\|SLIN | C001035 | collins | Susan M. Collins | R | ME | SLIN | Senate | Senate Intelligence | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| C001129\|HSSY | C001129 | collins-ga | Mike Collins | R | GA | HSSY | House | House Science, Space, and Technology | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| C001136\|HSAS | C001136 | conaway | Herbert C. Conaway, Jr. | D | NJ | HSAS | House | House Armed Services | 2026-02-03 | 2026-12-22 | 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| C001088\|SSFR | C001088 | coons | Christopher A. Coons | D | DE | SSFR | Senate | Senate Foreign Relations | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| C001056\|SLIN | C001056 | cornyn | John Cornyn | R | TX | SLIN | Senate | Senate Intelligence | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| C001056\|SSFR | C001056 | cornyn | John Cornyn | R | TX | SSFR | Senate | Senate Foreign Relations | 2025-01-17 | 2026-12-22 | 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| C001059\|HSFA | C001059 | costa | Jim Costa | D | CA | HSFA | House | House Foreign Affairs | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| C001095\|SLIN | C001095 | cotton | Tom Cotton | R | AR | SLIN | Senate | Senate Intelligence | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| C001095\|SSAS | C001095 | cotton | Tom Cotton | R | AR | SSAS | Senate | Senate Armed Services | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| C001069\|HSAS | C001069 | courtney | Joe Courtney | D | CT | HSAS | House | House Armed Services | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| C001119\|HSIF | C001119 | craig | Angie Craig | D | MN | HSIF | House | House Energy and Commerce | 2023-02-17 | 2024-12-17 | 118 | no | 0 | 0 | 0 | 0 | 0 | 0 |
| C001096\|SSAS | C001096 | cramer | Kevin Cramer | R | ND | SSAS | Senate | Senate Armed Services | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| C001096\|SSBK | C001096 | cramer | Kevin Cramer | R | ND | SSBK | Senate | Senate Banking, Housing, and Urban Affairs | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| C001137\|HSAS | C001137 | crank | Jeff Crank | R | CO | HSAS | House | House Armed Services | 2025-01-21 | 2026-12-22 | 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| C000880\|SSBK | C000880 | crapo | Mike Crapo | R | ID | SSBK | Senate | Senate Banking, Housing, and Urban Affairs | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| C001087\|HLIG | C001087 | crawford | Eric A. "Rick" Crawford | R | AR | HLIG | House | House Intelligence | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| C001087\|HSSY | C001087 | crawford | Eric A. "Rick" Crawford | R | AR | HSSY | House | House Science, Space, and Technology | 2023-02-17 | 2024-12-17 | 118 | no | 0 | 0 | 0 | 0 | 0 | 0 |
| C001121\|HLIG | C001121 | crow | Jason Crow | D | CO | HLIG | House | House Intelligence | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| C001121\|HSAS | C001121 | crow | Jason Crow | D | CO | HSAS | House | House Armed Services | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| C001121\|HSFA | C001121 | crow | Jason Crow | D | CO | HSFA | House | House Foreign Affairs | 2023-02-17 | 2024-12-17 | 118 | no | 0 | 0 | 0 | 0 | 0 | 0 |
| C001098\|SSCM | C001098 | cruz | Ted Cruz | R | TX | SSCM | Senate | Senate Commerce, Science, and Transportation | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| C001098\|SSFR | C001098 | cruz | Ted Cruz | R | TX | SSFR | Senate | Senate Foreign Relations | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| C001114\|SSCM | C001114 | curtis | John R. Curtis | R | UT | SSCM | Senate | Senate Commerce, Science, and Transportation | 2025-01-17 | 2026-12-22 | 119 | yes | 0 | 0 | 0 | 0 | 0 | 23 |
| C001114\|SSFR | C001114 | curtis | John R. Curtis | R | UT | SSFR | Senate | Senate Foreign Relations | 2025-01-17 | 2026-12-22 | 119 | yes | 0 | 0 | 0 | 0 | 0 | 23 |
| D000618\|SSBK | D000618 | daines | Steve Daines | R | MT | SSBK | Senate | Senate Banking, Housing, and Urban Affairs | 2023-02-17 | 2024-12-17 | 118 | no | 0 | 0 | 0 | 0 | 0 | 0 |
| D000618\|SSFR | D000618 | daines | Steve Daines | R | MT | SSFR | Senate | Senate Foreign Relations | 2025-01-17 | 2026-12-22 | 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| D000626\|HSBA | D000626 | davidson | Warren Davidson | R | OH | HSBA | House | House Financial Services | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| D000626\|HSFA | D000626 | davidson | Warren Davidson | R | OH | HSFA | House | House Foreign Affairs | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| D000230\|HSAS | D000230 | davis | Donald G. Davis | D | NC | HSAS | House | House Armed Services | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| D000631\|HSFA | D000631 | dean | Madeleine Dean | D | PA | HSFA | House | House Foreign Affairs | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| D000197\|HSIF | D000197 | degette | Diana DeGette | D | CO | HSIF | House | House Energy and Commerce | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| M001232\|HSSY | M001232 | delaney | April McClain Delaney | D | MD | HSSY | House | House Science, Space, and Technology | 2025-01-21 | 2026-12-22 | 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| D000530\|HSAS | D000530 | deluzio | Christopher R. Deluzio | D | PA | HSAS | House | House Armed Services | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| D000616\|HSAS | D000616 | desjarlais | Scott DesJarlais | R | TN | HSAS | House | House Armed Services | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| D000634\|HSBA | D000634 | downing | Troy Downing | R | MT | HSBA | House | House Financial Services | 2025-01-21 | 2026-12-22 | 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| D000622\|SSAS | D000622 | duckworth | Tammy Duckworth | D | IL | SSAS | Senate | Senate Armed Services | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| D000622\|SSCM | D000622 | duckworth | Tammy Duckworth | D | IL | SSCM | Senate | Senate Commerce, Science, and Transportation | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| D000622\|SSFR | D000622 | duckworth | Tammy Duckworth | D | IL | SSFR | Senate | Senate Foreign Relations | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| D000628\|HSIF | D000628 | dunn | Neal P. Dunn | R | FL | HSIF | House | House Energy and Commerce | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| D000628\|HSZS | D000628 | dunn | Neal P. Dunn | R | FL | HSZS | House | House Select Committee on China | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| E000301\|HSAS | E000301 | elfreth | Sarah Elfreth | D | MD | HSAS | House | House Armed Services | 2025-01-21 | 2026-12-22 | 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| E000294\|HSBA | E000294 | emmer | Tom Emmer | R | MN | HSBA | House | House Financial Services | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| E000295\|SSAS | E000295 | ernst | Joni Ernst | R | IA | SSAS | Senate | Senate Armed Services | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| E000299\|HSAS | E000299 | escobar | Veronica Escobar | D | TX | HSAS | House | House Armed Services | 2023-02-17 | 2024-12-17 | 118 | no | 0 | 0 | 0 | 0 | 0 | 0 |
| E000300\|HSIF | E000300 | evans-co | Gabe Evans | R | CO | HSIF | House | House Energy and Commerce | 2025-01-21 | 2026-12-22 | 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| F000246\|HLIG | F000246 | fallon | Pat Fallon | R | TX | HLIG | House | House Intelligence | 2025-02-02 | 2026-12-22 | 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| F000246\|HSAS | F000246 | fallon | Pat Fallon | R | TX | HSAS | House | House Armed Services | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| F000482\|HSIF | F000482 | fedorchak | Julie Fedorchak | R | ND | HSIF | House | House Energy and Commerce | 2025-01-21 | 2026-12-22 | 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| F000479\|SSBK | F000479 | fetterman | John Fetterman | D | PA | SSBK | Senate | Senate Banking, Housing, and Urban Affairs | 2023-02-17 | 2024-12-17 | 118 | no | 0 | 0 | 0 | 0 | 0 | 7 |
| F000484\|HSFA | F000484 | fine | Randy Fine | R | FL | HSFA | House | House Foreign Affairs | 2025-09-11 | 2026-12-22 | 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| F000475\|HSAS | F000475 | finstad | Brad Finstad | R | MN | HSAS | House | House Armed Services | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| F000463\|SSAS | F000463 | fischer | Deb Fischer | R | NE | SSAS | Senate | Senate Armed Services | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| F000463\|SSCM | F000463 | fischer | Deb Fischer | R | NE | SSCM | Senate | Senate Commerce, Science, and Transportation | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| F000471\|HSBA | F000471 | fitzgerald | Scott Fitzgerald | R | WI | HSBA | House | House Financial Services | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| F000466\|HLIG | F000466 | fitzpatrick | Brian K. Fitzpatrick | R | PA | HLIG | House | House Intelligence | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| F000474\|HSBA | F000474 | flood | Mike Flood | R | NE | HSBA | House | House Financial Services | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| F000480\|HSSY | F000480 | fong | Vince Fong | R | CA | HSSY | House | House Science, Space, and Technology | 2024-06-28 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| F000454\|HSBA | F000454 | foster | Bill Foster | D | IL | HSBA | House | House Financial Services | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| F000454\|HSSY | F000454 | foster | Bill Foster | D | IL | HSSY | House | House Science, Space, and Technology | 2025-06-17 | 2026-12-22 | 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| F000477\|HSSY | F000477 | foushee | Valerie P. Foushee | D | NC | HSSY | House | House Science, Space, and Technology | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| F000483\|HSSY | F000483 | friedman | Laura Friedman | D | CA | HSSY | House | House Science, Space, and Technology | 2025-01-21 | 2026-12-22 | 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| F000476\|HSSY | F000476 | frost | Maxwell Frost | D | FL | HSSY | House | House Science, Space, and Technology | 2023-02-17 | 2025-09-11 | 118; 119 | no | 0 | 0 | 0 | 0 | 0 | 0 |
| F000478\|HSIF | F000478 | fry | Russell Fry | R | SC | HSIF | House | House Energy and Commerce | 2025-01-21 | 2026-12-22 | 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| F000469\|HSIF | F000469 | fulcher | Russ Fulcher | R | ID | HSIF | House | House Energy and Commerce | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| G000607\|HSFA | G000607 | gallagher | James Gallagher | R | CA | HSFA | House | House Foreign Affairs | 2026-07-15 | 2026-12-22 | 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| G000607\|HSSY | G000607 | gallagher | James Gallagher | R | CA | HSSY | House | House Science, Space, and Technology | 2026-07-15 | 2026-12-22 | 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| G000574\|HSAS | G000574 | gallego | Ruben Gallego | D | AZ | HSAS | House | House Armed Services | 2023-02-17 | 2024-12-17 | 118 | no | 0 | 0 | 0 | 0 | 0 | 0 |
| G000574\|SSBK | G000574 | gallego | Ruben Gallego | D | AZ | SSBK | Senate | Senate Banking, Housing, and Urban Affairs | 2025-01-17 | 2026-12-22 | 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| G000559\|HSAS | G000559 | garamendi | John Garamendi | D | CA | HSAS | House | House Armed Services | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| G000597\|HSBA | G000597 | garbarino | Andrew R. Garbarino | R | NY | HSBA | House | House Financial Services | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| G000587\|HSBA | G000587 | garcia-tx | Sylvia R. Garcia | D | TX | HSBA | House | House Financial Services | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| G000602\|HSSY | G000602 | gillen | Laura Gillen | D | NY | HSSY | House | House Science, Space, and Technology | 2025-01-21 | 2026-12-22 | 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| G000555\|SLIN | G000555 | gillibrand | Kirsten E. Gillibrand | D | NY | SLIN | Senate | Senate Intelligence | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| G000555\|SSAS | G000555 | gillibrand | Kirsten E. Gillibrand | D | NY | SSAS | Senate | Senate Armed Services | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| G000593\|HSAS | G000593 | gimenez | Carlos A. Gimenez | R | FL | HSAS | House | House Armed Services | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| G000593\|HSZS | G000593 | gimenez | Carlos A. Gimenez | R | FL | HSZS | House | House Select Committee on China | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| G000592\|HSAS | G000592 | golden | Jared F. Golden | D | ME | HSAS | House | House Armed Services | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| G000601\|HSIF | G000601 | goldman | Craig A. Goldman | R | TX | HSIF | House | House Energy and Commerce | 2025-01-21 | 2026-12-22 | 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| G000585\|HLIG | G000585 | gomez | Jimmy Gomez | D | CA | HLIG | House | House Intelligence | 2023-02-17 | 2026-12-15 | 118; 119 | no | 0 | 0 | 0 | 0 | 0 | 0 |
| G000589\|HSAS | G000589 | gooden | Lance Gooden | R | TX | HSAS | House | House Armed Services | 2024-03-06 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| G000604\|HSAS | G000604 | goodlander | Maggie Goodlander | D | NH | HSAS | House | House Armed Services | 2025-01-21 | 2026-12-22 | 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| G000546\|HSAS | G000546 | graves | Sam Graves | R | MO | HSAS | House | House Armed Services | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| G000553\|HSBA | G000553 | green | Al Green | D | TX | HSBA | House | House Financial Services | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| G000568\|HSIF | G000568 | griffith | H. Morgan Griffith | R | VA | HSIF | House | House Energy and Commerce | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| G000558\|HSIF | G000558 | guthrie | Brett Guthrie | R | KY | HSIF | House | House Energy and Commerce | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| H000601\|SSBK | H000601 | hagerty | Bill Hagerty | R | TN | SSBK | Senate | Senate Banking, Housing, and Urban Affairs | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| H000601\|SSFR | H000601 | hagerty | Bill Hagerty | R | TN | SSFR | Senate | Senate Foreign Relations | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| H001098\|HSAS | H001098 | hamadeh | Abraham J. Hamadeh | R | AZ | HSAS | House | House Armed Services | 2025-01-21 | 2026-12-22 | 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| H001099\|HSBA | H001099 | haridopolos | Mike Haridopolos | R | FL | HSBA | House | House Financial Services | 2025-01-21 | 2026-12-22 | 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| H001099\|HSSY | H001099 | haridopolos | Mike Haridopolos | R | FL | HSSY | House | House Science, Space, and Technology | 2025-01-21 | 2026-12-22 | 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| H001101\|HSAS | H001101 | harrigan | Pat Harrigan | R | NC | HSAS | House | House Armed Services | 2025-01-21 | 2026-12-22 | 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| H001101\|HSSY | H001101 | harrigan | Pat Harrigan | R | NC | HSSY | House | House Science, Space, and Technology | 2025-01-21 | 2026-12-22 | 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| H001046\|SLIN | H001046 | heinrich | Martin Heinrich | D | NM | SLIN | Senate | Senate Intelligence | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| H001077\|HSAS | H001077 | higgins | Clay Higgins | R | LA | HSAS | House | House Armed Services | 2024-06-28 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| H001047\|HLIG | H001047 | himes | James A. Himes | D | CT | HLIG | House | House Intelligence | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| H001047\|HSBA | H001047 | himes | James A. Himes | D | CT | HSBA | House | House Financial Services | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| H001091\|HSZS | H001091 | hinson | Ashley Hinson | R | IA | HSZS | House | House Select Committee on China | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| H001042\|SSAS | H001042 | hirono | Mazie K. Hirono | D | HI | SSAS | Senate | Senate Armed Services | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| H001066\|HSAS | H001066 | horsford | Steven Horsford | D | NV | HSAS | House | House Armed Services | 2023-02-17 | 2024-12-17 | 118 | no | 0 | 0 | 0 | 0 | 0 | 0 |
| H001066\|HSBA | H001066 | horsford | Steven Horsford | D | NV | HSBA | House | House Financial Services | 2023-02-17 | 2024-12-16 | 118 | no | 0 | 0 | 0 | 0 | 0 | 0 |
| H001093\|HSBA | H001093 | houchin | Erin Houchin | R | IN | HSBA | House | House Financial Services | 2023-02-17 | 2024-12-17 | 118 | no | 0 | 0 | 0 | 0 | 0 | 0 |
| H001093\|HSIF | H001093 | houchin | Erin Houchin | R | IN | HSIF | House | House Energy and Commerce | 2025-01-21 | 2026-12-22 | 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| H001085\|HLIG | H001085 | houlahan | Chrissy Houlahan | D | PA | HLIG | House | House Intelligence | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| H001085\|HSAS | H001085 | houlahan | Chrissy Houlahan | D | PA | HSAS | House | House Armed Services | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| H001067\|HSIF | H001067 | hudson | Richard Hudson | R | NC | HSIF | House | House Energy and Commerce | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| H001058\|HSBA | H001058 | huizenga | Bill Huizenga | R | MI | HSBA | House | House Financial Services | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| H001058\|HSFA | H001058 | huizenga | Bill Huizenga | R | MI | HSFA | House | House Foreign Affairs | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| H001100\|HSSY | H001100 | hurd | Jeff Hurd | R | CO | HSSY | House | House Science, Space, and Technology | 2025-01-21 | 2026-12-22 | 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| I000056\|HSFA | I000056 | issa | Darrell Issa | R | CA | HSFA | House | House Foreign Affairs | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| I000056\|HSSY | I000056 | issa | Darrell Issa | R | CA | HSSY | House | House Science, Space, and Technology | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| J000304\|HLIG | J000304 | jackson-tx | Ronny Jackson | R | TX | HLIG | House | House Intelligence | 2024-06-28 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| J000304\|HSAS | J000304 | jackson-tx | Ronny Jackson | R | TX | HSAS | House | House Armed Services | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| J000304\|HSFA | J000304 | jackson-tx | Ronny Jackson | R | TX | HSFA | House | House Foreign Affairs | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| J000298\|HSFA | J000298 | jayapal | Pramila Jayapal | D | WA | HSFA | House | House Foreign Affairs | 2025-01-28 | 2026-12-22 | 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| J000299\|HSAS | J000299 | johnson-la | Mike Johnson | R | LA | HSAS | House | House Armed Services | 2023-02-17 | 2023-10-07 | 118 | no | 0 | 0 | 0 | 0 | 0 | 0 |
| J000301\|HSZS | J000301 | johnson-sd | Dusty Johnson | R | SD | HSZS | House | House Select Committee on China | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| J000302\|HSIF | J000302 | joyce-pa | John Joyce | R | PA | HSIF | House | House Energy and Commerce | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| K000384\|SSAS | K000384 | kaine | Tim Kaine | D | VA | SSAS | Senate | Senate Armed Services | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| K000384\|SSFR | K000384 | kaine | Tim Kaine | D | VA | SSFR | Senate | Senate Foreign Relations | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| K000400\|HSFA | K000400 | kamlagerdove | Sydney Kamlager-Dove | D | CA | HSFA | House | House Foreign Affairs | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| K000377\|SLIN | K000377 | kelly | Mark Kelly | D | AZ | SLIN | Senate | Senate Intelligence | 2023-11-14 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| K000377\|SSAS | K000377 | kelly | Mark Kelly | D | AZ | SSAS | Senate | Senate Armed Services | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| K000385\|HSIF | K000385 | kelly-il | Robin L. Kelly | D | IL | HSIF | House | House Energy and Commerce | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| K000388\|HLIG | K000388 | kelly-ms | Trent Kelly | R | MS | HLIG | House | House Intelligence | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| K000388\|HSAS | K000388 | kelly-ms | Trent Kelly | R | MS | HSAS | House | House Armed Services | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| K000393\|SSBK | K000393 | kennedy | John Kennedy | R | LA | SSBK | Senate | Senate Banking, Housing, and Urban Affairs | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| K000403\|HSSY | K000403 | kennedy-ut | Mike Kennedy | R | UT | HSSY | House | House Science, Space, and Technology | 2025-01-21 | 2026-12-22 | 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| K000399\|HSAS | K000399 | kiggans | Jennifer A. Kiggans | R | VA | HSAS | House | House Armed Services | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| K000394\|HSAS | K000394 | kim | Andy Kim | D | NJ | HSAS | House | House Armed Services | 2023-02-17 | 2024-12-10 | 118 | no | 0 | 0 | 0 | 0 | 0 | 0 |
| K000394\|HSFA | K000394 | kim | Andy Kim | D | NJ | HSFA | House | House Foreign Affairs | 2023-02-17 | 2024-12-10 | 118 | no | 0 | 0 | 0 | 0 | 0 | 0 |
| K000394\|HSZS | K000394 | kim | Andy Kim | D | NJ | HSZS | House | House Select Committee on China | 2023-02-17 | 2024-12-10 | 118 | no | 0 | 0 | 0 | 0 | 0 | 0 |
| K000394\|SSBK | K000394 | kim | Andy Kim | D | NJ | SSBK | Senate | Senate Banking, Housing, and Urban Affairs | 2024-12-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| K000394\|SSCM | K000394 | kim | Andy Kim | D | NJ | SSCM | Senate | Senate Commerce, Science, and Transportation | 2025-01-17 | 2026-12-22 | 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| K000394\|SSFR | K000394 | kim | Andy Kim | D | NJ | SSFR | Senate | Senate Foreign Relations | 2024-12-17 | 2024-12-17 | 118 | no | 0 | 0 | 0 | 0 | 0 | 0 |
| K000397\|HSBA | K000397 | kim-ca | Young Kim | R | CA | HSBA | House | House Financial Services | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| K000397\|HSFA | K000397 | kim-ca | Young Kim | R | CA | HSFA | House | House Foreign Affairs | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| K000397\|HSZS | K000397 | kim-ca | Young Kim | R | CA | HSZS | House | House Select Committee on China | 2025-03-04 | 2026-12-22 | 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| K000367\|SSCM | K000367 | klobuchar | Amy Klobuchar | D | MN | SSCM | Senate | Senate Commerce, Science, and Transportation | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| K000391\|HLIG | K000391 | krishnamoorthi | Raja Krishnamoorthi | D | IL | HLIG | House | House Intelligence | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| K000391\|HSZS | K000391 | krishnamoorthi | Raja Krishnamoorthi | D | IL | HSZS | House | House Select Committee on China | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| D000594\|HSBA | D000594 | lacruz | Monica De La Cruz | R | TX | HSBA | House | House Financial Services | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| L000585\|HLIG | L000585 | lahood | Darin LaHood | R | IL | HLIG | House | House Intelligence | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| L000585\|HSZS | L000585 | lahood | Darin LaHood | R | IL | HSZS | House | House Select Committee on China | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| L000598\|HSAS | L000598 | lalota | Nick LaLota | R | NY | HSAS | House | House Armed Services | 2023-02-17 | 2024-12-17 | 118 | no | 0 | 0 | 0 | 0 | 0 | 0 |
| L000600\|HSIF | L000600 | langworthy | Nicholas A. Langworthy | R | NY | HSIF | House | House Energy and Commerce | 2025-01-21 | 2026-12-22 | 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| L000575\|SLIN | L000575 | lankford | James Lankford | R | OK | SLIN | Senate | Senate Intelligence | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| L000606\|HSFA | L000606 | latimer | George Latimer | D | NY | HSFA | House | House Foreign Affairs | 2025-01-28 | 2026-12-22 | 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| L000566\|HSIF | L000566 | latta | Robert E. Latta | R | OH | HSIF | House | House Energy and Commerce | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| L000599\|HSBA | L000599 | lawler | Michael Lawler | R | NY | HSBA | House | House Financial Services | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| L000599\|HSFA | L000599 | lawler | Michael Lawler | R | NY | HSFA | House | House Foreign Affairs | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| L000597\|HSIF | L000597 | lee-fl | Laurel M. Lee | R | FL | HSIF | House | House Energy and Commerce | 2025-01-21 | 2026-12-22 | 119 | yes | 0 | 0 | 0 | 0 | 0 | 4 |
| L000602\|HSSY | L000602 | lee-pa | Summer L. Lee | D | PA | HSSY | House | House Science, Space, and Technology | 2023-02-17 | 2024-12-17 | 118 | no | 0 | 0 | 0 | 0 | 0 | 0 |
| L000577\|SSFR | L000577 | lee-ut | Mike Lee | R | UT | SSFR | Senate | Senate Foreign Relations | 2025-01-17 | 2026-12-22 | 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| L000582\|HSFA | L000582 | lieu | Ted Lieu | D | CA | HSFA | House | House Foreign Affairs | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| L000582\|HSSY | L000582 | lieu | Ted Lieu | D | CA | HSSY | House | House Science, Space, and Technology | 2023-02-17 | 2023-11-14 | 118 | no | 0 | 0 | 0 | 0 | 0 | 0 |
| L000583\|HSBA | L000583 | loudermilk | Barry Loudermilk | R | GA | HSBA | House | House Financial Services | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| L000491\|HSBA | L000491 | lucas | Frank D. Lucas | R | OK | HSBA | House | House Financial Services | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| L000491\|HSSY | L000491 | lucas | Frank D. Lucas | R | OK | HSSY | House | House Science, Space, and Technology | 2023-02-17 | 2024-12-17 | 118 | no | 0 | 0 | 0 | 0 | 0 | 0 |
| L000570\|SSCM | L000570 | lujan | Ben Ray Luján | D | NM | SSCM | Senate | Senate Commerce, Science, and Transportation | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| L000571\|SSBK | L000571 | lummis | Cynthia M. Lummis | R | WY | SSBK | Senate | Senate Banking, Housing, and Urban Affairs | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| L000571\|SSCM | L000571 | lummis | Cynthia M. Lummis | R | WY | SSCM | Senate | Senate Commerce, Science, and Transportation | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| L000596\|HSFA | L000596 | luna | Anna Paulina Luna | R | FL | HSFA | House | House Foreign Affairs | 2025-01-28 | 2026-12-22 | 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| L000603\|HSAS | L000603 | luttrell | Morgan Luttrell | R | TX | HSAS | House | House Armed Services | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| M000194\|HSAS | M000194 | mace | Nancy Mace | R | SC | HSAS | House | House Armed Services | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| M001230\|HSFA | M001230 | mackenzie | Ryan Mackenzie | R | PA | HSFA | House | House Foreign Affairs | 2025-01-28 | 2026-12-22 | 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| M000133\|SSCM | M000133 | markey | Edward J. Markey | D | MA | SSCM | Senate | Senate Commerce, Science, and Transportation | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| C001113\|SSBK | C001113 | masto | Catherine Cortez Masto | D | NV | SSBK | Senate | Senate Banking, Housing, and Urban Affairs | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| M001163\|HSIF | M001163 | matsui | Doris O. Matsui | D | CA | HSIF | House | House Energy and Commerce | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| M001238\|HSFA | M001238 | mcbride | Sarah McBride | D | DE | HSFA | House | House Foreign Affairs | 2025-01-28 | 2026-12-22 | 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| M001238\|HSSY | M001238 | mcbride | Sarah McBride | D | DE | HSSY | House | House Science, Space, and Technology | 2025-01-21 | 2026-12-22 | 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| M001227\|HSAS | M001227 | mcclellan | Jennifer L. McClellan | D | VA | HSAS | House | House Armed Services | 2023-05-14 | 2024-12-17 | 118 | no | 0 | 0 | 0 | 0 | 0 | 0 |
| M001227\|HSIF | M001227 | mcclellan | Jennifer L. McClellan | D | VA | HSIF | House | House Energy and Commerce | 2025-01-21 | 2026-12-22 | 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| M001227\|HSSY | M001227 | mcclellan | Jennifer L. McClellan | D | VA | HSSY | House | House Science, Space, and Technology | 2023-05-14 | 2024-12-17 | 118 | no | 0 | 0 | 0 | 0 | 0 | 0 |
| M000355\|SLIN | M000355 | mcconnell | Mitch McConnell | R | KY | SLIN | Senate | Senate Intelligence | 2023-02-17 | 2024-12-17 | 118 | no | 0 | 0 | 0 | 0 | 0 | 0 |
| M001137\|HSBA | M001137 | meeks | Gregory W. Meeks | D | NY | HSBA | House | House Financial Services | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| M001137\|HSFA | M001137 | meeks | Gregory W. Meeks | D | NY | HSFA | House | House Foreign Affairs | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| M001245\|HSSY | M001245 | menefee | Christian D. Menefee | D | TX | HSSY | House | House Science, Space, and Technology | 2026-03-13 | 2026-12-22 | 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| M001226\|HSIF | M001226 | menendez | Robert Menendez | D | NJ | HSIF | House | House Energy and Commerce | 2025-01-21 | 2026-12-22 | 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| M001176\|SSFR | M001176 | merkley | Jeff Merkley | D | OR | SSFR | Senate | Senate Foreign Relations | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| M001233\|HSAS | M001233 | messmer | Mark B. Messmer | R | IN | HSAS | House | House Armed Services | 2025-01-21 | 2026-12-22 | 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| M000687\|HSFA | M000687 | mfume | Kweisi Mfume | D | MD | HSFA | House | House Foreign Affairs | 2024-06-28 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| M001222\|HSFA | M001222 | miller-oh | Max L. Miller | R | OH | HSFA | House | House Foreign Affairs | 2026-04-21 | 2026-12-22 | 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| M001222\|HSSY | M001222 | miller-oh | Max L. Miller | R | OH | HSSY | House | House Science, Space, and Technology | 2023-02-17 | 2026-04-15 | 118; 119 | no | 0 | 0 | 0 | 0 | 0 | 0 |
| M001215\|HSIF | M001215 | millermeeks | Mariannette Miller-Meeks | R | IA | HSIF | House | House Energy and Commerce | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| M001216\|HSAS | M001216 | mills | Cory Mills | R | FL | HSAS | House | House Armed Services | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| M001216\|HSFA | M001216 | mills | Cory Mills | R | FL | HSFA | House | House Foreign Affairs | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| M001244\|SSAS | M001244 | moody | Ashley Moody | R | FL | SSAS | Senate | Senate Armed Services | 2026-04-21 | 2026-12-22 | 119 | yes | 0 | 0 | 0 | 0 | 0 | 27 |
| M001194\|HSZS | M001194 | moolenaar | John R. Moolenaar | R | MI | HSZS | House | House Select Committee on China | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| M001224\|HSFA | M001224 | moran | Nathaniel Moran | R | TX | HSFA | House | House Foreign Affairs | 2023-02-17 | 2024-12-17 | 118 | no | 0 | 0 | 0 | 0 | 0 | 0 |
| M001224\|HSZS | M001224 | moran | Nathaniel Moran | R | TX | HSZS | House | House Select Committee on China | 2025-03-04 | 2026-12-22 | 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| M001242\|SSBK | M001242 | moreno | Bernie Moreno | R | OH | SSBK | Senate | Senate Banking, Housing, and Urban Affairs | 2025-01-17 | 2026-12-22 | 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| M001242\|SSCM | M001242 | moreno | Bernie Moreno | R | OH | SSCM | Senate | Senate Commerce, Science, and Transportation | 2025-01-17 | 2026-12-22 | 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| M001196\|HSAS | M001196 | moulton | Seth Moulton | D | MA | HSAS | House | House Armed Services | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| M001196\|HSZS | M001196 | moulton | Seth Moulton | D | MA | HSZS | House | House Select Committee on China | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| M001225\|HSIF | M001225 | mullin | Kevin Mullin | D | CA | HSIF | House | House Energy and Commerce | 2025-01-21 | 2026-12-22 | 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| M001225\|HSSY | M001225 | mullin | Kevin Mullin | D | CA | HSSY | House | House Science, Space, and Technology | 2023-02-17 | 2024-12-17 | 118 | no | 0 | 0 | 0 | 0 | 0 | 0 |
| M001169\|SSFR | M001169 | murphy | Christopher Murphy | D | CT | SSFR | Senate | Senate Foreign Relations | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| N000188\|HSAS | N000188 | norcross | Donald Norcross | D | NJ | HSAS | House | House Armed Services | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| N000190\|HSBA | N000190 | norman | Ralph Norman | R | SC | HSBA | House | House Financial Services | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| N000193\|HSBA | N000193 | nunn | Zachary Nunn | R | IA | HSBA | House | House Financial Services | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| N000193\|HSZS | N000193 | nunn | Zachary Nunn | R | IA | HSZS | House | House Select Committee on China | 2025-03-04 | 2026-12-22 | 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| O000019\|HSIF | O000019 | obernolte | Jay Obernolte | R | CA | HSIF | House | House Energy and Commerce | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| O000019\|HSSY | O000019 | obernolte | Jay Obernolte | R | CA | HSSY | House | House Science, Space, and Technology | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| O000172\|HSIF | O000172 | ocasiocortez | Alexandria Ocasio-Cortez | D | NY | HSIF | House | House Energy and Commerce | 2025-01-21 | 2026-12-22 | 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| O000175\|HSBA | O000175 | ogles | Andrew Ogles | R | TN | HSBA | House | House Financial Services | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| O000176\|HSFA | O000176 | olszewski | Johnny Olszewski, Jr. | D | MD | HSFA | House | House Foreign Affairs | 2025-01-28 | 2026-12-22 | 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| O000174\|SLIN | O000174 | ossoff | Jon Ossoff | D | GA | SLIN | Senate | Senate Intelligence | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| P000034\|HSIF | P000034 | pallone | Frank Pallone, Jr. | D | NJ | HSIF | House | House Energy and Commerce | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| P000609\|HSIF | P000609 | palmer | Gary J. Palmer | R | AL | HSIF | House | House Energy and Commerce | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| P000613\|HSAS | P000613 | panetta | Jimmy Panetta | D | CA | HSAS | House | House Armed Services | 2023-02-17 | 2024-12-17 | 118 | no | 0 | 0 | 0 | 0 | 0 | 0 |
| P000603\|SSFR | P000603 | paul | Rand Paul | R | KY | SSFR | Senate | Senate Foreign Relations | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| P000605\|HLIG | P000605 | perry | Scott Perry | R | PA | HLIG | House | House Intelligence | 2024-06-28 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| P000605\|HSFA | P000605 | perry | Scott Perry | R | PA | HSFA | House | House Foreign Affairs | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| P000608\|HSIF | P000608 | peters | Scott H. Peters | D | CA | HSIF | House | House Energy and Commerce | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| P000620\|HSBA | P000620 | pettersen | Brittany Pettersen | D | CO | HSBA | House | House Financial Services | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| P000048\|HSIF | P000048 | pfluger | August Pfluger | R | TX | HSIF | House | House Energy and Commerce | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| P000607\|HSFA | P000607 | pocan | Mark Pocan | D | WI | HSFA | House | House Foreign Affairs | 2026-07-15 | 2026-12-22 | 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| P000617\|HSBA | P000617 | pressley | Ayanna Pressley | D | MA | HSBA | House | House Financial Services | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| Q000023\|HLIG | Q000023 | quigley | Mike Quigley | D | IL | HLIG | House | House Intelligence | 2025-02-02 | 2026-12-22 | 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| R000122\|SLIN | R000122 | reed | Jack Reed | D | RI | SLIN | Senate | Senate Intelligence | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| R000122\|SSAS | R000122 | reed | Jack Reed | D | RI | SSAS | Senate | Senate Armed Services | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| R000122\|SSBK | R000122 | reed | Jack Reed | D | RI | SSBK | Senate | Senate Banking, Housing, and Urban Affairs | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| R000618\|SSBK | R000618 | ricketts | Pete Ricketts | R | NE | SSBK | Senate | Senate Banking, Housing, and Urban Affairs | 2025-01-17 | 2026-12-22 | 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| R000618\|SSFR | R000618 | ricketts | Pete Ricketts | R | NE | SSFR | Senate | Senate Foreign Relations | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| R000622\|HSSY | R000622 | riley | Josh Riley | D | NY | HSSY | House | House Science, Space, and Technology | 2025-01-21 | 2026-12-22 | 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| R000584\|SLIN | R000584 | risch | James E. Risch | R | ID | SLIN | Senate | Senate Intelligence | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| R000584\|SSFR | R000584 | risch | James E. Risch | R | ID | SSFR | Senate | Senate Foreign Relations | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| R000620\|HSSY | R000620 | rivas | Luz M. Rivas | D | CA | HSSY | House | House Science, Space, and Technology | 2025-01-21 | 2026-12-22 | 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| R000575\|HSAS | R000575 | rogers | Mike Rogers | R | AL | HSAS | House | House Armed Services | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| R000608\|SSAS | R000608 | rosen | Jacky Rosen | D | NV | SSAS | Senate | Senate Armed Services | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| R000608\|SSCM | R000608 | rosen | Jacky Rosen | D | NV | SSCM | Senate | Senate Commerce, Science, and Transportation | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| R000608\|SSFR | R000608 | rosen | Jacky Rosen | D | NV | SSFR | Senate | Senate Foreign Relations | 2025-01-17 | 2026-12-22 | 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| R000605\|SLIN | R000605 | rounds | Mike Rounds | R | SD | SLIN | Senate | Senate Intelligence | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| R000605\|SSAS | R000605 | rounds | Mike Rounds | R | SD | SSAS | Senate | Senate Armed Services | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| R000605\|SSBK | R000605 | rounds | Mike Rounds | R | SD | SSBK | Senate | Senate Banking, Housing, and Urban Affairs | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| R000603\|HSSY | R000603 | rouzer | David Rouzer | R | NC | HSSY | House | House Science, Space, and Technology | 2025-01-21 | 2026-12-22 | 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| R000599\|HSIF | R000599 | ruiz | Raul Ruiz | D | CA | HSIF | House | House Energy and Commerce | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| R000579\|HSAS | R000579 | ryan | Patrick Ryan | D | NY | HSAS | House | House Armed Services | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| S001226\|HSSY | S001226 | salinas | Andrea Salinas | D | OR | HSSY | House | House Science, Space, and Technology | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| S001145\|HSIF | S001145 | schakowsky | Janice D. Schakowsky | D | IL | HSIF | House | House Energy and Commerce | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| S001194\|SSCM | S001194 | schatz | Brian Schatz | D | HI | SSCM | Senate | Senate Commerce, Science, and Transportation | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| S001194\|SSFR | S001194 | schatz | Brian Schatz | D | HI | SSFR | Senate | Senate Foreign Relations | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| S001150\|SSBK | S001150 | schiff | Adam B. Schiff | D | CA | SSBK | Senate | Senate Banking, Housing, and Urban Affairs | 2024-12-17 | 2024-12-17 | 118 | no | 0 | 0 | 0 | 0 | 0 | 1 |
| S001228\|HSAS | S001228 | schmidt | Derek Schmidt | R | KS | HSAS | House | House Armed Services | 2025-01-21 | 2026-12-22 | 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| S001227\|SSAS | S001227 | schmitt | Eric Schmitt | R | MO | SSAS | Senate | Senate Armed Services | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| S001227\|SSCM | S001227 | schmitt | Eric Schmitt | R | MO | SSCM | Senate | Senate Commerce, Science, and Transportation | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| S001190\|HSFA | S001190 | schneider | Bradley Scott Schneider | D | IL | HSFA | House | House Foreign Affairs | 2023-05-14 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| S001216\|HSIF | S001216 | schrier | Kim Schrier | D | WA | HSIF | House | House Energy and Commerce | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| W000797\|HSFA | W000797 | schultz | Debbie Wasserman Schultz | D | FL | HSFA | House | House Foreign Affairs | 2026-07-15 | 2026-12-22 | 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| S000148\|SLIN | S000148 | schumer | Charles E. Schumer | D | NY | SLIN | Senate | Senate Intelligence | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| S001184\|SSBK | S001184 | scott | Tim Scott | R | SC | SSBK | Senate | Senate Banking, Housing, and Urban Affairs | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| S001184\|SSFR | S001184 | scott | Tim Scott | R | SC | SSFR | Senate | Senate Foreign Relations | 2023-02-17 | 2024-12-17 | 118 | no | 0 | 0 | 0 | 0 | 0 | 0 |
| S001217\|SSAS | S001217 | scott-fl | Rick Scott | R | FL | SSAS | Senate | Senate Armed Services | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| S001217\|SSFR | S001217 | scott-fl | Rick Scott | R | FL | SSFR | Senate | Senate Foreign Relations | 2025-01-17 | 2026-12-22 | 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| S001189\|HLIG | S001189 | scott-ga | Austin Scott | R | GA | HLIG | House | House Intelligence | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| S001189\|HSAS | S001189 | scott-ga | Austin Scott | R | GA | HSAS | House | House Armed Services | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| S001185\|HSAS | S001185 | sewell | Terri A. Sewell | D | AL | HSAS | House | House Armed Services | 2023-02-17 | 2024-12-17 | 118 | no | 0 | 0 | 0 | 0 | 0 | 2 |
| S001181\|SSAS | S001181 | shaheen | Jeanne Shaheen | D | NH | SSAS | Senate | Senate Armed Services | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| S001181\|SSFR | S001181 | shaheen | Jeanne Shaheen | D | NH | SSFR | Senate | Senate Foreign Relations | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| S001232\|SSAS | S001232 | sheehy | Tim Sheehy | R | MT | SSAS | Senate | Senate Armed Services | 2025-01-17 | 2026-12-22 | 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| S001232\|SSCM | S001232 | sheehy | Tim Sheehy | R | MT | SSCM | Senate | Senate Commerce, Science, and Transportation | 2025-01-17 | 2026-12-22 | 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| S000344\|HSBA | S000344 | sherman | Brad Sherman | D | CA | HSBA | House | House Financial Services | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| S000344\|HSFA | S000344 | sherman | Brad Sherman | D | CA | HSFA | House | House Foreign Affairs | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| S001208\|HSAS | S001208 | slotkin | Elissa Slotkin | D | MI | HSAS | House | House Armed Services | 2023-02-17 | 2024-12-17 | 118 | no | 0 | 0 | 0 | 0 | 0 | 0 |
| S001208\|SSAS | S001208 | slotkin | Elissa Slotkin | D | MI | SSAS | Senate | Senate Armed Services | 2025-01-17 | 2026-12-22 | 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| S001203\|SSBK | S001203 | smith-mn | Tina Smith | D | MN | SSBK | Senate | Senate Banking, Housing, and Urban Affairs | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| S000522\|HSFA | S000522 | smith-nj | Christopher H. Smith | R | NJ | HSFA | House | House Foreign Affairs | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| S001225\|HSAS | S001225 | sorensen | Eric Sorensen | D | IL | HSAS | House | House Armed Services | 2025-01-21 | 2026-12-22 | 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| S001225\|HSSY | S001225 | sorensen | Eric Sorensen | D | IL | HSSY | House | House Science, Space, and Technology | 2023-02-17 | 2024-12-17 | 118 | no | 0 | 0 | 0 | 0 | 0 | 0 |
| S001200\|HSIF | S001200 | soto | Darren Soto | D | FL | HSIF | House | House Energy and Commerce | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| S001211\|HSZS | S001211 | stanton | Greg Stanton | D | AZ | HSZS | House | House Select Committee on China | 2025-03-04 | 2026-12-22 | 119 | yes | 0 | 0 | 0 | 0 | 0 | 34 |
| S001196\|HLIG | S001196 | stefanik | Elise M. Stefanik | R | NY | HLIG | House | House Intelligence | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| S001196\|HSAS | S001196 | stefanik | Elise M. Stefanik | R | NY | HSAS | House | House Armed Services | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| S001213\|HSBA | S001213 | steil | Bryan Steil | R | WI | HSBA | House | House Financial Services | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| S001214\|HLIG | S001214 | steube | W. Gregory Steube | R | FL | HLIG | House | House Intelligence | 2025-02-02 | 2026-12-22 | 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| S001215\|HSSY | S001215 | stevens | Haley M. Stevens | D | MI | HSSY | House | House Science, Space, and Technology | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| S001215\|HSZS | S001215 | stevens | Haley M. Stevens | D | MI | HSZS | House | House Select Committee on China | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| S001159\|HSAS | S001159 | strickland | Marilyn Strickland | D | WA | HSAS | House | House Armed Services | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| S001220\|HSAS | S001220 | strong | Dale W. Strong | R | AL | HSAS | House | House Armed Services | 2023-02-17 | 2024-12-17 | 118 | no | 0 | 0 | 0 | 0 | 0 | 0 |
| S001220\|HSSY | S001220 | strong | Dale W. Strong | R | AL | HSSY | House | House Science, Space, and Technology | 2023-02-17 | 2024-12-17 | 118 | no | 0 | 0 | 0 | 0 | 0 | 0 |
| S001188\|HSBA | S001188 | stutzman | Marlin A. Stutzman | R | IN | HSBA | House | House Financial Services | 2025-01-21 | 2026-12-22 | 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| S001230\|HSSY | S001230 | subramanyam | Suhas Subramanyam | D | VA | HSSY | House | House Science, Space, and Technology | 2025-01-21 | 2026-12-22 | 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| S001201\|HSZS | S001201 | suozzi | Thomas R. Suozzi | D | NY | HSZS | House | House Select Committee on China | 2026-09-02 | 2026-12-22 | 119 | yes | 0 | 0 | 0 | 0 | 0 | 8 |
| S001223\|HSSY | S001223 | sykes | Emilia Strong Sykes | D | OH | HSSY | House | House Science, Space, and Technology | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| T000478\|HLIG | T000478 | tenney | Claudia Tenney | R | NY | HLIG | House | House Intelligence | 2025-02-02 | 2026-12-22 | 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| T000478\|HSSY | T000478 | tenney | Claudia Tenney | R | NY | HSSY | House | House Science, Space, and Technology | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| T000250\|SLIN | T000250 | thune | John Thune | R | SD | SLIN | Senate | Senate Intelligence | 2025-01-17 | 2026-12-22 | 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| T000250\|SSCM | T000250 | thune | John Thune | R | SD | SSCM | Senate | Senate Commerce, Science, and Transportation | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| T000476\|SSBK | T000476 | tillis | Thom Tillis | R | NC | SSBK | Senate | Senate Banking, Housing, and Urban Affairs | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| T000468\|HSFA | T000468 | titus | Dina Titus | D | NV | HSFA | House | House Foreign Affairs | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| T000481\|HSBA | T000481 | tlaib | Rashida Tlaib | D | MI | HSBA | House | House Financial Services | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| T000487\|HSAS | T000487 | tokuda | Jill N. Tokuda | D | HI | HSAS | House | House Armed Services | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| T000487\|HSZS | T000487 | tokuda | Jill N. Tokuda | D | HI | HSZS | House | House Select Committee on China | 2025-03-04 | 2026-12-22 | 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| T000469\|HSIF | T000469 | tonko | Paul Tonko | D | NY | HSIF | House | House Energy and Commerce | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| T000469\|HSSY | T000469 | tonko | Paul Tonko | D | NY | HSSY | House | House Science, Space, and Technology | 2023-05-14 | 2024-12-17 | 118 | no | 0 | 0 | 0 | 0 | 0 | 0 |
| T000482\|HSIF | T000482 | trahan | Lori Trahan | D | MA | HSIF | House | House Energy and Commerce | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| T000491\|HSAS | T000491 | tran | Derek Tran | D | CA | HSAS | House | House Armed Services | 2025-01-21 | 2026-12-22 | 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| T000463\|HLIG | T000463 | turner | Michael R. Turner | R | OH | HLIG | House | House Intelligence | 2023-02-17 | 2024-12-17 | 118 | no | 0 | 0 | 0 | 0 | 0 | 0 |
| T000463\|HSAS | T000463 | turner | Michael R. Turner | R | OH | HSAS | House | House Armed Services | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| V000128\|SSBK | V000128 | vanhollen | Chris Van Hollen | D | MD | SSBK | Senate | Senate Banking, Housing, and Urban Affairs | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| V000128\|SSFR | V000128 | vanhollen | Chris Van Hollen | D | MD | SSFR | Senate | Senate Foreign Relations | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| V000135\|HSAS | V000135 | vanorden | Derrick Van Orden | R | WI | HSAS | House | House Armed Services | 2025-01-21 | 2026-12-22 | 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| V000130\|HSBA | V000130 | vargas | Juan Vargas | D | CA | HSBA | House | House Financial Services | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| V000136\|HSAS | V000136 | vasquez | Gabe Vasquez | D | NM | HSAS | House | House Armed Services | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| V000131\|HSAS | V000131 | veasey | Marc A. Veasey | D | TX | HSAS | House | House Armed Services | 2023-05-14 | 2024-12-17 | 118 | no | 0 | 0 | 0 | 0 | 0 | 0 |
| V000131\|HSIF | V000131 | veasey | Marc A. Veasey | D | TX | HSIF | House | House Energy and Commerce | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| V000081\|HSBA | V000081 | velazquez | Nydia M. Velázquez | D | NY | HSBA | House | House Financial Services | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| V000138\|HSAS | V000138 | vindman | Eugene Simon Vindman | D | VA | HSAS | House | House Armed Services | 2025-01-21 | 2026-12-22 | 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| W000812\|HLIG | W000812 | wagner | Ann Wagner | R | MO | HLIG | House | House Intelligence | 2025-02-02 | 2026-12-22 | 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| W000812\|HSBA | W000812 | wagner | Ann Wagner | R | MO | HSBA | House | House Financial Services | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| W000812\|HSFA | W000812 | wagner | Ann Wagner | R | MO | HSFA | House | House Foreign Affairs | 2023-02-17 | 2025-02-02 | 118; 119 | no | 0 | 0 | 0 | 0 | 0 | 0 |
| W000798\|HSIF | W000798 | walberg | Tim Walberg | R | MI | HSIF | House | House Energy and Commerce | 2023-02-17 | 2024-12-17 | 118 | no | 0 | 0 | 0 | 0 | 0 | 2 |
| W000805\|SLIN | W000805 | warner | Mark R. Warner | D | VA | SLIN | Senate | Senate Intelligence | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| W000805\|SSBK | W000805 | warner | Mark R. Warner | D | VA | SSBK | Senate | Senate Banking, Housing, and Urban Affairs | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| W000790\|SSBK | W000790 | warnock | Raphael G. Warnock | D | GA | SSBK | Senate | Senate Banking, Housing, and Urban Affairs | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| W000790\|SSCM | W000790 | warnock | Raphael G. Warnock | D | GA | SSCM | Senate | Senate Commerce, Science, and Transportation | 2023-02-17 | 2024-12-17 | 118 | no | 0 | 0 | 0 | 0 | 0 | 0 |
| W000817\|SSAS | W000817 | warren | Elizabeth Warren | D | MA | SSAS | Senate | Senate Armed Services | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| W000817\|SSBK | W000817 | warren | Elizabeth Warren | D | MA | SSBK | Senate | Senate Banking, Housing, and Urban Affairs | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| W000187\|HSBA | W000187 | waters | Maxine Waters | D | CA | HSBA | House | House Financial Services | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| W000814\|HSIF | W000814 | weber | Randy K. Weber, Sr. | R | TX | HSIF | House | House Energy and Commerce | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| W000814\|HSSY | W000814 | weber | Randy K. Weber, Sr. | R | TX | HSSY | House | House Science, Space, and Technology | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| W000806\|HSSY | W000806 | webster | Daniel Webster | R | FL | HSSY | House | House Science, Space, and Technology | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| W000800\|SSCM | W000800 | welch | Peter Welch | D | VT | SSCM | Senate | Senate Commerce, Science, and Transportation | 2023-02-17 | 2024-12-17 | 118 | no | 0 | 0 | 0 | 0 | 0 | 0 |
| W000437\|SLIN | W000437 | wicker | Roger F. Wicker | R | MS | SLIN | Senate | Senate Intelligence | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| W000437\|SSAS | W000437 | wicker | Roger F. Wicker | R | MS | SSAS | Senate | Senate Armed Services | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| W000437\|SSCM | W000437 | wicker | Roger F. Wicker | R | MS | SSCM | Senate | Senate Commerce, Science, and Transportation | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| W000788\|HSBA | W000788 | williams | Nikema Williams | D | GA | HSBA | House | House Financial Services | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| W000816\|HSBA | W000816 | williams-tx | Roger Williams | R | TX | HSBA | House | House Financial Services | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| W000795\|HSAS | W000795 | wilson-sc | Joe Wilson | R | SC | HSAS | House | House Armed Services | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| W000795\|HSFA | W000795 | wilson-sc | Joe Wilson | R | SC | HSFA | House | House Foreign Affairs | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| W000779\|SLIN | W000779 | wyden | Ron Wyden | D | OR | SLIN | Senate | Senate Intelligence | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| Y000064\|SLIN | Y000064 | young | Todd Young | R | IN | SLIN | Senate | Senate Intelligence | 2025-01-17 | 2026-12-22 | 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| Y000064\|SSCM | Y000064 | young | Todd Young | R | IN | SSCM | Senate | Senate Commerce, Science, and Transportation | 2023-02-17 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| Y000064\|SSFR | Y000064 | young | Todd Young | R | IN | SSFR | Senate | Senate Foreign Relations | 2023-02-17 | 2024-12-17 | 118 | no | 0 | 0 | 0 | 0 | 0 | 0 |
| Z000018\|HSFA | Z000018 | zinke | Ryan K. Zinke | R | MT | HSFA | House | House Foreign Affairs | 2024-06-28 | 2026-12-22 | 118; 119 | yes | 0 | 0 | 0 | 0 | 0 | 0 |
| Z000018\|HSSY | Z000018 | zinke | Ryan K. Zinke | R | MT | HSSY | House | House Science, Space, and Technology | 2023-05-14 | 2024-06-05 | 118 | no | 0 | 0 | 0 | 0 | 0 | 0 |
