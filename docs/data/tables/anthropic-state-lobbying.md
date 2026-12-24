# Anthropic on state lobbying registers

Table `anthropic-state-lobbying` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One state whose lobbying register lists Anthropic.

Note: A registration permits lobbying and is no evidence of lobbying on any one bill. Eighteen states are the least there can be.

- Rows: 18
- CSV: [anthropic-state-lobbying.csv](anthropic-state-lobbying.csv)
- Key: `state`
- Shown on the site at: `#/analysis/anthropic-in-state-capitols`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| state | ai-companies-in-state-registers | state | 18 | 0 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| state | string | Name of the state. Fifteen further registers refused automated reading, and three offer no search by company. |
| office | string | State office that keeps the register. |
| since | date | First day on the register, where it prints one. Blank otherwise. |
| since_words | string | The same day, or the period the list covers, in words. |
| name_printed | string | Name of the company as the register prints it. |
| registered | string | Who is registered: own staff of the company, outside firms, or lobbyists whose employer the page does not show. |
| record_kind | string | What the record ties to a bill: support or neutral, monitoring, bill numbers only, no bill, or not read. |
| record_says | string | What the register or the reports say, in plain words. |
| bills_named | string | Number of bills the record names for the company. Blank where the reports could not be opened. |
| list_day | date | Day of the list this site read. |
| register_url | url | Address of the register or of its search page. |

## Rows

All 18 rows.

