# The other 76 senators

Table `lutnick-comparison` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One senator not on Senate Banking, with three lines of gifts.

Note: Three kinds of giver, never added. Reports on file Nov. 26, 2026.

- Rows: 76
- CSV: [lutnick-comparison.csv](lutnick-comparison.csv)
- Key: `bioguide`
- Shown on the site at: `#/analysis/lutnick-hearing`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| bioguide | members | bioguide | 76 | 0 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| bioguide | id | The senator's Bioguide ID; joins members.bioguide. Key of the table. |
| member | string | The senator's name as the gifts study's record gives it. |
| party | string | Party letter: D, R or I. |
| state | string | Two-letter postal code of the senator's state. |
| employee_usd | usd | Gifts from people who list Anthropic as their employer, on the gifts study's corrected tables (reports on file Nov. 26, 2026). |
| pac_usd | usd | Gifts from Anthropic's PAC, on the study's corrected tables. |
| lobbyist_usd | usd | Lobbyists' own gifts on form LD-203, in quarters when a filing names them for Anthropic. |
| any_line | integer | 1 when any of the three amounts is above zero, else 0. |

## Rows

All 76 rows.

| bioguide | member | party | state | employee_usd | pac_usd | lobbyist_usd | any_line |
| --- | --- | --- | --- | --- | --- | --- | --- |
| A000383 | Alan Armstrong | R | OK | 0 | 0 | 0 | 0 |
| B001230 | Tammy Baldwin | D | WI | 7500 | 0 | 2000 | 1 |
| B001236 | John Boozman | R | AR | 0 | 0 | 2000 | 1 |
| B001243 | Marsha Blackburn | R | TN | 0 | 0 | 0 | 0 |
| B001261 | John Barrasso | R | WY | 7000 | 0 | 7000 | 1 |
| B001267 | Michael F. Bennet | D | CO | 0 | 0 | 0 | 0 |
| B001277 | Richard Blumenthal | D | CT | 107000 | 3500 | 0 | 1 |
| B001288 | Cory A. Booker | D | NJ | 43550 | 0 | 0 | 1 |
| B001305 | Ted Budd | R | NC | 86000 | 2500 | 500 | 1 |
| C000127 | Maria Cantwell | D | WA | 0 | 3500 | 0 | 1 |
| C001035 | Susan M. Collins | R | ME | 0 | 0 | 8200 | 1 |
| C001047 | Shelley Moore Capito | R | WV | 104000 | 3500 | 4000 | 1 |
| C001056 | John Cornyn | R | TX | 7000 | 0 | 9000 | 1 |
| C001075 | Bill Cassidy | R | LA | 3500 | 0 | 0 | 1 |
| C001088 | Christopher A. Coons | D | DE | 33000 | 2500 | 1500 | 1 |
| C001095 | Tom Cotton | R | AR | 106000 | 2500 | 11500 | 1 |
| C001098 | Ted Cruz | R | TX | 12000 | 0 | 2500 | 1 |
| C001114 | John R. Curtis | R | UT | 0 | 0 | 0 | 0 |
| D000563 | Richard J. Durbin | D | IL | 0 | 0 | 1500 | 1 |
| D000618 | Steve Daines | R | MT | 0 | 0 | 0 | 0 |
| D000622 | Tammy Duckworth | D | IL | 5000 | 0 | 500 | 1 |
| E000295 | Joni Ernst | R | IA | 0 | 0 | 0 | 0 |
| F000463 | Deb Fischer | R | NE | 60000 | 0 | 2500 | 1 |
| F000479 | John Fetterman | D | PA | 0 | 0 | 0 | 0 |
| G000386 | Chuck Grassley | R | IA | 10000 | 0 | 0 | 1 |
| G000555 | Kirsten E. Gillibrand | D | NY | 55000 | 0 | 0 | 1 |
| G000608 | Darline Graham | R | SC | 47800 | 0 | 0 | 1 |
| H000273 | John W. Hickenlooper | D | CO | 91000 | 0 | 1000 | 1 |
| H001042 | Mazie K. Hirono | D | HI | 0 | 0 | 0 | 0 |
| H001046 | Martin Heinrich | D | NM | 7500 | 3500 | 4000 | 1 |
| H001061 | John Hoeven | R | ND | 0 | 0 | 0 | 0 |
| H001076 | Margaret Wood Hassan | D | NH | 64500 | 0 | 6000 | 1 |
| H001079 | Cindy Hyde-Smith | R | MS | 0 | 0 | 0 | 0 |
| H001089 | Josh Hawley | R | MO | 7000 | 0 | 1000 | 1 |
| H001104 | Jon Husted | R | OH | 108500 | 2500 | 9600 | 1 |
| J000293 | Ron Johnson | R | WI | 0 | 0 | 0 | 0 |
| J000312 | James C. Justice | R | WV | 0 | 0 | 0 | 0 |
| K000367 | Amy Klobuchar | D | MN | 0 | 0 | 0 | 0 |
| K000377 | Mark Kelly | D | AZ | 19160 | 3500 | 2500 | 1 |
| K000383 | Angus S., Jr. King | I | ME | 5000 | 0 | 1500 | 1 |
| K000384 | Tim Kaine | D | VA | 0 | 0 | 1500 | 1 |
| L000570 | Ben Ray Luján | D | NM | 84500 | 3500 | 3500 | 1 |
| L000575 | James Lankford | R | OK | 3000 | 0 | 2500 | 1 |
| L000577 | Mike Lee | R | UT | 0 | 0 | 1500 | 1 |
| M000133 | Edward J. Markey | D | MA | 37500 | 0 | 0 | 1 |
| M000355 | Mitch McConnell | R | KY | 0 | 0 | 0 | 0 |
| M000934 | Jerry Moran | R | KS | 30000 | 0 | 0 | 1 |
| M001111 | Patty Murray | D | WA | 49500 | 3500 | 0 | 1 |
| M001153 | Lisa Murkowski | R | AK | 0 | 0 | 1000 | 1 |
| M001169 | Christopher Murphy | D | CT | 0 | 0 | 0 | 0 |
| M001176 | Jeff Merkley | D | OR | 0 | 0 | 0 | 0 |
| M001198 | Roger Marshall | R | KS | 14000 | 0 | 5202 | 1 |
| M001244 | Ashley Moody | R | FL | 125000 | 2000 | 4500 | 1 |
| O000174 | Jon Ossoff | D | GA | 218639 | 0 | 0 | 1 |
| P000145 | Alex Padilla | D | CA | 67950 | 3500 | 7500 | 1 |
| P000595 | Gary C. Peters | D | MI | 0 | 0 | 550 | 1 |
| P000603 | Rand Paul | R | KY | 0 | 0 | 0 | 0 |
| R000584 | James E. Risch | R | ID | 63000 | 5000 | 1500 | 1 |
| R000608 | Jacky Rosen | D | NV | 15600 | 0 | 1000 | 1 |
| S000033 | Bernard Sanders | I | VT | 10 | 0 | 0 | 1 |
| S000148 | Charles E. Schumer | D | NY | 0 | 3500 | 0 | 1 |
| S001150 | Adam B. Schiff | D | CA | 99500 | 3500 | 0 | 1 |
| S001181 | Jeanne Shaheen | D | NH | 0 | 0 | 0 | 0 |
| S001194 | Brian Schatz | D | HI | 62500 | 3500 | 1500 | 1 |
| S001198 | Dan Sullivan | R | AK | 127000 | 0 | 6000 | 1 |
| S001208 | Elissa Slotkin | D | MI | 5020 | 0 | 7500 | 1 |
| S001217 | Rick Scott | R | FL | 0 | 2500 | 0 | 1 |
| S001227 | Eric Schmitt | R | MO | 60123 | 1000 | 3500 | 1 |
| S001232 | Tim Sheehy | R | MT | 52000 | 3500 | 1250 | 1 |
| T000250 | John Thune | R | SD | 108000 | 0 | 2000 | 1 |
| T000278 | Tommy Tuberville | R | AL | 0 | 0 | 1000 | 1 |
| W000437 | Roger F. Wicker | R | MS | 112000 | 0 | 1500 | 1 |
| W000779 | Ron Wyden | D | OR | 43000 | 0 | 0 | 1 |
| W000800 | Peter Welch | D | VT | 5000 | 0 | 0 | 1 |
| W000802 | Sheldon Whitehouse | D | RI | 0 | 0 | 500 | 1 |
| Y000064 | Todd Young | R | IN | 0 | 0 | 4500 | 1 |
