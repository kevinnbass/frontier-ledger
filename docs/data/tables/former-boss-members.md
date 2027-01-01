# Members with former staff among the lobbyists

Table `former-boss-members` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One member of Congress with at least one former staff member among these lobbyists.

Note: Counts former staff who lobby for these companies, not all former staff.

- Rows: 190
- CSV: [former-boss-members.csv](former-boss-members.csv)
- Key: `member_id`
- Shown on the site at: `#/analysis/lobbyists-who-give-to-former-bosses`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| member_id | id | Bioguide ID of the member of Congress. |
| member_key | id | Member key used in this site’s addresses. |
| member | string | Member of Congress on the November 26, 2026 roster. |
| chamber | string | House or Senate. |
| party | string | Party of the member: R, D or I. |
| state | string | State of the member. |
| former_staff | integer | Lobbyists on the list who once worked for the member. |
| gave | integer | Those with at least one gift to the member. |
| gifts | integer | Number of gifts found. |
| total_usd | usd | Sum of these gifts. |
| to_joint_funds_usd | usd | Part of this sum paid to joint funds, which can share it with a party committee or other candidates. |
| without_joint_funds_usd | usd | The sum without joint funds. |

## Rows

All 190 rows.

| member_id | member_key | member | chamber | party | state | former_staff | gave | gifts | total_usd | to_joint_funds_usd | without_joint_funds_usd |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| M000355 | mcconnell | Mitch McConnell | Senate | R | KY | 12 | 12 | 37 | 75700.00 | 32200.00 | 43500.00 |
| S001176 | scalise | Steve Scalise | House | R | LA | 12 | 9 | 58 | 204600.00 | 166100.00 | 38500.00 |
| C001056 | cornyn | John Cornyn | Senate | R | TX | 5 | 5 | 33 | 93650.00 | 35900.00 | 57750.00 |
| W000437 | wicker | Roger F. Wicker | Senate | R | MS | 8 | 5 | 28 | 86300.00 | 0.00 | 86300.00 |
| S000148 | schumer | Charles E. Schumer | Senate | D | NY | 13 | 5 | 13 | 18380.00 | 0.00 | 18380.00 |
| C000880 | crapo | Mike Crapo | Senate | R | ID | 5 | 4 | 26 | 57100.00 | 40300.00 | 16800.00 |
| R000395 | rogers-ky | Harold Rogers | House | R | KY | 4 | 4 | 32 | 52550.00 | 0.00 | 52550.00 |
| S000510 | smith | Adam Smith | House | D | WA | 4 | 4 | 18 | 36700.00 | 0.00 | 36700.00 |
| T000250 | thune | John Thune | Senate | R | SD | 7 | 4 | 16 | 32400.00 | 2500.00 | 29900.00 |
| L000397 | lofgren | Zoe Lofgren | House | D | CA | 6 | 4 | 15 | 28355.00 | 0.00 | 28355.00 |
| M001111 | murray | Patty Murray | Senate | D | WA | 5 | 4 | 20 | 24900.00 | 1150.00 | 23750.00 |
| C001047 | capito | Shelley Moore Capito | Senate | R | WV | 5 | 4 | 15 | 12250.00 | 0.00 | 12250.00 |
| H000874 | hoyer | Steny H. Hoyer | House | D | MD | 6 | 3 | 10 | 32705.00 | 20800.00 | 11905.00 |
| H001046 | heinrich | Martin Heinrich | Senate | D | NM | 5 | 3 | 22 | 23450.00 | 0.00 | 23450.00 |
| S001195 | smith-mo | Jason Smith | House | R | MO | 3 | 3 | 16 | 23175.00 | 0.00 | 23175.00 |
| Y000064 | young | Todd Young | Senate | R | IN | 5 | 3 | 5 | 18000.00 | 0.00 | 18000.00 |
| P000034 | pallone | Frank Pallone, Jr. | House | D | NJ | 3 | 3 | 16 | 17750.00 | 0.00 | 17750.00 |
| G000386 | grassley | Chuck Grassley | Senate | R | IA | 4 | 3 | 11 | 12300.00 | 0.00 | 12300.00 |
| P000197 | pelosi | Nancy Pelosi | House | D | CA | 10 | 3 | 7 | 11700.00 | 1000.00 | 10700.00 |
| C001098 | cruz | Ted Cruz | Senate | R | TX | 5 | 3 | 8 | 9400.00 | 2500.00 | 6900.00 |
| C000127 | cantwell | Maria Cantwell | Senate | D | WA | 8 | 3 | 5 | 8850.00 | 250.00 | 8600.00 |
| S001184 | scott | Tim Scott | Senate | R | SC | 3 | 3 | 6 | 8500.00 | 0.00 | 8500.00 |
| B001243 | blackburn | Marsha Blackburn | Senate | R | TN | 5 | 3 | 6 | 6500.00 | 0.00 | 6500.00 |
| W000797 | schultz | Debbie Wasserman Schultz | House | D | FL | 4 | 3 | 6 | 4250.00 | 0.00 | 4250.00 |
| K000385 | kelly-il | Robin L. Kelly | House | D | IL | 3 | 3 | 5 | 2150.00 | 0.00 | 2150.00 |
| L000560 | larsen | Rick Larsen | House | D | WA | 3 | 2 | 14 | 30500.00 | 0.00 | 30500.00 |
| C001088 | coons | Christopher A. Coons | Senate | D | DE | 2 | 2 | 13 | 29500.00 | 15000.00 | 14500.00 |
| M001163 | matsui | Doris O. Matsui | House | D | CA | 3 | 2 | 13 | 26500.00 | 0.00 | 26500.00 |
| M000934 | moran-ks | Jerry Moran | Senate | R | KS | 2 | 2 | 10 | 23650.00 | 23650.00 | 0.00 |
| B001236 | boozman | John Boozman | Senate | R | AR | 3 | 2 | 14 | 20000.00 | 0.00 | 20000.00 |
| C001061 | cleaver | Emanuel Cleaver | House | D | MO | 2 | 2 | 11 | 15500.00 | 0.00 | 15500.00 |
| C001035 | collins | Susan M. Collins | Senate | R | ME | 3 | 2 | 6 | 13900.00 | 6000.00 | 7900.00 |
| H001072 | hill | J. French Hill | House | R | AR | 2 | 2 | 10 | 13750.00 | 1000.00 | 12750.00 |
| R000122 | reed | Jack Reed | Senate | D | RI | 3 | 2 | 9 | 13250.00 | 0.00 | 13250.00 |
| S001156 | sanchez | Linda T. Sánchez | House | D | CA | 4 | 2 | 5 | 13000.00 | 0.00 | 13000.00 |
| H001091 | hinson | Ashley Hinson | House | R | IA | 2 | 2 | 8 | 11750.00 | 5500.00 | 6250.00 |
| L000566 | latta | Robert E. Latta | House | R | OH | 2 | 2 | 11 | 11350.00 | 0.00 | 11350.00 |
| M000133 | markey | Edward J. Markey | Senate | D | MA | 2 | 2 | 4 | 10300.00 | 3500.00 | 6800.00 |
| G000555 | gillibrand | Kirsten E. Gillibrand | Senate | D | NY | 6 | 2 | 6 | 9500.00 | 3500.00 | 6000.00 |
| G000558 | guthrie | Brett Guthrie | House | R | KY | 2 | 2 | 10 | 9000.00 | 0.00 | 9000.00 |
| M001137 | meeks | Gregory W. Meeks | House | D | NY | 2 | 2 | 7 | 8000.00 | 1000.00 | 7000.00 |
| D000600 | diazbalart | Mario Diaz-Balart | House | R | FL | 2 | 2 | 9 | 7500.00 | 0.00 | 7500.00 |
| L000557 | larson | John B. Larson | House | D | CT | 2 | 2 | 7 | 6750.00 | 0.00 | 6750.00 |
| J000288 | johnson-ga | Henry C. ”Hank” Johnson, Jr. | House | D | GA | 2 | 2 | 18 | 6050.00 | 0.00 | 6050.00 |
| D000617 | delbene | Suzan K. DelBene | House | D | WA | 2 | 2 | 6 | 4500.00 | 0.00 | 4500.00 |
| T000193 | thompson | Bennie G. Thompson | House | D | MS | 3 | 2 | 8 | 4250.00 | 0.00 | 4250.00 |
| T000469 | tonko | Paul Tonko | House | D | NY | 3 | 2 | 7 | 4000.00 | 0.00 | 4000.00 |
| M001188 | meng | Grace Meng | House | D | NY | 2 | 2 | 6 | 3500.00 | 0.00 | 3500.00 |
| S001189 | scott-ga | Austin Scott | House | R | GA | 2 | 2 | 4 | 3000.00 | 0.00 | 3000.00 |
| T000460 | thompson-ca | Mike Thompson | House | D | CA | 2 | 2 | 3 | 3000.00 | 0.00 | 3000.00 |
| K000367 | klobuchar | Amy Klobuchar | Senate | D | MN | 9 | 2 | 2 | 2000.00 | 0.00 | 2000.00 |
| W000804 | wittman | Robert J. Wittman | House | R | VA | 2 | 2 | 2 | 1250.00 | 0.00 | 1250.00 |
| P000607 | pocan | Mark Pocan | House | D | WI | 2 | 2 | 3 | 1025.00 | 0.00 | 1025.00 |
| G000546 | graves | Sam Graves | House | R | MO | 1 | 1 | 9 | 22150.00 | 0.00 | 22150.00 |
| S001172 | smith-ne | Adrian Smith | House | R | NE | 1 | 1 | 7 | 14500.00 | 0.00 | 14500.00 |
| B001257 | bilirakis | Gus M. Bilirakis | House | R | FL | 1 | 1 | 4 | 12600.00 | 0.00 | 12600.00 |
| L000585 | lahood | Darin LaHood | House | R | IL | 2 | 1 | 13 | 11850.00 | 875.00 | 10975.00 |
| C001063 | cuellar | Henry Cuellar | House | D | TX | 3 | 1 | 12 | 11500.00 | 0.00 | 11500.00 |
| W000187 | waters | Maxine Waters | House | D | CA | 1 | 1 | 8 | 11400.00 | 0.00 | 11400.00 |
| C000537 | clyburn | James E. Clyburn | House | D | SC | 2 | 1 | 5 | 11000.00 | 0.00 | 11000.00 |
| B001260 | buchanan | Vern Buchanan | House | R | FL | 3 | 1 | 7 | 9500.00 | 0.00 | 9500.00 |
| E000295 | ernst | Joni Ernst | Senate | R | IA | 3 | 1 | 5 | 9300.00 | 4000.00 | 5300.00 |
| D000563 | durbin | Richard J. Durbin | Senate | D | IL | 5 | 1 | 6 | 9000.00 | 0.00 | 9000.00 |
| L000571 | lummis | Cynthia M. Lummis | Senate | R | WY | 2 | 1 | 6 | 8800.00 | 0.00 | 8800.00 |
| L000570 | lujan | Ben Ray Luján | Senate | D | NM | 1 | 1 | 9 | 8000.00 | 1000.00 | 7000.00 |
| N000015 | neal | Richard E. Neal | House | D | MA | 1 | 1 | 10 | 8000.00 | 1000.00 | 7000.00 |
| G000581 | gonzalez | Vicente Gonzalez | House | D | TX | 1 | 1 | 8 | 8000.00 | 1000.00 | 7000.00 |
| W000805 | warner | Mark R. Warner | Senate | D | VA | 4 | 1 | 6 | 7900.00 | 2650.00 | 5250.00 |
| G000574 | gallego | Ruben Gallego | Senate | D | AZ | 1 | 1 | 8 | 7000.00 | 0.00 | 7000.00 |
| V000129 | valadao | David G. Valadao | House | R | CA | 1 | 1 | 5 | 6901.00 | 0.00 | 6901.00 |
| S001196 | stefanik | Elise M. Stefanik | House | R | NY | 4 | 1 | 3 | 6200.00 | 1000.00 | 5200.00 |
| J000289 | jordan | Jim Jordan | House | R | OH | 2 | 1 | 2 | 6000.00 | 6000.00 | 0.00 |
| M001176 | merkley | Jeff Merkley | Senate | D | OR | 1 | 1 | 6 | 5000.00 | 0.00 | 5000.00 |
| C001075 | cassidy | Bill Cassidy | Senate | R | LA | 3 | 1 | 5 | 4500.00 | 1000.00 | 3500.00 |
| M001205 | miller | Carol D. Miller | House | R | WV | 1 | 1 | 5 | 4500.00 | 0.00 | 4500.00 |
| W000821 | westerman | Bruce Westerman | House | R | AR | 1 | 1 | 3 | 4000.00 | 0.00 | 4000.00 |
| W000795 | wilson-sc | Joe Wilson | House | R | SC | 1 | 1 | 6 | 3750.00 | 0.00 | 3750.00 |
| G000553 | green | Al Green | House | D | TX | 2 | 1 | 1 | 3500.00 | 0.00 | 3500.00 |
| S001150 | schiff | Adam B. Schiff | Senate | D | CA | 1 | 1 | 5 | 3500.00 | 0.00 | 3500.00 |
| M001208 | mcbath | Lucy McBath | House | D | GA | 1 | 1 | 2 | 3500.00 | 0.00 | 3500.00 |
| R000599 | ruiz | Raul Ruiz | House | D | CA | 1 | 1 | 5 | 3250.00 | 0.00 | 3250.00 |
| B001299 | banks | Jim Banks | Senate | R | IN | 1 | 1 | 4 | 3125.00 | 0.00 | 3125.00 |
| S001183 | schweikert | David Schweikert | House | R | AZ | 1 | 1 | 3 | 3000.00 | 0.00 | 3000.00 |
| B000490 | bishop | Sanford D. Bishop, Jr. | House | D | GA | 1 | 1 | 2 | 3000.00 | 0.00 | 3000.00 |
| B001230 | baldwin | Tammy Baldwin | Senate | D | WI | 1 | 1 | 2 | 3000.00 | 0.00 | 3000.00 |
| C001051 | carter-tx | John R. Carter | House | R | TX | 1 | 1 | 5 | 2550.00 | 0.00 | 2550.00 |
| M001206 | morelle | Joseph D. Morelle | House | D | NY | 1 | 1 | 4 | 2500.00 | 0.00 | 2500.00 |
| M001222 | miller-oh | Max L. Miller | House | R | OH | 1 | 1 | 1 | 2500.00 | 2500.00 | 0.00 |
| S001181 | shaheen | Jeanne Shaheen | Senate | D | NH | 5 | 1 | 3 | 2250.00 | 0.00 | 2250.00 |
| H001076 | hassan | Margaret Wood Hassan | Senate | D | NH | 2 | 1 | 2 | 2000.00 | 1000.00 | 1000.00 |
| H000601 | hagerty | Bill Hagerty | Senate | R | TN | 1 | 1 | 2 | 2000.00 | 2000.00 | 0.00 |
| M001169 | murphy | Christopher Murphy | Senate | D | CT | 2 | 1 | 2 | 1500.00 | 0.00 | 1500.00 |
| J000294 | jeffries | Hakeem S. Jeffries | House | D | NY | 2 | 1 | 2 | 1500.00 | 0.00 | 1500.00 |
| K000392 | kustoff | David Kustoff | House | R | TN | 1 | 1 | 1 | 1500.00 | 0.00 | 1500.00 |
| C001069 | courtney | Joe Courtney | House | D | CT | 1 | 1 | 3 | 1500.00 | 0.00 | 1500.00 |
| B001261 | barrasso | John Barrasso | Senate | R | WY | 1 | 1 | 1 | 1500.00 | 0.00 | 1500.00 |
| D000216 | delauro | Rosa L. DeLauro | House | D | CT | 1 | 1 | 3 | 1500.00 | 0.00 | 1500.00 |
| W000809 | womack | Steve Womack | House | R | AR | 1 | 1 | 2 | 1250.00 | 0.00 | 1250.00 |
| I000056 | issa | Darrell Issa | House | R | CA | 4 | 1 | 1 | 1000.00 | 0.00 | 1000.00 |
| D000197 | degette | Diana DeGette | House | D | CO | 3 | 1 | 2 | 1000.00 | 0.00 | 1000.00 |
| B001277 | blumenthal | Richard Blumenthal | Senate | D | CT | 3 | 1 | 1 | 1000.00 | 0.00 | 1000.00 |
| S001145 | schakowsky | Janice D. Schakowsky | House | D | IL | 2 | 1 | 1 | 1000.00 | 0.00 | 1000.00 |
| T000463 | turner | Michael R. Turner | House | R | OH | 2 | 1 | 1 | 1000.00 | 0.00 | 1000.00 |
| J000293 | johnson | Ron Johnson | Senate | R | WI | 2 | 1 | 1 | 1000.00 | 0.00 | 1000.00 |
| S001213 | steil | Bryan Steil | House | R | WI | 1 | 1 | 1 | 1000.00 | 0.00 | 1000.00 |
| S001227 | schmitt | Eric Schmitt | Senate | R | MO | 1 | 1 | 1 | 1000.00 | 0.00 | 1000.00 |
| G000559 | garamendi | John Garamendi | House | D | CA | 1 | 1 | 1 | 1000.00 | 0.00 | 1000.00 |
| H000273 | hickenlooper | John W. Hickenlooper | Senate | D | CO | 1 | 1 | 1 | 1000.00 | 1000.00 | 0.00 |
| C001068 | cohen | Steve Cohen | House | D | TN | 1 | 1 | 1 | 1000.00 | 0.00 | 1000.00 |
| D000399 | doggett | Lloyd Doggett | House | D | TX | 3 | 1 | 3 | 850.00 | 0.00 | 850.00 |
| A000055 | aderholt | Robert B. Aderholt | House | R | AL | 1 | 1 | 2 | 750.00 | 0.00 | 750.00 |
| F000463 | fischer | Deb Fischer | Senate | R | NE | 3 | 1 | 1 | 500.00 | 0.00 | 500.00 |
| W000816 | williams-tx | Roger Williams | House | R | TX | 2 | 1 | 1 | 500.00 | 0.00 | 500.00 |
| S001185 | sewell | Terri A. Sewell | House | D | AL | 2 | 1 | 1 | 500.00 | 0.00 | 500.00 |
| B001282 | barr | Andy Barr | House | R | KY | 1 | 1 | 1 | 500.00 | 0.00 | 500.00 |
| C001101 | clark | Katherine M. Clark | House | D | MA | 1 | 1 | 1 | 500.00 | 0.00 | 500.00 |
| M001196 | moulton | Seth Moulton | House | D | MA | 1 | 1 | 1 | 500.00 | 0.00 | 500.00 |
| M001177 | mcclintock | Tom McClintock | House | R | CA | 2 | 1 | 1 | 250.00 | 0.00 | 250.00 |
| C001072 | carson | André Carson | House | D | IN | 1 | 1 | 1 | 100.00 | 0.00 | 100.00 |
| B001288 | booker | Cory A. Booker | Senate | D | NJ | 3 | 0 | 0 | 0.00 | 0.00 | 0.00 |
| P000595 | peters-mi | Gary C. Peters | Senate | D | MI | 3 | 0 | 0 | 0.00 | 0.00 | 0.00 |
| K000393 | kennedy | John Kennedy | Senate | R | LA | 3 | 0 | 0 | 0.00 | 0.00 | 0.00 |
| B001281 | beatty | Joyce Beatty | House | D | OH | 3 | 0 | 0 | 0.00 | 0.00 | 0.00 |
| S000033 | sanders | Bernard Sanders | Senate | I | VT | 2 | 0 | 0 | 0.00 | 0.00 | 0.00 |
| L000491 | lucas | Frank D. Lucas | House | R | OK | 2 | 0 | 0 | 0.00 | 0.00 | 0.00 |
| M001210 | murphy-nc | Gregory F. Murphy | House | R | NC | 2 | 0 | 0 | 0.00 | 0.00 | 0.00 |
| M000312 | mcgovern | James P. McGovern | House | D | MA | 2 | 0 | 0 | 0.00 | 0.00 | 0.00 |
| O000174 | ossoff | Jon Ossoff | Senate | D | GA | 2 | 0 | 0 | 0.00 | 0.00 | 0.00 |
| C001039 | cammack | Kat Cammack | House | R | FL | 2 | 0 | 0 | 0.00 | 0.00 | 0.00 |
| M001157 | mccaul | Michael T. McCaul | House | R | TX | 2 | 0 | 0 | 0.00 | 0.00 | 0.00 |
| J000299 | johnson-la | Mike Johnson | House | R | LA | 2 | 0 | 0 | 0.00 | 0.00 | 0.00 |
| V000081 | velazquez | Nydia M. Velázquez | House | D | NY | 2 | 0 | 0 | 0.00 | 0.00 | 0.00 |
| W000779 | wyden | Ron Wyden | Senate | D | OR | 2 | 0 | 0 | 0.00 | 0.00 | 0.00 |
| H001066 | horsford | Steven Horsford | House | D | NV | 2 | 0 | 0 | 0.00 | 0.00 | 0.00 |
| C001095 | cotton | Tom Cotton | Senate | R | AR | 2 | 0 | 0 | 0.00 | 0.00 | 0.00 |
| F000450 | foxx | Virginia Foxx | House | R | NC | 2 | 0 | 0 | 0.00 | 0.00 | 0.00 |
| D000626 | davidson | Warren Davidson | House | R | OH | 2 | 0 | 0 | 0.00 | 0.00 | 0.00 |
| P000145 | padilla | Alex Padilla | Senate | D | CA | 1 | 0 | 0 | 0.00 | 0.00 | 0.00 |
| A000370 | adams | Alma S. Adams | House | D | NC | 1 | 0 | 0 | 0.00 | 0.00 | 0.00 |
| A000382 | alsobrooks | Angela D. Alsobrooks | Senate | D | MD | 1 | 0 | 0 | 0.00 | 0.00 | 0.00 |
| M001143 | mccollum | Betty McCollum | House | D | MN | 1 | 0 | 0 | 0.00 | 0.00 | 0.00 |
| W000822 | coleman | Bonnie Watson Coleman | House | D | NJ | 1 | 0 | 0 | 0.00 | 0.00 | 0.00 |
| S001194 | schatz | Brian Schatz | Senate | D | HI | 1 | 0 | 0 | 0.00 | 0.00 | 0.00 |
| F000459 | fleischmann | Charles J. ”Chuck” Fleischmann | House | R | TN | 1 | 0 | 0 | 0.00 | 0.00 | 0.00 |
| H001079 | hydesmith | Cindy Hyde-Smith | Senate | R | MS | 1 | 0 | 0 | 0.00 | 0.00 | 0.00 |
| S001198 | sullivan | Dan Sullivan | Senate | R | AK | 1 | 0 | 0 | 0.00 | 0.00 | 0.00 |
| W000806 | webster | Daniel Webster | House | R | FL | 1 | 0 | 0 | 0.00 | 0.00 | 0.00 |
| M001243 | mccormick | David McCormick | Senate | R | PA | 1 | 0 | 0 | 0.00 | 0.00 | 0.00 |
| D000624 | dingell | Debbie Dingell | House | D | MI | 1 | 0 | 0 | 0.00 | 0.00 | 0.00 |
| T000491 | tran | Derek Tran | House | D | CA | 1 | 0 | 0 | 0.00 | 0.00 | 0.00 |
| B001298 | bacon | Don Bacon | House | R | NE | 1 | 0 | 0 | 0.00 | 0.00 | 0.00 |
| H001093 | houchin | Erin Houchin | House | R | IN | 1 | 0 | 0 | 0.00 | 0.00 | 0.00 |
| W000808 | wilson | Frederica S. Wilson | House | D | FL | 1 | 0 | 0 | 0.00 | 0.00 | 0.00 |
| B001301 | bergman | Jack Bergman | House | R | MI | 1 | 0 | 0 | 0.00 | 0.00 | 0.00 |
| R000584 | risch | James E. Risch | Senate | R | ID | 1 | 0 | 0 | 0.00 | 0.00 | 0.00 |
| C001059 | costa | Jim Costa | House | D | CA | 1 | 0 | 0 | 0.00 | 0.00 | 0.00 |
| N000191 | neguse | Joe Neguse | House | D | CO | 1 | 0 | 0 | 0.00 | 0.00 | 0.00 |
| H001061 | hoeven | John Hoeven | Senate | R | ND | 1 | 0 | 0 | 0.00 | 0.00 | 0.00 |
| R000612 | rose | John W. Rose | House | R | TN | 1 | 0 | 0 | 0.00 | 0.00 | 0.00 |
| G000583 | gottheimer | Josh Gottheimer | House | D | NJ | 1 | 0 | 0 | 0.00 | 0.00 | 0.00 |
| B001285 | brownley | Julia Brownley | House | D | CA | 1 | 0 | 0 | 0.00 | 0.00 | 0.00 |
| C000059 | calvert | Ken Calvert | House | R | CA | 1 | 0 | 0 | 0.00 | 0.00 | 0.00 |
| C001096 | cramer | Kevin Cramer | Senate | R | ND | 1 | 0 | 0 | 0.00 | 0.00 | 0.00 |
| L000597 | lee-fl | Laurel M. Lee | House | R | FL | 1 | 0 | 0 | 0.00 | 0.00 | 0.00 |
| M001153 | murkowski | Lisa Murkowski | Senate | R | AK | 1 | 0 | 0 | 0.00 | 0.00 | 0.00 |
| S001199 | smucker | Lloyd Smucker | House | R | PA | 1 | 0 | 0 | 0.00 | 0.00 | 0.00 |
| V000131 | veasey | Marc A. Veasey | House | D | TX | 1 | 0 | 0 | 0.00 | 0.00 | 0.00 |
| A000379 | alford | Mark Alford | House | R | MO | 1 | 0 | 0 | 0.00 | 0.00 | 0.00 |
| A000369 | amodei | Mark E. Amodei | House | R | NV | 1 | 0 | 0 | 0.00 | 0.00 | 0.00 |
| T000472 | takano | Mark Takano | House | D | CA | 1 | 0 | 0 | 0.00 | 0.00 | 0.00 |
| H001042 | hirono | Mazie K. Hirono | Senate | D | HI | 1 | 0 | 0 | 0.00 | 0.00 | 0.00 |
| S001148 | simpson | Michael K. Simpson | House | R | ID | 1 | 0 | 0 | 0.00 | 0.00 | 0.00 |
| L000577 | lee-ut | Mike Lee | Senate | R | UT | 1 | 0 | 0 | 0.00 | 0.00 | 0.00 |
| L000593 | levin | Mike Levin | House | D | CA | 1 | 0 | 0 | 0.00 | 0.00 | 0.00 |
| Q000023 | quigley | Mike Quigley | House | D | IL | 1 | 0 | 0 | 0.00 | 0.00 | 0.00 |
| R000575 | rogers | Mike Rogers | House | R | AL | 1 | 0 | 0 | 0.00 | 0.00 | 0.00 |
| L000603 | luttrell | Morgan Luttrell | House | R | TX | 1 | 0 | 0 | 0.00 | 0.00 | 0.00 |
| F000246 | fallon | Pat Fallon | House | R | TX | 1 | 0 | 0 | 0.00 | 0.00 | 0.00 |
| S000250 | sessions | Pete Sessions | House | R | TX | 1 | 0 | 0 | 0.00 | 0.00 | 0.00 |
| W000800 | welch | Peter Welch | Senate | D | VT | 1 | 0 | 0 | 0.00 | 0.00 | 0.00 |
| J000298 | jayapal | Pramila Jayapal | House | D | WA | 1 | 0 | 0 | 0.00 | 0.00 | 0.00 |
| N000190 | norman | Ralph Norman | House | R | SC | 1 | 0 | 0 | 0.00 | 0.00 | 0.00 |
| W000790 | warnock | Raphael G. Warnock | Senate | D | GA | 1 | 0 | 0 | 0.00 | 0.00 | 0.00 |
| H001067 | hudson | Richard Hudson | House | R | NC | 1 | 0 | 0 | 0.00 | 0.00 | 0.00 |
| F000472 | franklin | Scott Franklin | House | R | FL | 1 | 0 | 0 | 0.00 | 0.00 | 0.00 |
| W000802 | whitehouse | Sheldon Whitehouse | Senate | D | RI | 1 | 0 | 0 | 0.00 | 0.00 | 0.00 |
| B001305 | budd | Ted Budd | Senate | R | NC | 1 | 0 | 0 | 0.00 | 0.00 | 0.00 |
| T000476 | tillis | Thom Tillis | Senate | R | NC | 1 | 0 | 0 | 0.00 | 0.00 | 0.00 |
| T000278 | tuberville | Tommy Tuberville | Senate | R | AL | 1 | 0 | 0 | 0.00 | 0.00 | 0.00 |
| C001125 | carter | Troy A. Carter | House | D | LA | 1 | 0 | 0 | 0.00 | 0.00 | 0.00 |
