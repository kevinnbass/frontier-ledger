# Data hosting jobs by year

Table `data-hosting-jobs-by-year` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One year of covered private jobs in data processing and hosting in the United States, beside the spending of five technology companies.

Note: The title changed in 2022. The Census lists map the code one to one. Spending is cash paid for property and equipment by fiscal year.

- Rows: 7
- CSV: [data-hosting-jobs-by-year.csv](data-hosting-jobs-by-year.csv)
- Key: `year`
- Shown on the site at: `#/analysis/data-center-jobs`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| year | integer | Calendar year of the average. |
| workplaces | integer | Workplaces, yearly average. |
| jobs | integer | Covered private jobs at workplaces in industry 518210, average of monthly counts. |
| average_pay_usd | usd | Wages divided by the average count of covered private jobs. |
| all_private_jobs | integer | Covered private jobs across industries, yearly average. |
| all_private_pay_usd | usd | Average annual pay per covered private job across industries. |
| five_companies_spending_usd | usd | Cash paid for property and equipment in each fiscal year, excluding finance leases. Blank before 2021. |
| spending_shown | string | The same in words. |
| industry_list | string | Edition of the industry list used in the file. |
| file_url | url | Address of the Bureau’s file. |

## Rows

All 7 rows.

| year | workplaces | jobs | average_pay_usd | all_private_jobs | all_private_pay_usd | five_companies_spending_usd | spending_shown | industry_list | file_url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 2019 | 26390 | 344059 | 129861 | 126358743 | 59202 |  | Not on this site | 2017 edition | https://data.bls.gov/cew/data/api/2019/a/industry/518210.csv |
| 2020 | 30108 | 361635 | 137905 | 117940012 | 64247 |  | Not on this site | 2017 edition | https://data.bls.gov/cew/data/api/2020/a/industry/518210.csv |
| 2021 | 37157 | 388805 | 155180 | 122716652 | 68029 | 127140000000 | $127.1 billion | 2017 edition | https://data.bls.gov/cew/data/api/2021/a/industry/518210.csv |
| 2022 | 46690 | 467130 | 158975 | 128718060 | 70346 | 154713000000 | $154.7 billion | 2022 edition | https://data.bls.gov/cew/data/api/2022/a/industry/518210.csv |
| 2023 | 52766 | 486208 | 171216 | 131289681 | 72608 | 148827000000 | $148.8 billion | 2022 edition | https://data.bls.gov/cew/data/api/2023/a/industry/518210.csv |
| 2024 | 55256 | 483804 | 194800 | 132569771 | 75850 | 224133000000 | $224.1 billion | 2022 edition | https://data.bls.gov/cew/data/api/2024/a/industry/518210.csv |
| 2025 | 55394 | 483954 | 205865 | 133160274 | 79094 | 378723000000 | $378.7 billion | 2022 edition | https://data.bls.gov/cew/data/api/2025/a/industry/518210.csv |
