# Member directory

Table `members` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One sitting member of the 119th Congress on the November 26, 2026 roster, with net amounts by source.

Note: A zero indicates no positive net amount in this series. The employee column is the study’s series plus the eight entries this site added to contributions on Dec. 27, 2026. The three money columns are about Anthropic alone. For people at other companies see employer-gifts-by-member.

- Rows: 533
- CSV: [members.csv](members.csv)
- Key: `bioguide`
- Shown on the site at: `#/members`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| bioguide | id | The member's Bioguide ID, the identifier Congress assigns to each member. |
| member_key | id | The site's short key for the member, used in the address of the member's page (#/member/<key>). |
| member | string | The member's name as the site shows it. |
| state | string | Two-letter postal code of the state the member represents. |
| seat | string | The member's seat on the November 26, 2026 roster: state and district for representatives (AL-04), state and Senate class for senators (CA-S3). |
| chamber | string | The chamber the member sits in: House or Senate. |
| party | string | The member's party letter: D, R or I. |
| employee_net_usd | usd | Net personal gifts to this member’s committees in the study’s Anthropic employee series after refunds and reversals. Zero means no positive net amount. Includes gifts through joint fundraising committees, part of which can go to party groups or others. Also includes the entries this site added on Dec. 27, 2026. anthropic-gifts-by-route tells the two ways apart. |
| pac_net_usd | usd | Net total of AnthroPAC's own disbursements to this member's committees, its void entries subtracted; zero means no positive net amount. Includes one $3,500 payment to a member’s joint fundraising committee, which ai-company-pac-reach counts under joint_usd. |
| lobbyist_net_usd | usd | Net total of personal gifts by lobbyists named for Anthropic in the quarter of the gift, to this member's committees, partial refunds subtracted; each lobbyist's gift is that lobbyist's own. |
| records | integer | Number of rows of the contributions table that belong to this member. |
| roster_date | date | Date of the roster the member directory describes (2026-11-26). |
| fec_candidates | string | The member's FEC candidate ID or IDs as the study lists them. |
| principal_committees | string | FEC ID or IDs of the member's principal campaign committee as the study lists them. |
| member_website | url | Address of the member's official website. |
| portrait_source | url | Address of the file the member's portrait was taken from. |

## Rows

First 20 of 533 rows. The whole table is the CSV.

| bioguide | member_key | member | state | seat | chamber | party | employee_net_usd | pac_net_usd | lobbyist_net_usd | records | roster_date | fec_candidates | principal_committees | member_website | portrait_source |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| A000055 | aderholt | Robert B. Aderholt | AL | AL-04 | House | R | 0.00 | 0.00 | 0.00 | 0 | 2026-11-26 | H6AL04098 | C00313247 | https://aderholt.house.gov | https://raw.githubusercontent.com/unitedstates/images/aec3e4a88af843b282c0576f420b930f6a9a46ad/congress/225x275/A000055.jpg |
| A000148 | auchincloss | Jake Auchincloss | MA | MA-04 | House | D | 46250.00 | 0.00 | 1500.00 | 8 | 2026-11-26 | H0MA04192 | C00721449 | https://auchincloss.house.gov | https://raw.githubusercontent.com/unitedstates/images/aec3e4a88af843b282c0576f420b930f6a9a46ad/congress/225x275/A000148.jpg |
| A000369 | amodei | Mark E. Amodei | NV | NV-02 | House | R | 0.00 | 0.00 | 0.00 | 0 | 2026-11-26 | H2NV02395 | C00496760 | https://amodei.house.gov | https://raw.githubusercontent.com/unitedstates/images/aec3e4a88af843b282c0576f420b930f6a9a46ad/congress/225x275/A000369.jpg |
| A000370 | adams | Alma S. Adams | NC | NC-12 | House | D | 0.00 | 0.00 | 0.00 | 0 | 2026-11-26 | H4NC12100 | C00546358 | https://adams.house.gov | https://raw.githubusercontent.com/unitedstates/images/aec3e4a88af843b282c0576f420b930f6a9a46ad/congress/225x275/A000370.jpg |
| A000371 | aguilar | Pete Aguilar | CA | CA-33 | House | D | 30000.00 | 3500.00 | 7250.00 | 13 | 2026-11-26 | H2CA31125 | C00510461 | https://aguilar.house.gov | https://raw.githubusercontent.com/unitedstates/images/aec3e4a88af843b282c0576f420b930f6a9a46ad/congress/225x275/A000371.jpg |
| A000372 | allen | Rick W. Allen | GA | GA-12 | House | R | 0.00 | 0.00 | 0.00 | 0 | 2026-11-26 | H2GA12121 | C00504019 | https://allen.house.gov | https://raw.githubusercontent.com/unitedstates/images/aec3e4a88af843b282c0576f420b930f6a9a46ad/congress/225x275/A000372.jpg |
| A000375 | arrington | Jodey C. Arrington | TX | TX-19 | House | R | 0.00 | 0.00 | 0.00 | 0 | 2026-11-26 | H6TX19099 | C00588657 | https://arrington.house.gov | https://raw.githubusercontent.com/unitedstates/images/aec3e4a88af843b282c0576f420b930f6a9a46ad/congress/225x275/A000375.jpg |
| A000379 | alford | Mark Alford | MO | MO-04 | House | R | 0.00 | 0.00 | 500.00 | 1 | 2026-11-26 | H2MO04207 | C00792598 | https://alford.house.gov | https://raw.githubusercontent.com/unitedstates/images/aec3e4a88af843b282c0576f420b930f6a9a46ad/congress/225x275/A000379.jpg |
| A000380 | amo | Gabe Amo | RI | RI-01 | House | D | 29500.00 | 3500.00 | 3250.00 | 16 | 2026-11-26 | H4RI01265 | C00838060 | https://amo.house.gov | https://raw.githubusercontent.com/unitedstates/images/aec3e4a88af843b282c0576f420b930f6a9a46ad/congress/225x275/A000380.jpg |
| A000381 | ansari | Yassamin Ansari | AZ | AZ-03 | House | D | 14000.00 | 0.00 | 0.00 | 4 | 2026-11-26 | H4AZ03109 | C00836767 | https://ansari.house.gov | https://raw.githubusercontent.com/unitedstates/images/aec3e4a88af843b282c0576f420b930f6a9a46ad/congress/225x275/A000381.jpg |
| A000382 | alsobrooks | Angela D. Alsobrooks | MD | MD-S1 | Senate | D | 36020.00 | 0.00 | 3500.00 | 5 | 2026-11-26 | S4MD00327 | C00840017 | https://www.alsobrooks.senate.gov | https://raw.githubusercontent.com/unitedstates/images/aec3e4a88af843b282c0576f420b930f6a9a46ad/congress/225x275/A000382.jpg |
| A000383 | armstrong | Alan Armstrong | OK | OK-S2 | Senate | R | 0.00 | 0.00 | 0.00 | 0 | 2026-11-26 |  |  | https://www.armstrong.senate.gov | https://www.help.senate.gov/imo/media/image/Sen_Armstrong_official_photo.jpg |
| B000490 | bishop | Sanford D. Bishop, Jr. | GA | GA-02 | House | D | 0.00 | 0.00 | 0.00 | 0 | 2026-11-26 | H2GA02031 | C00266940 | https://bishop.house.gov | https://raw.githubusercontent.com/unitedstates/images/aec3e4a88af843b282c0576f420b930f6a9a46ad/congress/225x275/B000490.jpg |
| B000668 | bentz | Cliff Bentz | OR | OR-02 | House | R | 0.00 | 0.00 | 0.00 | 0 | 2026-11-26 | H0OR02127 | C00725465 | https://bentz.house.gov | https://raw.githubusercontent.com/unitedstates/images/aec3e4a88af843b282c0576f420b930f6a9a46ad/congress/225x275/B000668.jpg |
| B000740 | bice | Stephanie I. Bice | OK | OK-05 | House | R | 0.00 | 0.00 | 4500.00 | 4 | 2026-11-26 | H0OK05205 | C00703843 | https://bice.house.gov | https://raw.githubusercontent.com/unitedstates/images/aec3e4a88af843b282c0576f420b930f6a9a46ad/congress/225x275/B000740.jpg |
| B000825 | boebert | Lauren Boebert | CO | CO-04 | House | R | 0.00 | 0.00 | 0.00 | 0 | 2026-11-26 | H0CO03165 | C00728238 | https://boebert.house.gov | https://raw.githubusercontent.com/unitedstates/images/aec3e4a88af843b282c0576f420b930f6a9a46ad/congress/225x275/B000825.jpg |
| B001230 | baldwin | Tammy Baldwin | WI | WI-S1 | Senate | D | 7500.00 | 0.00 | 2000.00 | 3 | 2026-11-26 | H8WI00018;S2WI00219 | C00326801 | https://www.baldwin.senate.gov | https://raw.githubusercontent.com/unitedstates/images/aec3e4a88af843b282c0576f420b930f6a9a46ad/congress/225x275/B001230.jpg |
| B001236 | boozman | John Boozman | AR | AR-S3 | Senate | R | 0.00 | 0.00 | 2000.00 | 1 | 2026-11-26 | S0AR00150 | C00476317 | https://www.boozman.senate.gov/ | https://raw.githubusercontent.com/unitedstates/images/aec3e4a88af843b282c0576f420b930f6a9a46ad/congress/225x275/B001236.jpg |
| B001243 | blackburn | Marsha Blackburn | TN | TN-S1 | Senate | R | 0.00 | 0.00 | 0.00 | 0 | 2026-11-26 | H2TN06030;S8TN00337 | C00376939 | https://www.blackburn.senate.gov | https://raw.githubusercontent.com/unitedstates/images/aec3e4a88af843b282c0576f420b930f6a9a46ad/congress/225x275/B001243.jpg |
| B001257 | bilirakis | Gus M. Bilirakis | FL | FL-12 | House | R | 0.00 | 3500.00 | 0.00 | 1 | 2026-11-26 | H6FL09070 | C00408534 | https://bilirakis.house.gov | https://raw.githubusercontent.com/unitedstates/images/aec3e4a88af843b282c0576f420b930f6a9a46ad/congress/225x275/B001257.jpg |
