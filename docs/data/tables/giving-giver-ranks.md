# Giver rankings

Table `giving-giver-ranks` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One study giver group ranked by net federal personal gifts, with a link to the full profile.

Note: Amounts are dollars including signed adjustments. Category columns partition the net. WG1 dates gift 3243 June 15, 2026. Of two $5,000 gifts from Steven Bills to C00409730, the filings point to April 30 as the date of the gift the fund kept. The fund recorded receipts 20051279 on April 30 and 20229768 on June 15. ActBlue used suffix 795939335 in April and 808204481 for the June gift, June 21 payment to the fund, June 26 refund to Bills and June 28 return from the fund. The fund’s June 29 refund 500485383 cites its June 22 memo date without the original receipt ID. Count one gift. See FEC filings 1977074, 2000502, 2034260 and 2034264. Gift 1752 counts one $3,500 receipt reported by Alex Bores for NY from Jonathan Marcus of New York. Of the June 1, 2026 payments in ActBlue filing 2034264, ActBlue refunded 804701921 on June 2 and forwarded 804701779 on June 3. Campaign filing 1982842 links receipt 10066410 to memo 10066410E without the ActBlue suffix. WG1 section 19 identifies the returned payment in section19_refunds_not_taken.tsv, line 2. The forwarded payment lists P2025 in the election field. The campaign receipt and memo list P2026. Both ActBlue receipts leave the field blank. The three leading committees are ranked by net, ties by FEC ID. Committees without a unique ID do not enter the leaders. Candidate counts cover only study-identified members. Equal net amounts tie, with the next position skipped. These rows summarize giving-lines. The study count includes gift 3343. ActBlue reported a full refund in filing 2034267, line 9894482, that the study did not deduct. The nominee category cannot establish a balance. Zinc’s service memos in 2029278 repeat names from 2013337 without linking transactions. McBride’s first filing 2010744 and ActBlue filing 2034271 list the same earmark. Amendment 2047378 omits the receipt. Line 1360 counts once as published.

- Rows: 345
- CSV: [giving-giver-ranks.csv](giving-giver-ranks.csv)
- Key: `giver_id`
- Shown on the site at: `#/federal`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| giver_id | giving-givers | giver_id | 345 | 0 |
| recipient_1_id | giving-recipients | recipient_id | 345 | 0 |
| recipient_2_id | giving-recipients | recipient_id | 126 | 0 |
| recipient_3_id | giving-recipients | recipient_id | 94 | 0 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| rank | integer | One plus the number of giver groups with a larger signed net amount. |
| giver_id | id | Stable identifier of the study giver group. |
| giver_key | id | Exact name grouping key used by the study. |
| name | string | Most frequent name as filed on gift lines for this study group. |
| place | string | Town and state when the study key supplies them. |
| profile_url | url | Public link to this giver group and all its signed lines. |
| amount_usd | usd | Net dollars across all categories including adjustments. |
| gift_lines | integer | Number of gift lines, including zero-dollar lines. |
| rows | integer | Number of gift lines and adjustments combined. |
| last_gift | date | Latest date on a gift line for the group. Refund dates do not count. |
| committees | integer | Distinct FEC committee IDs on gift lines, including gifts later refunded. |
| identified_candidates | integer | Distinct members identified by the study on gift lines, by Bioguide ID. Blank where no such link is established. Other candidate identities are not inferred. |
| members_usd | usd | Signed net dollars in the study category “Members of Congress”. |
| candidates_usd | usd | Signed net dollars in the study category “Candidates not in Congress”. |
| party_usd | usd | Signed net dollars in the study category “Party committees”. |
| joint_other_usd | usd | Signed net dollars in the study category “Joint fundraising committees not tied to one member”. |
| company_pac_usd | usd | Signed net dollars in the study category “AnthroPAC”. |
| other_pacs_usd | usd | Signed net dollars in the study category “Other PACs”. |
| super_hybrid_usd | usd | Signed net dollars in the study category “Super PACs and hybrid PACs”. |
| members_other_lines_usd | usd | Study net for conduit entries outside the Members row. This includes a Senate nominee earmark on line 1361. |
| held_for_nominee_usd | usd | Study net in the nominee category. The count includes a refunded gift and does not show a current balance. |
| other_usd | usd | Signed net dollars in the study category “Gifts to a conduit itself”. |
| recipient_1_id | id | Committee at position 1 by net dollars. FEC committee ID, with ties ordered by ID. |
| recipient_1_name | string | Committee at position 1 by net dollars. Committee name from giving-recipients. |
| recipient_1_usd | usd | Committee at position 1 by net dollars. Signed amount assigned to that committee. |
| recipient_2_id | id | Committee at position 2 by net dollars. FEC committee ID, with ties ordered by ID. |
| recipient_2_name | string | Committee at position 2 by net dollars. Committee name from giving-recipients. |
| recipient_2_usd | usd | Committee at position 2 by net dollars. Signed amount assigned to that committee. |
| recipient_3_id | id | Committee at position 3 by net dollars. FEC committee ID, with ties ordered by ID. |
| recipient_3_name | string | Committee at position 3 by net dollars. Committee name from giving-recipients. |
| recipient_3_usd | usd | Committee at position 3 by net dollars. Signed amount assigned to that committee. |

