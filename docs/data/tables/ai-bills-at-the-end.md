# AI bills at the end of a Congress

Table `ai-bills-at-the-end` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One AI bill or resolution of the 118th or 119th Congress, with how far it got and whether it came back.

Note: unfinished=yes marks the pending group, which can change before Congress ends. The result is the furthest step, not the last one. came_back is filled only for House and Senate bills of the 118th Congress that did not become law.

- Rows: 783
- CSV: [ai-bills-at-the-end.csv](ai-bills-at-the-end.csv)
- Key: `measure_id`
- Shown on the site at: `#/analysis/ai-bills-ending-in-january`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| sponsor_id | members | bioguide | 741 | 42 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| measure_id | id | Congress and bill, such as us-119-HR3447. |
| congress | integer | Number of the Congress. |
| bill | string | Number of the bill or resolution. |
| title | string | Title as the official status file displays it. |
| broad | string | yes for yearly defense, intelligence and spending bills and for bills with more than 40,000 words in a printed text. |
| yearly | string | yes for yearly defense, intelligence and spending bills, by title. |
| result | string | Furthest step recorded. Cleared a committee means reported or ordered reported. No committee vote is the code for neither that full committee action nor passage, even if a vote failed. |
| introduced | date | Day of introduction. |
| last_act | string | Latest action in the official status file. For a bill signed after that file was written: Signed by President. |
| last_act_day | date | Day of that action. |
| sent_to_president | date | For the bills that wait: day on which the bill was sent to the president, by the official file. Blank where the file has no such entry. |
| committee | string | First committee to which the bill was sent, or the committee that wrote it. Blank where the file names none. |
| sponsor_id | id | Bioguide identifier of the sponsor. |
| sponsor | string | Sponsor as the official file prints the name, with party, state and district. |
| sponsor_next | string | For the 119th Congress: stays, not in the next Congress, or due to become governor. By the House Clerk’s list of Dec. 17, 2026, delegates included, and the Senate’s lists. Blank for the 118th. |
| came_back | string | For H.R. and S. measures that did not become law in the 118th, a match found in the 119th by display or short title with a tenth of wording shared, or half by wording alone. |
| came_back_as | string | The bill of the 119th with the most shared wording. There can be others. |
| came_back_id | id | Congress and number of that bill. |
| shared_words | integer | Percent of wording the two first texts share: common runs of eight words over all runs of both, from a sample of one run in four. |
| library_link | string | For the same bills: yes where an official status file names a related bill in the other Congress. The Library of Congress adds these links. |
| same_title | string | H.R. and S. matches found by display or short title ignoring terminal years. |
| earlier_bill | string | For the 119th: the bill of the 118th that this one repeats, by the same rule. Blank for two bills whose first text, on another subject, was later replaced. |
| earlier_id | id | Congress and number of that bill. |
| words_in | string | Bill of the same Congress that became law or awaits a signature and whose final text holds at least half of this bill’s first wording. Blank for yearly bills. |
| words_in_id | id | Congress and number of that bill. |
| words_in_result | string | Result of that bill. |
| congress_url | url | Address of the bill on congress.gov. |
| status_file | url | Address of the official status file. |
| unfinished | string | Measures still pending in Congress in the snapshot that would lapse if unfinished at adjournment. |

## Rows

First 20 of 783 rows. The whole table is the CSV.

