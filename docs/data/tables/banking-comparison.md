# Other senators

Table `banking-comparison` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One senator outside Banking, with a flag of 1 or 0 for a positive balance by source.

Note: Other senators have flags of 1 (positive balance) or 0, not amounts.

- Rows: 76
- CSV: [banking-comparison.csv](banking-comparison.csv)
- Key: `bioguide`
- Shown on the site at: no page of its own (a study table used inside analysis pages)
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| bioguide | members | bioguide | 76 | 0 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| bioguide | id | The member's Bioguide ID, the identifier Congress assigns to each member. |
| member | string | The senator's name. |
| employee | integer | 1 if the Senate Banking study's cut gives the senator a positive employee balance, else 0; the study leaves out lines first filed Nov. 29 to Dec. 9, 2026. |
| pac | integer | 1 if the Senate Banking study's cut gives the senator a positive AnthroPAC balance, else 0. |
| ld203 | integer | 1 if the Senate Banking study's cut gives the senator a positive LD-203 lobbyist balance, else 0. |

## Rows

All 76 rows.

| bioguide | member | employee | pac | ld203 |
| --- | --- | --- | --- | --- |
| A000383 | Alan Armstrong | 0 | 0 | 0 |
| B001230 | Tammy Baldwin | 1 | 0 | 1 |
| B001236 | John Boozman | 0 | 0 | 1 |
| B001243 | Marsha Blackburn | 0 | 0 | 0 |
| B001261 | John Barrasso | 1 | 0 | 1 |
| B001267 | Michael F. Bennet | 0 | 0 | 0 |
| B001277 | Richard Blumenthal | 1 | 1 | 0 |
| B001288 | Cory A. Booker | 1 | 0 | 0 |
| B001305 | Ted Budd | 1 | 1 | 1 |
| C000127 | Maria Cantwell | 0 | 1 | 0 |
| C001035 | Susan M. Collins | 0 | 0 | 1 |
| C001047 | Shelley Moore Capito | 1 | 1 | 1 |
| C001056 | John Cornyn | 1 | 0 | 1 |
| C001075 | Bill Cassidy | 1 | 0 | 0 |
| C001088 | Christopher A. Coons | 1 | 1 | 1 |
| C001095 | Tom Cotton | 1 | 1 | 1 |
| C001098 | Ted Cruz | 1 | 0 | 1 |
| C001114 | John R. Curtis | 0 | 0 | 0 |
| D000563 | Richard J. Durbin | 0 | 0 | 1 |
| D000618 | Steve Daines | 0 | 0 | 0 |
| D000622 | Tammy Duckworth | 1 | 0 | 1 |
| E000295 | Joni Ernst | 0 | 0 | 0 |
| F000463 | Deb Fischer | 1 | 0 | 1 |
| F000479 | John Fetterman | 0 | 0 | 0 |
| G000386 | Chuck Grassley | 1 | 0 | 0 |
| G000555 | Kirsten E. Gillibrand | 1 | 0 | 0 |
| G000608 | Darline Graham | 1 | 0 | 0 |
| H000273 | John W. Hickenlooper | 1 | 0 | 1 |
| H001042 | Mazie K. Hirono | 0 | 0 | 0 |
| H001046 | Martin Heinrich | 1 | 1 | 1 |
| H001061 | John Hoeven | 0 | 0 | 0 |
| H001076 | Margaret Wood Hassan | 1 | 0 | 1 |
| H001079 | Cindy Hyde-Smith | 0 | 0 | 0 |
| H001089 | Josh Hawley | 1 | 0 | 1 |
| H001104 | Jon Husted | 1 | 1 | 1 |
| J000293 | Ron Johnson | 0 | 0 | 0 |
| J000312 | James C. Justice | 0 | 0 | 0 |
| K000367 | Amy Klobuchar | 0 | 0 | 0 |
| K000377 | Mark Kelly | 1 | 1 | 1 |
| K000383 | Angus S. King, Jr. | 1 | 0 | 1 |
| K000384 | Tim Kaine | 0 | 0 | 1 |
| L000570 | Ben Ray Luján | 1 | 1 | 1 |
| L000575 | James Lankford | 1 | 0 | 1 |
| L000577 | Mike Lee | 0 | 0 | 1 |
| M000133 | Edward J. Markey | 1 | 0 | 0 |
| M000355 | Mitch McConnell | 0 | 0 | 0 |
| M000934 | Jerry Moran | 1 | 0 | 0 |
| M001111 | Patty Murray | 1 | 1 | 0 |
| M001153 | Lisa Murkowski | 0 | 0 | 1 |
| M001169 | Christopher Murphy | 0 | 0 | 0 |
| M001176 | Jeff Merkley | 0 | 0 | 0 |
| M001198 | Roger Marshall | 1 | 0 | 1 |
| M001244 | Ashley Moody | 1 | 1 | 1 |
| O000174 | Jon Ossoff | 1 | 0 | 0 |
| P000145 | Alex Padilla | 1 | 1 | 1 |
| P000595 | Gary C. Peters | 0 | 0 | 1 |
| P000603 | Rand Paul | 0 | 0 | 0 |
| R000584 | James E. Risch | 1 | 1 | 1 |
| R000608 | Jacky Rosen | 1 | 0 | 1 |
| S000033 | Bernard Sanders | 1 | 0 | 0 |
| S000148 | Charles E. Schumer | 0 | 1 | 0 |
| S001150 | Adam B. Schiff | 1 | 1 | 0 |
| S001181 | Jeanne Shaheen | 0 | 0 | 0 |
| S001194 | Brian Schatz | 1 | 1 | 1 |
| S001198 | Dan Sullivan | 1 | 0 | 1 |
| S001208 | Elissa Slotkin | 1 | 0 | 1 |
| S001217 | Rick Scott | 0 | 1 | 0 |
| S001227 | Eric Schmitt | 1 | 1 | 1 |
| S001232 | Tim Sheehy | 1 | 1 | 1 |
| T000250 | John Thune | 1 | 0 | 1 |
| T000278 | Tommy Tuberville | 0 | 0 | 1 |
| W000437 | Roger F. Wicker | 1 | 0 | 1 |
| W000779 | Ron Wyden | 1 | 0 | 0 |
| W000800 | Peter Welch | 1 | 0 | 0 |
| W000802 | Sheldon Whitehouse | 0 | 0 | 1 |
| Y000064 | Todd Young | 0 | 0 | 1 |
