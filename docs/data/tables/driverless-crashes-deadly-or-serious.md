# Deadly and serious crashes of self-driving cars

Table `driverless-crashes-deadly-or-serious` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One crash in which a report marks a death or a serious injury.

Note: The accounts are the companies’ own, shortened by this site. They do not settle fault.

- Rows: 17
- CSV: [driverless-crashes-deadly-or-serious.csv](driverless-crashes-deadly-or-serious.csv)
- Key: `incident_id`
- Shown on the site at: `#/analysis/driverless-car-crash-reports`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| incident_id | driverless-crashes | incident_id | 17 | 0 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| incident_id | id | The agency’s number for the crash. |
| month | string | Month of the crash, as year and number. |
| month_name | string | Month in words. |
| company | string | Company that ran the car. |
| city | string | City as the report prints it. |
| state | string | State where the crash happened, in two letters. |
| at_the_wheel | string | Whether an operator was in the car. |
| highest_injury | string | Death or Serious, as the report marks it. |
| crash_with | string | What the report says the car crashed with. |
| report | id | The agency’s number of the report that was read. |
| account_in_short | string | The company’s own account, shortened by this site. |
| words | string | Words of that account, exactly as printed. |
| url | url | The agency’s file that holds the report. |

## Rows

All 17 rows.

