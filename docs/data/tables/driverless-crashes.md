# Reported crashes of self-driving cars

Table `driverless-crashes` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One crash that companies reported to the federal safety agency.

Note: Reports received through Nov. 16, 2026. The count does not say who was at fault. The reporting rule changed on June 16, 2025.

- Rows: 3454
- CSV: [driverless-crashes.csv](driverless-crashes.csv)
- Key: `incident_id`
- Shown on the site at: `#/analysis/driverless-car-crash-reports`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| company | driverless-crashes-by-company | company | 3454 | 0 |
| month | waymo-california-trips-and-crashes | month | 2864 | 590 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| incident_id | id | The agency’s number for the crash. The word report and a report number where the agency gave none. |
| month | string | Month of the crash, as year and number. The field for the date gives no day. |
| month_start | date | First day of that month, for sorting only. |
| month_name | string | Month in words. |
| year | year | Year of the crash. |
| company | string | Company that ran the car, by the report. For the few cars run by a school or a truck maker it is the maker of the driving system, which filed the report. Cruise stands with its owner General Motors, and a report by the staffing firm Transdev on a Waymo car stands under Waymo. |
| city | string | City as the report prints it, or by its account where the field is empty and the account names the city (two crashes). |
| state | string | State as the report prints it, or by its account where the field is empty or does not fit the city (five crashes). |
| at_the_wheel | string | Nobody at the wheel: the report names no operator, or only a remote one, and its account does not name a test driver in the seat. Operator aboard: a safety driver, an attendant or an owner. Not clear: the report says other or unknown. |
| highest_injury | string | The worst injury that a report on the crash marks: Death, Serious, Moderate, Minor, None reported or Not known. |
| crash_with | string | What the report says the car crashed with. |
| account | string | Whether the company’s account of the crash is Given, Part withheld or Withheld as business information, or there is No text. |
| system_on | string | Whether the report marks the driving system as on at any time from thirty seconds before the crash to its end. Two reports that mark it as off but say in their account that it was on stand as on. The older form did not ask. |
| reports | integer | Reports on this crash, each counted once in its newest version. |
| report_numbers | list | The agency’s numbers of these reports. |
| rule | string | Whether the report was received under the reporting rule before June 16, 2025 or since. |
| url | url | The agency’s file that holds the report. |

## Rows

First 20 of 3454 rows. The whole table is the CSV.

