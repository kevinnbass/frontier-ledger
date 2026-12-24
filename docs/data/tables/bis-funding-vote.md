# Banking senators on the fiscal 2026 spending law

Table `bis-funding-vote` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One member of the Senate Banking Committee, with the vote on passage of H.R. 6938.

Note: The vote was on a package of three spending bills, not on the Bureau of Industry and Security alone. Committee seats are from pages saved on Dec. 19, 2026.

- Rows: 24
- CSV: [bis-funding-vote.csv](bis-funding-vote.csv)
- Key: `bioguide`
- Shown on the site at: `#/analysis/bis-funding-vote`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| bioguide | members | bioguide | 24 | 0 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| member_key | id | The site’s short key for the member, used in the address of the member’s page. |
| member | string | The member’s name as the site shows it. |
| bioguide | id | The member’s Bioguide ID. |
| chamber | string | House or Senate on the site’s roster date. |
| state | string | Two-letter postal code. |
| party | string | D means Democrat, R Republican and I independent. |
| roster_order | integer | Place on the Banking Committee’s own list. |
| vote | string | Vote as the Senate roll call prints it. |
| appropriations | string | Whether the senator is on the Appropriations Committee. |
| commerce_subcommittee | string | Whether the senator is on the Appropriations subcommittee for Commerce, Justice and Science. |
| senate_yeas | integer | Yes votes in the whole Senate. |
| senate_nays | integer | No votes in the whole Senate. |
| vote_date | date | Date of the roll call. |
| roll_call | integer | Senate roll call number. |
| bill | string | Number of the bill voted on. |
| congress | integer | Number of the Congress. |
| vote_url | url | The Senate’s page for the roll call. |

## Rows

All 24 rows.

