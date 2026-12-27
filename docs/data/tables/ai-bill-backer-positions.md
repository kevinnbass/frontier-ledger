# Backers’ positions in committee

Table `ai-bill-backer-positions` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One member who had signed an AI or export control bill before their committee voted on it in the 119th Congress.

Note: Only votes with a record read by this site. Votes in committee and on the floor can be on different versions.

- Rows: 359
- CSV: [ai-bill-backer-positions.csv](ai-bill-backer-positions.csv)
- Key: `position_id`
- Shown on the site at: `#/analysis/backers-in-committee`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| measure_id | ai-chip-bills-since-2013 | measure_id | 359 | 0 |
| bioguide | ai-chip-bill-members | bioguide | 359 | 0 |
| bioguide | members | bioguide | 350 | 9 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| position_id | id | Bill, committee where one voted, and member. |
| measure_id | id | Congress and bill, such as us-119-HR3447. |
| bill | string | Number of the bill or resolution, such as H.R. 3447. |
| bioguide | id | Bioguide identifier of the member. |
| member | string | Name of the member. |
| party | string | Party letter in the official file: D, R or I. |
| state | string | Two-letter code of the state or territory. |
| role | string | sponsor or cosponsor. |
| signed | date | Day the member signed. For a sponsor, the day the bill was introduced. |
| committee | string | Committee that voted, with its chamber. |
| committee_day | date | Day of the committee’s vote. |
| committee_vote | string | yes; yes, by the count; no; no mark; voice vote; or unanimous consent. |
| someone_voted_no | string | yes where the count of the committee’s vote has at least one no. Blank where there is no count. |
| house_day | date | Day of the House vote to pass the bill. Blank where there was no such vote. |
| house_vote | string | yes, no or not voting, from the House Clerk. Blank where there was no such vote. A vote on Senate changes, such as that on H.R. 8730 on Dec. 17, 2026, is not included. |
| source_url | url | Address of the record the row rests on. |

## Rows

First 20 of 359 rows. The whole table is the CSV.

