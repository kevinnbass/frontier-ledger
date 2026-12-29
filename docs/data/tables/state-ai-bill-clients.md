# Clients on state AI bills

Table `state-ai-bill-clients` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One company or group, with the state AI measures it named.

Note: Compare with california_all_bills: some clients name nearly every bill.

- Rows: 759
- CSV: [state-ai-bill-clients.csv](state-ai-bill-clients.csv)
- Key: `client`
- Shown on the site at: `#/analysis/lobbying-on-state-ai-bills`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| organization_id | organizations | organization_id | 6 | 0 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| client | id | Company or group under one name. Listed from 3 bills on; 2,156 clients are in the full table. |
| kind | string | Kind of organization, for the larger clients. The kinds are this site’s own. |
| organization_id | id | Key of the company on this site. Blank for others. |
| ai_bills | integer | State AI measures named, including resolutions. |
| states | integer | States where it named one. |
| state_list | string | Bills by state. |
| california_ai_bills | integer | AI measures named in California, including resolutions. |
| california_all_bills | integer | All Assembly and Senate bills that its own California reports or its lobbying firms’ reports name since 2019. Old numbers that a report repeats are in this sum. |
| colorado_ai_bills | integer | AI measures named in Colorado. |
| colorado_all_bills | integer | Distinct HB and SB numbers in Colorado since 2021 under the recorded names. Blank where unavailable. |
| california_words | string | The two California numbers in words. |
| colorado_words | string | The two Colorado numbers in words. |

## Rows

All 759 rows.

