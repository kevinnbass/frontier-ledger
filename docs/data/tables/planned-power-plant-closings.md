# Planned closings of power units

Table `planned-power-plant-closings` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One generating unit that was due to close within two years on the federal list of November 2020, 2022 or 2024.

Note: A unit can stand on more than one list.

- Rows: 494
- CSV: [planned-power-plant-closings.csv](planned-power-plant-closings.csv)
- Key: `unit_id`
- Shown on the site at: `#/analysis/power-plants-ordered-to-stay-open`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| unit_id | id | Year of the list, plant number and unit. |
| list_month | month | Month of the list. |
| list_year | year | Year of the list. |
| plant | string | Plant as listed. |
| unit | string | Unit as listed. |
| state | string | Two-letter code of the plant’s state. |
| owner | string | Company as listed. |
| fuel | string | Coal, gas or other. |
| technology | string | Technology as listed. |
| summer_mw | number | Summer capacity in megawatts. |
| planned_closing | string | Month in which the owner planned to retire it. |
| two_years_later | string | Closed or open on the list two years later. |
| closed_month | string | Month it closed. Blank if open. |
| new_planned_closing | string | Planned month on the later list. Blank if none or closed. |
| closed_by_nov_2026 | string | Month it closed by the list of November 2026. Blank if open then. |
| federal_order | string | Yes if open and under an emergency order on Nov. 30, 2026. |
| list_url | url | Address of the federal list that names the unit. |

## Rows

First 20 of 494 rows. The whole table is the CSV.

