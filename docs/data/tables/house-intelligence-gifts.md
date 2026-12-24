# House Intelligence and gifts

Table `house-intelligence-gifts` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One representative on the House Intelligence roster in the published gifts study.

Note: These are the study’s amounts for linked committees, including joint fundraisers. Keep the three sources separate. The site’s panels table includes additional lobbyist gifts from federal campaign filings. See owned_usd in contributions for personal gifts reported by members’ own committees. [Source at the cited revision](https://github.com/kevinnbass/congress-nvidia-posts-anthropic-gifts/blob/4d38614a95f778aabb6dc822adfae0c09779f8a5/figures/MW4-house-intelligence-tiles/rows.tsv).

- Rows: 25
- CSV: [house-intelligence-gifts.csv](house-intelligence-gifts.csv)
- Key: `bioguide`
- Shown on the site at: `#/analysis/house-intelligence-session`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| bioguide | members | bioguide | 25 | 0 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| bioguide | id | Congress's member id. The key. Joins the site's table members on bioguide. |
| member | string | The member's name as the gifts study's table prints it. |
| party | string | Party as the study lists it. R stands for Republican and D for Democrat. |
| state | string | Two-letter state. |
| side | string | majority or minority, as the Clerk of the House's committee page lists the member. |
| seat_on_clerk_page | integer | The member's place on its side of the Clerk's page, each side counted from 1. |
| title | string | Chairman or Ranking Member where the Clerk's page gives one. Otherwise empty. |
| employees_usd | usd | Net personal gifts to linked committees from donors who listed Anthropic as employer in the study. |
| pac_usd | usd | AnthroPAC contributions to linked committees in the study. |
| lobbyists_usd | usd | Personal gifts to linked committees by lobbyists named on Anthropic filings, from LD-203 reports in the study. |
| any_of_three | string | yes if any of the three amounts is above zero. No otherwise. The three are never added. |

## Rows

All 25 rows.

| bioguide | member | party | state | side | seat_on_clerk_page | title | employees_usd | pac_usd | lobbyists_usd | any_of_three |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| C001087 | Eric A. "Rick" Crawford | R | AR | majority | 1 | Chairman | 45500.00 | 1000.00 | 3500.00 | yes |
| S001196 | Elise M. Stefanik | R | NY | majority | 2 |  | 0.00 | 0.00 | 0.00 | no |
| K000388 | Trent Kelly | R | MS | majority | 3 |  | 0.00 | 0.00 | 0.00 | no |
| L000585 | Darin LaHood | R | IL | majority | 4 |  | 30500.00 | 1500.00 | 9500.00 | yes |
| F000466 | Brian K. Fitzpatrick | R | PA | majority | 5 |  | 3500.00 | 0.00 | 0.00 | yes |
| S001189 | Austin Scott | R | GA | majority | 6 |  | 0.00 | 0.00 | 0.00 | no |
| H001072 | J. French Hill | R | AR | majority | 7 |  | 34000.00 | 1500.00 | 11000.00 | yes |
| C001120 | Dan Crenshaw | R | TX | majority | 8 |  | 3500.00 | 0.00 | 500.00 | yes |
| P000605 | Scott Perry | R | PA | majority | 9 |  | 5357.14 | 0.00 | 0.00 | yes |
| J000304 | Ronny Jackson | R | TX | majority | 10 |  | 0.00 | 0.00 | 0.00 | no |
| W000812 | Ann Wagner | R | MO | majority | 11 |  | 0.00 | 0.00 | 0.00 | no |
| C001118 | Ben Cline | R | VA | majority | 12 |  | 37500.00 | 0.00 | 0.00 | yes |
| S001214 | W. Gregory Steube | R | FL | majority | 13 |  | 3500.00 | 0.00 | 0.00 | yes |
| T000478 | Claudia Tenney | R | NY | majority | 14 |  | 0.00 | 0.00 | 500.00 | yes |
| F000246 | Pat Fallon | R | TX | majority | 15 |  | 8500.00 | 0.00 | 4500.00 | yes |
| H001047 | James A. Himes | D | CT | minority | 1 | Ranking Member | 29000.00 | 2000.00 | 0.00 | yes |
| C001072 | André Carson | D | IN | minority | 2 |  | 0.00 | 0.00 | 0.00 | no |
| C001091 | Joaquin Castro | D | TX | minority | 3 |  | 0.00 | 0.00 | 0.00 | no |
| K000391 | Raja Krishnamoorthi | D | IL | minority | 4 |  | 37035.00 | 0.00 | 500.00 | yes |
| C001121 | Jason Crow | D | CO | minority | 5 |  | 0.00 | 0.00 | 0.00 | no |
| B001287 | Ami Bera | D | CA | minority | 6 |  | 0.00 | 1500.00 | 1000.00 | yes |
| G000583 | Josh Gottheimer | D | NJ | minority | 8 |  | 24000.00 | 0.00 | 0.00 | yes |
| H001085 | Chrissy Houlahan | D | PA | minority | 9 |  | 0.00 | 0.00 | 0.00 | no |
| Q000023 | Mike Quigley | D | IL | minority | 10 |  | 0.00 | 0.00 | 0.00 | no |
| C001068 | Steve Cohen | D | TN | minority | 11 |  | 0.00 | 0.00 | 0.00 | no |
