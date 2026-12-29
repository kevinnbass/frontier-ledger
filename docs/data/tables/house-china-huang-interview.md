# Gifts linked to House China panel members

Table `house-china-huang-interview` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One member on the Dec. 7, 2026 House Select Committee on China roster, also on the Clerk roster saved Dec. 4.

Note: The Nov. 26 date is for the member directory. This table uses the panel roster dated Dec. 7. Amounts come from the Dec. 19, 2026 Frontier Ledger edition, plus one gift of $192.31 to Kathy Castor added on Dec. 27, 2026. Keep the three sources separate. The employee correction covers reports received through Dec. 9. The allocation is the one this site published and can change with later filings. Membership does not establish attendance or a connection to the interview.

- Rows: 24
- CSV: [house-china-huang-interview.csv](house-china-huang-interview.csv)
- Key: `bioguide`
- Shown on the site at: `#/analysis/house-china-huang-interview`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| bioguide | members | bioguide | 24 | 0 |
| panel_code | panels | code | 24 | 0 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| bioguide | id | The member's Bioguide ID, the identifier Congress assigns to each member. |
| member_key | id | The site's short key for the member, used in the address of the member's page (#/member/<key>). |
| member | string | The member's name as the site shows it. |
| seat | string | The member's seat on the November 26, 2026 roster: state and district for representatives (AL-04), state and Senate class for senators (CA-S3). |
| panel_code | id | The House committee identifier on the Clerk’s roster. |
| roster_date | date | Date of the committee roster used to count members. |
| clerk_capture | date | Date of the saved House Clerk page whose member IDs match this roster. |
| ledger_edition | date | Publication date of the Frontier Ledger contribution table used for the amounts and their allocation. |
| correction_date | date | Date the gifts study gives for its employee table correction. |
| employee_reports_through | date | Latest report receipt date covered by the employee correction. This does not date the allocation of joint gifts. |
| employee_net_usd | usd | Gifts from people who listed Anthropic as employer, net of refunds and reversals. Includes joint fundraising amounts linked to the member. |
| pac_net_usd | usd | AnthroPAC disbursements linked to the member after voids. |
| lobbyist_net_usd | usd | Personal gifts by lobbyists named for Anthropic in the quarter of each gift, net of refunds. |
| campaign_net_usd | usd | Part of employee_net_usd given to campaign committees after refunds. |
| leadership_net_usd | usd | Part of employee_net_usd given to leadership PACs after refunds. |
| joint_net_usd | usd | Part of employee_net_usd routed through joint fundraising committees. Such gifts can be split among participants. |
| owned_usd | usd | Part of employee_net_usd the dated ledger, with the gift added on Dec. 27, 2026, traced to the member’s own committees. |
| other_usd | usd | Part of employee_net_usd that edition traced to other participants, such as party committees. |
| untraced_usd | usd | Part of employee_net_usd that edition left untraced. Together with owned_usd and other_usd this accounts for the employee total. |
| records | integer | Number of contribution ledger entries across the three separate sources, including adjustments. |

## Rows

All 24 rows.

| bioguide | member_key | member | seat | panel_code | roster_date | clerk_capture | ledger_edition | correction_date | employee_reports_through | employee_net_usd | pac_net_usd | lobbyist_net_usd | campaign_net_usd | leadership_net_usd | joint_net_usd | owned_usd | other_usd | untraced_usd | records |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| M001224 | moran | Nathaniel Moran | TX-01 | ZS00 | 2026-12-07 | 2026-12-04 | 2026-12-19 | 2026-12-18 | 2026-12-09 | 60500.00 | 2500.00 | 2500.00 | 21000.00 | 10000.00 | 29500.00 | 60500.00 | 0.00 | 0.00 | 18 |
| K000389 | khanna | Ro Khanna | CA-17 | ZS00 | 2026-12-07 | 2026-12-04 | 2026-12-19 | 2026-12-18 | 2026-12-09 | 52300.00 | 0.00 | 0.00 | 52300.00 | 0.00 | 0.00 | 52300.00 | 0.00 | 0.00 | 20 |
| T000487 | tokuda | Jill N. Tokuda | HI-02 | ZS00 | 2026-12-07 | 2026-12-04 | 2026-12-19 | 2026-12-18 | 2026-12-09 | 44500.00 | 0.00 | 0.00 | 24500.00 | 20000.00 | 0.00 | 44500.00 | 0.00 | 0.00 | 11 |
| W000804 | wittman | Robert J. Wittman | VA-01 | ZS00 | 2026-12-07 | 2026-12-04 | 2026-12-19 | 2026-12-18 | 2026-12-09 | 39287.00 | 3500.00 | 8000.00 | 0.00 | 0.00 | 39287.00 | 31000.00 | 1000.00 | 7287.00 | 12 |
| K000391 | krishnamoorthi | Raja Krishnamoorthi | IL-08 | ZS00 | 2026-12-07 | 2026-12-04 | 2026-12-19 | 2026-12-18 | 2026-12-09 | 37035.00 | 0.00 | 500.00 | 21035.00 | 14000.00 | 2000.00 | 37035.00 | 0.00 | 0.00 | 13 |
| M001194 | moolenaar | John R. Moolenaar | MI-02 | ZS00 | 2026-12-07 | 2026-12-04 | 2026-12-19 | 2026-12-18 | 2026-12-09 | 31750.00 | 0.00 | 0.00 | 31750.00 | 0.00 | 0.00 | 31750.00 | 0.00 | 0.00 | 7 |
| L000585 | lahood | Darin LaHood | IL-16 | ZS00 | 2026-12-07 | 2026-12-04 | 2026-12-19 | 2026-12-18 | 2026-12-09 | 30500.00 | 1500.00 | 10500.00 | 0.00 | 0.00 | 30500.00 | 30500.00 | 0.00 | 0.00 | 11 |
| C001066 | castor | Kathy Castor | FL-14 | ZS00 | 2026-12-07 | 2026-12-04 | 2026-12-19 | 2026-12-18 | 2026-12-09 | 16303.42 | 0.00 | 2500.00 | 11303.42 | 5000.00 | 0.00 | 16303.42 | 0.00 | 0.00 | 9 |
| H001091 | hinson | Ashley Hinson | IA-02 | ZS00 | 2026-12-07 | 2026-12-04 | 2026-12-19 | 2026-12-18 | 2026-12-09 | 7000.00 | 0.00 | 16000.00 | 7000.00 | 0.00 | 0.00 | 7000.00 | 0.00 | 0.00 | 10 |
| S001201 | suozzi | Thomas R. Suozzi | NY-03 | ZS00 | 2026-12-07 | 2026-12-04 | 2026-12-19 | 2026-12-18 | 2026-12-09 | 3800.00 | 0.00 | 0.00 | 3800.00 | 0.00 | 0.00 | 3800.00 | 0.00 | 0.00 | 2 |
| S001211 | stanton | Greg Stanton | AZ-04 | ZS00 | 2026-12-07 | 2026-12-04 | 2026-12-19 | 2026-12-18 | 2026-12-09 | 2500.00 | 0.00 | 0.00 | 0.00 | 2500.00 | 0.00 | 2500.00 | 0.00 | 0.00 | 1 |
| K000397 | kim-ca | Young Kim | CA-40 | ZS00 | 2026-12-07 | 2026-12-04 | 2026-12-19 | 2026-12-18 | 2026-12-09 | 1857.15 | 0.00 | 0.00 | 1857.15 | 0.00 | 0.00 | 1857.15 | 0.00 | 0.00 | 1 |
| M001196 | moulton | Seth Moulton | MA-06 | ZS00 | 2026-12-07 | 2026-12-04 | 2026-12-19 | 2026-12-18 | 2026-12-09 | 316.67 | 0.00 | 0.00 | 316.67 | 0.00 | 0.00 | 316.67 | 0.00 | 0.00 | 2 |
| C001072 | carson | André Carson | IN-07 | ZS00 | 2026-12-07 | 2026-12-04 | 2026-12-19 | 2026-12-18 | 2026-12-09 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0 |
| B001282 | barr | Andy Barr | KY-06 | ZS00 | 2026-12-07 | 2026-12-04 | 2026-12-19 | 2026-12-18 | 2026-12-09 | 0.00 | 0.00 | 4500.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 3 |
| G000593 | gimenez | Carlos A. Gimenez | FL-28 | ZS00 | 2026-12-07 | 2026-12-04 | 2026-12-19 | 2026-12-18 | 2026-12-09 | 0.00 | 0.00 | 500.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 3 |
| N000189 | newhouse | Dan Newhouse | WA-04 | ZS00 | 2026-12-07 | 2026-12-04 | 2026-12-19 | 2026-12-18 | 2026-12-09 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0 |
| J000301 | johnson-sd | Dusty Johnson | SD-00 | ZS00 | 2026-12-07 | 2026-12-04 | 2026-12-19 | 2026-12-18 | 2026-12-09 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0 |
| B001257 | bilirakis | Gus M. Bilirakis | FL-12 | ZS00 | 2026-12-07 | 2026-12-04 | 2026-12-19 | 2026-12-18 | 2026-12-09 | 0.00 | 3500.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 1 |
| S001215 | stevens | Haley M. Stevens | MI-11 | ZS00 | 2026-12-07 | 2026-12-04 | 2026-12-19 | 2026-12-18 | 2026-12-09 | 0.00 | 0.00 | 4250.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 4 |
| D000628 | dunn | Neal P. Dunn | FL-02 | ZS00 | 2026-12-07 | 2026-12-04 | 2026-12-19 | 2026-12-18 | 2026-12-09 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0 |
| T000486 | torres-ny | Ritchie Torres | NY-15 | ZS00 | 2026-12-07 | 2026-12-04 | 2026-12-19 | 2026-12-18 | 2026-12-09 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0 |
| B001313 | brown | Shontel M. Brown | OH-11 | ZS00 | 2026-12-07 | 2026-12-04 | 2026-12-19 | 2026-12-18 | 2026-12-09 | 0.00 | 0.00 | 2250.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 4 |
| N000193 | nunn | Zachary Nunn | IA-03 | ZS00 | 2026-12-07 | 2026-12-04 | 2026-12-19 | 2026-12-18 | 2026-12-09 | 0.00 | 2500.00 | 7500.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 10 |
