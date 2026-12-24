# Members paid by company PACs

Table `ai-company-pac-reach` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One company’s own PAC, with the members of Congress whose committees it paid and its other payments.

Note: PACs’ own reports to the Federal Election Commission, Jan. 1, 2025 to Nov. 23, 2026. A PAC’s money comes from employees’ gifts to it, not from the company’s treasury. A member counts if payments to the member’s own campaign committees and leadership PAC, less voids and refunds, are above zero. Joint fundraising committees are in other_payments_usd, so AnthroPAC shows one member fewer than anthropac-by-recipient-type. members_since_april_3 covers payments dated from April 3, 2026, the day AnthroPAC registered. members_since_june_29 covers those from June 29, 2026, the day of its first contribution. Only the 533 members serving on Nov. 26, 2026 count. members_usd plus other_payments_usd minus returned_from_before_2025_usd equals fec_contributions_usd minus fec_refunds_usd. A PAC with no last_day has filed no report. Refunds that only the recipient reported are not subtracted. The page on employee gifts and company PACs counts in another way, and its counts differ by up to two members.

- Rows: 39
- CSV: [ai-company-pac-reach.csv](ai-company-pac-reach.csv)
- Key: `company_key`
- Shown on the site at: `#/analysis/ai-company-pac-reach`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| company_key | id | Short key of the company. |
| company | string | Name of the company. |
| company_kind | string | Kind of company, as this site groups them. |
| pac_id | id | FEC committee ID of the PAC. |
| pac_name | string | Name of the PAC in the FEC’s list. |
| connected_company | string | Company or unit the PAC is connected to. |
| registered | date | Registration date on the FEC’s page for the PAC. |
| last_day | date | Last day covered by a report. Blank if none is filed. |
| members_paid | integer | Members whose own committees have net payments above zero since Jan. 1, 2025. |
| house_members | integer | Those in the House. |
| senate_members | integer | Those in the Senate. |
| democrats | integer | Those who are Democrats. |
| republicans | integer | Those who are Republicans. |
| independents | integer | Those who are independents. |
| members_usd | usd | Net payments to members’ own committees. |
| campaign_members | integer | Members whose campaign committees have net payments above zero. |
| campaign_usd | usd | Net payments to members’ campaign committees. |
| leadership_members | integer | Members whose leadership PACs have net payments above zero. |
| leadership_usd | usd | Net payments to members’ leadership PACs. |
| first_member_payment | date | Date of the first payment to a member’s own committee since Jan. 1, 2025. Blank if none. |
| members_since_april_3 | integer | Members with net payments above zero, counting only payments dated April 3, 2026 or later. |
| members_since_april_3_usd | usd | Net of those payments. |
| members_since_june_1 | integer | Members with net payments above zero, counting only payments dated June 1, 2026 or later, four weeks before AnthroPAC’s first contribution. |
| members_since_june_29 | integer | Members with net payments above zero, counting only payments dated June 29, 2026 or later, the day of AnthroPAC’s first contribution. |
| other_payments_usd | usd | Net payments to all other recipients. |
| joint_usd | usd | Part of other_payments_usd to joint fundraising committees. |
| party_usd | usd | Part to party committees. |
| other_candidates_usd | usd | Part to candidates who were not members on Nov. 26, 2026. |
| other_pacs_usd | usd | Part to other PACs, with leadership PACs not tied to a member. |
| returned_from_before_2025_usd | usd | Voids and refunds of payments made before 2025. Taken off no member. |
| fec_contributions_usd | usd | Contributions to other committees on the PAC’s FEC summary page. |
| fec_refunds_usd | usd | Candidate refunds on that page. |
| fec_page | url | The PAC’s page on the FEC’s site. |

## Rows

All 39 rows.

