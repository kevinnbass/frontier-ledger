# Backers on the House floor

Table `ai-bill-backers-on-the-floor` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One backer of an AI or export control bill and their vote when the House passed it, for bills a committee had approved.

Note: Covers seven recorded House votes of the 119th Congress on whole bills.

- Rows: 57
- CSV: [ai-bill-backers-on-the-floor.csv](ai-bill-backers-on-the-floor.csv)
- Key: `position_id`
- Shown on the site at: `#/analysis/backers-in-committee`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| measure_id | ai-chip-bills-since-2013 | measure_id | 57 | 0 |
| bioguide | ai-chip-bill-members | bioguide | 57 | 0 |
| bioguide | members | bioguide | 57 | 0 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| position_id | id | Bill, committee where one voted, and member. |
| measure_id | id | Congress and bill, such as us-119-HR3447. |
| bill | string | Number of the bill or resolution, such as H.R. 3447. |
| title | string | Title of the bill as the official status file displays it. |
| bioguide | id | Bioguide identifier of the member. |
| member | string | Name of the member. |
| party | string | Party letter in the official file: D, R or I. |
| role | string | sponsor or cosponsor. |
| signed | date | Day the member signed. For a sponsor, the day the bill was introduced. |
| committee_vote | string | The member’s vote on the bill in committee, where this site has one and the member had signed before it. |
| house_day | date | Day of the House vote to pass the bill. Blank where there was no such vote. |
| house_vote | string | yes, no or not voting, from the House Clerk. Blank where there was no such vote. A vote on Senate changes, such as that on H.R. 8730 on Dec. 17, 2026, is not included. |
| source_url | url | Address of the record the row rests on. |

## Rows

All 57 rows.

