# Lobbyists named for AI companies

Table `ai-lobbyists` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One lobbyist, registrant and company, with the covered government posts as filed.

Note: One person can appear on several rows, for several firms or companies, and under several register numbers.

- Rows: 1883
- CSV: [ai-lobbyists.csv](ai-lobbyists.csv)
- Key: `entry_key`
- Shown on the site at: `#/analysis/ai-lobbyists-former-posts`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| lobbyist_id | lobbyists | lobbyist_id | 97 | 1786 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| entry_key | id | Lobbyist number, registrant number and company. |
| lobbyist_id | id | The lobbyist’s number in the register. |
| lobbyist | string | Name as filed on the latest report. |
| company | string | Company or advocacy body the row is counted for, under the stated map of names and units. |
| filer | string | Who named the lobbyist: company, unit of the company, outside firm or subcontractor. |
| registrant | string | Company or firm that filed, by its name in the register today. |
| registrant_id | id | Registrant number in the lobbying register. |
| first_quarter | string | First quarter named, from 2021 Q1. |
| last_quarter | string | Last quarter named, to 2026 Q3. |
| reports | integer | Reports in force that name the lobbyist for the company. |
| post_stated | string | yes when such a filing states a covered government position. |
| covered_position_as_filed | string | The latest covered positions stated on any filing by this registrant for this company, as filed. It includes registrations and filings before 2021. Blank leaves the person’s history open. |
| post_on_report_since_2021 | string | yes when a quarterly report for 2021 Q1 or later by this registrant for this company states a post for the person. |
| offices_named | list | Offices the word rule finds in the posts, separated by semicolons. |
| position_posted | date | Date that filing was posted. |
| position_url | url | Address of the filing that states the posts. |
| latest_filing_url | url | Address of the latest report naming the lobbyist. |

## Rows

First 20 of 1883 rows. The whole table is the CSV.