| state | office | since | since_words | name_printed | registered | record_kind | record_says | bills_named | list_day | register_url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| New York | Commission on Ethics and Lobbying in Government | 2025-06-12 | June 12, 2025 | Anthropic PBC | Own staff and three firms | bill numbers only | Reports name bill numbers under Direct Lobbying. They print no position. | 14 | 2026-12-23 | https://data.ny.gov/resource/t9kf-dqbc.json?contractual_client_name=Anthropic%20PBC |
| California | Secretary of State, Cal-Access | 2025-01-01 | Jan. 1, 2025 | Anthropic PBC | The company as employer, and one firm | bill numbers only | Its quarterly reports name bill numbers. They print no position. | 11 | 2026-12-23 | https://cal-access.sos.ca.gov/Lobbying/Employers/ |
| Nebraska | Clerk of the Legislature |  | in the 2026 session | Anthropic, PBC | One outside firm | support or neutral | Prints a position for each bill, as of Aug. 7, 2026: support on two, neutral on four. The list of companies is of Dec. 18, 2026. | 6 | 2026-12-18 | https://nebraskalegislature.gov/FloorDocs/Current/PDF/Lobby/activity_final_by_bill.pdf |
| Colorado | Secretary of State | 2026-04-22 | April 22, 2026 | Anthropic PBC | Own staff and one firm | monitoring | One line for one bill: Monitoring, April 1 to 7, 2026. That is before the first day on the register, which gives no reason. | 1 | 2026-12-23 | https://data.colorado.gov/resource/sche-yqzf.json?clientname=Anthropic%20PBC |
| Illinois | Secretary of State |  | in 2026 | ANTHROPIC, PBC | Own staff and four firms | no bill | Lists the company, its own lobbyists and four firms, two of them marked as ended. This file has no bill column. | 0 | 2026-12-23 | https://data.illinois.gov/resource/9xbi-x7x8.json?client_name=ANTHROPIC,%20PBC |
| Kentucky | Legislative Ethics Commission |  | by Dec. 21, 2026 | Anthropic | One outside firm | no bill | Lists the company and its lobbyists. The state’s list of bills by employer, of Oct. 20, 2026, does not name it. | 0 | 2026-12-21 | https://klec.ky.gov/Reports/Reports/AgentsByEmp.pdf |
| Louisiana | Board of Ethics | 2026-02-27 | Feb. 27, 2026 | ANTHROPIC PBC | Own staff and two other lobbyists | no bill | Lists three lobbyists. The state’s form has no field for a bill. | 0 | 2026-12-23 | https://ethics.la.gov/LobbyistListPDF.aspx |
| Maryland | State Ethics Commission | 2026-11-01 | Nov. 1, 2026 | ANTHROPIC | One outside firm | no bill | Lists the company and five lobbyists. The list has no bills. | 0 | 2026-12-23 | https://lobby-ethics.maryland.gov/public_access/current_employer_list |
| Michigan | Bureau of Elections | 2026-08-05 | Aug. 5, 2026 | Anthropic PBC | One outside firm | no bill | Lists the company and one firm. No activity report was posted. | 0 | 2026-12-23 | https://mi-boe.entellitrak.com/etk-mi-boe-prod/page.request.do?page=page.miboeLobbyPublicSearch |
| Missouri | Ethics Commission | 2025-10-27 | Oct. 27, 2025 | Anthropic PBC | Six lobbyists, employer not shown | not read | Lists six lobbyists. The detail of the reports could not be opened. |  | 2026-12-22 | https://www.mec.mo.gov/MEC/Lobbying/PrincipalInfo.aspx?MECID=P265689 |
| Ohio | Joint Legislative Ethics Committee |  | by Dec. 22, 2026 | Anthropic, PBC | Two lobbyists, employer not shown | no bill | Lists the company. The state’s bill search shows no bill for it through December 2026. | 0 | 2026-12-23 | https://www2.jlec-olig.state.oh.us/OLAC/Reports/Employers/List |
| Oklahoma | Ethics Commission | 2026-11-09 | Nov. 9, 2026 | ANTHROPIC PBC | Own staff | no bill | Lists one lobbyist. The first report was not due yet. | 0 | 2026-12-23 | https://guardian.ok.gov/PublicSite/SearchPages/LobbyDetail.aspx?OrganizationID=12610 |
| Pennsylvania | Department of State |  | in 2025 or 2026 | Anthropic PBC | Not shown on the pages opened | not read | Lists the company for 2025 and 2026 and one expense report. The report could not be opened. |  | 2026-12-23 | https://www.palobbyingservices.pa.gov/Public/wfSearch.aspx |
| Rhode Island | Department of State | 2026-10-01 | Oct. 1, 2026 | Anthropic PBC | One outside firm | no bill | Lists the company and one firm, on the subject Computer Technology. No report was posted. | 0 | 2026-12-22 | https://lobbytracker.sos.ri.gov/LobbyTrackerSearch/LobbyTrackerView?ProfileId=5015&ActivityName=&SessionYear=2026&FlowType=Profile&SessionYearId=10 |
| South Carolina | State Ethics Commission | 2026-09-21 | Sept. 21, 2026 | Anthropic PBC | Three lobbyists, employer not shown | no bill | Lists three lobbyists on the subject Artificial Intelligence. The first report was not due yet. | 0 | 2026-12-22 | https://apps.sc.gov/LobbyingActivity/PrincipalsWithLobbyistsReport.aspx |
| Tennessee | Bureau of Ethics and Campaign Finance | 2026-03-04 | March 4, 2026 | Anthropic PBC | Own staff and other lobbyists | no bill | Lists the company under Artificial Intelligence. The state’s forms have no field for a bill. | 0 | 2026-12-23 | https://ilobbysearch.app.tn.gov/ilobbysearch/search.htm |
| Texas | Ethics Commission | 2026-06-01 | June 1, 2026 | Anthropic PBC | Own staff and other lobbyists | no bill | Lists five lobbyists. The state’s form has no field for a bill. | 0 | 2026-12-22 | https://www.ethics.texas.gov/data/search/lobby/2026/2026LobbyGroupByClient.xlsx |
| Washington | Public Disclosure Commission | 2026-09-01 | September 2026 | Anthropic PBC | One lobbyist, employer not shown | no bill | One lobbyist’s October report gives the issue AI Tax and leaves the bill number empty. | 0 | 2026-12-23 | https://data.wa.gov/resource/xhn7-64im.json?employer_name=Anthropic%20PBC |
