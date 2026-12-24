# Event payments that name one member

Table `ai-company-event-members` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One member of Congress named as the only honoree of at least one event payment.

Note: The money went to the payee, not to the member. Lines with several honorees are left out, so these rows are not a total for a member.

- Rows: 36
- CSV: [ai-company-event-members.csv](ai-company-event-members.csv)
- Key: `member_id`
- Shown on the site at: `#/analysis/ai-company-event-payments`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| member_id | network-index | id | 36 | 0 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| member_id | id | ID in the site’s member index. |
| member | string | Member named alone as honoree. |
| payments | integer | Number of payment lines. |
| amount_usd | usd | Sum of the lines that name only this member. The money went to the payees. |
| companies | list | Companies that reported them, separated by a semicolon. |
| payees | list | Payees, with spellings joined, separated by a semicolon. |
| payees_as_filed | list | Payee names as the reports print them, separated by a semicolon. |
| first_date | date | Date of the first payment. |
| last_date | date | Date of the last payment. |
| line_keys | list | The lines, by line_key, separated by a semicolon. |

## Rows

All 36 rows.

| member_id | member | payments | amount_usd | companies | payees | payees_as_filed | first_date | last_date | line_keys |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| C001080 | Judy Chu | 4 | 235000.00 | Google; Meta | ACE Foundation; Asian Pacific American Institute for Congressional Studies; National ACE | ACE FOUNDATION; ASIAN PACIFIC AMERICAN INSTITUTE; ASIAN PACIFIC AMERICAN INSTITUTE FOR CONGRESSIONAL STUDIES; NATIONAL ACE | 2022-11-04 | 2024-09-24 | bd9ec6ec-9ddf-4f16-9194-ff3326707e64-148; 7e39679c-3d35-4a91-b3db-4779c580ae15-134; c294f6d3-8566-4d44-8a77-c8edba718184-37; a186e2de-13b9-4a68-aa9c-5b3fb5058823-47 |
| M000355 | Mitch McConnell | 3 | 150000.00 | Meta; Microsoft | American Enterprise Institute; Republican Party of Kentucky Building Fund | AMERICAN ENTERPRISE INSTITUTE; REPUBLICAN PARTY OF KENTUCKY BUILDING FUND | 2023-02-01 | 2025-06-18 | 4419ba3f-37df-4ee0-a2df-103180b7a117-111; 2b9a30d6-b087-4bb6-b45f-4cde199697dd-66; d57e2849-4535-4af7-b8f4-fedfcca976d3-45 |
| C000537 | James E. Clyburn | 11 | 145000.00 | Amazon; Microsoft | James E. Clyburn Scholarship and Research Foundation | CLYBURN FOUNDATION; CLYBURN RESEARCH & SCHOLARSHIP FOUNDATION; JAMES E CLYBURN SCHOLARSHIP & RESEARCH FOUNDATION; JAMES E. CLYBURN SCHOLARSHIP & RESEARCH FOUNDATION; JAMES E. CLYBURN SCHOLARSHIP AND RESEARCH FOUNDATION | 2021-04-12 | 2026-06-11 | 32712a49-8411-4b33-94c4-a7cd4ec3813a-48; 162a89d7-783a-4736-9747-ca8008133bff-159; 1d7b7551-7b12-408e-aed5-fcc77f2aedf7-149; 07cad768-1b72-4b9e-b5bf-7e196e3a3db8-25; f6328f78-bdf3-496b-9299-e74b6a75a3be-163; 2b9a30d6-b087-4bb6-b45f-4cde199697dd-67; 292c4e39-7b4b-417f-9fbf-f942bb8b36ae-98; 0cc2e136-ee74-4198-9c63-a405ae9e482a-180; 7525d5d1-4696-40b8-a46d-71caff7f36ff-137; b0d60f07-36a6-4e84-a833-5985743366a0-170; 1b686c94-d6a9-4126-8e3e-cc92e67764e5-121 |
| K000394 | Andy Kim | 1 | 106500.00 | Meta | Gold House Foundation | GOLD HOUSE FOUNDATION | 2025-08-21 | 2025-08-21 | 2a08fabf-607f-4c21-a4d9-4f945fb27108-81 |
| W000809 | Steve Womack | 1 | 100000.00 | Google | With Honor Action | WITH HONOR ACTION INC. | 2023-12-08 | 2023-12-08 | ea995f73-c848-4867-8cf6-0aef9a8f428a-170 |
| L000570 | Ben Ray Luján | 1 | 60000.00 | Google | UnidosUS | UNIDOSUS | 2023-04-10 | 2023-04-10 | 501f2fa2-5526-4a43-a2ea-2e0dcd4f2b60-130 |
| J000294 | Hakeem S. Jeffries | 2 | 55000.00 | Google; Meta | American Friends of Lubavitch; National Action Network | DCI GROUP AZ LLC (FOR AMERICAN FRIENDS OF LUBAVITCH (CHABAD)); NATIONAL ACTION NETWORK | 2025-04-14 | 2026-01-08 | bd034571-ccfd-4eaf-a175-f5d1a1e37d1e-220; 0d662b5e-1e62-4383-8d04-be5e78261676-55 |
| M001188 | Grace Meng | 1 | 50000.00 | Meta | National ACE | NATIONAL ACE | 2025-08-06 | 2025-08-06 | 2a08fabf-607f-4c21-a4d9-4f945fb27108-82 |
| P000610 | Stacey E. Plaskett | 1 | 50000.00 | Meta | National Action Network | NATIONAL ACTION NETWORK | 2024-09-24 | 2024-09-24 | a186e2de-13b9-4a68-aa9c-5b3fb5058823-48 |
| D000622 | Tammy Duckworth | 2 | 30000.00 | Google; Meta | United Church of Christ media ministry | OFFICE OF COMMUNICATION OF THE UNITED CHURCH OF CHRIST INC.; UCC MEDIA JUSTICE MINISTRY | 2023-10-26 | 2024-03-26 | ea995f73-c848-4867-8cf6-0aef9a8f428a-169; 9f594158-f9cb-4168-98f7-87041f8ff886-11 |
| C001088 | Christopher A. Coons | 1 | 25000.00 | Meta | The Center for U.S. Global Leadership | THE CENTER FOR U.S. GLOBAL LEADERSHIP | 2024-05-02 | 2024-05-02 | 9f594158-f9cb-4168-98f7-87041f8ff886-14 |
| K000401 | Kevin Kiley | 1 | 25000.00 | Meta | Mavericks | MAVERICKS INC. | 2023-12-21 | 2023-12-21 | 3968520f-5fb1-431f-a261-5f54e324e0c7-54 |
| H001042 | Mazie K. Hirono | 1 | 25000.00 | Meta | Asian Americans Advancing Justice | ASIAN AMERICANS ADVANCING JUSTICE | 2022-12-01 | 2022-12-01 | c294f6d3-8566-4d44-8a77-c8edba718184-38 |
| P000197 | Nancy Pelosi | 2 | 25000.00 | Meta | CHIRLA Coalition for Humane Immigrant Rights; Equality California | CHIRLA COALITION FOR HUMANE IMMIGRANT RIGHTS; EQUALITY CALIFORNIA | 2021-01-20 | 2024-12-12 | 316919cc-f7fb-4c4c-835d-e2961a1d8e6a-11; a186e2de-13b9-4a68-aa9c-5b3fb5058823-54 |
| P000145 | Alex Padilla | 1 | 20000.00 | Google | Latino Leadership Alliance | LATINO LEADERSHIP ALLIANCE | 2021-05-28 | 2021-05-28 | 72ff6e2f-1216-4fdf-871d-11dc192dd04b-67 |
| M000133 | Edward J. Markey | 1 | 20000.00 | Meta | San Francisco Consumer Action | SAN FRANCISCO CONSUMER ACTION | 2023-01-24 | 2023-01-24 | da98b4bb-74f3-4a63-a465-fcaafb4cab6f-50 |
| B000944 | Sherrod Brown | 1 | 20000.00 | Meta | San Francisco Consumer Action | SAN FRANCISCO CONSUMER ACTION | 2021-11-11 | 2021-11-11 | a223e9e5-6c2c-4c77-9487-d4ddf080c8b9-38 |
| S000148 | Charles E. Schumer | 1 | 18000.00 | Meta | American Friends of Lubavitch | NJI MEDIA (FOR AMERICAN FRIENDS OF LUBAVITCH) | 2023-12-15 | 2023-12-15 | 3968520f-5fb1-431f-a261-5f54e324e0c7-55 |
| C001101 | Katherine M. Clark | 1 | 15000.00 | Google | National Women’s Law Center | NATIONAL WOMEN'S LAW CENTER | 2024-01-11 | 2024-01-11 | a17e1768-be6f-4c1f-b2ff-bbc82c80dfb2-191 |
| F000473 | Mayra Flores | 1 | 15000.00 | Meta | Mavericks | MAVERICKS INC. | 2022-08-25 | 2022-08-25 | c294f6d3-8566-4d44-8a77-c8edba718184-50 |
| M001111 | Patty Murray | 1 | 15000.00 | Meta | Tabor 100 | TABOR 100 | 2022-12-15 | 2022-12-15 | c294f6d3-8566-4d44-8a77-c8edba718184-43 |
| E000215 | Anna G. Eshoo | 2 | 11000.00 | Google; Meta | Asian Americans for Community Involvement; County of San Mateo | ASIAN AMERICANS FOR COMMUNITY INVOLVEMENT; COUNTY OF SAN MATEO | 2022-12-15 | 2025-01-02 | bd9ec6ec-9ddf-4f16-9194-ff3326707e64-149; d57e2849-4535-4af7-b8f4-fedfcca976d3-46 |
| B001288 | Cory A. Booker | 1 | 10000.00 | Google | March On! | MARCH ON! | 2025-12-26 | 2025-12-26 | 51d47cd4-b8aa-4dec-8888-dbc24f116371-146 |
| J000126 | Eddie Bernice Johnson | 1 | 10000.00 | Microsoft | U.S. Capitol Historical Society | UNITED STATES CAPITOL HISTORICAL SOCIETY | 2022-11-16 | 2022-11-16 | 1d7b7551-7b12-408e-aed5-fcc77f2aedf7-147 |
| P000034 | Frank Pallone, Jr. | 1 | 10000.00 | Google | U.S. Capitol Historical Society | U.S. CAPITOL HISTORICAL SOCIETY | 2026-05-01 | 2026-05-01 | 54604807-5719-4e2f-b41a-b60b60020459-191 |
| M000934 | Jerry Moran | 1 | 10000.00 | Oracle | Greater Wichita Partnership | GREATER WICHITA PARTNERSHIP | 2025-04-17 | 2025-04-17 | b92a2e7b-4169-4b91-8241-a548cb80c59f-1 |
| B001281 | Joyce Beatty | 1 | 10000.00 | Meta | National Action Network | NATIONAL ACTION NETWORK | 2022-09-21 | 2022-09-21 | c294f6d3-8566-4d44-8a77-c8edba718184-36 |
| W000187 | Maxine Waters | 1 | 10000.00 | Google | Los Angeles Business Council | LOS ANGELES BUSINESS COUNCIL | 2024-04-03 | 2024-04-03 | 806f4d81-3a4b-48e3-aac7-f3bf60a09b7d-2 |
| D000618 | Steve Daines | 1 | 10000.00 | Meta | Montana "On the Rise" Economic Summit | MONTANA "ON THE RISE" ECONOMIC SUMMIT | 2022-11-11 | 2022-11-11 | c294f6d3-8566-4d44-8a77-c8edba718184-35 |
| L000397 | Zoe Lofgren | 1 | 10000.00 | Google | U.S. Capitol Historical Society | U.S. CAPITOL HISTORICAL SOCIETY | 2026-05-08 | 2026-05-08 | 54604807-5719-4e2f-b41a-b60b60020459-192 |
| C001125 | Troy A. Carter | 1 | 7962.87 | Amazon | Dragos | DRAGOS | 2023-04-30 | 2023-04-30 | 774c155b-e8b3-475c-8dec-d24b479d8474-127 |
| B000755 | Kevin Brady | 1 | 5000.00 | Microsoft | U.S. Capitol Historical Society | THE UNITED STATES CAPITOL HISTORICAL SOCIETY | 2022-07-01 | 2022-07-01 | 1d7b7551-7b12-408e-aed5-fcc77f2aedf7-148 |
| N000015 | Richard E. Neal | 1 | 5000.00 | Microsoft | U.S. Capitol Historical Society | U.S. CAPITOL HISTORICAL SOCIETY | 2025-03-14 | 2025-03-14 | 2b9a30d6-b087-4bb6-b45f-4cde199697dd-69 |
| S001211 | Greg Stanton | 1 | 2500.00 | Google | National Federation of the Blind | NATIONAL FEDERATION OF THE BLIND | 2025-04-02 | 2025-04-02 | 2a76e622-89dd-42ae-853c-0d31e19c3d40-1 |
| S001175 | Jackie Speier | 2 | 2000.00 | Google; Meta | County of San Mateo; San Mateo County Veteran’s Commission | COUNTY OF SAN MATEO; SAN MATEO COUNTY VETERAN'S COMMISSION | 2022-11-10 | 2023-01-03 | bd9ec6ec-9ddf-4f16-9194-ff3326707e64-152; da98b4bb-74f3-4a63-a465-fcaafb4cab6f-49 |
| F000062 | Dianne Feinstein | 1 | 250.00 | Google | Silicon Valley Leadership Group | SILICON VALLEY LEADERSHIP GROUP | 2022-07-01 | 2022-07-01 | 591b8338-b6b0-4110-9084-b58107264433-1 |