| position_id | measure_id | bill | title | bioguide | member | party | role | signed | committee_vote | house_day | house_vote | source_url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| us-119-HR3838/S000510 | us-119-HR3838 | H.R. 3838 | Streamlining Procurement for Effective Execution and Delivery and National Defense Authorization Act for Fiscal Year 2026 | S000510 | Adam Smith | D | cosponsor | 2025-06-09 | yes | 2025-09-10 | no | https://clerk.house.gov/Votes/2025262 |
| us-119-HR2683/S001224 | us-119-HR2683 | H.R. 2683 | Remote Access Security Act | S001224 | Keith Self | R | cosponsor | 2025-10-08 |  | 2026-01-12 | no | https://clerk.house.gov/Votes/202613 |
| us-119-HR8800/S000510 | us-119-HR8800 | H.R. 8800 | National Defense Authorization Act for Fiscal Year 2027 | S000510 | Adam Smith | D | cosponsor | 2026-05-13 | yes | 2026-07-22 | no | https://clerk.house.gov/Votes/2026278 |
| us-119-HR1770/C001066 | us-119-HR1770 | H.R. 1770 | Consumer Safety Technology Act | C001066 | Kathy Castor | D | cosponsor | 2025-03-03 | voice vote | 2025-07-14 | yes | https://clerk.house.gov/Votes/2025192 |
| us-119-HR1770/H001093 | us-119-HR1770 | H.R. 1770 | Consumer Safety Technology Act | H001093 | Erin Houchin | R | cosponsor | 2025-03-11 |  | 2025-07-14 | yes | https://clerk.house.gov/Votes/2025192 |
| us-119-HR1770/S001200 | us-119-HR1770 | H.R. 1770 | Consumer Safety Technology Act | S001200 | Darren Soto | D | sponsor | 2025-03-03 | voice vote | 2025-07-14 | yes | https://clerk.house.gov/Votes/2025192 |
| us-119-HR1770/T000482 | us-119-HR1770 | H.R. 1770 | Consumer Safety Technology Act | T000482 | Lori Trahan | D | cosponsor | 2025-03-03 | voice vote | 2025-07-14 | yes | https://clerk.house.gov/Votes/2025192 |
| us-119-HR3633/B001323 | us-119-HR3633 | H.R. 3633 | Digital Asset Market Clarity Act | B001323 | Nicholas J. Begich III | R | cosponsor | 2025-06-20 |  | 2025-07-17 | yes | https://clerk.house.gov/Votes/2025199 |
| us-119-HR3633/B001327 | us-119-HR3633 | H.R. 3633 | Digital Asset Market Clarity Act | B001327 | Robert P. Bresnahan, Jr. | R | cosponsor | 2025-06-20 |  | 2025-07-17 | yes | https://clerk.house.gov/Votes/2025199 |
| us-119-HR3633/C001103 | us-119-HR3633 | H.R. 3633 | Digital Asset Market Clarity Act | C001103 | Earl L. "Buddy" Carter | R | cosponsor | 2025-06-20 |  | 2025-07-17 | yes | https://clerk.house.gov/Votes/2025199 |
| us-119-HR3633/C001119 | us-119-HR3633 | H.R. 3633 | Digital Asset Market Clarity Act | C001119 | Angie Craig | D | cosponsor | 2025-05-29 | yes | 2025-07-17 | yes | https://clerk.house.gov/Votes/2025199 |
| us-119-HR3633/D000230 | us-119-HR3633 | H.R. 3633 | Digital Asset Market Clarity Act | D000230 | Donald G. Davis | D | cosponsor | 2025-05-29 | yes | 2025-07-17 | yes | https://clerk.house.gov/Votes/2025199 |
| us-119-HR3633/D000626 | us-119-HR3633 | H.R. 3633 | Digital Asset Market Clarity Act | D000626 | Warren Davidson | R | cosponsor | 2025-05-29 | yes | 2025-07-17 | yes | https://clerk.house.gov/Votes/2025199 |
| us-119-HR3633/E000294 | us-119-HR3633 | H.R. 3633 | Digital Asset Market Clarity Act | E000294 | Tom Emmer | R | cosponsor | 2025-05-29 | yes | 2025-07-17 | yes | https://clerk.house.gov/Votes/2025199 |
| us-119-HR3633/G000583 | us-119-HR3633 | H.R. 3633 | Digital Asset Market Clarity Act | G000583 | Josh Gottheimer | D | cosponsor | 2025-06-02 | no mark | 2025-07-17 | yes | https://clerk.house.gov/Votes/2025199 |
| us-119-HR3633/H001058 | us-119-HR3633 | H.R. 3633 | Digital Asset Market Clarity Act | H001058 | Bill Huizenga | R | cosponsor | 2025-06-05 | yes | 2025-07-17 | yes | https://clerk.house.gov/Votes/2025199 |
| us-119-HR3633/H001072 | us-119-HR3633 | H.R. 3633 | Digital Asset Market Clarity Act | H001072 | J. French Hill | R | sponsor | 2025-05-29 | yes | 2025-07-17 | yes | https://clerk.house.gov/Votes/2025199 |
| us-119-HR3633/J000301 | us-119-HR3633 | H.R. 3633 | Digital Asset Market Clarity Act | J000301 | Dusty Johnson | R | cosponsor | 2025-05-29 | yes | 2025-07-17 | yes | https://clerk.house.gov/Votes/2025199 |
| us-119-HR3633/L000599 | us-119-HR3633 | H.R. 3633 | Digital Asset Market Clarity Act | L000599 | Michael Lawler | R | cosponsor | 2025-06-20 |  | 2025-07-17 | not voting | https://clerk.house.gov/Votes/2025199 |
| us-119-HR3633/M001204 | us-119-HR3633 | H.R. 3633 | Digital Asset Market Clarity Act | M001204 | Daniel Meuser | R | cosponsor | 2025-06-20 |  | 2025-07-17 | yes | https://clerk.house.gov/Votes/2025199 |
| us-119-HR3633/M001233 | us-119-HR3633 | H.R. 3633 | Digital Asset Market Clarity Act | M001233 | Mark B. Messmer | R | cosponsor | 2025-06-20 |  | 2025-07-17 | yes | https://clerk.house.gov/Votes/2025199 |
| us-119-HR3633/M001235 | us-119-HR3633 | H.R. 3633 | Digital Asset Market Clarity Act | M001235 | Riley M. Moore | R | cosponsor | 2025-06-20 |  | 2025-07-17 | yes | https://clerk.house.gov/Votes/2025199 |
| us-119-HR3633/M001237 | us-119-HR3633 | H.R. 3633 | Digital Asset Market Clarity Act | M001237 | Kristen McDonald Rivet | D | cosponsor | 2025-06-20 |  | 2025-07-17 | yes | https://clerk.house.gov/Votes/2025199 |
| us-119-HR3633/N000193 | us-119-HR3633 | H.R. 3633 | Digital Asset Market Clarity Act | N000193 | Zachary Nunn | R | cosponsor | 2025-06-20 |  | 2025-07-17 | yes | https://clerk.house.gov/Votes/2025199 |
| us-119-HR3633/S001213 | us-119-HR3633 | H.R. 3633 | Digital Asset Market Clarity Act | S001213 | Bryan Steil | R | cosponsor | 2025-05-29 | yes | 2025-07-17 | yes | https://clerk.house.gov/Votes/2025199 |
| us-119-HR3633/S001215 | us-119-HR3633 | H.R. 3633 | Digital Asset Market Clarity Act | S001215 | Haley M. Stevens | D | cosponsor | 2025-06-23 |  | 2025-07-17 | yes | https://clerk.house.gov/Votes/2025199 |
| us-119-HR3633/T000467 | us-119-HR3633 | H.R. 3633 | Digital Asset Market Clarity Act | T000467 | Glenn Thompson | R | cosponsor | 2025-05-29 | yes | 2025-07-17 | yes | https://clerk.house.gov/Votes/2025199 |
| us-119-HR3633/T000486 | us-119-HR3633 | H.R. 3633 | Digital Asset Market Clarity Act | T000486 | Ritchie Torres | D | cosponsor | 2025-05-29 | yes | 2025-07-17 | yes | https://clerk.house.gov/Votes/2025199 |
| us-119-HR3633/T000488 | us-119-HR3633 | H.R. 3633 | Digital Asset Market Clarity Act | T000488 | Shri Thanedar | D | cosponsor | 2025-06-20 |  | 2025-07-17 | yes | https://clerk.house.gov/Votes/2025199 |
| us-119-HR3838/R000575 | us-119-HR3838 | H.R. 3838 | Streamlining Procurement for Effective Execution and Delivery and National Defense Authorization Act for Fiscal Year 2026 | R000575 | Mike Rogers | R | sponsor | 2025-06-09 | yes | 2025-09-10 | yes | https://clerk.house.gov/Votes/2025262 |
| us-119-HR2683/A000380 | us-119-HR2683 | H.R. 2683 | Remote Access Security Act | A000380 | Gabe Amo | D | cosponsor | 2025-07-15 |  | 2026-01-12 | yes | https://clerk.house.gov/Votes/202613 |
| us-119-HR2683/B001322 | us-119-HR2683 | H.R. 2683 | Remote Access Security Act | B001322 | Michael Baumgartner | R | cosponsor | 2025-04-29 |  | 2026-01-12 | yes | https://clerk.house.gov/Votes/202613 |
| us-119-HR2683/C001130 | us-119-HR2683 | H.R. 2683 | Remote Access Security Act | C001130 | Jasmine Crockett | D | cosponsor | 2025-04-07 |  | 2026-01-12 | yes | https://clerk.house.gov/Votes/202613 |
| us-119-HR2683/F000466 | us-119-HR2683 | H.R. 2683 | Remote Access Security Act | F000466 | Brian K. Fitzpatrick | R | cosponsor | 2025-06-04 |  | 2026-01-12 | yes | https://clerk.house.gov/Votes/202613 |
| us-119-HR2683/H001058 | us-119-HR2683 | H.R. 2683 | Remote Access Security Act | H001058 | Bill Huizenga | R | cosponsor | 2025-04-07 | yes | 2026-01-12 | yes | https://clerk.house.gov/Votes/202613 |
| us-119-HR2683/J000309 | us-119-HR2683 | H.R. 2683 | Remote Access Security Act | J000309 | Jonathan L. Jackson | D | cosponsor | 2025-04-08 | yes | 2026-01-12 | yes | https://clerk.house.gov/Votes/202613 |
| us-119-HR2683/K000391 | us-119-HR2683 | H.R. 2683 | Remote Access Security Act | K000391 | Raja Krishnamoorthi | D | cosponsor | 2025-04-08 |  | 2026-01-12 | yes | https://clerk.house.gov/Votes/202613 |
| us-119-HR2683/K000397 | us-119-HR2683 | H.R. 2683 | Remote Access Security Act | K000397 | Young Kim | R | cosponsor | 2025-04-08 | yes | 2026-01-12 | yes | https://clerk.house.gov/Votes/202613 |
| us-119-HR2683/K000400 | us-119-HR2683 | H.R. 2683 | Remote Access Security Act | K000400 | Sydney Kamlager-Dove | D | cosponsor | 2025-04-07 | yes | 2026-01-12 | yes | https://clerk.house.gov/Votes/202613 |
| us-119-HR2683/L000590 | us-119-HR2683 | H.R. 2683 | Remote Access Security Act | L000590 | Susie Lee | D | cosponsor | 2025-09-30 |  | 2026-01-12 | yes | https://clerk.house.gov/Votes/202613 |
| us-119-HR2683/L000599 | us-119-HR2683 | H.R. 2683 | Remote Access Security Act | L000599 | Michael Lawler | R | sponsor | 2025-04-07 | yes | 2026-01-12 | yes | https://clerk.house.gov/Votes/202613 |
| us-119-HR2683/M001194 | us-119-HR2683 | H.R. 2683 | Remote Access Security Act | M001194 | John R. Moolenaar | R | cosponsor | 2025-04-07 |  | 2026-01-12 | yes | https://clerk.house.gov/Votes/202613 |
| us-119-HR2683/M001218 | us-119-HR2683 | H.R. 2683 | Remote Access Security Act | M001218 | Richard McCormick | R | cosponsor | 2025-04-07 | yes | 2026-01-12 | yes | https://clerk.house.gov/Votes/202613 |
| us-119-HR2683/M001238 | us-119-HR2683 | H.R. 2683 | Remote Access Security Act | M001238 | Sarah McBride | D | cosponsor | 2025-05-08 |  | 2026-01-12 | yes | https://clerk.house.gov/Votes/202613 |
| us-119-HR2683/S000344 | us-119-HR2683 | H.R. 2683 | Remote Access Security Act | S000344 | Brad Sherman | D | cosponsor | 2025-04-08 | yes | 2026-01-12 | yes | https://clerk.house.gov/Votes/202613 |
| us-119-HR2683/T000478 | us-119-HR2683 | H.R. 2683 | Remote Access Security Act | T000478 | Claudia Tenney | R | cosponsor | 2025-04-08 |  | 2026-01-12 | yes | https://clerk.house.gov/Votes/202613 |
| us-119-HR2683/V000138 | us-119-HR2683 | H.R. 2683 | Remote Access Security Act | V000138 | Eugene Simon Vindman | D | cosponsor | 2025-09-10 |  | 2026-01-12 | yes | https://clerk.house.gov/Votes/202613 |
| us-119-HR5764/A000379 | us-119-HR5764 | H.R. 5764 | AI for Main Street Act | A000379 | Mark Alford | R | sponsor | 2025-10-17 | yes, by the count | 2026-01-20 | yes | https://clerk.house.gov/Votes/202633 |
| us-119-HR5764/C001123 | us-119-HR5764 | H.R. 5764 | AI for Main Street Act | C001123 | Gilbert Ray Cisneros, Jr. | D | cosponsor | 2025-11-17 | yes, by the count | 2026-01-20 | yes | https://clerk.house.gov/Votes/202633 |
| us-119-HR5764/H001090 | us-119-HR5764 | H.R. 5764 | AI for Main Street Act | H001090 | Josh Harder | D | cosponsor | 2025-11-12 |  | 2026-01-20 | yes | https://clerk.house.gov/Votes/202633 |
| us-119-HR5764/S001221 | us-119-HR5764 | H.R. 5764 | AI for Main Street Act | S001221 | Hillary J. Scholten | D | cosponsor | 2025-10-17 | yes, by the count | 2026-01-20 | not voting | https://clerk.house.gov/Votes/202633 |
| us-119-HR5764/V000138 | us-119-HR5764 | H.R. 5764 | AI for Main Street Act | V000138 | Eugene Simon Vindman | D | cosponsor | 2025-10-28 |  | 2026-01-20 | yes | https://clerk.house.gov/Votes/202633 |
| us-119-HR8800/R000575 | us-119-HR8800 | H.R. 8800 | National Defense Authorization Act for Fiscal Year 2027 | R000575 | Mike Rogers | R | sponsor | 2026-05-13 | yes | 2026-07-22 | yes | https://clerk.house.gov/Votes/2026278 |
| us-119-HR7273/B001291 | us-119-HR7273 | H.R. 7273 | NASA Authorization Act | B001291 | Brian Babin | R | sponsor | 2026-01-30 |  | 2026-12-16 | yes | https://clerk.house.gov/Votes/2026377 |
| us-119-HR7273/F000477 | us-119-HR7273 | H.R. 7273 | NASA Authorization Act | F000477 | Valerie P. Foushee | D | cosponsor | 2026-01-30 |  | 2026-12-16 | yes | https://clerk.house.gov/Votes/2026377 |
| us-119-HR7273/H001099 | us-119-HR7273 | H.R. 7273 | NASA Authorization Act | H001099 | Mike Haridopolos | R | cosponsor | 2026-01-30 |  | 2026-12-16 | yes | https://clerk.house.gov/Votes/2026377 |
| us-119-HR7273/L000397 | us-119-HR7273 | H.R. 7273 | NASA Authorization Act | L000397 | Zoe Lofgren | D | cosponsor | 2026-01-30 |  | 2026-12-16 | yes | https://clerk.house.gov/Votes/2026377 |
