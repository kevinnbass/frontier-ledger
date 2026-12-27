# Waymo in California: trips, miles and reported crashes

Table `waymo-california-trips-and-crashes` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One month of Waymo’s passenger service without a driver in California.

Note: The crashes include drives outside the passenger service, so they do not make an exact rate with the miles.

- Rows: 38
- CSV: [waymo-california-trips-and-crashes.csv](waymo-california-trips-and-crashes.csv)
- Key: `month`
- Shown on the site at: `#/analysis/driverless-car-crash-reports`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| month | string | Month, as year and number. |
| month_name | string | Month in words. |
| year | year | Year of the month. |
| trips | integer | Trips in Waymo’s passenger service without a driver in California. |
| miles | integer | Miles of that service: waiting for a trip, on the way to a rider, and with a rider. Rounded to whole miles. |
| miles_with_riders | integer | Of these, miles with a rider aboard. |
| crashes_reported | integer | Crashes of Waymo cars in California in this month with nobody at the wheel, from the federal files. They include drives outside the passenger service. |
| rule | string | Which federal reporting rule was in force. |
| url | url | The state’s file for the quarter. |

## Rows

All 38 rows.

| month | month_name | year | trips | miles | miles_with_riders | crashes_reported | rule | url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 2026-09 | September 2026 | 2026 | 1528823 | 13122060 | 6666427 | 60 | Since June 16, 2025 | https://www.cpuc.ca.gov/-/media/cpuc-website/divisions/consumer-protection-and-enforcement-division/documents/tlab/av-programs/waymo-deployment-2026q3.zip |
| 2026-08 | August 2026 | 2026 | 1287267 | 10699558 | 5511574 | 46 | Since June 16, 2025 | https://www.cpuc.ca.gov/-/media/cpuc-website/divisions/consumer-protection-and-enforcement-division/documents/tlab/av-programs/waymo-deployment-2026q3.zip |
| 2026-07 | July 2026 | 2026 | 1267193 | 9479565 | 5181443 | 51 | Since June 16, 2025 | https://www.cpuc.ca.gov/-/media/cpuc-website/divisions/consumer-protection-and-enforcement-division/documents/tlab/av-programs/waymo-deployment-2026q3.zip |
| 2026-06 | June 2026 | 2026 | 1348926 | 9023791 | 5243446 | 58 | Since June 16, 2025 | https://www.cpuc.ca.gov/-/media/cpuc-website/divisions/consumer-protection-and-enforcement-division/documents/tlab/av-programs/waymo-deployment-2026q2.zip |
| 2026-05 | May 2026 | 2026 | 1454991 | 9704968 | 5754178 | 63 | Since June 16, 2025 | https://www.cpuc.ca.gov/-/media/cpuc-website/divisions/consumer-protection-and-enforcement-division/documents/tlab/av-programs/waymo-deployment-2026q2.zip |
| 2026-04 | April 2026 | 2026 | 1416158 | 9414525 | 5582101 | 57 | Since June 16, 2025 | https://www.cpuc.ca.gov/-/media/cpuc-website/divisions/consumer-protection-and-enforcement-division/documents/tlab/av-programs/waymo-deployment-2026q2.zip |
| 2026-03 | March 2026 | 2026 | 1363067 | 9105108 | 5317404 | 65 | Since June 16, 2025 | https://www.cpuc.ca.gov/-/media/cpuc-website/divisions/consumer-protection-and-enforcement-division/documents/tlab/av-programs/waymo-deployment-2026q1.zip |
| 2026-02 | February 2026 | 2026 | 1220222 | 8191720 | 4702974 | 46 | Since June 16, 2025 | https://www.cpuc.ca.gov/-/media/cpuc-website/divisions/consumer-protection-and-enforcement-division/documents/tlab/av-programs/waymo-deployment-2026q1.zip |
| 2026-01 | January 2026 | 2026 | 1322645 | 9092739 | 5004765 | 59 | Since June 16, 2025 | https://www.cpuc.ca.gov/-/media/cpuc-website/divisions/consumer-protection-and-enforcement-division/documents/tlab/av-programs/waymo-deployment-2026q1.zip |
| 2025-12 | December 2025 | 2025 | 1257187 | 8420127 | 4763284 | 55 | Since June 16, 2025 | https://www.cpuc.ca.gov/-/media/cpuc-website/divisions/consumer-protection-and-enforcement-division/documents/tlab/av-programs/waymo-deployment-2025q4.zip |
| 2025-11 | November 2025 | 2025 | 1273473 | 8414102 | 4699512 | 66 | Since June 16, 2025 | https://www.cpuc.ca.gov/-/media/cpuc-website/divisions/consumer-protection-and-enforcement-division/documents/tlab/av-programs/waymo-deployment-2025q4.zip |
| 2025-10 | October 2025 | 2025 | 1217872 | 7902019 | 4433897 | 51 | Since June 16, 2025 | https://www.cpuc.ca.gov/-/media/cpuc-website/divisions/consumer-protection-and-enforcement-division/documents/tlab/av-programs/waymo-deployment-2025q4.zip |
| 2025-09 | September 2025 | 2025 | 1016546 | 6567951 | 3660238 | 38 | Since June 16, 2025 | https://www.cpuc.ca.gov/-/media/cpuc-website/divisions/consumer-protection-and-enforcement-division/documents/tlab/av-programs/waymo-deployment-2025q3.zip |
| 2025-08 | August 2025 | 2025 | 880643 | 5571863 | 3168500 | 35 | Since June 16, 2025 | https://www.cpuc.ca.gov/-/media/cpuc-website/divisions/consumer-protection-and-enforcement-division/documents/tlab/av-programs/waymo-deployment-2025q3.zip |
| 2025-07 | July 2025 | 2025 | 778812 | 4875510 | 2736304 | 36 | Since June 16, 2025 | https://www.cpuc.ca.gov/-/media/cpuc-website/divisions/consumer-protection-and-enforcement-division/documents/tlab/av-programs/waymo-deployment-2025q3.zip |
| 2025-06 | June 2025 | 2025 | 583262 | 3567132 | 2022646 | 32 | Both, changed June 16, 2025 | https://www.cpuc.ca.gov/-/media/cpuc-website/divisions/consumer-protection-and-enforcement-division/documents/tlab/av-programs/waymo-deployment-2025q2.zip |
| 2025-05 | May 2025 | 2025 | 875592 | 5336126 | 2968761 | 68 | Before June 16, 2025 | https://www.cpuc.ca.gov/-/media/cpuc-website/divisions/consumer-protection-and-enforcement-division/documents/tlab/av-programs/waymo-deployment-2025q2.zip |
| 2025-04 | April 2025 | 2025 | 776058 | 4784485 | 2544921 | 58 | Before June 16, 2025 | https://www.cpuc.ca.gov/-/media/cpuc-website/divisions/consumer-protection-and-enforcement-division/documents/tlab/av-programs/waymo-deployment-2025q2.zip |
| 2025-03 | March 2025 | 2025 | 708180 | 4265982 | 2257393 | 53 | Before June 16, 2025 | https://www.cpuc.ca.gov/-/media/cpuc-website/divisions/consumer-protection-and-enforcement-division/documents/tlab/av-programs/waymo-driverless-deployment-2025-q1.zip |
| 2025-02 | February 2025 | 2025 | 559569 | 3485922 | 1740555 | 45 | Before June 16, 2025 | https://www.cpuc.ca.gov/-/media/cpuc-website/divisions/consumer-protection-and-enforcement-division/documents/tlab/av-programs/waymo-driverless-deployment-2025-q1.zip |
| 2025-01 | January 2025 | 2025 | 550457 | 3481698 | 1634710 | 44 | Before June 16, 2025 | https://www.cpuc.ca.gov/-/media/cpuc-website/divisions/consumer-protection-and-enforcement-division/documents/tlab/av-programs/waymo-driverless-deployment-2025-q1.zip |
| 2024-12 | December 2024 | 2024 | 541378 | 3325573 | 1636161 | 53 | Before June 16, 2025 | https://www.cpuc.ca.gov/-/media/cpuc-website/divisions/consumer-protection-and-enforcement-division/documents/tlab/av-programs/waymo-dep-dec-2024--public_2.zip |
| 2024-11 | November 2024 | 2024 | 503634 | 3068577 | 1503880 | 47 | Before June 16, 2025 | https://www.cpuc.ca.gov/-/media/cpuc-website/divisions/consumer-protection-and-enforcement-division/documents/tlab/av-programs/waymo-dep-sep-nov-2024-public_2a.zip |
| 2024-10 | October 2024 | 2024 | 453478 | 2565470 | 1354905 | 39 | Before June 16, 2025 | https://www.cpuc.ca.gov/-/media/cpuc-website/divisions/consumer-protection-and-enforcement-division/documents/tlab/av-programs/waymo-dep-sep-nov-2024-public_2a.zip |
| 2024-09 | September 2024 | 2024 | 354124 | 2065732 | 1049453 | 33 | Before June 16, 2025 | https://www.cpuc.ca.gov/-/media/cpuc-website/divisions/consumer-protection-and-enforcement-division/documents/tlab/av-programs/waymo-dep-sep-nov-2024-public_2a.zip |
| 2024-08 | August 2024 | 2024 | 312245 | 1828841 | 897939 | 25 | Before June 16, 2025 | https://www.cpuc.ca.gov/-/media/cpuc-website/divisions/consumer-protection-and-enforcement-division/documents/tlab/av-programs/av-deployment_jun_aug_2024_public.zip |
| 2024-07 | July 2024 | 2024 | 250752 | 1439465 | 686511 | 21 | Before June 16, 2025 | https://www.cpuc.ca.gov/-/media/cpuc-website/divisions/consumer-protection-and-enforcement-division/documents/tlab/av-programs/av-deployment_jun_aug_2024_public.zip |
| 2024-06 | June 2024 | 2024 | 188847 | 1117400 | 523810 | 20 | Before June 16, 2025 | https://www.cpuc.ca.gov/-/media/cpuc-website/divisions/consumer-protection-and-enforcement-division/documents/tlab/av-programs/av-deployment_jun_aug_2024_public.zip |
| 2024-05 | May 2024 | 2024 | 143621 | 903459 | 399951 | 16 | Before June 16, 2025 | https://www.cpuc.ca.gov/-/media/cpuc-website/divisions/consumer-protection-and-enforcement-division/documents/tlab/av-programs/2024-av-deployment---0301-0531.zip |
| 2024-04 | April 2024 | 2024 | 92002 | 573172 | 257844 | 9 | Before June 16, 2025 | https://www.cpuc.ca.gov/-/media/cpuc-website/divisions/consumer-protection-and-enforcement-division/documents/tlab/av-programs/2024-av-deployment---0301-0531.zip |
| 2024-03 | March 2024 | 2024 | 83851 | 450097 | 231153 | 10 | Before June 16, 2025 | https://www.cpuc.ca.gov/-/media/cpuc-website/divisions/consumer-protection-and-enforcement-division/documents/tlab/av-programs/2024-av-deployment---0301-0531.zip |
| 2024-02 | February 2024 | 2024 | 74233 | 411307 | 205952 | 4 | Before June 16, 2025 | https://www.cpuc.ca.gov/-/media/cpuc-website/divisions/consumer-protection-and-enforcement-division/documents/tlab/av-programs/2024-av-deployment---1201-0229(1).zip |
| 2024-01 | January 2024 | 2024 | 77242 | 426808 | 206865 | 6 | Before June 16, 2025 | https://www.cpuc.ca.gov/-/media/cpuc-website/divisions/consumer-protection-and-enforcement-division/documents/tlab/av-programs/2024-av-deployment---1201-0229(1).zip |
| 2023-12 | December 2023 | 2023 | 72595 | 408560 | 196684 | 7 | Before June 16, 2025 | https://www.cpuc.ca.gov/-/media/cpuc-website/divisions/consumer-protection-and-enforcement-division/documents/tlab/av-programs/2024-av-deployment---1201-0229(1).zip |
| 2023-11 | November 2023 | 2023 | 56905 | 340180 | 152649 | 2 | Before June 16, 2025 | https://www.cpuc.ca.gov/-/media/cpuc-website/divisions/consumer-protection-and-enforcement-division/documents/tlab/av-programs/2023-av-deployment---0901-1130(2).zip |
| 2023-10 | October 2023 | 2023 | 56499 | 323473 | 155163 | 6 | Before June 16, 2025 | https://www.cpuc.ca.gov/-/media/cpuc-website/divisions/consumer-protection-and-enforcement-division/documents/tlab/av-programs/2023-av-deployment---0901-1130(2).zip |
| 2023-09 | September 2023 | 2023 | 38473 | 246832 | 105602 | 6 | Before June 16, 2025 | https://www.cpuc.ca.gov/-/media/cpuc-website/divisions/consumer-protection-and-enforcement-division/documents/tlab/av-programs/2023-av-deployment---0901-1130(2).zip |
| 2023-08 | August 2023 | 2023 | 12617 | 101313 | 36889 | 5 | Before June 16, 2025 | https://www.cpuc.ca.gov/-/media/cpuc-website/divisions/consumer-protection-and-enforcement-division/documents/tlab/av-programs/2023-av-deployment---0601-0831.zip |
