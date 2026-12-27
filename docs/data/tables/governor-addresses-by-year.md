# Governors’ addresses by year and party

Table `governor-addresses-by-year` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One year, for all governors or one party, with how many addresses named AI, data centers and power bills.

Note: Counts only addresses that were read, one a state. The base is addresses_read, not 50.

- Rows: 6
- CSV: [governor-addresses-by-year.csv](governor-addresses-by-year.csv)
- Key: `row_id`
- Shown on the site at: `#/analysis/governors-on-ai`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| row_id | id | Year and group. |
| year | year | Year of the addresses. |
| governors | string | All, Democrats or Republicans. |
| states | integer | States with such a governor. |
| addresses_read | integer | Addresses read, the base of the counts. |
| no_address | integer | States without an address in that year. |
| not_read | integer | Addresses whose text could not be read. |
| ai | integer | Addresses that name AI. |
| data_centers | integer | Addresses that name data centers. |
| either | integer | Addresses that name one of the two. |
| power_costs | integer | Addresses that tie data centers to power bills or to who pays for power. |
| chatbots | integer | Addresses that say chatbot. |
| children_online | integer | Addresses that say phones, screens, social media, AI or the internet hurt children, or ask to shield children online. |
| name | string | Year and group in words. |

## Rows

All 6 rows.

| row_id | year | governors | states | addresses_read | no_address | not_read | ai | data_centers | either | power_costs | chatbots | children_online | name |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 2026-all | 2026 | All | 50 | 44 | 6 | 0 | 22 | 12 | 23 | 8 | 4 | 18 | 2026, all |
| 2026-democrats | 2026 | Democrats | 24 | 22 | 2 | 0 | 14 | 8 | 15 | 6 | 3 | 11 | 2026, Democrats |
| 2026-republicans | 2026 | Republicans | 26 | 22 | 4 | 0 | 8 | 4 | 8 | 2 | 1 | 7 | 2026, Republicans |
| 2025-all | 2025 | All | 50 | 48 | 0 | 2 | 13 | 10 | 19 | 0 | 0 | 14 | 2025, all |
| 2025-democrats | 2025 | Democrats | 23 | 22 | 0 | 1 | 9 | 3 | 10 | 0 | 0 | 6 | 2025, Democrats |
| 2025-republicans | 2025 | Republicans | 27 | 26 | 0 | 1 | 4 | 7 | 9 | 0 | 0 | 8 | 2025, Republicans |
