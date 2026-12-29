# Printed records of all hearings of these committees

Table `hearing-records-2023-2025` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One hearing from 2023 through 2025 of a committee that also held one on AI or chips.

Note: Closed hearings, nominations and business meetings are left out.

- Rows: 2070
- CSV: [hearing-records-2023-2025.csv](hearing-records-2023-2025.csv)
- Key: `event_id`
- Shown on the site at: `#/analysis/what-is-missing-from-ai-hearing-records`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| event_id | id | Number of the hearing at Congress.gov. |
| date | date | Day of the hearing. |
| congress | string | Number of the Congress. |
| chamber | string | House, Senate or Joint. |
| committee | string | Committee, in short. |
| title | string | Title or subject in the calendar. |
| on_ai | string | yes if the hearing is on the list of hearings on AI or chips. |
| package | string | Number of the printed volume at govinfo.gov. Blank where none was found. |
| gpo_day | string | Day on which the Government Publishing Office took the volume in. |
| days | string | Days from the hearing to that day. |
| within_year | string | yes if within 365 days. |
| url | url | The hearing in the calendar. For the Joint Economic Committee, its printed record. |

## Rows

First 20 of 2070 rows. The whole table is the CSV.

| event_id | date | congress | chamber | committee | title | on_ai | package | gpo_day | days | within_year | url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 333501 | 2023-01-24 | 118 | Senate | Senate Judiciary | Promoting competition and protecting consumers in live entertainment. | no | CHRG-118shrg52250 | 2023-11-15 | 295 | yes | https://www.congress.gov/event/118th-congress/senate-event/333501 |
| 333521 | 2023-01-26 | 118 | Senate | Senate Foreign Relations | Countering Russian aggression, focusing on Ukraine and beyond. | no | CHRG-118shrg52759 | 2023-08-04 | 190 | yes | https://www.congress.gov/event/118th-congress/senate-event/333521 |
| 115356 | 2023-01-31 | 118 | House | House Energy and Commerce | American Energy Expansion: Strengthening Economic, Environmental, and National Security | no | CHRG-118hhrg51279 | 2024-07-25 | 541 | no | https://docs.house.gov/Committee/Calendar/ByEvent.aspx?EventID=115356 |
| 115263 | 2023-02-01 | 118 | House | House Transportation | The State of Transportation Infrastructure and Supply Chain Challenges | no | CHRG-118hhrg60063 | 2025-05-05 | 824 | no | https://docs.house.gov/Committee/Calendar/ByEvent.aspx?EventID=115263 |
| 115264 | 2023-02-01 | 118 | House | House Judiciary | The Biden Border Crisis: Part I | no | CHRG-118hhrg50918 | 2023-03-17 | 44 | yes | https://docs.house.gov/Committee/Calendar/ByEvent.aspx?EventID=115264 |
| 115266 | 2023-02-01 | 118 | House | House Oversight | Federal Pandemic Spending: A Prescription for Waste, Fraud and Abuse | no | CHRG-118hhrg50896 | 2023-03-31 | 58 | yes | https://docs.house.gov/Committee/Calendar/ByEvent.aspx?EventID=115266 |
| 115346 | 2023-02-01 | 118 | House | House Energy and Commerce | Economic Danger Zone: How America Competes To Win The Future Versus China | no | CHRG-118hhrg51706 | 2023-06-05 | 124 | yes | https://docs.house.gov/Committee/Calendar/ByEvent.aspx?EventID=115346 |
| 115347 | 2023-02-01 | 118 | House | House Energy and Commerce | Challenges and Opportunities to Investigating the Origins of Pandemics and Other Biological Events | no | CHRG-118hhrg52000 | 2024-03-04 | 397 | no | https://docs.house.gov/Committee/Calendar/ByEvent.aspx?EventID=115347 |
| 115361 | 2023-02-01 | 118 | House | House Energy and Commerce | Lives Worth Living: Addressing the Fentanyl Crisis, Protecting Critical Lifelines, and Combatting Discrimination Against Those with Disabilities | no | CHRG-118hhrg51563 | 2023-08-24 | 204 | yes | https://docs.house.gov/Committee/Calendar/ByEvent.aspx?EventID=115361 |
| 333522 | 2023-02-01 | 118 | Senate | Senate Agriculture | The 2023 Farm Bill, focusing on trade and horticulture. | no | CHRG-118shrg53637 | 2024-07-01 | 516 | no | https://www.congress.gov/event/118th-congress/senate-event/333522 |
| 115336 | 2023-02-02 | 118 | House | House Energy and Commerce | Launching into the State of the Satellite Marketplace | no | CHRG-118hhrg52102 | 2023-07-18 | 166 | yes | https://docs.house.gov/Committee/Calendar/ByEvent.aspx?EventID=115336 |
| 333547 | 2023-02-02 | 118 | Senate | Senate Energy | The Department of the Energy's implementation of the Infrastructure Investment and Jobs Act. | no | CHRG-118shrg51458 | 2024-10-24 | 630 | no | https://www.congress.gov/event/118th-congress/senate-event/333547 |
| 115276 | 2023-02-07 | 118 | House | House Transportation | FAA Reauthorization: Enhancing America’s Gold Standard in Aviation Safety | no | CHRG-118hhrg59791 | 2025-04-16 | 799 | no | https://docs.house.gov/Committee/Calendar/ByEvent.aspx?EventID=115276 |
| 115279 | 2023-02-07 | 118 | House | House Financial Services | Combatting the Economic Threat from China | no | CHRG-118hhrg52357 | 2023-09-06 | 211 | yes | https://docs.house.gov/Committee/Calendar/ByEvent.aspx?EventID=115279 |
| 115281 | 2023-02-07 | 118 | House | House Oversight | On The Front Lines of the Border Crisis: A Hearing with Chief Patrol Agents | no | CHRG-118hhrg50897 | 2023-03-31 | 52 | yes | https://docs.house.gov/Committee/Calendar/ByEvent.aspx?EventID=115281 |
| 115293 | 2023-02-07 | 118 | House | House Armed Services | The Pressing Threat of the Chinese Communist Party to U.S. National Defense | no | CHRG-118hhrg51704 | 2023-10-27 | 262 | yes | https://docs.house.gov/Committee/Calendar/ByEvent.aspx?EventID=115293 |
| 115306 | 2023-02-07 | 118 | House | House Energy and Commerce | "Unleashing American Energy, Lowering Energy Costs, and Strengthening Supply Chains" (Subcommittee on Environment, Manufacturing, and Critical Materials and Subcommittee on Energy, Climate, and Grid Security) | no | CHRG-118hhrg52299 | 2024-07-23 | 532 | no | https://docs.house.gov/Committee/Calendar/ByEvent.aspx?EventID=115306 |
| 115286 | 2023-02-08 | 118 | House | House Oversight | Protecting Speech from Government Interference and Social Media Bias, Part 1: Twitter’s Role in Suppressing the Biden Laptop Story | no | CHRG-118hhrg50898 | 2023-04-28 | 79 | yes | https://docs.house.gov/Committee/Calendar/ByEvent.aspx?EventID=115286 |
| 115288 | 2023-02-08 | 118 | House | House Financial Services | Sophistication or Discrimination: How the Accredited Investor Definition Unfairly Limits Investment Access for the Non-wealthy and the Need for Reform | no | CHRG-118hhrg52358 | 2023-09-07 | 211 | yes | https://docs.house.gov/Committee/Calendar/ByEvent.aspx?EventID=115288 |
| 115289 | 2023-02-08 | 118 | House | House Financial Services | Empowering Entrepreneurs: Removing Barriers to Capital Access for Small Businesses | no | CHRG-118hhrg52359 | 2023-09-12 | 216 | yes | https://docs.house.gov/Committee/Calendar/ByEvent.aspx?EventID=115289 |
