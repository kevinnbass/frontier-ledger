# Members who posted on AI, chips or China in 48 hours

Table `posts-in-48-hours` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One member of Congress found posting on the listed subjects from Dec. 17 to 19, 2026, with gifts from three kinds of giver.

Note: The three kinds of gift have different end dates: Dec. 9, Oct. 14 and June 30, 2026. A post is counted whatever view it takes. The search missed some accounts.

- Rows: 62
- CSV: [posts-in-48-hours.csv](posts-in-48-hours.csv)
- Key: `bioguide`
- Shown on the site at: `#/analysis/posts-in-48-hours`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| bioguide | members | bioguide | 62 | 0 |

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
| posts | integer | Posts found in the window. |
| subjects | list | Subjects the member’s posts named. |
| on_ai_chips_china | boolean | False if the posts named only Big Tech, the Commerce Secretary or the hearing. |
| any_gift | boolean | Whether at least one of the three kinds of gift is above zero. |
| categories | integer | How many of the three kinds are above zero. |
| employee_usd | usd | Gifts since Jan. 1, 2025 from people whose filings name Anthropic. |
| pac_usd | usd | Gifts from AnthroPAC. |
| lobbyist_usd | usd | Personal gifts by lobbyists named on Anthropic’s reports. |
| accounts_checked | string | Whether the search reached all of the member’s known accounts or some. |

## Rows

All 62 rows.

