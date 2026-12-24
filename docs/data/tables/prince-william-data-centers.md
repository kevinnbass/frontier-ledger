# Data center projects in Prince William County

Table `prince-william-data-centers` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One data center project in Prince William County, Virginia.

Note: County list read Dec. 23, 2026, changed almost daily. A planned building may never be built. The county calls these campuses. The county’s word planned also covers projects that already hold finished buildings.

- Rows: 82
- CSV: [prince-william-data-centers.csv](prince-william-data-centers.csv)
- Key: `campus_key`
- Shown on the site at: `#/analysis/data-center-tax-breaks`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| campus_key | id | The county’s number for the project. |
| campus | string | Name of the project, as listed. |
| case_name | string | Name of the zoning case, as listed. |
| case_number | id | Number of the zoning case. Several projects can share one. |
| status | string | Finished; planned, the county’s word for projects with approval and room left to build; or approval pending. |
| district | string | Magisterial district of the county. |
| acres | number | Acres, measured on the county’s map. |
| planned_sqft | integer | Planned gross floor area in square feet, built or not. |
| not_yet_built_sqft | integer | Part of it that is still to be built. |
| last_edited | date | Day the county last changed the entry. |

## Rows

All 82 rows.

| campus_key | campus | case_name | case_number | status | district | acres | planned_sqft | not_yet_built_sqft | last_edited |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| pwc-172 | Compass Data Centers | Compass Data Centers | REZ2022-00036 | Approval pending | Gainesville | 884.2 | 11555200 | 11555200 | 2026-12-02 |
| pwc-138 | Digital Gateway North | Digital Gateway North | REZ2022-00032 | Approval pending | Gainesville | 534.1 | 7000000 | 7000000 | 2026-12-02 |
| pwc-41 | Iron Mountain Manassas Point | Manassas Point PRA | REZ2024-00001 | Planned | Gainesville | 39.9 | 5818876 | 1062501 | 2026-12-02 |
| pwc-6 | Hunter Property | Hunter Property | REZ2022-00019 | Approval pending | Brentsville | 196.0 | 4010000 | 4010000 | 2026-12-02 |
| pwc-9 | University Business Park | University Business Park | REZ2023-00019 | Approval pending | Brentsville | 117.2 | 3800000 | 3800000 | 2026-12-02 |
| pwc-156 | Digital Gateway South | Digital Gateway South | REZ2022-00033 | Approval pending | Gainesville | 341.5 | 3700000 | 3700000 | 2026-12-02 |
| pwc-7 | Devlin Technology Park | Devlin Technology Park | REZ2022-00022 | Planned | Brentsville | 184.8 | 3530000 | 3530000 | 2026-10-01 |
| pwc-127 | Astrid | BOCS - ARC | REZ1958-0021 | Planned | Brentsville | 181.3 | 2800000 | 2800000 | 2026-12-02 |
| pwc-30 | CloudHQ Manassas Corporate Center (MCC) | Airport Gateway Commerce Center I | PLN2011-00437 | Planned | Coles | 178.4 | 2326576 | 1518452 | 2026-12-02 |
| pwc-34 | NTT Grove at Gainesville | I-66 & Route 29 Technology Park | REZ2021-00001 | Planned | Gainesville | 90.9 | 2279176 | 2279176 | 2026-12-02 |
| pwc-137 | Merritt I-66 Business Park | LIBBY, LEONA & HOWARD | REZ1981-0015 | Planned | Gainesville | 49.3 | 2144339 | 2144339 | 2026-12-02 |
| pwc-36 | Gardner Property | Gardner Property | REZ2023-00018 | Approval pending | Brentsville | 82.6 | 2017100 | 2017100 | 2026-12-02 |
| pwc-4 | CorScale Gainesville Crossing | Gainesville Crossing | REZ2018-00008 | Planned | Gainesville | 129.8 | 1981643 | 1499420 | 2026-12-02 |
| pwc-15 | Iron Mountain | KH Data Capital Development | REZ2021-00022 | Planned | Brentsville | 145.2 | 1953604 | 342028 | 2026-12-02 |
| pwc-33 | Amazon Parsons Business Park | Parson Business Park | REZ2023-00028 | Planned | Coles | 96.9 | 1876409 | 1096340 | 2026-12-02 |
| pwc-27 | Amazon Tanner Way | Brickyard | REZ2018-00002 | Finished | Coles | 82.6 | 1798534 | 0 | 2026-12-02 |
| pwc-29 | CloudHQ Manassas Data Center (MDC) | Ashwood Addition | REZ2018-00001 | Planned | Coles | 85.4 | 1644498 | 1644498 | 2026-12-02 |
| pwc-28 | Digital Realty | Brickyard | REZ2018-00002 | Planned | Coles | 61.5 | 1602558 | 802135 | 2026-12-02 |
| pwc-47 | Stack Infrastructure NVA02 Manassas | Avanti at Innovation PRA | REZ2019-00028 | Planned | Brentsville | 86.1 | 1559831 | 553730 | 2026-12-02 |
| pwc-23 | QTS Manassas 1 | IBM | REZ1980-0030 | Planned | Brentsville | 109.4 | 1356387 | 515582 | 2026-12-02 |
| pwc-38 | Aligned Manassas | Blackburn Land Bay 5 | REZ2019-00022 | Planned | Gainesville | 28.4 | 1275141 | 432742 | 2026-12-02 |
| pwc-89 | Redstone North | REDSTONE NORTH | REZ2027-00021 | Approval pending | Brentsville | 66.7 | 1257673 | 1257673 | 2026-12-21 |
| pwc-5 | Microsoft Azure Gainesville Tech Park | Gainesville Tech Park | REZ2020-00011 | Planned | Brentsville | 83.1 | 1245499 | 1245499 | 2026-12-02 |
| pwc-59 | Project Gulfstream | Great Oak | REZ1987-0021 | Planned | Coles | 64.9 | 1238020 | 1238020 | 2026-12-02 |
| pwc-10 | Microsoft Azure Balls Ford Road | Westview 66 | REZ2019-00025 | Planned | Gainesville | 40.5 | 1145989 | 1145989 | 2026-12-02 |
| pwc-14 | Amazon Bethlehem Technology Park | Bethlehem Technology Park Rezoning | REZ2016-00024 | Planned | Brentsville | 61.5 | 1095183 | 0 | 2026-12-17 |
| pwc-24 | Amazon Innovation Drive | Eli Lilly at Innovation | PLN2007-00749 | Planned | Brentsville | 78.4 | 1087901 | 201000 | 2026-12-02 |
| pwc-11 | Yondr Bristow | Aura Development | REZ2017-00023 | Planned | Brentsville | 253.6 | 1068986 | 455876 | 2026-10-01 |
| pwc-64 | Gainesville RLC Data Center | ATLANTIC RESEARCH | REZ1958-0021 | Planned | Brentsville | 12.7 | 989867 | 989867 | 2026-12-02 |
| pwc-573 | Freedom I-66 Business Park | WHEELER SMITH WOOD SOLITE | REZ1969-0021 | Planned | Gainesville | 22.5 | 979200 | 979200 | 2026-12-21 |
| pwc-35 | Amazon Village Place Technology Park | Village Place Technology Park | REZ2020-00024 | Planned | Gainesville | 45.2 | 978169 | 978169 | 2026-12-02 |
| pwc-58 | Six Towers Industrial Park | Six Towers Industrial Park | REZ2026-00019 | Approval pending | Coles | 23.6 | 945252 | 945252 | 2026-12-02 |
| pwc-83 | Project Gainesville | BOCS-ARC | REZ1958-0021 | Planned | Brentsville | 58.5 | 943981 | 943981 | 2026-12-02 |
| pwc-132 | Southgate South | Southgate South REZ & PRA | REZ2026-00044 | Approval pending | Potomac | 80.0 | 909000 | 909000 | 2026-12-02 |
| pwc-40 | Patriot Business Center | Wheeler Smith Wood Solite | REZ1969-0021 | Planned | Gainesville | 39.4 | 903523 | 534359 | 2026-12-15 |
| pwc-50 | CloudHQ Manassas Corporate Center (MCC) | Manassas Corporate Center 8 | REZ2026-00032 | Approval pending | Coles | 23.0 | 860788 | 860788 | 2026-12-02 |
| pwc-46 | Stack Infrastructure NVA02 YFT | Youth For Tomorrow | REZ2019-00034 | Planned | Brentsville | 49.8 | 713607 | 713607 | 2026-12-02 |
| pwc-22 | George Mason Research Park | NVA05A & NVA05B Proffer Amendment | REZ2024-00009 | Planned | Brentsville | 46.2 | 711418 | 261558 | 2026-12-02 |
| pwc-16 | Manassas Tech Center | Manassas Tech Center PRA | REZ2026-00022 | Approval pending | Brentsville | 40.4 | 696554 | 696554 | 2026-12-02 |
| pwc-81 | Gainesville West | BOCS-ARC | REZ1958-0021 | Planned | Brentsville | 58.3 | 694020 | 694020 | 2026-12-02 |
| pwc-37 | Amazon Midwood Center | Midwood Center | PLN2008-00354 | Finished | Gainesville | 66.8 | 689469 | 0 | 2026-12-02 |
| pwc-32 | Amazon Colchester Industrial Park | Mid-County Industrial Park | REZ2024-00006 | Planned | Coles | 64.1 | 664715 | 664715 | 2026-12-02 |
| pwc-57 | Project Industry | Project Industry | REZ2025-00003 | Approval pending | Brentsville | 42.2 | 643390 | 643390 | 2026-12-02 |
| pwc-568 | Rose East | WELLINGTON BUSINESS PARK | PLN2004-00071 | Planned | Brentsville | 23.2 | 622186 | 622186 | 2026-12-02 |
| pwc-563 | Century Park | WHEELER SMITH WOOD SOLITE | REZ1969-0021 | Planned | Gainesville | 24.7 | 620000 | 620000 | 2026-12-02 |
| pwc-128 | Atlantic Funding | Atlantic Funding Development PRA | REZ2026-00041 | Approval pending | Potomac | 61.5 | 601882 | 601882 | 2026-12-02 |
| pwc-17 | Ashton Data Center | Ashton Data Center | REZ2022-00031 | Approval pending | Brentsville | 51.8 | 600000 | 600000 | 2026-12-02 |
| pwc-12 | South Point | Wellington South | REZ1989-0069 | Planned | Brentsville | 26.2 | 593375 | 296215 | 2026-12-21 |
| pwc-25 | Innovation on the Parkway | Innovation on the Parkway PRA | REZ2023-00001 | Planned | Brentsville | 17.7 | 576952 | 576952 | 2026-12-02 |
| pwc-13 | South Point Phase II | South Point Phase II | REZ2020-00021 | Planned | Brentsville | 22.2 | 530000 | 399966 | 2026-12-02 |
| pwc-552 | Premier Business Park | WHEELER, SMITH, WOOD, SOLITE | REZ1969-0021 | Planned | Gainesville | 29.7 | 500000 | 500000 | 2026-12-02 |
| pwc-49 | Project Well | WORSHAM | REZ1979-0021 | Planned | Brentsville | 43.9 | 490970 | 490970 | 2026-12-02 |
| pwc-72 | Manassas Data Center | STONECREST | REZ1989-0038 | Planned | Brentsville | 30.5 | 460740 | 460740 | 2026-11-23 |
| pwc-48 | Hornbaker Road | Hornbaker Road | REZ2025-00014 | Planned | Brentsville | 20.8 | 433000 | 433000 | 2026-12-02 |
| pwc-562 | Sudley Manor North | 11951 Sudley Manor Drive | REZ2020-00010 | Planned | Brentsville | 19.3 | 417960 | 417960 | 2026-12-02 |
| pwc-130 | Century Park Phase 2 & 3 | WHEELER SMITH WOOD SOLITE | REZ1969-0021 | Planned | Gainesville | 27.3 | 416000 | 416000 | 2026-12-02 |
| pwc-21 | Amazon Freedom Boulevard | Amazon AWS IAD - Freedom Campus | REZ1989-0022 | Finished | Brentsville | 18.8 | 409252 | 0 | 2026-12-02 |
| pwc-76 | Redstone South | REDSTONE SOUTH | REZ2027-00023 | Approval pending | Brentsville | 47.9 | 404812 | 404812 | 2026-12-22 |
| pwc-54 | Digital Realty | BOCS | REZ1958-0021 | Planned | Brentsville | 31.8 | 382892 | 155427 | 2026-12-02 |
| pwc-19 | TPC Data Centers | 8765 and 8819 Wellington Road PRA | REZ2024-00008 | Finished | Brentsville | 8.1 | 361500 | 0 | 2026-12-02 |
| pwc-20 | Wellington Glen Technology Park | Wellington Glen Technology Park | REZ2024-00018 | Planned | Brentsville | 27.7 | 356232 | 356232 | 2026-12-11 |
| pwc-31 | Amazon Thomasson Barn | Innovation at PW | PLN2007-00535 | Finished | Brentsville | 21.1 | 352530 | 0 | 2026-12-02 |
| pwc-43 | Gainesville Tech Park Piney Branch | Gainesville Tech Park | REZ2020-00011 | Planned | Brentsville | 52.7 | 343402 | 343402 | 2026-12-02 |
| pwc-70 | Manassas Tech Park North | DWOSKIN | REZ1985-0048 | Planned | Brentsville | 21.2 | 340000 | 340000 | 2026-12-02 |
| pwc-18 | Stack Northern Virginia NVA05 | Stoneview | REZ2023-00026 | Planned | Brentsville | 12.4 | 326500 | 326500 | 2026-12-02 |
| pwc-65 | Hansen Farm North | LACY | REZ1958-0034 | Planned | Brentsville | 12.2 | 311000 | 311000 | 2026-12-02 |
| pwc-569 | Rose West | WELLINGTON BUSINESS PARK | PLN2004-00071 | Planned | Brentsville | 11.6 | 299840 | 299840 | 2026-12-02 |
| pwc-570 | Hornbaker Industrial Park | Hornbaker Industrial Park PH3 | PLN2008-00354 | Planned | Brentsville | 20.1 | 299120 | 299120 | 2026-12-02 |
| pwc-112 | Sudley Manor Drive | Sudley Manor Drive Amazon Data Services | REZ2026-00039 | Approval pending | Brentsville | 34.8 | 293236 | 293236 | 2026-12-02 |
| pwc-44 | Equinix Manassas | Battlefield Business Park | REZ1999-0038 | Planned | Gainesville | 9.8 | 284472 | 174672 | 2026-12-02 |
| pwc-39 | Amazon Mason King Court | Wheeler Smith Wood Solite | REZ1969-0021 | Finished | Gainesville | 17.3 | 259543 | 0 | 2026-12-02 |
| pwc-85 | 5451 Wellington Road West | ATLANTIC RESEARCH | REZ1958-0021 | Planned | Brentsville | 18.0 | 255500 | 255500 | 2026-12-02 |
| pwc-553 | DOANE DRIVE - DULLES GLASS | WHEELER SMITH WOOD SOLITE | REZ1969-0021 | Planned | Gainesville | 6.9 | 242530 | 242530 | 2026-12-02 |
| pwc-68 | Hansen Farm South | CANNON | REZ1990-0076 | Planned | Brentsville | 33.4 | 228140 | 228140 | 2026-12-02 |
| pwc-45 | Verizon Manassas 7777 Infantry Ridge | Battlefield Business Park | REZ1988-0030 | Finished | Gainesville | 20.3 | 227465 | 0 | 2026-12-02 |
| pwc-26 | CloudHQ Manassas Hornbaker | Innovation at PW | PLN2007-00535 | Finished | Brentsville | 19.4 | 223127 | 0 | 2026-10-02 |
| pwc-576 | Noventis | Noventis Rezoning | REZ2027-00026 | Approval pending | Coles | 18.8 | 207174 | 207174 | 2026-12-22 |
| pwc-135 | Manassas Tech Park II South | DWOSKIN | REZ1985-0048 | Planned | Brentsville | 30.0 | 198500 | 198500 | 2026-12-02 |
| pwc-122 | Exter Property Group | Linden | REZ1987-0015 | Planned | Gainesville | 13.0 | 155610 | 155610 | 2026-12-02 |
| pwc-561 | 5451 Wellington Road East | ATLANTIC RESEARCH | REZ1958-0021 | Planned | Brentsville | 7.4 | 116550 | 116550 | 2026-12-02 |
| pwc-84 | Redstone Tech Park Central | BROAD RUN INDUSTRIAL PARK | REZ1994-0013 | Planned | Brentsville | 4.7 | 28774 | 28774 | 2026-12-02 |
| pwc-116 | Manassas Tech Center | Manassas Tech Center | REZ2025-00032 | Approval pending | Brentsville | 6.0 | 0 | 0 | 2026-12-02 |
