# AI bills introduced again

Table `ai-bills-introduced-again` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One bill on AI that ended with its Congress, paired with one bill of the next Congress that brought it back.

Note: An older bill has a row for each newer one. Use first_return=yes for one row an older bill. The returned bill can have dropped the part on AI: see new_ai_list.

- Rows: 324
- CSV: [ai-bills-introduced-again.csv](ai-bills-introduced-again.csv)
- Key: `pair_id`
- Shown on the site at: `#/analysis/ai-bills-that-come-back`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| old_id | ai-bills-left-unfinished | measure_id | 324 | 0 |
| family_id | ai-bill-families | family_id | 324 | 0 |
| new_sponsor_id | members | bioguide | 302 | 22 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| pair_id | id | Older and newer bill. |
| congress | integer | Number of the older bill’s Congress. |
| old_id | id | Congress and number of the older bill. |
| old_bill | string | Number of the bill, such as H.R. 8989. |
| old_title | string | Title of the older bill; very long ones are cut. |
| old_sponsor_id | id | Bioguide identifier of the sponsor of the older bill. |
| old_sponsor | string | Sponsor as the official file prints the name, with party, state and district. |
| old_result | string | Furthest step of the older bill. No committee vote means no full committee approval or passage recorded. Subcommittees may have voted. |
| old_introduced | date | Day on which the older bill was introduced. |
| new_id | id | Congress and number of the newer bill. |
| new_bill | string | Number of the bill, such as H.R. 8989. |
| new_title | string | Title of the newer bill; very long ones are cut. |
| new_sponsor_id | id | Bioguide identifier of the sponsor of the newer bill. |
| new_sponsor | string | Sponsor as the official file prints the name, with party, state and district. |
| new_result | string | Furthest step, such as No committee vote or Became law. Waits for a signature: both chambers had passed it by Dec. 24, 2026. No committee vote means no full committee approval or passage recorded. Subcommittees may have voted. |
| new_introduced | date | Day on which the newer bill was introduced. |
| days_after | integer | Days from the start of the new Congress, January 3, to that day. |
| found_by | string | First sign that holds. Official link: a status file names the other bill. Same title: same title and at least 5 percent of the wording, or same short title and sponsor. Shared wording: at least half, both ways. Reading: added by hand, because the main proposal is the same. |
| shared_percent | integer | Percent of the wording the first texts share (S. 2073: the text the Senate passed), the smaller share of the two, in runs of eight words without common formulas. |
| sponsor_link | string | The newer bill’s sponsor beside the older bill: same sponsor, a cosponsor of it, a member of the other chamber (who could not sign it), or another member. |
| new_ai_list | string | yes where the newer bill is on the site’s list of AI bills. |
| first_return | string | yes for the first newer bill of each older one. |
| returns | integer | Newer bills that brought the older one back. |
| same_sponsor_again | string | yes where any of them has the older bill’s sponsor. |
| furthest_now | string | Furthest step of any of them. No committee vote means no full committee approval or passage recorded. Subcommittees may have voted. |
| family_id | id | Proposal to which both belong. |
| old_url | url | Address of the older bill on congress.gov. |
| new_url | url | Address of the newer bill on congress.gov. |

## Rows

First 20 of 324 rows. The whole table is the CSV.

