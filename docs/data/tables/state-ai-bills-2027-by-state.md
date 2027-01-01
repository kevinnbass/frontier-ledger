# State AI bills for 2027 by state

Table `state-ai-bills-2027-by-state` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One state, with its bills and drafts on AI for 2027 where its list was read.

Note: Zero means this site saw no match in the list read. A blank means that the state’s list was not read; that is no zero.

- Rows: 50
- CSV: [state-ai-bills-2027-by-state.csv](state-ai-bills-2027-by-state.csv)
- Key: `state`
- Shown on the site at: `#/analysis/state-ai-bills-waiting-for-2027`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| state | string | State whose session it is. |
| first_day | date | First day of the session. |
| bills_accepted_from | date | Day from which the state takes bills for 2027, by MultiState’s calendar. Blank where it names none. |
| read | string | yes where the list of bills was read, no where none was found or opened. |
| list_read | string | Whose list was read. |
| true_to | date | Date used for this list, with earlier draft coverage noted separately. Blank if unread. |
| source_url | url | Address of the list, or of MultiState’s calendar where no list was read. |
| bills | integer | Numbered measures seen under the title rule, including resolutions. Blank if unread. |
| drafts | integer | Unnumbered draft requests seen under the title rule. Blank if unread. |
| has_bill | string | yes where bills is above zero, no where it is zero, blank where no list was read. |
| has_any | string | Whether a matching measure or request was seen. Blank if unread. |

## Rows

All 50 rows.

