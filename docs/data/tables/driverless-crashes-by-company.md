# Reported crashes of self-driving cars by company

Table `driverless-crashes-by-company` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One company that ran the cars.

Note: Not a ranking of safety: miles for all companies are not in the files. The year 2026 is not complete.

- Rows: 42
- CSV: [driverless-crashes-by-company.csv](driverless-crashes-by-company.csv)
- Key: `company`
- Shown on the site at: `#/analysis/driverless-car-crash-reports`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| company | string | Company that ran the cars. For a few cars it is the maker of the driving system, which filed the report. |
| crashes | integer | Reported crashes. |
| nobody_at_the_wheel | integer | Of these, with no operator in the car. |
| crashes_2021 | integer | Crashes from July to December 2021. |
| crashes_2022 | integer | Crashes in 2022. |
| crashes_2023 | integer | Crashes in 2023. |
| crashes_2024 | integer | Crashes in 2024. |
| crashes_2025 | integer | Crashes in 2025. The reporting rule changed on June 16. |
| crashes_2026 | integer | Crashes in 2026, in reports received through Nov. 16. |
| deaths | integer | Crashes in which a report marks a death. |
| serious | integer | Crashes in which the worst injury marked is serious. |
| other_injury | integer | Crashes in which the worst injury marked is minor or moderate. |
| no_injury_reported | integer | Crashes for which the reports mark no injury. |
| injury_not_known | integer | Crashes for which the reports mark injuries as not known. Some of their accounts tell of injuries. |
| last_month | string | Month of the latest crash, as year and number. |

## Rows

All 42 rows.

| company | crashes | nobody_at_the_wheel | crashes_2021 | crashes_2022 | crashes_2023 | crashes_2024 | crashes_2025 | crashes_2026 | deaths | serious | other_injury | no_injury_reported | injury_not_known | last_month |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Waymo | 2706 | 2426 | 33 | 77 | 123 | 462 | 899 | 1112 | 3 | 11 | 235 | 2419 | 38 | 2026-11 |
| Zoox | 193 | 74 | 7 | 21 | 15 | 24 | 50 | 76 | 0 | 0 | 35 | 147 | 11 | 2026-11 |
| Cruise (General Motors) | 153 | 119 | 11 | 28 | 110 | 4 | 0 | 0 | 0 | 3 | 23 | 122 | 5 | 2024-11 |
| Avride | 94 | 0 | 0 | 0 | 1 | 1 | 18 | 74 | 0 | 0 | 15 | 79 | 0 | 2026-10 |
| Tesla | 66 | 62 | 0 | 0 | 0 | 0 | 10 | 56 | 0 | 0 | 4 | 60 | 2 | 2026-11 |
| May Mobility | 51 | 2 | 3 | 6 | 5 | 8 | 16 | 13 | 0 | 0 | 4 | 47 | 0 | 2026-10 |
| Motional | 30 | 0 | 0 | 1 | 4 | 3 | 11 | 11 | 0 | 0 | 4 | 26 | 0 | 2026-09 |
| Aurora | 26 | 0 | 0 | 1 | 3 | 11 | 5 | 6 | 0 | 0 | 1 | 25 | 0 | 2026-10 |
| Argo AI | 20 | 0 | 6 | 14 | 0 | 0 | 0 | 0 | 0 | 0 | 3 | 17 | 0 | 2022-10 |
| Nuro | 17 | 0 | 0 | 0 | 0 | 8 | 3 | 6 | 0 | 0 | 2 | 15 | 0 | 2026-10 |
| WeRide | 13 | 0 | 2 | 1 | 4 | 4 | 1 | 1 | 0 | 0 | 1 | 12 | 0 | 2026-03 |
| Beep | 12 | 0 | 1 | 2 | 3 | 2 | 3 | 1 | 0 | 0 | 0 | 12 | 0 | 2026-01 |
| Pony.ai | 7 | 0 | 1 | 3 | 2 | 1 | 0 | 0 | 0 | 0 | 0 | 7 | 0 | 2024-05 |
| Kodiak | 6 | 0 | 0 | 1 | 2 | 1 | 2 | 0 | 0 | 0 | 0 | 6 | 0 | 2025-03 |
| Mercedes-Benz | 5 | 0 | 0 | 2 | 3 | 0 | 0 | 0 | 0 | 0 | 2 | 3 | 0 | 2023-08 |
| Moia | 5 | 0 | 0 | 0 | 0 | 0 | 0 | 5 | 0 | 0 | 0 | 5 | 0 | 2026-08 |
| Volkswagen | 5 | 0 | 0 | 0 | 0 | 5 | 0 | 0 | 0 | 0 | 0 | 5 | 0 | 2024-06 |
| Gatik | 4 | 0 | 0 | 0 | 0 | 0 | 0 | 4 | 0 | 0 | 0 | 4 | 0 | 2026-09 |
| Torc | 4 | 0 | 0 | 2 | 1 | 0 | 0 | 1 | 0 | 0 | 0 | 4 | 0 | 2026-08 |
| Apollo (Baidu) | 3 | 0 | 0 | 0 | 3 | 0 | 0 | 0 | 0 | 0 | 0 | 3 | 0 | 2023-10 |
| Apple | 3 | 0 | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 3 | 0 | 2023-09 |
| PlusAI | 3 | 0 | 0 | 0 | 0 | 0 | 1 | 2 | 0 | 0 | 0 | 2 | 1 | 2026-08 |
| Stack AV | 3 | 0 | 0 | 0 | 0 | 0 | 1 | 2 | 0 | 0 | 0 | 3 | 0 | 2026-09 |
| Waabi | 3 | 0 | 0 | 0 | 0 | 0 | 0 | 3 | 0 | 0 | 1 | 2 | 0 | 2026-10 |
| EasyMile | 2 | 0 | 2 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 2 | 0 | 2021-10 |
| Ghost Autonomy | 2 | 0 | 0 | 0 | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 2 | 0 | 2024-01 |
| Nvidia | 2 | 0 | 0 | 1 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | 2 | 0 | 2025-02 |
| VinFast | 2 | 0 | 0 | 0 | 0 | 2 | 0 | 0 | 0 | 0 | 0 | 2 | 0 | 2024-09 |
| Ambarella | 1 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 2023-12 |
| AutoX | 1 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | 1 | 0 | 2025-02 |
| Bot Auto | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 1 | 0 | 2026-09 |
| Chrysler | 1 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 2022-04 |
| First Transit | 1 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 2022-08 |
| Hyundai | 1 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 2023-04 |
| Kia | 1 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 2024-04 |
| Lucid | 1 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 2023-06 |
| Navistar | 1 | 0 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 2021-11 |
| Navya | 1 | 0 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 2021-09 |
| Ohmio | 1 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 1 | 0 | 0 | 2025-08 |
| Polestar | 1 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 2022-10 |
| Robotic Research | 1 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 2023-01 |
| TuSimple | 1 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 2022-04 |