| member_key | member | bioguide | chamber | state | party | posts | subjects | on_ai_chips_china | any_gift | categories | employee_usd | pac_usd | lobbyist_usd | accounts_checked |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| slotkin | Elissa Slotkin | S001208 | Senate | MI | D | 4 | AI \| AI safety and safeguards \| chips and export controls \| Nvidia \| China and technology | true | true | 2 | 5000.00 | 0.00 | 7500.00 | All |
| gottheimer | Josh Gottheimer | G000583 | House | NJ | D | 4 | AI \| AI safety and safeguards \| data centers | true | true | 1 | 24000.00 | 0.00 | 0.00 | All |
| blumenthal | Richard Blumenthal | B001277 | Senate | CT | D | 4 | chips and export controls \| Nvidia \| Lutnick \| China and technology \| Big Tech | true | true | 2 | 107000.00 | 3500.00 | 0.00 | All |
| kim | Andy Kim | K000394 | Senate | NJ | D | 3 | Nvidia \| Lutnick | true | true | 2 | 500.00 | 0.00 | 7500.00 | All |
| masto | Catherine Cortez Masto | C001113 | Senate | NV | D | 3 | chips and export controls \| Nvidia \| Lutnick \| Dec 17 hearing \| China and technology | true | true | 2 | 10000.00 | 0.00 | 2500.00 | All |
| cornyn | John Cornyn | C001056 | Senate | TX | R | 3 | AI \| chips and export controls \| Lutnick \| Dec 17 hearing \| China and technology \| data centers | true | true | 2 | 7000.00 | 0.00 | 6500.00 | All |
| ryan | Patrick Ryan | R000579 | House | NY | D | 3 | AI \| AI safety and safeguards \| China and technology \| Big Tech | true | true | 2 | 39000.00 | 0.00 | 1000.00 | All |
| mccormick-ga | Richard McCormick | M001218 | House | GA | R | 3 | AI \| chips and export controls \| Nvidia \| China and technology | true | true | 1 | 0.00 | 0.00 | 1000.00 | All |
| whitehouse | Sheldon Whitehouse | W000802 | Senate | RI | D | 3 | Lutnick \| data centers | true | true | 1 | 0.00 | 0.00 | 500.00 | All |
| sanders | Bernard Sanders | S000033 | Senate | VT | I | 2 | AI \| AI safety and safeguards \| AI development pause \| China and technology \| Big Tech | true | true | 1 | 10.00 | 0.00 | 0.00 | All |
| vanhollen | Chris Van Hollen | V000128 | Senate | MD | D | 2 | AI \| AI safety and safeguards \| AI development pause \| China and technology \| Big Tech \| data centers | true | true | 1 | 84000.00 | 0.00 | 0.00 | All |
| warren | Elizabeth Warren | W000817 | Senate | MA | D | 2 | AI \| chips and export controls \| Lutnick \| China and technology \| data centers | true | false | 0 | 0.00 | 0.00 | 0.00 | All |
| schmitt | Eric Schmitt | S001227 | Senate | MO | R | 2 | Big Tech | false | true | 3 | 60123.00 | 1000.00 | 2000.00 | All |
| cramer | Kevin Cramer | C001096 | Senate | ND | R | 2 | AI \| chips and export controls \| Lutnick \| Dec 17 hearing \| China and technology | true | true | 3 | 57000.00 | 1000.00 | 1000.00 | All |
| krishnamoorthi | Raja Krishnamoorthi | K000391 | House | IL | D | 2 | Nvidia | true | true | 2 | 37035.00 | 0.00 | 500.00 | All |
| khanna | Ro Khanna | K000389 | House | CA | D | 2 | AI \| AI safety and safeguards \| AI development pause \| China and technology | true | true | 1 | 52300.00 | 0.00 | 0.00 | All |
| gallego | Ruben Gallego | G000574 | Senate | AZ | D | 2 | chips and export controls \| Lutnick \| Dec 17 hearing \| China and technology | true | true | 1 | 0.00 | 0.00 | 1500.00 | All |
| liccardo | Sam T. Liccardo | L000607 | House | CA | D | 2 | AI \| AI safety and safeguards | true | true | 3 | 43500.00 | 2000.00 | 500.00 | All |
| elfreth | Sarah Elfreth | E000301 | House | MD | D | 2 | AI | true | false | 0 | 0.00 | 0.00 | 0.00 | All |
| ansari | Yassamin Ansari | A000381 | House | AZ | D | 2 | AI \| AI safety and safeguards \| Nvidia | true | true | 1 | 14000.00 | 0.00 | 0.00 | Some |
| hamadeh | Abraham J. Hamadeh | H001098 | House | AZ | R | 1 | AI \| chips and export controls | true | false | 0 | 0.00 | 0.00 | 0.00 | All |
| carson | André Carson | C001072 | House | IN | D | 1 | Nvidia \| Lutnick | true | false | 0 | 0.00 | 0.00 | 0.00 | All |
| luna | Anna Paulina Luna | L000596 | House | FL | R | 1 | AI \| AI safety and safeguards | true | true | 1 | 5357.14 | 0.00 | 0.00 | All |
| delaney | April McClain Delaney | M001232 | House | MD | D | 1 | AI \| AI safety and safeguards | true | true | 1 | 14000.00 | 0.00 | 0.00 | All |
| moreno | Bernie Moreno | M001242 | Senate | OH | R | 1 | China and technology | true | true | 3 | 16000.00 | 3500.00 | 5000.00 | All |
| schneider | Bradley Scott Schneider | S001190 | House | IL | D | 1 | AI \| data centers | true | true | 1 | 0.00 | 0.00 | 500.00 | All |
| schumer | Charles E. Schumer | S000148 | Senate | NY | D | 1 | chips and export controls \| Lutnick \| China and technology | true | true | 1 | 0.00 | 3500.00 | 0.00 | All |
| tenney | Claudia Tenney | T000478 | House | NY | R | 1 | chips and export controls | true | true | 1 | 0.00 | 0.00 | 500.00 | All |
| booker | Cory A. Booker | B001288 | Senate | NJ | D | 1 | Nvidia | true | true | 1 | 48050.00 | 0.00 | 0.00 | All |
| mccormick | David McCormick | M001243 | Senate | PA | R | 1 | AI \| chips and export controls \| Dec 17 hearing \| China and technology | true | true | 3 | 91000.00 | 2000.00 | 5000.00 | All |
| schultz | Debbie Wasserman Schultz | W000797 | House | FL | D | 1 | Nvidia | true | false | 0 | 0.00 | 0.00 | 0.00 | All |
| markey | Edward J. Markey | M000133 | Senate | MA | D | 1 | Big Tech | false | true | 1 | 36000.00 | 0.00 | 0.00 | All |
| burlison | Eric Burlison | B001316 | House | MO | R | 1 | AI \| data centers | true | true | 1 | 0.00 | 0.00 | 500.00 | All |
| amo | Gabe Amo | A000380 | House | RI | D | 1 | AI \| chips and export controls \| Lutnick | true | true | 3 | 29250.00 | 3500.00 | 2500.00 | All |
| stanton | Greg Stanton | S001211 | House | AZ | D | 1 | AI \| AI safety and safeguards \| China and technology | true | true | 1 | 2500.00 | 0.00 | 0.00 | All |
| rosen | Jacky Rosen | R000608 | Senate | NV | D | 1 | AI \| AI safety and safeguards \| Big Tech | true | true | 2 | 12000.00 | 0.00 | 1000.00 | All |
| hayes | Jahana Hayes | H001081 | House | CT | D | 1 | AI \| AI safety and safeguards \| Big Tech | true | true | 1 | 3500.00 | 0.00 | 0.00 | All |
| mcclellan | Jennifer L. McClellan | M001227 | House | VA | D | 1 | Nvidia | true | true | 1 | 54500.00 | 0.00 | 0.00 | All |
| patronis | Jimmy Patronis | P000622 | House | FL | R | 1 | Lutnick | false | true | 1 | 0.00 | 0.00 | 3500.00 | All |
| wilson-sc | Joe Wilson | W000795 | House | SC | R | 1 | China and technology | true | false | 0 | 0.00 | 0.00 | 0.00 | All |
| curtis | John R. Curtis | C001114 | Senate | UT | R | 1 | AI \| AI safety and safeguards | true | false | 0 | 0.00 | 0.00 | 0.00 | All |
| hickenlooper | John W. Hickenlooper | H000273 | Senate | CO | D | 1 | AI | true | true | 2 | 91000.00 | 0.00 | 1000.00 | All |
| hawley | Josh Hawley | H001089 | Senate | MO | R | 1 | AI \| AI safety and safeguards \| Big Tech | true | true | 2 | 7000.00 | 0.00 | 1000.00 | All |
| mullin | Kevin Mullin | M001225 | House | CA | D | 1 | AI \| AI safety and safeguards \| Big Tech | true | true | 2 | 39000.00 | 2000.00 | 0.00 | All |
| gillen | Laura Gillen | G000602 | House | NY | D | 1 | AI | true | true | 1 | 6000.00 | 0.00 | 0.00 | All |
| trahan | Lori Trahan | T000482 | House | MA | D | 1 | AI \| AI safety and safeguards | true | true | 3 | 43500.00 | 3500.00 | 1000.00 | All |
| harris-nc | Mark Harris | H001102 | House | NC | R | 1 | China and technology | true | false | 0 | 0.00 | 0.00 | 0.00 | All |
| cloud | Michael Cloud | C001115 | House | TX | R | 1 | chips and export controls \| China and technology | true | false | 0 | 0.00 | 0.00 | 0.00 | Some |
| levin | Mike Levin | L000593 | House | CA | D | 1 | chips and export controls \| Nvidia \| Lutnick \| Dec 17 hearing \| China and technology | true | false | 0 | 0.00 | 0.00 | 0.00 | Some |
| torres | Norma J. Torres | T000474 | House | CA | D | 1 | AI \| AI safety and safeguards | true | false | 0 | 0.00 | 0.00 | 0.00 | All |
| harrigan | Pat Harrigan | H001101 | House | NC | R | 1 | AI \| AI safety and safeguards \| China and technology | true | true | 3 | 7000.00 | 2500.00 | 1500.00 | All |
| ricketts | Pete Ricketts | R000618 | Senate | NE | R | 1 | chips and export controls | true | true | 3 | 234500.00 | 2000.00 | 1000.00 | Some |
| fine | Randy Fine | F000484 | House | FL | R | 1 | chips and export controls \| China and technology | true | true | 1 | 0.00 | 0.00 | 3500.00 | All |
| wicker | Roger F. Wicker | W000437 | Senate | MS | R | 1 | AI \| chips and export controls \| China and technology | true | true | 2 | 112000.00 | 0.00 | 1000.00 | All |
| jacobs | Sara Jacobs | J000305 | House | CA | D | 1 | AI \| AI safety and safeguards | true | false | 0 | 0.00 | 0.00 | 0.00 | All |
| mcbride | Sarah McBride | M001238 | House | DE | D | 1 | AI | true | true | 1 | 21000.00 | 0.00 | 0.00 | All |
| franklin | Scott Franklin | F000472 | House | FL | R | 1 | AI \| Big Tech | true | true | 2 | 0.00 | 2500.00 | 1000.00 | All |
| kamlagerdove | Sydney Kamlager-Dove | K000400 | House | CA | D | 1 | Lutnick | false | false | 0 | 0.00 | 0.00 | 0.00 | Some |
| budd | Ted Budd | B001305 | Senate | NC | R | 1 | AI | true | true | 3 | 86000.00 | 2500.00 | 500.00 | Some |
| sheehy | Tim Sheehy | S001232 | Senate | MT | R | 1 | AI \| AI safety and safeguards \| AI development pause \| China and technology | true | true | 3 | 52000.00 | 3500.00 | 1250.00 | All |
| cotton | Tom Cotton | C001095 | Senate | AR | R | 1 | China and technology | true | true | 3 | 106000.00 | 2500.00 | 11500.00 | All |
| fong | Vince Fong | F000480 | House | CA | R | 1 | China and technology | true | true | 2 | 7000.00 | 3500.00 | 0.00 | All |
