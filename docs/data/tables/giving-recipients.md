# Receiving and holding committees

Table `giving-recipients` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One FEC committee ID with the lines and signed dollars assigned to it in giving-lines.

Note: Committees can appear in more than one category. A conduit may hold money for someone else. WG1 dates gift 3243 June 15, 2026. Of two $5,000 gifts from Steven Bills to C00409730, the filings point to April 30 as the date of the gift the fund kept. The fund recorded receipts 20051279 on April 30 and 20229768 on June 15. ActBlue used suffix 795939335 in April and 808204481 for the June gift, June 21 payment to the fund, June 26 refund to Bills and June 28 return from the fund. The fund’s June 29 refund 500485383 cites its June 22 memo date without the original receipt ID. Count one gift. See FEC filings 1977074, 2000502, 2034260 and 2034264. Gift 1752 counts one $3,500 receipt reported by Alex Bores for NY from Jonathan Marcus of New York. Of the June 1, 2026 payments in ActBlue filing 2034264, ActBlue refunded 804701921 on June 2 and forwarded 804701779 on June 3. Campaign filing 1982842 links receipt 10066410 to memo 10066410E without the ActBlue suffix. WG1 section 19 identifies the returned payment in section19_refunds_not_taken.tsv, line 2. The forwarded payment lists P2025 in the election field. The campaign receipt and memo list P2026. Both ActBlue receipts leave the field blank. The nine cents corrections without a unique committee add $4.54 to the gift lines and giver totals. The FEC committee master supplies 37 labels from its Nov. 26, 2026 snapshot. Labels follow the published study. Three June 2026 gifts to Graham for Maine (C00916437) remain in Other PACs as published. Its Senate campaign designation changed in October. See FEC files 1923912, 1997298 and 2027026. The study count includes gift 3343. ActBlue reported a full refund in filing 2034267, line 9894482, that the study did not deduct. The nominee category cannot establish a balance. Zinc’s service memos in 2029278 repeat names from 2013337 without linking transactions. McBride’s first filing 2010744 and ActBlue filing 2034271 list the same earmark. Amendment 2047378 omits the receipt. Line 1360 counts once as published.

- Rows: 550
- CSV: [giving-recipients.csv](giving-recipients.csv)
- Key: `recipient_id`
- Shown on the site at: `#/federal`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| payee_key | recipients | recipient_key | 335 | 0 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| recipient_id | id | FEC ID of the committee carried by the count. |
| name | string | Committee label, with gift-date names for the two committees the study reclassified. |
| name_basis | string | Source of the display name. FEC committee master labels reflect its Nov. 26, 2026 snapshot. |
| name_url | url | Public source of this name, including the FEC archive for snapshot names. The payee link supplies a name when this field is blank. |
| categories | list | Study category keys separated by a vertical bar. |
| givers | integer | Distinct study keys among this committee's gift and adjustment rows. |
| payee_key | id | Existing recipient page key where the same FEC ID occurs in contributions. |
| committee_url | url | FEC committee page. |
| gift_lines | integer | Count of gift lines before counting any adjustment rows. |
| rows | integer | Number of gift and adjustment rows assigned to this committee. |
| amount_usd | usd | Net counted amount assigned to this committee across categories. |

## Rows

First 20 of 550 rows. The whole table is the CSV.

