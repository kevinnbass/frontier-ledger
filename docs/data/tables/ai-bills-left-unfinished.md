# AI bills left unfinished

Table `ai-bills-left-unfinished` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One House or Senate bill on AI that ended without becoming law with the 115th to 118th Congress.

Note: Yearly defense, intelligence and spending bills are left out. Blank cells after came_back mean that it did not come back. came_back is a floor: a bill rewritten under a new name by a new sponsor can be missed. result_again looks only at bills that became law themselves; inside_law names a larger law that holds the wording.

- Rows: 429
- CSV: [ai-bills-left-unfinished.csv](ai-bills-left-unfinished.csv)
- Key: `measure_id`
- Shown on the site at: `#/analysis/ai-bills-that-come-back`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| measure_id | ai-chip-bills-since-2013 | measure_id | 429 | 0 |
| sponsor_id | members | bioguide | 328 | 101 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| measure_id | id | Congress and bill, such as us-118-HR8989. |
| congress | integer | Number of the Congress with which it ended. |
| bill | string | Number of the bill, such as H.R. 8989. |
| title | string | Title as the official status file displays it; very long ones are cut. |
| sponsor_id | id | Bioguide identifier of the sponsor. |
| sponsor | string | Sponsor as the official file prints the name, with party, state and district. |
| result | string | Furthest step in its own Congress. No committee vote means no full committee approval or passage recorded. Subcommittees may have voted. |
| came_back | string | yes where a bill of the next Congress is the same by the rule or by reading, and reading did not rule it out. |
| first_as | string | First bill of the next Congress that brought it back. |
| first_id | id | Congress and number of that bill. |
| first_day | date | Day on which that bill was introduced. |
| days_after | integer | Days from the start of the new Congress, January 3, to that day. |
| same_sponsor_again | string | yes where any returned version has the same sponsor. |
| result_again | string | Furthest step, such as No committee vote or Became law. Waits for a signature: both chambers had passed it by Dec. 24, 2026. The best of all returned versions. No committee vote means no full committee approval or passage recorded. Subcommittees may have voted. |
| than_before | string | That step beside the older bill’s own: Further, Same step or Less far. |
| ai_again | string | yes where a returned version is on the site’s list of AI bills. |
| inside_law | string | Law that holds at least 30 percent of the wording of the bill or of a returned version, where no version became law itself. |
| inside_law_percent | integer | Percent of that wording in the final text of the law, in runs of eight words. |
| inside_law_of | string | Its own Congress, or The next Congress: when that law was made. |
| inside_law_day | date | Day on which that law was signed or otherwise became law. |
| inside_new | string | For a bill that did not come back: a bill of the next Congress that holds at least half of its wording. |
| inside_new_percent | integer | Percent of the older bill’s wording in that new bill. |
| latest_round | string | yes for the bills that ended on January 3, 2025, the last such day before this count. Blank for the others. |
| congress_url | url | Address of the bill on congress.gov. |

## Rows

First 20 of 429 rows. The whole table is the CSV.