| client | kind | organization_id | ai_bills | states | state_list | california_ai_bills | california_all_bills | colorado_ai_bills | colorado_all_bills | california_words | colorado_words |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| TechNet | Tech trade group |  | 145 | 9 | California 81, New York 21, Colorado 20, Washington 9, Rhode Island 5, Ohio 3, Iowa 2, Maine 2, Nebraska 2 | 81 | 608 | 20 | 106 | 81 of 608 | 20 of 106 |
| Google | Technology company | google | 133 | 12 | California 44, Colorado 16, New York 15, Kentucky 14, Ohio 13, Iowa 11, Nebraska 6, Hawaii 4, Maine 4, Idaho 2, Montana 2, Washington 2 | 44 | 207 | 16 | 48 | 44 of 207 | 16 of 48 |
| Amazon | Technology company | amazon | 126 | 12 | California 56, New York 14, Kentucky 13, Colorado 11, Ohio 10, Washington 8, Hawaii 6, Nebraska 3, Rhode Island 2, Idaho 1, Iowa 1, Montana 1 | 56 | 253 | 11 | 46 | 56 of 253 | 11 of 46 |
| Meta | Technology company | meta | 108 | 13 | California 47, Rhode Island 11, Hawaii 10, New York 10, Ohio 8, Colorado 5, Montana 4, Nebraska 3, Washington 3, Idaho 2, Iowa 2, Kentucky 2, Maine 1 | 47 | 250 | 5 | 22 | 47 of 250 | 5 of 22 |
| Verizon | Telecom company |  | 103 | 11 | California 49, Colorado 11, Ohio 11, Kentucky 10, Iowa 6, New York 4, Idaho 3, Nebraska 3, Washington 3, Hawaii 2, Maine 1 | 49 | 337 | 11 | 73 | 49 of 337 | 11 of 73 |
| Chamber of Progress | Tech trade group |  | 88 | 5 | California 59, New York 16, Washington 7, Hawaii 5, Colorado 1 | 59 | 191 | 1 | 8 | 59 of 191 | 1 of 8 |
| California Chamber of Commerce | Business chamber |  | 79 | 1 | California 79 | 79 | 1777 | 0 |  | 79 of 1,777 | none |
| California Nurses Association | Union |  | 77 | 2 | California 76, Maine 1 | 76 | 2712 | 0 |  | 76 of 2,712 | none |
| Comcast | Telecom and media company |  | 65 | 8 | California 27, Colorado 14, Ohio 9, Washington 8, Maine 3, Kentucky 2, District of Columbia 1, New York 1 | 27 | 202 | 14 | 157 | 27 of 202 | 14 of 157 |
| Charter Communications | Telecom company |  | 65 | 10 | New York 19, Ohio 11, California 7, Hawaii 7, Kentucky 6, Colorado 4, Maine 4, Montana 4, Nebraska 2, Idaho 1 | 7 | 185 | 4 | 40 | 7 of 185 | 4 of 40 |
| Electronic Frontier Foundation | Civil rights or consumer group |  | 59 | 1 | California 59 | 59 | 438 | 0 |  | 59 of 438 | none |
| Computer & Communications Industry Association | Tech trade group |  | 54 | 8 | California 37, New York 6, Colorado 3, Maine 2, Montana 2, Rhode Island 2, Nebraska 1, Washington 1 | 37 | 97 | 3 | 11 | 37 of 97 | 3 of 11 |
| Motion Picture Association | Trade group |  | 54 | 11 | California 16, New York 8, Iowa 7, Kentucky 7, Maine 5, Colorado 4, Nebraska 2, Ohio 2, Hawaii 1, Idaho 1, Montana 1 | 16 | 96 | 4 | 41 | 16 of 96 | 4 of 41 |
| Microsoft | Technology company | microsoft | 52 | 6 | California 21, New York 14, Colorado 7, Ohio 5, Kentucky 4, Iowa 1 | 21 | 114 | 7 | 14 | 21 of 114 | 7 of 14 |
| RELX (LexisNexis) | Data company |  | 52 | 8 | Rhode Island 14, Colorado 13, California 8, Iowa 5, Kentucky 5, Montana 3, Ohio 3, District of Columbia 1 | 8 | 49 | 13 | 177 | 8 of 49 | 13 of 177 |
| American Property Casualty Insurance Association | Trade group |  | 47 | 10 | California 20, Colorado 10, Idaho 5, Kentucky 3, Rhode Island 3, Nebraska 2, District of Columbia 1, Iowa 1, Maine 1, New York 1 | 20 | 385 | 10 | 192 | 20 of 385 | 10 of 192 |
| UnitedHealth | Health insurer |  | 47 | 5 | California 32, Idaho 8, Colorado 4, Iowa 2, Ohio 1 | 32 | 898 | 4 | 79 | 32 of 898 | 4 of 79 |
| California Common Cause | Civil rights or consumer group |  | 42 | 1 | California 42 | 42 | 258 | 0 |  | 42 of 258 | none |
| CONSUMER REPORTS, INC. |  |  | 42 | 3 | California 32, New York 7, Colorado 3 | 32 | 200 | 3 | 6 | 32 of 200 | 3 of 6 |
| Thomson Reuters | Data company |  | 41 | 1 | California 41 | 41 | 150 | 0 |  | 41 of 150 | none |
| California Association of Realtors | Trade group |  | 40 | 1 | California 40 | 40 | 3177 | 0 |  | 40 of 3,177 | none |
| Workday | Technology company |  | 40 | 3 | California 27, New York 10, Colorado 3 | 27 | 61 | 3 | 3 | 27 of 61 | 3 of 3 |
| CTIA |  |  | 39 | 7 | California 13, Ohio 7, Colorado 6, New York 6, Hawaii 3, Rhode Island 3, Maine 1 | 13 | 186 | 6 | 40 | 13 of 186 | 6 of 40 |
| Adobe | Technology company |  | 38 | 4 | California 29, New York 4, Colorado 3, Washington 2 | 29 | 82 | 3 | 26 | 29 of 82 | 3 of 26 |
| T-Mobile | Telecom company |  | 38 | 8 | Colorado 10, California 8, Kentucky 8, Iowa 5, Maine 3, Hawaii 2, Montana 1, New York 1 | 8 | 124 | 10 | 77 | 8 of 124 | 10 of 77 |
| Privacy Rights Clearinghouse | Civil rights or consumer group |  | 36 | 1 | California 36 | 36 | 237 | 0 |  | 36 of 237 | none |
| Association of California Life & Health Insurance Companies | Trade group |  | 35 | 1 | California 35 | 35 | 642 | 0 |  | 35 of 642 | none |
| AT&T | Telecom company |  | 35 | 7 | California 10, Kentucky 9, Colorado 4, Montana 4, Ohio 4, Hawaii 2, Idaho 2 | 10 | 158 | 4 | 61 | 10 of 158 | 4 of 61 |
| Centene | Health insurer |  | 35 | 3 | California 31, Ohio 3, Washington 1 | 31 | 997 | 0 |  | 31 of 997 | none |
| Civil Justice Association of California | Trade group |  | 35 | 1 | California 35 | 35 | 404 | 0 |  | 35 of 404 | none |
| Apple | Technology company |  | 34 | 10 | California 9, Colorado 6, New York 4, Hawaii 3, Iowa 3, Kentucky 3, Ohio 3, Montana 1, Nebraska 1, Rhode Island 1 | 9 | 117 | 6 | 25 | 9 of 117 | 6 of 25 |
| California Labor Federation | Union |  | 34 | 1 | California 34 | 34 | 974 | 0 |  | 34 of 974 | none |
| California Broadband & Video Association |  |  | 31 | 1 | California 31 | 31 | 425 | 0 |  | 31 of 425 | none |
| Personal Insurance Federation of California |  |  | 30 | 1 | California 30 | 30 | 710 | 0 |  | 30 of 710 | none |
| AMERICAN INNOVATORS NETWORK |  |  | 29 | 3 | California 14, New York 12, Colorado 3 | 14 | 18 | 3 | 3 | 14 of 18 | 3 of 3 |
| Elevance Health |  |  | 29 | 7 | California 9, Colorado 8, Iowa 4, Maine 3, Kentucky 2, New York 2, Washington 1 | 9 | 390 | 8 | 136 | 9 of 390 | 8 of 136 |
| SEIU California | Union |  | 29 | 1 | California 29 | 29 | 1634 | 0 |  | 29 of 1,634 | none |
| California Federation of Teachers |  |  | 28 | 1 | California 28 | 28 | 1390 | 0 |  | 28 of 1,390 | none |
| California Hospital Association | Trade group |  | 28 | 1 | California 28 | 28 | 820 | 0 |  | 28 of 820 | none |
| California Medical Association | Trade group |  | 28 | 1 | California 28 | 28 | 1692 | 0 |  | 28 of 1,692 | none |
| Entertainment Software Association |  |  | 28 | 8 | California 14, Iowa 3, Ohio 3, Colorado 2, Maine 2, New York 2, Nebraska 1, Washington 1 | 14 | 72 | 2 | 14 | 14 of 72 | 2 of 14 |
| MARRIOTT INTERNATIONAL, INC. |  |  | 28 | 2 | California 27, New York 1 | 27 | 433 | 0 |  | 27 of 433 | none |
| CALIFORNIA SCHOOL BOARDS ASSOCIATION |  |  | 27 | 1 | California 27 | 27 | 3014 | 0 |  | 27 of 3,014 | none |
| OpenAI | AI company | openai | 27 | 4 | California 19, Colorado 3, Ohio 3, New York 2 | 19 | 29 | 3 | 3 | 19 of 29 | 3 of 3 |
| TECH:NYC INC. |  |  | 27 | 1 | New York 27 | 0 |  | 0 |  | none | none |
| National Federation of Independent Business |  |  | 26 | 8 | California 8, New York 7, Washington 4, Nebraska 3, Colorado 1, Hawaii 1, Kentucky 1, Rhode Island 1 | 8 | 367 | 1 | 175 | 8 of 367 | 1 of 175 |
| America's Health Insurance Plans (AHIP) |  |  | 25 | 6 | Colorado 8, California 7, Idaho 3, Kentucky 3, Ohio 3, District of Columbia 1 | 7 | 156 | 8 | 75 | 7 of 156 | 8 of 75 |
| Instacart | Technology company |  | 25 | 3 | California 19, Colorado 3, New York 3 | 19 | 98 | 3 | 20 | 19 of 98 | 3 of 20 |
| Intuit | Technology company |  | 25 | 5 | Ohio 12, California 7, Colorado 3, New York 2, Idaho 1 | 7 | 24 | 3 | 9 | 7 of 24 | 3 of 9 |
| JPMorgan Chase | Bank |  | 25 | 8 | New York 6, California 4, Kentucky 4, Washington 4, Nebraska 3, Colorado 2, District of Columbia 1, Ohio 1 | 4 | 59 | 2 | 18 | 4 of 59 | 2 of 18 |
| CALIFORNIA APARTMENT ASSOCIATION |  |  | 24 | 1 | California 24 | 24 | 2288 | 0 |  | 24 of 2,288 | none |
| CALIFORNIA BANKERS ASSOCIATION |  |  | 23 | 1 | California 23 | 23 | 497 | 0 |  | 23 of 497 | none |
| Common Sense Media |  |  | 23 | 3 | California 14, New York 8, Washington 1 | 14 | 104 | 0 |  | 14 of 104 | none |
| LOS ANGELES AREA CHAMBER OF COMMERCE |  |  | 23 | 1 | California 23 | 23 | 382 | 0 |  | 23 of 382 | none |
| Uber | Technology company |  | 23 | 8 | California 10, Kentucky 3, Nebraska 3, Colorado 2, New York 2, District of Columbia 1, Ohio 1, Washington 1 | 10 | 71 | 2 | 21 | 10 of 71 | 2 of 21 |
| Advanced Medical Technology Association (ADVAMED) |  |  | 22 | 6 | California 13, Colorado 3, New York 2, Rhode Island 2, Hawaii 1, Washington 1 | 13 | 108 | 3 | 9 | 13 of 108 | 3 of 9 |
| California Manufacturers and Technology Association |  |  | 22 | 1 | California 22 | 22 | 1390 | 0 |  | 22 of 1,390 | none |
| CALIFORNIA RETAILERS ASSOCIATION |  |  | 22 | 1 | California 22 | 22 | 556 | 0 |  | 22 of 556 | none |
| California School Employees Association |  |  | 22 | 1 | California 22 | 22 | 676 | 0 |  | 22 of 676 | none |
| ACLU California Action |  |  | 21 | 1 | California 21 | 21 | 1224 | 0 |  | 21 of 1,224 | none |
| INTERNET WORKS |  |  | 21 | 3 | California 15, New York 4, Colorado 2 | 15 | 59 | 2 | 6 | 15 of 59 | 2 of 6 |
| LEAGUE OF CALIFORNIA CITIES |  |  | 21 | 1 | California 21 | 21 | 2392 | 0 |  | 21 of 2,392 | none |
| SAG-AFTRA |  |  | 21 | 2 | California 14, New York 7 | 14 | 63 | 0 |  | 14 of 63 | none |
| SNAP INC. |  |  | 21 | 2 | California 19, New York 2 | 19 | 86 | 0 |  | 19 of 86 | none |
| Anthropic | AI company | anthropic | 20 | 4 | California 9, New York 6, Nebraska 4, Colorado 1 | 9 | 12 | 1 | 1 | 9 of 12 | 1 of 1 |
| Association of National Advertisers |  |  | 20 | 1 | California 20 | 20 | 106 | 0 |  | 20 of 106 | none |
| DoorDash | Technology company |  | 20 | 6 | California 9, New York 5, Colorado 3, District of Columbia 1, Maine 1, Washington 1 | 9 | 79 | 3 | 30 | 9 of 79 | 3 of 30 |
| IBM | Technology company |  | 20 | 3 | California 13, New York 4, Colorado 3 | 13 | 34 | 3 | 7 | 13 of 34 | 3 of 7 |
| NETFLIX |  |  | 20 | 2 | California 13, New York 7 | 13 | 68 | 0 |  | 13 of 68 | none |
| STATE FARM MUTUAL AUTOMOBILE INSURANCE COMPANY |  |  | 20 | 1 | California 20 | 20 | 352 | 0 |  | 20 of 352 | none |
| APARTMENT ASSOCIATION OF ORANGE COUNTY |  |  | 19 | 1 | California 19 | 19 | 1222 | 0 |  | 19 of 1,222 | none |
| AUTOMOBILE CLUB OF SOUTHERN CALIFORNIA/INTERINSURANCE EXCHANGE OF THE AUTOMOBILE CLUB/ACSC MANAGEMENT SERVICES INC. |  |  | 19 | 1 | California 19 | 19 | 426 | 0 |  | 19 of 426 | none |
| BSA, the software industry group | Tech trade group |  | 19 | 4 | California 12, Colorado 4, New York 2, Washington 1 | 12 | 30 | 4 | 4 | 12 of 30 | 4 of 4 |
| EAST BAY RENTAL HOUSING ASSOCIATION |  |  | 19 | 1 | California 19 | 19 | 1214 | 0 |  | 19 of 1,214 | none |
| TechEquity Action |  |  | 19 | 2 | California 18, Colorado 1 | 18 | 45 | 1 | 1 | 18 of 45 | 1 of 1 |
| Teladoc Health |  |  | 19 | 4 | California 14, Colorado 2, Ohio 2, Washington 1 | 14 | 53 | 2 | 4 | 14 of 53 | 2 of 4 |
| Cigna Corporate Services, LLC |  |  | 19 | 5 | Iowa 8, Colorado 7, California 2, Hawaii 1, New York 1 | 2 | 17 | 7 | 86 | 2 of 17 | 7 of 86 |
| American Express Company |  |  | 18 | 4 | California 12, Nebraska 3, Colorado 2, Kentucky 1 | 12 | 33 | 2 | 18 | 12 of 33 | 2 of 18 |
| Andreessen Horowitz | Investment firm |  | 18 | 3 | California 11, New York 5, Colorado 2 | 11 | 26 | 2 | 2 | 11 of 26 | 2 of 2 |
| CALIFORNIA ASSOCIATION OF LICENSED INVESTIGATORS |  |  | 18 | 1 | California 18 | 18 | 13183 | 0 |  | 18 of 13,183 | none |
| California Primary Care Association and Affiliated Entity California Primary Care Association Advocates |  |  | 18 | 1 | California 18 | 18 | 720 | 0 |  | 18 of 720 | none |
| Colorado Technology Association |  |  | 18 | 1 | Colorado 18 | 0 |  | 18 | 100 | none | 18 of 100 |
| Hippocratic AI, Inc. |  |  | 18 | 2 | California 10, New York 8 | 10 | 13 | 0 |  | 10 of 13 | none |
| OMIDYAR NETWORK |  |  | 18 | 1 | California 18 | 18 | 39 | 0 |  | 18 of 39 | none |
| NEW YORK STATE AFL-CIO |  |  | 18 | 1 | New York 18 | 0 |  | 0 |  | none | none |
| Technology Association of Iowa |  |  | 18 | 1 | Iowa 18 | 0 |  | 0 |  | none | none |
| BOEING COMPANY, THE |  |  | 17 | 1 | California 17 | 17 | 76 | 0 |  | 17 of 76 | none |
| COMMUNICATIONS WORKERS OF AMERICA, DISTRICT 9 |  |  | 17 | 1 | California 17 | 17 | 416 | 0 |  | 17 of 416 | none |
| Consumer Data Industry Association |  |  | 17 | 6 | California 7, Colorado 6, Hawaii 1, Iowa 1, Maine 1, New York 1 | 7 | 53 | 6 | 30 | 7 of 53 | 6 of 30 |
| INFORMATION TECHNOLOGY INDUSTRY COUNCIL |  |  | 17 | 3 | New York 8, California 7, Colorado 2 | 7 | 22 | 2 | 3 | 7 of 22 | 2 of 3 |
| Salesforce | Technology company |  | 17 | 3 | California 11, Colorado 5, New York 1 | 11 | 74 | 5 | 10 | 11 of 74 | 5 of 10 |
| TECHEQUITY COLLABORATIVE |  |  | 17 | 1 | California 17 | 17 | 107 | 0 |  | 17 of 107 | none |
| American Federation of State, County and Municipal Employees, AFL-CIO |  |  | 16 | 1 | California 16 | 16 | 930 | 0 |  | 16 of 930 | none |
| Association of California School Administrators |  |  | 16 | 1 | California 16 | 16 | 917 | 0 |  | 16 of 917 | none |
| California Business Properties Association and its Affiliated Entities |  |  | 16 | 1 | California 16 | 16 | 2635 | 0 |  | 16 of 2,635 | none |
| CALIFORNIA STATE ASSOCIATION OF COUNTIES |  |  | 16 | 1 | California 16 | 16 | 1596 | 0 |  | 16 of 1,596 | none |
| Colorado Department of Law |  |  | 16 | 1 | Colorado 16 | 0 |  | 16 |  | none | 16 |
| ESCROW INSTITUTE OF CALIFORNIA |  |  | 16 | 1 | California 16 | 16 | 899 | 0 |  | 16 of 899 | none |
| RECORDING INDUSTRY ASSOCIATION OF AMERICA |  |  | 16 | 2 | California 15, New York 1 | 15 | 41 | 0 |  | 15 of 41 | none |
| AARP |  |  | 15 | 4 | Colorado 10, California 2, Maine 2, New York 1 | 2 | 372 | 10 | 447 | 2 of 372 | 10 of 447 |
| CALIFORNIA RADIOLOGICAL SOCIETY |  |  | 15 | 1 | California 15 | 15 | 113 | 0 |  | 15 of 113 | none |
| Colorado AFL-CIO |  |  | 15 | 1 | Colorado 15 | 0 |  | 15 | 223 | none | 15 of 223 |
| OHIO CHAMBER OF COMMERCE |  |  | 15 | 1 | Ohio 15 | 0 |  | 0 |  | none | none |
| RealPage | Technology company |  | 15 | 6 | California 4, Hawaii 4, New York 3, Colorado 2, Ohio 1, Rhode Island 1 | 4 | 4 | 2 | 2 | 4 of 4 | 2 of 2 |
| TEAMSTERS CALIFORNIA |  |  | 15 | 1 | California 15 | 15 | 494 | 0 |  | 15 of 494 | none |
| CALIFORNIA RESTAURANT ASSOCIATION |  |  | 14 | 1 | California 14 | 14 | 1388 | 0 |  | 14 of 1,388 | none |
| CALIFORNIA TEACHERS ASSOCIATION |  |  | 14 | 1 | California 14 | 14 | 1074 | 0 |  | 14 of 1,074 | none |
| Colorado Chamber of Commerce |  |  | 14 | 1 | Colorado 14 | 0 |  | 14 | 367 | none | 14 of 367 |
| DIRECTV, LLC |  |  | 14 | 4 | California 8, Nebraska 4, Iowa 1, Maine 1 | 8 | 33 | 0 |  | 8 of 33 | none |
| ENGINEERS AND SCIENTISTS OF CALIFORNIA, LOCAL 20, IFPTE, AFL-CIO & CLC |  |  | 14 | 1 | California 14 | 14 | 189 | 0 |  | 14 of 189 | none |
| Genentech, Inc., a Member of the Roche Group |  |  | 14 | 2 | California 13, Washington 1 | 13 | 254 | 0 |  | 13 of 254 | none |
| Orange County Employees Association |  |  | 14 | 1 | California 14 | 14 | 140 | 0 |  | 14 of 140 | none |
| PACIFIC GAS AND ELECTRIC COMPANY |  |  | 14 | 1 | California 14 | 14 | 1142 | 0 |  | 14 of 1,142 | none |
| Roblox |  |  | 14 | 4 | Kentucky 5, Washington 4, New York 3, California 2 | 2 | 4 | 0 |  | 2 of 4 | none |
| SILICON VALLEY LEADERSHIP GROUP |  |  | 14 | 1 | California 14 | 14 | 331 | 0 |  | 14 of 331 | none |
| Tech Oversight Project dba Tech Oversight California |  |  | 14 | 1 | California 14 | 14 | 32 | 0 |  | 14 of 32 | none |
| Travelers Companies Inc. (The) & Subsidiaries |  |  | 14 | 3 | California 11, Colorado 2, Kentucky 1 | 11 | 132 | 2 | 6 | 11 of 132 | 2 of 6 |
| Iowa Board of Regents |  |  | 14 | 1 | Iowa 14 | 0 |  | 0 |  | none | none |
| Iowa Catholic Conference |  |  | 14 | 1 | Iowa 14 | 0 |  | 0 |  | none | none |
| BANK OF AMERICA CORPORATION |  |  | 13 | 4 | Kentucky 5, Ohio 5, California 2, District of Columbia 1 | 2 | 66 | 0 |  | 2 of 66 | none |
| Boulder Chamber |  |  | 13 | 1 | Colorado 13 | 0 |  | 13 | 783 | none | 13 of 783 |
| CALIFORNIA BUILDING INDUSTRY ASSOCIATION |  |  | 13 | 1 | California 13 | 13 | 2722 | 0 |  | 13 of 2,722 | none |
| CALIFORNIA CONFERENCE OF MACHINISTS |  |  | 13 | 1 | California 13 | 13 | 162 | 0 |  | 13 of 162 | none |
| CALIFORNIA CREDIT UNION LEAGUE |  |  | 13 | 1 | California 13 | 13 | 165 | 0 |  | 13 of 165 | none |
| CALIFORNIA SPECIAL DISTRICTS ASSOCIATION |  |  | 13 | 1 | California 13 | 13 | 810 | 0 |  | 13 of 810 | none |
| COLORADO BANKERS ASSOCIATION |  |  | 13 | 1 | Colorado 13 | 0 |  | 13 | 386 | none | 13 of 386 |
| Colorado Hospital Association |  |  | 13 | 1 | Colorado 13 | 0 |  | 13 | 551 | none | 13 of 551 |
| Disability Rights California |  |  | 13 | 1 | California 13 | 13 | 1829 | 0 |  | 13 of 1,829 | none |
| Expedia Group |  |  | 13 | 4 | Kentucky 6, California 3, Colorado 3, New York 1 | 3 | 27 | 3 | 19 | 3 of 27 | 3 of 19 |
| PEARSON EDUCATION, INC. AND NCS PEARSON, INC. AND THEIR AFFILIATES |  |  | 13 | 1 | California 13 | 13 | 142 | 0 |  | 13 of 142 | none |
| Unite Here International Union |  |  | 13 | 1 | California 13 | 13 | 192 | 0 |  | 13 of 192 | none |
| UTILITY WORKERS UNION OF AMERICA, LOCAL 132 |  |  | 13 | 1 | California 13 | 13 | 173 | 0 |  | 13 of 173 | none |
| UTILITY WORKERS UNION OF AMERICA, LOCAL 483 |  |  | 13 | 1 | California 13 | 13 | 148 | 0 |  | 13 of 148 | none |
| UTILITY WORKERS UNION OF AMERICA, LOCAL 522 |  |  | 13 | 1 | California 13 | 13 | 148 | 0 |  | 13 of 148 | none |
| WALMART INC. |  |  | 13 | 3 | California 10, New York 2, Ohio 1 | 10 | 144 | 0 |  | 10 of 144 | none |
| Iowa Broadcasters Association |  |  | 13 | 1 | Iowa 13 | 0 |  | 0 |  | none | none |
| BIOCOM CALIFORNIA |  |  | 12 | 1 | California 12 | 12 | 188 | 0 |  | 12 of 188 | none |
| California Conference Board of the Amalgamated Transit Union |  |  | 12 | 1 | California 12 | 12 | 169 | 0 |  | 12 of 169 | none |
| California Professional Firefighters |  |  | 12 | 1 | California 12 | 12 | 1137 | 0 |  | 12 of 1,137 | none |
| Consumer Technology Association |  |  | 12 | 2 | California 10, Colorado 2 | 10 | 78 | 2 | 5 | 10 of 78 | 2 of 5 |
| COREBRIDGE FINANCIAL |  |  | 12 | 4 | California 5, Colorado 4, Iowa 2, Maine 1 | 5 | 15 | 4 | 7 | 5 of 15 | 4 of 7 |
| DocuSign, Inc. |  |  | 12 | 1 | California 12 | 12 | 25 | 0 |  | 12 of 25 | none |
| Kaiser Foundation Health Plan |  |  | 12 | 2 | California 9, Colorado 3 | 9 | 186 | 3 | 240 | 9 of 186 | 3 of 240 |
| Liberty Mutual | Property and casualty insurer |  | 12 | 2 | California 10, Colorado 2 | 10 | 250 | 2 | 22 | 10 of 250 | 2 of 22 |
| National Association of Mutual Insurance Companies (NAMIC) |  |  | 12 | 5 | California 6, Colorado 2, Hawaii 2, Montana 1, Washington 1 | 6 | 96 | 2 | 87 | 6 of 96 | 2 of 87 |
| Ohio Cable Telecommunications Association |  |  | 12 | 1 | Ohio 12 | 0 |  | 0 |  | none | none |
| RURAL COUNTY REPRESENTATIVES OF CALIFORNIA AND AFFILIATED ENTITIES GOLDEN STATE FINANCE AUTHORITY, RURAL COUNTIES' ENVIRONMENTAL SERVICES JOINT POWERS AUTHORITY AND GOLDEN STATE CONNECT AUTHORITY |  |  | 12 | 1 | California 12 | 12 | 1491 | 0 |  | 12 of 1,491 | none |
| TikTok, Inc. |  |  | 12 | 4 | California 5, New York 4, Ohio 2, Iowa 1 | 5 | 22 | 0 |  | 5 of 22 | none |
| WELLS FARGO AND COMPANY |  |  | 12 | 3 | California 8, New York 3, Washington 1 | 8 | 137 | 0 |  | 8 of 137 | none |
| Zillow Group, Inc |  |  | 12 | 4 | California 8, Washington 2, Colorado 1, New York 1 | 8 | 56 | 1 | 3 | 8 of 56 | 1 of 3 |
| ECHOSTAR CORPORATION AND ITS AFFILIATES |  |  | 12 | 3 | California 6, Nebraska 4, Iowa 2 | 6 | 6 | 0 |  | 6 of 6 | none |
| Wellmark, Inc. |  |  | 12 | 1 | Iowa 12 | 0 |  | 0 |  | none | none |
| Iowa Newspaper Association |  |  | 12 | 1 | Iowa 12 | 0 |  | 0 |  | none | none |
| ACLU of Colorado |  |  | 11 | 1 | Colorado 11 | 0 |  | 11 | 316 | none | 11 of 316 |
| AIRBNB, INC. |  |  | 11 | 3 | California 6, Colorado 4, New York 1 | 6 | 58 | 4 | 18 | 6 of 58 | 4 of 18 |
| CALIFORNIA FUELS & CONVENIENCE ALLIANCE |  |  | 11 | 1 | California 11 | 11 | 213 | 0 |  | 11 of 213 | none |
| EDISON INTERNATIONAL AND AFFILIATES, INCLUDING SOUTHERN CALIFORNIA EDISON |  |  | 11 | 1 | California 11 | 11 | 1417 | 0 |  | 11 of 1,417 | none |
| ELECTRONIC TRANSACTIONS ASSOCIATION |  |  | 11 | 3 | California 9, Colorado 1, New York 1 | 9 | 94 | 1 | 3 | 9 of 94 | 1 of 3 |
| EXPERIAN |  |  | 11 | 1 | California 11 | 11 | 85 | 0 |  | 11 of 85 | none |
| FEDEX CORPORATION |  |  | 11 | 1 | California 11 | 11 | 182 | 0 |  | 11 of 182 | none |
| Grubhub Holdings Inc. |  |  | 11 | 3 | California 7, New York 3, Colorado 1 | 7 | 47 | 1 | 11 | 7 of 47 | 1 of 11 |
| Ibotta Inc. (Political Advocacy Inc). |  |  | 11 | 3 | California 4, Colorado 4, New York 3 | 4 | 5 | 4 | 6 | 4 of 5 | 4 of 6 |
| Idaho Conservation League |  |  | 11 | 1 | Idaho 11 | 0 |  | 0 |  | none | none |
| Idaho Freedom Foundation |  |  | 11 | 1 | Idaho 11 | 0 |  | 0 |  | none | none |
| Idaho Hay and Forage Association |  |  | 11 | 1 | Idaho 11 | 0 |  | 0 |  | none | none |
| INTUITIVE SURGICAL INC. |  |  | 11 | 1 | California 11 | 11 | 20 | 0 |  | 11 of 20 | none |
| Motorola Solutions |  |  | 11 | 5 | California 3, Colorado 3, Kentucky 2, New York 2, Ohio 1 | 3 | 18 | 3 | 9 | 3 of 18 | 3 of 9 |
| NORTHROP GRUMMAN SYSTEMS CORPORATION |  |  | 11 | 1 | California 11 | 11 | 214 | 0 |  | 11 of 214 | none |
| Public Employees Federation |  |  | 11 | 1 | New York 11 | 0 |  | 0 |  | none | none |
| QUALCOMM, INCORPORATED |  |  | 11 | 1 | California 11 | 11 | 31 | 0 |  | 11 of 31 | none |
| SECURITIES INDUSTRY AND FINANCIAL MARKETS ASSOCIATION, INC. |  |  | 11 | 2 | California 6, New York 5 | 6 | 74 | 0 |  | 6 of 74 | none |
| Security Industry Association (SIA) |  |  | 11 | 2 | California 9, Colorado 2 | 9 | 30 | 2 | 6 | 9 of 30 | 2 of 6 |
| State Freedom Caucus Network |  |  | 11 | 1 | Idaho 11 | 0 |  | 0 |  | none | none |
| U.S. Chamber of Commerce |  |  | 11 | 1 | Colorado 11 | 0 |  | 11 | 16 | none | 11 of 16 |
| URBAN COUNTIES OF CALIFORNIA |  |  | 11 | 1 | California 11 | 11 | 532 | 0 |  | 11 of 532 | none |
| AMERICA'S PHYSICIAN GROUPS |  |  | 10 | 1 | California 10 | 10 | 129 | 0 |  | 10 of 129 | none |
| AMERICAN CIVIL LIBERTIES UNION OF NORTHERN CALIFORNIA |  |  | 10 | 1 | California 10 | 10 | 268 | 0 |  | 10 of 268 | none |
| CALIFORNIA ASSOCIATION OF HEALTH PLANS |  |  | 10 | 1 | California 10 | 10 | 459 | 0 |  | 10 of 459 | none |
| CALIFORNIA ATTORNEYS FOR CRIMINAL JUSTICE (CACJ) |  |  | 10 | 1 | California 10 | 10 | 1082 | 0 |  | 10 of 1,082 | none |
| CALIFORNIA DISTRICT ATTORNEY'S ASSOCIATION |  |  | 10 | 1 | California 10 | 10 | 833 | 0 |  | 10 of 833 | none |
| California Faculty Association |  |  | 10 | 1 | California 10 | 10 | 637 | 0 |  | 10 of 637 | none |
| CALIFORNIA HOTEL & LODGING ASSOCIATION |  |  | 10 | 1 | California 10 | 10 | 215 | 0 |  | 10 of 215 | none |
| California Police Chiefs Association |  |  | 10 | 1 | California 10 | 10 | 703 | 0 |  | 10 of 703 | none |
| CALIFORNIA POULTRY FEDERATION |  |  | 10 | 1 | California 10 | 10 | 403 | 0 |  | 10 of 403 | none |
| CALIFORNIA STATE ASSOCIATION OF PSYCHIATRISTS |  |  | 10 | 1 | California 10 | 10 | 390 | 0 |  | 10 of 390 | none |
| Colorado Association of Realtors |  |  | 10 | 1 | Colorado 10 | 0 |  | 10 | 430 | none | 10 of 430 |
| Colorado Center on Law and Policy |  |  | 10 | 1 | Colorado 10 | 0 |  | 10 | 370 | none | 10 of 370 |
| COMMUNITY COLLEGE LEAGUE OF CALIFORNIA |  |  | 10 | 1 | California 10 | 10 | 1265 | 0 |  | 10 of 1,265 | none |
| CONSUMER FEDERATION OF CALIFORNIA |  |  | 10 | 1 | California 10 | 10 | 713 | 0 |  | 10 of 713 | none |
| COURAGE CALIFORNIA |  |  | 10 | 1 | California 10 | 10 | 728 | 0 |  | 10 of 728 | none |
| Denver Metro Chamber of Commerce |  |  | 10 | 1 | Colorado 10 | 0 |  | 10 | 447 | none | 10 of 447 |
| Encode AI Corporation |  |  | 10 | 4 | California 6, New York 2, Colorado 1, Nebraska 1 | 6 | 12 | 1 | 1 | 6 of 12 | 1 of 1 |
| KeyBank National Association |  |  | 10 | 1 | New York 10 | 0 |  | 0 |  | none | none |
| LOS ANGELES COUNTY BUSINESS FEDERATION (BIZFED) |  |  | 10 | 1 | California 10 | 10 | 70 | 0 |  | 10 of 70 | none |
| NetChoice |  |  | 10 | 2 | California 8, Nebraska 2 | 8 | 37 | 0 |  | 8 of 37 | none |
| Ohio Bankers League |  |  | 10 | 1 | Ohio 10 | 0 |  | 0 |  | none | none |
| PUBLIC RISK INNOVATION, SOLUTIONS, AND MANAGEMENT (PRISM) |  |  | 10 | 1 | California 10 | 10 | 382 | 0 |  | 10 of 382 | none |
| REST TECH ACTION |  |  | 10 | 1 | California 10 | 10 | 17 | 0 |  | 10 of 17 | none |
| SOCIETY FOR HUMAN RESOURCE MANAGEMENT |  |  | 10 | 2 | California 7, New York 3 | 7 | 95 | 0 |  | 7 of 95 | none |
| Tesla |  |  | 10 | 4 | California 4, Colorado 4, New York 1, Rhode Island 1 | 4 | 222 | 4 | 54 | 4 of 222 | 4 of 54 |
| The Business Council of New York State, Inc. |  |  | 10 | 1 | New York 10 | 0 |  | 0 |  | none | none |
| TRANSPARENCY COALITION ACTION FUND |  |  | 10 | 1 | California 10 | 10 | 11 | 0 |  | 10 of 11 | none |
| UNITED AIRLINES |  |  | 10 | 3 | Colorado 8, California 1, New York 1 | 1 | 43 | 8 | 62 | 1 of 43 | 8 of 62 |
| UNITED SERVICES AUTOMOBILE ASSOCIATION |  |  | 10 | 3 | California 6, Colorado 2, Kentucky 2 | 6 | 162 | 2 | 29 | 6 of 162 | 2 of 29 |
| WA TECHNOLOGY INDUSTRY ASSN |  |  | 10 | 1 | Washington 10 | 0 |  | 0 |  | none | none |
| ZOOM, INC |  |  | 10 | 1 | California 10 | 10 | 23 | 0 |  | 10 of 23 | none |
| Alliance for Automotive Innovation |  |  | 10 | 3 | Iowa 5, California 3, Colorado 2 | 3 | 197 | 2 | 24 | 3 of 197 | 2 of 24 |
| Cedar Rapids Metro Economic Alliance |  |  | 10 | 1 | Iowa 10 | 0 |  | 0 |  | none | none |
| AMERICAN STAFFING ASSOCIATION |  |  | 9 | 1 | California 9 | 9 | 109 | 0 |  | 9 of 109 | none |
| Associated General Contractors of California |  |  | 9 | 1 | California 9 | 9 | 462 | 0 |  | 9 of 462 | none |
| BD |  |  | 9 | 1 | California 9 | 9 | 78 | 0 |  | 9 of 78 | none |
| CALIFORNIA DENTAL ASSOCIATION AND ITS WHOLLY OWNED SUBSIDIARIES |  |  | 9 | 1 | California 9 | 9 | 267 | 0 |  | 9 of 267 | none |
| CALIFORNIA EMPLOYMENT LAWYERS ASSOCIATION (CELA) |  |  | 9 | 1 | California 9 | 9 | 214 | 0 |  | 9 of 214 | none |
| CALIFORNIA LIFE SCIENCES |  |  | 9 | 1 | California 9 | 9 | 342 | 0 |  | 9 of 342 | none |
| California Staffing Professionals |  |  | 9 | 1 | California 9 | 9 | 114 | 0 |  | 9 of 114 | none |
| CALIFORNIA STATE SHERIFFS' ASSOCIATION |  |  | 9 | 1 | California 9 | 9 | 688 | 0 |  | 9 of 688 | none |
| CENTERS FOR PUBLIC INTEREST LAW/CONSUMER PROTECTION POLICY CENTER/CHILDREN'S ADVOCACY |  |  | 9 | 1 | California 9 | 9 | 173 | 0 |  | 9 of 173 | none |
| Cigna Group |  |  | 9 | 2 | Maine 6, Colorado 3 | 0 |  | 3 | 21 | none | 3 of 21 |
| Colorado Education Association |  |  | 9 | 1 | Colorado 9 | 0 |  | 9 | 590 | none | 9 of 590 |
| CVS HEALTH |  |  | 9 | 4 | Colorado 4, California 3, New York 1, Rhode Island 1 | 3 | 150 | 4 | 70 | 3 of 150 | 4 of 70 |
| EBAY |  |  | 9 | 3 | Colorado 4, Kentucky 4, California 1 | 1 | 42 | 4 | 10 | 1 of 42 | 4 of 10 |
| ECONOMIC SECURITY PROJECT ACTION |  |  | 9 | 1 | California 9 | 9 | 76 | 0 |  | 9 of 76 | none |
| Indeed |  |  | 9 | 2 | California 6, New York 3 | 6 | 11 | 0 |  | 6 of 11 | none |
| OCHIN, Inc. |  |  | 9 | 1 | California 9 | 9 | 59 | 0 |  | 9 of 59 | none |
| THE GREENLINING INSTITUTE |  |  | 9 | 1 | California 9 | 9 | 83 | 0 |  | 9 of 83 | none |
| Iowa Medical Society |  |  | 9 | 1 | Iowa 9 | 0 |  | 0 |  | none | none |
| ASSOCIATED GENERAL CONTRACTORS-SAN DIEGO CHAPTER |  |  | 8 | 1 | California 8 | 8 | 421 | 0 |  | 8 of 421 | none |
| Boehringer Ingelheim |  |  | 8 | 3 | California 4, Ohio 3, Colorado 1 | 4 | 92 | 1 | 41 | 4 of 92 | 1 of 41 |
| California Grocers Association |  |  | 8 | 1 | California 8 | 8 | 248 | 0 |  | 8 of 248 | none |
| CALIFORNIA MUNICIPAL UTILITIES ASSOCIATION |  |  | 8 | 1 | California 8 | 8 | 855 | 0 |  | 8 of 855 | none |
| CAPITAL REGION CHAMBER OF COMMERCE, INC. |  |  | 8 | 1 | New York 8 | 0 |  | 0 |  | none | none |
| Cincinnati Bell, Inc. (d/b/a altafiber) |  |  | 8 | 2 | Kentucky 4, Ohio 4 | 0 |  | 0 |  | none | none |
| CITIGROUP WASHINGTON, INC. |  |  | 8 | 2 | Kentucky 5, California 3 | 3 | 75 | 0 |  | 3 of 75 | none |
| Colorado Association of Chiefs of Police |  |  | 8 | 1 | Colorado 8 | 0 |  | 8 | 306 | none | 8 of 306 |
| Colorado Competitive Council |  |  | 8 | 1 | Colorado 8 | 0 |  | 8 | 364 | none | 8 of 364 |
| Colorado Mortgage Lenders Association |  |  | 8 | 1 | Colorado 8 | 0 |  | 8 | 143 | none | 8 of 143 |
| CONSUMER ATTORNEYS OF CALIFORNIA |  |  | 8 | 1 | California 8 | 8 | 499 | 0 |  | 8 of 499 | none |
| Dexcom, Inc. |  |  | 8 | 3 | New York 4, California 2, Colorado 2 | 2 | 7 | 2 | 3 | 2 of 7 | 2 of 3 |
| EPIC |  |  | 8 | 2 | California 4, Colorado 4 | 4 | 4 | 4 | 4 | 4 of 4 | 4 of 4 |
| Intermountain Gas Co. |  |  | 8 | 1 | Idaho 8 | 0 |  | 0 |  | none | none |
| Mastercard |  |  | 8 | 3 | California 4, Colorado 3, Ohio 1 | 4 | 36 | 3 | 4 | 4 of 36 | 3 of 4 |
| MEDTRONIC INC. |  |  | 8 | 1 | California 8 | 8 | 80 | 0 |  | 8 of 80 | none |
| PayPal |  |  | 8 | 3 | Colorado 3, New York 3, California 2 | 2 | 38 | 3 | 3 | 2 of 38 | 3 of 3 |
| Pfizer Inc. |  |  | 8 | 2 | California 7, Ohio 1 | 7 | 230 | 0 |  | 7 of 230 | none |
| Quest Diagnostics |  |  | 8 | 3 | California 4, Washington 3, Colorado 1 | 4 | 99 | 1 | 35 | 4 of 99 | 1 of 35 |
| Reyes Holdings L.L.C. |  |  | 8 | 1 | California 8 | 8 | 417 | 0 |  | 8 of 417 | none |
| Secure AI Project |  |  | 8 | 4 | California 3, New York 3, Colorado 1, Nebraska 1 | 3 | 7 | 1 | 1 | 3 of 7 | 1 of 1 |
| Self Storage Association (SSA) |  |  | 8 | 4 | California 5, Colorado 1, Hawaii 1, Maine 1 | 5 | 42 | 1 | 2 | 5 of 42 | 1 of 2 |
| SONY INTERACTIVE ENTERTAINMENT |  |  | 8 | 1 | California 8 | 8 | 13 | 0 |  | 8 of 13 | none |
| State Building & Construction Trades Council of California |  |  | 8 | 1 | California 8 | 8 | 1341 | 0 |  | 8 of 1,341 | none |
| TECHNOLOGY INDUSTRY ASSOCIATION OF CALIFORNIA (TECHCA) |  |  | 8 | 1 | California 8 | 8 | 39 | 0 |  | 8 of 39 | none |
| Towards Justice |  |  | 8 | 1 | Colorado 8 | 0 |  | 8 | 79 | none | 8 of 79 |
| UPTE-CWA |  |  | 8 | 1 | California 8 | 8 | 13 | 0 |  | 8 of 13 | none |
| WESTERN CENTER ON LAW & POVERTY, INC. |  |  | 8 | 1 | California 8 | 8 | 1147 | 0 |  | 8 of 1,147 | none |
| League of Women Voters of Iowa |  |  | 8 | 1 | Iowa 8 | 0 |  | 0 |  | none | none |
| AdventHealth | Hospital group |  | 7 | 1 | Colorado 7 | 0 |  | 7 | 107 | none | 7 of 107 |
| American International Group (AIG) |  |  | 7 | 4 | California 3, Colorado 2, Kentucky 1, Maine 1 | 3 | 28 | 2 | 12 | 3 of 28 | 2 of 12 |
| ASSOCIATION OF CALIFORNIA HEALTHCARE DISTRICTS; THE |  |  | 7 | 1 | California 7 | 7 | 250 | 0 |  | 7 of 250 | none |
| Attorney General's Office |  |  | 7 | 1 | Ohio 7 | 0 |  | 0 |  | none | none |
| ATTORNEY GENERAL, OFFICE OF |  |  | 7 | 1 | Washington 7 | 0 |  | 0 |  | none | none |
| AUTODESK, INC. |  |  | 7 | 1 | California 7 | 7 | 19 | 0 |  | 7 of 19 | none |
| CALIFORNIA ASSOCIATION FOR HEALTH SERVICES AT HOME |  |  | 7 | 1 | California 7 | 7 | 177 | 0 |  | 7 of 177 | none |
| CALIFORNIA ASSOCIATION OF RECREATION AND PARK DISTRICTS |  |  | 7 | 1 | California 7 | 7 | 158 | 0 |  | 7 of 158 | none |
| CALIFORNIA LAND TITLE ASSOCIATION |  |  | 7 | 1 | California 7 | 7 | 144 | 0 |  | 7 of 144 | none |
| California Low-Income Consumer Coalition |  |  | 7 | 1 | California 7 | 7 | 418 | 0 |  | 7 of 418 | none |
| California News Publishers Association |  |  | 7 | 1 | California 7 | 7 | 524 | 0 |  | 7 of 524 | none |
| Colorado Independent AI Coalition |  |  | 7 | 1 | Colorado 7 | 0 |  | 7 | 12 | none | 7 of 12 |
| Colorado Springs Chamber of Commerce and EDC |  |  | 7 | 1 | Colorado 7 | 0 |  | 7 | 458 | none | 7 of 458 |
| Dell Technologies |  |  | 7 | 3 | California 5, Colorado 1, Kentucky 1 | 5 | 12 | 1 | 1 | 5 of 12 | 1 of 1 |
| Dropbox, Inc. |  |  | 7 | 1 | California 7 | 7 | 32 | 0 |  | 7 of 32 | none |
| EPIC SYSTEMS CORPORATION |  |  | 7 | 1 | New York 7 | 0 |  | 0 |  | none | none |
| HCA - Hospital Corporation of America |  |  | 7 | 3 | California 5, Colorado 1, Kentucky 1 | 5 | 52 | 1 | 242 | 5 of 52 | 1 of 242 |
| HEALTHCARE ASSOCIATION OF NEW YORK STATE, INC. |  |  | 7 | 1 | New York 7 | 0 |  | 0 |  | none | none |
| KY Bankers Association |  |  | 7 | 1 | Kentucky 7 | 0 |  | 0 |  | none | none |
| MUSIC ARTISTS COALITION |  |  | 7 | 1 | California 7 | 7 | 18 | 0 |  | 7 of 18 | none |
| New Era Colorado |  |  | 7 | 1 | Colorado 7 | 0 |  | 7 | 174 | none | 7 of 174 |
| Ohio Association for Justice |  |  | 7 | 1 | Ohio 7 | 0 |  | 0 |  | none | none |
| ORANGE COUNTY BUSINESS COUNCIL |  |  | 7 | 1 | California 7 | 7 | 219 | 0 |  | 7 of 219 | none |
| RIVERSIDE SHERIFFS' ASSOCIATION |  |  | 7 | 1 | California 7 | 7 | 901 | 0 |  | 7 of 901 | none |
| Smart Justice California, a project of Tides Advocacy |  |  | 7 | 1 | California 7 | 7 | 435 | 0 |  | 7 of 435 | none |
| SOCURE INC. |  |  | 7 | 1 | California 7 | 7 | 13 | 0 |  | 7 of 13 | none |
| State Farm Insurance Companies |  |  | 7 | 2 | Colorado 4, Hawaii 3 | 0 |  | 4 | 66 | none | 4 of 66 |
| THE PARTNERSHIP FOR NEW YORK CITY, INC. |  |  | 7 | 1 | New York 7 | 0 |  | 0 |  | none | none |
| TikTok U.S. Data Security Joint Venture |  |  | 7 | 2 | Colorado 5, New York 2 | 0 |  | 5 | 17 | none | 5 of 17 |
| UNITED STATES TELECOM ASSOCIATION dba USTELECOM - THE BROADBAND ASSOCIATION |  |  | 7 | 1 | California 7 | 7 | 83 | 0 |  | 7 of 83 | none |
| UNIVERSAL MUSIC GROUP |  |  | 7 | 1 | California 7 | 7 | 18 | 0 |  | 7 of 18 | none |
| X CORP. |  |  | 7 | 2 | California 6, Kentucky 1 | 6 | 32 | 0 |  | 6 of 32 | none |
| ZENITH INSURANCE COMPANY |  |  | 7 | 1 | California 7 | 7 | 101 | 0 |  | 7 of 101 | none |
| Iowa Ethics and Campaign Disclosure Board |  |  | 7 | 1 | Iowa 7 | 0 |  | 0 |  | none | none |
| NEWS PUBLISHERS ASSOCIATION (NY) |  |  | 7 | 1 | New York 7 | 0 |  | 0 |  | none | none |
| ALLSTATE INSURANCE |  |  | 6 | 3 | California 3, Colorado 2, Ohio 1 | 3 | 160 | 2 | 68 | 3 of 160 | 2 of 68 |
| AMERICAN AIRLINES, INC. |  |  | 6 | 1 | California 6 | 6 | 65 | 0 |  | 6 of 65 | none |
| American Council of Life Insurers |  |  | 6 | 2 | California 3, Colorado 3 | 3 | 50 | 3 | 16 | 3 of 50 | 3 of 16 |
| ATA ACTION, CORP. |  |  | 6 | 1 | California 6 | 6 | 14 | 0 |  | 6 of 14 | none |
| Axon Enterprise, Inc. |  |  | 6 | 2 | California 4, Colorado 2 | 4 | 22 | 2 | 5 | 4 of 22 | 2 of 5 |
| BANNER HEALTH |  |  | 6 | 1 | Colorado 6 | 0 |  | 6 | 37 | none | 6 of 37 |
| BLOCK, INC. |  |  | 6 | 2 | California 5, New York 1 | 5 | 62 | 0 |  | 5 of 62 | none |
| Buckeye State Sheriff's Association |  |  | 6 | 1 | Ohio 6 | 0 |  | 0 |  | none | none |
| CALIFORNIA ACADEMY OF CHILD AND ADOLESCENT PSYCHIATRY |  |  | 6 | 1 | California 6 | 6 | 339 | 0 |  | 6 of 339 | none |
| CALIFORNIA ASSOCIATION OF SCHOOL BUSINESS OFFICIALS |  |  | 6 | 1 | California 6 | 6 | 329 | 0 |  | 6 of 329 | none |
| CALIFORNIA CHILDREN'S HOSPITAL ASSOCIATION |  |  | 6 | 1 | California 6 | 6 | 179 | 0 |  | 6 of 179 | none |
| CALIFORNIA COALITION OF TRAVEL ORGANIZATIONS |  |  | 6 | 1 | California 6 | 6 | 5403 | 0 |  | 6 of 5,403 | none |
| CALIFORNIA LEAGUE OF FOOD PRODUCERS |  |  | 6 | 1 | California 6 | 6 | 223 | 0 |  | 6 of 223 | none |
| CALIFORNIA MORTGAGE BANKERS ASSOCIATION |  |  | 6 | 1 | California 6 | 6 | 166 | 0 |  | 6 of 166 | none |
| CALIFORNIA NARCOTIC OFFICERS' ASSOCIATION |  |  | 6 | 1 | California 6 | 6 | 548 | 0 |  | 6 of 548 | none |
| CALIFORNIA PUBLIC DEFENDERS ASSOCIATION |  |  | 6 | 1 | California 6 | 6 | 1248 | 0 |  | 6 of 1,248 | none |
| CALIFORNIA RESERVE PEACE OFFICERS ASSOCIATION |  |  | 6 | 1 | California 6 | 6 | 540 | 0 |  | 6 of 540 | none |
| CHICK-FIL-A |  |  | 6 | 1 | California 6 | 6 | 34 | 0 |  | 6 of 34 | none |
| Children's Hospital Colorado (CHCO) |  |  | 6 | 1 | Colorado 6 | 0 |  | 6 | 333 | none | 6 of 333 |
| COLLEGE BOARD |  |  | 6 | 3 | Ohio 3, California 2, Washington 1 | 2 | 33 | 0 |  | 2 of 33 | none |
| Colorado Behavioral Healthcare Council |  |  | 6 | 1 | Colorado 6 | 0 |  | 6 | 250 | none | 6 of 250 |
| Colorado Civil Justice League |  |  | 6 | 1 | Colorado 6 | 0 |  | 6 | 116 | none | 6 of 116 |
| Colorado Concern |  |  | 6 | 1 | Colorado 6 | 0 |  | 6 | 132 | none | 6 of 132 |
| Colorado District Attorneys' Council |  |  | 6 | 1 | Colorado 6 | 0 |  | 6 | 330 | none | 6 of 330 |
| Colorado Medical Society |  |  | 6 | 1 | Colorado 6 | 0 |  | 6 | 213 | none | 6 of 213 |
| Colorado Retail Council |  |  | 6 | 1 | Colorado 6 | 0 |  | 6 | 148 | none | 6 of 148 |
| Colorado Women's Chamber of Commerce |  |  | 6 | 1 | Colorado 6 | 0 |  | 6 | 117 | none | 6 of 117 |
| CONSUMER WATCHDOG |  |  | 6 | 1 | California 6 | 6 | 261 | 0 |  | 6 of 261 | none |
| DELOITTE LLP |  |  | 6 | 1 | California 6 | 6 | 45 | 0 |  | 6 of 45 | none |
| Denver Health |  |  | 6 | 1 | Colorado 6 | 0 |  | 6 | 395 | none | 6 of 395 |
| DISH NETWORK CORPORATION |  |  | 6 | 5 | California 2, Hawaii 1, Iowa 1, Kentucky 1, Maine 1 | 2 | 121 | 0 |  | 2 of 121 | none |
| ERNST & YOUNG LLP |  |  | 6 | 1 | California 6 | 6 | 48 | 0 |  | 6 of 48 | none |
| FAMILY BUSINESS ASSOCIATION OF CALIFORNIA |  |  | 6 | 1 | California 6 | 6 | 245 | 0 |  | 6 of 245 | none |
| Fiserv, Inc. |  |  | 6 | 3 | Nebraska 4, California 1, Washington 1 | 1 | 13 | 0 |  | 1 of 13 | none |
| FRESNO, COUNTY OF |  |  | 6 | 1 | California 6 | 6 | 214 | 0 |  | 6 of 214 | none |
| GLAXOSMITHKLINE LLC |  |  | 6 | 2 | New York 4, Rhode Island 2 | 0 |  | 0 |  | none | none |
| GOWEST CREDIT UNION ASSOCIATION |  |  | 6 | 2 | Colorado 4, Washington 2 | 0 |  | 4 | 16 | none | 4 of 16 |
| HILTON WORLDWIDE |  |  | 6 | 1 | California 6 | 6 | 74 | 0 |  | 6 of 74 | none |
| Hims, Inc. |  |  | 6 | 3 | Colorado 4, California 1, Washington 1 | 1 | 17 | 4 | 8 | 1 of 17 | 4 of 8 |
| Idaho Retailers Association |  |  | 6 | 1 | Idaho 6 | 0 |  | 0 |  | none | none |
| Iowa Association of Community College Trustees |  |  | 6 | 1 | Iowa 6 | 0 |  | 0 |  | none | none |
| Iowa Mental Health Counselors Association |  |  | 6 | 1 | Iowa 6 | 0 |  | 0 |  | none | none |
| Iowa Psychiatric Physicians Society |  |  | 6 | 1 | Iowa 6 | 0 |  | 0 |  | none | none |
| KPMG LLP |  |  | 6 | 1 | California 6 | 6 | 52 | 0 |  | 6 of 52 | none |
| League of Women Voters of Colorado |  |  | 6 | 1 | Colorado 6 | 0 |  | 6 | 780 | none | 6 of 780 |
| Lockheed Martin Corp. |  |  | 6 | 2 | Colorado 4, California 2 | 2 | 10 | 4 | 13 | 2 of 10 | 4 of 13 |
| Lyft, Inc. |  |  | 6 | 3 | California 3, New York 2, Colorado 1 | 3 | 66 | 1 | 23 | 3 of 66 | 1 of 23 |
| MCDONALD'S USA, LLC |  |  | 6 | 1 | California 6 | 6 | 38 | 0 |  | 6 of 38 | none |
| MERCURY GENERAL CORPORATION |  |  | 6 | 1 | California 6 | 6 | 69 | 0 |  | 6 of 69 | none |
| National Insurance Crime Bureau (NICB) |  |  | 6 | 3 | Rhode Island 4, Colorado 1, Kentucky 1 | 0 |  | 1 | 5 | none | 1 of 5 |
| NATIONAL UNION OF HEALTHCARE WORKERS |  |  | 6 | 1 | California 6 | 6 | 116 | 0 |  | 6 of 116 | none |
| NEW YORK BANKERS ASSOCIATION INC. |  |  | 6 | 1 | New York 6 | 0 |  | 0 |  | none | none |
| NextGen Climate America, Inc. |  |  | 6 | 1 | California 6 | 6 | 418 | 0 |  | 6 of 418 | none |
| Ohio Telecom Association |  |  | 6 | 1 | Ohio 6 | 0 |  | 0 |  | none | none |
| Peace Officers Research Association of California |  |  | 6 | 1 | California 6 | 6 | 466 | 0 |  | 6 of 466 | none |
| Pinterest, Inc. |  |  | 6 | 1 | California 6 | 6 | 19 | 0 |  | 6 of 19 | none |
| PRICEWATERHOUSECOOPERS LLP |  |  | 6 | 1 | California 6 | 6 | 68 | 0 |  | 6 of 68 | none |
| SAN FRANCISCO, OFFICE OF THE MAYOR |  |  | 6 | 1 | California 6 | 6 | 714 | 0 |  | 6 of 714 | none |
| SEAWORLD PARKS & ENTERTAINMENT |  |  | 6 | 1 | California 6 | 6 | 29 | 0 |  | 6 of 29 | none |
| Service Employees International Union, Local 1000 |  |  | 6 | 1 | California 6 | 6 | 221 | 0 |  | 6 of 221 | none |
| SONY PICTURES ENTERTAINMENT |  |  | 6 | 1 | California 6 | 6 | 27 | 0 |  | 6 of 27 | none |
| U.S. BANCORP |  |  | 6 | 2 | Ohio 5, California 1 | 1 | 13 | 0 |  | 1 of 13 | none |
| UNITED CHAMBER ADVOCACY NETWORK UCAN |  |  | 6 | 1 | California 6 | 6 | 96 | 0 |  | 6 of 96 | none |
| University of Colorado Health |  |  | 6 | 1 | Colorado 6 | 0 |  | 6 | 185 | none | 6 of 185 |
| WA Hospitality Assn |  |  | 6 | 1 | Washington 6 | 0 |  | 0 |  | none | none |
| Waymo LLC |  |  | 6 | 1 | California 6 | 6 | 110 | 0 |  | 6 of 110 | none |
| WESTERN GROWERS |  |  | 6 | 1 | California 6 | 6 | 422 | 0 |  | 6 of 422 | none |
| ZURICH AMERICAN INSURANCE COMPANY |  |  | 6 | 1 | California 6 | 6 | 45 | 0 |  | 6 of 45 | none |
| Iowa Biotechnology Association |  |  | 6 | 1 | Iowa 6 | 0 |  | 0 |  | none | none |
| Iowa Cable and Telecommunications Association |  |  | 6 | 1 | Iowa 6 | 0 |  | 0 |  | none | none |
| AFT Colorado |  |  | 5 | 1 | Colorado 5 | 0 |  | 5 | 394 | none | 5 of 394 |
| AIDS Healthcare Foundation |  |  | 5 | 2 | California 4, Washington 1 | 4 | 220 | 0 |  | 4 of 220 | none |
| AMERICAN ACADEMY OF PEDIATRICS, CALIFORNIA |  |  | 5 | 1 | California 5 | 5 | 429 | 0 |  | 5 of 429 | none |
| AMERICAN ASSOCIATION OF UNIVERSITY WOMEN - CALIFORNIA |  |  | 5 | 1 | California 5 | 5 | 270 | 0 |  | 5 of 270 | none |
| AMERICAN CIVIL LIBERTIES UNION OF WA |  |  | 5 | 1 | Washington 5 | 0 |  | 0 |  | none | none |
| American Economic Liberties Project |  |  | 5 | 2 | Colorado 3, New York 2 | 0 |  | 3 | 5 | none | 3 of 5 |
| ASSOCIATION OF WESTERN EMPLOYERS |  |  | 5 | 1 | California 5 | 5 | 107 | 0 |  | 5 of 107 | none |
| Aurora Chamber of Commerce |  |  | 5 | 1 | Colorado 5 | 0 |  | 5 | 121 | none | 5 of 121 |
| Biotechnology Innovation Organization |  |  | 5 | 2 | California 3, Colorado 2 | 3 | 53 | 2 | 56 | 3 of 53 | 2 of 56 |
| BOOKING HOLDINGS INC. |  |  | 5 | 2 | New York 3, California 2 | 2 | 27 | 0 |  | 2 of 27 | none |
| CALASIAN CHAMBER OF COMMERCE |  |  | 5 | 1 | California 5 | 5 | 60 | 0 |  | 5 of 60 | none |
| CALIFORNIA ACADEMY OF FAMILY PHYSICIANS |  |  | 5 | 1 | California 5 | 5 | 369 | 0 |  | 5 of 369 | none |
| CALIFORNIA ALLIANCE OF FAMILY OWNED BUSINESSES |  |  | 5 | 1 | California 5 | 5 | 51 | 0 |  | 5 of 51 | none |
| CALIFORNIA BROADCASTERS ASSOCIATION |  |  | 5 | 1 | California 5 | 5 | 87 | 0 |  | 5 of 87 | none |
| CALIFORNIA COALITION ON WORKERS COMPENSATION |  |  | 5 | 1 | California 5 | 5 | 118 | 0 |  | 5 of 118 | none |
| CALIFORNIA FARM BUREAU FEDERATION |  |  | 5 | 1 | California 5 | 5 | 431 | 0 |  | 5 of 431 | none |
| CALIFORNIA LANDSCAPE CONTRACTORS ASSOCIATION |  |  | 5 | 1 | California 5 | 5 | 93 | 0 |  | 5 of 93 | none |
| CALIFORNIA ORTHOPAEDIC ASSOCIATION |  |  | 5 | 1 | California 5 | 5 | 221 | 0 |  | 5 of 221 | none |
| CALIFORNIA PODIATRIC MEDICAL ASSOCIATION |  |  | 5 | 1 | California 5 | 5 | 143 | 0 |  | 5 of 143 | none |
| California Rural Legal Assistance Foundation, Inc |  |  | 5 | 1 | California 5 | 5 | 530 | 0 |  | 5 of 530 | none |
| CALIFORNIA SOCIETY OF CERTIFIED PUBLIC ACCOUNTANTS |  |  | 5 | 1 | California 5 | 5 | 58 | 0 |  | 5 of 58 | none |
| CALIFORNIA TRAVEL ASSOCIATION (CALTRAVEL) |  |  | 5 | 1 | California 5 | 5 | 132 | 0 |  | 5 of 132 | none |
| CALIFORNIANS FOR CONSUMER PRIVACY/ALASTAIR MACTAGGART, CHAIR |  |  | 5 | 1 | California 5 | 5 | 89 | 0 |  | 5 of 89 | none |
| Cardinal Health, Inc |  |  | 5 | 2 | California 3, Ohio 2 | 3 | 56 | 0 |  | 3 of 56 | none |
| City and County of Denver |  |  | 5 | 1 | Colorado 5 | 0 |  | 5 | 412 | none | 5 of 412 |
| Classroom Clinic |  |  | 5 | 1 | Iowa 5 | 0 |  | 0 |  | none | none |
| COLOR Action Fund |  |  | 5 | 1 | Colorado 5 | 0 |  | 5 | 95 | none | 5 of 95 |
| Colorado Association of Health Plans |  |  | 5 | 1 | Colorado 5 | 0 |  | 5 | 135 | none | 5 of 135 |
| COLORADO ASSOCIATION OF SCHOOL EXECUTIVES |  |  | 5 | 1 | Colorado 5 | 0 |  | 5 | 326 | none | 5 of 326 |
| Colorado Bar Association |  |  | 5 | 1 | Colorado 5 | 0 |  | 5 | 210 | none | 5 of 210 |
| Colorado BioScience Association |  |  | 5 | 1 | Colorado 5 | 0 |  | 5 | 152 | none | 5 of 152 |
| Colorado Consumer Health Initiative |  |  | 5 | 1 | Colorado 5 | 0 |  | 5 | 261 | none | 5 of 261 |
| Colorado Financial Services Association |  |  | 5 | 1 | Colorado 5 | 0 |  | 5 | 29 | none | 5 of 29 |
| COLORADO SPRINGS UTILITIES |  |  | 5 | 1 | Colorado 5 | 0 |  | 5 | 391 | none | 5 of 391 |
| CommonSpirit |  |  | 5 | 1 | Colorado 5 | 0 |  | 5 | 75 | none | 5 of 75 |
| COX CORPORATE SERVICES, INC. AND AFFILIATED ENTITIES |  |  | 5 | 1 | California 5 | 5 | 92 | 0 |  | 5 of 92 | none |
| DOUGLAS COUNTY BUSINESS ALLIANCE |  |  | 5 | 1 | Colorado 5 | 0 |  | 5 | 190 | none | 5 of 190 |
| FINANCIAL INDUSTRY REGULATORY AUTHORITY |  |  | 5 | 1 | California 5 | 5 | 12 | 0 |  | 5 of 12 | none |
| FLASHER BARRICADE ASSOCIATION |  |  | 5 | 1 | California 5 | 5 | 73 | 0 |  | 5 of 73 | none |
| FOUNDATION MEDICINE, INC. |  |  | 5 | 1 | California 5 | 5 | 24 | 0 |  | 5 of 24 | none |
| Frontier Airlines |  |  | 5 | 1 | Colorado 5 | 0 |  | 5 | 25 | none | 5 of 25 |
| Governor's Office |  |  | 5 | 1 | Ohio 5 | 0 |  | 0 |  | none | none |
| IN-N-OUT BURGERS |  |  | 5 | 1 | California 5 | 5 | 209 | 0 |  | 5 of 209 | none |
| Internet Association |  |  | 5 | 2 | Washington 3, California 2 | 2 | 114 | 0 |  | 2 of 114 | none |
| Iowa Bankers Association |  |  | 5 | 1 | Iowa 5 | 0 |  | 0 |  | none | none |
| Iowa State Education Association |  |  | 5 | 1 | Iowa 5 | 0 |  | 0 |  | none | none |
| JOHNSON & JOHNSON SERVICES, INC. |  |  | 5 | 1 | California 5 | 5 | 116 | 0 |  | 5 of 116 | none |
| KERN; COUNTY OF |  |  | 5 | 1 | California 5 | 5 | 233 | 0 |  | 5 of 233 | none |
| Land Title Association of Colorado |  |  | 5 | 1 | Colorado 5 | 0 |  | 5 | 118 | none | 5 of 118 |
| LEADINGAGE CALIFORNIA |  |  | 5 | 1 | California 5 | 5 | 381 | 0 |  | 5 of 381 | none |
| LOS ANGELES COUNTY OFFICE OF EDUCATION |  |  | 5 | 1 | California 5 | 5 | 386 | 0 |  | 5 of 386 | none |
| LOS ANGELES UNIFIED SCHOOL DISTRICT |  |  | 5 | 1 | California 5 | 5 | 470 | 0 |  | 5 of 470 | none |
| MAERSK INC. |  |  | 5 | 1 | California 5 | 5 | 468 | 0 |  | 5 of 468 | none |
| MERIDIAN GOVERNANCE INC. |  |  | 5 | 2 | California 4, Ohio 1 | 4 | 5 | 0 |  | 4 of 5 | none |
| NAMI NEW YORK STATE |  |  | 5 | 1 | New York 5 | 0 |  | 0 |  | none | none |
| National Federation of Independent Business/Ohio |  |  | 5 | 1 | Ohio 5 | 0 |  | 0 |  | none | none |
| Nebraska Bankers Association |  |  | 5 | 1 | Nebraska 5 | 0 |  | 0 |  | none | none |
| NEW YORK INSURANCE ASSOCIATION, INC. |  |  | 5 | 1 | New York 5 | 0 |  | 0 |  | none | none |
| NORTHERN COLO LEGIS ALLIANCE |  |  | 5 | 1 | Colorado 5 | 0 |  | 5 | 283 | none | 5 of 283 |
| Ohio AFL-CIO |  |  | 5 | 1 | Ohio 5 | 0 |  | 0 |  | none | none |
| Ohio Manufacturers' Association |  |  | 5 | 1 | Ohio 5 | 0 |  | 0 |  | none | none |
| Okta, Inc. |  |  | 5 | 2 | California 3, Kentucky 2 | 3 | 8 | 0 |  | 3 of 8 | none |
| Plaintiff Employment Lawyers Association - Colorado |  |  | 5 | 1 | Colorado 5 | 0 |  | 5 | 101 | none | 5 of 101 |
| PLUG IN AMERICA |  |  | 5 | 1 | California 5 | 5 | 835 | 0 |  | 5 of 835 | none |
| PROTECT APP-BASED DRIVERS AND SERVICES |  |  | 5 | 1 | California 5 | 5 | 10 | 0 |  | 5 of 10 | none |
| R. L. POLK & CO. |  |  | 5 | 1 | New York 5 | 0 |  | 0 |  | none | none |
| Rocket, LLC |  |  | 5 | 2 | New York 3, California 2 | 2 | 13 | 0 |  | 2 of 13 | none |
| Rocky Mountain Insurance Information |  |  | 5 | 1 | Colorado 5 | 0 |  | 5 | 87 | none | 5 of 87 |
| Rural School Advocates of Iowa |  |  | 5 | 1 | Iowa 5 | 0 |  | 0 |  | none | none |
| SACRAMENTO REGIONAL BUILDERS EXCHANGE |  |  | 5 | 1 | California 5 | 5 | 115 | 0 |  | 5 of 115 | none |
| San Diego Regional Chamber of Commerce |  |  | 5 | 1 | California 5 | 5 | 94 | 0 |  | 5 of 94 | none |
| SANTA ANA POLICE OFFICERS ASSOCIATION |  |  | 5 | 1 | California 5 | 5 | 608 | 0 |  | 5 of 608 | none |
| School Administrators of Iowa |  |  | 5 | 1 | Iowa 5 | 0 |  | 0 |  | none | none |
| SENTRY INSURANCE COMPANY |  |  | 5 | 1 | California 5 | 5 | 166 | 0 |  | 5 of 166 | none |
| Starbucks Coffee Company |  |  | 5 | 2 | California 4, New York 1 | 4 | 22 | 0 |  | 4 of 22 | none |
| Taylor Luther Group, PLLC |  |  | 5 | 1 | Montana 5 | 0 |  | 0 |  | none | none |
| TEACHERS INSURANCE AND ANNUITY ASSOCIATION |  |  | 5 | 1 | New York 5 | 0 |  | 0 |  | none | none |
| Teamsters Local Union No. 455 |  |  | 5 | 1 | Colorado 5 | 0 |  | 5 | 50 | none | 5 of 50 |
| THE ALLIANCE FOR SECURE AI ACTION |  |  | 5 | 1 | Ohio 5 | 0 |  | 0 |  | none | none |
| The Payments Coalition |  |  | 5 | 1 | Colorado 5 | 0 |  | 5 | 5 | none | 5 of 5 |
| Toyota Motor North America, Inc. |  |  | 5 | 3 | California 3, Colorado 1, Kentucky 1 | 3 | 139 | 1 | 22 | 3 of 139 | 1 of 22 |
| Tyler Technologies |  |  | 5 | 2 | Nebraska 4, Colorado 1 | 0 |  | 1 | 10 | none | 1 of 10 |
| United Domestic Workers of America / AFSCME, AFL-CIO |  |  | 5 | 1 | California 5 | 5 | 392 | 0 |  | 5 of 392 | none |
| University of Hawaii Professional Assembly |  |  | 5 | 1 | Hawaii 5 | 0 |  | 0 |  | none | none |
| Urban Education Network of Iowa |  |  | 5 | 1 | Iowa 5 | 0 |  | 0 |  | none | none |
| VENTURA COUNTY OF |  |  | 5 | 1 | California 5 | 5 | 210 | 0 |  | 5 of 210 | none |
| Verra Mobility |  |  | 5 | 2 | Colorado 4, California 1 | 1 | 62 | 4 | 32 | 1 of 62 | 4 of 32 |
| WARNER MUSIC GROUP |  |  | 5 | 1 | California 5 | 5 | 11 | 0 |  | 5 of 11 | none |
| Westminster Chamber of Commerce |  |  | 5 | 1 | Colorado 5 | 0 |  | 5 | 226 | none | 5 of 226 |
| Women's Lobby of Colorado |  |  | 5 | 1 | Colorado 5 | 0 |  | 5 | 120 | none | 5 of 120 |
| YAHOO INC. AND VAR. SUBS/AFFILIATES |  |  | 5 | 2 | California 3, New York 2 | 3 | 13 | 0 |  | 3 of 13 | none |
| ZOCDOC |  |  | 5 | 1 | California 5 | 5 | 27 | 0 |  | 5 of 27 | none |
| BROADCASTERS ASSOCIATION, INC. (NYS) |  |  | 5 | 1 | New York 5 | 0 |  | 0 |  | none | none |
| Iowa Chapter of Sierra Club |  |  | 5 | 1 | Iowa 5 | 0 |  | 0 |  | none | none |
| ACLU of Idaho |  |  | 4 | 1 | Idaho 4 | 0 |  | 0 |  | none | none |
| Adams County Regional Economic Partnership |  |  | 4 | 1 | Colorado 4 | 0 |  | 4 | 403 | none | 4 of 403 |
| ADVANCED MEDICAL MANAGEMENT LLC |  |  | 4 | 1 | California 4 | 4 | 14 | 0 |  | 4 of 14 | none |
| AF GROUP |  |  | 4 | 1 | California 4 | 4 | 58 | 0 |  | 4 of 58 | none |
| AFSCME |  |  | 4 | 1 | Colorado 4 | 0 |  | 4 | 221 | none | 4 of 221 |
| AIA NEW YORK STATE, INC. |  |  | 4 | 1 | New York 4 | 0 |  | 0 |  | none | none |
| Alliance for Digital Innovation |  |  | 4 | 3 | California 2, Idaho 1, Washington 1 | 2 | 4 | 0 |  | 2 of 4 | none |
| ALLIED MANAGED CARE AND ACCLAMATION INSURANCE MANAGEMENT SERVICES |  |  | 4 | 1 | California 4 | 4 | 133 | 0 |  | 4 of 133 | none |
| American Civil Liberties Union of KY (ACLU) |  |  | 4 | 1 | Kentucky 4 | 0 |  | 0 |  | none | none |
| Americans for Prosperity |  |  | 4 | 4 | Iowa 1, Montana 1, Ohio 1, Washington 1 | 0 |  | 0 |  | none | none |
| APARTMENT ASSOCIATION OF GREATER LOS ANGELES |  |  | 4 | 1 | California 4 | 4 | 331 | 0 |  | 4 of 331 | none |
| ASSOCIATION OF TALENT AGENTS |  |  | 4 | 1 | California 4 | 4 | 16 | 0 |  | 4 of 16 | none |
| BAY AREA COUNCIL |  |  | 4 | 1 | California 4 | 4 | 154 | 0 |  | 4 of 154 | none |
| Bell Policy Center |  |  | 4 | 1 | Colorado 4 | 0 |  | 4 | 90 | none | 4 of 90 |
| Blackstone Real Estate Services L.L.C. ("Blackstone") |  |  | 4 | 2 | Hawaii 3, Washington 1 | 0 |  | 0 |  | none | none |
| Boulder County |  |  | 4 | 1 | Colorado 4 | 0 |  | 4 | 901 | none | 4 of 901 |
| BREAD FINANCIAL HOLDINGS, INC. |  |  | 4 | 1 | California 4 | 4 | 17 | 0 |  | 4 of 17 | none |
| CALIFORNIA ASSOCIATION OF CLERKS AND ELECTION OFFICIALS |  |  | 4 | 1 | California 4 | 4 | 332 | 0 |  | 4 of 332 | none |
| CALIFORNIA CHAPTER AMERICAN COLLEGE OF EMERGENCY PHYSICIANS |  |  | 4 | 1 | California 4 | 4 | 767 | 0 |  | 4 of 767 | none |
| CALIFORNIA CLEAN MONEY ACTION FUND |  |  | 4 | 1 | California 4 | 4 | 65 | 0 |  | 4 of 65 | none |
| CALIFORNIA COMMUNITY BANKING NETWORK |  |  | 4 | 1 | California 4 | 4 | 74 | 0 |  | 4 of 74 | none |
| CALIFORNIA COMMUNITY COLLEGE INDEPENDENTS |  |  | 4 | 1 | California 4 | 4 | 111 | 0 |  | 4 of 111 | none |
| CALIFORNIA FINANCIAL SERVICES ASSOCIATION |  |  | 4 | 1 | California 4 | 4 | 57 | 0 |  | 4 of 57 | none |
| CALIFORNIA IMMIGRANT POLICY CENTER |  |  | 4 | 1 | California 4 | 4 | 844 | 0 |  | 4 of 844 | none |
| CALIFORNIA OPTOMETRIC ASSOCIATION |  |  | 4 | 1 | California 4 | 4 | 90 | 0 |  | 4 of 90 | none |
| CALIFORNIA PARTNERSHIP FOR HEALTH |  |  | 4 | 1 | California 4 | 4 | 63 | 0 |  | 4 of 63 | none |
| CALIFORNIA STRAWBERRY COMMISSION |  |  | 4 | 1 | California 4 | 4 | 94 | 0 |  | 4 of 94 | none |
| CALIFORNIA TRUCKING ASSOCIATION |  |  | 4 | 1 | California 4 | 4 | 211 | 0 |  | 4 of 211 | none |
| Califorrnia Rental Housing Association |  |  | 4 | 1 | California 4 | 4 | 342 | 0 |  | 4 of 342 | none |
| CENCORA |  |  | 4 | 1 | California 4 | 4 | 86 | 0 |  | 4 of 86 | none |
| Center for Democracy and Technology |  |  | 4 | 1 | Colorado 4 | 0 |  | 4 | 6 | none | 4 of 6 |
| CGI |  |  | 4 | 1 | Colorado 4 | 0 |  | 4 | 15 | none | 4 of 15 |
| CGI Technologies & Solutions, Inc. |  |  | 4 | 1 | Kentucky 4 | 0 |  | 0 |  | none | none |
| CHILDREN NOW |  |  | 4 | 1 | California 4 | 4 | 571 | 0 |  | 4 of 571 | none |
| Civil Service Employees Political Action Fund |  |  | 4 | 1 | New York 4 | 0 |  | 0 |  | none | none |
| Colorado Advocates |  |  | 4 | 1 | Colorado 4 | 0 |  | 4 | 302 | none | 4 of 302 |
| Colorado Association of Home Builders |  |  | 4 | 1 | Colorado 4 | 0 |  | 4 | 400 | none | 4 of 400 |
| Colorado Broadcasters Association |  |  | 4 | 1 | Colorado 4 | 0 |  | 4 | 70 | none | 4 of 70 |
| Colorado Department of Public Safety |  |  | 4 | 1 | Colorado 4 | 0 |  | 4 |  | none | 4 |
| Colorado Fiscal Institute |  |  | 4 | 1 | Colorado 4 | 0 |  | 4 | 200 | none | 4 of 200 |
| COLORADO MUNICIPAL LEAGUE |  |  | 4 | 1 | Colorado 4 | 0 |  | 4 | 632 | none | 4 of 632 |
| Colorado Organization for Latina Opportunity and Reproductive Rights |  |  | 4 | 1 | Colorado 4 | 0 |  | 4 | 134 | none | 4 of 134 |
| Colorado Psychiatric Society |  |  | 4 | 1 | Colorado 4 | 0 |  | 4 | 252 | none | 4 of 252 |
| CONNECTED COMMERCE COUNCIL |  |  | 4 | 2 | California 3, New York 1 | 3 | 10 | 0 |  | 3 of 10 | none |
| Contexture |  |  | 4 | 1 | Colorado 4 | 0 |  | 4 | 28 | none | 4 of 28 |
| COUNTY BEHAVIORAL HEALTH DIRECTORS ASSOCIATION (CBHDA) |  |  | 4 | 1 | California 4 | 4 | 604 | 0 |  | 4 of 604 | none |
| CUCAMONGA VALLEY WATER DISTRICT |  |  | 4 | 1 | California 4 | 4 | 353 | 0 |  | 4 of 353 | none |
| Department of Behavioral Health |  |  | 4 | 1 | Ohio 4 | 0 |  | 0 |  | none | none |
| DEPARTMENT OF COMMERCE |  |  | 4 | 1 | Ohio 4 | 0 |  | 0 |  | none | none |
| Department of Public Safety |  |  | 4 | 1 | Ohio 4 | 0 |  | 0 |  | none | none |
| DIRECTORS GUILD OF AMERICA, INC. |  |  | 4 | 1 | California 4 | 4 | 27 | 0 |  | 4 of 27 | none |
| DISCOVER FINANCIAL SERVICES |  |  | 4 | 1 | California 4 | 4 | 34 | 0 |  | 4 of 34 | none |
| Equifax Inc |  |  | 4 | 2 | California 3, Colorado 1 | 3 | 24 | 1 | 9 | 3 of 24 | 1 of 9 |
| ETSY |  |  | 4 | 2 | California 3, New York 1 | 3 | 25 | 0 |  | 3 of 25 | none |
| FINANCIAL MANAGEMENT, OFFICE OF |  |  | 4 | 1 | Washington 4 | 0 |  | 0 |  | none | none |
| Flock Safety |  |  | 4 | 2 | California 2, New York 2 | 2 | 15 | 0 |  | 2 of 15 | none |
| Foundation for Individual Rights and Expression |  |  | 4 | 1 | Kentucky 4 | 0 |  | 0 |  | none | none |
| Gainwell Holding Corp. |  |  | 4 | 1 | Nebraska 4 | 0 |  | 0 |  | none | none |
| Government Employees Insurance Company (GEICO) |  |  | 4 | 3 | California 2, Colorado 1, New York 1 | 2 | 15 | 1 | 1 | 2 of 15 | 1 of 1 |
| HEALTH CARE LA, IPA |  |  | 4 | 1 | California 4 | 4 | 22 | 0 |  | 4 of 22 | none |
| Hospitality Maine |  |  | 4 | 1 | Maine 4 | 0 |  | 0 |  | none | none |
| Idaho Lodging & Restaurant Association |  |  | 4 | 1 | Idaho 4 | 0 |  | 0 |  | none | none |
| Intermountain Healthcare |  |  | 4 | 1 | Colorado 4 | 0 |  | 4 | 47 | none | 4 of 47 |
| Iowa Association of Business and Industry (ABI) |  |  | 4 | 1 | Iowa 4 | 0 |  | 0 |  | none | none |
| Iowa Behavioral Health Association (IBHA) |  |  | 4 | 1 | Iowa 4 | 0 |  | 0 |  | none | none |
| Iowa Chapter-American Academy of Pediatrics |  |  | 4 | 1 | Iowa 4 | 0 |  | 0 |  | none | none |
| Iowa Department of Inspections, Appeals, and Licensing |  |  | 4 | 1 | Iowa 4 | 0 |  | 0 |  | none | none |
| Iowa Grocery Industry Association |  |  | 4 | 1 | Iowa 4 | 0 |  | 0 |  | none | none |
| Iowa Insurance Division |  |  | 4 | 1 | Iowa 4 | 0 |  | 0 |  | none | none |
| Iowa Integrated Health Planning and Advisory Council |  |  | 4 | 1 | Iowa 4 | 0 |  | 0 |  | none | none |
| Iowa Mental Health Advocacy |  |  | 4 | 1 | Iowa 4 | 0 |  | 0 |  | none | none |
| Iowa Psychological Association |  |  | 4 | 1 | Iowa 4 | 0 |  | 0 |  | none | none |
| KY Interactive, LLC dba Tyler Kentucky |  |  | 4 | 1 | Kentucky 4 | 0 |  | 0 |  | none | none |
| KY Press Association |  |  | 4 | 1 | Kentucky 4 | 0 |  | 0 |  | none | none |
| Linn County Board of Supervisors |  |  | 4 | 1 | Iowa 4 | 0 |  | 0 |  | none | none |
| LOS ANGELES; COUNTY OF |  |  | 4 | 1 | California 4 | 4 | 745 | 0 |  | 4 of 745 | none |
| LOTI AL INC |  |  | 4 | 1 | California 4 | 4 | 6 | 0 |  | 4 of 6 | none |
| Lumen |  |  | 4 | 1 | Colorado 4 | 0 |  | 4 | 19 | none | 4 of 19 |
| Maine Association of Broadcasters |  |  | 4 | 1 | Maine 4 | 0 |  | 0 |  | none | none |
| Maine Grocers & Food Producers Association |  |  | 4 | 1 | Maine 4 | 0 |  | 0 |  | none | none |
| Maine Hospital Association |  |  | 4 | 1 | Maine 4 | 0 |  | 0 |  | none | none |
| Maine Tourism Association |  |  | 4 | 1 | Maine 4 | 0 |  | 0 |  | none | none |
| Mental Health Colorado |  |  | 4 | 1 | Colorado 4 | 0 |  | 4 | 491 | none | 4 of 491 |
| NATIONAL PAYROLL REPORTING CONSORTIUM |  |  | 4 | 1 | California 4 | 4 | 32 | 0 |  | 4 of 32 | none |
| New York Civil Liberties Union, Inc. |  |  | 4 | 1 | New York 4 | 0 |  | 0 |  | none | none |
| NEW YORK CREDIT UNION ASSOCIATION, INC. |  |  | 4 | 1 | New York 4 | 0 |  | 0 |  | none | none |
| NEW YORK UNIVERSITY |  |  | 4 | 1 | New York 4 | 0 |  | 0 |  | none | none |
| Ohio Alliance to End Sexual Violence |  |  | 4 | 1 | Ohio 4 | 0 |  | 0 |  | none | none |
| Ohio Prosecuting Attorneys Association |  |  | 4 | 1 | Ohio 4 | 0 |  | 0 |  | none | none |
| Ohio State Bar Association |  |  | 4 | 1 | Ohio 4 | 0 |  | 0 |  | none | none |
| OUTSCHOOL, INC |  |  | 4 | 1 | California 4 | 4 | 16 | 0 |  | 4 of 16 | none |
| PALO ALTO NETWORKS |  |  | 4 | 1 | California 4 | 4 | 12 | 0 |  | 4 of 12 | none |
| PARAMOUNT PICTURES/PARAMOUNT GLOBAL |  |  | 4 | 1 | California 4 | 4 | 29 | 0 |  | 4 of 29 | none |
| PAYCOM PAYROLL, LLC |  |  | 4 | 1 | California 4 | 4 | 59 | 0 |  | 4 of 59 | none |
| Pinnacol Assurance |  |  | 4 | 1 | Colorado 4 | 0 |  | 4 | 58 | none | 4 of 58 |
| PRA GROUP |  |  | 4 | 1 | California 4 | 4 | 12 | 0 |  | 4 of 12 | none |
| PRINTING INDUSTRIES OF CALIFORNIA |  |  | 4 | 1 | California 4 | 4 | 105 | 0 |  | 4 of 105 | none |
| Receivables Management Association International |  |  | 4 | 3 | California 2, Colorado 1, New York 1 | 2 | 35 | 1 | 2 | 2 of 35 | 1 of 2 |
| Retail Association of Maine |  |  | 4 | 1 | Maine 4 | 0 |  | 0 |  | none | none |
| Rhode Island Psychological Association |  |  | 4 | 1 | Rhode Island 4 | 0 |  | 0 |  | none | none |
| RISE ECONOMY |  |  | 4 | 1 | California 4 | 4 | 65 | 0 |  | 4 of 65 | none |
| Samsara Inc. |  |  | 4 | 1 | California 4 | 4 | 13 | 0 |  | 4 of 13 | none |
| SANTA CLARA, CITY OF |  |  | 4 | 1 | California 4 | 4 | 503 | 0 |  | 4 of 503 | none |
| Scripps Health |  |  | 4 | 1 | California 4 | 4 | 75 | 0 |  | 4 of 75 | none |
| SHOPIFY, INC. |  |  | 4 | 1 | California 4 | 4 | 17 | 0 |  | 4 of 17 | none |
| South Metro Denver Chamber |  |  | 4 | 1 | Colorado 4 | 0 |  | 4 | 273 | none | 4 of 273 |
| SOUTHERN CALIFORNIA RENTAL HOUSING ASSOCIATION |  |  | 4 | 1 | California 4 | 4 | 251 | 0 |  | 4 of 251 | none |
| SOUTHWEST AIRLINES |  |  | 4 | 2 | Colorado 3, California 1 | 1 | 44 | 3 | 19 | 1 of 44 | 3 of 19 |
| Special District Association of Colorado |  |  | 4 | 1 | Colorado 4 | 0 |  | 4 | 547 | none | 4 of 547 |
| TARGET CORPORATION |  |  | 4 | 2 | California 3, New York 1 | 3 | 34 | 0 |  | 3 of 34 | none |
| THE DOCTORS COMPANY |  |  | 4 | 2 | Colorado 2, Ohio 2 | 0 |  | 2 | 69 | none | 2 of 69 |
| THE ECONOMIC PROGRESS INSTITUTE |  |  | 4 | 1 | Rhode Island 4 | 0 |  | 0 |  | none | none |
| The Home Depot |  |  | 4 | 3 | California 2, Colorado 1, Washington 1 | 2 | 22 | 1 | 16 | 2 of 22 | 1 of 16 |
| TOY ASSOCIATION (THE) |  |  | 4 | 2 | California 2, New York 2 | 2 | 39 | 0 |  | 2 of 39 | none |
| UNITED HEALTH CENTERS |  |  | 4 | 1 | California 4 | 4 | 35 | 0 |  | 4 of 35 | none |
| University of Colorado |  |  | 4 | 1 | Colorado 4 | 0 |  | 4 | 24 | none | 4 of 24 |
| Urban County Coalition |  |  | 4 | 1 | Iowa 4 | 0 |  | 0 |  | none | none |
| Washington State Labor Council |  |  | 4 | 1 | Washington 4 | 0 |  | 0 |  | none | none |
| Iowa Federation of Labor, AFL-CIO |  |  | 4 | 1 | Iowa 4 | 0 |  | 0 |  | none | none |
| Meidh Technologies, Inc |  |  | 4 | 1 | Iowa 4 | 0 |  | 0 |  | none | none |
| AARP Iowa |  |  | 3 | 1 | Iowa 3 | 0 |  | 0 |  | none | none |
| ACCENTURE LLP |  |  | 3 | 2 | California 2, Kentucky 1 | 2 | 36 | 0 |  | 2 of 36 | none |
| Acentra |  |  | 3 | 1 | Colorado 3 | 0 |  | 3 | 6 | none | 3 of 6 |
| ADP TotalSource |  |  | 3 | 1 | California 3 | 3 | 8 | 0 |  | 3 of 8 | none |
| ADT, LLC DBA ADT SECURITY SERVICES |  |  | 3 | 2 | California 2, Colorado 1 | 2 | 43 | 1 | 2 | 2 of 43 | 1 of 2 |
| Albertsons Safeway |  |  | 3 | 2 | Colorado 2, California 1 | 1 | 60 | 2 | 90 | 1 of 60 | 2 of 90 |
| AMERICAN COLLEGE OF OBSTETRICIANS AND GYNECOLOGISTS - DISTRICT IX |  |  | 3 | 1 | California 3 | 3 | 372 | 0 |  | 3 of 372 | none |
| AMERICAN FINANCIAL SERVICES ASSOCIATION |  |  | 3 | 2 | California 2, District of Columbia 1 | 2 | 26 | 0 |  | 2 of 26 | none |
| AMERICAN FINTECH COUNCIL |  |  | 3 | 2 | Colorado 2, Ohio 1 | 0 |  | 2 | 5 | none | 2 of 5 |
| AMERICAN NURSES ASSOCIATION\\CALIFORNIA |  |  | 3 | 1 | California 3 | 3 | 134 | 0 |  | 3 of 134 | none |
| ASIAN AMERICANS ADVANCING JUSTICE - SOUTHERN CALIFONIA |  |  | 3 | 1 | California 3 | 3 | 224 | 0 |  | 3 of 224 | none |
| AURORA ECONOMIC DEVELOPMENT COUNCIL |  |  | 3 | 1 | Colorado 3 | 0 |  | 3 | 166 | none | 3 of 166 |
| BLACK HILLS CORPORATION |  |  | 3 | 1 | Colorado 3 | 0 |  | 3 | 156 | none | 3 of 156 |
| Blood Cancer United Inc. |  |  | 3 | 1 | Rhode Island 3 | 0 |  | 0 |  | none | none |
| Blue Shield of California |  |  | 3 | 1 | California 3 | 3 | 184 | 0 |  | 3 of 184 | none |
| BlueGreen Alliance |  |  | 3 | 1 | Iowa 3 | 0 |  | 0 |  | none | none |
| BNSF Railway Co. |  |  | 3 | 2 | Iowa 2, California 1 | 1 | 302 | 0 |  | 1 of 302 | none |
| BUENA PARK, CITY OF |  |  | 3 | 1 | California 3 | 3 | 380 | 0 |  | 3 of 380 | none |
| BURBANK-GLENDALE-PASADENA AIRPORT AUTHORITY |  |  | 3 | 1 | California 3 | 3 | 114 | 0 |  | 3 of 114 | none |
| Business Council of Westchester (The) |  |  | 3 | 1 | New York 3 | 0 |  | 0 |  | none | none |
| CALIFORNIA ASSOCIATION OF HEALTH FACILITIES |  |  | 3 | 1 | California 3 | 3 | 183 | 0 |  | 3 of 183 | none |
| CALIFORNIA ASSOCIATION OF HIGHWAY PATROLMEN |  |  | 3 | 1 | California 3 | 3 | 434 | 0 |  | 3 of 434 | none |
| California Association of Marriage and Family Therapists |  |  | 3 | 1 | California 3 | 3 | 92 | 0 |  | 3 of 92 | none |
| CALIFORNIA ATTRACTIONS AND PARKS ASSOCIATION |  |  | 3 | 1 | California 3 | 3 | 159 | 0 |  | 3 of 159 | none |
| CALIFORNIA BUSINESS ROUNDTABLE |  |  | 3 | 1 | California 3 | 3 | 345 | 0 |  | 3 of 345 | none |
| CALIFORNIA CATHOLIC CONFERENCE |  |  | 3 | 1 | California 3 | 3 | 731 | 0 |  | 3 of 731 | none |
| CALIFORNIA COMMUNITY FOUNDATION |  |  | 3 | 1 | California 3 | 3 | 111 | 0 |  | 3 of 111 | none |
| CALIFORNIA CONSORTIUM OF ADDICTION PROGRAMS AND PROFESSIONALS |  |  | 3 | 1 | California 3 | 3 | 202 | 0 |  | 3 of 202 | none |
| CALIFORNIA DISTRIBUTORS ASSOCIATION |  |  | 3 | 1 | California 3 | 3 | 43 | 0 |  | 3 of 43 | none |
| CALIFORNIA EMPLOYMENT LAW COUNCIL |  |  | 3 | 1 | California 3 | 3 | 37 | 0 |  | 3 of 37 | none |
| CALIFORNIA HISPANIC CHAMBERS OF COMMERCE |  |  | 3 | 1 | California 3 | 3 | 243 | 0 |  | 3 of 243 | none |
| CALIFORNIA JUDGES ASSOCIATION |  |  | 3 | 1 | California 3 | 3 | 327 | 0 |  | 3 of 327 | none |
| CALIFORNIA PRODUCT STEWARDSHIP COUNCIL |  |  | 3 | 1 | California 3 | 3 | 197 | 0 |  | 3 of 197 | none |
| CALIFORNIA PSYCHOLOGICAL ASSOCIATION |  |  | 3 | 1 | California 3 | 3 | 320 | 0 |  | 3 of 320 | none |
| CALIFORNIA SELF STORAGE ASSOCIATION |  |  | 3 | 1 | California 3 | 3 | 16 | 0 |  | 3 of 16 | none |
| CALIFORNIA SOCIETY OF PATHOLOGISTS |  |  | 3 | 1 | California 3 | 3 | 95 | 0 |  | 3 of 95 | none |
| California State University Employees Union |  |  | 3 | 1 | California 3 | 3 | 116 | 0 |  | 3 of 116 | none |
| CanCode Communities |  |  | 3 | 1 | New York 3 | 0 |  | 0 |  | none | none |
| Capital One Services LLC |  |  | 3 | 2 | New York 2, California 1 | 1 | 17 | 0 |  | 1 of 17 | none |
| CATALYST CALIFORNIA |  |  | 3 | 1 | California 3 | 3 | 109 | 0 |  | 3 of 109 | none |
| CEMETERY AND MORTUARY ASSOCIATION OF CALIFORNIA |  |  | 3 | 1 | California 3 | 3 | 10825 | 0 |  | 3 of 10,825 | none |
| Chamber of Commerce of Hawaii |  |  | 3 | 1 | Hawaii 3 | 0 |  | 0 |  | none | none |
| CHAMBER OF DIGITAL COMMERCE |  |  | 3 | 1 | New York 3 | 0 |  | 0 |  | none | none |
| CHILD ABUSE PREVENTION CENTER AND ITS AFFILIATES SAFE KIDS CALIFORNIA, PREVENT CHILD ABUSE CALIFORNIA AND THE CALIFORNIA FAMILY RESOURCE ASSOCIATION; THE |  |  | 3 | 1 | California 3 | 3 | 149 | 0 |  | 3 of 149 | none |
| Christian Home Educators of Colorado |  |  | 3 | 1 | Colorado 3 | 0 |  | 3 | 197 | none | 3 of 197 |
| Cicero Action |  |  | 3 | 2 | Iowa 2, Montana 1 | 0 |  | 0 |  | none | none |
| Cincinnati Children's Hospital Medical Center |  |  | 3 | 1 | Ohio 3 | 0 |  | 0 |  | none | none |
| City of Boulder |  |  | 3 | 1 | Colorado 3 | 0 |  | 3 | 204 | none | 3 of 204 |
| CITY OF COLORADO SPRINGS |  |  | 3 | 1 | Colorado 3 | 0 |  | 3 | 426 | none | 3 of 426 |
| City of Fountain |  |  | 3 | 1 | Colorado 3 | 0 |  | 3 | 372 | none | 3 of 372 |
| Colorado Academy of Family Physicians |  |  | 3 | 1 | Colorado 3 | 0 |  | 3 | 201 | none | 3 of 201 |
| Colorado Agricultural Aviation Association |  |  | 3 | 1 | Colorado 3 | 0 |  | 3 | 75 | none | 3 of 75 |
| COLORADO APARTMENT ASSOCIATION |  |  | 3 | 1 | Colorado 3 | 0 |  | 3 | 178 | none | 3 of 178 |
| Colorado Cable Television Association |  |  | 3 | 1 | Colorado 3 | 0 |  | 3 | 47 | none | 3 of 47 |
| Colorado Coalition Against Sexual Assault |  |  | 3 | 1 | Colorado 3 | 0 |  | 3 | 158 | none | 3 of 158 |
| Colorado Common Cause |  |  | 3 | 1 | Colorado 3 | 0 |  | 3 | 134 | none | 3 of 134 |
| Colorado Criminal Defense Bar |  |  | 3 | 1 | Colorado 3 | 0 |  | 3 | 338 | none | 3 of 338 |
| Colorado Cross-Disability Coalition |  |  | 3 | 1 | Colorado 3 | 0 |  | 3 | 436 | none | 3 of 436 |
| Colorado Department of Personnel and Administration |  |  | 3 | 1 | Colorado 3 | 0 |  | 3 |  | none | 3 |
| Colorado Department of Regulatory Agencies |  |  | 3 | 1 | Colorado 3 | 0 |  | 3 |  | none | 3 |
| Colorado FAIR Plan |  |  | 3 | 1 | Colorado 3 | 0 |  | 3 | 10 | none | 3 of 10 |
| Colorado Information Sharing Consortium (CISC) |  |  | 3 | 1 | Colorado 3 | 0 |  | 3 | 11 | none | 3 of 11 |
| Colorado Rural Electric Association |  |  | 3 | 1 | Colorado 3 | 0 |  | 3 | 210 | none | 3 of 210 |
| Colorado Rural Schools Alliance |  |  | 3 | 1 | Colorado 3 | 0 |  | 3 | 256 | none | 3 of 256 |
| Community Economic Defense Project |  |  | 3 | 1 | Colorado 3 | 0 |  | 3 | 64 | none | 3 of 64 |
| COMPTIA MEMBER SERVICES, LLC |  |  | 3 | 1 | California 3 | 3 | 108 | 0 |  | 3 of 108 | none |
| Counties & Commissioners Acting Together |  |  | 3 | 1 | Colorado 3 | 0 |  | 3 | 419 | none | 3 of 419 |
| COUNTY SANITATION DISTRICTS OF LOS ANGELES COUNTY |  |  | 3 | 1 | California 3 | 3 | 217 | 0 |  | 3 of 217 | none |
| County Sheriffs of Colorado |  |  | 3 | 1 | Colorado 3 | 0 |  | 3 | 400 | none | 3 of 400 |
| Credit Karma LLC |  |  | 3 | 1 | California 3 | 3 | 21 | 0 |  | 3 of 21 | none |
| Delta Air Lines Inc. |  |  | 3 | 1 | Kentucky 3 | 0 |  | 0 |  | none | none |
| Delta Dental of Iowa |  |  | 3 | 1 | Iowa 3 | 0 |  | 0 |  | none | none |
| DENTAQUEST |  |  | 3 | 1 | Colorado 3 | 0 |  | 3 | 28 | none | 3 of 28 |
| DISTRICT COUNCIL 37, AFSCME |  |  | 3 | 1 | New York 3 | 0 |  | 0 |  | none | none |
| EL PASO COUNTY |  |  | 3 | 1 | Colorado 3 | 0 |  | 3 | 301 | none | 3 of 301 |
| Empower Retirement |  |  | 3 | 1 | Colorado 3 | 0 |  | 3 | 7 | none | 3 of 7 |
| FARM CREDIT MID-AMERICA |  |  | 3 | 1 | Kentucky 3 | 0 |  | 0 |  | none | none |
| Federation of Iowa Insurers |  |  | 3 | 1 | Iowa 3 | 0 |  | 0 |  | none | none |
| FMR LLC |  |  | 3 | 2 | Colorado 2, California 1 | 1 | 43 | 2 | 26 | 1 of 43 | 2 of 26 |
| FRESNO COMMUNITY HOSPITAL & MEDICAL CENTER DBA COMMUNITY MEDICAL CENTERS |  |  | 3 | 1 | California 3 | 3 | 63 | 0 |  | 3 of 63 | none |
| GAP, INC. |  |  | 3 | 1 | California 3 | 3 | 24 | 0 |  | 3 of 24 | none |
| Go West |  |  | 3 | 1 | Colorado 3 | 0 |  | 3 | 16 | none | 3 of 16 |
| GoodRx |  |  | 3 | 1 | Kentucky 3 | 0 |  | 0 |  | none | none |
| Harrison Memorial Hospital |  |  | 3 | 1 | Kentucky 3 | 0 |  | 0 |  | none | none |
| Hawaii Insurers Council |  |  | 3 | 1 | Hawaii 3 | 0 |  | 0 |  | none | none |
| Hawaii State AFL-CIO |  |  | 3 | 1 | Hawaii 3 | 0 |  | 0 |  | none | none |
| Health District, Northern Larimer County |  |  | 3 | 1 | Colorado 3 | 0 |  | 3 | 241 | none | 3 of 241 |
| Homeowners for an Affordable New York, Inc. |  |  | 3 | 1 | New York 3 | 0 |  | 0 |  | none | none |
| HopSkipDrive, Inc. |  |  | 3 | 2 | Colorado 2, California 1 | 1 | 24 | 2 | 14 | 1 of 24 | 2 of 14 |
| Housing Colorado |  |  | 3 | 1 | Colorado 3 | 0 |  | 3 | 96 | none | 3 of 96 |
| Humana, Inc and Subsidiaries |  |  | 3 | 2 | Kentucky 2, Ohio 1 | 0 |  | 0 |  | none | none |
| Idaho Association of Commerce and Industry |  |  | 3 | 1 | Idaho 3 | 0 |  | 0 |  | none | none |
| Idaho Bankers Association |  |  | 3 | 1 | Idaho 3 | 0 |  | 0 |  | none | none |
| Idaho State Pharmacy Association |  |  | 3 | 1 | Idaho 3 | 0 |  | 0 |  | none | none |
| Independent Community Bankers of Colorado |  |  | 3 | 1 | Colorado 3 | 0 |  | 3 | 39 | none | 3 of 39 |
| INFO LINE OF SAN DIEGO DBA 211 SAN DIEGO |  |  | 3 | 1 | California 3 | 3 | 27 | 0 |  | 3 of 27 | none |
| INSURANCE SERVICES OFFICE |  |  | 3 | 1 | California 3 | 3 | 12 | 0 |  | 3 of 12 | none |
| International Brotherhood of Boilermakers, Western States Section |  |  | 3 | 1 | California 3 | 3 | 166 | 0 |  | 3 of 166 | none |
| Iowa Association of Rural Health Clinics |  |  | 3 | 1 | Iowa 3 | 0 |  | 0 |  | none | none |
| Iowa Association of School Boards |  |  | 3 | 1 | Iowa 3 | 0 |  | 0 |  | none | none |
| Iowa Chapter of the National Association of Pediatric Nurse Practitioners |  |  | 3 | 1 | Iowa 3 | 0 |  | 0 |  | none | none |
| Iowa Department of Health and Human Services |  |  | 3 | 1 | Iowa 3 | 0 |  | 0 |  | none | none |
| Iowa Hospital Association |  |  | 3 | 1 | Iowa 3 | 0 |  | 0 |  | none | none |
| Iowa Independent Physician Group |  |  | 3 | 1 | Iowa 3 | 0 |  | 0 |  | none | none |
| Iowa Minuteman Civil Defense Corps |  |  | 3 | 1 | Iowa 3 | 0 |  | 0 |  | none | none |
| Iowa Nurse Practitioners Society |  |  | 3 | 1 | Iowa 3 | 0 |  | 0 |  | none | none |
| Iowa Total Care, A Subsidiary of Centene Corporation |  |  | 3 | 1 | Iowa 3 | 0 |  | 0 |  | none | none |
| KEENAN AND ASSOCIATES |  |  | 3 | 1 | California 3 | 3 | 58 | 0 |  | 3 of 58 | none |
| KeyCorp and Subsidiaries |  |  | 3 | 1 | Ohio 3 | 0 |  | 0 |  | none | none |
| KY Assn. of Electric Cooperatives, Inc. |  |  | 3 | 1 | Kentucky 3 | 0 |  | 0 |  | none | none |
| La Defensa, a project of Tides Advocacy |  |  | 3 | 1 | California 3 | 3 | 211 | 0 |  | 3 of 211 | none |
| Lenovo |  |  | 3 | 2 | Washington 2, California 1 | 1 | 4 | 0 |  | 1 of 4 | none |
| LITTLETON PUBLIC SCHOOLS |  |  | 3 | 1 | Colorado 3 | 0 |  | 3 | 133 | none | 3 of 133 |
| M&T BANK CORPORATION |  |  | 3 | 1 | New York 3 | 0 |  | 0 |  | none | none |
| MAGELLAN HEALTH |  |  | 3 | 1 | California 3 | 3 | 29 | 0 |  | 3 of 29 | none |
| Maine Association of Health Plans |  |  | 3 | 1 | Maine 3 | 0 |  | 0 |  | none | none |
| Maine Medical Association |  |  | 3 | 1 | Maine 3 | 0 |  | 0 |  | none | none |
| Maine School Management Association |  |  | 3 | 1 | Maine 3 | 0 |  | 0 |  | none | none |
| Maine State Chamber of Commerce |  |  | 3 | 1 | Maine 3 | 0 |  | 0 |  | none | none |
| MAXIMUS |  |  | 3 | 2 | California 2, Kentucky 1 | 2 | 127 | 0 |  | 2 of 127 | none |
| MEMORIALCARE HEALTH SYSTEMS |  |  | 3 | 1 | California 3 | 3 | 64 | 0 |  | 3 of 64 | none |
| Merck Sharpe & Dohme Corporation |  |  | 3 | 2 | California 2, Colorado 1 | 2 | 40 | 1 | 22 | 2 of 40 | 1 of 22 |
| MODESTO, CITY OF |  |  | 3 | 1 | California 3 | 3 | 304 | 0 |  | 3 of 304 | none |
| MOLINA HEALTHCARE, INC. |  |  | 3 | 1 | Iowa 3 | 0 |  | 0 |  | none | none |
| Montana Broadcasters Association |  |  | 3 | 1 | Montana 3 | 0 |  | 0 |  | none | none |
| MORGAN STANLEY & CO. LLC |  |  | 3 | 2 | California 2, New York 1 | 2 | 34 | 0 |  | 2 of 34 | none |
| MULTISTATE ASSOCIATES LLC |  |  | 3 | 1 | New York 3 | 0 |  | 0 |  | none | none |
| NATIONAL ALLIANCE ON MENTAL ILLNESS |  |  | 3 | 1 | Colorado 3 | 0 |  | 3 | 135 | none | 3 of 135 |
| NATIONAL ASSOCIATION OF THEATRE OWNERS OF CALIFORNIA/NEVADA |  |  | 3 | 1 | California 3 | 3 | 34 | 0 |  | 3 of 34 | none |
| NATIONWIDE |  |  | 3 | 2 | California 2, Ohio 1 | 2 | 32 | 0 |  | 2 of 32 | none |
| Nationwide Mutual Insurance Company |  |  | 3 | 3 | District of Columbia 1, Iowa 1, New York 1 | 0 |  | 0 |  | none | none |
| NATO ( National Association of Theatre Owners) |  |  | 3 | 1 | Colorado 3 | 0 |  | 3 | 28 | none | 3 of 28 |
| Nebraska Insurance Federation |  |  | 3 | 1 | Nebraska 3 | 0 |  | 0 |  | none | none |
| NezPerce Tribe |  |  | 3 | 1 | Idaho 3 | 0 |  | 0 |  | none | none |
| NISSAN NORTH AMERICA |  |  | 3 | 1 | California 3 | 3 | 60 | 0 |  | 3 of 60 | none |
| Notarize | Technology company |  | 3 | 1 | Colorado 3 | 0 |  | 3 | 11 | none | 3 of 11 |
| Ohio Counseling Association |  |  | 3 | 1 | Ohio 3 | 0 |  | 0 |  | none | none |
| OPORTUN, INC. |  |  | 3 | 1 | California 3 | 3 | 25 | 0 |  | 3 of 25 | none |
| OTSUKA AMERICA PHARMACEUTICAL, INC. |  |  | 3 | 1 | California 3 | 3 | 94 | 0 |  | 3 of 94 | none |
| PACIFIC LIFE INSURANCE COMPANY |  |  | 3 | 2 | California 2, Colorado 1 | 2 | 20 | 1 | 2 | 2 of 20 | 1 of 2 |
| PASO ROBLES, CITY OF |  |  | 3 | 1 | California 3 | 3 | 121 | 0 |  | 3 of 121 | none |
| PLUMBING MANUFACTURERS INTERNATIONAL |  |  | 3 | 1 | California 3 | 3 | 5256 | 0 |  | 3 of 5,256 | none |
| POWER CA ACTION |  |  | 3 | 1 | California 3 | 3 | 73 | 0 |  | 3 of 73 | none |
| Professional Educators of Iowa |  |  | 3 | 1 | Iowa 3 | 0 |  | 0 |  | none | none |
| Project Liberty LLC |  |  | 3 | 1 | California 3 | 3 | 6 | 0 |  | 3 of 6 | none |
| Public Citizen |  |  | 3 | 2 | Colorado 2, Rhode Island 1 | 0 |  | 2 | 7 | none | 2 of 7 |
| R Street Institute |  |  | 3 | 1 | Ohio 3 | 0 |  | 0 |  | none | none |
| REAL ESTATE BOARD OF NEW YORK, INC. |  |  | 3 | 1 | New York 3 | 0 |  | 0 |  | none | none |
| RI ASSOCIATION FOR JUSTICE |  |  | 3 | 1 | Rhode Island 3 | 0 |  | 0 |  | none | none |
| RIVERSIDE COUNTY SHERIFF'S DEPARTMENT |  |  | 3 | 1 | California 3 | 3 | 164 | 0 |  | 3 of 164 | none |
| ROCHE DIAGNOSTICS CORPORATION |  |  | 3 | 2 | California 2, New York 1 | 2 | 20 | 0 |  | 2 of 20 | none |
| ROYAL CARIBBEAN CRUISES LTD. DBA ROYAL CARIBBEAN GROUP |  |  | 3 | 1 | California 3 | 3 | 8 | 0 |  | 3 of 8 | none |
| SAN BERNARDINO COUNTY SHERIFF'S DEPARTMENT |  |  | 3 | 1 | California 3 | 3 | 1056 | 0 |  | 3 of 1,056 | none |
| SANTA ANA WATERSHED PROJECT AUTHORITY |  |  | 3 | 1 | California 3 | 3 | 361 | 0 |  | 3 of 361 | none |
| SANTA ANA, A CHAPTER CITY OF THE STATE OF CALIFORNIA, CITY OF |  |  | 3 | 1 | California 3 | 3 | 577 | 0 |  | 3 of 577 | none |
| Sempra and its Affiliates: San Diego Gas & Electric Company and Southern California Gas Company |  |  | 3 | 1 | California 3 | 3 | 825 | 0 |  | 3 of 825 | none |
| SIERRA CLUB |  |  | 3 | 1 | California 3 | 3 | 1887 | 0 |  | 3 of 1,887 | none |
| Six Action |  |  | 3 | 1 | Colorado 3 | 0 |  | 3 | 44 | none | 3 of 44 |
| Slingshot AI |  |  | 3 | 2 | New York 2, Colorado 1 | 0 |  | 1 | 1 | none | 1 of 1 |
| Sondermind |  |  | 3 | 1 | Colorado 3 | 0 |  | 3 | 6 | none | 3 of 6 |
| STANFORD UNIVERSITY |  |  | 3 | 1 | California 3 | 3 | 44 | 0 |  | 3 of 44 | none |
| STRYKER |  |  | 3 | 1 | California 3 | 3 | 11 | 0 |  | 3 of 11 | none |
| SURVEILLANCE TECHNOLOGY OVERSIGHT PROJECT, INC. |  |  | 3 | 1 | New York 3 | 0 |  | 0 |  | none | none |
| TEMECULA, CITY OF |  |  | 3 | 1 | California 3 | 3 | 439 | 0 |  | 3 of 439 | none |
| The Buckeye Institute |  |  | 3 | 1 | Ohio 3 | 0 |  | 0 |  | none | none |
| THE ESTEE LAUDER COMPANIES INC. |  |  | 3 | 1 | New York 3 | 0 |  | 0 |  | none | none |
| Town of Monument |  |  | 3 | 1 | Colorado 3 | 0 |  | 3 | 369 | none | 3 of 369 |
| Turo, Inc. |  |  | 3 | 1 | Kentucky 3 | 0 |  | 0 |  | none | none |
| UCB, Inc. |  |  | 3 | 2 | California 2, Colorado 1 | 2 | 58 | 1 | 37 | 2 of 58 | 1 of 37 |
| UNITED HOSPITAL ASSOCIATION |  |  | 3 | 1 | California 3 | 3 | 86 | 0 |  | 3 of 86 | none |
| UNIVERSAL HEALTH SERVICES, INC. |  |  | 3 | 1 | California 3 | 3 | 34 | 0 |  | 3 of 34 | none |
| UNIVERSITY OF TOLEDO |  |  | 3 | 1 | Ohio 3 | 0 |  | 0 |  | none | none |
| VALOR Iowa |  |  | 3 | 1 | Iowa 3 | 0 |  | 0 |  | none | none |
| VOLKSWAGEN GROUP OF AMERICA, INC. AND ITS AFFILIATED ENTITIES |  |  | 3 | 1 | California 3 | 3 | 72 | 0 |  | 3 of 72 | none |
| WA ST BUILDING & CONSTRUCTION TRADES COUNCIL |  |  | 3 | 1 | Washington 3 | 0 |  | 0 |  | none | none |
| WALNUT CREEK, CITY OF |  |  | 3 | 1 | California 3 | 3 | 394 | 0 |  | 3 of 394 | none |
| Wine Institute |  |  | 3 | 1 | California 3 | 3 | 326 | 0 |  | 3 of 326 | none |
| Writers Guild of America, West, Inc. |  |  | 3 | 1 | California 3 | 3 | 49 | 0 |  | 3 of 49 | none |
| Y COMBINATOR MANAGEMENT, LLC |  |  | 3 | 1 | California 3 | 3 | 4 | 0 |  | 3 of 4 | none |
| ZESTFINANCE, INC. D/B/A ZEST AI |  |  | 3 | 1 | California 3 | 3 | 3 | 0 |  | 3 of 3 | none |
| SPOTIFY USA, INC. |  |  | 3 | 2 | New York 2, California 1 | 1 | 2 | 0 |  | 1 of 2 | none |
| AFSCME Council 61 |  |  | 3 | 1 | Iowa 3 | 0 |  | 0 |  | none | none |
| morriganAI |  |  | 3 | 1 | Iowa 3 | 0 |  | 0 |  | none | none |
| Iowa Communications Alliance |  |  | 3 | 1 | Iowa 3 | 0 |  | 0 |  | none | none |
| Planned Parenthood Advocates of Iowa |  |  | 3 | 1 | Iowa 3 | 0 |  | 0 |  | none | none |