| pair_id | congress | old_id | old_bill | old_title | old_sponsor_id | old_sponsor | old_result | old_introduced | new_id | new_bill | new_title | new_sponsor_id | new_sponsor | new_result | new_introduced | days_after | found_by | shared_percent | sponsor_link | new_ai_list | first_return | returns | same_sponsor_again | furthest_now | family_id | old_url | new_url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 118-HR8989/119-S146 | 118 | us-118-HR8989 | H.R. 8989 | TAKE IT DOWN Act | S000168 | Rep. Salazar, Maria Elvira [R-FL-27] | No committee vote | 2024-07-10 | us-119-S146 | S. 146 | TAKE IT DOWN Act | C001098 | Sen. Cruz, Ted [R-TX] | Became law | 2025-01-16 | 13 | Same title | 65 | Member of the other chamber | yes | yes | 2 | yes | Became law | family-118-hr8989 | https://www.congress.gov/bill/118th-congress/house-bill/8989 | https://www.congress.gov/bill/119th-congress/senate-bill/146 |
| 118-S4569/119-S146 | 118 | us-118-S4569 | S. 4569 | TAKE IT DOWN Act | C001098 | Sen. Cruz, Ted [R-TX] | Passed one chamber | 2024-06-18 | us-119-S146 | S. 146 | TAKE IT DOWN Act | C001098 | Sen. Cruz, Ted [R-TX] | Became law | 2025-01-16 | 13 | Same title | 65 | Same sponsor | yes | yes | 2 | yes | Became law | family-118-hr8989 | https://www.congress.gov/bill/118th-congress/senate-bill/4569 | https://www.congress.gov/bill/119th-congress/senate-bill/146 |
| 118-S4375/119-S257 | 118 | us-118-S4375 | S. 4375 | Promoting Resilient Supply Chains Act of 2024 | C000127 | Sen. Cantwell, Maria [D-WA] | No committee vote | 2024-05-21 | us-119-S257 | S. 257 | Promoting Resilient Supply Chains Act of 2025 | C000127 | Sen. Cantwell, Maria [D-WA] | Waits for a signature | 2025-01-27 | 24 | Same title | 42 | Same sponsor | no | yes | 2 | yes | Waits for a signature | family-118-s4375 | https://www.congress.gov/bill/118th-congress/senate-bill/4375 | https://www.congress.gov/bill/119th-congress/senate-bill/257 |
| 118-HR6093/119-HR3816 | 118 | us-118-HR6093 | H.R. 6093 | Weather Act Reauthorization Act of 2023 | L000491 | Rep. Lucas, Frank D. [R-OK-3] | Passed one chamber | 2023-10-26 | us-119-HR3816 | H.R. 3816 | Weather Act Reauthorization Act of 2025 | L000491 | Rep. Lucas, Frank D. [R-OK-3] | No committee vote | 2025-06-06 | 154 | Same title | 29 | Same sponsor | yes | yes | 3 | yes | Waits for a signature | family-118-hr6093 | https://www.congress.gov/bill/118th-congress/house-bill/6093 | https://www.congress.gov/bill/119th-congress/house-bill/3816 |
| 118-S5601/119-HR3816 | 118 | us-118-S5601 | S. 5601 | Weather Act Reauthorization Act of 2024 | C000127 | Sen. Cantwell, Maria [D-WA] | No committee vote | 2024-12-18 | us-119-HR3816 | H.R. 3816 | Weather Act Reauthorization Act of 2025 | L000491 | Rep. Lucas, Frank D. [R-OK-3] | No committee vote | 2025-06-06 | 154 | Official link | 87 | Member of the other chamber | yes | yes | 3 | no | Waits for a signature | family-118-hr6093 | https://www.congress.gov/bill/118th-congress/senate-bill/5601 | https://www.congress.gov/bill/119th-congress/house-bill/3816 |
| 118-S4343/119-S306 | 118 | us-118-S4343 | S. 4343 | Fire Ready Nation Act of 2024 | C000127 | Sen. Cantwell, Maria [D-WA] | Cleared a committee | 2024-05-15 | us-119-S306 | S. 306 | Fire Ready Nation Act of 2025 | C000127 | Sen. Cantwell, Maria [D-WA] | Passed one chamber | 2025-01-29 | 26 | Same title | 87 | Same sponsor | no | yes | 1 | yes | Passed one chamber | family-118-s4343 | https://www.congress.gov/bill/118th-congress/senate-bill/4343 | https://www.congress.gov/bill/119th-congress/senate-bill/306 |
| 118-HR7832/119-HR993 | 118 | us-118-HR7832 | H.R. 7832 | Emerging Innovative Border Technologies Act | C001110 | Rep. Correa, J. Luis [D-CA-46] | Passed one chamber | 2024-03-29 | us-119-HR993 | H.R. 993 | Emerging Innovative Border Technologies Act | C001110 | Rep. Correa, J. Luis [D-CA-46] | Passed one chamber | 2025-02-05 | 33 | Same title | 96 | Same sponsor | no | yes | 2 | yes | Passed one chamber | family-118-hr7832 | https://www.congress.gov/bill/118th-congress/house-bill/7832 | https://www.congress.gov/bill/119th-congress/house-bill/993 |
| 118-S5407/119-HR993 | 118 | us-118-S5407 | S. 5407 | Emerging Innovative Border Technologies Act | C001113 | Sen. Cortez Masto, Catherine [D-NV] | No committee vote | 2024-12-02 | us-119-HR993 | H.R. 993 | Emerging Innovative Border Technologies Act | C001110 | Rep. Correa, J. Luis [D-CA-46] | Passed one chamber | 2025-02-05 | 33 | Same title | 32 | Member of the other chamber | no | yes | 2 | yes | Passed one chamber | family-118-hr7832 | https://www.congress.gov/bill/118th-congress/senate-bill/5407 | https://www.congress.gov/bill/119th-congress/house-bill/993 |
| 118-HR9459/119-HR1692 | 118 | us-118-HR9459 | H.R. 9459 | PATHS Act | G000591 | Rep. Guest, Michael [R-MS-3] | Passed one chamber | 2024-09-06 | us-119-HR1692 | H.R. 1692 | PATHS Act | G000591 | Rep. Guest, Michael [R-MS-3] | Passed one chamber | 2025-02-27 | 55 | Same title | 91 | Same sponsor | yes | yes | 1 | yes | Passed one chamber | family-118-hr9459 | https://www.congress.gov/bill/118th-congress/house-bill/9459 | https://www.congress.gov/bill/119th-congress/house-bill/1692 |
| 118-HR4814/119-HR1770 | 118 | us-118-HR4814 | H.R. 4814 | Consumer Safety Technology Act | S001200 | Rep. Soto, Darren [D-FL-9] | Passed one chamber | 2023-07-20 | us-119-HR1770 | H.R. 1770 | Consumer Safety Technology Act | S001200 | Rep. Soto, Darren [D-FL-9] | Passed one chamber | 2025-03-03 | 59 | Same title | 64 | Same sponsor | yes | yes | 2 | yes | Passed one chamber | family-116-hr8128 | https://www.congress.gov/bill/118th-congress/house-bill/4814 | https://www.congress.gov/bill/119th-congress/house-bill/1770 |
| 118-HR5077/119-HR2385 | 118 | us-118-HR5077 | H.R. 5077 | CREATE AI Act of 2023 | E000215 | Rep. Eshoo, Anna G. [D-CA-16] | Cleared a committee | 2023-07-28 | us-119-HR2385 | H.R. 2385 | CREATE AI Act of 2026 | O000019 | Rep. Obernolte, Jay [R-CA-23] | Passed one chamber | 2025-03-26 | 82 | Official link | 92 | Cosponsor of the old bill | yes | yes | 2 | no | Passed one chamber | family-118-hr5077 | https://www.congress.gov/bill/118th-congress/house-bill/5077 | https://www.congress.gov/bill/119th-congress/house-bill/2385 |
| 118-S2714/119-HR2385 | 118 | us-118-S2714 | S. 2714 | CREATE AI Act of 2024 | H001046 | Sen. Heinrich, Martin [D-NM] | Cleared a committee | 2023-07-27 | us-119-HR2385 | H.R. 2385 | CREATE AI Act of 2026 | O000019 | Rep. Obernolte, Jay [R-CA-23] | Passed one chamber | 2025-03-26 | 82 | Official link | 91 | Member of the other chamber | yes | yes | 2 | no | Passed one chamber | family-118-hr5077 | https://www.congress.gov/bill/118th-congress/senate-bill/2714 | https://www.congress.gov/bill/119th-congress/house-bill/2385 |
| 118-HR9197/119-HR3679 | 118 | us-118-HR9197 | H.R. 9197 | Small Business Artificial Intelligence Advancement Act | C001129 | Rep. Collins, Mike [R-GA-10] | Cleared a committee | 2024-07-30 | us-119-HR3679 | H.R. 3679 | Small Business Artificial Intelligence Advancement Act | C001129 | Rep. Collins, Mike [R-GA-10] | Passed one chamber | 2025-06-03 | 151 | Official link | 94 | Same sponsor | yes | yes | 1 | yes | Passed one chamber | family-118-hr9197 | https://www.congress.gov/bill/118th-congress/house-bill/9197 | https://www.congress.gov/bill/119th-congress/house-bill/3679 |
| 118-HR8874/119-HR3854 | 118 | us-118-HR8874 | H.R. 8874 | Modernizing All Veterans and Survivors Claims Processing Act | V000129 | Rep. Valadao, David G. [R-CA-22] | No committee vote | 2024-06-27 | us-119-HR3854 | H.R. 3854 | Modernizing All Veterans and Survivors | V000129 | Rep. Valadao, David G. [R-CA-22] | Passed one chamber | 2025-06-09 | 157 | Same title | 28 | Same sponsor | yes | yes | 1 | yes | Passed one chamber | family-118-hr8874 | https://www.congress.gov/bill/118th-congress/house-bill/8874 | https://www.congress.gov/bill/119th-congress/house-bill/3854 |
| 118-HR9595/119-HR4123 | 118 | us-118-HR9595 | H.R. 9595 | FIT Procurement Act | B001316 | Rep. Burlison, Eric [R-MO-7] | Passed one chamber | 2024-09-16 | us-119-HR4123 | H.R. 4123 | FIT Procurement Act | B001316 | Rep. Burlison, Eric [R-MO-7] | Passed one chamber | 2025-06-25 | 173 | Same title | 100 | Same sponsor | yes | yes | 1 | yes | Passed one chamber | family-118-hr9595 | https://www.congress.gov/bill/118th-congress/house-bill/9595 | https://www.congress.gov/bill/119th-congress/house-bill/4123 |
| 118-S4066/119-HR4123 | 118 | us-118-S4066 | S. 4066 | FIT Procurement Act | P000595 | Sen. Peters, Gary C. [D-MI] | Cleared a committee | 2024-03-22 | us-119-HR4123 | H.R. 4123 | FIT Procurement Act | B001316 | Rep. Burlison, Eric [R-MO-7] | Passed one chamber | 2025-06-25 | 173 | Same title | 30 | Member of the other chamber | yes | yes | 1 | no | Passed one chamber | family-118-hr9595 | https://www.congress.gov/bill/118th-congress/senate-bill/4066 | https://www.congress.gov/bill/119th-congress/house-bill/4123 |
| 118-HR9211/119-HR5584 | 118 | us-118-HR9211 | H.R. 9211 | LIFT AI Act | K000398 | Rep. Kean, Thomas H. [R-NJ-7] | Cleared a committee | 2024-07-30 | us-119-HR5584 | H.R. 5584 | LIFT AI Act | K000398 | Rep. Kean, Thomas H. [R-NJ-7] | Passed one chamber | 2025-09-26 | 266 | Same title | 64 | Same sponsor | yes | yes | 2 | yes | Passed one chamber | family-118-hr9211 | https://www.congress.gov/bill/118th-congress/house-bill/9211 | https://www.congress.gov/bill/119th-congress/house-bill/5584 |
| 118-HR7569/119-HR3562 | 118 | us-118-HR7569 | H.R. 7569 | DEFIANCE Act of 2024 | O000172 | Rep. Ocasio-Cortez, Alexandria [D-NY-14] | No committee vote | 2024-03-06 | us-119-HR3562 | H.R. 3562 | DEFIANCE Act of 2025 | O000172 | Rep. Ocasio-Cortez, Alexandria [D-NY-14] | No committee vote | 2025-05-21 | 138 | Same title | 36 | Same sponsor | yes | yes | 2 | yes | Passed one chamber | family-118-hr7569 | https://www.congress.gov/bill/118th-congress/house-bill/7569 | https://www.congress.gov/bill/119th-congress/house-bill/3562 |
| 118-S3696/119-HR3562 | 118 | us-118-S3696 | S. 3696 | DEFIANCE Act of 2024 | D000563 | Sen. Durbin, Richard J. [D-IL] | Passed one chamber | 2024-01-30 | us-119-HR3562 | H.R. 3562 | DEFIANCE Act of 2025 | O000172 | Rep. Ocasio-Cortez, Alexandria [D-NY-14] | No committee vote | 2025-05-21 | 138 | Official link | 36 | Member of the other chamber | yes | yes | 2 | yes | Passed one chamber | family-118-hr7569 | https://www.congress.gov/bill/118th-congress/senate-bill/3696 | https://www.congress.gov/bill/119th-congress/house-bill/3562 |
| 118-HR7533/119-HR67 | 118 | us-118-HR7533 | H.R. 7533 | Modernizing Retrospective Regulatory Review Act | B001302 | Rep. Biggs, Andy [R-AZ-5] | Cleared a committee | 2024-03-05 | us-119-HR67 | H.R. 67 | Modernizing Retrospective Regulatory Review | B001302 | Rep. Biggs, Andy [R-AZ-5] | Cleared a committee | 2025-01-03 | 0 | Same title | 80 | Same sponsor | yes | yes | 2 | yes | Cleared a committee | family-118-hr7533 | https://www.congress.gov/bill/118th-congress/house-bill/7533 | https://www.congress.gov/bill/119th-congress/house-bill/67 |
