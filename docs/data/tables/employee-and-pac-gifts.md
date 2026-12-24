# Employee gifts beside each company’s PAC

Table `employee-and-pac-gifts` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One company, with the members its own PAC paid and how many of them also reached the gift line in personal gifts.

Note: The gift line is a net total per member, across campaign committees, leadership PACs and joint fundraising committees linked to the member. Counts at other lines are in later columns. Shares are fractions of one. Personal gifts and PAC payments are counted as members, never added as dollars.

- Rows: 19
- CSV: [employee-and-pac-gifts.csv](employee-and-pac-gifts.csv)
- Key: `company_key`
- Shown on the site at: `#/analysis/employee-and-pac-gifts`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| company | giving-by-employer | employer | 19 | 0 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| company_key | id | Short key for the company in the study. |
| company | string | Name of the company. |
| ranked | boolean | Whether the study ranked the company under the group size rules it set in advance. |
| share_place | integer | Place by the share of PAC recipients who reached the gift line. Blank if not ranked. |
| difference_place | integer | Place by the difference between the two shares. Blank if not ranked. |
| pac_ids | list | FEC committee IDs of the company’s own PAC or PACs. |
| pac_recipients | integer | Members whose linked committees had money from the PAC after refunds. |
| pac_recipients_1000 | integer | Those recipients whose linked committees also had the gift line or more from employees. |
| pac_recipients_share | number | Second count divided by the first. Blank with no recipients. |
| pac_recipients_label | string | The two counts as text. |
| other_members | integer | Members the PAC had not paid. |
| other_members_1000 | integer | Those other members who reached the gift line in employee gifts. |
| other_members_share | number | Share of the other members who reached the gift line. |
| other_members_label | string | The two counts for other members as text. |
| difference_points | number | Share of PAC recipients minus share of other members, in points per hundred. |
| not_ranked_because | string | Why the study left the company out of the ranking. |
| gift_line_usd | usd | Net personal gifts per member needed to count. |
| gifts_from | date | First gift date counted. |
| employee_reports_through | date | Last date in the archive of employee gifts. |
| pac_reports_through | date | Last date covered by the PAC reports. |
| higher_line_usd | usd | A second, higher gift line this site also counted. |
| pac_recipients_higher | integer | PAC recipients who reached the higher line in employee gifts. |
| other_members_higher | integer | Other members who reached the higher line. |
| pac_recipients_any_gift | integer | PAC recipients with any net employee gifts. |
| other_members_any_gift | integer | Other members with any net employee gifts. |
| half_at_any_gift | boolean | Whether at least half of the PAC recipients had any net employee gifts. |
| campaign_recipients | integer | Members whose campaign committees alone had money from the PAC after refunds. |
| campaign_recipients_1000 | integer | Those members whose campaign committees alone also reached the gift line. |
| campaign_others_1000 | integer | Other members whose campaign committees alone reached the gift line. |
| largest_recipients | integer | The PAC’s 87 largest recipients with ties, or all of them if fewer. |
| largest_recipients_1000 | integer | Those largest recipients who reached the gift line. |

## Rows

All 19 rows.

