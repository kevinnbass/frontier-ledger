# Planned closings by list

Table `planned-closings-by-list` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One federal list and one fuel: units due to close within two years and how many did.

Note: The rows for all fuels repeat the others. Do not add them.

- Rows: 12
- CSV: [planned-closings-by-list.csv](planned-closings-by-list.csv)
- Key: `group_id`
- Shown on the site at: `#/analysis/power-plants-ordered-to-stay-open`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| group_id | id | Year of the list and fuel. |
| list_month | month | Month of the list. |
| looked_up | month | Month of the later list. |
| span | string | Last month of the two years. |
| fuel | string | Coal, gas, other or all. |
| due | integer | Units due to close. |
| closed | integer | Closed two years later. |
| open | integer | Still open two years later. |
| due_mw | integer | Summer megawatts due to close. |
| closed_mw | integer | Summer megawatts closed. |
| under_order | integer | Open units under an emergency order on Nov. 30, 2026. |
| closed_later | integer | Open two years later but closed by November 2026. |
| list_url | url | Address of the federal list counted in the row. |
| list_label | string | Month of the list in words. |
| looked_label | string | Month of the later list in words. |

## Rows

All 12 rows.

| group_id | list_month | looked_up | span | fuel | due | closed | open | due_mw | closed_mw | under_order | closed_later | list_url | list_label | looked_label |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 2020-Coal | 2020-11 | 2022-11 | Due by Nov. 2022 | Coal | 35 | 24 | 11 | 9655 | 5201 | 0 | 5 | https://www.eia.gov/electricity/data/eia860m/archive/xls/november_generator2020.xlsx | November 2020 | November 2022 |
| 2020-Gas | 2020-11 | 2022-11 | Due by Nov. 2022 | Gas | 29 | 20 | 9 | 1076 | 419 | 0 | 2 | https://www.eia.gov/electricity/data/eia860m/archive/xls/november_generator2020.xlsx | November 2020 | November 2022 |
| 2020-Other | 2020-11 | 2022-11 | Due by Nov. 2022 | Other | 49 | 23 | 26 | 8539 | 2788 | 0 | 13 | https://www.eia.gov/electricity/data/eia860m/archive/xls/november_generator2020.xlsx | November 2020 | November 2022 |
| 2020-All | 2020-11 | 2022-11 | Due by Nov. 2022 | All | 113 | 67 | 46 | 19270 | 8408 | 0 | 20 | https://www.eia.gov/electricity/data/eia860m/archive/xls/november_generator2020.xlsx | November 2020 | November 2022 |
| 2022-Coal | 2022-11 | 2024-11 | Due by Nov. 2024 | Coal | 41 | 35 | 6 | 13867 | 11232 | 0 | 1 | https://www.eia.gov/electricity/data/eia860m/archive/xls/november_generator2022.xlsx | November 2022 | November 2024 |
| 2022-Gas | 2022-11 | 2024-11 | Due by Nov. 2024 | Gas | 105 | 38 | 67 | 11456 | 4548 | 0 | 30 | https://www.eia.gov/electricity/data/eia860m/archive/xls/november_generator2022.xlsx | November 2022 | November 2024 |
| 2022-Other | 2022-11 | 2024-11 | Due by Nov. 2024 | Other | 74 | 38 | 36 | 1840 | 338 | 0 | 12 | https://www.eia.gov/electricity/data/eia860m/archive/xls/november_generator2022.xlsx | November 2022 | November 2024 |
| 2022-All | 2022-11 | 2024-11 | Due by Nov. 2024 | All | 220 | 111 | 109 | 27163 | 16118 | 0 | 43 | https://www.eia.gov/electricity/data/eia860m/archive/xls/november_generator2022.xlsx | November 2022 | November 2024 |
| 2024-Coal | 2024-11 | 2026-11 | Due by Nov. 2026 | Coal | 28 | 6 | 22 | 13189 | 3398 | 9 | 0 | https://www.eia.gov/electricity/data/eia860m/archive/xls/november_generator2024.xlsx | November 2024 | November 2026 |
| 2024-Gas | 2024-11 | 2026-11 | Due by Nov. 2026 | Gas | 59 | 24 | 35 | 5062 | 1844 | 2 | 0 | https://www.eia.gov/electricity/data/eia860m/archive/xls/november_generator2024.xlsx | November 2024 | November 2026 |
| 2024-Other | 2024-11 | 2026-11 | Due by Nov. 2026 | Other | 74 | 53 | 21 | 1691 | 712 | 0 | 0 | https://www.eia.gov/electricity/data/eia860m/archive/xls/november_generator2024.xlsx | November 2024 | November 2026 |
| 2024-All | 2024-11 | 2026-11 | Due by Nov. 2026 | All | 161 | 83 | 78 | 19942 | 5954 | 11 | 0 | https://www.eia.gov/electricity/data/eia860m/archive/xls/november_generator2024.xlsx | November 2024 | November 2026 |
