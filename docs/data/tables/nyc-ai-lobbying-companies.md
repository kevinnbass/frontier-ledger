# Companies that lobbied New York City

Table `nyc-ai-lobbying-companies` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One listed company, with its pay for lobbying New York City by year.

Note: Pay is reported compensation for January to October. Blank means no report for those months. The register’s file starts in 2021.

- Rows: 19
- CSV: [nyc-ai-lobbying-companies.csv](nyc-ai-lobbying-companies.csv)
- Key: `company`
- Shown on the site at: `#/analysis/ai-lobbying-in-new-york-city`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| company | string | Name of the company. |
| company_group | string | AI company, Chip maker, Robotaxi company or Big tech. |
| first_year | year | Year of the first registration in the file. |
| first_day | date | First day of the first registration in the file. |
| first_seen | string | The first year, or 2021 or earlier where the file cannot tell. |
| last_year | year | Year of the last report. |
| reports | integer | Reports in all years. |
| reports_with_activity | integer | Reports that name a subject and an official. |
| pay_2021_usd | usd | Compensation on file for January to October 2021. Blank without a report. |
| pay_2022_usd | usd | Compensation on file for January to October 2022. Blank without a report. |
| pay_2023_usd | usd | Compensation on file for January to October 2023. Blank without a report. |
| pay_2024_usd | usd | Compensation on file for January to October 2024. Blank without a report. |
| pay_2025_usd | usd | Compensation on file for January to October 2025. Blank without a report. |
| pay_2026_usd | usd | Compensation on file for January to October 2026. Blank without a report. A report is missing for Amazon. |
| expenses_2026_usd | usd | Expenses reported for January to October 2026. |
| firms_2026 | integer | Outside firms in 2026. |
| firm_names_2026 | string | Outside firms filing for the company in 2026, including those reporting zero pay. |
| own_staff_2026 | string | yes where the company’s own staff filed in 2026. |

## Rows

All 19 rows.

| company | company_group | first_year | first_day | first_seen | last_year | reports | reports_with_activity | pay_2021_usd | pay_2022_usd | pay_2023_usd | pay_2024_usd | pay_2025_usd | pay_2026_usd | expenses_2026_usd | firms_2026 | firm_names_2026 | own_staff_2026 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Amazon | Big tech | 2021 | 2021-01-01 | 2021 or earlier | 2026 | 95 | 85 | 202100.02 | 203996.02 | 204437.97 | 294858.05 | 351092.96 | 634930.14 | 13525.00 | 5 | B2GNY GROUP LLC; ERG Advisors LLC; Mirram Group LLC; Sheppard Mullin Richter & Hampton LLP; Yoswein New York, Inc. | yes |
| Waymo | Robotaxi company | 2021 | 2021-01-01 | 2021 or earlier | 2026 | 86 | 40 | 101387.50 | 116578.89 | 127262.96 | 90182.68 | 136000.00 | 365762.76 | 64216.34 | 5 | Buckner Group LLC; CMW Strategies LLC; London House LLC; Mercury Public Affairs, LLC; Tusk Strategies LLC | yes |
| Google | Big tech | 2021 | 2021-01-01 | 2021 or earlier | 2026 | 108 | 51 | 225103.37 | 245272.31 | 250206.73 | 252565.59 | 250206.73 | 345000.00 | 8426.00 | 3 | Bolton-St. Johns, LLC; Cozen O'Connor Public Strategies, LLC; Kasirer LLC | yes |
| Oracle | Big tech | 2021 | 2021-01-01 | 2021 or earlier | 2026 | 82 | 37 | 60000.00 | 60000.00 | 85000.00 | 225000.00 | 295000.00 | 297500.00 | 1251.00 | 2 | Bolton-St. Johns, LLC; Fontas Advisors NY LLC | no |
| Microsoft | Big tech | 2021 | 2021-01-01 | 2021 or earlier | 2026 | 89 | 58 | 72500.00 | 88468.00 | 77996.00 | 169124.00 | 196107.00 | 267250.00 | 0.00 | 3 | EAS-MJ LLC; Hollis Public Affairs, Inc.; The Parkside Group, LLC | yes |
| TikTok | Big tech | 2021 | 2021-07-16 | 2021 or earlier | 2026 | 63 | 33 | 22500.00 | 75000.00 | 75200.00 | 90642.30 | 100000.00 | 206284.78 | 0.00 | 2 | CMW Strategies LLC; Statewide Public Affairs, Inc. | yes |
| IBM | Big tech | 2021 | 2021-01-13 | 2021 or earlier | 2026 | 80 | 24 | 36000.00 | 88000.00 | 140000.00 | 205000.00 | 200000.00 | 190000.00 | 683.00 | 3 | Brown & Weinraub Advisors, LLC; Hollis Public Affairs, Inc.; Statewide Public Affairs, Inc. | no |
| OpenAI | AI company | 2024 | 2024-12-04 | 2024 | 2026 | 13 | 4 |  |  |  |  | 125000.00 | 125628.04 | 6032.33 | 1 | Bolton-St. Johns, LLC | yes |
| Anthropic | AI company | 2026 | 2026-07-20 | 2026 | 2026 | 5 | 2 |  |  |  |  |  | 89324.06 | 0.00 | 2 | CMW Strategies LLC; London House LLC | yes |
| Salesforce | Big tech | 2021 | 2021-01-01 | 2021 or earlier | 2026 | 75 | 48 | 93622.59 | 98014.39 | 96803.32 | 117744.34 | 79512.62 | 74268.80 | 182.70 | 2 | B2GNY GROUP LLC; Cojo Strategies LLC | yes |
| Databricks | AI company | 2026 | 2026-03-23 | 2026 | 2026 | 4 | 0 |  |  |  |  |  | 36452.00 | 541.00 | 1 | Brown & Weinraub Advisors, LLC | no |
| Zoox | Robotaxi company | 2026 | 2026-10-19 | 2026 | 2026 | 2 | 0 |  |  |  |  |  | 10483.94 | 0.00 | 2 | Kasirer LLC; Urban Strategies, LLC | no |
| Meta | Big tech | 2021 | 2021-02-10 | 2021 or earlier | 2026 | 30 | 6 | 80000.00 | 52500.00 | 160000.00 | 200000.00 | 200000.00 | 5806.00 | 5861.43 | 1 | Brown & Weinraub Advisors, LLC | yes |
| Apple | Big tech | 2021 | 2021-01-01 | 2021 or earlier | 2026 | 70 | 4 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 1125.82 | 1 | The Roffe Group of Robinson+Cole | yes |
| Clearview AI | AI company | 2021 | 2021-11-10 | 2021 or earlier | 2022 | 7 | 2 |  | 60000.00 |  |  |  |  | 0.00 | 0 |  | no |
| Evolv | AI company | 2022 | 2022-04-15 | 2022 | 2023 | 15 | 6 |  | 82500.00 | 45000.00 |  |  |  | 0.00 | 0 |  | no |
| Intel | Chip maker | 2021 | 2021-09-22 | 2021 or earlier | 2022 | 8 | 3 | 7000.00 | 80000.00 |  |  |  |  | 0.00 | 0 |  | no |
| Samsung | Chip maker | 2022 | 2022-01-26 | 2022 | 2022 | 3 | 0 |  | 21667.00 |  |  |  |  | 0.00 | 0 |  | no |
| Tesla | Robotaxi company | 2021 | 2021-06-22 | 2021 or earlier | 2025 | 25 | 7 | 169.47 | 82.21 | 93.75 | 295.67 | 0.00 |  | 0.00 | 0 |  | no |