| recipient_id | name | name_basis | name_url | categories | givers | payee_key | committee_url | gift_lines | rows | amount_usd |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| C00000935 | DCCC | counted lines | https://github.com/kevinnbass/congress-nvidia-posts-anthropic-gifts/blob/0f689c336143c80369e2b74cca0f3b345b7da8db/figures/WG1-all-federal-giving-by-people-who-name-anthropic-by-category/record/donor_other_federal.tsv#L101 | party | 5 |  | https://www.fec.gov/data/committee/C00000935/ | 8 | 8 | 173600.00 |
| C00010603 | DNC SERVICES CORP / DEMOCRATIC NATIONAL COMMITTEE | counted lines | https://github.com/kevinnbass/congress-nvidia-posts-anthropic-gifts/blob/0f689c336143c80369e2b74cca0f3b345b7da8db/figures/WG1-all-federal-giving-by-people-who-name-anthropic-by-category/record/donor_other_federal.tsv#L592 | party | 3 |  | https://www.fec.gov/data/committee/C00010603/ | 26 | 26 | 1810.00 |
| C00027466 | NRSC | counted lines | https://github.com/kevinnbass/congress-nvidia-posts-anthropic-gifts/blob/0f689c336143c80369e2b74cca0f3b345b7da8db/figures/WG1-all-federal-giving-by-people-who-name-anthropic-by-category/record/donor_other_federal.tsv#L92 | party | 5 |  | https://www.fec.gov/data/committee/C00027466/ | 7 | 7 | 167900.00 |
| C00042366 | DSCC | counted lines | https://github.com/kevinnbass/congress-nvidia-posts-anthropic-gifts/blob/0f689c336143c80369e2b74cca0f3b345b7da8db/figures/WG1-all-federal-giving-by-people-who-name-anthropic-by-category/record/donor_other_federal.tsv#L34 | party | 8 |  | https://www.fec.gov/data/committee/C00042366/ | 13 | 13 | 269500.00 |
| C00075820 | NRCC | counted lines | https://github.com/kevinnbass/congress-nvidia-posts-anthropic-gifts/blob/0f689c336143c80369e2b74cca0f3b345b7da8db/figures/WG1-all-federal-giving-by-people-who-name-anthropic-by-category/record/donor_other_federal.tsv#L91 | party | 2 |  | https://www.fec.gov/data/committee/C00075820/ | 2 | 2 | 59300.00 |
| C00089243 | MASSACHUSETTS DEMOCRATIC STATE COMMITTEE - FED FUND | counted lines | https://github.com/kevinnbass/congress-nvidia-posts-anthropic-gifts/blob/0f689c336143c80369e2b74cca0f3b345b7da8db/figures/WG1-all-federal-giving-by-people-who-name-anthropic-by-category/record/donor_other_federal.tsv#L54 | party | 8 |  | https://www.fec.gov/data/committee/C00089243/ | 8 | 8 | 78000.00 |
| C00104471 | NEW JERSEY DEMOCRATIC STATE COMMITTEE | counted lines | https://github.com/kevinnbass/congress-nvidia-posts-anthropic-gifts/blob/0f689c336143c80369e2b74cca0f3b345b7da8db/figures/WG1-all-federal-giving-by-people-who-name-anthropic-by-category/record/donor_other_federal.tsv#L57 | party | 3 |  | https://www.fec.gov/data/committee/C00104471/ | 3 | 3 | 30000.00 |
| C00105668 | CALIFORNIA DEMOCRATIC PARTY | counted lines | https://github.com/kevinnbass/congress-nvidia-posts-anthropic-gifts/blob/0f689c336143c80369e2b74cca0f3b345b7da8db/figures/WG1-all-federal-giving-by-people-who-name-anthropic-by-category/record/donor_other_federal.tsv#L369 | party | 1 |  | https://www.fec.gov/data/committee/C00105668/ | 2 | 2 | 295.00 |
| C00147512 | CONGRESSIONAL BLACK CAUCUS PAC | counted lines | https://github.com/kevinnbass/congress-nvidia-posts-anthropic-gifts/blob/0f689c336143c80369e2b74cca0f3b345b7da8db/figures/WG1-all-federal-giving-by-people-who-name-anthropic-by-category/record/donor_other_federal.tsv#L214 | other_pacs | 1 |  | https://www.fec.gov/data/committee/C00147512/ | 6 | 6 | 222.00 |
| C00154625 | KAPTUR FOR CONGRESS | counted lines | https://github.com/kevinnbass/congress-nvidia-posts-anthropic-gifts/blob/0f689c336143c80369e2b74cca0f3b345b7da8db/figures/WG1-all-federal-giving-by-people-who-name-anthropic-by-category/record/donor_gifts.tsv#L662 | members | 2 | C00154625 | https://www.fec.gov/data/committee/C00154625/ | 2 | 2 | 4500.00 |
| C00165159 | REPUBLICAN MAINSTREET PARTNERSHIP PAC | counted lines | https://github.com/kevinnbass/congress-nvidia-posts-anthropic-gifts/blob/0f689c336143c80369e2b74cca0f3b345b7da8db/figures/WG1-all-federal-giving-by-people-who-name-anthropic-by-category/record/donor_other_federal.tsv#L519 | other_pacs | 3 |  | https://www.fec.gov/data/committee/C00165159/ | 3 | 3 | 12920.02 |
| C00165548 | SAC PAC | counted lines | https://github.com/kevinnbass/congress-nvidia-posts-anthropic-gifts/blob/0f689c336143c80369e2b74cca0f3b345b7da8db/figures/WG1-all-federal-giving-by-people-who-name-anthropic-by-category/record/donor_gifts.tsv#L65 | members | 2 | C00165548 | https://www.fec.gov/data/committee/C00165548/ | 2 | 2 | 10000.00 |
| C00178038 | NEW HAMPSHIRE DEMOCRATIC PARTY | FEC committee master, 2026-11-26 | https://www.fec.gov/files/bulk-downloads/2026/cm26.zip | party | 6 |  | https://www.fec.gov/data/committee/C00178038/ | 6 | 6 | 60000.00 |
| C00191247 | ALASKA DEMOCRATIC PARTY- FEDERAL | counted lines | https://github.com/kevinnbass/congress-nvidia-posts-anthropic-gifts/blob/0f689c336143c80369e2b74cca0f3b345b7da8db/figures/WG1-all-federal-giving-by-people-who-name-anthropic-by-category/record/donor_other_federal.tsv#L374 | party | 1 |  | https://www.fec.gov/data/committee/C00191247/ | 1 | 2 | 1111.11 |
| C00196774 | THE MARKEY COMMITTEE | counted lines | https://github.com/kevinnbass/congress-nvidia-posts-anthropic-gifts/blob/0f689c336143c80369e2b74cca0f3b345b7da8db/figures/WG1-all-federal-giving-by-people-who-name-anthropic-by-category/record/donor_gifts.tsv#L907 | members | 1 | C00196774 | https://www.fec.gov/data/committee/C00196774/ | 1 | 1 | 3500.00 |
| C00208991 | NEVADA STATE DEMOCRATIC PARTY | counted lines | https://github.com/kevinnbass/congress-nvidia-posts-anthropic-gifts/blob/0f689c336143c80369e2b74cca0f3b345b7da8db/figures/WG1-all-federal-giving-by-people-who-name-anthropic-by-category/record/section19_added_lines.tsv#L96 | party | 1 |  | https://www.fec.gov/data/committee/C00208991/ | 2 | 2 | 103.00 |
| C00226928 | PALLONE FOR CONGRESS | counted lines | https://github.com/kevinnbass/congress-nvidia-posts-anthropic-gifts/blob/0f689c336143c80369e2b74cca0f3b345b7da8db/figures/WG1-all-federal-giving-by-people-who-name-anthropic-by-category/record/donor_gifts.tsv#L40 | members | 8 | C00226928 | https://www.fec.gov/data/committee/C00226928/ | 11 | 11 | 38300.00 |
| C00238907 | THE REED COMMITTEE | counted lines | https://github.com/kevinnbass/congress-nvidia-posts-anthropic-gifts/blob/0f689c336143c80369e2b74cca0f3b345b7da8db/figures/WG1-all-federal-giving-by-people-who-name-anthropic-by-category/record/donor_gifts.tsv#L119 | members | 8 | C00238907 | https://www.fec.gov/data/committee/C00238907/ | 16 | 16 | 53500.00 |
| C00255562 | FRIENDS OF JIM CLYBURN | counted lines | https://github.com/kevinnbass/congress-nvidia-posts-anthropic-gifts/blob/0f689c336143c80369e2b74cca0f3b345b7da8db/figures/WG1-all-federal-giving-by-people-who-name-anthropic-by-category/record/donor_gifts.tsv#L152 | members | 5 | C00255562 | https://www.fec.gov/data/committee/C00255562/ | 5 | 5 | 17500.00 |
| C00257642 | PEOPLE FOR PATTY MURRAY | counted lines | https://github.com/kevinnbass/congress-nvidia-posts-anthropic-gifts/blob/0f689c336143c80369e2b74cca0f3b345b7da8db/figures/WG1-all-federal-giving-by-people-who-name-anthropic-by-category/record/donor_gifts.tsv#L15 | members | 8 | C00257642 | https://www.fec.gov/data/committee/C00257642/ | 13 | 13 | 44500.00 |
