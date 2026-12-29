# Next chairs of the AI committees

Table `ai-committee-chairs-2027` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One congressional committee listed often in the sample of AI bills and resolutions or writes the spending bills, with its old and its next chair.

Note: Democratic caucus choices include an independent. Chamber action is pending. The gift columns come from the table contributions, source Employees. A person’s gift is that person’s own.

- Rows: 18
- CSV: [ai-committee-chairs-2027.csv](ai-committee-chairs-2027.csv)
- Key: `committee_id`
- Shown on the site at: `#/analysis/who-will-run-the-ai-committees`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| chair_id | members | bioguide | 18 | 0 |
| new_chair_id | members | bioguide | 18 | 0 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| committee_id | id | Chamber and committee. |
| chamber | string | House or Senate. |
| committee | string | Committee, by its present name. |
| ai_bills | integer | AI bills and resolutions in the Dec. 24 sample listed under this committee, including activity other than referrals. |
| chair_id | id | Bioguide identifier of the old chair. |
| chair | string | Chair on the official list read on Dec. 24, 2026. |
| chair_party | string | Party letter of the old chair. |
| chair_next | string | Whether the old chair sits in the next Congress: stays or not in the next Congress. |
| new_chair_id | id | Bioguide identifier of the next chair. |
| new_chair | string | Chair chosen by the Democratic caucus, subject to chamber action. |
| new_party | string | Party letter: D or I. The independent sits with the Democrats. |
| new_state | string | State of the next chair. |
| was_on_committee | string | yes where the next chair already sits on the committee. |
| old_title | string | Title of the next chair on the present list, where it gives one. |
| ai_signed | integer | Sampled AI bills and resolutions listing the incoming chair as sponsor or cosponsor, including earlier versions. |
| ai_sponsored | integer | Of these, measures introduced as sponsor. |
| chair_own_usd | usd | Net gifts from people at Anthropic, by the table contributions, including conduit gifts but excluding joint shares, assigned to the campaign and leadership PAC of the old chair. |
| chair_joint_usd | usd | Net shares of their gifts to joint fundraising committees, by the table contributions, credited to the old chair. |
| chair_all_usd | usd | Both together for the old chair, equal to employee_net_usd in the table members. |
| new_own_usd | usd | Net gifts from people at Anthropic, by the table contributions, including conduit gifts but excluding joint shares, assigned to the campaign and leadership PAC of the next chair. |
| new_joint_usd | usd | Net shares of their gifts to joint fundraising committees, by the table contributions, credited to the next chair. |
| new_all_usd | usd | Both together for the next chair, equal to employee_net_usd in the table members. |
| seats | integer | Seats of voting members of the Nov. 26, 2026 directory, by the official lists read on 2026-12-24. |
| seats_leaving | integer | Of these, seats whose holder does not sit in the next Congress. |
| seats_to_senate | integer | House seats whose holder moves to the Senate. |
| seats_governor | integer | Seats of senators due to leave to become governors. |
| seats_on | date | Day on which the official lists with the old chairs and the seats were read. |
| announced_on | date | Day the party’s list was published. |
| source_url | url | Address of that list. |
| name | string | Chamber and committee in one line. |

## Rows

All 18 rows.