| position_id | measure_id | bill | bioguide | member | party | state | role | signed | committee | committee_day | committee_vote | someone_voted_no | house_day | house_vote | source_url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| us-119-S4749/senate-commerce/C001098 | us-119-S4749 | S. 4749 | C001098 | Ted Cruz | R | TX | sponsor | 2026-06-11 | Senate Commerce, Science, and Transportation | 2026-09-16 | yes | yes |  |  | https://www.commerce.senate.gov/press/rep/release/boxing-reform-bill-heads-to-the-senate-floor/ |
| us-119-HR7294/house-energy-and-commerce/P000048 | us-119-HR7294 | H.R. 7294 | P000048 | August Pfluger | R | TX | cosponsor | 2026-01-30 | House Energy and Commerce | 2026-09-16 | no mark | no |  |  | http://docs.house.gov/meetings/IF/IF00/20260916/119573/CRPT-119-IF00-Vote013-20260916.pdf |
| us-119-HR7294/house-energy-and-commerce/M001227 | us-119-HR7294 | H.R. 7294 | M001227 | Jennifer L. McClellan | D | VA | cosponsor | 2026-01-30 | House Energy and Commerce | 2026-09-16 | yes | no |  |  | http://docs.house.gov/meetings/IF/IF00/20260916/119573/CRPT-119-IF00-Vote013-20260916.pdf |
| us-119-HR7294/house-energy-and-commerce/M001226 | us-119-HR7294 | H.R. 7294 | M001226 | Robert Menendez (House) | D | NJ | sponsor | 2026-01-30 | House Energy and Commerce | 2026-09-16 | yes | no |  |  | http://docs.house.gov/meetings/IF/IF00/20260916/119573/CRPT-119-IF00-Vote013-20260916.pdf |
| us-119-HR7294/house-energy-and-commerce/L000601 | us-119-HR7294 | H.R. 7294 | L000601 | Greg Landsman | D | OH | cosponsor | 2026-01-30 | House Energy and Commerce | 2026-09-16 | yes | no |  |  | http://docs.house.gov/meetings/IF/IF00/20260916/119573/CRPT-119-IF00-Vote013-20260916.pdf |
| us-119-HR7294/house-energy-and-commerce/C001125 | us-119-HR7294 | H.R. 7294 | C001125 | Troy A. Carter | D | LA | cosponsor | 2026-03-26 | House Energy and Commerce | 2026-09-16 | no mark | no |  |  | http://docs.house.gov/meetings/IF/IF00/20260916/119573/CRPT-119-IF00-Vote013-20260916.pdf |
| us-119-HR10152/house-energy-and-commerce/E000300 | us-119-HR10152 | H.R. 10152 | E000300 | Gabe Evans | R | CO | sponsor | 2026-08-27 | House Energy and Commerce | 2026-09-16 | yes | yes |  |  | http://docs.house.gov/meetings/IF/IF00/20260916/119573/CRPT-119-IF00-Vote006-20260916.pdf |
| us-119-S5171/senate-commerce/K000367 | us-119-S5171 | S. 5171 | K000367 | Amy Klobuchar | D | MN | cosponsor | 2026-08-04 | Senate Commerce, Science, and Transportation | 2026-08-05 | voice vote |  |  |  | https://www.govinfo.gov/content/pkg/CRPT-119srpt170/html/CRPT-119srpt170.htm |
| us-119-S5171/senate-commerce/D000622 | us-119-S5171 | S. 5171 | D000622 | Tammy Duckworth | D | IL | sponsor | 2026-07-29 | Senate Commerce, Science, and Transportation | 2026-08-05 | voice vote |  |  |  | https://www.govinfo.gov/content/pkg/CRPT-119srpt170/html/CRPT-119srpt170.htm |
| us-119-S5171/senate-commerce/C001114 | us-119-S5171 | S. 5171 | C001114 | John R. Curtis | R | UT | cosponsor | 2026-07-30 | Senate Commerce, Science, and Transportation | 2026-08-05 | voice vote |  |  |  | https://www.govinfo.gov/content/pkg/CRPT-119srpt170/html/CRPT-119srpt170.htm |
| us-119-S4407/senate-commerce/S001194 | us-119-S4407 | S. 4407 | S001194 | Brian Schatz | D | HI | cosponsor | 2026-04-28 | Senate Commerce, Science, and Transportation | 2026-08-05 | voice vote |  |  |  | https://www.govinfo.gov/content/pkg/CRPT-119srpt179/html/CRPT-119srpt179.htm |
| us-119-S4407/senate-commerce/C001114 | us-119-S4407 | S. 4407 | C001114 | John R. Curtis | R | UT | cosponsor | 2026-04-28 | Senate Commerce, Science, and Transportation | 2026-08-05 | voice vote |  |  |  | https://www.govinfo.gov/content/pkg/CRPT-119srpt179/html/CRPT-119srpt179.htm |
| us-119-S4407/senate-commerce/C001098 | us-119-S4407 | S. 4407 | C001098 | Ted Cruz | R | TX | sponsor | 2026-04-28 | Senate Commerce, Science, and Transportation | 2026-08-05 | voice vote |  |  |  | https://www.govinfo.gov/content/pkg/CRPT-119srpt179/html/CRPT-119srpt179.htm |
| us-119-S4199/senate-commerce/M000133 | us-119-S4199 | S. 4199 | M000133 | Edward J. Markey | D | MA | sponsor | 2026-03-25 | Senate Commerce, Science, and Transportation | 2026-08-05 | voice vote |  |  |  | https://www.govinfo.gov/content/pkg/CRPT-119srpt178/html/CRPT-119srpt178.htm |
| us-119-S1748/senate-commerce/Y000064 | us-119-S1748 | S. 1748 | Y000064 | Todd Young | R | IN | cosponsor | 2025-07-16 | Senate Commerce, Science, and Transportation | 2026-08-05 | voice vote |  |  |  | https://www.govinfo.gov/content/pkg/CRPT-119srpt176/html/CRPT-119srpt176.htm |
| us-119-S1748/senate-commerce/W000437 | us-119-S1748 | S. 1748 | W000437 | Roger F. Wicker | R | MS | cosponsor | 2025-07-31 | Senate Commerce, Science, and Transportation | 2026-08-05 | voice vote |  |  |  | https://www.govinfo.gov/content/pkg/CRPT-119srpt176/html/CRPT-119srpt176.htm |
| us-119-S1748/senate-commerce/T000250 | us-119-S1748 | S. 1748 | T000250 | John Thune | R | SD | cosponsor | 2025-05-14 | Senate Commerce, Science, and Transportation | 2026-08-05 | voice vote |  |  |  | https://www.govinfo.gov/content/pkg/CRPT-119srpt176/html/CRPT-119srpt176.htm |
| us-119-S1748/senate-commerce/S001198 | us-119-S1748 | S. 1748 | S001198 | Dan Sullivan | R | AK | cosponsor | 2025-06-23 | Senate Commerce, Science, and Transportation | 2026-08-05 | voice vote |  |  |  | https://www.govinfo.gov/content/pkg/CRPT-119srpt176/html/CRPT-119srpt176.htm |
| us-119-S1748/senate-commerce/S001194 | us-119-S1748 | S. 1748 | S001194 | Brian Schatz | D | HI | cosponsor | 2025-06-11 | Senate Commerce, Science, and Transportation | 2026-08-05 | voice vote |  |  |  | https://www.govinfo.gov/content/pkg/CRPT-119srpt176/html/CRPT-119srpt176.htm |
| us-119-S1748/senate-commerce/P000595 | us-119-S1748 | S. 1748 | P000595 | Gary C. Peters | D | MI | cosponsor | 2025-07-31 | Senate Commerce, Science, and Transportation | 2026-08-05 | voice vote |  |  |  | https://www.govinfo.gov/content/pkg/CRPT-119srpt176/html/CRPT-119srpt176.htm |
