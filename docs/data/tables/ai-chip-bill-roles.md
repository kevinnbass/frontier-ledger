# Signatures on AI and export control bills

Table `ai-chip-bill-roles` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One member’s signature on one AI or export control bill, as sponsor or cosponsor.

Note: Rows with a withdrawn date were taken back; leave them out when counting backers. Twenty late bills, S. 5950 of December 2026 among them, are not listed yet. Some of them are in ai-bills.

- Rows: 10499
- CSV: [ai-chip-bill-roles.csv](ai-chip-bill-roles.csv)
- Key: `measure_id`, `bioguide`
- Shown on the site at: `#/analysis/members-behind-ai-bills`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| measure_id | ai-chip-bills-since-2013 | measure_id | 10499 | 0 |
| bioguide | ai-chip-bill-members | bioguide | 10499 | 0 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| measure_id | id | Congress and bill, such as us-119-HR3447. |
| congress | integer | Number of the Congress. |
| bill | string | Number of the bill or resolution, such as H.R. 3447. |
| bioguide | id | Bioguide identifier of the member. |
| member | string | Name of the member. |
| party | string | Party letter in the official file: D, R or I. |
| state | string | Two-letter code of the state or territory. |
| chamber | string | House or Senate. |
| role | string | sponsor or cosponsor. |
| signed | date | Day the member signed. For a sponsor, the day the bill was introduced. |
| withdrawn | date | Day the signature was withdrawn. Blank for all others. |

## Rows

First 20 of 10499 rows. The whole table is the CSV.

| measure_id | congress | bill | bioguide | member | party | state | chamber | role | signed | withdrawn |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| us-119-HR193 | 119 | H.R. 193 | S001183 | David Schweikert | R | AZ | House | sponsor | 2025-01-03 |  |
| us-119-HR67 | 119 | H.R. 67 | B001302 | Andy Biggs | R | AZ | House | sponsor | 2025-01-03 |  |
| us-119-HR67 | 119 | H.R. 67 | C001132 | Elijah Crane | R | AZ | House | cosponsor | 2025-01-03 |  |
| us-119-HRES5 | 119 | H.Res. 5 | F000470 | Michelle Fischbach | R | MN | House | sponsor | 2025-01-03 |  |
| us-119-HR238 | 119 | H.R. 238 | S001183 | David Schweikert | R | AZ | House | sponsor | 2025-01-07 |  |
| us-119-HR334 | 119 | H.R. 334 | A000372 | Rick W. Allen | R | GA | House | sponsor | 2025-01-13 |  |
| us-119-S136 | 119 | S. 136 | W000779 | Ron Wyden | D | OR | Senate | sponsor | 2025-01-16 |  |
| us-119-S136 | 119 | S. 136 | M001176 | Jeff Merkley | D | OR | Senate | cosponsor | 2025-01-16 |  |
| us-119-S136 | 119 | S. 136 | V000128 | Chris Van Hollen | D | MD | Senate | cosponsor | 2026-03-10 |  |
| us-119-S136 | 119 | S. 136 | W000800 | Peter Welch | D | VT | Senate | cosponsor | 2026-06-24 |  |
| us-119-S146 | 119 | S. 146 | C001098 | Ted Cruz | R | TX | Senate | sponsor | 2025-01-16 |  |
| us-119-S146 | 119 | S. 146 | B001243 | Marsha Blackburn | R | TN | Senate | cosponsor | 2025-01-16 |  |
| us-119-S146 | 119 | S. 146 | B001261 | John Barrasso | R | WY | Senate | cosponsor | 2025-01-16 |  |
| us-119-S146 | 119 | S. 146 | B001277 | Richard Blumenthal | D | CT | Senate | cosponsor | 2025-01-16 |  |
| us-119-S146 | 119 | S. 146 | B001288 | Cory A. Booker | D | NJ | Senate | cosponsor | 2025-01-16 |  |
| us-119-S146 | 119 | S. 146 | B001305 | Ted Budd | R | NC | Senate | cosponsor | 2025-01-16 |  |
| us-119-S146 | 119 | S. 146 | C001047 | Shelley Moore Capito | R | WV | Senate | cosponsor | 2025-01-16 |  |
| us-119-S146 | 119 | S. 146 | C001075 | Bill Cassidy | R | LA | Senate | cosponsor | 2025-01-16 |  |
| us-119-S146 | 119 | S. 146 | C001114 | John R. Curtis | R | UT | Senate | cosponsor | 2025-01-16 |  |
| us-119-S146 | 119 | S. 146 | H000273 | John W. Hickenlooper | D | CO | Senate | cosponsor | 2025-01-16 |  |