| unit_id | list_month | list_year | plant | unit | state | owner | fuel | technology | summer_mw | planned_closing | two_years_later | closed_month | new_planned_closing | closed_by_nov_2026 | federal_order | list_url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 2024-6481-1 | 2024-11 | 2024 | Intermountain Power Project | 1 | UT | Los Angeles Department of Water & Power | Coal | Conventional Steam Coal | 900.0 | 2025-07 | closed | 2025-10 |  | 2025-10 | no | https://www.eia.gov/electricity/data/eia860m/archive/xls/november_generator2024.xlsx |
| 2024-6481-2 | 2024-11 | 2024 | Intermountain Power Project | 2 | UT | Los Angeles Department of Water & Power | Coal | Conventional Steam Coal | 900.0 | 2025-07 | closed | 2025-11 |  | 2025-11 | no | https://www.eia.gov/electricity/data/eia860m/archive/xls/november_generator2024.xlsx |
| 2024-1710-3 | 2024-11 | 2024 | J H Campbell | 3 | MI | Consumers Energy Co - (MI) | Coal | Conventional Steam Coal | 784.6 | 2025-05 | open |  | 2027-02 |  | yes | https://www.eia.gov/electricity/data/eia860m/archive/xls/november_generator2024.xlsx |
| 2024-6090-1 | 2024-11 | 2024 | Sherburne County | 1 | MN | Northern States Power Co - Minnesota | Coal | Conventional Steam Coal | 680.0 | 2025-12 | open |  | 2026-12 |  | no | https://www.eia.gov/electricity/data/eia860m/archive/xls/november_generator2024.xlsx |
| 2024-3845-2 | 2024-11 | 2024 | Transalta Centralia Generation | 2 | WA | TransAlta Centralia Gen LLC | Coal | Conventional Steam Coal | 670.0 | 2025-12 | open |  |  |  | yes | https://www.eia.gov/electricity/data/eia860m/archive/xls/november_generator2024.xlsx |
| 2024-602-2 | 2024-11 | 2024 | Brandon Shores | 2 | MD | Brandon Shores LLC | Coal | Conventional Steam Coal | 638.0 | 2025-06 | open |  | 2029-06 |  | no | https://www.eia.gov/electricity/data/eia860m/archive/xls/november_generator2024.xlsx |
| 2024-602-1 | 2024-11 | 2024 | Brandon Shores | 1 | MD | Brandon Shores LLC | Coal | Conventional Steam Coal | 635.0 | 2025-06 | open |  | 2029-06 |  | no | https://www.eia.gov/electricity/data/eia860m/archive/xls/november_generator2024.xlsx |
| 2024-6155-1 | 2024-11 | 2024 | Rush Island | 1 | MO | Union Electric Co - (MO) | Coal | Conventional Steam Coal | 589.0 | 2025-12 | closed | 2024-10 |  | 2024-10 | no | https://www.eia.gov/electricity/data/eia860m/archive/xls/november_generator2024.xlsx |
| 2024-6155-2 | 2024-11 | 2024 | Rush Island | 2 | MO | Union Electric Co - (MO) | Coal | Conventional Steam Coal | 589.0 | 2025-12 | closed | 2024-10 |  | 2024-10 | no | https://www.eia.gov/electricity/data/eia860m/archive/xls/november_generator2024.xlsx |
| 2024-889-2 | 2024-11 | 2024 | Baldwin Energy Complex | 2 | IL | Dynegy Midwest Generation Inc | Coal | Conventional Steam Coal | 581.0 | 2025-12 | open |  | 2027-12 |  | no | https://www.eia.gov/electricity/data/eia860m/archive/xls/november_generator2024.xlsx |
| 2024-889-1 | 2024-11 | 2024 | Baldwin Energy Complex | 1 | IL | Dynegy Midwest Generation Inc | Coal | Conventional Steam Coal | 576.0 | 2025-12 | open |  | 2027-12 |  | no | https://www.eia.gov/electricity/data/eia860m/archive/xls/november_generator2024.xlsx |
| 2024-8023-2 | 2024-11 | 2024 | Columbia (WI) | 2 | WI | Wisconsin Power & Light Co | Coal | Conventional Steam Coal | 561.8 | 2026-06 | open |  | 2029-12 |  | no | https://www.eia.gov/electricity/data/eia860m/archive/xls/november_generator2024.xlsx |
| 2024-8023-1 | 2024-11 | 2024 | Columbia (WI) | 1 | WI | Wisconsin Power & Light Co | Coal | Conventional Steam Coal | 556.2 | 2026-06 | open |  | 2029-12 |  | no | https://www.eia.gov/electricity/data/eia860m/archive/xls/november_generator2024.xlsx |
| 2024-165-2 | 2024-11 | 2024 | GREC | 2 | OK | Grand River Dam Authority | Coal | Conventional Steam Coal | 492.5 | 2026-04 | open |  |  |  | no | https://www.eia.gov/electricity/data/eia860m/archive/xls/november_generator2024.xlsx |
| 2024-564-1 | 2024-11 | 2024 | Stanton Energy Center | 1 | FL | Orlando Utilities Comm | Coal | Conventional Steam Coal | 453.4 | 2025-12 | open |  |  |  | yes | https://www.eia.gov/electricity/data/eia860m/archive/xls/november_generator2024.xlsx |
| 2024-6021-1 | 2024-11 | 2024 | Craig (CO) | 1 | CO | Tri-State G & T Assn, Inc | Coal | Conventional Steam Coal | 427.0 | 2025-12 | open |  | 2026-12 |  | yes | https://www.eia.gov/electricity/data/eia860m/archive/xls/november_generator2024.xlsx |
| 2024-6085-17 | 2024-11 | 2024 | R M Schahfer | 17 | IN | Northern Indiana Pub Serv Co | Coal | Conventional Steam Coal | 361.0 | 2025-12 | open |  | 2027-03 |  | yes | https://www.eia.gov/electricity/data/eia860m/archive/xls/november_generator2024.xlsx |
| 2024-6085-18 | 2024-11 | 2024 | R M Schahfer | 18 | IN | Northern Indiana Pub Serv Co | Coal | Conventional Steam Coal | 361.0 | 2025-12 | open |  | 2027-03 |  | yes | https://www.eia.gov/electricity/data/eia860m/archive/xls/november_generator2024.xlsx |
| 2024-1710-2 | 2024-11 | 2024 | J H Campbell | 2 | MI | Consumers Energy Co - (MI) | Coal | Conventional Steam Coal | 355.5 | 2025-05 | open |  | 2027-02 |  | yes | https://www.eia.gov/electricity/data/eia860m/archive/xls/november_generator2024.xlsx |
| 2024-470-2 | 2024-11 | 2024 | Comanche (CO) | 2 | CO | Public Service Co of Colorado | Coal | Conventional Steam Coal | 335.0 | 2025-12 | open |  | 2027-12 |  | no | https://www.eia.gov/electricity/data/eia860m/archive/xls/november_generator2024.xlsx |
