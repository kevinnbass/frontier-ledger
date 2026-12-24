# AI companies on state lobbying registers

Table `ai-companies-in-state-registers` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One state lobbying list, with whether it shows Anthropic and other AI companies.

Note: A company can be listed later than the day of the list. Nine lists were searched for Anthropic and one other name only. The states were not picked at random.

- Rows: 33
- CSV: [ai-companies-in-state-registers.csv](ai-companies-in-state-registers.csv)
- Key: `state`
- Shown on the site at: `#/analysis/anthropic-in-state-capitols`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| state | string | Name of the state. |
| office | string | State office that keeps the register. |
| anthropic | string | listed where the register names Anthropic, else not listed. The column says not compared where the list was searched for one other name only. |
| openai | string | listed where the register names OpenAI, else not listed. The column says not compared where the list was searched for one other name only. |
| google | string | listed where the register names Google, else not listed. The column says not compared where the list was searched for one other name only. |
| meta | string | listed where the register names Meta, else not listed. The column says not compared where the list was searched for one other name only. |
| microsoft | string | listed where the register names Microsoft, else not listed. The column says not compared where the list was searched for one other name only. |
| others_found | string | Other AI companies found on the same list, or the name used to check the search. |
| compared | string | Whether all five companies were looked up, or one other name as a check. |
| age | string | reaches 2026, or ends in 2025 for lists too early to tell about 2026. |
| list_words | string | Which list it is and of which day, in words. |
| list_day | date | Day of the list this site read. |
| register_url | url | Address of the register or of its search page. |

## Rows

All 33 rows.

