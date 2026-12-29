# Survey of planned Texas data centers

Table `texas-grid-survey` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One number from the grid operator’s survey of planned Texas data centers.

Note: Answers of the companies, not verified by the grid operator. Totals are planned, not built. Do not add rows: bases differ. Answers taken to October 20, 2026.

- Rows: 36
- CSV: [texas-grid-survey.csv](texas-grid-survey.csv)
- Key: `number_id`
- Shown on the site at: `#/analysis/who-the-texas-data-centers-are-for`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| number_id | id | Short name of the number. |
| topic | string | Answers, Power, Customers, Jobs, Water or Owners. |
| what | string | What is counted, in this site’s words. |
| shown | string | The number as the page shows it. |
| value | number | The number alone. A share is a part of one. |
| unit | string | What the value counts: sites, megawatts, gigawatts, jobs, gallons or share. |
| base | string | What the number is a part of, or how many sites gave it. Blank where the paper gives none. |
| day | date | Day the number belongs to: first day of the survey, its deadline, the day the answers were taken, the day of the record, or the end of 2028. Blank for the others. |
| page | string | Page of the paper. |
| page_url | url | Address that opens the paper at that page. |
| read_from | string | Text, or Picture on the page for a number read by eye from a chart. |
| published | date | Day the paper was published. |
| words | string | The words of the paper. Blank for a number that stands only in a chart. |

## Rows

All 36 rows.

