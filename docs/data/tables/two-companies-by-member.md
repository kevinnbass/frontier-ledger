# Gifts from Anthropic and Nvidia employees by member

Table `two-companies-by-member` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One member on the November 26, 2026 roster. All 533 members appear, including those with zero in either or both employee gift columns.

Note: Gifts dated Jan. 1, 2025 or later in filings received through Dec. 9, 2026. Both columns count individual gifts to campaigns, leadership PACs and joint fundraisers linked to a member. They exclude giving by companies and PACs. The Anthropic column also holds the eight entries this site added to contributions on Dec. 27, 2026 ($6,167.31). The Nvidia column was not searched for such gifts. The amounts describe committee receipts and establish neither a payment to the member personally nor a position on an issue. The study keeps gifts as first filed, including some changed by amendments, and includes attributed shares of joint gifts. A joint committee can distribute funds to others. Zero means no net amount counted here. Member profiles cover a longer period. Never add these figures to the ledger, WG2 or other employer comparisons. The Nvidia series can miss an employer withheld or misspelled in every filing and omits four joint committees without participants on file. For shared joint committees it gives the share per member without an underlying line table by member. The roster supplies identity only. Ignore its older employee amounts. [Method and limits](https://github.com/kevinnbass/members-claims-checked/blob/f973b23b8d19b3a017485c87a9e054dabb16b6e5/khanna_pause_new_ai_model_development_post_dec19_2026/README.md) (SHA-256 9e380272d00d33f90ec8bb3e6ac7400c0e7ee885b8d342c0a1fde7df731620b8). [Roster](https://github.com/kevinnbass/members-claims-checked/blob/f973b23b8d19b3a017485c87a9e054dabb16b6e5/khanna_pause_new_ai_model_development_post_dec19_2026/rows/tables/member_money_both_sides.tsv) (SHA-256 4cf4a955711c57d7be27b960ed999f906cfd84f3651ec2b6297c7c19dbb333b9). [Anthropic gift rows](https://github.com/kevinnbass/members-claims-checked/blob/f973b23b8d19b3a017485c87a9e054dabb16b6e5/khanna_pause_new_ai_model_development_post_dec19_2026/rows/study/employee_gifts.tsv) (SHA-256 51c04345f18d64855807933a39adf72dc45670139dd8ee45ab23f8b71a721ff8). [Nvidia member series](https://github.com/kevinnbass/members-claims-checked/blob/f973b23b8d19b3a017485c87a9e054dabb16b6e5/khanna_pause_new_ai_model_development_post_dec19_2026/rows/study/nvidia_by_corrected_rule.tsv) (SHA-256 9ea6a73634288e0af1de6efd657a2e1c968c1a0875a6fc65c5ff824e21eeadfa). [Published checks](https://github.com/kevinnbass/members-claims-checked/blob/f973b23b8d19b3a017485c87a9e054dabb16b6e5/khanna_pause_new_ai_model_development_post_dec19_2026/rows/CHECKED.json) (SHA-256 daaf707171719e081a83f23bece06a16c5f7859882411eb49caeb66d0d4742a7).

- Rows: 533
- CSV: [two-companies-by-member.csv](two-companies-by-member.csv)
- Key: `member_key`
- Shown on the site at: `#/industry/giving`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| bioguide | members | bioguide | 533 | 0 |
| member_key | members | member_key | 533 | 0 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| member_key | id | Member key shared by the study roster, both employee series and the site directory. |
| bioguide | id | Congressional Bioguide identifier on the published roster and the matching member profile. |
| member | string | Name from the roster. The site displays a name suffix last. |
| chamber | string | House or Senate on the roster date. |
| state | string | Two-letter postal code for the state represented on the roster date. |
| party | string | Party on the roster date. D means Democrat, R Republican and I independent. |
| anthropic_employee_usd | usd | Personal gifts to linked committees from people listing Anthropic. Sum of usd by member_key from gifts_from onward in the corrected employee_gifts.tsv, including its refund adjustments, plus the entries this site added on Dec. 27, 2026. |
| nvidia_employee_usd | usd | Personal gifts to linked committees from people listing Nvidia. From nvidia_by_the_corrected_lines_rule in nvidia_by_corrected_rule.tsv for this member_key, including attributed joint shares. |
| gifts_from | date | Earliest eligible gift date, inclusive, for both employers. |
| filings_through | date | Last filing receipt date considered by this comparison. Individual reports can cover shorter periods. |
| roster_date | date | Date of the roster used to match members and their committees. |
| member_url | url | Interactive member profile. Its employee ledger covers a longer period. |
| source_url | url | Published study entry at the pinned commit, with definitions and limits for both employee series. |

## Rows

First 20 of 533 rows. The whole table is the CSV.

| member_key | bioguide | member | chamber | state | party | anthropic_employee_usd | nvidia_employee_usd | gifts_from | filings_through | roster_date | member_url | source_url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| adams | A000370 | Alma S. Adams | House | NC | D | 0.00 | 0.00 | 2025-01-01 | 2026-12-09 | 2026-11-26 | https://kevinnbass.github.io/frontier-ledger/#/member/adams | https://github.com/kevinnbass/members-claims-checked/blob/f973b23b8d19b3a017485c87a9e054dabb16b6e5/khanna_pause_new_ai_model_development_post_dec19_2026/README.md |
| aderholt | A000055 | Robert B. Aderholt | House | AL | R | 0.00 | 0.00 | 2025-01-01 | 2026-12-09 | 2026-11-26 | https://kevinnbass.github.io/frontier-ledger/#/member/aderholt | https://github.com/kevinnbass/members-claims-checked/blob/f973b23b8d19b3a017485c87a9e054dabb16b6e5/khanna_pause_new_ai_model_development_post_dec19_2026/README.md |
| aguilar | A000371 | Pete Aguilar | House | CA | D | 30000.00 | 20.00 | 2025-01-01 | 2026-12-09 | 2026-11-26 | https://kevinnbass.github.io/frontier-ledger/#/member/aguilar | https://github.com/kevinnbass/members-claims-checked/blob/f973b23b8d19b3a017485c87a9e054dabb16b6e5/khanna_pause_new_ai_model_development_post_dec19_2026/README.md |
| alford | A000379 | Mark Alford | House | MO | R | 0.00 | 0.00 | 2025-01-01 | 2026-12-09 | 2026-11-26 | https://kevinnbass.github.io/frontier-ledger/#/member/alford | https://github.com/kevinnbass/members-claims-checked/blob/f973b23b8d19b3a017485c87a9e054dabb16b6e5/khanna_pause_new_ai_model_development_post_dec19_2026/README.md |
| allen | A000372 | Rick W. Allen | House | GA | R | 0.00 | 0.00 | 2025-01-01 | 2026-12-09 | 2026-11-26 | https://kevinnbass.github.io/frontier-ledger/#/member/allen | https://github.com/kevinnbass/members-claims-checked/blob/f973b23b8d19b3a017485c87a9e054dabb16b6e5/khanna_pause_new_ai_model_development_post_dec19_2026/README.md |
| alsobrooks | A000382 | Angela D. Alsobrooks | Senate | MD | D | 36000.00 | 1255.00 | 2025-01-01 | 2026-12-09 | 2026-11-26 | https://kevinnbass.github.io/frontier-ledger/#/member/alsobrooks | https://github.com/kevinnbass/members-claims-checked/blob/f973b23b8d19b3a017485c87a9e054dabb16b6e5/khanna_pause_new_ai_model_development_post_dec19_2026/README.md |
| amo | A000380 | Gabe Amo | House | RI | D | 29250.00 | 0.00 | 2025-01-01 | 2026-12-09 | 2026-11-26 | https://kevinnbass.github.io/frontier-ledger/#/member/amo | https://github.com/kevinnbass/members-claims-checked/blob/f973b23b8d19b3a017485c87a9e054dabb16b6e5/khanna_pause_new_ai_model_development_post_dec19_2026/README.md |
| amodei | A000369 | Mark E. Amodei | House | NV | R | 0.00 | 0.00 | 2025-01-01 | 2026-12-09 | 2026-11-26 | https://kevinnbass.github.io/frontier-ledger/#/member/amodei | https://github.com/kevinnbass/members-claims-checked/blob/f973b23b8d19b3a017485c87a9e054dabb16b6e5/khanna_pause_new_ai_model_development_post_dec19_2026/README.md |
| ansari | A000381 | Yassamin Ansari | House | AZ | D | 14000.00 | 42.69 | 2025-01-01 | 2026-12-09 | 2026-11-26 | https://kevinnbass.github.io/frontier-ledger/#/member/ansari | https://github.com/kevinnbass/members-claims-checked/blob/f973b23b8d19b3a017485c87a9e054dabb16b6e5/khanna_pause_new_ai_model_development_post_dec19_2026/README.md |
| armstrong | A000383 | Alan Armstrong | Senate | OK | R | 0.00 | 0.00 | 2025-01-01 | 2026-12-09 | 2026-11-26 | https://kevinnbass.github.io/frontier-ledger/#/member/armstrong | https://github.com/kevinnbass/members-claims-checked/blob/f973b23b8d19b3a017485c87a9e054dabb16b6e5/khanna_pause_new_ai_model_development_post_dec19_2026/README.md |
| arrington | A000375 | Jodey C. Arrington | House | TX | R | 0.00 | 0.00 | 2025-01-01 | 2026-12-09 | 2026-11-26 | https://kevinnbass.github.io/frontier-ledger/#/member/arrington | https://github.com/kevinnbass/members-claims-checked/blob/f973b23b8d19b3a017485c87a9e054dabb16b6e5/khanna_pause_new_ai_model_development_post_dec19_2026/README.md |
| auchincloss | A000148 | Jake Auchincloss | House | MA | D | 46250.00 | 0.00 | 2025-01-01 | 2026-12-09 | 2026-11-26 | https://kevinnbass.github.io/frontier-ledger/#/member/auchincloss | https://github.com/kevinnbass/members-claims-checked/blob/f973b23b8d19b3a017485c87a9e054dabb16b6e5/khanna_pause_new_ai_model_development_post_dec19_2026/README.md |
| babin | B001291 | Brian Babin | House | TX | R | 0.00 | 0.00 | 2025-01-01 | 2026-12-09 | 2026-11-26 | https://kevinnbass.github.io/frontier-ledger/#/member/babin | https://github.com/kevinnbass/members-claims-checked/blob/f973b23b8d19b3a017485c87a9e054dabb16b6e5/khanna_pause_new_ai_model_development_post_dec19_2026/README.md |
| bacon | B001298 | Don Bacon | House | NE | R | 0.00 | 0.00 | 2025-01-01 | 2026-12-09 | 2026-11-26 | https://kevinnbass.github.io/frontier-ledger/#/member/bacon | https://github.com/kevinnbass/members-claims-checked/blob/f973b23b8d19b3a017485c87a9e054dabb16b6e5/khanna_pause_new_ai_model_development_post_dec19_2026/README.md |
| baird | B001307 | James R. Baird | House | IN | R | 0.00 | 0.00 | 2025-01-01 | 2026-12-09 | 2026-11-26 | https://kevinnbass.github.io/frontier-ledger/#/member/baird | https://github.com/kevinnbass/members-claims-checked/blob/f973b23b8d19b3a017485c87a9e054dabb16b6e5/khanna_pause_new_ai_model_development_post_dec19_2026/README.md |
| balderson | B001306 | Troy Balderson | House | OH | R | 30000.00 | 0.00 | 2025-01-01 | 2026-12-09 | 2026-11-26 | https://kevinnbass.github.io/frontier-ledger/#/member/balderson | https://github.com/kevinnbass/members-claims-checked/blob/f973b23b8d19b3a017485c87a9e054dabb16b6e5/khanna_pause_new_ai_model_development_post_dec19_2026/README.md |
| baldwin | B001230 | Tammy Baldwin | Senate | WI | D | 7500.00 | 22.50 | 2025-01-01 | 2026-12-09 | 2026-11-26 | https://kevinnbass.github.io/frontier-ledger/#/member/baldwin | https://github.com/kevinnbass/members-claims-checked/blob/f973b23b8d19b3a017485c87a9e054dabb16b6e5/khanna_pause_new_ai_model_development_post_dec19_2026/README.md |
| balint | B001318 | Becca Balint | House | VT | D | 20500.00 | 0.00 | 2025-01-01 | 2026-12-09 | 2026-11-26 | https://kevinnbass.github.io/frontier-ledger/#/member/balint | https://github.com/kevinnbass/members-claims-checked/blob/f973b23b8d19b3a017485c87a9e054dabb16b6e5/khanna_pause_new_ai_model_development_post_dec19_2026/README.md |
| banks | B001299 | Jim Banks | Senate | IN | R | 67000.00 | 0.00 | 2025-01-01 | 2026-12-09 | 2026-11-26 | https://kevinnbass.github.io/frontier-ledger/#/member/banks | https://github.com/kevinnbass/members-claims-checked/blob/f973b23b8d19b3a017485c87a9e054dabb16b6e5/khanna_pause_new_ai_model_development_post_dec19_2026/README.md |
| barr | B001282 | Andy Barr | House | KY | R | 0.00 | 0.00 | 2025-01-01 | 2026-12-09 | 2026-11-26 | https://kevinnbass.github.io/frontier-ledger/#/member/barr | https://github.com/kevinnbass/members-claims-checked/blob/f973b23b8d19b3a017485c87a9e054dabb16b6e5/khanna_pause_new_ai_model_development_post_dec19_2026/README.md |