## Rows

First 20 of 345 rows. The whole table is the CSV.

| rank | giver_id | giver_key | name | place | profile_url | amount_usd | gift_lines | rows | last_gift | committees | identified_candidates | members_usd | candidates_usd | party_usd | joint_other_usd | company_pac_usd | other_pacs_usd | super_hybrid_usd | members_other_lines_usd | held_for_nominee_usd | other_usd | recipient_1_id | recipient_1_name | recipient_1_usd | recipient_2_id | recipient_2_name | recipient_2_usd | recipient_3_id | recipient_3_name | recipient_3_usd |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | g-b5735afec81ca424 | LOFGREN,PETER | LOFGREN, PETER |  | https://kevinnbass.github.io/frontier-ledger/#/giver/g-b5735afec81ca424 | 2028183.01 | 158 | 159 | 2026-11-19 | 136 | 93 | 770623.00 | 45600.00 | 88600.00 | 59500.00 | 5000.00 | 48960.01 | 1009900.00 | 0.00 | 0.00 | 0.00 | C00930503 | PUBLIC FIRST | 999900.00 | C00829705 | WINNING FOR AMERICA FUND | 60123.00 | C00897918 | ONE TEAM SENATE MAJORITY | 47500.00 |
| 2 | g-8e58d62a846f0504 | ZIEGLER,DANIEL | Ziegler, Daniel |  | https://kevinnbass.github.io/frontier-ledger/#/giver/g-8e58d62a846f0504 | 1741100.00 | 152 | 155 | 2026-11-16 | 118 | 69 | 602500.00 | 102500.00 | 158600.00 | 19000.00 | 5000.00 | 25000.00 | 825000.00 | 0.00 | 3500.00 | 0.00 | C00928069 | DREAM NYC | 790000.00 | C00548818 | TEAM HUDSON | 50000.00 | C00027466 | NRSC | 44300.00 |
| 3 | g-8cbaa0de23f91696 | SAUNDERS,WILLIAM | Saunders, William |  | https://kevinnbass.github.io/frontier-ledger/#/giver/g-8cbaa0de23f91696 | 1022100.00 | 246 | 249 | 2026-11-19 | 146 | 38 | 183300.00 | 682000.00 | 70000.00 | 63300.00 | 0.00 | 15000.00 | 5000.00 | 0.00 | 3500.00 | 0.00 | C00959932 | DEMOCRATIC MAJORITY MAKER FUND | 44300.00 | C00042366 | DSCC | 40000.00 | C00750919 | OSSOFF VICTORY FUND | 33500.00 |
| 4 | g-372a579f5678225a | AMODEI, DARIO\|SAN FRANCISCO\|CA | AMODEI, DARIO | SAN FRANCISCO, CA | https://kevinnbass.github.io/frontier-ledger/#/giver/g-372a579f5678225a | 1000000.00 | 1 | 1 | 2026-05-04 | 1 |  | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 1000000.00 | 0.00 | 0.00 | 0.00 | C00930503 | PUBLIC FIRST | 1000000.00 |  |  |  |  |  |  |
| 5 | g-e353536d71471f64 | MARKOV,TODOR | Markov, Todor |  | https://kevinnbass.github.io/frontier-ledger/#/giver/g-e353536d71471f64 | 878420.00 | 185 | 186 | 2026-11-23 | 159 | 65 | 455500.00 | 229000.00 | 123300.00 | 27500.00 | 3120.00 | 35000.00 | 5000.00 | 0.00 | 0.00 | 0.00 | C00042366 | DSCC | 45300.00 | C00000935 | DCCC | 40000.00 | C00027466 | NRSC | 30000.00 |
| 6 | g-e575763eeeb9183c | BELL,MATT | Bell, Matt |  | https://kevinnbass.github.io/frontier-ledger/#/giver/g-e575763eeeb9183c | 851820.00 | 32 | 35 | 2026-11-23 | 24 | 12 | 69722.23 | 28977.77 | 0.00 | 0.00 | 3120.00 | 0.00 | 750000.00 | 0.00 | 0.00 | 0.00 | C00871368 | PROJECT 218 | 750000.00 | C00859553 | Alsobrooks Victory Fund | 12000.00 | C00744599 | HICKENLOOPER VICTORY FUND | 8500.00 |
| 7 | g-f4bf7c6b9a6445f7 | LEIKE,JAN | LEIKE, JAN |  | https://kevinnbass.github.io/frontier-ledger/#/giver/g-f4bf7c6b9a6445f7 | 841600.00 | 63 | 64 | 2026-10-29 | 50 | 20 | 115500.00 | 73500.00 | 20000.00 | 2600.00 | 5000.00 | 25000.00 | 600000.00 | 0.00 | 0.00 | 0.00 | C00930503 | PUBLIC FIRST | 400000.00 | C00928374 | JOBS AND DEMOCRACY PAC | 100000.00 | C00928390 | DEFENDING OUR VALUES PAC | 100000.00 |
| 8 | g-c792ef645f6ebfce | BILLS,STEVEN | Bills, Steven |  | https://kevinnbass.github.io/frontier-ledger/#/giver/g-c792ef645f6ebfce | 828800.00 | 176 | 177 | 2026-10-22 | 139 | 69 | 570500.00 | 106500.00 | 84300.00 | 19000.00 | 5000.00 | 30000.00 | 10000.00 | 0.00 | 3500.00 | 0.00 | C00042366 | DSCC | 44300.00 | C00750919 | OSSOFF VICTORY FUND | 20000.00 | C00895219 | MARK WARNER VICTORY FUND | 15000.00 |
| 9 | g-fe3be1337a2481fb | KRAVEC, SHAUNA\|BRIDGEPORT\|CA | KRAVEC, SHAUNA | BRIDGEPORT, CA | https://kevinnbass.github.io/frontier-ledger/#/giver/g-fe3be1337a2481fb | 500500.00 | 2 | 2 | 2026-06-11 | 2 |  | 0.00 | 500.00 | 0.00 | 0.00 | 0.00 | 0.00 | 500000.00 | 0.00 | 0.00 | 0.00 | C00930503 | PUBLIC FIRST | 500000.00 | C00896670 | MANNY RUTINEL FOR CONGRESS | 500.00 |  |  |  |
| 10 | g-f35e2e8321ec9ba5 | EHRLICH,JACOB | EHRLICH, JACOB |  | https://kevinnbass.github.io/frontier-ledger/#/giver/g-f35e2e8321ec9ba5 | 491975.20 | 30 | 33 | 2026-09-30 | 24 | 19 | 427111.57 | 0.00 | 10000.00 | 49863.63 | 5000.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | C00673715 | THUNE VICTORY COMMITTEE | 100000.00 | C00736975 | HERN VICTORY FUND | 50000.00 | C00845792 | SHEEHY VICTORY COMMITTEE | 50000.00 |
| 11 | g-b041017d07396d13 | LIN,TAO | LIN, TAO |  | https://kevinnbass.github.io/frontier-ledger/#/giver/g-b041017d07396d13 | 439874.23 | 97 | 99 | 2026-11-02 | 67 | 39 | 279074.23 | 64500.00 | 69300.00 | 12000.00 | 5000.00 | 5000.00 | 5000.00 | 0.00 | 0.00 | 0.00 | C00042366 | DSCC | 44300.00 | C00869719 | TED BUDD MAJORITY COMMITTEE 2028 | 25500.00 | C00532465 | ROUNDS FOR SENATE | 14000.00 |
| 12 | g-46208eeb19c457a8 | DENISON,CARSON | DENISON, CARSON |  | https://kevinnbass.github.io/frontier-ledger/#/giver/g-46208eeb19c457a8 | 372307.94 | 41 | 42 | 2026-11-12 | 36 | 27 | 284300.00 | 0.00 | 0.00 | 49747.93 | 0.00 | 3960.01 | 34300.00 | 0.00 | 0.00 | 0.00 | C00897918 | ONE TEAM SENATE MAJORITY | 49747.93 | C00957589 | DARLINE GRAHAM MAJORITY FUND | 47800.00 | C00573733 | SECURITY IS STRENGTH PAC | 34300.00 |
| 13 | g-b15d294aac34c576 | BROWN,THOMAS | BROWN, THOMAS |  | https://kevinnbass.github.io/frontier-ledger/#/giver/g-b15d294aac34c576 | 356500.00 | 11 | 11 | 2026-09-30 | 11 | 10 | 106500.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 250000.00 | 0.00 | 0.00 | 0.00 | C00571703 | SLF PAC | 250000.00 | C00572099 | WICKER VICTORY COMMITTEE | 75000.00 | C00367862 | MIKE ROGERS FOR CONGRESS | 3500.00 |
| 14 | g-bdc71e784f818b8a | GUPTA,RISHI | GUPTA, RISHI |  | https://kevinnbass.github.io/frontier-ledger/#/giver/g-bdc71e784f818b8a | 350000.00 | 45 | 45 | 2026-10-21 | 40 | 27 | 265500.00 | 7000.00 | 10000.00 | 47500.00 | 5000.00 | 15000.00 | 0.00 | 0.00 | 0.00 | 0.00 | C00897918 | ONE TEAM SENATE MAJORITY | 47500.00 | C00938928 | BARRY MOORE VICTORY | 17500.00 | C00957605 | MATSUI VICTORY FUND | 17500.00 |
| 15 | g-3fe77293bff96c82 | CALLAHAN,ANDREW | Callahan, Andrew |  | https://kevinnbass.github.io/frontier-ledger/#/giver/g-3fe77293bff96c82 | 349800.00 | 53 | 54 | 2026-11-01 | 49 | 25 | 229500.00 | 46000.00 | 54300.00 | 0.00 | 5000.00 | 15000.00 | 0.00 | 0.00 | 0.00 | 0.00 | C00000935 | DCCC | 44300.00 | C00838896 | SCHIFF VICTORY FUND | 25000.00 | C00903658 | FIRST STATE VICTORY FUND 2026 | 15000.00 |
| 16 | g-56d808c0dc45e830 | JOSEPH,NICHOLAS | Joseph, Nicholas |  | https://kevinnbass.github.io/frontier-ledger/#/giver/g-56d808c0dc45e830 | 347620.00 | 36 | 37 | 2026-11-23 | 20 | 7 | 45500.00 | 49000.00 | 0.00 | 0.00 | 3120.00 | 0.00 | 250000.00 | 0.00 | 0.00 | 0.00 | C00930503 | PUBLIC FIRST | 250000.00 | C00438713 | FRIENDS OF MARK WARNER | 7000.00 | C00492991 | BLUMENTHAL FOR CONNECTICUT | 7000.00 |
| 17 | g-015963a77eb209a8 | HUBINGER,EVAN | Hubinger, Evan |  | https://kevinnbass.github.io/frontier-ledger/#/giver/g-015963a77eb209a8 | 288912.00 | 63 | 65 | 2026-11-23 | 45 | 23 | 193000.00 | 51000.00 | 20000.00 | 2000.00 | 2912.00 | 20000.00 | 0.00 | 0.00 | 0.00 | 0.00 | C00957605 | MATSUI VICTORY FUND | 16500.00 | C00436998 | WYDEN FOR OREGON | 12000.00 | C00487207 | VAN HOLLEN VICTORY FUND | 12000.00 |
| 18 | g-606b6260d5c46d96 | CHEN,BRIAN | CHEN, BRIAN |  | https://kevinnbass.github.io/frontier-ledger/#/giver/g-606b6260d5c46d96 | 275041.68 | 55 | 55 | 2026-10-26 | 47 | 32 | 213500.00 | 31500.00 | 10000.00 | 0.00 | 5000.00 | 10041.68 | 5000.00 | 0.00 | 0.00 | 0.00 | C00938928 | BARRY MOORE VICTORY | 17500.00 | C00799817 | HAGEMAN VICTORY FUND | 13000.00 | C00871152 | GUTHRIE VICTORY FUND | 12500.00 |
| 19 | g-7559d45d67d2adea | TEMPLETON,ADLY | Templeton, Adly |  | https://kevinnbass.github.io/frontier-ledger/#/giver/g-7559d45d67d2adea | 257420.00 | 61 | 62 | 2026-11-23 | 43 | 22 | 132500.00 | 49000.00 | 64300.00 | 0.00 | 3120.00 | 0.00 | 5000.00 | 0.00 | 3500.00 | 0.00 | C00000935 | DCCC | 44300.00 | C00750919 | OSSOFF VICTORY FUND | 20000.00 | C00178038 | NEW HAMPSHIRE DEMOCRATIC PARTY | 10000.00 |
| 20 | g-a56b2ab877559fb1 | EDWARDSAPPELL,ELIZABETH | EDWARDS-APPELL, ELIZABETH |  | https://kevinnbass.github.io/frontier-ledger/#/giver/g-a56b2ab877559fb1 | 253063.22 | 48 | 48 | 2026-10-24 | 40 | 26 | 205563.22 | 14000.00 | 0.00 | 23500.00 | 5000.00 | 5000.00 | 0.00 | 0.00 | 0.00 | 0.00 | C00955781 | MANNY RUTINEL VICTORY FUND | 15000.00 | C00869719 | TED BUDD MAJORITY COMMITTEE 2028 | 13500.00 | C00871152 | GUTHRIE VICTORY FUND | 12913.22 |
