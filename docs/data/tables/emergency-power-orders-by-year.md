# Emergency orders for power by year

Table `emergency-power-orders-by-year` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One year of the Energy Department’s emergency orders.

Note: The five kinds add up to all orders.

- Rows: 7
- CSV: [emergency-power-orders-by-year.csv](emergency-power-orders-by-year.csv)
- Key: `year`
- Shown on the site at: `#/analysis/power-plants-ordered-to-stay-open`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| year | year | Year in which the orders were issued. |
| orders | integer | Number of all emergency orders of the year. |
| due_to_close | integer | Orders for plants due to close. |
| permit_limit | integer | Orders on a limit in a plant’s permit. |
| backup | integer | Orders on backup generators. |
| weather | integer | Orders for heat, cold or storms. |
| islands | integer | Orders for Puerto Rico and Guam. |
| first_at_plant | integer | First orders at plants due to close. |
| renewals_at_plant | integer | Renewals at such plants. |
| name_ai | integer | Orders that name AI. |
| last_issued | date | Newest order of the year. |
| read_on | date | Day the list was read. |
| page_url | url | The department’s list. |

## Rows

All 7 rows.

| year | orders | due_to_close | permit_limit | backup | weather | islands | first_at_plant | renewals_at_plant | name_ai | last_issued | read_on | page_url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 2020 | 2 | 0 | 0 | 0 | 2 | 0 | 0 | 0 | 0 | 2020-09-06 | 2026-12-26 | https://www.energy.gov/ceser/2020-doe-202c-orders |
| 2021 | 2 | 0 | 0 | 0 | 2 | 0 | 0 | 0 | 0 | 2021-09-10 | 2026-12-26 | https://www.energy.gov/ceser/2021-doe-202c-orders |
| 2022 | 7 | 0 | 0 | 0 | 7 | 0 | 0 | 0 | 0 | 2022-12-24 | 2026-12-26 | https://www.energy.gov/ceser/2022-doe-202c-orders |
| 2023 | 1 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | 2023-09-07 | 2026-12-26 | https://www.energy.gov/ceser/2023-doe-202c-orders |
| 2024 | 1 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | 2024-10-09 | 2026-12-26 | https://www.energy.gov/ceser/2024-doe-202c-orders |
| 2025 | 19 | 10 | 2 | 0 | 1 | 6 | 6 | 4 | 8 | 2025-12-30 | 2026-12-26 | https://www.energy.gov/ceser/2025-doe-202c-orders |
| 2026 | 77 | 28 | 4 | 17 | 19 | 9 | 2 | 26 | 36 | 2026-12-18 | 2026-12-26 | https://www.energy.gov/ceser/2026-doe-202c-orders |
