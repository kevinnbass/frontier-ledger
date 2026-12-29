# Customers of planned Texas data centers

Table `texas-grid-customers` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One answer to the survey’s question whether the customers of the computers are known.

Note: Add the three rows for all sites counted. The split by size and by year was read by eye from the chart on page 122; its totals equal the text on page 121.

- Rows: 3
- CSV: [texas-grid-customers.csv](texas-grid-customers.csv)
- Key: `answer`
- Shown on the site at: `#/analysis/who-the-texas-data-centers-are-for`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| answer | id | Answer as the survey offers it: Yes, No or Partially. |
| label | string | That answer in this site’s words. |
| sites | integer | Sites that gave it. |
| large_sites | integer | Of these, sites that ask for 75 megawatts or more. |
| smaller_sites | integer | Of these, sites that ask for less. |
| power_before_2028 | integer | Of these, sites that want their first power before 2028. |
| power_2028_or_later | integer | Of these, sites that want it in 2028 or later. |
| gigawatts | number | Power these sites ask for from the grid, in gigawatts. |
| page | string | Page of the chart. |
| page_url | url | Address that opens the paper at that page. |
| published | date | Day the paper was published. |
| words | string | The words on page 121 that give the total. |

## Rows

All 3 rows.

| answer | label | sites | large_sites | smaller_sites | power_before_2028 | power_2028_or_later | gigawatts | page | page_url | published | words |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| No | No customer | 286 | 137 | 149 | 95 | 191 | 107.9 | Page 122 | https://www.ercot.com/files/docs/2026/12/10/ERCOT-Data-Center-State-and-Community-Impact-Report-2026-.pdf#page=122 | 2026-12-10 | 286 of 429 facilities (67%), holding 61% of requested grid demand, report no end-use customer for their computing capacity |
| Partially | Customers for a part | 39 | 22 | 17 | 19 | 20 | 20.0 | Page 122 | https://www.ercot.com/files/docs/2026/12/10/ERCOT-Data-Center-State-and-Community-Impact-Report-2026-.pdf#page=122 | 2026-12-10 | 39 facilities (9%) have customers for part of their capacity |
| Yes | Customers for all of it | 104 | 84 | 20 | 55 | 49 | 49.5 | Page 122 | https://www.ercot.com/files/docs/2026/12/10/ERCOT-Data-Center-State-and-Community-Impact-Report-2026-.pdf#page=122 | 2026-12-10 | 104 (24%) have customers for all of it |