| company_key | company | company_kind | pac_id | pac_name | connected_company | registered | last_day | members_paid | house_members | senate_members | democrats | republicans | independents | members_usd | campaign_members | campaign_usd | leadership_members | leadership_usd | first_member_payment | members_since_april_3 | members_since_april_3_usd | members_since_june_1 | members_since_june_29 | other_payments_usd | joint_usd | party_usd | other_candidates_usd | other_pacs_usd | returned_from_before_2025_usd | fec_contributions_usd | fec_refunds_usd | fec_page |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| google | Google | AI and cloud | C00428623 | GOOGLE LLC NETPAC | Google LLC, owned by Alphabet | 2006-09-14 | 2026-11-23 | 264 | 211 | 53 | 144 | 118 | 2 | 1553384.32 | 231 | 986384.32 | 89 | 567000.00 | 2025-02-21 | 164 | 581000.00 | 132 | 111 | 233000.00 | 30000.00 | 135000.00 | 30500.00 | 37500.00 | 6000.00 | 1781384.32 | 1000.00 | https://www.fec.gov/data/committee/C00428623/?cycle=2026 |
| amazon | Amazon | AI and cloud | C00360354 | AMAZON.COM SERVICES LLC SEPARATE SEGREGATED FUND (AMAZON PAC) | Amazon.com Services LLC | 2000-07-31 | 2026-11-23 | 261 | 200 | 61 | 122 | 138 | 1 | 1361500.00 | 213 | 879000.00 | 73 | 482500.00 | 2025-01-29 | 164 | 420000.00 | 139 | 49 | 240000.00 | 5000.00 | 140000.00 | 5000.00 | 90000.00 | 7500.00 | 1611500.00 | 17500.00 | https://www.fec.gov/data/committee/C00360354/?cycle=2026 |
| microsoft | Microsoft | AI and cloud | C00227546 | MICROSOFT CORPORATION STAKEHOLDERS VOLUNTARY PAC - MSVPAC | Microsoft Corporation | 1988-05-16 | 2026-11-23 | 190 | 136 | 54 | 99 | 90 | 1 | 969000.00 | 151 | 558000.00 | 64 | 411000.00 | 2025-04-07 | 86 | 274000.00 | 68 | 44 | 386000.00 | 97500.00 | 192000.00 | 12500.00 | 84000.00 | 10500.00 | 1354500.00 | 10000.00 | https://www.fec.gov/data/committee/C00227546/?cycle=2026 |
| spacex | SpaceX | Rockets and AI, owner of xAI since February 2026 | C00411116 | SPACE EXPLORATION TECHNOLOGIES CORP. PAC | Space Exploration Technologies Corp. | 2005-04-28 | 2026-11-23 | 186 | 158 | 28 | 25 | 160 | 1 | 2037500.00 | 172 | 1325500.00 | 122 | 712000.00 | 2025-02-17 | 116 | 936000.00 | 107 | 101 | 1202000.00 | 404500.00 | 210000.00 | 167500.00 | 420000.00 | 15500.00 | 3271500.00 | 47500.00 | https://www.fec.gov/data/committee/C00411116/?cycle=2026 |
| dell | Dell | Servers and networks | C00369751 | DELL TECHNOLOGIES, INC. POLITICAL ACTION COMMITTEE | Dell Technologies, Inc. | 2001-10-17 | 2026-11-23 | 164 | 131 | 33 | 87 | 77 | 0 | 1041300.00 | 148 | 798300.00 | 52 | 243000.00 | 2025-01-13 | 91 | 326500.00 | 74 | 62 | 609500.00 | 96500.00 | 315000.00 | 15500.00 | 182500.00 | 19000.00 | 1660800.00 | 29000.00 | https://www.fec.gov/data/committee/C00369751/?cycle=2026 |
| cisco | Cisco | Servers and networks | C00362707 | CISCO SYSTEMS, INC. FEDERAL PAC | Cisco Systems, Inc. | 2000-10-13 | 2026-11-23 | 98 | 57 | 41 | 37 | 61 | 0 | 371250.00 | 82 | 240750.00 | 25 | 130500.00 | 2025-03-07 | 57 | 126500.00 | 56 | 37 | 221500.00 | 0.00 | 180000.00 | 1500.00 | 40000.00 | 0.00 | 596500.00 | 3750.00 | https://www.fec.gov/data/committee/C00362707/?cycle=2026 |
| meta | Meta | AI and cloud | C00502906 | META PLATFORMS, INC. PAC | Meta Platforms, Inc. | 2011-09-30 | 2026-11-23 | 97 | 62 | 35 | 39 | 57 | 1 | 321000.00 | 93 | 278000.00 | 13 | 43000.00 | 2025-03-26 | 55 | 107500.00 | 55 | 26 | 32500.00 | 0.00 | 30000.00 | 2500.00 | 0.00 | 13000.00 | 348500.00 | 8000.00 | https://www.fec.gov/data/committee/C00502906/?cycle=2026 |
| anduril | Anduril | Other named companies | C00763623 | ANDURIL INDUSTRIES, INC. POLITICAL ACTION COMMITTEE (ANDURIL PAC) | Anduril Industries, Inc. | 2020-11-24 | 2026-11-23 | 90 | 55 | 35 | 40 | 50 | 0 | 195000.00 | 87 | 181000.00 | 7 | 14000.00 | 2025-03-24 | 35 | 39000.00 | 34 | 22 | 9000.00 | 0.00 | 8000.00 | 1000.00 | 0.00 | 2000.00 | 205000.00 | 3000.00 | https://www.fec.gov/data/committee/C00763623/?cycle=2026 |
| anthropic | Anthropic | AI and cloud | C00946111 | ANTHROPIC PBC POLITICAL ACTION COMMITTEE | Anthropic PBC | 2026-04-03 | 2026-11-23 | 87 | 56 | 31 | 38 | 49 | 0 | 216500.00 | 77 | 185000.00 | 11 | 31500.00 | 2026-06-29 | 87 | 216500.00 | 87 | 87 | 98500.00 | 8500.00 | 60000.00 | 0.00 | 30000.00 | 0.00 | 315000.00 | 0.00 | https://www.fec.gov/data/committee/C00946111/?cycle=2026 |
| samsung | Samsung | Chips | C00590315 | SAMSUNG ELECTRONICS AMERICA INC POLITICAL ACTION COMMITTEE | Samsung Electronics America, Inc. | 2015-10-22 | 2026-11-23 | 86 | 52 | 34 | 43 | 42 | 1 | 356000.00 | 80 | 299000.00 | 20 | 57000.00 | 2025-03-21 | 50 | 123500.00 | 48 | 38 | 8000.00 | 3000.00 | 0.00 | 5000.00 | 0.00 | 3500.00 | 367000.00 | 6500.00 | https://www.fec.gov/data/committee/C00590315/?cycle=2026 |
| hpe | HPE | Servers and networks | C00196725 | HEWLETT PACKARD ENTERPRISE COMPANY PAC | Hewlett Packard Enterprise Company | 1985-07-25 | 2026-11-23 | 86 | 54 | 32 | 47 | 39 | 0 | 419000.00 | 66 | 286500.00 | 26 | 132500.00 | 2025-03-05 | 36 | 146000.00 | 31 | 30 | 102500.00 | 0.00 | 85000.00 | 2500.00 | 15000.00 | 5000.00 | 516500.00 | 0.00 | https://www.fec.gov/data/committee/C00196725/?cycle=2026 |
| oracle | Oracle | AI and cloud | C00323048 | ORACLE AMERICA, INC. POLITICAL ACTION COMMITTEE (ORACLE PAC) | Oracle America, Inc. | 1996-09-17 | 2026-11-23 | 85 | 60 | 25 | 44 | 41 | 0 | 211270.00 | 78 | 167770.00 | 11 | 43500.00 | 2025-02-18 | 40 | 65220.00 | 38 | 34 | 152000.00 | 6500.00 | 120000.00 | 3000.00 | 22500.00 | 7500.00 | 363270.00 | 7500.00 | https://www.fec.gov/data/committee/C00323048/?cycle=2026 |
| intel | Intel | Chips | C00125641 | INTEL CORPORATION POLITICAL ACTION COMMITTEE | Intel Corporation | 1980-04-10 | 2026-11-23 | 69 | 60 | 9 | 35 | 34 | 0 | 173500.00 | 63 | 151000.00 | 7 | 22500.00 | 2025-02-14 | 35 | 68500.00 | 26 | 26 | 232000.00 | 1000.00 | 121000.00 | 0.00 | 110000.00 | 16000.00 | 396500.00 | 7000.00 | https://www.fec.gov/data/committee/C00125641/?cycle=2026 |
| sap | SAP | AI and cloud software | C00367375 | SAP AMERICA INC PAC | SAP America, Inc. | 2001-07-02 | 2026-11-23 | 53 | 43 | 10 | 24 | 29 | 0 | 129000.00 | 50 | 117000.00 | 5 | 12000.00 | 2025-04-08 | 40 | 82500.00 | 40 | 36 | 3500.00 | 3500.00 | 0.00 | 0.00 | 0.00 | 1000.00 | 134000.00 | 2500.00 | https://www.fec.gov/data/committee/C00367375/?cycle=2026 |
| micron | Micron | Chips | C00443671 | MICRON TECHNOLOGY, INC. EMPLOYEE PAC | Micron Technology, Inc. | 2008-01-08 | 2026-11-23 | 45 | 33 | 12 | 26 | 19 | 0 | 182200.00 | 44 | 165200.00 | 3 | 17000.00 | 2025-08-11 | 36 | 132500.00 | 35 | 26 | 35000.00 | 10000.00 | 10000.00 | 0.00 | 15000.00 | 5500.00 | 214700.00 | 3000.00 | https://www.fec.gov/data/committee/C00443671/?cycle=2026 |
| applied-intuition | Applied Intuition | AI and cloud software | C00828830 | APPLIED INTUITION, INC. POLITICAL ACTION COMMITTEE (APPLIED PAC) | Applied Intuition, Inc. | 2022-11-18 | 2026-11-23 | 44 | 36 | 8 | 18 | 26 | 0 | 227750.00 | 39 | 189750.00 | 11 | 38000.00 | 2025-01-16 | 17 | 37500.00 | 8 | 7 | 8000.00 | 6000.00 | 0.00 | 0.00 | 2000.00 | 0.00 | 239250.00 | 3500.00 | https://www.fec.gov/data/committee/C00828830/?cycle=2026 |
| broadcom | Broadcom | Chips | C00680504 | BROADCOM INC. POLITICAL ACTION COMMITTEE (BROADCOM PAC) | Broadcom Inc. | 2018-06-07 | 2026-11-23 | 41 | 19 | 22 | 20 | 21 | 0 | 142000.00 | 33 | 112000.00 | 8 | 30000.00 | 2026-05-27 | 41 | 142000.00 | 35 | 33 | 160000.00 | 55000.00 | 105000.00 | 0.00 | 0.00 | 0.00 | 302000.00 | 0.00 | https://www.fec.gov/data/committee/C00680504/?cycle=2026 |
| texas-instruments | Texas Instruments | Chips | C00007070 | TEXAS INSTRUMENTS INCORPORATED POLITICAL ACTION COMMITTEE (TI PAC) | Texas Instruments Incorporated | 1976-01-26 | 2026-11-23 | 32 | 24 | 8 | 14 | 17 | 1 | 58500.00 | 32 | 58500.00 | 0 | 0.00 | 2025-05-09 | 10 | 18000.00 | 8 | 6 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 63500.00 | 5000.00 | https://www.fec.gov/data/committee/C00007070/?cycle=2026 |
| synopsys | Synopsys | Chip equipment and design | C00884767 | SYNOPSYS, INC. POLITICAL ACTION COMMITTEE (SYNOPSYS PAC) | Synopsys, Inc. | 2024-07-29 | 2026-11-23 | 30 | 22 | 8 | 17 | 13 | 0 | 48000.00 | 26 | 38000.00 | 4 | 10000.00 | 2025-11-17 | 19 | 25000.00 | 18 | 8 | 3500.00 | 3500.00 | 0.00 | 0.00 | 0.00 | 0.00 | 51500.00 | 0.00 | https://www.fec.gov/data/committee/C00884767/?cycle=2026 |
| qualcomm | Qualcomm | Chips | C00339085 | QUALCOMM INCORPORATED POLITICAL ACTION COMMITTEE (QPAC) | Qualcomm Incorporated | 1998-07-31 | 2026-11-23 | 26 | 16 | 10 | 15 | 11 | 0 | 104500.00 | 22 | 64500.00 | 6 | 40000.00 | 2025-01-30 | 17 | 43500.00 | 15 | 11 | 193500.00 | 13500.00 | 165000.00 | 0.00 | 15000.00 | 2500.00 | 303000.00 | 7500.00 | https://www.fec.gov/data/committee/C00339085/?cycle=2026 |
| applied-materials | Applied Materials | Chip equipment and design | C00406892 | APPLIED MATERIALS, INC. POLITICAL ACTION COMMITTEE | Applied Materials, Inc. | 2004-10-11 | 2026-11-23 | 25 | 20 | 5 | 8 | 17 | 0 | 66000.00 | 25 | 66000.00 | 0 | 0.00 | 2025-09-08 | 16 | 25500.00 | 15 | 10 | 30000.00 | 5000.00 | 10000.00 | 0.00 | 15000.00 | 800.00 | 98500.00 | 3300.00 | https://www.fec.gov/data/committee/C00406892/?cycle=2026 |
| dropbox | Dropbox | AI and cloud software | C00695304 | DROPBOX INC PAC | Dropbox, Inc. | 2019-01-30 | 2026-11-23 | 23 | 17 | 6 | 10 | 13 | 0 | 46500.00 | 21 | 33300.00 | 5 | 13200.00 | 2025-09-11 | 22 | 40000.00 | 22 | 22 | 30000.00 | 0.00 | 0.00 | 0.00 | 30000.00 | 4900.00 | 77600.00 | 6000.00 | https://www.fec.gov/data/committee/C00695304/?cycle=2026 |
| shield-ai | Shield AI | AI and cloud software | C00782532 | SHIELD AI POLITICAL ACTION COMMITTEE (SAIPAC) | Shield AI | 2021-06-21 | 2026-11-23 | 23 | 17 | 6 | 10 | 13 | 0 | 88250.00 | 19 | 64750.00 | 7 | 23500.00 | 2025-01-07 | 6 | 15500.00 | 5 | 3 | 3300.00 | 3300.00 | 0.00 | 0.00 | 0.00 | 0.00 | 94850.00 | 3300.00 | https://www.fec.gov/data/committee/C00782532/?cycle=2026 |
| infineon | Infineon | Chips | C00391219 | INFINEON TECHNOLOGIES AMERICAS CORP. POLITICAL ACTION COMMITTEE (IFAM PAC) | Infineon Technologies Americas Corp. | 2003-10-14 | 2026-11-23 | 18 | 12 | 6 | 9 | 9 | 0 | 27500.00 | 17 | 26500.00 | 1 | 1000.00 | 2025-06-24 | 8 | 7500.00 | 5 | 5 | 3000.00 | 3000.00 | 0.00 | 0.00 | 0.00 | 0.00 | 30500.00 | 0.00 | https://www.fec.gov/data/committee/C00391219/?cycle=2026 |
| palantir | Palantir | AI and cloud software | C00498691 | EMPLOYEES OF PALANTIR TECHNOLOGIES INC. PAC | Palantir Technologies Inc. | 2011-07-07 | 2026-11-23 | 16 | 9 | 7 | 5 | 11 | 0 | 60000.00 | 12 | 42000.00 | 5 | 18000.00 | 2025-02-27 | 4 | 13500.00 | 4 | 4 | 37500.00 | 0.00 | 15000.00 | 7500.00 | 15000.00 | 0.00 | 105000.00 | 7500.00 | https://www.fec.gov/data/committee/C00498691/?cycle=2026 |
| amd | AMD | Chips | C00404483 | ADVANCED MICRO DEVICES, INC. PAC | Advanced Micro Devices, Inc. | 2004-08-06 | 2026-11-23 | 12 | 7 | 5 | 6 | 6 | 0 | 45500.00 | 10 | 26500.00 | 3 | 19000.00 | 2025-06-02 | 10 | 26500.00 | 9 | 9 | 5000.00 | 5000.00 | 0.00 | 0.00 | 0.00 | 0.00 | 50500.00 | 0.00 | https://www.fec.gov/data/committee/C00404483/?cycle=2026 |
| bigbear-ai | BigBear.ai | AI and cloud software | C00927442 | BIGBEAR.AI LLC POLITICAL ACTION COMMITTEE | BigBear.ai LLC | 2025-11-19 | 2026-11-23 | 3 | 2 | 1 | 0 | 3 | 0 | 3000.00 | 3 | 3000.00 | 0 | 0.00 | 2026-03-13 | 1 | 1000.00 | 1 | 1 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 3000.00 | 0.00 | https://www.fec.gov/data/committee/C00927442/?cycle=2026 |
| cloud-software-group | Cloud Software Group | AI and cloud software | C00931840 | CLOUD SOFTWARE GROUP PAC (CLOUD SOFTWARE GROUP HOLDINGS, INC.) | Cloud Software Group Holdings, Inc. | 2025-12-23 | 2026-11-23 | 2 | 0 | 2 | 0 | 2 | 0 | 9500.00 | 2 | 9500.00 | 0 | 0.00 | 2026-05-21 | 2 | 9500.00 | 1 | 1 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 9500.00 | 0.00 | https://www.fec.gov/data/committee/C00931840/?cycle=2026 |
| c3-ai | C3.ai | AI and cloud software | C00750026 | C3.AI INC. PAC | C3.ai, Inc. | 2020-06-29 | 2026-11-23 | 1 | 1 | 0 | 0 | 1 | 0 | 5000.00 | 1 | 5000.00 | 0 | 0.00 | 2025-10-03 | 0 | 0.00 | 0 | 0 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 5800.00 | 5000.00 | 5800.00 | https://www.fec.gov/data/committee/C00750026/?cycle=2026 |
| coreweave | CoreWeave | AI and cloud | C00919001 | COREWEAVE INC. FEDERAL PAC | CoreWeave, Inc. | 2025-09-08 | 2026-11-23 | 0 | 0 | 0 | 0 | 0 | 0 | 0.00 | 0 | 0.00 | 0 | 0.00 |  | 0 | 0.00 | 0 | 0 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | https://www.fec.gov/data/committee/C00919001/?cycle=2026 |
| crusoe | Crusoe | AI and cloud | C00888107 | EMPLOYEES OF CRUSOE ENERGY SYSTEMS LLC PAC | Crusoe Energy Systems LLC | 2024-09-04 | 2026-11-23 | 0 | 0 | 0 | 0 | 0 | 0 | 0.00 | 0 | 0.00 | 0 | 0.00 |  | 0 | 0.00 | 0 | 0 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | https://www.fec.gov/data/committee/C00888107/?cycle=2026 |
| lam-research | Lam Research | Chip equipment and design | C00833962 | LEADING AMERICAN MICROELECTRONICS PAC (LAM RESEARCH CORPORATION PAC) | Lam Research Corporation | 2023-02-21 | 2026-11-23 | 0 | 0 | 0 | 0 | 0 | 0 | 0.00 | 0 | 0.00 | 0 | 0.00 |  | 0 | 0.00 | 0 | 0 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | https://www.fec.gov/data/committee/C00833962/?cycle=2026 |
| nvidia | Nvidia | Chips | C00960070 | NVIDIA CORPORATION EMPLOYEES FEDERAL POLITICAL ACTION COMMITTEE (NVPAC) | NVIDIA Corporation | 2026-08-27 | 2026-11-23 | 0 | 0 | 0 | 0 | 0 | 0 | 0.00 | 0 | 0.00 | 0 | 0.00 |  | 0 | 0.00 | 0 | 0 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | https://www.fec.gov/data/committee/C00960070/?cycle=2026 |
| nxp | NXP | Chips | C00904771 | NXP USA, INC. POLITICAL ACTION COMMITTEE (NXP PAC) | NXP USA, Inc. | 2025-05-09 | 2026-11-23 | 0 | 0 | 0 | 0 | 0 | 0 | 0.00 | 0 | 0.00 | 0 | 0.00 |  | 0 | 0.00 | 0 | 0 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | https://www.fec.gov/data/committee/C00904771/?cycle=2026 |
| onsemi | onsemi | Chips | C00931816 | SEMICONDUCTOR COMPONENTS INDUSTRIES, LLC (ONSEMI) POLITICAL ACTION COMMITTEE | Semiconductor Components Industries, LLC | 2025-12-23 | 2026-11-23 | 0 | 0 | 0 | 0 | 0 | 0 | 0.00 | 0 | 0.00 | 0 | 0.00 |  | 0 | 0.00 | 0 | 0 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | https://www.fec.gov/data/committee/C00931816/?cycle=2026 |
| overland-ai | Overland AI | AI and cloud software | C00958207 | OVERLAND AI INC. PAC | Overland AI Inc. | 2026-08-07 | 2026-11-23 | 0 | 0 | 0 | 0 | 0 | 0 | 0.00 | 0 | 0.00 | 0 | 0.00 |  | 0 | 0.00 | 0 | 0 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | https://www.fec.gov/data/committee/C00958207/?cycle=2026 |
| salesforce | Salesforce | AI and cloud software | C00511600 | SALESFORCE, INC VOLUNTARY POLITICAL PARTICIPATION NETWORK | Salesforce, Inc. | 2012-02-02 | 2026-11-23 | 0 | 0 | 0 | 0 | 0 | 0 | 0.00 | 0 | 0.00 | 0 | 0.00 |  | 0 | 0.00 | 0 | 0 | 35000.00 | 0.00 | 0.00 | 0.00 | 35000.00 | 0.00 | 35000.00 | 0.00 | https://www.fec.gov/data/committee/C00511600/?cycle=2026 |
| scale-ai | Scale AI | AI and cloud software | C00800186 | SCALE AI, INC. PAC (SCALE PAC) | Scale AI, Inc. | 2026-12-18 |  | 0 | 0 | 0 | 0 | 0 | 0 | 0.00 | 0 | 0.00 | 0 | 0.00 |  | 0 | 0.00 | 0 | 0 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | https://www.fec.gov/data/committee/C00800186/?cycle=2026 |
| wolfspeed | Wolfspeed | Chips | C00499665 | WOLFSPEED, INC PAC (WOLFSPEED PAC) | Wolfspeed, Inc. | 2011-07-27 | 2026-11-23 | 0 | 0 | 0 | 0 | 0 | 0 | 0.00 | 0 | 0.00 | 0 | 0.00 |  | 0 | 0.00 | 0 | 0 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | https://www.fec.gov/data/committee/C00499665/?cycle=2026 |