| incident_id | month | month_start | month_name | year | company | city | state | at_the_wheel | highest_injury | crash_with | account | system_on | reports | report_numbers | rule | url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| f40eedc64b5eedb | 2026-11 | 2026-11-01 | November 2026 | 2026 | Waymo | Atlanta | GA | Nobody at the wheel | None reported | Heavy Truck | Given | Reported on | 1 | 30270-17643 | Since June 16, 2025 | https://static.nhtsa.gov/odi/ffdd/sgo-2021-01/SGO-2021-01_Incident_Reports_ADS.csv |
| ebb573d6eb67058 | 2026-11 | 2026-11-01 | November 2026 | 2026 | Waymo | Los Angeles | CA | Nobody at the wheel | None reported | SUV | Given | Reported on | 1 | 30270-17577 | Since June 16, 2025 | https://static.nhtsa.gov/odi/ffdd/sgo-2021-01/SGO-2021-01_Incident_Reports_ADS.csv |
| ea87220df2276d3 | 2026-11 | 2026-11-01 | November 2026 | 2026 | Zoox | Phoenix | AZ | Operator aboard | None reported | SUV | Given | Reported on | 1 | 30610-17762 | Since June 16, 2025 | https://static.nhtsa.gov/odi/ffdd/sgo-2021-01/SGO-2021-01_Incident_Reports_ADS.csv |
| ea45453ed9fc66c | 2026-11 | 2026-11-01 | November 2026 | 2026 | Waymo | Redwood City | CA | Nobody at the wheel | None reported | Passenger Car | Given | Reported on | 1 | 30270-17578 | Since June 16, 2025 | https://static.nhtsa.gov/odi/ffdd/sgo-2021-01/SGO-2021-01_Incident_Reports_ADS.csv |
| e3aea0f96c74ead | 2026-11 | 2026-11-01 | November 2026 | 2026 | Waymo | Denver | CO | Operator aboard | None reported | SUV | Given | Reported off | 1 | 30270-17704 | Since June 16, 2025 | https://static.nhtsa.gov/odi/ffdd/sgo-2021-01/SGO-2021-01_Incident_Reports_ADS.csv |
| e03f4f592da2744 | 2026-11 | 2026-11-01 | November 2026 | 2026 | Waymo | San Francisco | CA | Nobody at the wheel | None reported | Pickup Truck | Given | Reported on | 1 | 30270-17547 | Since June 16, 2025 | https://static.nhtsa.gov/odi/ffdd/sgo-2021-01/SGO-2021-01_Incident_Reports_ADS.csv |
| d463f1e1d0ca142 | 2026-11 | 2026-11-01 | November 2026 | 2026 | Waymo | Phoenix | AZ | Nobody at the wheel | None reported | Heavy Truck | Given | Reported on | 1 | 30270-17799 | Since June 16, 2025 | https://static.nhtsa.gov/odi/ffdd/sgo-2021-01/SGO-2021-01_Incident_Reports_ADS.csv |
| d175bda75522fc7 | 2026-11 | 2026-11-01 | November 2026 | 2026 | Waymo | Houston | TX | Nobody at the wheel | None reported | Other | Given | Reported on | 1 | 30270-17688 | Since June 16, 2025 | https://static.nhtsa.gov/odi/ffdd/sgo-2021-01/SGO-2021-01_Incident_Reports_ADS.csv |
| c993447f9d604f8 | 2026-11 | 2026-11-01 | November 2026 | 2026 | Tesla | Houston | TX | Nobody at the wheel | None reported | Other Fixed Object | Given | Reported on | 1 | 13781-17641 | Since June 16, 2025 | https://static.nhtsa.gov/odi/ffdd/sgo-2021-01/SGO-2021-01_Incident_Reports_ADS.csv |
| c352448afa2154e | 2026-11 | 2026-11-01 | November 2026 | 2026 | Waymo | Phoenix | AZ | Nobody at the wheel | Minor | Passenger Car | Given | Reported on | 1 | 30270-17557 | Since June 16, 2025 | https://static.nhtsa.gov/odi/ffdd/sgo-2021-01/SGO-2021-01_Incident_Reports_ADS.csv |
| ba055f73e0dfe59 | 2026-11 | 2026-11-01 | November 2026 | 2026 | Waymo | Orlando | FL | Nobody at the wheel | None reported | Passenger Car | Given | Reported on | 1 | 30270-17707 | Since June 16, 2025 | https://static.nhtsa.gov/odi/ffdd/sgo-2021-01/SGO-2021-01_Incident_Reports_ADS.csv |
| b6a8f7ec50a0d4a | 2026-11 | 2026-11-01 | November 2026 | 2026 | Waymo | San Francisco | CA | Nobody at the wheel | None reported | Heavy Truck | Given | Reported on | 1 | 30270-17665 | Since June 16, 2025 | https://static.nhtsa.gov/odi/ffdd/sgo-2021-01/SGO-2021-01_Incident_Reports_ADS.csv |
| a785f6c767aecbe | 2026-11 | 2026-11-01 | November 2026 | 2026 | Zoox | Austin | TX | Nobody at the wheel | None reported | Pickup Truck | Given | Reported on | 1 | 30610-17778 | Since June 16, 2025 | https://static.nhtsa.gov/odi/ffdd/sgo-2021-01/SGO-2021-01_Incident_Reports_ADS.csv |
| 9fe622ba6d3b637 | 2026-11 | 2026-11-01 | November 2026 | 2026 | Waymo | Atlanta | GA | Nobody at the wheel | None reported | Van | Given | Reported on | 1 | 30270-17705 | Since June 16, 2025 | https://static.nhtsa.gov/odi/ffdd/sgo-2021-01/SGO-2021-01_Incident_Reports_ADS.csv |
| 9d82c503a269b3c | 2026-11 | 2026-11-01 | November 2026 | 2026 | Waymo | New Orleans | LA | Operator aboard | Moderate | Other Fixed Object | Given | Reported off | 1 | 30270-17558 | Since June 16, 2025 | https://static.nhtsa.gov/odi/ffdd/sgo-2021-01/SGO-2021-01_Incident_Reports_ADS.csv |
| 95fa4bc964b58a4 | 2026-11 | 2026-11-01 | November 2026 | 2026 | Waymo | Austin | TX | Nobody at the wheel | None reported | Passenger Car | Given | Reported on | 1 | 30270-17640 | Since June 16, 2025 | https://static.nhtsa.gov/odi/ffdd/sgo-2021-01/SGO-2021-01_Incident_Reports_ADS.csv |
| 946b86952c9f449 | 2026-11 | 2026-11-01 | November 2026 | 2026 | Waymo | Austin | TX | Nobody at the wheel | None reported | Passenger Car | Given | Reported on | 1 | 30270-17710 | Since June 16, 2025 | https://static.nhtsa.gov/odi/ffdd/sgo-2021-01/SGO-2021-01_Incident_Reports_ADS.csv |
| 8a85582b54fa4bd | 2026-11 | 2026-11-01 | November 2026 | 2026 | Waymo | Cupertino | CA | Nobody at the wheel | None reported | Other Fixed Object | Given | Reported on | 1 | 30270-17646 | Since June 16, 2025 | https://static.nhtsa.gov/odi/ffdd/sgo-2021-01/SGO-2021-01_Incident_Reports_ADS.csv |
| 8a23f581ab7f23e | 2026-11 | 2026-11-01 | November 2026 | 2026 | Waymo | Austin | TX | Nobody at the wheel | None reported | Pickup Truck | Given | Reported on | 1 | 30270-17706 | Since June 16, 2025 | https://static.nhtsa.gov/odi/ffdd/sgo-2021-01/SGO-2021-01_Incident_Reports_ADS.csv |
| 886bcaa2d4654c5 | 2026-11 | 2026-11-01 | November 2026 | 2026 | Waymo | Miami | FL | Nobody at the wheel | None reported | Passenger Car | Given | Reported on | 1 | 30270-17591 | Since June 16, 2025 | https://static.nhtsa.gov/odi/ffdd/sgo-2021-01/SGO-2021-01_Incident_Reports_ADS.csv |