| state | first_day | bills_accepted_from | read | list_read | true_to | source_url | bills | drafts | has_bill | has_any |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Missouri | 2027-01-06 | 2026-12-01 | yes | the state’s own list | 2026-12-25 | https://house.mo.gov/billlist.aspx | 24 | 0 | yes | yes |
| Texas | 2027-01-12 | 2026-11-09 | yes | Open States’ copy | 2026-12-18 | https://capitol.texas.gov/ | 20 | 0 | yes | yes |
| California | 2026-12-07 |  | yes | the state’s own list | 2026-12-30 | https://downloads.leginfo.legislature.ca.gov/pubinfo_daily_Wed.zip | 19 | 0 | yes | yes |
| South Carolina | 2027-01-12 | 2026-12-10 | yes | the state’s own search | 2026-12-25 | https://www.scstatehouse.gov/query.php?search=DOC&searchtext=%22artificial%20intelligence%22&category=LEGISLATION&session=127 | 17 | 0 | yes | yes |
| Washington | 2027-01-11 | 2026-12-01 | yes | the state’s own list | 2026-12-25 | https://wslwebservices.leg.wa.gov/LegislationService.asmx/GetPreFiledLegislationInfo | 8 | 0 | yes | yes |
| New Hampshire | 2027-01-06 | 2026-09-01 | yes | the state’s own list | 2026-12-30 | https://gc.nh.gov/lsr_search/LSR_Results.aspx | 4 | 17 | yes | yes |
| Utah | 2027-01-19 | 2026-05-06 | yes | the state’s own list | 2026-12-30 | https://le.utah.gov/billlist.jsp?session=2027GS | 4 | 0 | yes | yes |
| Arizona | 2027-01-11 | 2026-11-15 | yes | the state’s own list | 2026-12-25 | https://apps.azleg.gov/BillStatus/BillOverview/85886?SessionId=131 | 3 | 0 | yes | yes |
| Nevada | 2027-02-01 | 2026-05-11 | yes | State list. Draft requests as of Dec. 18, 2026. | 2026-12-24 | https://www.leg.state.nv.us/App/NELIS/REL/84th2027/Bdrs/List | 2 | 4 | yes | yes |
| Indiana | 2027-01-11 | 2026-11-17 | yes | Open States’ copy | 2026-12-30 | https://iga.in.gov/legislative/2027/bills | 2 | 0 | yes | yes |
| Oklahoma | 2027-02-01 | 2026-11-18 | yes | Open States’ copy | 2026-12-30 | http://www.oklegislature.gov/BasicSearchForm.aspx | 2 | 0 | yes | yes |
| Virginia | 2027-01-13 | 2026-07-20 | yes | the state’s own list | 2026-12-25 | https://lis.blob.core.windows.net/lisfiles/20271/BILLS.CSV | 2 | 0 | yes | yes |
| Montana | 2027-01-04 | 2026-05-11 | yes | the state’s own list | 2026-12-25 | https://bills.legmt.gov/ | 1 | 38 | yes | yes |
| Maine | 2026-12-02 |  | yes | Open States’ copy | 2026-12-30 | https://open.pluralpolicy.com/search/?query=artificial+intelligence&state=me | 1 | 0 | yes | yes |
| North Dakota | 2027-01-05 | 2026-12-01 | yes | the state’s own list | 2026-12-30 | https://ndlegis.gov/api/assembly/70-2027/data/bills.json | 1 | 0 | yes | yes |
| Arkansas | 2027-01-11 | 2026-11-15 | yes | the state’s own list | 2026-12-30 | https://arkleg.state.ar.us/Bills/ViewBills?type=HB&ddBienniumSession=2027%2F2027R | 0 | 0 | no | no |
| Delaware | 2027-01-12 | 2026-12-17 | yes | Open States’ copy | 2026-12-30 | https://open.pluralpolicy.com/search/?query=artificial+intelligence&state=de | 0 | 0 | no | no |
| Florida | 2027-03-02 | 2026-08-01 | yes | the state’s own list | 2026-12-25 | https://www.flsenate.gov/Session/Bills/2027 | 0 | 0 | no | no |
| Iowa | 2027-01-11 | 2026-12-01 | yes | the state’s own list | 2026-12-25 | https://www.legis.iowa.gov/legislation/billTracking/prefiledBills | 0 | 0 | no | no |
| Kansas | 2027-01-11 | 2026-11-04 | yes | the state’s own list | 2026-12-29 | https://www.kslegislature.gov/b2025_26/bills/download/?apn=b2025_26/recent_docs/2027_Prefiled_Bills.pdf | 0 | 0 | no | no |
| Maryland | 2027-01-13 | 2026-11-20 | yes | the state’s own list | 2026-12-30 | https://mgaleg.maryland.gov/2027RS/misc/billsmasterlist/legislation.json | 0 | 0 | no | no |
| Oregon | 2027-01-11 | 2026-12-11 | yes | the state’s own list | 2026-12-30 | https://api.oregonlegislature.gov/odata/odataservice.svc/Measures | 0 | 0 | no | no |
| South Dakota | 2027-01-12 | 2026-12-13 | yes | the state’s own list | 2026-12-25 | https://sdlegislature.gov/api/Bills/Session/174 | 0 | 0 | no | no |
| Tennessee | 2027-01-12 | 2026-11-04 | yes | Open States’ copy | 2026-12-30 | https://open.pluralpolicy.com/search/?query=artificial+intelligence&state=tn | 0 | 0 | no | no |
| Vermont | 2027-01-06 | 2026-12-15 | yes | the state’s own list | 2026-12-30 | https://legislature.vermont.gov/bill/loadBillsReleased/2028/ | 0 | 0 | no | no |
| West Virginia | 2027-01-13 | 2026-12-14 | yes | the state’s own list | 2026-12-30 | https://www.wvlegislature.gov/Bill_Status/Bills_all_bills.cfm?year=2027&sessiontype=RS&btype=bill | 0 | 0 | no | no |
| Wyoming | 2027-01-12 | 2026-05-26 | yes | the state’s own list | 2026-12-25 | https://web.wyoleg.gov/LsoService/api/BillInformation/2027 | 0 | 0 | no | no |
| Alabama | 2027-02-02 | 2026-12-01 | no | not read |  | https://www.multistate.us/resources/2027-legislative-session-dates |  |  |  |  |
| Alaska | 2027-01-19 | 2027-01-08 | no | not read |  | https://www.multistate.us/resources/2027-legislative-session-dates |  |  |  |  |
| Colorado | 2027-01-11 | 2026-12-01 | no | not read |  | https://www.multistate.us/resources/2027-legislative-session-dates |  |  |  |  |
| Connecticut | 2027-01-06 |  | no | not read |  | https://www.multistate.us/resources/2027-legislative-session-dates |  |  |  |  |
| Georgia | 2027-01-11 | 2026-11-15 | no | not read |  | https://www.multistate.us/resources/2027-legislative-session-dates |  |  |  |  |
| Hawaii | 2027-01-20 | 2027-01-11 | no | not read |  | https://www.multistate.us/resources/2027-legislative-session-dates |  |  |  |  |
| Idaho | 2027-01-11 |  | no | not read |  | https://www.multistate.us/resources/2027-legislative-session-dates |  |  |  |  |
| Illinois | 2027-01-13 | 2026-12-03 | no | not read |  | https://www.multistate.us/resources/2027-legislative-session-dates |  |  |  |  |
| Kentucky | 2027-01-05 | 2026-09-01 | no | not read |  | https://www.multistate.us/resources/2027-legislative-session-dates |  |  |  |  |
| Louisiana | 2027-04-12 | 2027-02-04 | no | not read |  | https://www.multistate.us/resources/2027-legislative-session-dates |  |  |  |  |
| Massachusetts | 2027-01-06 |  | no | not read |  | https://www.multistate.us/resources/2027-legislative-session-dates |  |  |  |  |
| Michigan | 2027-01-13 |  | no | not read |  | https://www.multistate.us/resources/2027-legislative-session-dates |  |  |  |  |
| Minnesota | 2027-01-12 |  | no | not read |  | https://www.multistate.us/resources/2027-legislative-session-dates |  |  |  |  |
| Mississippi | 2027-01-05 | 2026-11-01 | no | not read |  | https://www.multistate.us/resources/2027-legislative-session-dates |  |  |  |  |
| Nebraska | 2027-01-06 |  | no | not read |  | https://www.multistate.us/resources/2027-legislative-session-dates |  |  |  |  |
| New Jersey | 2027-01-12 |  | no | not read |  | https://www.multistate.us/resources/2027-legislative-session-dates |  |  |  |  |
| New Mexico | 2027-01-19 | 2027-01-02 | no | not read |  | https://www.multistate.us/resources/2027-legislative-session-dates |  |  |  |  |
| New York | 2027-01-06 | 2026-11-15 | no | not read |  | https://www.multistate.us/resources/2027-legislative-session-dates |  |  |  |  |
| North Carolina | 2027-01-13 |  | no | not read |  | https://www.multistate.us/resources/2027-legislative-session-dates |  |  |  |  |
| Ohio | 2027-01-04 |  | no | not read |  | https://www.multistate.us/resources/2027-legislative-session-dates |  |  |  |  |
| Pennsylvania | 2027-01-05 | 2026-12-15 | no | not read |  | https://www.multistate.us/resources/2027-legislative-session-dates |  |  |  |  |
| Rhode Island | 2027-01-05 | 2026-11-15 | no | not read |  | https://www.multistate.us/resources/2027-legislative-session-dates |  |  |  |  |
| Wisconsin | 2027-01-04 |  | no | not read |  | https://www.multistate.us/resources/2027-legislative-session-dates |  |  |  |  |