| measure_id | congress | bill | title | sponsor_id | sponsor | result | came_back | first_as | first_id | first_day | days_after | same_sponsor_again | result_again | than_before | ai_again | inside_law | inside_law_percent | inside_law_of | inside_law_day | inside_new | inside_new_percent | latest_round | congress_url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| us-118-HR8989 | 118 | H.R. 8989 | TAKE IT DOWN Act | S000168 | Rep. Salazar, Maria Elvira [R-FL-27] | No committee vote | yes | S. 146 | us-119-S146 | 2025-01-16 | 13 | yes | Became law | Further | yes |  |  |  |  |  |  | yes | https://www.congress.gov/bill/118th-congress/house-bill/8989 |
| us-118-S4569 | 118 | S. 4569 | TAKE IT DOWN Act | C001098 | Sen. Cruz, Ted [R-TX] | Passed one chamber | yes | S. 146 | us-119-S146 | 2025-01-16 | 13 | yes | Became law | Further | yes |  |  |  |  |  |  | yes | https://www.congress.gov/bill/118th-congress/senate-bill/4569 |
| us-118-HR6093 | 118 | H.R. 6093 | Weather Act Reauthorization Act of 2023 | L000491 | Rep. Lucas, Frank D. [R-OK-3] | Passed one chamber | yes | H.R. 3816 | us-119-HR3816 | 2025-06-06 | 154 | yes | Waits for a signature | Further | yes |  |  |  |  |  |  | yes | https://www.congress.gov/bill/118th-congress/house-bill/6093 |
| us-118-S4375 | 118 | S. 4375 | Promoting Resilient Supply Chains Act of 2024 | C000127 | Sen. Cantwell, Maria [D-WA] | No committee vote | yes | S. 257 | us-119-S257 | 2025-01-27 | 24 | yes | Waits for a signature | Further | no |  |  |  |  |  |  | yes | https://www.congress.gov/bill/118th-congress/senate-bill/4375 |
| us-118-S5601 | 118 | S. 5601 | Weather Act Reauthorization Act of 2024 | C000127 | Sen. Cantwell, Maria [D-WA] | No committee vote | yes | H.R. 3816 | us-119-HR3816 | 2025-06-06 | 154 | no | Waits for a signature | Further | yes |  |  |  |  |  |  | yes | https://www.congress.gov/bill/118th-congress/senate-bill/5601 |
| us-118-HR4814 | 118 | H.R. 4814 | Consumer Safety Technology Act | S001200 | Rep. Soto, Darren [D-FL-9] | Passed one chamber | yes | H.R. 1770 | us-119-HR1770 | 2025-03-03 | 59 | yes | Passed one chamber | Same step | yes |  |  |  |  |  |  | yes | https://www.congress.gov/bill/118th-congress/house-bill/4814 |
| us-118-HR5077 | 118 | H.R. 5077 | CREATE AI Act of 2023 | E000215 | Rep. Eshoo, Anna G. [D-CA-16] | Cleared a committee | yes | H.R. 2385 | us-119-HR2385 | 2025-03-26 | 82 | no | Passed one chamber | Further | yes |  |  |  |  |  |  | yes | https://www.congress.gov/bill/118th-congress/house-bill/5077 |
| us-118-HR7569 | 118 | H.R. 7569 | DEFIANCE Act of 2024 | O000172 | Rep. Ocasio-Cortez, Alexandria [D-NY-14] | No committee vote | yes | H.R. 3562 | us-119-HR3562 | 2025-05-21 | 138 | yes | Passed one chamber | Further | yes |  |  |  |  |  |  | yes | https://www.congress.gov/bill/118th-congress/house-bill/7569 |
| us-118-HR7832 | 118 | H.R. 7832 | Emerging Innovative Border Technologies Act | C001110 | Rep. Correa, J. Luis [D-CA-46] | Passed one chamber | yes | H.R. 993 | us-119-HR993 | 2025-02-05 | 33 | yes | Passed one chamber | Same step | yes |  |  |  |  |  |  | yes | https://www.congress.gov/bill/118th-congress/house-bill/7832 |
| us-118-HR8874 | 118 | H.R. 8874 | Modernizing All Veterans and Survivors Claims Processing Act | V000129 | Rep. Valadao, David G. [R-CA-22] | No committee vote | yes | H.R. 3854 | us-119-HR3854 | 2025-06-09 | 157 | yes | Passed one chamber | Further | yes | H.R. 9237, Number not yet published | 66 | The next Congress | 2026-12-28 |  |  | yes | https://www.congress.gov/bill/118th-congress/house-bill/8874 |
| us-118-HR9197 | 118 | H.R. 9197 | Small Business Artificial Intelligence Advancement Act | C001129 | Rep. Collins, Mike [R-GA-10] | Cleared a committee | yes | H.R. 3679 | us-119-HR3679 | 2025-06-03 | 151 | yes | Passed one chamber | Further | yes |  |  |  |  |  |  | yes | https://www.congress.gov/bill/118th-congress/house-bill/9197 |
| us-118-HR9211 | 118 | H.R. 9211 | LIFT AI Act | K000398 | Rep. Kean, Thomas H. [R-NJ-7] | Cleared a committee | yes | H.R. 5584 | us-119-HR5584 | 2025-09-26 | 266 | yes | Passed one chamber | Further | yes |  |  |  |  |  |  | yes | https://www.congress.gov/bill/118th-congress/house-bill/9211 |
| us-118-HR9459 | 118 | H.R. 9459 | PATHS Act | G000591 | Rep. Guest, Michael [R-MS-3] | Passed one chamber | yes | H.R. 1692 | us-119-HR1692 | 2025-02-27 | 55 | yes | Passed one chamber | Same step | yes |  |  |  |  |  |  | yes | https://www.congress.gov/bill/118th-congress/house-bill/9459 |
| us-118-HR9595 | 118 | H.R. 9595 | FIT Procurement Act | B001316 | Rep. Burlison, Eric [R-MO-7] | Passed one chamber | yes | H.R. 4123 | us-119-HR4123 | 2025-06-25 | 173 | yes | Passed one chamber | Same step | yes |  |  |  |  |  |  | yes | https://www.congress.gov/bill/118th-congress/house-bill/9595 |
| us-118-S2714 | 118 | S. 2714 | CREATE AI Act of 2024 | H001046 | Sen. Heinrich, Martin [D-NM] | Cleared a committee | yes | H.R. 2385 | us-119-HR2385 | 2025-03-26 | 82 | no | Passed one chamber | Further | yes |  |  |  |  |  |  | yes | https://www.congress.gov/bill/118th-congress/senate-bill/2714 |
| us-118-S3696 | 118 | S. 3696 | DEFIANCE Act of 2024 | D000563 | Sen. Durbin, Richard J. [D-IL] | Passed one chamber | yes | H.R. 3562 | us-119-HR3562 | 2025-05-21 | 138 | yes | Passed one chamber | Same step | yes |  |  |  |  |  |  | yes | https://www.congress.gov/bill/118th-congress/senate-bill/3696 |
| us-118-S4066 | 118 | S. 4066 | FIT Procurement Act | P000595 | Sen. Peters, Gary C. [D-MI] | Cleared a committee | yes | H.R. 4123 | us-119-HR4123 | 2025-06-25 | 173 | no | Passed one chamber | Further | yes |  |  |  |  |  |  | yes | https://www.congress.gov/bill/118th-congress/senate-bill/4066 |
| us-118-S4343 | 118 | S. 4343 | Fire Ready Nation Act of 2024 | C000127 | Sen. Cantwell, Maria [D-WA] | Cleared a committee | yes | S. 306 | us-119-S306 | 2025-01-29 | 26 | yes | Passed one chamber | Further | no |  |  |  |  |  |  | yes | https://www.congress.gov/bill/118th-congress/senate-bill/4343 |
| us-118-S5407 | 118 | S. 5407 | Emerging Innovative Border Technologies Act | C001113 | Sen. Cortez Masto, Catherine [D-NV] | No committee vote | yes | H.R. 993 | us-119-HR993 | 2025-02-05 | 33 | yes | Passed one chamber | Further | yes |  |  |  |  |  |  | yes | https://www.congress.gov/bill/118th-congress/senate-bill/5407 |
| us-118-HR10281 | 118 | H.R. 10281 | Promoting United States Leadership in Standards Act of 2024 | O000019 | Rep. Obernolte, Jay [R-CA-23] | No committee vote | yes | S. 1269 | us-119-S1269 | 2025-04-02 | 89 | no | Cleared a committee | Further | yes |  |  |  |  |  |  | yes | https://www.congress.gov/bill/118th-congress/house-bill/10281 |