| entry_key | lobbyist_id | lobbyist | company | filer | registrant | registrant_id | first_quarter | last_quarter | reports | post_stated | covered_position_as_filed | post_on_report_since_2021 | offices_named | position_posted | position_url | latest_filing_url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 153790-401108320-anthropic | 153790 | ANTHONY CIMINO | Anthropic | company | ANTHROPIC | 401108320 | 2026 Q1 | 2026 Q3 | 3 | yes | Financial Services Committee (Aug 2007-Feb 2012) | yes | Congress | 2026-04-20 | https://lda.gov/filings/public/filing/90cc74f3-1bd5-40c1-bba0-8d6e00fbb200/print/ | https://lda.gov/filings/public/filing/d0b9f104-2212-4fcc-8304-5c978c366768/print/ |
| 153791-401108320-anthropic | 153791 | BENJAMIN MERKEL | Anthropic | company | ANTHROPIC | 401108320 | 2026 Q1 | 2026 Q3 | 3 | yes | Special Asst, President and Senate Liaison (Jan 2024 - Jan 2025); Leg Director, Sen. Murray (May 2019 - Feb 2024); Leg Asst, Sen. Murray (Mar 2015 - Apr 2019); Leg Aide, Sen. Murray (June 2012 - Feb 2015); Staff Asst, Sen. Murray (Feb 2012-June 2012) | yes | Congress; White House | 2026-04-20 | https://lda.gov/filings/public/filing/90cc74f3-1bd5-40c1-bba0-8d6e00fbb200/print/ | https://lda.gov/filings/public/filing/d0b9f104-2212-4fcc-8304-5c978c366768/print/ |
| 152656-401108320-anthropic | 152656 | BRIAN PETERS | Anthropic | company | ANTHROPIC | 401108320 | 2025 Q4 | 2026 Q3 | 4 | yes | Press Assistant, Rep. Jay Inslee (D-WA) (Dec. 2001-Oct. 2003); Legislative Assistant, Rep. Jay Inslee (D-WA) (Nov. 2003-May 2006) | yes | Congress | 2026-01-20 | https://lda.gov/filings/public/filing/f1f12efe-e53f-4396-886b-2fb674e4e22e/print/ | https://lda.gov/filings/public/filing/d0b9f104-2212-4fcc-8304-5c978c366768/print/ |
| 155735-401108320-anthropic | 155735 | BRIANNE MILLER | Anthropic | company | ANTHROPIC | 401108320 | 2026 Q3 | 2026 Q3 | 1 | yes | Staff; Sen Martinez Jan2005-Sep2007 Staff; House Rep Conf Sep2007-Dec2008 Staff; Rep Olson Jan2009-Dec2009 Staff; Rep Hastings Jan2010-Nov2011 Staff; Sen Risch Nov2011-Feb2015 Staff; US Senate Cmte on Energy&Natural Resources Feb2015-Jul2020 | yes | Congress | 2026-10-20 | https://lda.gov/filings/public/filing/d0b9f104-2212-4fcc-8304-5c978c366768/print/ | https://lda.gov/filings/public/filing/d0b9f104-2212-4fcc-8304-5c978c366768/print/ |
| 155733-401108320-anthropic | 155733 | HOLLI PANDOL | Anthropic | company | ANTHROPIC | 401108320 | 2026 Q3 | 2026 Q3 | 1 | yes | Intern; Sen Boozman Feb2011-May2011 Staff; Rep Griffin Jun2012-Jan2014 Staff; House Comm on Financial Services May2017-Jan2018 Staff; Rep Hill; Jan2015-May2017 Staff; Rep Griffin; Jul2014-Jan2015 Staff; US Securities&Exchange Comm Jan2018-Mar2021 | yes | Congress | 2026-10-20 | https://lda.gov/filings/public/filing/d0b9f104-2212-4fcc-8304-5c978c366768/print/ | https://lda.gov/filings/public/filing/d0b9f104-2212-4fcc-8304-5c978c366768/print/ |
| 151129-401108320-anthropic | 151129 | JARED KERSEY POWELL | Anthropic | company | ANTHROPIC | 401108320 | 2025 Q2 | 2026 Q3 | 6 | yes | COS, Rep.Lee(May24-Apr25)COS, Rep.McMorris Rodgers(Jan21-May24)Comm Dir, Rep.McMorris Rodgers(Jan19-Jan 21)Press Sec, Rep.McMorris Rodgers(Jun17-Dec 18)Comms Asst/Dep. Press Sec House Rep Conf(May16-Jun17) Staff Ass,Rep.McMorris Rodgers(May15-May16) | yes | Congress | 2025-08-01 | https://lda.gov/filings/public/filing/df03939f-9d1d-4d6f-8798-54d9204993d7/print/ | https://lda.gov/filings/public/filing/d0b9f104-2212-4fcc-8304-5c978c366768/print/ |
| 153792-401108320-anthropic | 153792 | JUSTIN MATURO | Anthropic | company | ANTHROPIC | 401108320 | 2026 Q1 | 2026 Q3 | 3 | yes | DepCOS RepTran(Jan25Jan26);SpAsst USDOD(May24Jan25);DepCOS RepTakano(Jun23May24);LDir RepTakano(Aug18Jun23);LAsst RepJohnson(Sep15Aug18);LAsst RepJohnson(Aug11Jun14);SAsst RepJohnson(Feb11Aug11);Int USHouseCmte(Jan10May10);Int RepEngel(Aug07Apr08) | yes |  | 2026-04-20 | https://lda.gov/filings/public/filing/90cc74f3-1bd5-40c1-bba0-8d6e00fbb200/print/ | https://lda.gov/filings/public/filing/d0b9f104-2212-4fcc-8304-5c978c366768/print/ |
| 151130-401108320-anthropic | 151130 | LEAH HARRELSON GRAHAM | Anthropic | company | ANTHROPIC | 401108320 | 2025 Q2 | 2026 Q3 | 6 | yes | Leg Affairs Specialist, U.S. Dept of Commerce (Apr 2005-Dec 2007); Deputy Associate Director, The White House (Jan 2003-Apr 2005); Assistant, The White House (Feb 2002-Jan 2003); Assistant Scheduler, Office of the House Majority Whip (2001-2002) | yes | Congress; White House; Commerce | 2025-08-01 | https://lda.gov/filings/public/filing/df03939f-9d1d-4d6f-8798-54d9204993d7/print/ | https://lda.gov/filings/public/filing/d0b9f104-2212-4fcc-8304-5c978c366768/print/ |
| 149822-401108320-anthropic | 149822 | MARY CROGHAN | Anthropic | company | ANTHROPIC | 401108320 | 2025 Q1 | 2026 Q3 | 7 | yes | Project Mgr, Office of Cabinet Affairs/White House (Mar-Dec2020); Policy Advisor, US Dept HUD (Jun 2019-Jan2021); Staff/Press Asst, Research/Press Asst, Staff, Cmte on Homeland Security (Apr2021-Aug2023); Staff, House Judiciary Cmte (Aug2023-Aug2024) | yes | Congress; White House | 2025-04-21 | https://lda.gov/filings/public/filing/1fc93141-c0f8-4174-98dd-850afbed1b12/print/ | https://lda.gov/filings/public/filing/d0b9f104-2212-4fcc-8304-5c978c366768/print/ |
| 145616-401108320-anthropic | 145616 | RACHEL APPLETON | Anthropic | company | ANTHROPIC | 401108320 | 2024 Q1 | 2025 Q4 | 8 | yes | Legislative Counsel, Rep. Derek Kilmer (2017-2018); Counsel, Senate Judiciary Committee (2018-2021); Counsel, U.S. Department of Justice Office of Legislative Affairs (2021); Chief Policy Officer, U.S. Drug Enforcement Administration (2021-2022) | no | Congress; Justice | 2024-03-19 | https://lda.gov/filings/public/filing/28913e45-e929-40d7-882d-4bad45445577/print/ | https://lda.gov/filings/public/filing/f1f12efe-e53f-4396-886b-2fb674e4e22e/print/ |
| 145627-401104982-anthropic | 145627 | AUSTIN AGRELLA | Anthropic | outside firm | AQUIA GROUP INC. | 401104982 | 2024 Q1 | 2026 Q3 | 11 | yes | Leg Dir, Rep. Will Hurd (2015-2019) Congressional Liaison, NTIA (2019-2020); Special Asst to the President and Deputy Cabinet Secretary, EEOP (2020-2021); Staff Dir for Cyber Sub, House Homeland (2021-2022); Parliamentarian, House Approps (2022-2024) | yes | Congress; White House; Commerce | 2026-10-18 | https://lda.gov/filings/public/filing/7c921e66-2c9a-4838-afc6-82fc4633c673/print/ | https://lda.gov/filings/public/filing/7c921e66-2c9a-4838-afc6-82fc4633c673/print/ |
| 153161-401104982-anthropic | 153161 | AUSTIN HIGGINBOTHAM | Anthropic | outside firm | AQUIA GROUP INC. | 401104982 | 2026 Q1 | 2026 Q3 | 3 | yes | Chief of Staff for Rep. Pat Fallon (June 2024-February 2026), Deputy Chief of Staff for Rep. Mark Alford (March 2023-June 2024), Press Secretary for Rep. Ralph Norman (May 2020-October 2021), Staff Assistant for Sen. Martha McSally (2020) | yes | Congress | 2026-10-18 | https://lda.gov/filings/public/filing/7c921e66-2c9a-4838-afc6-82fc4633c673/print/ | https://lda.gov/filings/public/filing/7c921e66-2c9a-4838-afc6-82fc4633c673/print/ |
| 142229-401104982-anthropic | 142229 | RYAN DATTILO | Anthropic | outside firm | AQUIA GROUP INC. | 401104982 | 2023 Q1 | 2026 Q3 | 15 | yes | Counsel, House Judiciary Committee, Regulatory Reform, Commercial and Antitrust Law Subcommittee (2017-2018) Senior Counsel, Senate Judiciary Committee (2018-2019) Chief Counsel for Antitrust and Bankruptcy, Senate Judiciary (2019 -2021) | yes | Congress | 2026-10-18 | https://lda.gov/filings/public/filing/7c921e66-2c9a-4838-afc6-82fc4633c673/print/ | https://lda.gov/filings/public/filing/7c921e66-2c9a-4838-afc6-82fc4633c673/print/ |
| 151193-401104982-anthropic | 151193 | SARAH ROGERS BURKE | Anthropic | outside firm | AQUIA GROUP INC. | 401104982 | 2025 Q1 | 2026 Q3 | 7 | yes | Director of Member Services House Republican Conference (2015-2018), Deputy Chief of Staff Representative Jason Smith (2018-2020), Deputy Staff Director, Energy and Commerce Majority (2020-2025) | yes | Congress | 2026-10-18 | https://lda.gov/filings/public/filing/7c921e66-2c9a-4838-afc6-82fc4633c673/print/ | https://lda.gov/filings/public/filing/7c921e66-2c9a-4838-afc6-82fc4633c673/print/ |
| 69148-401104982-anthropic | 69148 | STONEY BURKE | Anthropic | outside firm | AQUIA GROUP INC. | 401104982 | 2023 Q1 | 2026 Q3 | 15 | yes | Legislative Assistant, Rep. Chet Edwards (2006-2008) Chief of Staff, Rep. Will Hurd (2015-2018) | yes | Congress | 2026-10-18 | https://lda.gov/filings/public/filing/7c921e66-2c9a-4838-afc6-82fc4633c673/print/ | https://lda.gov/filings/public/filing/7c921e66-2c9a-4838-afc6-82fc4633c673/print/ |
| 10838-72111-anthropic | 10838 | AMY TEJRAL | Anthropic | outside firm | AVENUE SOLUTIONS | 72111 | 2026 Q1 | 2026 Q3 | 3 | yes | Legislative Director, Sen. Ben Nelson | no | Congress | 2026-01-20 | https://lda.gov/filings/public/filing/c252e4d1-6aa3-42e5-b21d-b4e6caf9c393/print/ | https://lda.gov/filings/public/filing/19b2d9ce-3a3c-4892-823a-d38a680c48a7/print/ |
| 63195-72111-anthropic | 63195 | JORDAN A LACROSSE | Anthropic | outside firm | AVENUE SOLUTIONS | 72111 | 2026 Q1 | 2026 Q3 | 3 | no |  | no |  |  |  | https://lda.gov/filings/public/filing/19b2d9ce-3a3c-4892-823a-d38a680c48a7/print/ |
| 23462-72111-anthropic | 23462 | TRACY SPICER | Anthropic | outside firm | AVENUE SOLUTIONS | 72111 | 2026 Q2 | 2026 Q2 | 1 | no |  | no |  |  |  | https://lda.gov/filings/public/filing/4ebe1bae-e70b-4df7-83d1-bd39890b565c/print/ |
| 155100-401104288-anthropic | 155100 | AMARYLLIS FOX KENNEDY | Anthropic | outside firm | BALLARD PARTNERS | 401104288 | 2026 Q3 | 2026 Q3 | 1 | yes | Clandestine Service Officer, CIA 2003-2009; Deputy Director, National Intelligence 2025-2026; OMB Program Associate Director, Intelligence & International Affairs 2025-2026; President's Intelligence Advisory Board 2025-2026. | yes | White House | 2026-10-15 | https://lda.gov/filings/public/filing/62079cf1-23ea-4988-918e-c690b0f61217/print/ | https://lda.gov/filings/public/filing/62079cf1-23ea-4988-918e-c690b0f61217/print/ |
| 65360-401104288-anthropic | 65360 | BRIAN BALLARD | Anthropic | outside firm | BALLARD PARTNERS | 401104288 | 2026 Q1 | 2026 Q3 | 3 | no |  | no |  |  |  | https://lda.gov/filings/public/filing/62079cf1-23ea-4988-918e-c690b0f61217/print/ |
