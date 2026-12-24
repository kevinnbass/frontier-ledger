# Sponsors of those bills

Table `ai-bill-sponsors` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One sponsor or cosponsor of one bill in ai-bills, including people outside the November roster.

Note: Match ai-bill-sponsors to ai-bills on both congress and bill, and to members by bioguide where november_roster is true.

- Rows: 3645
- CSV: [ai-bill-sponsors.csv](ai-bill-sponsors.csv)
- Key: `congress`, `bill`, `bioguide`
- Shown on the site at: `#/bills`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| congress,bill | ai-bills | congress,bill | 3645 | 0 |
| bioguide | members | bioguide | 3261 | 384 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| congress | integer | Number of the Congress the bill belongs to; with bill, joins ai-bills. |
| bill | string | Bill number; with congress, joins ai-bills. |
| bioguide | id | Bioguide ID of the sponsor or cosponsor, including people outside the November roster. |
| name | string | Name of the sponsor or cosponsor. |
| party | string | Party letter of the sponsor or cosponsor. |
| state | string | State of the sponsor or cosponsor. |
| role | string | Sponsor or cosponsor. |
| date | date | Date of sponsoring or cosponsoring. |
| november_roster | boolean | Whether the person is on the November 26, 2026 roster. |

## Rows

First 20 of 3645 rows. The whole table is the CSV.

| congress | bill | bioguide | name | party | state | role | date | november_roster |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 119 | S. 6004 | K000377 | Mark Kelly | D | AZ | sponsor | 2026-12-16 | true |
| 119 | S. 5996 | K000377 | Mark Kelly | D | AZ | sponsor | 2026-12-16 | true |
| 119 | S. 5995 | K000377 | Mark Kelly | D | AZ | sponsor | 2026-12-16 | true |
| 119 | S. 5981 | K000383 | Angus S. King, Jr. | I | ME | sponsor | 2026-12-16 | true |
| 119 | H.R. 11497 | L000601 | Greg Landsman | D | OH | sponsor | 2026-12-16 | true |
| 119 | H.R. 11487 | F000482 | Julie Fedorchak | R | ND | sponsor | 2026-12-16 | true |
| 119 | H.R. 11476 | C001110 | J. Luis Correa | D | CA | sponsor | 2026-12-16 | true |
| 119 | H.R. 11476 | B001278 | Suzanne Bonamici | D | OR | cosponsor | 2026-12-16 | true |
| 119 | H.R. 11474 | C001125 | Troy A. Carter | D | LA | sponsor | 2026-12-16 | true |
| 119 | H.R. 11474 | D000624 | Debbie Dingell | D | MI | cosponsor | 2026-12-16 | true |
| 119 | H.R. 11474 | M001219 | James C. Moylan | R | GU | cosponsor | 2026-12-16 | false |
| 119 | S. 5962 | W000817 | Elizabeth Warren | D | MA | sponsor | 2026-12-15 | true |
| 119 | S. 5962 | B001303 | Lisa Blunt Rochester | D | DE | cosponsor | 2026-12-15 | true |
| 119 | H.R. 11462 | S001190 | Bradley Scott Schneider | D | IL | sponsor | 2026-12-15 | true |
| 119 | H.R. 11453 | M001226 | Robert Menendez | D | NJ | sponsor | 2026-12-15 | true |
| 119 | S. 5953 | B001299 | Jim Banks | R | IN | sponsor | 2026-12-14 | true |
| 119 | S. 5953 | K000394 | Andy Kim | D | NJ | cosponsor | 2026-12-14 | true |
| 119 | S. 5950 | H001089 | Josh Hawley | R | MO | sponsor | 2026-12-14 | true |
| 119 | H.R. 11406 | L000607 | Sam T. Liccardo | D | CA | sponsor | 2026-12-14 | true |
| 119 | H.R. 11406 | K000401 | Kevin Kiley | I | CA | cosponsor | 2026-12-14 | true |