| committee_id | chamber | committee | ai_bills | chair_id | chair | chair_party | chair_next | new_chair_id | new_chair | new_party | new_state | was_on_committee | old_title | ai_signed | ai_sponsored | chair_own_usd | chair_joint_usd | chair_all_usd | new_own_usd | new_joint_usd | new_all_usd | seats | seats_leaving | seats_to_senate | seats_governor | seats_on | announced_on | source_url | name |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| house-energy-and-commerce | House | Energy and Commerce | 106 | G000558 | Brett Guthrie | R | stays | P000034 | Frank Pallone, Jr. | D | NJ | yes |  | 2 | 1 | 56500.00 | 90913.22 | 147413.22 | 68300.00 | 0.00 | 68300.00 | 54 | 12 | 0 | 0 | 2026-12-24 | 2026-12-10 | https://newdemocratcoalition.house.gov/media-center/press-releases/new-dem-chair-elect-budzinski-congratulates-house-democratic-committee-chairs-for-the-120th-congress | House Energy and Commerce |
| senate-commerce-science-and-transportation | Senate | Commerce, Science, and Transportation | 75 | C001098 | Ted Cruz | R | stays | C000127 | Maria Cantwell | D | WA | yes | Ranking | 8 | 1 | 12000.00 | 0.00 | 12000.00 | 0.00 | 0.00 | 0.00 | 28 | 3 | 0 | 2 | 2026-12-24 | 2026-12-16 | https://www.democrats.senate.gov/newsroom/press-releases/leader-schumer-announces-committee-chairmanships-for-the-120th-congress | Senate Commerce, Science, and Transportation |
| house-science-space-and-technology | House | Science, Space, and Technology | 68 | B001291 | Brian Babin | R | stays | L000397 | Zoe Lofgren | D | CA | yes |  | 9 | 3 | 0.00 | 0.00 | 0.00 | 5000.00 | 25500.00 | 30500.00 | 40 | 5 | 0 | 0 | 2026-12-24 | 2026-12-10 | https://newdemocratcoalition.house.gov/media-center/press-releases/new-dem-chair-elect-budzinski-congratulates-house-democratic-committee-chairs-for-the-120th-congress | House Science, Space, and Technology |
| house-judiciary | House | Judiciary | 62 | J000289 | Jim Jordan | R | stays | R000606 | Jamie Raskin | D | MD | yes |  | 3 | 0 | 15500.00 | 0.00 | 15500.00 | 0.00 | 17000.00 | 17000.00 | 44 | 15 | 2 | 0 | 2026-12-24 | 2026-12-10 | https://newdemocratcoalition.house.gov/media-center/press-releases/new-dem-chair-elect-budzinski-congratulates-house-democratic-committee-chairs-for-the-120th-congress | House Judiciary |
| house-oversight-and-government-reform | House | Oversight and Government Reform | 44 | C001108 | James Comer | R | stays | G000598 | Robert Garcia | D | CA | yes |  | 3 | 0 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 46 | 9 | 0 | 0 | 2026-12-24 | 2026-12-10 | https://newdemocratcoalition.house.gov/media-center/press-releases/new-dem-chair-elect-budzinski-congratulates-house-democratic-committee-chairs-for-the-120th-congress | House Oversight and Government Reform |
| house-education-and-workforce | House | Education and Workforce | 39 | W000798 | Tim Walberg | R | stays | H001081 | Jahana Hayes | D | CT | yes |  | 12 | 0 | 0.00 | 0.00 | 0.00 | 3500.00 | 0.00 | 3500.00 | 36 | 7 | 1 | 0 | 2026-12-24 | 2026-12-10 | https://newdemocratcoalition.house.gov/media-center/press-releases/new-dem-chair-elect-budzinski-congratulates-house-democratic-committee-chairs-for-the-120th-congress | House Education and Workforce |
| house-ways-and-means | House | Ways and Means | 34 | S001195 | Jason Smith | R | stays | N000015 | Richard E. Neal | D | MA | yes |  | 0 | 0 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 42 | 13 | 0 | 0 | 2026-12-24 | 2026-12-10 | https://newdemocratcoalition.house.gov/media-center/press-releases/new-dem-chair-elect-budzinski-congratulates-house-democratic-committee-chairs-for-the-120th-congress | House Ways and Means |
| house-armed-services | House | Armed Services | 29 | R000575 | Mike Rogers | R | stays | S000510 | Adam Smith | D | WA | yes |  | 5 | 0 | 45000.00 | 0.00 | 45000.00 | 65000.00 | 0.00 | 65000.00 | 56 | 15 | 0 | 0 | 2026-12-24 | 2026-12-10 | https://newdemocratcoalition.house.gov/media-center/press-releases/new-dem-chair-elect-budzinski-congratulates-house-democratic-committee-chairs-for-the-120th-congress | House Armed Services |
| senate-judiciary | Senate | Judiciary | 27 | G000386 | Chuck Grassley | R | stays | W000802 | Sheldon Whitehouse | D | RI | yes |  | 5 | 0 | 10000.00 | 0.00 | 10000.00 | 0.00 | 0.00 | 0.00 | 22 | 4 | 0 | 2 | 2026-12-24 | 2026-12-16 | https://www.democrats.senate.gov/newsroom/press-releases/leader-schumer-announces-committee-chairmanships-for-the-120th-congress | Senate Judiciary |
| house-foreign-affairs | House | Foreign Affairs | 26 | M001199 | Brian J. Mast | R | stays | M001137 | Gregory W. Meeks | D | NY | yes |  | 3 | 0 | 40000.00 | 17000.00 | 57000.00 | 28000.00 | 25000.00 | 53000.00 | 51 | 13 | 1 | 0 | 2026-12-24 | 2026-12-10 | https://newdemocratcoalition.house.gov/media-center/press-releases/new-dem-chair-elect-budzinski-congratulates-house-democratic-committee-chairs-for-the-120th-congress | House Foreign Affairs |
| house-homeland-security | House | Homeland Security | 22 | G000597 | Andrew R. Garbarino | R | stays | T000193 | Bennie G. Thompson | D | MS | yes |  | 8 | 0 | 17000.00 | 30000.00 | 47000.00 | 0.00 | 0.00 | 0.00 | 31 | 10 | 0 | 0 | 2026-12-24 | 2026-12-10 | https://newdemocratcoalition.house.gov/media-center/press-releases/new-dem-chair-elect-budzinski-congratulates-house-democratic-committee-chairs-for-the-120th-congress | House Homeland Security |
| house-financial-services | House | Financial Services | 21 | H001072 | J. French Hill | R | stays | W000187 | Maxine Waters | D | CA | yes |  | 6 | 1 | 0.00 | 34000.00 | 34000.00 | 0.00 | 0.00 | 0.00 | 54 | 17 | 1 | 0 | 2026-12-24 | 2026-12-10 | https://newdemocratcoalition.house.gov/media-center/press-releases/new-dem-chair-elect-budzinski-congratulates-house-democratic-committee-chairs-for-the-120th-congress | House Financial Services |
| senate-health-education-labor-and-pensions | Senate | Health, Education, Labor, and Pensions | 21 | C001075 | Bill Cassidy | R | not in the next Congress | S000033 | Bernard Sanders | I | VT | yes | Ranking | 9 | 3 | 3500.00 | 0.00 | 3500.00 | 10.00 | 0.00 | 10.00 | 22 | 4 | 0 | 0 | 2026-12-24 | 2026-12-16 | https://www.democrats.senate.gov/newsroom/press-releases/leader-schumer-announces-committee-chairmanships-for-the-120th-congress | Senate Health, Education, Labor, and Pensions |
| senate-armed-services | Senate | Armed Services | 18 | W000437 | Roger F. Wicker | R | stays | R000122 | Jack Reed | D | RI | yes | Ranking | 4 | 1 | 37000.00 | 75000.00 | 112000.00 | 58500.00 | 0.00 | 58500.00 | 27 | 5 | 0 | 0 | 2026-12-24 | 2026-12-16 | https://www.democrats.senate.gov/newsroom/press-releases/leader-schumer-announces-committee-chairmanships-for-the-120th-congress | Senate Armed Services |
| senate-homeland-security-and-governmental-affairs | Senate | Homeland Security and Governmental Affairs | 17 | P000603 | Rand Paul | R | stays | H001076 | Margaret Wood Hassan | D | NH | yes |  | 8 | 2 | 0.00 | 0.00 | 0.00 | 64500.00 | 0.00 | 64500.00 | 15 | 2 | 0 | 0 | 2026-12-24 | 2026-12-16 | https://www.democrats.senate.gov/newsroom/press-releases/leader-schumer-announces-committee-chairmanships-for-the-120th-congress | Senate Homeland Security and Governmental Affairs |
| senate-banking-housing-and-urban-affairs | Senate | Banking, Housing, and Urban Affairs | 14 | S001184 | Tim Scott | R | stays | W000817 | Elizabeth Warren | D | MA | yes | Ranking | 14 | 5 | 0.00 | 75000.00 | 75000.00 | 0.00 | 0.00 | 0.00 | 24 | 3 | 0 | 0 | 2026-12-24 | 2026-12-16 | https://www.democrats.senate.gov/newsroom/press-releases/leader-schumer-announces-committee-chairmanships-for-the-120th-congress | Senate Banking, Housing, and Urban Affairs |
| house-appropriations | House | Appropriations | 8 | C001053 | Tom Cole | R | stays | D000216 | Rosa L. DeLauro | D | CT | yes |  | 2 | 0 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 63 | 10 | 1 | 0 | 2026-12-24 | 2026-12-10 | https://newdemocratcoalition.house.gov/media-center/press-releases/new-dem-chair-elect-budzinski-congratulates-house-democratic-committee-chairs-for-the-120th-congress | House Appropriations |
| senate-appropriations | Senate | Appropriations | 0 | C001035 | Susan M. Collins | R | not in the next Congress | M001111 | Patty Murray | D | WA | yes | Ranking | 1 | 1 | 0.00 | 0.00 | 0.00 | 49500.00 | 0.00 | 49500.00 | 28 | 7 | 0 | 0 | 2026-12-24 | 2026-12-16 | https://www.democrats.senate.gov/newsroom/press-releases/leader-schumer-announces-committee-chairmanships-for-the-120th-congress | Senate Appropriations |
