# New York City lobbying by year

Table `nyc-ai-lobbying-years` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One year, January to October, for all listed companies together.

Note: The same ten months of each year, but for pay_whole_year_usd. Red Hat and Wiz are separate clients outside the list. The 2026 total lacks an expected report for Amazon.

- Rows: 6
- CSV: [nyc-ai-lobbying-years.csv](nyc-ai-lobbying-years.csv)
- Key: `year`
- Shown on the site at: `#/analysis/ai-lobbying-in-new-york-city`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| year | year | Calendar year, January to October. |
| companies | integer | Companies with a report. |
| companies_paid | integer | Companies with positive compensation reported. |
| lobbyists | integer | Number of outside lobbying firms. |
| reports | integer | Number of reports. |
| reports_with_activity | integer | Reports that name a subject and an official. |
| pay_ten_months_usd | usd | Compensation on file for January to October, all subjects. One expected Amazon report is missing in 2026. |
| expenses_ten_months_usd | usd | Expenses, January to October, excluded from pay. Clerk training says lobbyists generally register above $5,000 a year in city compensation and expenses across clients, or $10,000 for architects and engineers. |
| pay_whole_year_usd | usd | Pay for all twelve months. Blank for the year not counted to its end. |
| red_hat_pay_ten_months_usd | usd | Pay for January to October in reports of Red Hat, Inc., not part of the pay. |
| wiz_pay_ten_months_usd | usd | Pay for January to October in reports of Wiz, Inc., not part of the pay. |
| register_pay_ten_months_usd | usd | Gross compensation reported citywide for January to October. Fees passed to a second lobbyist may count twice. |

## Rows

All 6 rows.

| year | companies | companies_paid | lobbyists | reports | reports_with_activity | pay_ten_months_usd | expenses_ten_months_usd | pay_whole_year_usd | red_hat_pay_ten_months_usd | wiz_pay_ten_months_usd | register_pay_ten_months_usd |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 2021 | 12 | 11 | 13 | 94 | 37 | 900382.95 | 21774.43 | 1147262.52 | 25500.00 | 0.00 | 89900531.84 |
| 2022 | 15 | 14 | 16 | 123 | 62 | 1272078.82 | 20790.06 | 1483330.46 | 85000.00 | 0.00 | 104280678.64 |
| 2023 | 12 | 11 | 13 | 112 | 58 | 1262000.73 | 25800.43 | 1512135.08 | 85000.00 | 0.00 | 112301198.05 |
| 2024 | 11 | 10 | 14 | 122 | 61 | 1645412.63 | 50556.73 | 1988188.61 | 85000.00 | 0.00 | 119696747.16 |
| 2025 | 12 | 10 | 14 | 120 | 60 | 1932919.31 | 15687.86 | 2334181.66 | 85000.00 | 0.00 | 124471798.16 |
| 2026 | 14 | 13 | 22 | 159 | 75 | 2648690.52 | 101844.62 |  | 85000.00 | 65000.00 | 130613076.20 |