| state | office | anthropic | openai | google | meta | microsoft | others_found | compared | age | list_words | list_day | register_url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| California | Secretary of State, Cal-Access | listed | listed | listed | listed | listed | OpenAI, Google, Meta, Microsoft | all five companies | reaches 2026 | Read Dec. 23, 2026 | 2026-12-23 | https://cal-access.sos.ca.gov/Lobbying/Employers/ |
| Colorado | Secretary of State | listed | listed | listed | listed | listed | OpenAI, Google, Meta, Microsoft | all five companies | reaches 2026 | Read Dec. 23, 2026 | 2026-12-23 | https://data.colorado.gov/resource/sche-yqzf.json?clientname=Anthropic%20PBC |
| Illinois | Secretary of State | listed | listed | listed | listed | listed | OpenAI, Google, Meta, Microsoft | all five companies | reaches 2026 | Read Dec. 23, 2026 | 2026-12-23 | https://data.illinois.gov/resource/9xbi-x7x8.json?client_name=ANTHROPIC,%20PBC |
| Kentucky | Legislative Ethics Commission | listed | not listed | listed | listed | not listed | Google, Meta | all five companies | reaches 2026 | Read Dec. 21, 2026 | 2026-12-21 | https://klec.ky.gov/Reports/Reports/AgentsByEmp.pdf |
| Louisiana | Board of Ethics | listed | listed | listed | listed | not listed | OpenAI, Google, Meta | all five companies | reaches 2026 | Read Dec. 23, 2026 | 2026-12-23 | https://ethics.la.gov/LobbyistListPDF.aspx |
| Maryland | State Ethics Commission | listed | not listed | listed | listed | listed | Google, Meta, Microsoft | all five companies | reaches 2026 | Read Dec. 23, 2026 | 2026-12-23 | https://lobby-ethics.maryland.gov/public_access/current_employer_list |
| Michigan | Bureau of Elections | listed | listed | listed | listed | listed | OpenAI, Google, Meta, Microsoft | all five companies | reaches 2026 | Read Dec. 23, 2026 | 2026-12-23 | https://mi-boe.entellitrak.com/etk-mi-boe-prod/page.request.do?page=page.miboeLobbyPublicSearch |
| Missouri | Ethics Commission | listed | listed | listed | listed | listed | OpenAI, Google, Meta, Microsoft | all five companies | reaches 2026 | Read Dec. 22, 2026 | 2026-12-22 | https://www.mec.mo.gov/MEC/Lobbying/PrincipalInfo.aspx?MECID=P265689 |
| Nebraska | Clerk of the Legislature | listed | listed | listed | listed | listed | OpenAI, Google, Meta, Microsoft | all five companies | reaches 2026 | Read Dec. 18, 2026 | 2026-12-18 | https://nebraskalegislature.gov/FloorDocs/Current/PDF/Lobby/activity_final_by_bill.pdf |
| New York | Commission on Ethics and Lobbying in Government | listed | listed | listed | listed | listed | OpenAI, Google, Meta, Microsoft | all five companies | reaches 2026 | Read Dec. 23, 2026 | 2026-12-23 | https://data.ny.gov/resource/t9kf-dqbc.json?contractual_client_name=Anthropic%20PBC |
| Ohio | Joint Legislative Ethics Committee | listed | listed | listed | listed | listed | OpenAI, Google, Meta, Microsoft | all five companies | reaches 2026 | Read Dec. 23, 2026 | 2026-12-23 | https://www2.jlec-olig.state.oh.us/OLAC/Reports/Employers/List |
| Oklahoma | Ethics Commission | listed | not listed | listed | listed | listed | Google, Meta, Microsoft | all five companies | reaches 2026 | Read Dec. 23, 2026 | 2026-12-23 | https://guardian.ok.gov/PublicSite/SearchPages/LobbyDetail.aspx?OrganizationID=12610 |
| Pennsylvania | Department of State | listed | not listed | listed | listed | listed | Google, Meta, Microsoft | all five companies | reaches 2026 | Read Dec. 23, 2026 | 2026-12-23 | https://www.palobbyingservices.pa.gov/Public/wfSearch.aspx |
| Rhode Island | Department of State | listed | not listed | listed | listed | listed | Google, Meta, Microsoft | all five companies | reaches 2026 | Read Dec. 22, 2026 | 2026-12-22 | https://lobbytracker.sos.ri.gov/LobbyTrackerSearch/LobbyTrackerView?ProfileId=5015&ActivityName=&SessionYear=2026&FlowType=Profile&SessionYearId=10 |
| South Carolina | State Ethics Commission | listed | listed | listed | listed | listed | OpenAI, Google, Meta, Microsoft | all five companies | reaches 2026 | Read Dec. 22, 2026 | 2026-12-22 | https://apps.sc.gov/LobbyingActivity/PrincipalsWithLobbyistsReport.aspx |
| Tennessee | Bureau of Ethics and Campaign Finance | listed | listed | listed | listed | listed | OpenAI, Google, Meta, Microsoft | all five companies | reaches 2026 | Read Dec. 23, 2026 | 2026-12-23 | https://ilobbysearch.app.tn.gov/ilobbysearch/search.htm |
| Texas | Ethics Commission | listed | listed | listed | listed | listed | OpenAI, Google, Meta, Microsoft | all five companies | reaches 2026 | Read Dec. 22, 2026 | 2026-12-22 | https://www.ethics.texas.gov/data/search/lobby/2026/2026LobbyGroupByClient.xlsx |
| Washington | Public Disclosure Commission | listed | listed | listed | listed | listed | OpenAI, Google, Meta, Microsoft | all five companies | reaches 2026 | Read Dec. 23, 2026 | 2026-12-23 | https://data.wa.gov/resource/xhn7-64im.json?employer_name=Anthropic%20PBC |
| Alabama | Ethics Commission | not listed | listed | listed | listed | listed | OpenAI, Google, Meta, Microsoft | all five companies | reaches 2026 | List of Dec. 22, 2026 | 2026-12-22 | https://ethics-form.alabama.gov/entity/FileUpload2015/RegisteredLobbyist/WebDataLobbyistsPDF_2010.aspx |
| Alaska | Public Offices Commission | not listed | not compared | not compared | not compared | listed | Microsoft | one other name as a check | reaches 2026 | Report year 2026, read Dec. 22, 2026 | 2026-12-22 | https://aws.state.ak.us/ApocReports/Lobbying/LobbyistEmployerDirectory.aspx |
| District of Columbia | Board of Ethics and Government Accountability | not listed | not compared | listed | not compared | not compared | Google | one other name as a check | reaches 2026 | Read Dec. 22, 2026 | 2026-12-22 | https://efiler.bega.dc.gov/LRRSearch |
| Indiana | Lobby Registration Commission | not listed | not listed | listed | listed | listed | Google, Meta, Microsoft | all five companies | reaches 2026 | Roster of Jan. 16, 2026 | 2026-01-16 | https://www.in.gov/ilrc/files/2026-Employer-Lobbyist.pdf |
| Iowa | Iowa Legislature | not listed | listed | listed | listed | listed | OpenAI, Google, Meta, Microsoft | all five companies | reaches 2026 | Client list, read Dec. 22, 2026 | 2026-12-22 | https://www.legis.iowa.gov/lobbyist/reports/searchLobby?type=client&ga=91&session=2 |
| Kansas | Secretary of State | not listed | not listed | listed | listed | listed | Google, Meta, Microsoft | all five companies | reaches 2026 | Directory through June 29, 2026 | 2026-06-29 | https://kpdc.kansas.gov/wp-content/uploads/2026/07/Legislative-Lobbyist-Directory-By-Lobbyist.pdf |
| Maine | Ethics Commission | not listed | not compared | listed | not compared | not compared | Google | one other name as a check | reaches 2026 | Years 2025 to 2027, read Dec. 22, 2026 | 2026-12-22 | https://api.mainelobbying.com/api/advanced-search/clients?lobbyingYear=2026&name=Google |
| Montana | Commissioner of Political Practices | not listed | not compared | listed | not compared | not compared | Google | one other name as a check | reaches 2026 | Sessions 2025 to 2028, read Dec. 23, 2026 | 2026-12-23 | https://lobbyist-ext.mt.gov/LobbyistRegistration/public/searchRegistry/searchPrincipals |
| Nevada | Legislature | not listed | not listed | listed | not listed | listed | Google, Microsoft | all five companies | reaches 2026 | Clients of the 2025 and 2026 interim, read Dec. 22, 2026 | 2026-12-22 | https://www.leg.state.nv.us/Lobbyist/Report/Clients/Interim2025 |
| South Dakota | Secretary of State | not listed | not compared | listed | not compared | not compared | Google | one other name as a check | reaches 2026 | Years 2026 and 2027, read Dec. 22, 2026 | 2026-12-22 | https://sosenterprise.sd.gov/BusinessServices/Lobbyist/LobbyistSearch.aspx |
| West Virginia | Ethics Commission | not listed | not listed | listed | listed | listed | Google, Meta, Microsoft | all five companies | reaches 2026 | List of May 29, 2026 | 2026-05-29 | https://ethics.wv.gov/media/4667/download |
| Wyoming | Secretary of State | not listed | not compared | not compared | not compared | not compared | TechNet | one other name as a check | reaches 2026 | May 1, 2025 to April 30, 2026, archive copy | 2026-04-30 | https://lobbyist.wyo.gov/Lobbyist/LobbyistList.aspx |
| Connecticut | Office of State Ethics | not listed | not compared | listed | not compared | not compared | Google | one other name as a check | ends in 2025 | 2025 and 2026, data of Sept. 10, 2025 | 2025-09-10 | https://data.ct.gov/resource/4ixq-tnwe.json |
| Florida | Lobbyist Registration Office | not listed | listed | not compared | not compared | not compared | OpenAI | one other name as a check | ends in 2025 | Entries up to March 31, 2025, archive copy | 2025-03-31 | https://www.floridalobbyist.gov/reports/llob.txt |
| New Hampshire | Secretary of State | not listed | not compared | listed | not compared | not compared | Google | one other name as a check | ends in 2025 | List for 2025, through Dec. 31, 2025 | 2025-12-31 | https://www.sos.nh.gov/sites/g/files/ehbemt561/files/inline-documents/sonh/lobbyist-report-12.31.25-3.xlsx |
