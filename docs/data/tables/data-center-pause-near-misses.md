# Close cases that are not statewide pause bills

Table `data-center-pause-near-misses` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One case left out of the count.

Note: None of these is in the count of proposals.

- Rows: 20
- CSV: [data-center-pause-near-misses.csv](data-center-pause-near-misses.csv)
- Key: `row_id`
- Shown on the site at: `#/analysis/laws-that-pause-data-centers`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| row_id | id | Place and number. |
| place | string | State, or Congress. |
| item | string | Bill, draft, order or law. |
| kind | string | Why the case is no counted pause, in a few words. |
| what_it_is | string | What it would do or did. |
| why_not_counted | string | Why it is not in the count. |
| latest_day | date | Day of filing, order or last step. Blank where none was read. |
| source_url | url | Page of the bill or paper. |

## Rows

All 20 rows.

| row_id | place | item | kind | what_it_is | why_not_counted | latest_day | source_url |
| --- | --- | --- | --- | --- | --- | --- | --- |
| california-ab-12 | California | AB 12 | Bill without the pause | Says lawmakers intend to add a statewide pause later. Filed for 2027. | The text stops nothing yet. | 2026-12-07 | https://leginfo.legislature.ca.gov/faces/billNavClient.xhtml?bill_id=202720280AB12 |
| oregon-hb-3229 | Oregon | HB 3229 | Announced | Three-year pause on large data centers, announced by lawmakers elected for 2027. | The legislature’s site had not released a bill with this number. | 2026-12-17 | https://ktvz.com/news/2026/12/17/oregon-leaders-advance-three-year-data-center-moratorium-in-the-2027-legislative-season/ |
| montana-lc-1939 | Montana | LC 1939 | Draft | Draft titled “Provide for moratorium on data centers.” | A draft without a bill number. |  | https://api.legmt.gov/bills/v1/bills/findBySessionId?sessionId=3 |
| montana-lc-3859 | Montana | LC 3859 | Draft | Draft “to establish a data center moratorium.” | A draft without a bill number. |  | https://api.legmt.gov/bills/v1/bills/findBySessionId?sessionId=3 |
| montana-lc-20 | Montana | LC 20 | Draft | Draft titled “Establish large-scale data center prohibition act.” | A draft without a bill number. |  | https://api.legmt.gov/bills/v1/bills/findBySessionId?sessionId=3 |
| new-hampshire-lsr-2027-0002 | New Hampshire | LSR 2027-0002 | Draft | Draft “establishing a temporary moratorium on data centers.” | A draft without a bill number. |  | https://gc.nh.gov/lsr_search/LSR_Results.aspx |
| new-hampshire-lsr-2027-1489 | New Hampshire | LSR 2027-1489 | Draft | Draft of a ban on data centers for AI language models. | A draft without a bill number. |  | https://gc.nh.gov/lsr_search/LSR_Results.aspx |
| new-hampshire-lsr-2027-1583 | New Hampshire | LSR 2027-1583 | Draft | Draft with a ban on building data centers. | A draft without a bill number. |  | https://gc.nh.gov/lsr_search/LSR_Results.aspx |
| michigan-hb-5595-and-sb-1020 | Michigan | HB 5595 and SB 1020 | Power contracts | Would stop the state’s utility commission from approving power contracts with data centers until April 1, 2027. | It stops contracts, not building or permits. | 2026-06-04 | https://www.legislature.mi.gov/Bills/Bill?ObjectName=2026-HB-5595 |
| missouri-hb-3369 | Missouri | HB 3369 | One area | Pause in St. Louis until Aug. 28, 2027. | It covers one city. |  | https://documents.house.mo.gov/billtracking/bills261/sumpdf/HB3369I.pdf |
| kansas-sb-531 | Kansas | SB 531 | One area | Would bar new large data centers in counties with a drought emergency in the past three years. | It covers some counties. |  | https://www.kslegislature.gov/li/b2025_26/measures/sb531/ |
| maryland-sb-1000 | Maryland | SB 1000 | One area | Would keep data centers out of some development districts of Baltimore. | It covers one city. |  | https://mgaleg.maryland.gov/mgawebsite/Legislation/Details/sb1000?ys=2026RS |
| pennsylvania-hb-2496 | Pennsylvania | HB 2496 | Local choice | Would let towns pause data centers for 180 days. The House passed it 201 to 1. | It lets towns pause; it does not pause the state. |  | https://www.palegis.us/legislation/bills/2025/hb2496 |
| south-carolina-h-3742 | South Carolina | H 3742 | Rule for each site | Would bar a data center from opening until a state office certifies it. Filed for 2027. | It sets a test for each site, not a pause for all. | 2026-12-17 | https://www.scstatehouse.gov/sess127_2027-2028/bills/3742.htm |
| new-york-executive-order-62 | New York | Executive Order 62 | Governor’s order | Since July 14, 2026, holds back undecided state environmental permits for data centers of 50 megawatts or more until a study is done. | An order of the governor, not a law. | 2026-07-14 | https://www.governor.ny.gov/executive-order/no-62-establishing-temporary-moratorium-data-centers-new-york-while-state-develops |
| texas-governor’s-letters | Texas | Governor’s letters | Governor’s order | Stopped data center permits at the state environmental agency from Sept. 21, 2026; the agency resumed them in November. | An order of the governor, not a law. | 2026-09-21 | https://gov.texas.gov/ |
| oregon-governor’s-letter | Oregon | Governor’s letter | Governor’s order | Paused air and water permits for new or larger data centers until July 1, 2027. | An order of the governor, not a law. |  | https://www.kptv.com/2026/12/19/incoming-oregon-lawmakers-propose-3-year-pause-data-centers/ |
| new-york-a7389-c-of-2022 | New York | A7389-C of 2022 | Law on mining | Stopped new air permits for two years for fossil fuel power plants that feed cryptocurrency mines. Signed Nov. 22, 2022. | It covered power plants for one kind of computing, not data centers. | 2022-11-22 | https://assembly.state.ny.us/leg/?default_fld=&leg_video=&bn=A07389&term=2021&Summary=Y&Actions=Y&Memo=Y&Text=Y |
| congress-s-5658 | Congress | S. 5658 | Federal land | Would ban new data centers in national forests and on Interior Department land. | It covers federal land only. | 2026-09-30 | https://www.congress.gov/bill/119th-congress/senate-bill/5658 |
| congress-hr-9939 | Congress | H.R. 9939 | Federal land | Would ban and remove AI data centers on federal land. | It covers federal land only. | 2026-07-23 | https://www.congress.gov/bill/119th-congress/house-bill/9939 |
