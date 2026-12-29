# Gifts from people at Anthropic, direct or through joint fundraisers

Table `anthropic-gifts-by-route` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One member of Congress, one party or all members, with the gifts of people at Anthropic by the way they came.

Note: Added up from the rows of contributions whose source is Employees. Never add the groups All, Party and Member. The order of the parties depends on the column, so name the one you use. direct_usd and joint_usd add up to total_usd, and so do own_committees_usd, others_usd and not_traced_usd. Each gift is the giver’s own money.

- Rows: 222
- CSV: [anthropic-gifts-by-route.csv](anthropic-gifts-by-route.csv)
- Key: `row_key`
- Shown on the site at: `#/ledger`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| bioguide | members | bioguide | 218 | 0 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| row_key | id | Bioguide ID of the member, party- and the party letter, or all. |
| group | string | Member, Party or All. |
| name | string | Member, party or all members. |
| bioguide | id | Congressional Bioguide ID. Blank for a party and for all. |
| member_key | id | Member key used in this site’s addresses. Blank for a party and for all. |
| party | string | D means Democrat, R Republican and I independent. Blank for all. |
| members | integer | Members with an entry. Members without one have no row. |
| total_usd | usd | Net gifts, October 2022 to November 2026, after refunds. Equal to employee_net_usd in members. |
| direct_usd | usd | Part given straight to a member’s campaign committee or leadership PAC. |
| joint_usd | usd | Part given through a joint fundraising committee, which can split it with party groups or others. |
| own_committees_usd | usd | Part that the member’s own committees report having received, by either way. |
| others_usd | usd | Part of joint gifts that went to other participants, such as party groups. |
| not_traced_usd | usd | Part of joint gifts that no receiver’s report shows. |

## Rows

All 222 rows.