| company_key | company | ranked | share_place | difference_place | pac_ids | pac_recipients | pac_recipients_1000 | pac_recipients_share | pac_recipients_label | other_members | other_members_1000 | other_members_share | other_members_label | difference_points | not_ranked_because | gift_line_usd | gifts_from | employee_reports_through | pac_reports_through | higher_line_usd | pac_recipients_higher | other_members_higher | pac_recipients_any_gift | other_members_any_gift | half_at_any_gift | campaign_recipients | campaign_recipients_1000 | campaign_others_1000 | largest_recipients | largest_recipients_1000 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| anthropic | Anthropic | true | 1 | 1 | C00946111 | 87 | 74 | 0.850575 | 74 of 87 | 446 | 134 | 0.300448 | 134 of 446 | 55.0 |  | 1000 | 2025-01-01 | 2026-12-03 | 2026-11-23 | 3500 | 74 | 127 | 74 | 141 | true | 76 | 41 | 109 | 87 | 74 |
| google | Google | true | 2 | 5 | C00428623 | 262 | 108 | 0.412214 | 108 of 262 | 271 | 67 | 0.247232 | 67 of 271 | 16.5 |  | 1000 | 2025-01-01 | 2026-12-03 | 2026-11-23 | 3500 | 83 | 45 | 163 | 119 | true | 228 | 97 | 67 | 88 | 52 |
| microsoft | Microsoft | true | 3 | 3 | C00227546 | 191 | 74 | 0.387435 | 74 of 191 | 342 | 60 | 0.175439 | 60 of 342 | 21.2 |  | 1000 | 2025-01-01 | 2026-12-03 | 2026-11-23 | 3500 | 61 | 34 | 111 | 148 | true | 151 | 50 | 54 | 94 | 49 |
| meta | Meta | true | 4 | 4 | C00502906 | 96 | 31 | 0.322917 | 31 of 96 | 437 | 65 | 0.148741 | 65 of 437 | 17.4 |  | 1000 | 2025-01-01 | 2026-12-03 | 2026-11-23 | 3500 | 22 | 35 | 48 | 143 | true | 93 | 26 | 55 | 96 | 31 |
| qualcomm | Qualcomm | true | 5 | 2 | C00339085 | 28 | 8 | 0.285714 | 8 of 28 | 505 | 27 | 0.053465 | 27 of 505 | 23.2 |  | 1000 | 2025-01-01 | 2026-12-03 | 2026-11-23 | 3500 | 6 | 17 | 12 | 96 | false | 22 | 3 | 26 | 28 | 8 |
| amazon | Amazon | true | 6 | 9 | C00360354 | 261 | 66 | 0.252874 | 66 of 261 | 272 | 46 | 0.169118 | 46 of 272 | 8.4 |  | 1000 | 2025-01-01 | 2026-12-03 | 2026-11-23 | 3500 | 24 | 18 | 166 | 173 | true | 213 | 55 | 51 | 88 | 36 |
| jpmorgan_chase | JPMorgan Chase | true | 7 | 10 | C00104299 \| C00128512 | 179 | 45 | 0.251397 | 45 of 179 | 354 | 67 | 0.189266 | 67 of 354 | 6.2 |  | 1000 | 2025-01-01 | 2026-12-03 | 2026-11-23 | 3500 | 32 | 43 | 83 | 149 | false | 153 | 37 | 69 | 92 | 32 |
| comcast | Comcast | true | 8 | 7 | C00248716 | 257 | 60 | 0.233463 | 60 of 257 | 276 | 30 | 0.108696 | 30 of 276 | 12.5 |  | 1000 | 2025-01-01 | 2026-12-03 | 2026-11-23 | 3500 | 39 | 14 | 121 | 83 | false | 201 | 40 | 26 | 87 | 41 |
| goldman_sachs | Goldman Sachs | true | 9 | 6 | C00350744 | 163 | 38 | 0.233129 | 38 of 163 | 370 | 39 | 0.105405 | 39 of 370 | 12.8 |  | 1000 | 2025-01-01 | 2026-12-03 | 2026-11-23 | 3500 | 28 | 18 | 59 | 68 | false | 151 | 31 | 36 | 87 | 30 |
| att | AT&T | true | 10 | 14 | C00109017 \| C00377044 | 329 | 56 | 0.170213 | 56 of 329 | 204 | 33 | 0.161765 | 33 of 204 | 0.8 |  | 1000 | 2025-01-01 | 2026-12-03 | 2026-11-23 | 3500 | 19 | 11 | 185 | 112 | true | 308 | 46 | 34 | 94 | 24 |
| broadcom | Broadcom | true | 11 | 8 | C00680504 | 42 | 7 | 0.166667 | 7 of 42 | 491 | 26 | 0.052953 | 26 of 491 | 11.4 |  | 1000 | 2025-01-01 | 2026-12-03 | 2026-11-23 | 3500 | 5 | 13 | 22 | 128 | true | 33 | 4 | 26 | 42 | 7 |
| intel | Intel | true | 12 | 11 | C00125641 | 67 | 9 | 0.134328 | 9 of 67 | 466 | 39 | 0.083691 | 39 of 466 | 5.1 |  | 1000 | 2025-01-01 | 2026-12-03 | 2026-11-23 | 3500 | 3 | 10 | 40 | 121 | true | 60 | 7 | 37 | 67 | 9 |
| lockheed_martin | Lockheed Martin | true | 13 | 12 | C00303024 | 326 | 43 | 0.131902 | 43 of 326 | 207 | 23 | 0.111111 | 23 of 207 | 2.1 |  | 1000 | 2025-01-01 | 2026-12-03 | 2026-11-23 | 3500 | 11 | 8 | 154 | 89 | false | 304 | 35 | 19 | 88 | 26 |
| boeing | Boeing | true | 14 | 13 | C00142711 | 306 | 37 | 0.120915 | 37 of 306 | 227 | 25 | 0.110132 | 25 of 227 | 1.1 |  | 1000 | 2025-01-01 | 2026-12-03 | 2026-11-23 | 3500 | 15 | 11 | 164 | 134 | true | 287 | 33 | 23 | 99 | 29 |
| walmart | Walmart | true | 15 | 16 | C00093054 | 344 | 39 | 0.113372 | 39 of 344 | 189 | 27 | 0.142857 | 27 of 189 | -2.9 |  | 1000 | 2025-01-01 | 2026-12-03 | 2026-11-23 | 3500 | 13 | 9 | 211 | 117 | true | 304 | 22 | 27 | 105 | 19 |
| pfizer | Pfizer | true | 16 | 15 | C00016683 | 201 | 12 | 0.059701 | 12 of 201 | 332 | 22 | 0.066265 | 22 of 332 | -0.7 |  | 1000 | 2025-01-01 | 2026-12-03 | 2026-11-23 | 3500 | 5 | 6 | 56 | 87 | false | 176 | 9 | 20 | 95 | 6 |
| amd | AMD | false |  |  | C00404483 | 13 | 2 | 0.153846 | 2 of 13 | 520 | 22 | 0.042308 | 22 of 520 | 11.2 | Fewer than 20 members received its PAC’s money. | 1000 | 2025-01-01 | 2026-12-03 | 2026-11-23 | 3500 | 1 | 7 | 3 | 79 | false | 10 | 2 | 22 | 13 | 2 |
| micron | Micron | false |  |  | C00443671 | 45 | 2 | 0.044444 | 2 of 45 | 488 | 3 | 0.006148 | 3 of 488 | 3.8 | Fewer than 20 members reached the employee gift line. | 1000 | 2025-01-01 | 2026-12-03 | 2026-11-23 | 3500 | 0 | 1 | 9 | 50 | false | 44 | 2 | 3 | 45 | 2 |
| nvidia | Nvidia | false |  |  | C00960070 | 0 | 0 |  | None | 533 | 55 | 0.103189 | 55 of 533 |  | Fewer than 20 members received its PAC’s money. | 1000 | 2025-01-01 | 2026-12-03 | 2026-11-23 | 3500 | 0 | 20 | 0 | 147 | false | 0 | 0 | 53 | 0 | 0 |