| number_id | topic | what | shown | value | unit | base | day | page | page_url | read_from | published | words |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| asked | Answers | Sites the survey went to | 465 | 465 | sites |  | 2026-09-14 | Page 20 | https://www.ercot.com/files/docs/2026/12/10/ERCOT-Data-Center-State-and-Community-Impact-Report-2026-.pdf#page=20 | Text | 2026-12-10 | ERCOT issued the RFI to 465 Data Center Facilities beginning September 14, 2026 |
| answered | Answers | Sites that answered | 433 | 433 | sites | 465 asked |  | Page 20 | https://www.ercot.com/files/docs/2026/12/10/ERCOT-Data-Center-State-and-Community-Impact-Report-2026-.pdf#page=20 | Text | 2026-12-10 | for a total of 433, or 93% of the facilities that were issued the RFI |
| on_time | Answers | Answers by the deadline | 417 | 417 | sites | 465 asked | 2026-10-12 | Page 20 | https://www.ercot.com/files/docs/2026/12/10/ERCOT-Data-Center-State-and-Community-Impact-Report-2026-.pdf#page=20 | Text | 2026-12-10 | the deadline of 5:00 p.m. Central Prevailing Time on October 12, 2026, 417 responses had been submitted |
| silent | Answers | Sites that did not answer, all under 75 megawatts | 32 | 32 | sites | 465 asked |  | Page 20 | https://www.ercot.com/files/docs/2026/12/10/ERCOT-Data-Center-State-and-Community-Impact-Report-2026-.pdf#page=20 | Text | 2026-12-10 | The 32 facilities (7%) that did not submit a response are all Medium Loads |
| volunteers | Answers | Smaller sites that answered though they did not have to | 17 | 17 | sites | 433 answers |  | Page 20 | https://www.ercot.com/files/docs/2026/12/10/ERCOT-Data-Center-State-and-Community-Impact-Report-2026-.pdf#page=20 | Text | 2026-12-10 | 17 facilities responded voluntarily |
| counted | Answers | Answers in the paper’s numbers | 429 | 429 | sites | 433 answers | 2026-10-20 | Page 20 | https://www.ercot.com/files/docs/2026/12/10/ERCOT-Data-Center-State-and-Community-Impact-Report-2026-.pdf#page=20 | Text | 2026-12-10 | a final dataset extracted from RIOO on October 20, which included 429 of the 433 responses received |
| smallest | Answers | Smallest site asked, in megawatts | 25 | 25 | megawatts |  |  | Page 4 | https://www.ercot.com/files/docs/2026/12/10/ERCOT-Data-Center-State-and-Community-Impact-Report-2026-.pdf#page=4 | Text | 2026-12-10 | of 25 megawatts (MW) or more that are seeking interconnection to the ERCOT grid |
| large_line | Answers | A large site starts at, in megawatts | 75 | 75 | megawatts |  |  | Page 4 | https://www.ercot.com/files/docs/2026/12/10/ERCOT-Data-Center-State-and-Community-Impact-Report-2026-.pdf#page=4 | Text | 2026-12-10 | Large Loads (projects of 75 MW or more) |
| mining | Answers | Sites that would mine digital currency, in full or in part | 22 | 22 | sites | 429 sites |  | Page 25 | https://www.ercot.com/files/docs/2026/12/10/ERCOT-Data-Center-State-and-Community-Impact-Report-2026-.pdf#page=25 | Text | 2026-12-10 | the 22 that report virtual currency mining as a full or partial function |
| power | Power | Power asked for from the grid | 177.4 gigawatts | 177.4 | gigawatts | 429 sites |  | Page 25 | https://www.ercot.com/files/docs/2026/12/10/ERCOT-Data-Center-State-and-Community-Impact-Report-2026-.pdf#page=25 | Text | 2026-12-10 | The 429 facilities in the analysis requested 177.4 GW of grid demand |
| record | Power | Most power the grid has ever carried | 91.1 gigawatts | 91.1 | gigawatts |  | 2026-07-22 | Page 4 | https://www.ercot.com/files/docs/2026/12/10/ERCOT-Data-Center-State-and-Community-Impact-Report-2026-.pdf#page=4 | Text | 2026-12-10 | the highest demand the ERCOT grid has recorded (91.1 GW, July 22, 2026) |
| by_2028 | Power | Sites that want power by the end of 2028 | 349 | 349 | sites | 429 sites | 2028-12-31 | Page 33 | https://www.ercot.com/files/docs/2026/12/10/ERCOT-Data-Center-State-and-Community-Impact-Report-2026-.pdf#page=33 | Text | 2026-12-10 | 349 facilities, accounting for about 131 GW (74%) of requested grid demand, ask to be energized by the end of 2028 |
| none | Customers | Sites without a customer | 286 | 286 | sites | 429 sites |  | Page 121 | https://www.ercot.com/files/docs/2026/12/10/ERCOT-Data-Center-State-and-Community-Impact-Report-2026-.pdf#page=121 | Text | 2026-12-10 | 286 of 429 facilities (67%), holding 61% of requested grid demand, report no end-use customer for their computing capacity |
| none_power | Customers | Power asked for by sites without a customer | 61% | 0.61 | share | 177.4 gigawatts |  | Page 121 | https://www.ercot.com/files/docs/2026/12/10/ERCOT-Data-Center-State-and-Community-Impact-Report-2026-.pdf#page=121 | Text | 2026-12-10 | 286 of 429 facilities (67%), holding 61% of requested grid demand, report no end-use customer for their computing capacity |
| part | Customers | Sites with customers for a part | 39 | 39 | sites | 429 sites |  | Page 121 | https://www.ercot.com/files/docs/2026/12/10/ERCOT-Data-Center-State-and-Community-Impact-Report-2026-.pdf#page=121 | Text | 2026-12-10 | 39 facilities (9%) have customers for part of their capacity |
| all | Customers | Sites with customers for all of it | 104 | 104 | sites | 429 sites |  | Page 121 | https://www.ercot.com/files/docs/2026/12/10/ERCOT-Data-Center-State-and-Community-Impact-Report-2026-.pdf#page=121 | Text | 2026-12-10 | 104 (24%) have customers for all of it |
| build_jobs | Jobs | Building jobs, each site at its own peak, added up | 598,000 | 598000 | jobs | 429 sites |  | Page 104 | https://www.ercot.com/files/docs/2026/12/10/ERCOT-Data-Center-State-and-Community-Impact-Report-2026-.pdf#page=104 | Text | 2026-12-10 | peak construction headcount totals about 598,000 workers |
| build_at_once | Jobs | Building jobs at one time, if every site is built on schedule | 418,000 | 418000 | jobs | 429 sites |  | Page 104 | https://www.ercot.com/files/docs/2026/12/10/ERCOT-Data-Center-State-and-Community-Impact-Report-2026-.pdf#page=104 | Text | 2026-12-10 | concurrent construction employment across all sites would peak at about 418,000 in early 2028 |
| run_jobs | Jobs | Permanent jobs once the sites run | 74,000 | 74000 | jobs | 429 sites |  | Page 104 | https://www.ercot.com/files/docs/2026/12/10/ERCOT-Data-Center-State-and-Community-Impact-Report-2026-.pdf#page=104 | Text | 2026-12-10 | permanent staffing totals about 74,000 jobs |
| build_local | Jobs | Building workers from within 30 miles | 33% | 0.33 | share | 598,000 jobs |  | Page 105 | https://www.ercot.com/files/docs/2026/12/10/ERCOT-Data-Center-State-and-Community-Impact-Report-2026-.pdf#page=105 | Text | 2026-12-10 | Respondents expect 33% of peak construction workers (about 195,000) and 41% of permanent staff (about 31,000) to live within 30 miles of the site |
| run_local | Jobs | Permanent staff from within 30 miles | 41% | 0.41 | share | 74,000 jobs |  | Page 105 | https://www.ercot.com/files/docs/2026/12/10/ERCOT-Data-Center-State-and-Community-Impact-Report-2026-.pdf#page=105 | Text | 2026-12-10 | Respondents expect 33% of peak construction workers (about 195,000) and 41% of permanent staff (about 31,000) to live within 30 miles of the site |
| run_typical_large | Jobs | Permanent jobs at the middle large site | 150 | 150 | jobs | Large sites with staff |  | Page 105 | https://www.ercot.com/files/docs/2026/12/10/ERCOT-Data-Center-State-and-Community-Impact-Report-2026-.pdf#page=105 | Picture on the page | 2026-12-10 |  |
| run_typical_small | Jobs | Permanent jobs at the middle smaller site | 30 | 30 | jobs | Smaller sites with staff |  | Page 105 | https://www.ercot.com/files/docs/2026/12/10/ERCOT-Data-Center-State-and-Community-Impact-Report-2026-.pdf#page=105 | Picture on the page | 2026-12-10 |  |
| water | Water | Water to be taken in a year, once all is built | 4.4 billion gallons | 4400000000 | gallons | 325 sites |  | Page 59 | https://www.ercot.com/files/docs/2026/12/10/ERCOT-Data-Center-State-and-Community-Impact-Report-2026-.pdf#page=59 | Text | 2026-12-10 | In total, 325 facilities expect to withdraw about 13.6 thousand acre-feet a year (4.4 billion gallons) |
| water_sites | Water | Sites that gave a number for water | 325 | 325 | sites | 429 sites |  | Page 59 | https://www.ercot.com/files/docs/2026/12/10/ERCOT-Data-Center-State-and-Community-Impact-Report-2026-.pdf#page=59 | Text | 2026-12-10 | only 325 of the 429 facilities in the data set (76%) provided a value |
| water_silent | Water | Sites that gave none | 104 | 104 | sites | 429 sites |  | Page 60 | https://www.ercot.com/files/docs/2026/12/10/ERCOT-Data-Center-State-and-Community-Impact-Report-2026-.pdf#page=60 | Text | 2026-12-10 | a quarter of facilities (104, representing about 43 GW, or 24%, of requested grid demand) give no withdrawal figure |
| water_texas | Water | Set against all the water Texas used in 2024 | 0.1% | 0.001 | share |  |  | Page 59 | https://www.ercot.com/files/docs/2026/12/10/ERCOT-Data-Center-State-and-Community-Impact-Report-2026-.pdf#page=59 | Text | 2026-12-10 | is about 0.1% of the water Texas used in 2024 |
| water_nine | Water | Sites that plan to take 100 million gallons a year or more | 9 | 9 | sites | 325 sites |  | Page 61 | https://www.ercot.com/files/docs/2026/12/10/ERCOT-Data-Center-State-and-Community-Impact-Report-2026-.pdf#page=61 | Text | 2026-12-10 | Nine facilities each plan to withdraw at least 100 million gallons a year, together about 2.9 billion gallons, or 66% of total reported withdrawal |
| water_nine_share | Water | Water those largest users take | 66% | 0.66 | share | 4.4 billion gallons |  | Page 61 | https://www.ercot.com/files/docs/2026/12/10/ERCOT-Data-Center-State-and-Community-Impact-Report-2026-.pdf#page=61 | Text | 2026-12-10 | Nine facilities each plan to withdraw at least 100 million gallons a year, together about 2.9 billion gallons, or 66% of total reported withdrawal |
| water_middle | Water | Water at the middle site in a year | 1.2 million gallons | 1200000 | gallons | 325 sites |  | Page 61 | https://www.ercot.com/files/docs/2026/12/10/ERCOT-Data-Center-State-and-Community-Impact-Report-2026-.pdf#page=61 | Text | 2026-12-10 | the median facility plans to withdraw about 1.2 million gallons |
| abroad | Owners | Sites with a foreign company among the owners, any size of stake | 24% | 0.24 | share | 429 sites |  | Page 122 | https://www.ercot.com/files/docs/2026/12/10/ERCOT-Data-Center-State-and-Community-Impact-Report-2026-.pdf#page=122 | Text | 2026-12-10 | About a quarter of facilities (24%), representing 34% of requested grid demand, report at least one entity in their direct or indirect ownership chain that is organized or headquartered outside the United States |
| abroad_power | Owners | Power asked for by sites with a foreign company among the owners | 34% | 0.34 | share | 177.4 gigawatts |  | Page 122 | https://www.ercot.com/files/docs/2026/12/10/ERCOT-Data-Center-State-and-Community-Impact-Report-2026-.pdf#page=122 | Text | 2026-12-10 | About a quarter of facilities (24%), representing 34% of requested grid demand, report at least one entity in their direct or indirect ownership chain that is organized or headquartered outside the United States |
| government | Owners | Sites with a foreign government as investor, any size of stake | 11% | 0.11 | share | 429 sites |  | Page 122 | https://www.ercot.com/files/docs/2026/12/10/ERCOT-Data-Center-State-and-Community-Impact-Report-2026-.pdf#page=122 | Text | 2026-12-10 | 11% of facilities report a foreign government investor holding or controlling a direct or indirect interest of any size |
| china | Owners | Sites where Chinese citizens hold 5% or more | 4 | 4 | sites | 429 sites |  | Page 123 | https://www.ercot.com/files/docs/2026/12/10/ERCOT-Data-Center-State-and-Community-Impact-Report-2026-.pdf#page=123 | Text | 2026-12-10 | Four facilities (0.7% of requested grid demand) report that a Chinese citizen directly or indirectly holds or controls 5% or more |
| unnamed | Owners | Sites that said yes to such a question and named nobody | 2 | 2 | sites | 429 sites |  | Page 123 | https://www.ercot.com/files/docs/2026/12/10/ERCOT-Data-Center-State-and-Community-Impact-Report-2026-.pdf#page=123 | Text | 2026-12-10 | Two other facilities answered yes to that question but did not identify any owner or country |
| changed | Owners | Sites with a new owner in 24 months, or one expected | 54% | 0.54 | share | 429 sites |  | Page 122 | https://www.ercot.com/files/docs/2026/12/10/ERCOT-Data-Center-State-and-Community-Impact-Report-2026-.pdf#page=122 | Text | 2026-12-10 | 54% of facilities, representing 64% of requested grid demand, report either a change in ownership in the past 24 months or a pending or anticipated change |