| row_key | group | name | bioguide | member_key | party | members | total_usd | direct_usd | joint_usd | own_committees_usd | others_usd | not_traced_usd |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| all | All | All members |  |  |  | 218 | 7453215.29 | 3289971.50 | 4163243.79 | 5470852.08 | 641685.22 | 1340677.99 |
| party-D | Party | Democrats |  |  | D | 128 | 3719463.32 | 2445854.32 | 1273609.00 | 3216854.32 | 209499.00 | 293110.00 |
| party-R | Party | Republicans |  |  | R | 88 | 3728741.97 | 839107.18 | 2889634.79 | 2248987.76 | 432186.22 | 1047567.99 |
| party-I | Party | Independents |  |  | I | 2 | 5010.00 | 5010.00 | 0.00 | 5010.00 | 0.00 | 0.00 |
| R000618 | Member | Pete Ricketts | R000618 | ricketts | R | 1 | 234500.00 | 500.00 | 234000.00 | 101500.00 | 33000.00 | 100000.00 |
| O000174 | Member | Jon Ossoff | O000174 | ossoff | D | 1 | 218939.00 | 5940.00 | 212999.00 | 86940.00 | 131999.00 | 0.00 |
| R000605 | Member | Mike Rounds | R000605 | rounds | R | 1 | 161600.00 | 61600.00 | 100000.00 | 161600.00 | 0.00 | 0.00 |
| G000558 | Member | Brett Guthrie | G000558 | guthrie | R | 1 | 147413.22 | 56500.00 | 90913.22 | 110000.00 | 28913.22 | 8500.00 |
| W000805 | Member | Mark R. Warner | W000805 | warner | D | 1 | 133100.00 | 68100.00 | 65000.00 | 103100.00 | 15000.00 | 15000.00 |
| S001198 | Member | Dan Sullivan | S001198 | sullivan | R | 1 | 132000.00 | 28000.00 | 104000.00 | 110000.00 | 22000.00 | 0.00 |
| M001244 | Member | Ashley Moody | M001244 | moody | R | 1 | 125000.00 | 5000.00 | 120000.00 | 113000.00 | 12000.00 | 0.00 |
| W000437 | Member | Roger F. Wicker | W000437 | wicker | R | 1 | 112000.00 | 37000.00 | 75000.00 | 37000.00 | 0.00 | 75000.00 |
| H001104 | Member | Jon Husted | H001104 | husted | R | 1 | 108500.00 | 500.00 | 108000.00 | 74000.00 | 34500.00 | 0.00 |
| T000250 | Member | John Thune | T000250 | thune | R | 1 | 108000.00 | 8000.00 | 100000.00 | 20000.00 | 88000.00 | 0.00 |
| B001277 | Member | Richard Blumenthal | B001277 | blumenthal | D | 1 | 107000.00 | 36000.00 | 71000.00 | 100000.00 | 0.00 | 7000.00 |
| C001095 | Member | Tom Cotton | C001095 | cotton | R | 1 | 106000.00 | 38500.00 | 67500.00 | 81500.00 | 24500.00 | 0.00 |
| C001047 | Member | Shelley Moore Capito | C001047 | capito | R | 1 | 104000.00 | 54000.00 | 50000.00 | 54000.00 | 0.00 | 50000.00 |
| O000019 | Member | Jay Obernolte | O000019 | obernolte | R | 1 | 102257.18 | 72257.18 | 30000.00 | 97757.18 | 4500.00 | 0.00 |
| S001150 | Member | Adam B. Schiff | S001150 | schiff | D | 1 | 99500.00 | 49500.00 | 50000.00 | 85500.00 | 14000.00 | 0.00 |
| M001243 | Member | David McCormick | M001243 | mccormick | R | 1 | 91000.00 | 0.00 | 91000.00 | 91000.00 | 0.00 | 0.00 |
| H000273 | Member | John W. Hickenlooper | H000273 | hickenlooper | D | 1 | 91000.00 | 31000.00 | 60000.00 | 91000.00 | 0.00 | 0.00 |
| B001305 | Member | Ted Budd | B001305 | budd | R | 1 | 86000.00 | 0.00 | 86000.00 | 55500.00 | 16500.00 | 14000.00 |
| L000570 | Member | Ben Ray Luján | L000570 | lujan | D | 1 | 84500.00 | 84500.00 | 0.00 | 84500.00 | 0.00 | 0.00 |
| V000128 | Member | Chris Van Hollen | V000128 | vanhollen | D | 1 | 84000.00 | 0.00 | 84000.00 | 84000.00 | 0.00 | 0.00 |
| L000582 | Member | Ted Lieu | L000582 | lieu | D | 1 | 84000.00 | 54000.00 | 30000.00 | 84000.00 | 0.00 | 0.00 |
| S001184 | Member | Tim Scott | S001184 | scott | R | 1 | 75000.00 | 0.00 | 75000.00 | 0.00 | 0.00 | 75000.00 |
| B001319 | Member | Katie Boyd Britt | B001319 | britt | R | 1 | 72000.00 | 15000.00 | 57000.00 | 15000.00 | 0.00 | 57000.00 |
| P000614 | Member | Chris Pappas | P000614 | pappas | D | 1 | 70700.00 | 50450.00 | 20250.00 | 64450.00 | 6000.00 | 250.00 |
| P000034 | Member | Frank Pallone, Jr. | P000034 | pallone | D | 1 | 68300.00 | 68300.00 | 0.00 | 68300.00 | 0.00 | 0.00 |
| P000145 | Member | Alex Padilla | P000145 | padilla | D | 1 | 67950.00 | 7950.00 | 60000.00 | 7950.00 | 0.00 | 60000.00 |
| B001299 | Member | Jim Banks | B001299 | banks | R | 1 | 67000.00 | 42000.00 | 25000.00 | 42000.00 | 0.00 | 25000.00 |
| W000779 | Member | Ron Wyden | W000779 | wyden | D | 1 | 67000.00 | 19000.00 | 48000.00 | 19000.00 | 0.00 | 48000.00 |
| S000510 | Member | Adam Smith | S000510 | smith | D | 1 | 65000.00 | 65000.00 | 0.00 | 65000.00 | 0.00 | 0.00 |
| B001261 | Member | John Barrasso | B001261 | barrasso | R | 1 | 64500.00 | 0.00 | 64500.00 | 7000.00 | 0.00 | 57500.00 |
| H001076 | Member | Margaret Wood Hassan | H001076 | hassan | D | 1 | 64500.00 | 64500.00 | 0.00 | 64500.00 | 0.00 | 0.00 |
| R000584 | Member | James E. Risch | R000584 | risch | R | 1 | 63000.00 | 3500.00 | 59500.00 | 3500.00 | 0.00 | 59500.00 |
| S001194 | Member | Brian Schatz | S001194 | schatz | D | 1 | 62500.00 | 62500.00 | 0.00 | 62500.00 | 0.00 | 0.00 |
| M001163 | Member | Doris O. Matsui | M001163 | matsui | D | 1 | 61000.00 | 27000.00 | 34000.00 | 27000.00 | 0.00 | 34000.00 |
| M001224 | Member | Nathaniel Moran | M001224 | moran | R | 1 | 60500.00 | 31000.00 | 29500.00 | 60500.00 | 0.00 | 0.00 |
| L000599 | Member | Michael Lawler | L000599 | lawler | R | 1 | 60357.14 | 0.00 | 60357.14 | 40857.14 | 1500.00 | 18000.00 |
| S001227 | Member | Eric Schmitt | S001227 | schmitt | R | 1 | 60123.00 | 0.00 | 60123.00 | 12000.00 | 48123.00 | 0.00 |
| F000463 | Member | Deb Fischer | F000463 | fischer | R | 1 | 60000.00 | 0.00 | 60000.00 | 60000.00 | 0.00 | 0.00 |
| R000122 | Member | Jack Reed | R000122 | reed | D | 1 | 58500.00 | 58500.00 | 0.00 | 58500.00 | 0.00 | 0.00 |
| M001199 | Member | Brian J. Mast | M001199 | mast | R | 1 | 57000.00 | 40000.00 | 17000.00 | 54000.00 | 3000.00 | 0.00 |
| C001096 | Member | Kevin Cramer | C001096 | cramer | R | 1 | 57000.00 | 7000.00 | 50000.00 | 7000.00 | 0.00 | 50000.00 |
| F000454 | Member | Bill Foster | F000454 | foster | D | 1 | 56500.00 | 56500.00 | 0.00 | 56500.00 | 0.00 | 0.00 |
| G000555 | Member | Kirsten E. Gillibrand | G000555 | gillibrand | D | 1 | 55000.00 | 7000.00 | 48000.00 | 55000.00 | 0.00 | 0.00 |
| M001227 | Member | Jennifer L. McClellan | M001227 | mcclellan | D | 1 | 54500.00 | 54500.00 | 0.00 | 54500.00 | 0.00 | 0.00 |
| M001137 | Member | Gregory W. Meeks | M001137 | meeks | D | 1 | 53000.00 | 28000.00 | 25000.00 | 53000.00 | 0.00 | 0.00 |
| K000389 | Member | Ro Khanna | K000389 | khanna | D | 1 | 52300.00 | 52300.00 | 0.00 | 52300.00 | 0.00 | 0.00 |
| S001232 | Member | Tim Sheehy | S001232 | sheehy | R | 1 | 52000.00 | 0.00 | 52000.00 | 2000.00 | 0.00 | 50000.00 |
| L000577 | Member | Mike Lee | L000577 | lee-ut | R | 1 | 51500.00 | 0.00 | 51500.00 | 0.00 | 0.00 | 51500.00 |
| E000294 | Member | Tom Emmer | E000294 | emmer | R | 1 | 50330.58 | 0.00 | 50330.58 | 50330.58 | 0.00 | 0.00 |
| H001082 | Member | Kevin Hern | H001082 | hern | R | 1 | 50000.00 | 0.00 | 50000.00 | 8500.00 | 0.00 | 41500.00 |
| W000790 | Member | Raphael G. Warnock | W000790 | warnock | D | 1 | 50000.00 | 50000.00 | 0.00 | 50000.00 | 0.00 | 0.00 |
| H001067 | Member | Richard Hudson | H001067 | hudson | R | 1 | 50000.00 | 0.00 | 50000.00 | 8500.00 | 37800.00 | 3700.00 |
| B001321 | Member | Tom Barrett | B001321 | barrett | R | 1 | 50000.00 | 0.00 | 50000.00 | 25500.00 | 24500.00 | 0.00 |
| M001111 | Member | Patty Murray | M001111 | murray | D | 1 | 49500.00 | 49500.00 | 0.00 | 49500.00 | 0.00 | 0.00 |
| B001288 | Member | Cory A. Booker | B001288 | booker | D | 1 | 48050.00 | 5050.00 | 43000.00 | 40050.00 | 0.00 | 8000.00 |
| G000608 | Member | Darline Graham | G000608 | graham | R | 1 | 47800.00 | 0.00 | 47800.00 | 3500.00 | 0.00 | 44300.00 |
| G000604 | Member | Maggie Goodlander | G000604 | goodlander | D | 1 | 47400.00 | 7900.00 | 39500.00 | 39400.00 | 8000.00 | 0.00 |
| G000597 | Member | Andrew R. Garbarino | G000597 | garbarino | R | 1 | 47000.00 | 17000.00 | 30000.00 | 17000.00 | 0.00 | 30000.00 |
| L000597 | Member | Laurel M. Lee | L000597 | lee-fl | R | 1 | 47000.00 | 12000.00 | 35000.00 | 29000.00 | 0.00 | 18000.00 |
| M001136 | Member | Lisa C. McClain | M001136 | mcclain | R | 1 | 47000.00 | 0.00 | 47000.00 | 22250.00 | 24750.00 | 0.00 |
| A000148 | Member | Jake Auchincloss | A000148 | auchincloss | D | 1 | 46250.00 | 12250.00 | 34000.00 | 46250.00 | 0.00 | 0.00 |
| C001087 | Member | Eric A. "Rick" Crawford | C001087 | crawford | R | 1 | 45500.00 | 10500.00 | 35000.00 | 10500.00 | 0.00 | 35000.00 |
| B001292 | Member | Donald S. Beyer, Jr. | B001292 | beyer | D | 1 | 45000.00 | 45000.00 | 0.00 | 45000.00 | 0.00 | 0.00 |
| R000575 | Member | Mike Rogers | R000575 | rogers | R | 1 | 45000.00 | 45000.00 | 0.00 | 45000.00 | 0.00 | 0.00 |
| C001063 | Member | Henry Cuellar | C001063 | cuellar | D | 1 | 44500.00 | 44500.00 | 0.00 | 44500.00 | 0.00 | 0.00 |
| T000487 | Member | Jill N. Tokuda | T000487 | tokuda | D | 1 | 44500.00 | 44500.00 | 0.00 | 44500.00 | 0.00 | 0.00 |
| C001125 | Member | Troy A. Carter | C001125 | carter | D | 1 | 44500.00 | 10500.00 | 34000.00 | 10500.00 | 0.00 | 34000.00 |
| T000482 | Member | Lori Trahan | T000482 | trahan | D | 1 | 43500.00 | 43500.00 | 0.00 | 43500.00 | 0.00 | 0.00 |
| L000607 | Member | Sam T. Liccardo | L000607 | liccardo | D | 1 | 43500.00 | 19000.00 | 24500.00 | 35000.00 | 0.00 | 8500.00 |
| C001101 | Member | Katherine M. Clark | C001101 | clark | D | 1 | 42500.00 | 14000.00 | 28500.00 | 30500.00 | 0.00 | 12000.00 |
| W000804 | Member | Robert J. Wittman | W000804 | wittman | R | 1 | 39287.00 | 0.00 | 39287.00 | 31000.00 | 1000.00 | 7287.00 |
| H001096 | Member | Harriet M. Hageman | H001096 | hageman | R | 1 | 39000.00 | 0.00 | 39000.00 | 0.00 | 0.00 | 39000.00 |
| M001225 | Member | Kevin Mullin | M001225 | mullin | D | 1 | 39000.00 | 39000.00 | 0.00 | 39000.00 | 0.00 | 0.00 |
| R000579 | Member | Patrick Ryan | R000579 | ryan | D | 1 | 39000.00 | 39000.00 | 0.00 | 39000.00 | 0.00 | 0.00 |
| S001200 | Member | Darren Soto | S001200 | soto | D | 1 | 38500.00 | 38500.00 | 0.00 | 38500.00 | 0.00 | 0.00 |
| C001118 | Member | Ben Cline | C001118 | cline | R | 1 | 37500.00 | 3500.00 | 34000.00 | 37500.00 | 0.00 | 0.00 |
| S001159 | Member | Marilyn Strickland | S001159 | strickland | D | 1 | 37500.00 | 37500.00 | 0.00 | 37500.00 | 0.00 | 0.00 |
| K000391 | Member | Raja Krishnamoorthi | K000391 | krishnamoorthi | D | 1 | 37035.00 | 35035.00 | 2000.00 | 37035.00 | 0.00 | 0.00 |
| A000382 | Member | Angela D. Alsobrooks | A000382 | alsobrooks | D | 1 | 36020.00 | 20.00 | 36000.00 | 20.00 | 0.00 | 36000.00 |
| M000133 | Member | Edward J. Markey | M000133 | markey | D | 1 | 36000.00 | 3500.00 | 32500.00 | 27500.00 | 0.00 | 8500.00 |
| L000595 | Member | Julia Letlow | L000595 | letlow | R | 1 | 36000.00 | 0.00 | 36000.00 | 0.00 | 0.00 | 36000.00 |
| L000601 | Member | Greg Landsman | L000601 | landsman | D | 1 | 35611.11 | 15611.11 | 20000.00 | 32611.11 | 1500.00 | 1500.00 |
| F000471 | Member | Scott Fitzgerald | F000471 | fitzgerald | R | 1 | 35280.99 | 0.00 | 35280.99 | 35000.00 | 0.00 | 280.99 |
| M001212 | Member | Barry Moore | M001212 | moore | R | 1 | 35000.00 | 0.00 | 35000.00 | 10000.00 | 0.00 | 25000.00 |
| M001228 | Member | Celeste Maloy | M001228 | maloy | R | 1 | 35000.00 | 35000.00 | 0.00 | 35000.00 | 0.00 | 0.00 |
| R000305 | Member | Deborah K. Ross | R000305 | ross | D | 1 | 35000.00 | 35000.00 | 0.00 | 35000.00 | 0.00 | 0.00 |
| F000478 | Member | Russell Fry | F000478 | fry | R | 1 | 35000.00 | 0.00 | 35000.00 | 35000.00 | 0.00 | 0.00 |
| D000624 | Member | Debbie Dingell | D000624 | dingell | D | 1 | 34000.00 | 0.00 | 34000.00 | 34000.00 | 0.00 | 0.00 |
| H001072 | Member | J. French Hill | H001072 | hill | R | 1 | 34000.00 | 0.00 | 34000.00 | 34000.00 | 0.00 | 0.00 |
| S001216 | Member | Kim Schrier | S001216 | schrier | D | 1 | 34000.00 | 34000.00 | 0.00 | 34000.00 | 0.00 | 0.00 |
| H001066 | Member | Steven Horsford | H001066 | horsford | D | 1 | 34000.00 | 34000.00 | 0.00 | 34000.00 | 0.00 | 0.00 |
| C001088 | Member | Christopher A. Coons | C001088 | coons | D | 1 | 33000.00 | 18000.00 | 15000.00 | 25000.00 | 8000.00 | 0.00 |
| M001194 | Member | John R. Moolenaar | M001194 | moolenaar | R | 1 | 31750.00 | 31750.00 | 0.00 | 31750.00 | 0.00 | 0.00 |
| T000491 | Member | Derek Tran | T000491 | tran | D | 1 | 31675.00 | 31675.00 | 0.00 | 31675.00 | 0.00 | 0.00 |
| C001131 | Member | Greg Casar | C001131 | casar | D | 1 | 31500.00 | 31500.00 | 0.00 | 31500.00 | 0.00 | 0.00 |
| L000585 | Member | Darin LaHood | L000585 | lahood | R | 1 | 30500.00 | 0.00 | 30500.00 | 30500.00 | 0.00 | 0.00 |
| L000397 | Member | Zoe Lofgren | L000397 | lofgren | D | 1 | 30500.00 | 5000.00 | 25500.00 | 20500.00 | 10000.00 | 0.00 |
| H001058 | Member | Bill Huizenga | H001058 | huizenga | R | 1 | 30000.00 | 21000.00 | 9000.00 | 30000.00 | 0.00 | 0.00 |
| R000610 | Member | Guy Reschenthaler | R000610 | reschenthaler | R | 1 | 30000.00 | 0.00 | 30000.00 | 17000.00 | 13000.00 | 0.00 |
| M000934 | Member | Jerry Moran | M000934 | moran-ks | R | 1 | 30000.00 | 0.00 | 30000.00 | 30000.00 | 0.00 | 0.00 |
| A000371 | Member | Pete Aguilar | A000371 | aguilar | D | 1 | 30000.00 | 5000.00 | 25000.00 | 29500.00 | 500.00 | 0.00 |
| D000617 | Member | Suzan K. DelBene | D000617 | delbene | D | 1 | 30000.00 | 30000.00 | 0.00 | 30000.00 | 0.00 | 0.00 |
| B001306 | Member | Troy Balderson | B001306 | balderson | R | 1 | 30000.00 | 0.00 | 30000.00 | 0.00 | 0.00 | 30000.00 |
| A000380 | Member | Gabe Amo | A000380 | amo | D | 1 | 29500.00 | 29500.00 | 0.00 | 29500.00 | 0.00 | 0.00 |
| L000590 | Member | Susie Lee | L000590 | lee | D | 1 | 29100.00 | 29100.00 | 0.00 | 29100.00 | 0.00 | 0.00 |
| C001119 | Member | Angie Craig | C001119 | craig | D | 1 | 29000.00 | 29000.00 | 0.00 | 29000.00 | 0.00 | 0.00 |
| H001047 | Member | James A. Himes | H001047 | himes | D | 1 | 29000.00 | 29000.00 | 0.00 | 29000.00 | 0.00 | 0.00 |
| W000830 | Member | George Whitesides | W000830 | whitesides | D | 1 | 28800.00 | 3800.00 | 25000.00 | 14300.00 | 14500.00 | 0.00 |
| S001226 | Member | Andrea Salinas | S001226 | salinas | D | 1 | 25500.00 | 25500.00 | 0.00 | 25500.00 | 0.00 | 0.00 |
| K000405 | Member | Brad Knott | K000405 | knott | R | 1 | 25500.00 | 0.00 | 25500.00 | 0.00 | 0.00 | 25500.00 |
| Y000067 | Member | Rudy Yakym III | Y000067 | yakym | R | 1 | 25000.00 | 0.00 | 25000.00 | 8500.00 | 11500.00 | 5000.00 |
| G000583 | Member | Josh Gottheimer | G000583 | gottheimer | D | 1 | 24000.00 | 24000.00 | 0.00 | 24000.00 | 0.00 | 0.00 |
| M001237 | Member | Kristen McDonald Rivet | M001237 | rivet | D | 1 | 24000.00 | 21500.00 | 2500.00 | 24000.00 | 0.00 | 0.00 |
| M001223 | Member | Seth Magaziner | M001223 | magaziner | D | 1 | 24000.00 | 24000.00 | 0.00 | 24000.00 | 0.00 | 0.00 |
| V000136 | Member | Gabe Vasquez | V000136 | vasquez | D | 1 | 23500.00 | 23500.00 | 0.00 | 23500.00 | 0.00 | 0.00 |
| F000477 | Member | Valerie P. Foushee | F000477 | foushee | D | 1 | 22500.00 | 22500.00 | 0.00 | 22500.00 | 0.00 | 0.00 |
| J000299 | Member | Mike Johnson | J000299 | johnson-la | R | 1 | 22000.00 | 0.00 | 22000.00 | 22000.00 | 0.00 | 0.00 |
| J000298 | Member | Pramila Jayapal | J000298 | jayapal | D | 1 | 21500.00 | 21500.00 | 0.00 | 21500.00 | 0.00 | 0.00 |
| M001238 | Member | Sarah McBride | M001238 | mcbride | D | 1 | 21000.00 | 21000.00 | 0.00 | 21000.00 | 0.00 | 0.00 |
| B001318 | Member | Becca Balint | B001318 | balint | D | 1 | 20500.00 | 20500.00 | 0.00 | 20500.00 | 0.00 | 0.00 |
| D000631 | Member | Madeleine Dean | D000631 | dean | D | 1 | 20500.00 | 20500.00 | 0.00 | 20500.00 | 0.00 | 0.00 |
| K000377 | Member | Mark Kelly | K000377 | kelly | D | 1 | 19160.00 | 19160.00 | 0.00 | 19160.00 | 0.00 | 0.00 |
| H001093 | Member | Erin Houchin | H001093 | houchin | R | 1 | 18400.00 | 0.00 | 18400.00 | 15300.00 | 3100.00 | 0.00 |
| C000537 | Member | James E. Clyburn | C000537 | clyburn | D | 1 | 17500.00 | 17500.00 | 0.00 | 17500.00 | 0.00 | 0.00 |
| F000476 | Member | Maxwell Frost | F000476 | frost | D | 1 | 17500.00 | 17500.00 | 0.00 | 17500.00 | 0.00 | 0.00 |
| H001052 | Member | Andy Harris | H001052 | harris | R | 1 | 17000.00 | 17000.00 | 0.00 | 17000.00 | 0.00 | 0.00 |
| M001188 | Member | Grace Meng | M001188 | meng | D | 1 | 17000.00 | 17000.00 | 0.00 | 17000.00 | 0.00 | 0.00 |
| R000606 | Member | Jamie Raskin | R000606 | raskin | D | 1 | 17000.00 | 0.00 | 17000.00 | 0.00 | 0.00 | 17000.00 |
| G000589 | Member | Lance Gooden | G000589 | gooden | R | 1 | 17000.00 | 0.00 | 17000.00 | 17000.00 | 0.00 | 0.00 |
| C001066 | Member | Kathy Castor | C001066 | castor | D | 1 | 16303.42 | 16303.42 | 0.00 | 16303.42 | 0.00 | 0.00 |
| M001242 | Member | Bernie Moreno | M001242 | moreno | R | 1 | 16000.00 | 0.00 | 16000.00 | 0.00 | 0.00 | 16000.00 |
| R000608 | Member | Jacky Rosen | R000608 | rosen | D | 1 | 15600.00 | 12300.00 | 3300.00 | 12300.00 | 0.00 | 3300.00 |
| J000289 | Member | Jim Jordan | J000289 | jordan | R | 1 | 15500.00 | 15500.00 | 0.00 | 15500.00 | 0.00 | 0.00 |
| W000832 | Member | Aisha Wahab | W000832 | wahab | D | 1 | 14000.00 | 14000.00 | 0.00 | 14000.00 | 0.00 | 0.00 |
| M001232 | Member | April McClain Delaney | M001232 | delaney | D | 1 | 14000.00 | 14000.00 | 0.00 | 14000.00 | 0.00 | 0.00 |
| M001198 | Member | Roger Marshall | M001198 | marshall | R | 1 | 14000.00 | 14000.00 | 0.00 | 14000.00 | 0.00 | 0.00 |
| A000381 | Member | Yassamin Ansari | A000381 | ansari | D | 1 | 14000.00 | 14000.00 | 0.00 | 14000.00 | 0.00 | 0.00 |
| C001067 | Member | Yvette D. Clarke | C001067 | clarke | D | 1 | 14000.00 | 14000.00 | 0.00 | 14000.00 | 0.00 | 0.00 |
| D000197 | Member | Diana DeGette | D000197 | degette | D | 1 | 12000.00 | 12000.00 | 0.00 | 12000.00 | 0.00 | 0.00 |
| M001206 | Member | Joseph D. Morelle | M001206 | morelle | D | 1 | 12000.00 | 0.00 | 12000.00 | 12000.00 | 0.00 | 0.00 |
| C001098 | Member | Ted Cruz | C001098 | cruz | R | 1 | 12000.00 | 12000.00 | 0.00 | 12000.00 | 0.00 | 0.00 |
| D000230 | Member | Donald G. Davis | D000230 | davis | D | 1 | 11900.00 | 11900.00 | 0.00 | 11900.00 | 0.00 | 0.00 |
| M001215 | Member | Mariannette Miller-Meeks | M001215 | millermeeks | R | 1 | 11000.00 | 11000.00 | 0.00 | 11000.00 | 0.00 | 0.00 |
| F000481 | Member | Shomari Figures | F000481 | figures | D | 1 | 10111.12 | 10111.12 | 0.00 | 10111.12 | 0.00 | 0.00 |
| C001113 | Member | Catherine Cortez Masto | C001113 | masto | D | 1 | 10000.00 | 10000.00 | 0.00 | 10000.00 | 0.00 | 0.00 |
| G000386 | Member | Chuck Grassley | G000386 | grassley | R | 1 | 10000.00 | 10000.00 | 0.00 | 10000.00 | 0.00 | 0.00 |
| G000600 | Member | Marie Gluesenkamp Perez | G000600 | perez | D | 1 | 9610.00 | 2550.00 | 7060.00 | 9550.00 | 0.00 | 60.00 |
| S001231 | Member | Lateefah Simon | S001231 | simon | D | 1 | 8500.00 | 8500.00 | 0.00 | 8500.00 | 0.00 | 0.00 |
| F000246 | Member | Pat Fallon | F000246 | fallon | R | 1 | 8500.00 | 7000.00 | 1500.00 | 8500.00 | 0.00 | 0.00 |
| M001184 | Member | Thomas Massie | M001184 | massie | R | 1 | 8500.00 | 8500.00 | 0.00 | 8500.00 | 0.00 | 0.00 |
| G000605 | Member | Adam Gray | G000605 | gray | D | 1 | 7725.00 | 7725.00 | 0.00 | 7725.00 | 0.00 | 0.00 |
| H001046 | Member | Martin Heinrich | H001046 | heinrich | D | 1 | 7500.00 | 7500.00 | 0.00 | 7500.00 | 0.00 | 0.00 |
| B001230 | Member | Tammy Baldwin | B001230 | baldwin | D | 1 | 7500.00 | 7500.00 | 0.00 | 7500.00 | 0.00 | 0.00 |
| G000606 | Member | Adelita S. Grijalva | G000606 | grijalva | D | 1 | 7000.00 | 7000.00 | 0.00 | 7000.00 | 0.00 | 0.00 |
| H001091 | Member | Ashley Hinson | H001091 | hinson | R | 1 | 7000.00 | 7000.00 | 0.00 | 7000.00 | 0.00 | 0.00 |
| H000601 | Member | Bill Hagerty | H000601 | hagerty | R | 1 | 7000.00 | 0.00 | 7000.00 | 7000.00 | 0.00 | 0.00 |
| M001217 | Member | Jared Moskowitz | M001217 | moskowitz | D | 1 | 7000.00 | 7000.00 | 0.00 | 7000.00 | 0.00 | 0.00 |
| C001056 | Member | John Cornyn | C001056 | cornyn | R | 1 | 7000.00 | 3500.00 | 3500.00 | 7000.00 | 0.00 | 0.00 |
| H001089 | Member | Josh Hawley | H001089 | hawley | R | 1 | 7000.00 | 0.00 | 7000.00 | 7000.00 | 0.00 | 0.00 |
| L000598 | Member | Nick LaLota | L000598 | lalota | R | 1 | 7000.00 | 7000.00 | 0.00 | 7000.00 | 0.00 | 0.00 |
| H001101 | Member | Pat Harrigan | H001101 | harrigan | R | 1 | 7000.00 | 7000.00 | 0.00 | 7000.00 | 0.00 | 0.00 |
| G000581 | Member | Vicente Gonzalez | G000581 | gonzalez | D | 1 | 7000.00 | 7000.00 | 0.00 | 7000.00 | 0.00 | 0.00 |
| F000480 | Member | Vince Fong | F000480 | fong | R | 1 | 7000.00 | 7000.00 | 0.00 | 7000.00 | 0.00 | 0.00 |
| V000138 | Member | Eugene Simon Vindman | V000138 | vindman | D | 1 | 6500.00 | 6500.00 | 0.00 | 6500.00 | 0.00 | 0.00 |
| R000622 | Member | Josh Riley | R000622 | riley | D | 1 | 6000.00 | 6000.00 | 0.00 | 6000.00 | 0.00 | 0.00 |
| G000602 | Member | Laura Gillen | G000602 | gillen | D | 1 | 6000.00 | 6000.00 | 0.00 | 6000.00 | 0.00 | 0.00 |
| S001208 | Member | Elissa Slotkin | S001208 | slotkin | D | 1 | 5520.00 | 5520.00 | 0.00 | 5520.00 | 0.00 | 0.00 |
| L000596 | Member | Anna Paulina Luna | L000596 | luna | R | 1 | 5357.14 | 3500.00 | 1857.14 | 5357.14 | 0.00 | 0.00 |
| P000605 | Member | Scott Perry | P000605 | perry | R | 1 | 5357.14 | 3500.00 | 1857.14 | 5357.14 | 0.00 | 0.00 |
| K000383 | Member | Angus S. King, Jr. | K000383 | king | I | 1 | 5000.00 | 5000.00 | 0.00 | 5000.00 | 0.00 | 0.00 |
| P000048 | Member | August Pfluger | P000048 | pfluger | R | 1 | 5000.00 | 0.00 | 5000.00 | 5000.00 | 0.00 | 0.00 |
| D000530 | Member | Christopher R. Deluzio | D000530 | deluzio | D | 1 | 5000.00 | 5000.00 | 0.00 | 5000.00 | 0.00 | 0.00 |
| S001223 | Member | Emilia Strong Sykes | S001223 | sykes | D | 1 | 5000.00 | 5000.00 | 0.00 | 5000.00 | 0.00 | 0.00 |
| B001303 | Member | Lisa Blunt Rochester | B001303 | bluntrochester | D | 1 | 5000.00 | 5000.00 | 0.00 | 5000.00 | 0.00 | 0.00 |
| F000468 | Member | Lizzie Fletcher | F000468 | fletcher | D | 1 | 5000.00 | 5000.00 | 0.00 | 5000.00 | 0.00 | 0.00 |
| T000469 | Member | Paul Tonko | T000469 | tonko | D | 1 | 5000.00 | 5000.00 | 0.00 | 5000.00 | 0.00 | 0.00 |
| W000800 | Member | Peter Welch | W000800 | welch | D | 1 | 5000.00 | 5000.00 | 0.00 | 5000.00 | 0.00 | 0.00 |
| D000622 | Member | Tammy Duckworth | D000622 | duckworth | D | 1 | 5000.00 | 5000.00 | 0.00 | 5000.00 | 0.00 | 0.00 |
| K000009 | Member | Marcy Kaptur | K000009 | kaptur | D | 1 | 4500.00 | 4500.00 | 0.00 | 4500.00 | 0.00 | 0.00 |
| P000608 | Member | Scott H. Peters | P000608 | peters | D | 1 | 4500.00 | 0.00 | 4500.00 | 4500.00 | 0.00 | 0.00 |
| S001201 | Member | Thomas R. Suozzi | S001201 | suozzi | D | 1 | 3800.00 | 3800.00 | 0.00 | 3800.00 | 0.00 | 0.00 |
| O000172 | Member | Alexandria Ocasio-Cortez | O000172 | ocasiocortez | D | 1 | 3737.00 | 3737.00 | 0.00 | 3737.00 | 0.00 | 0.00 |
| O000173 | Member | Ilhan Omar | O000173 | omar | D | 1 | 3575.00 | 3575.00 | 0.00 | 3575.00 | 0.00 | 0.00 |
| P000617 | Member | Ayanna Pressley | P000617 | pressley | D | 1 | 3500.00 | 3500.00 | 0.00 | 3500.00 | 0.00 | 0.00 |
| C001075 | Member | Bill Cassidy | C001075 | cassidy | R | 1 | 3500.00 | 3500.00 | 0.00 | 3500.00 | 0.00 | 0.00 |
| F000466 | Member | Brian K. Fitzpatrick | F000466 | fitzpatrick | R | 1 | 3500.00 | 3000.00 | 500.00 | 3500.00 | 0.00 | 0.00 |
| F000459 | Member | Charles J. "Chuck" Fleischmann | F000459 | fleischmann | R | 1 | 3500.00 | 3500.00 | 0.00 | 3500.00 | 0.00 | 0.00 |
| C001120 | Member | Dan Crenshaw | C001120 | crenshaw | R | 1 | 3500.00 | 3500.00 | 0.00 | 3500.00 | 0.00 | 0.00 |
| R000617 | Member | Delia C. Ramirez | R000617 | ramirez | D | 1 | 3500.00 | 3500.00 | 0.00 | 3500.00 | 0.00 | 0.00 |
| C001061 | Member | Emanuel Cleaver | C001061 | cleaver | D | 1 | 3500.00 | 3500.00 | 0.00 | 3500.00 | 0.00 | 0.00 |
| M001214 | Member | Frank J. Mrvan | M001214 | mrvan | D | 1 | 3500.00 | 3500.00 | 0.00 | 3500.00 | 0.00 | 0.00 |
| G000568 | Member | H. Morgan Griffith | G000568 | griffith | R | 1 | 3500.00 | 3500.00 | 0.00 | 3500.00 | 0.00 | 0.00 |
| J000294 | Member | Hakeem S. Jeffries | J000294 | jeffries | D | 1 | 3500.00 | 3500.00 | 0.00 | 3500.00 | 0.00 | 0.00 |
| H001081 | Member | Jahana Hayes | H001081 | hayes | D | 1 | 3500.00 | 3500.00 | 0.00 | 3500.00 | 0.00 | 0.00 |
| B001326 | Member | Janelle S. Bynum | B001326 | bynum | D | 1 | 3500.00 | 3500.00 | 0.00 | 3500.00 | 0.00 | 0.00 |
| S001229 | Member | Jefferson Shreve | S001229 | shreve | R | 1 | 3500.00 | 3500.00 | 0.00 | 3500.00 | 0.00 | 0.00 |
| P000613 | Member | Jimmy Panetta | P000613 | panetta | D | 1 | 3500.00 | 3500.00 | 0.00 | 3500.00 | 0.00 | 0.00 |
| P000621 | Member | Nellie Pou | P000621 | pou | D | 1 | 3500.00 | 3500.00 | 0.00 | 3500.00 | 0.00 | 0.00 |
| T000481 | Member | Rashida Tlaib | T000481 | tlaib | D | 1 | 3500.00 | 3500.00 | 0.00 | 3500.00 | 0.00 | 0.00 |
| L000602 | Member | Summer L. Lee | L000602 | lee-pa | D | 1 | 3500.00 | 3500.00 | 0.00 | 3500.00 | 0.00 | 0.00 |
| S001214 | Member | W. Gregory Steube | S001214 | steube | R | 1 | 3500.00 | 3500.00 | 0.00 | 3500.00 | 0.00 | 0.00 |
| L000575 | Member | James Lankford | L000575 | lankford | R | 1 | 3000.00 | 3000.00 | 0.00 | 3000.00 | 0.00 | 0.00 |
| S001211 | Member | Greg Stanton | S001211 | stanton | D | 1 | 2500.00 | 2500.00 | 0.00 | 2500.00 | 0.00 | 0.00 |
| K000403 | Member | Mike Kennedy | K000403 | kennedy-ut | R | 1 | 2500.00 | 2500.00 | 0.00 | 2500.00 | 0.00 | 0.00 |
| K000398 | Member | Thomas H. Kean, Jr. | K000398 | kean | R | 1 | 1857.15 | 0.00 | 1857.15 | 1857.15 | 0.00 | 0.00 |
| K000397 | Member | Young Kim | K000397 | kim-ca | R | 1 | 1857.15 | 0.00 | 1857.15 | 1857.15 | 0.00 | 0.00 |
| S000168 | Member | Maria Elvira Salazar | S000168 | salazar | R | 1 | 1857.14 | 0.00 | 1857.14 | 1857.14 | 0.00 | 0.00 |
| M001230 | Member | Ryan Mackenzie | M001230 | mackenzie | R | 1 | 1857.14 | 0.00 | 1857.14 | 1857.14 | 0.00 | 0.00 |
| B001315 | Member | Nikki Budzinski | B001315 | budzinski | D | 1 | 1000.00 | 1000.00 | 0.00 | 1000.00 | 0.00 | 0.00 |
| K000394 | Member | Andy Kim | K000394 | kim | D | 1 | 500.00 | 0.00 | 500.00 | 500.00 | 0.00 | 0.00 |
| G000574 | Member | Ruben Gallego | G000574 | gallego | D | 1 | 320.00 | 320.00 | 0.00 | 320.00 | 0.00 | 0.00 |
| M001196 | Member | Seth Moulton | M001196 | moulton | D | 1 | 316.67 | 316.67 | 0.00 | 316.67 | 0.00 | 0.00 |
| C001110 | Member | J. Luis Correa | C001110 | correa | D | 1 | 250.00 | 250.00 | 0.00 | 250.00 | 0.00 | 0.00 |
| C001130 | Member | Jasmine Crockett | C001130 | crockett | D | 1 | 175.00 | 175.00 | 0.00 | 175.00 | 0.00 | 0.00 |
| H001090 | Member | Josh Harder | H001090 | harder | D | 1 | 100.00 | 100.00 | 0.00 | 100.00 | 0.00 | 0.00 |
| M001241 | Member | Dave Min | M001241 | min | D | 1 | 25.00 | 25.00 | 0.00 | 25.00 | 0.00 | 0.00 |
| S000033 | Member | Bernard Sanders | S000033 | sanders | I | 1 | 10.00 | 10.00 | 0.00 | 10.00 | 0.00 | 0.00 |
| G000599 | Member | Daniel S. Goldman | G000599 | goldman-ny | D | 1 | 5.00 | 5.00 | 0.00 | 5.00 | 0.00 | 0.00 |
