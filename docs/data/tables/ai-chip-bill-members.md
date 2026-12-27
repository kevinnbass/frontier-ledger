# Members on AI and export control bills

Table `ai-chip-bill-members` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One member of Congress, past or present, who signed at least one AI or export control bill since 2013.

Note: The counts are of AI bills; export_signed counts bills on export controls. A signature shows support for a bill, which can be large and mostly about other subjects.

- Rows: 985
- CSV: [ai-chip-bill-members.csv](ai-chip-bill-members.csv)
- Key: `bioguide`
- Shown on the site at: `#/analysis/members-behind-ai-bills`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| bioguide | members | bioguide | 529 | 456 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| bioguide | id | Bioguide identifier of the member. |
| member | string | Name of the member. |
| party | string | Party letter in the official file of the latest bill the member signed. |
| state | string | Two-letter code of the state or territory. |
| chamber | string | House or Senate, in the official file of the latest bill the member signed. |
| serving | string | yes where the member is among the voting members in this site’s directory. |
| signs_ai | string | yes where the member signed at least one AI bill. |
| signed | integer | AI bills signed, as sponsor or cosponsor. |
| sponsored | integer | Of these, bills introduced as sponsor. |
| signs_now | string | yes where the member signed at least one AI bill of the 119th Congress. |
| signed_this_congress | integer | AI bills of the 119th Congress signed. |
| sponsored_this_congress | integer | Of these, bills introduced as sponsor. |
| title_this_congress | string | yes where one of the AI bills signed in the 119th Congress has AI in a title. |
| export_signed | integer | Bills on export controls signed since 2013. |
| first_signed | date | Day of the first signature on an AI bill. Blank where there is none. |
| rank_this_congress | integer | Rank by AI bills signed in the 119th Congress. Equal numbers share a rank. Blank where there is none. |

## Rows

First 20 of 985 rows. The whole table is the CSV.

| bioguide | member | party | state | chamber | serving | signs_ai | signed | sponsored | signs_now | signed_this_congress | sponsored_this_congress | title_this_congress | export_signed | first_signed | rank_this_congress |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| N000147 | Eleanor Holmes Norton | D | DC | House | no | yes | 63 | 0 | yes | 32 | 0 | yes | 9 | 2018-04-13 | 4 |
| G000583 | Josh Gottheimer | D | NJ | House | yes | yes | 61 | 11 | yes | 49 | 11 | yes | 12 | 2021-02-11 | 1 |
| L000582 | Ted Lieu | D | CA | House | yes | yes | 53 | 13 | yes | 26 | 6 | yes | 8 | 2017-12-12 | 6 |
| F000466 | Brian K. Fitzpatrick | R | PA | House | yes | yes | 47 | 0 | yes | 22 | 0 | yes | 12 | 2018-04-18 | 9 |
| S001150 | Adam B. Schiff | D | CA | Senate | yes | yes | 47 | 17 | yes | 26 | 11 | yes | 4 | 2017-07-11 | 6 |
| W000800 | Peter Welch | D | VT | Senate | yes | yes | 47 | 7 | yes | 18 | 1 | yes | 3 | 2019-10-11 | 23 |
| F000477 | Valerie P. Foushee | D | NC | House | yes | yes | 45 | 8 | yes | 37 | 7 | yes | 0 | 2023-04-27 | 2 |
| K000367 | Amy Klobuchar | D | MN | Senate | yes | yes | 45 | 11 | yes | 17 | 5 | yes | 13 | 2019-12-03 | 27 |
| B001243 | Marsha Blackburn | R | TN | Senate | yes | yes | 44 | 3 | yes | 26 | 3 | yes | 7 | 2019-10-31 | 6 |
| B001278 | Suzanne Bonamici | D | OR | House | yes | yes | 42 | 4 | yes | 17 | 3 | yes | 4 | 2019-10-11 | 27 |
| K000389 | Ro Khanna | D | CA | House | yes | yes | 42 | 7 | yes | 20 | 6 | yes | 11 | 2017-12-12 | 16 |
| O000019 | Jay Obernolte | R | CA | House | yes | yes | 42 | 12 | yes | 28 | 7 | yes | 4 | 2021-03-23 | 5 |
| P000595 | Gary C. Peters | D | MI | Senate | yes | yes | 42 | 24 | yes | 6 | 2 | yes | 6 | 2019-07-09 | 191 |
| B001277 | Richard Blumenthal | D | CT | Senate | yes | yes | 41 | 8 | yes | 22 | 3 | yes | 13 | 2018-05-24 | 9 |
| C001072 | André Carson | D | IN | House | yes | yes | 41 | 0 | yes | 17 | 0 | yes | 8 | 2018-04-18 | 27 |
| H001046 | Martin Heinrich | D | NM | Senate | yes | yes | 40 | 4 | yes | 13 | 0 | yes | 3 | 2018-11-26 | 55 |
| W000805 | Mark R. Warner | D | VA | Senate | yes | yes | 40 | 19 | yes | 20 | 11 | yes | 16 | 2019-09-26 | 16 |
| R000605 | Mike Rounds | R | SD | Senate | yes | yes | 39 | 17 | yes | 20 | 9 | yes | 4 | 2019-05-01 | 16 |
| S001194 | Brian Schatz | D | HI | Senate | yes | yes | 39 | 14 | yes | 17 | 7 | yes | 5 | 2018-09-26 | 27 |
| C001067 | Yvette D. Clarke | D | NY | House | yes | yes | 36 | 10 | yes | 10 | 3 | yes | 6 | 2018-01-22 | 86 |