| incident_id | month | month_name | company | city | state | at_the_wheel | highest_injury | crash_with | report | account_in_short | words | url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| e078c9b59c28f01 | 2026-10 | October 2026 | Waymo | Los Angeles | CA | Nobody at the wheel | Serious | Van | 30270-17524 | A van at high speed hit cars that had stopped for a red light, the Waymo among them. The Waymo’s passenger was hurt. | While the Waymo AV was stopped, a van traveling at a high rate of speed | https://static.nhtsa.gov/odi/ffdd/sgo-2021-01/SGO-2021-01_Incident_Reports_ADS.csv |
| 385a076b4d058e4 | 2026-10 | October 2026 | Waymo | Atlanta | GA | Nobody at the wheel | Serious | Passenger Car | 30270-17066 | A car at high speed hit an SUV, crossed the road and hit the Waymo car, which had stopped. | made contact with the front left side of the stationary Waymo AV | https://static.nhtsa.gov/odi/ffdd/sgo-2021-01/SGO-2021-01_Incident_Reports_ADS.csv |
| 481f1cfc5a1ddc7 | 2026-09 | September 2026 | Waymo | Los Angeles | CA | Nobody at the wheel | Serious | SUV | 30270-16670 | An SUV at high speed came across three lanes against the traffic and hit the front of the Waymo car. | the front of the SUV made contact with the front of the Waymo AV | https://static.nhtsa.gov/odi/ffdd/sgo-2021-01/SGO-2021-01_Incident_Reports_ADS.csv |
| c672fc89ae79262 | 2026-08 | August 2026 | Waymo | Dallas | TX | Nobody at the wheel | Death | Pedestrian | 30270-16196 | An SUV struck a person walking in the road. The person was thrown toward the slowing Waymo car, touched its rear, and died. | sending the pedestrian towards the Waymo AV | https://static.nhtsa.gov/odi/ffdd/sgo-2021-01/SGO-2021-01_Incident_Reports_ADS.csv |
| b9153c5a7a7fdb1 | 2026-07 | July 2026 | Waymo | Los Angeles | CA | Nobody at the wheel | Serious | Passenger Car | 30270-16028 | A car hit a person walking, crossed the center line and hit the Waymo car. | crossing the double yellow lines into the Waymo AV's lane of travel | https://static.nhtsa.gov/odi/ffdd/sgo-2021-01/SGO-2021-01_Incident_Reports_ADS.csv |
| 89c55f182f86381 | 2026-07 | July 2026 | Waymo | Las Vegas | NV | Nobody at the wheel | Serious | SUV | 30270-15896 | An SUV came from behind and hit the slowing Waymo car, then a pole, then the Waymo again. | approached the Waymo AV from the rear | https://static.nhtsa.gov/odi/ffdd/sgo-2021-01/SGO-2021-01_Incident_Reports_ADS.csv |
| 2140da872383b98 | 2026-07 | July 2026 | Waymo | Miami Beach | FL | Nobody at the wheel | Serious | Cyclist | 30270-15830 | A car making a U-turn hit a cyclist. The bicycle was thrown into the front of the stopped Waymo car. | making contact with the front of the stationary Waymo AV | https://static.nhtsa.gov/odi/ffdd/sgo-2021-01/SGO-2021-01_Incident_Reports_ADS.csv |
| 67f6b0e8a344f89 | 2026-06 | June 2026 | Waymo | Scottsdale | AZ | Nobody at the wheel | Serious | SUV | 30270-15547 | An SUV at high speed hit the Waymo car, which had stopped for a red light. | approached the Waymo AV from behind | https://static.nhtsa.gov/odi/ffdd/sgo-2021-01/SGO-2021-01_Incident_Reports_ADS.csv |
| 70abfcb8e8eb9e0 | 2025-09 | September 2025 | Waymo | Tempe | AZ | Nobody at the wheel | Death | Motorcycle | 30270-11713 | The Waymo car was slowing to turn. A motorcycle hit it from behind. A passing car then struck the rider, who died. | the front of the motorcycle made contact with the rear left corner of the Waymo AV | https://static.nhtsa.gov/odi/ffdd/sgo-2021-01/SGO-2021-01_Incident_Reports_ADS.csv |
| ee8bc049ffeaa52 | 2025-02 | February 2025 | Waymo | Phoenix | AZ | Nobody at the wheel | Serious | Passenger Car | 30270-10112 | An SUV left the road, hit a street light and came back into the path of the Waymo car. | in the Waymo AV's path of travel | https://static.nhtsa.gov/odi/ffdd/sgo-2021-01/Archive-2021-2025/SGO-2021-01_Incident_Reports_ADS.csv |
| 4409b059e33b146 | 2025-01 | January 2025 | Waymo | San Francisco | CA | Nobody at the wheel | Death | Passenger Car | 30270-9724 | The Waymo car had stopped in traffic. An SUV hit the car behind it, which was pushed into the Waymo. A person in one of the vehicles died. | an SUV approached from behind at an extreme rate of speed | https://static.nhtsa.gov/odi/ffdd/sgo-2021-01/Archive-2021-2025/SGO-2021-01_Incident_Reports_ADS.csv |
| 2abc9b4faef00d9 | 2024-10 | October 2024 | Waymo | San Francisco | CA | Nobody at the wheel | Serious | SUV | 30270-8968 | A car crossed the center line and hit an SUV, which was pushed into the stopped Waymo car. | crossed the double yellow line and made contact with an SUV | https://static.nhtsa.gov/odi/ffdd/sgo-2021-01/Archive-2021-2025/SGO-2021-01_Incident_Reports_ADS.csv |
| 7b74a49eb5027b6 | 2024-05 | May 2024 | Waymo | Los Angeles | CA | Operator aboard | Serious | Passenger Car | 30270-7681 | A car at high speed came from behind and hit the rear corner of the Waymo car. A test driver was aboard. | approached the Waymo AV from behind | https://static.nhtsa.gov/odi/ffdd/sgo-2021-01/Archive-2021-2025/SGO-2021-01_Incident_Reports_ADS.csv |
| 2c723ba2d4b98e0 | 2023-11 | November 2023 | Waymo | San Francisco | CA | Nobody at the wheel | Serious | Passenger Car | 30270-6579 | A car ran a red light and hit the Waymo car and another car. It then struck people on the sidewalk. | ran the red light | https://static.nhtsa.gov/odi/ffdd/sgo-2021-01/Archive-2021-2025/SGO-2021-01_Incident_Reports_ADS.csv |
| 8cb088f47f347b4 | 2023-10 | October 2023 | Cruise (General Motors) | San Francisco | CA | Nobody at the wheel | Serious | Pedestrian | 30412-6395 | Another car hit a person in the crosswalk and threw the person in front of the Cruise car. The Cruise hit the person, then pulled the person forward. | pulling the individual forward, rather than remaining stationary | https://static.nhtsa.gov/odi/ffdd/sgo-2021-01/Archive-2021-2025/SGO-2021-01_Incident_Reports_ADS.csv |
| d8658d11ce22465 | 2023-08 | August 2023 | Cruise (General Motors) | San Francisco | CA | Nobody at the wheel | Serious | First Responder Vehicle | 30412-6144 | A fire truck with its emergency lights on hit the Cruise car, which was crossing on a green light. | a fire truck with emergency lights traveling southbound | https://static.nhtsa.gov/odi/ffdd/sgo-2021-01/Archive-2021-2025/SGO-2021-01_Incident_Reports_ADS.csv |
| 71233f2d25b765e | 2022-03 | March 2022 | Cruise (General Motors) | San Francisco | CA | Operator aboard | Serious | Cyclist | 30412-2588 | The Cruise car braked while going downhill. A cyclist behind it hit its rear window. | the cyclist made contact with the rear window of the Cruise AV | https://static.nhtsa.gov/odi/ffdd/sgo-2021-01/Archive-2021-2025/SGO-2021-01_Incident_Reports_ADS.csv |