| measure_id | congress | bill | title | broad | yearly | result | introduced | last_act | last_act_day | sent_to_president | committee | sponsor_id | sponsor | sponsor_next | came_back | came_back_as | came_back_id | shared_words | library_link | same_title | earlier_bill | earlier_id | words_in | words_in_id | words_in_result | congress_url | status_file | unfinished |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| us-119-HR11270 | 119 | H.R. 11270 | Farm, Food, and National Security Act of 2026 | yes | no | Became law | 2026-12-09 | Signed by President. | 2026-12-23 |  | House Agriculture | T000467 | Thompson, Glenn [R-PA-15] | stays |  |  |  |  |  |  | H.R. 8467 | us-118-HR8467 |  |  |  | https://www.congress.gov/bill/119th-congress/house-bill/11270 | https://www.govinfo.gov/bulkdata/BILLSTATUS/119/hr/BILLSTATUS-119hr11270.xml | no |
| us-119-HR1520 | 119 | H.R. 1520 | Further Continuing Appropriations, Legislative Branch, Military Construction and Veterans Affairs, and Extensions Act, 2027 | yes | yes | Became law | 2025-02-24 | Became Public Law No: 119-163. | 2026-12-12 |  | House Energy and Commerce | C001039 | Cammack, Kat [R-FL-3] | stays |  |  |  |  |  |  |  |  |  |  |  | https://www.congress.gov/bill/119th-congress/house-bill/1520 | https://www.govinfo.gov/bulkdata/BILLSTATUS/119/hr/BILLSTATUS-119hr1520.xml | no |
| us-119-HR2347 | 119 | H.R. 2347 | Bipartisan American Affordability and Jobs Act of 2026 | yes | no | Became law | 2025-03-25 | Became Public Law No: 119-155. | 2026-12-03 |  | House Ways and Means | S001199 | Smucker, Lloyd [R-PA-11] | stays |  |  |  |  |  |  |  |  |  |  |  | https://www.congress.gov/bill/119th-congress/house-bill/2347 | https://www.govinfo.gov/bulkdata/BILLSTATUS/119/hr/BILLSTATUS-119hr2347.xml | no |
| us-119-S2 | 119 | S. 2 | Secure America Act | no | no | Became law | 2026-05-20 | Became Public Law No: 119-98. | 2026-06-10 |  | Senate Budget | G000359 | Graham, Lindsey [R-SC] | not in the next Congress |  |  |  |  |  |  |  |  |  |  |  | https://www.congress.gov/bill/119th-congress/senate-bill/2 | https://www.govinfo.gov/bulkdata/BILLSTATUS/119/s/BILLSTATUS-119s2.xml | no |
| us-119-S1071 | 119 | S. 1071 | National Defense Authorization Act for Fiscal Year 2026 | yes | yes | Became law | 2025-03-14 | Became Public Law No: 119-60. | 2025-12-18 |  | Senate Veterans' Affairs | C001056 | Cornyn, John [R-TX] | not in the next Congress |  |  |  |  |  |  |  |  |  |  |  | https://www.congress.gov/bill/119th-congress/senate-bill/1071 | https://www.govinfo.gov/bulkdata/BILLSTATUS/119/s/BILLSTATUS-119s1071.xml | no |
| us-119-HR1 | 119 | H.R. 1 | An act to provide for reconciliation pursuant to title II of H. Con. Res. 14. | yes | no | Became law | 2025-05-20 | Became Public Law No: 119-21. | 2025-07-04 |  | House Budget | A000375 | Arrington, Jodey C. [R-TX-19] | not in the next Congress |  |  |  |  |  |  |  |  |  |  |  | https://www.congress.gov/bill/119th-congress/house-bill/1 | https://www.govinfo.gov/bulkdata/BILLSTATUS/119/hr/BILLSTATUS-119hr1.xml | no |
| us-119-S146 | 119 | S. 146 | TAKE IT DOWN Act | no | no | Became law | 2025-01-16 | Became Public Law No: 119-12. | 2025-05-19 |  | Senate Commerce, Science, and Transportation | C001098 | Cruz, Ted [R-TX] | stays |  |  |  |  |  |  | S. 4569 | us-118-S4569 |  |  |  | https://www.congress.gov/bill/119th-congress/senate-bill/146 | https://www.govinfo.gov/bulkdata/BILLSTATUS/119/s/BILLSTATUS-119s146.xml | no |
| us-119-HR7273 | 119 | H.R. 7273 | NASA Authorization Act | yes | no | Waits for a signature | 2026-01-30 | Presented to President. | 2026-12-22 | 2026-12-22 | House Science, Space, and Technology | B001291 | Babin, Brian [R-TX-36] | stays |  |  |  |  |  |  | H.R. 8958 | us-118-HR8958 |  |  |  | https://www.congress.gov/bill/119th-congress/house-bill/7273 | https://www.govinfo.gov/bulkdata/BILLSTATUS/119/hr/BILLSTATUS-119hr7273.xml | no |
| us-119-HR8730 | 119 | H.R. 8730 | Connected Vehicle Security Act of 2026 | no | no | Waits for a signature | 2026-05-11 | Presented to President. | 2026-12-22 | 2026-12-22 | House Energy and Commerce | M001194 | Moolenaar, John R. [R-MI-2] | stays |  |  |  |  |  |  |  |  |  |  |  | https://www.congress.gov/bill/119th-congress/house-bill/8730 | https://www.govinfo.gov/bulkdata/BILLSTATUS/119/hr/BILLSTATUS-119hr8730.xml | no |
| us-119-HR9237 | 119 | H.R. 9237 | Major Richard Star Take Care of America’s Veterans Act | yes | no | Waits for a signature | 2026-06-10 | Presented to President. | 2026-12-21 | 2026-12-21 | House Veterans' Affairs | B001295 | Bost, Mike [R-IL-12] | stays |  |  |  |  |  |  |  |  |  |  |  | https://www.congress.gov/bill/119th-congress/house-bill/9237 | https://www.govinfo.gov/bulkdata/BILLSTATUS/119/hr/BILLSTATUS-119hr9237.xml | no |
| us-119-S3923 | 119 | S. 3923 | Weather Research and Forecasting Innovation Reauthorization Act of 2026 | yes | no | Waits for a signature | 2026-02-25 | Motion to reconsider laid on the table Agreed to without objection. | 2026-12-21 |  | Senate Commerce, Science, and Transportation | C001098 | Cruz, Ted [R-TX] | stays |  |  |  |  |  |  | S. 5601 | us-118-S5601 |  |  |  | https://www.congress.gov/bill/119th-congress/senate-bill/3923 | https://www.govinfo.gov/bulkdata/BILLSTATUS/119/s/BILLSTATUS-119s3923.xml | no |
| us-119-S6088 | 119 | S. 6088 | Export Controls Modernization Act of 2026 | no | no | Waits for a signature | 2026-12-20 | Presented to President. | 2026-12-21 | 2026-12-21 |  | C001095 | Cotton, Tom [R-AR] | stays |  |  |  |  |  |  |  |  |  |  |  | https://www.congress.gov/bill/119th-congress/senate-bill/6088 | https://www.govinfo.gov/bulkdata/BILLSTATUS/119/s/BILLSTATUS-119s6088.xml | no |
| us-119-HR2385 | 119 | H.R. 2385 | CREATE AI Act of 2026 | no | no | Passed one chamber | 2025-03-26 | Received in the Senate and Read twice and referred to the Committee on Commerce, Science, and Transportation. | 2026-12-15 |  | House Science, Space, and Technology | O000019 | Obernolte, Jay [R-CA-23] | stays |  |  |  |  |  |  | H.R. 5077 | us-118-HR5077 |  |  |  | https://www.congress.gov/bill/119th-congress/house-bill/2385 | https://www.govinfo.gov/bulkdata/BILLSTATUS/119/hr/BILLSTATUS-119hr2385.xml | yes |
| us-119-HR5584 | 119 | H.R. 5584 | LIFT AI Act | no | no | Passed one chamber | 2025-09-26 | Received in the Senate and Read twice and referred to the Committee on Commerce, Science, and Transportation. | 2026-12-15 |  | House Science, Space, and Technology | K000398 | Kean, Thomas H. [R-NJ-7] | not in the next Congress |  |  |  |  |  |  | H.R. 9211 | us-118-HR9211 |  |  |  | https://www.congress.gov/bill/119th-congress/house-bill/5584 | https://www.govinfo.gov/bulkdata/BILLSTATUS/119/hr/BILLSTATUS-119hr5584.xml | yes |
| us-119-S5171 | 119 | S. 5171 | Children's Artificial Intelligence Toy Safety Act of 2026 | no | no | Passed one chamber | 2026-07-29 | Held at the desk. | 2026-12-11 |  | Senate Commerce, Science, and Transportation | D000622 | Duckworth, Tammy [D-IL] | stays |  |  |  |  |  |  |  |  |  |  |  | https://www.congress.gov/bill/119th-congress/senate-bill/5171 | https://www.govinfo.gov/bulkdata/BILLSTATUS/119/s/BILLSTATUS-119s5171.xml | yes |
| us-119-HR9086 | 119 | H.R. 9086 | Foreign Service Modernization Act | no | no | Passed one chamber | 2026-06-02 | Received in the Senate and Read twice and referred to the Committee on Foreign Relations. | 2026-09-17 |  | House Foreign Affairs | L000599 | Lawler, Michael [R-NY-17] | not in the next Congress |  |  |  |  |  |  |  |  |  |  |  | https://www.congress.gov/bill/119th-congress/house-bill/9086 | https://www.govinfo.gov/bulkdata/BILLSTATUS/119/hr/BILLSTATUS-119hr9086.xml | yes |
| us-119-HR9339 | 119 | H.R. 9339 | Affordable Innovation for the Grid Act | no | no | Passed one chamber | 2026-06-18 | Received in the Senate and Read twice and referred to the Committee on Energy and Natural Resources. | 2026-09-16 |  | House Energy and Commerce | H001086 | Harshbarger, Diana [R-TN-1] | stays |  |  |  |  |  |  |  |  |  |  |  | https://www.congress.gov/bill/119th-congress/house-bill/9339 | https://www.govinfo.gov/bulkdata/BILLSTATUS/119/hr/BILLSTATUS-119hr9339.xml | yes |
| us-119-HR3633 | 119 | H.R. 3633 | Digital Asset Market Clarity Act | yes | no | Passed one chamber | 2025-05-29 | Motion by Senator Tillis to reconsider the vote by which cloture on the motion to proceed to the measure was not invoked (Record Vote No. 234) entered in Senate. | 2026-09-15 |  | House Financial Services | H001072 | Hill, J. French [R-AR-2] | stays |  |  |  |  |  |  |  |  |  |  |  | https://www.congress.gov/bill/119th-congress/house-bill/3633 | https://www.govinfo.gov/bulkdata/BILLSTATUS/119/hr/BILLSTATUS-119hr3633.xml | yes |
| us-119-HR8800 | 119 | H.R. 8800 | National Defense Authorization Act for Fiscal Year 2027 | yes | yes | Passed one chamber | 2026-05-13 | Received in the Senate. | 2026-09-14 |  | House Armed Services | R000575 | Rogers, Mike D. [R-AL-3] | stays |  |  |  |  |  |  |  |  |  |  |  | https://www.congress.gov/bill/119th-congress/house-bill/8800 | https://www.govinfo.gov/bulkdata/BILLSTATUS/119/hr/BILLSTATUS-119hr8800.xml | yes |
| us-119-HR4123 | 119 | H.R. 4123 | FIT Procurement Act | no | no | Passed one chamber | 2025-06-25 | Received in the Senate and Read twice and referred to the Committee on Homeland Security and Governmental Affairs. | 2026-07-21 |  | House Oversight and Government Reform | B001316 | Burlison, Eric [R-MO-7] | stays |  |  |  |  |  |  | H.R. 9595 | us-118-HR9595 |  |  |  | https://www.congress.gov/bill/119th-congress/house-bill/4123 | https://www.govinfo.gov/bulkdata/BILLSTATUS/119/hr/BILLSTATUS-119hr4123.xml | yes |
