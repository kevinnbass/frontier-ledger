# Member and candidate index

Table `network-index` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One member, former member or candidate in the wider network study, with each source type and outside spending direction.

Note: Direction matters for outside spending. The wider study overlaps the main ledger and covers a different period.

- Rows: 1085
- CSV: [network-index.csv](network-index.csv)
- Key: `id`
- Shown on the site at: `#/network`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| id | members | bioguide | 533 | 552 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| id | id | The person's ID in the wider study: a Bioguide ID, or CAND: and an FEC candidate ID; joins network-records.member_id. |
| name | string | The person's name. |
| cohort | string | Study roster, Former members and others, or Candidate only. |
| chamber | string | House or Senate. |
| state | string | Two-letter state code. |
| party | string | Party letter of the person as the wider study gives it. |
| individual_usd | usd | Gifts from network individuals counted in the wider study's member index; a different period and rules from the main ledger. |
| pac_usd | usd | Gifts from network PACs counted in the wider study's member index. |
| lobbyist_usd | usd | Gifts from network lobbyists counted in the wider study's member index. |
| outside_support_usd | usd | Outside spending in support of the person counted in the wider study. |
| outside_oppose_usd | usd | Outside spending opposing the person counted in the wider study. |
| outside_no_direction_usd | usd | Outside spending with no direction stated. |

## Rows

First 20 of 1085 rows. The whole table is the CSV.

| id | name | cohort | chamber | state | party | individual_usd | pac_usd | lobbyist_usd | outside_support_usd | outside_oppose_usd | outside_no_direction_usd |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| A000040 | John Adams | Former members & others | House | NY | D | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| A000055 | Robert B. Aderholt | Study roster | House | AL | R | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| A000121 | George Allen | Former members & others | Senate | VA | R | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| A000148 | Jake Auchincloss | Study roster | House | MA | D | 50250.00 | 0.00 | 3000.00 | 0.00 | 0.00 | 0.00 |
| A000360 | Lamar Alexander | Former members & others | Senate | TN | R | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| A000362 | Jason Altmire | Former members & others | House | PA | D | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| A000363 | Michael Arcuri | Former members & others | House | NY | D | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| A000364 | John Adler | Former members & others | House | NJ | D | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| A000367 | Justin Amash | Former members & others | House | MI | L | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| A000368 | Kelly Ayotte | Former members & others | Senate | NH | R | 0.00 | 0.00 | 0.00 | 0.00 | 1562.61 | 0.00 |
| A000369 | Mark E. Amodei | Study roster | House | NV | R | 0.00 | 0.00 | 1500.00 | 0.00 | 0.00 | 0.00 |
| A000370 | Alma S. Adams | Study roster | House | NC | D | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| A000371 | Pete Aguilar | Study roster | House | CA | D | 49500.00 | 3500.00 | 9750.00 | 0.00 | 0.00 | 0.00 |
| A000372 | Rick W. Allen | Study roster | House | GA | R | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| A000375 | Jodey C. Arrington | Study roster | House | TX | R | 0.00 | 0.00 | 1750.00 | 0.00 | 0.00 | 0.00 |
| A000376 | Colin Z. Allred | Former members & others | House | TX | D | 16800.00 | 0.00 | 0.00 | 555035.25 | 0.00 | 0.00 |
| A000377 | Kelly Armstrong | Former members & others | House | ND | R | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| A000378 | Cynthia Axne | Former members & others | House | IA | D | 8600.00 | 0.00 | 0.00 | 106176.89 | 0.00 | 0.00 |
| A000379 | Mark Alford | Study roster | House | MO | R | 0.00 | 0.00 | 500.00 | 0.00 | 0.00 | 0.00 |
| A000380 | Gabe Amo | Study roster | House | RI | D | 29500.00 | 6000.00 | 9250.00 | 129.17 | 0.00 | 0.00 |