| member_key | member | bioguide | chamber | state | party | roster_order | vote | appropriations | commerce_subcommittee | senate_yeas | senate_nays | vote_date | roll_call | bill | congress | vote_url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| scott | Tim Scott | S001184 | Senate | SC | R | 1 | Yea | no | no | 82 | 15 | 2026-01-15 | 11 | H.R. 6938 | 119 | https://www.senate.gov/legislative/LIS/roll_call_votes/vote1192/vote_119_2_00011.htm |
| crapo | Mike Crapo | C000880 | Senate | ID | R | 2 | Yea | no | no | 82 | 15 | 2026-01-15 | 11 | H.R. 6938 | 119 | https://www.senate.gov/legislative/LIS/roll_call_votes/vote1192/vote_119_2_00011.htm |
| rounds | Mike Rounds | R000605 | Senate | SD | R | 3 | Yea | yes | no | 82 | 15 | 2026-01-15 | 11 | H.R. 6938 | 119 | https://www.senate.gov/legislative/LIS/roll_call_votes/vote1192/vote_119_2_00011.htm |
| tillis | Thom Tillis | T000476 | Senate | NC | R | 4 | Yea | no | no | 82 | 15 | 2026-01-15 | 11 | H.R. 6938 | 119 | https://www.senate.gov/legislative/LIS/roll_call_votes/vote1192/vote_119_2_00011.htm |
| kennedy | John Kennedy | K000393 | Senate | LA | R | 5 | Yea | yes | yes | 82 | 15 | 2026-01-15 | 11 | H.R. 6938 | 119 | https://www.senate.gov/legislative/LIS/roll_call_votes/vote1192/vote_119_2_00011.htm |
| hagerty | Bill Hagerty | H000601 | Senate | TN | R | 6 | Not Voting | yes | yes | 82 | 15 | 2026-01-15 | 11 | H.R. 6938 | 119 | https://www.senate.gov/legislative/LIS/roll_call_votes/vote1192/vote_119_2_00011.htm |
| lummis | Cynthia M. Lummis | L000571 | Senate | WY | R | 7 | Nay | no | no | 82 | 15 | 2026-01-15 | 11 | H.R. 6938 | 119 | https://www.senate.gov/legislative/LIS/roll_call_votes/vote1192/vote_119_2_00011.htm |
| britt | Katie Boyd Britt | B001319 | Senate | AL | R | 8 | Yea | yes | yes | 82 | 15 | 2026-01-15 | 11 | H.R. 6938 | 119 | https://www.senate.gov/legislative/LIS/roll_call_votes/vote1192/vote_119_2_00011.htm |
| ricketts | Pete Ricketts | R000618 | Senate | NE | R | 9 | Yea | no | no | 82 | 15 | 2026-01-15 | 11 | H.R. 6938 | 119 | https://www.senate.gov/legislative/LIS/roll_call_votes/vote1192/vote_119_2_00011.htm |
| banks | Jim Banks | B001299 | Senate | IN | R | 10 | Yea | no | no | 82 | 15 | 2026-01-15 | 11 | H.R. 6938 | 119 | https://www.senate.gov/legislative/LIS/roll_call_votes/vote1192/vote_119_2_00011.htm |
| cramer | Kevin Cramer | C001096 | Senate | ND | R | 11 | Yea | no | no | 82 | 15 | 2026-01-15 | 11 | H.R. 6938 | 119 | https://www.senate.gov/legislative/LIS/roll_call_votes/vote1192/vote_119_2_00011.htm |
| moreno | Bernie Moreno | M001242 | Senate | OH | R | 12 | Yea | no | no | 82 | 15 | 2026-01-15 | 11 | H.R. 6938 | 119 | https://www.senate.gov/legislative/LIS/roll_call_votes/vote1192/vote_119_2_00011.htm |
| mccormick | David McCormick | M001243 | Senate | PA | R | 13 | Yea | no | no | 82 | 15 | 2026-01-15 | 11 | H.R. 6938 | 119 | https://www.senate.gov/legislative/LIS/roll_call_votes/vote1192/vote_119_2_00011.htm |
| warren | Elizabeth Warren | W000817 | Senate | MA | D | 14 | Nay | no | no | 82 | 15 | 2026-01-15 | 11 | H.R. 6938 | 119 | https://www.senate.gov/legislative/LIS/roll_call_votes/vote1192/vote_119_2_00011.htm |
| reed | Jack Reed | R000122 | Senate | RI | D | 15 | Yea | yes | yes | 82 | 15 | 2026-01-15 | 11 | H.R. 6938 | 119 | https://www.senate.gov/legislative/LIS/roll_call_votes/vote1192/vote_119_2_00011.htm |
| warner | Mark R. Warner | W000805 | Senate | VA | D | 16 | Yea | no | no | 82 | 15 | 2026-01-15 | 11 | H.R. 6938 | 119 | https://www.senate.gov/legislative/LIS/roll_call_votes/vote1192/vote_119_2_00011.htm |
| vanhollen | Chris Van Hollen | V000128 | Senate | MD | D | 17 | Yea | yes | yes | 82 | 15 | 2026-01-15 | 11 | H.R. 6938 | 119 | https://www.senate.gov/legislative/LIS/roll_call_votes/vote1192/vote_119_2_00011.htm |
| masto | Catherine Cortez Masto | C001113 | Senate | NV | D | 18 | Yea | no | no | 82 | 15 | 2026-01-15 | 11 | H.R. 6938 | 119 | https://www.senate.gov/legislative/LIS/roll_call_votes/vote1192/vote_119_2_00011.htm |
| smith-mn | Tina Smith | S001203 | Senate | MN | D | 19 | Yea | no | no | 82 | 15 | 2026-01-15 | 11 | H.R. 6938 | 119 | https://www.senate.gov/legislative/LIS/roll_call_votes/vote1192/vote_119_2_00011.htm |
| warnock | Raphael G. Warnock | W000790 | Senate | GA | D | 20 | Yea | no | no | 82 | 15 | 2026-01-15 | 11 | H.R. 6938 | 119 | https://www.senate.gov/legislative/LIS/roll_call_votes/vote1192/vote_119_2_00011.htm |
| kim | Andy Kim | K000394 | Senate | NJ | D | 21 | Nay | no | no | 82 | 15 | 2026-01-15 | 11 | H.R. 6938 | 119 | https://www.senate.gov/legislative/LIS/roll_call_votes/vote1192/vote_119_2_00011.htm |
| gallego | Ruben Gallego | G000574 | Senate | AZ | D | 22 | Yea | no | no | 82 | 15 | 2026-01-15 | 11 | H.R. 6938 | 119 | https://www.senate.gov/legislative/LIS/roll_call_votes/vote1192/vote_119_2_00011.htm |
| bluntrochester | Lisa Blunt Rochester | B001303 | Senate | DE | D | 23 | Yea | no | no | 82 | 15 | 2026-01-15 | 11 | H.R. 6938 | 119 | https://www.senate.gov/legislative/LIS/roll_call_votes/vote1192/vote_119_2_00011.htm |
| alsobrooks | Angela D. Alsobrooks | A000382 | Senate | MD | D | 24 | Yea | no | no | 82 | 15 | 2026-01-15 | 11 | H.R. 6938 | 119 | https://www.senate.gov/legislative/LIS/roll_call_votes/vote1192/vote_119_2_00011.htm |
