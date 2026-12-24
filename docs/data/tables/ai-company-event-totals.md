# Event payments by company

Table `ai-company-event-totals` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One company that files its own lobbying reports, with its reported event payments by year.

Note: A zero means that the company’s reports list no such payment. The last year covers only the first half.

- Rows: 20
- CSV: [ai-company-event-totals.csv](ai-company-event-totals.csv)
- Key: `company`
- Shown on the site at: `#/analysis/ai-company-event-payments`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| company | ai-lobbying-growth | company | 20 | 0 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| company | string | Company the row is counted for. A unit that files for itself, such as Waymo, counts for its owner. |
| company_kind | string | Kind of organization: lab, big technology, chips and computing, enterprise software, defense and space, or investor. This site’s grouping. |
| usd_2021 | usd | Amount for 2021. |
| usd_2022 | usd | Amount for 2022. |
| usd_2023 | usd | Amount for 2023. |
| usd_2024 | usd | Amount for 2024. |
| usd_2025 | usd | Amount for 2025. |
| usd_2026_first_half | usd | Amount for January to June 2026. |
| total_usd | usd | Sum of the years shown. |
| payments | integer | Number of payment lines. |
| payees | integer | Number of payees. |
| largest_payee | string | Payee with the largest sum. |
| largest_payee_usd | usd | Amount the company reported to that payee. |
| black_hispanic_asian_groups_usd | usd | Part paid to Black, Hispanic or Asian American congressional groups. |
| company_reports | integer | Contribution reports of the company and its units in this count, lobbyists’ reports not included. |
| first_half_reported | string | First half year with such a report, from 2021 H1. |
| latest_half_reported | string | Latest half year with such a report. |

## Rows

All 20 rows.

| company | company_kind | usd_2021 | usd_2022 | usd_2023 | usd_2024 | usd_2025 | usd_2026_first_half | total_usd | payments | payees | largest_payee | largest_payee_usd | black_hispanic_asian_groups_usd | company_reports | first_half_reported | latest_half_reported |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Amazon | big technology | 2510000.00 | 1460000.00 | 1932962.87 | 1969013.00 | 1795000.00 | 100000.00 | 9766975.87 | 38 | 9 | Congressional Black Caucus Foundation | 5054013.00 | 9674013.00 | 11 | 2021 H1 | 2026 H1 |
| Meta | big technology | 535000.00 | 1432500.00 | 1499000.00 | 1479400.00 | 1681735.93 | 30000.00 | 6657635.93 | 108 | 43 | Congressional Black Caucus Foundation | 1835400.00 | 3330400.00 | 11 | 2021 H1 | 2026 H1 |
| Google | big technology | 282250.00 | 1036250.00 | 910000.00 | 430000.00 | 962295.00 | 145000.00 | 3765795.00 | 71 | 30 | Congressional Black Caucus Foundation | 670000.00 | 2781250.00 | 25 | 2021 H1 | 2026 H1 |
| Microsoft | big technology | 181800.00 | 155000.00 | 266700.00 | 45000.00 | 200000.00 | 105000.00 | 953500.00 | 30 | 10 | Congressional Hispanic Caucus Institute | 451700.00 | 631700.00 | 20 | 2021 H1 | 2026 H1 |
| Apple | big technology | 0.00 | 150484.62 | 137413.15 | 367500.00 | 70000.00 | 85000.00 | 810397.77 | 20 | 10 | Congressional Hispanic Caucus Institute | 260000.00 | 587500.00 | 11 | 2021 H1 | 2026 H1 |
| OpenAI | lab | 0.00 | 0.00 | 0.00 | 50000.00 | 15000.00 | 230000.00 | 295000.00 | 7 | 5 | Congressional Hispanic Caucus Institute | 135000.00 | 270000.00 | 6 | 2023 H2 | 2026 H1 |
| Oracle | enterprise software | 25000.00 | 25000.00 | 25000.00 | 25000.00 | 35000.00 | 35000.00 | 170000.00 | 8 | 3 | Congressional Club Museum and Foundation | 150000.00 | 0.00 | 13 | 2021 H1 | 2026 H1 |
| Anduril | defense and space | 0.00 | 0.00 | 0.00 | 0.00 | 100000.00 | 0.00 | 100000.00 | 1 | 1 | John F. Kennedy Center for the Performing Arts | 100000.00 | 0.00 | 11 | 2021 H1 | 2026 H1 |
| AMD | chips and computing | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0 | 0 |  |  | 0.00 | 11 | 2021 H1 | 2026 H1 |
| Andreessen Horowitz | investor | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0 | 0 |  |  | 0.00 | 7 | 2023 H1 | 2026 H1 |
| Anthropic | lab | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0 | 0 |  |  | 0.00 | 5 | 2024 H1 | 2026 H1 |
| CoreWeave | chips and computing | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0 | 0 |  |  | 0.00 | 3 | 2025 H1 | 2026 H1 |
| IBM | enterprise software | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0 | 0 |  |  | 0.00 | 22 | 2021 H1 | 2026 H1 |
| Intel | chips and computing | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0 | 0 |  |  | 0.00 | 11 | 2021 H1 | 2026 H1 |
| Nvidia | chips and computing | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0 | 0 |  |  | 0.00 | 3 | 2025 H1 | 2026 H1 |
| Palantir | defense and space | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0 | 0 |  |  | 0.00 | 11 | 2021 H1 | 2026 H1 |
| Salesforce | enterprise software | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0 | 0 |  |  | 0.00 | 11 | 2021 H1 | 2026 H1 |
| Scale AI | lab | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0 | 0 |  |  | 0.00 | 11 | 2021 H1 | 2026 H1 |
| SpaceX | defense and space | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0 | 0 |  |  | 0.00 | 11 | 2021 H1 | 2026 H1 |
| xAI | lab | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0 | 0 |  |  | 0.00 | 3 | 2025 H1 | 2026 H1 |
