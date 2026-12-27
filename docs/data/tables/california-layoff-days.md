# Days of California layoff notices

Table `california-layoff-days` of Frontier Ledger. Roster as of 2026-11-26.

One row is: All lines with one date of notice from one company or owned firm.

Note: The date is the day the company wrote the notice. The state does not mark amended notices.

- Rows: 132
- CSV: [california-layoff-days.csv](california-layoff-days.csv)
- Key: `day_id`
- Shown on the site at: `#/analysis/tech-layoff-notices-in-california`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| company | california-layoff-companies | company | 132 | 0 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| day_id | id | Name and day together. |
| company | string | Company of the list of 33. |
| filed_as | string | The company, or the firm it owns. |
| owned_firm | string | The owned firm; blank for the company itself. |
| notice_date | date | Day the notice was written. |
| workers | integer | Number of workers the notices name. |
| work_sites_listed | integer | Lines of the list, one a work site. |
| what | string | Layoff, closure or both. |
| counties | string | Counties, the one with the most workers first. |
| last_day_first | date | Earliest day the layoffs take effect, as printed. |
| url | url | The state’s file with the first line of the day. |

## Rows

All 132 rows.

| day_id | company | filed_as | owned_firm | notice_date | workers | work_sites_listed | what | counties | last_day_first | url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| broadcom-2026-12-03 | Broadcom | Broadcom |  | 2026-12-03 | 122 | 1 | Layoff | Santa Clara | 2027-02-12 | https://edd.ca.gov/siteassets/files/jobs_and_training/warn/warn_report1.xlsx |
| linkedin-2026-11-19 | Microsoft | LinkedIn | LinkedIn | 2026-11-19 | 70 | 3 | Layoff | Santa Clara, San Francisco | 2027-07-12 | https://edd.ca.gov/siteassets/files/jobs_and_training/warn/warn_report1.xlsx |
| intel-2026-11-16 | Intel | Intel |  | 2026-11-16 | 57 | 4 | Layoff | Santa Clara | 2026-11-15 | https://edd.ca.gov/siteassets/files/jobs_and_training/warn/warn_report1.xlsx |
| qualcomm-2026-11-13 | Qualcomm | Qualcomm |  | 2026-11-13 | 517 | 10 | Layoff | San Diego, Santa Clara | 2026-01-12 | https://edd.ca.gov/siteassets/files/jobs_and_training/warn/warn_report1.xlsx |
| amazon-2026-11-02 | Amazon | Amazon |  | 2026-11-02 | 94 | 1 | Layoff | Los Angeles | 2027-01-31 | https://edd.ca.gov/siteassets/files/jobs_and_training/warn/warn_report1.xlsx |
| intel-2026-10-22 | Intel | Intel |  | 2026-10-22 | 67 | 1 | Layoff | Sacramento | 2026-10-31 | https://edd.ca.gov/siteassets/files/jobs_and_training/warn/warn_report1.xlsx |
| intel-2026-09-18 | Intel | Intel |  | 2026-09-18 | 52 | 4 | Layoff | Santa Clara | 2026-09-30 | https://edd.ca.gov/siteassets/files/jobs_and_training/warn/warn_report1.xlsx |
| oracle-2026-09-14 | Oracle | Oracle |  | 2026-09-14 | 441 | 3 | Layoff | San Mateo, Santa Clara, Alameda | 2026-11-13 | https://edd.ca.gov/siteassets/files/jobs_and_training/warn/warn_report1.xlsx |
| amazon-2026-08-28 | Amazon | Amazon |  | 2026-08-28 | 148 | 2 | Layoff | San Francisco, Santa Clara | 2026-10-20 | https://edd.ca.gov/siteassets/files/jobs_and_training/warn/warn_report1.xlsx |
| apple-2026-08-20 | Apple | Apple |  | 2026-08-20 | 147 | 3 | Layoff | Santa Clara | 2026-10-19 | https://edd.ca.gov/siteassets/files/jobs_and_training/warn/warn_report1.xlsx |
| salesforce-2026-08-05 | Salesforce | Salesforce |  | 2026-08-05 | 74 | 1 | Layoff | San Francisco | 2026-10-05 | https://edd.ca.gov/siteassets/files/jobs_and_training/warn/warn_report1.xlsx |
| intel-2026-07-24 | Intel | Intel |  | 2026-07-24 | 103 | 4 | Layoff | Santa Clara | 2026-08-15 | https://edd.ca.gov/siteassets/files/jobs_and_training/warn/warn_report1.xlsx |
| salesforce-2026-06-08 | Salesforce | Salesforce |  | 2026-06-08 | 86 | 1 | Layoff | San Francisco | 2026-08-07 | https://edd.ca.gov/siteassets/files/jobs_and_training/warn/warn-report-for-7-1-25-to-6-30-26.pdf#page=20 |
| meta-2026-05-22 | Meta | Meta |  | 2026-05-22 | 3270 | 6 | Layoff | San Mateo, Santa Clara, San Francisco, Alameda, Los Angeles | 2026-07-22 | https://edd.ca.gov/siteassets/files/jobs_and_training/warn/warn-report-for-7-1-25-to-6-30-26.pdf#page=19 |
| linkedin-2026-05-15 | Microsoft | LinkedIn | LinkedIn | 2026-05-15 | 606 | 5 | Layoff | Santa Clara, San Francisco, Santa Barbara | 2026-07-13 | https://edd.ca.gov/siteassets/files/jobs_and_training/warn/warn-report-for-7-1-25-to-6-30-26.pdf#page=19 |
| apple-2026-04-23 | Apple | Apple |  | 2026-04-23 | 57 | 1 | Closure | San Diego | 2026-06-24 | https://edd.ca.gov/siteassets/files/jobs_and_training/warn/warn-report-for-7-1-25-to-6-30-26.pdf#page=18 |
| qualcomm-2026-04-08 | Qualcomm | Qualcomm |  | 2026-04-08 | 38 | 9 | Layoff | San Diego | 2026-06-08 | https://edd.ca.gov/siteassets/files/jobs_and_training/warn/warn-report-for-7-1-25-to-6-30-26.pdf#page=17 |
| qualcomm-2026-04-02 | Qualcomm | Qualcomm |  | 2026-04-02 | 67 | 11 | Layoff | San Diego | 2026-05-26 | https://edd.ca.gov/siteassets/files/jobs_and_training/warn/warn-report-for-7-1-25-to-6-30-26.pdf#page=16 |
| oracle-2026-04-01 | Oracle | Oracle |  | 2026-04-01 | 702 | 4 | Layoff | San Mateo, Santa Clara, Alameda, Los Angeles | 2026-06-01 | https://edd.ca.gov/siteassets/files/jobs_and_training/warn/warn-report-for-7-1-25-to-6-30-26.pdf#page=16 |
| meta-2026-03-30 | Meta | Meta |  | 2026-03-30 | 198 | 2 | Layoff | San Mateo, Santa Clara | 2026-05-22 | https://edd.ca.gov/siteassets/files/jobs_and_training/warn/warn-report-for-7-1-25-to-6-30-26.pdf#page=16 |
| salesforce-2026-03-02 | Salesforce | Salesforce |  | 2026-03-02 | 51 | 1 | Layoff | San Francisco | 2026-05-01 | https://edd.ca.gov/siteassets/files/jobs_and_training/warn/warn-report-for-7-1-25-to-6-30-26.pdf#page=14 |
| meta-2026-02-02 | Meta | Meta |  | 2026-02-02 | 102 | 6 | Layoff | Santa Clara, San Mateo | 2026-03-20 | https://edd.ca.gov/siteassets/files/jobs_and_training/warn/warn-report-for-7-1-25-to-6-30-26.pdf#page=13 |
| amazon-2026-01-29 | Amazon | Amazon |  | 2026-01-29 | 1025 | 27 | Layoff | Santa Clara, San Francisco, Los Angeles, Orange, San Diego | 2026-04-28 | https://edd.ca.gov/siteassets/files/jobs_and_training/warn/warn-report-for-7-1-25-to-6-30-26.pdf#page=12 |
| amazon-2026-01-28 | Amazon | Amazon |  | 2026-01-28 | 3855 | 22 | Closure | Los Angeles, Orange, Riverside, San Bernardino, Sacramento, Placer, Ventura | 2026-04-28 | https://edd.ca.gov/siteassets/files/jobs_and_training/warn/warn-report-for-7-1-25-to-6-30-26.pdf#page=12 |
| google-2026-01-26 | Google | Google |  | 2026-01-26 | 77 | 7 | Layoff | Santa Clara | 2026-03-15 | https://edd.ca.gov/siteassets/files/jobs_and_training/warn/warn-report-for-7-1-25-to-6-30-26.pdf#page=12 |
| meta-2026-01-16 | Meta | Meta |  | 2026-01-16 | 272 | 2 | Layoff | San Mateo, Los Angeles | 2026-03-20 | https://edd.ca.gov/siteassets/files/jobs_and_training/warn/warn-report-for-7-1-25-to-6-30-26.pdf#page=11 |
| informatica-2026-01-12 | Salesforce | Informatica | Informatica | 2026-01-12 | 35 | 1 | Layoff | San Mateo | 2026-02-28 | https://edd.ca.gov/siteassets/files/jobs_and_training/warn/warn-report-for-7-1-25-to-6-30-26.pdf#page=11 |
| intel-2025-12-03 | Intel | Intel |  | 2025-12-03 | 59 | 5 | Layoff | Santa Clara | 2025-11-30 | https://edd.ca.gov/siteassets/files/jobs_and_training/warn/warn-report-for-7-1-25-to-6-30-26.pdf#page=11 |
| ibm-2025-11-04 | IBM | IBM |  | 2025-11-04 | 75 | 1 | Layoff | Santa Clara | 2025-01-05 | https://edd.ca.gov/siteassets/files/jobs_and_training/warn/warn-report-for-7-1-25-to-6-30-26.pdf#page=9 |
| amazon-2025-10-28 | Amazon | Amazon |  | 2025-10-28 | 1540 | 41 | Layoff | Santa Clara, Orange, Los Angeles, San Diego, San Francisco | 2025-01-26 | https://edd.ca.gov/siteassets/files/jobs_and_training/warn/warn-report-for-7-1-25-to-6-30-26.pdf#page=8 |
| applied-materials-2025-10-23 | Applied Materials | Applied Materials |  | 2025-10-23 | 363 | 15 | Layoff | Santa Clara | 2025-12-23 | https://edd.ca.gov/siteassets/files/jobs_and_training/warn/warn-report-for-7-1-25-to-6-30-26.pdf#page=7 |
| meta-2025-10-22 | Meta | Meta |  | 2025-10-22 | 308 | 5 | Layoff | San Mateo | 2025-12-22 | https://edd.ca.gov/siteassets/files/jobs_and_training/warn/warn-report-for-7-1-25-to-6-30-26.pdf#page=7 |
| broadcom-2025-10-17 | Broadcom | Broadcom |  | 2025-10-17 | 247 | 1 | Layoff | Santa Clara | 2025-12-19 | https://edd.ca.gov/siteassets/files/jobs_and_training/warn/warn-report-for-7-1-25-to-6-30-26.pdf#page=7 |
| amazon-2025-10-02 | Amazon | Amazon |  | 2025-10-02 | 555 | 4 | Closure | Orange, Los Angeles | 2026-01-06 | https://edd.ca.gov/siteassets/files/jobs_and_training/warn/warn-report-for-7-1-25-to-6-30-26.pdf#page=6 |
| oracle-2025-10-01 | Oracle | Oracle |  | 2025-10-01 | 5 | 2 | Layoff | San Mateo, Alameda | 2025-11-05 | https://edd.ca.gov/siteassets/files/jobs_and_training/warn/warn-report-for-7-1-25-to-6-30-26.pdf#page=6 |
| google-2025-09-29 | Google | Google |  | 2025-09-29 | 50 | 9 | Layoff | Santa Clara | 2025-11-09 | https://edd.ca.gov/siteassets/files/jobs_and_training/warn/warn-report-for-7-1-25-to-6-30-26.pdf#page=5 |
| salesforce-2025-09-02 | Salesforce | Salesforce |  | 2025-09-02 | 262 | 1 | Layoff | San Francisco | 2025-11-03 | https://edd.ca.gov/siteassets/files/jobs_and_training/warn/warn-report-for-7-1-25-to-6-30-26.pdf#page=4 |
| oracle-2025-09-02 | Oracle | Oracle |  | 2025-09-02 | 254 | 3 | Layoff | San Mateo, Alameda, Santa Clara | 2025-11-03 | https://edd.ca.gov/siteassets/files/jobs_and_training/warn/warn-report-for-7-1-25-to-6-30-26.pdf#page=4 |
| intel-2025-08-25 | Intel | Intel |  | 2025-08-25 | 181 | 4 | Layoff | Santa Clara, Sacramento | 2025-07-11 | https://edd.ca.gov/siteassets/files/jobs_and_training/warn/warn-report-for-7-1-25-to-6-30-26.pdf#page=4 |
| oracle-2025-08-13 | Oracle | Oracle |  | 2025-08-13 | 289 | 3 | Layoff | San Mateo, Santa Clara, Alameda | 2025-10-13 | https://edd.ca.gov/siteassets/files/jobs_and_training/warn/warn-report-for-7-1-25-to-6-30-26.pdf#page=3 |
| altera-2025-08-07 | Intel | Altera | Altera | 2025-08-07 | 82 | 1 | Layoff | Santa Clara | 2025-10-08 | https://edd.ca.gov/siteassets/files/jobs_and_training/warn/warn-report-for-7-1-25-to-6-30-26.pdf#page=3 |
| amd-2025-07-18 | AMD | AMD |  | 2025-07-18 | 7 | 1 | Closure | Orange | 2025-09-15 | https://edd.ca.gov/siteassets/files/jobs_and_training/warn/warn-report-for-7-1-25-to-6-30-26.pdf#page=2 |
| intel-2025-07-10 | Intel | Intel |  | 2025-07-10 | 496 | 7 | Layoff | Santa Clara, Sacramento | 2025-07-11 | https://edd.ca.gov/siteassets/files/jobs_and_training/warn/warn-report-for-7-1-25-to-6-30-26.pdf#page=1 |
| intel-2025-07-07 | Intel | Intel |  | 2025-07-07 | 584 | 7 | Layoff | Santa Clara, Sacramento | 2025-07-11 | https://edd.ca.gov/siteassets/files/jobs_and_training/warn/warn-report-for-7-1-25-to-6-30-26.pdf#page=1 |
| activision-blizzard-2025-07-02 | Microsoft | Activision Blizzard | Activision Blizzard | 2025-07-02 | 73 | 1 | Layoff | Orange | 2025-08-31 | https://edd.ca.gov/siteassets/files/jobs_and_training/warn/warn-report-for-7-1-25-to-6-30-26.pdf#page=1 |
| intel-2025-06-25 | Intel | Intel |  | 2025-06-25 | 164 | 7 | Layoff | Santa Clara, Sacramento | 2025-07-11 | https://edd.ca.gov/siteassets/files/jobs_and_training/warn/warn-report-for-7-1-2024-to-06-30-2025.pdf#page=54 |
| intel-2025-06-18 | Intel | Intel |  | 2025-06-18 | 107 | 4 | Layoff | Santa Clara | 2025-07-15 | https://edd.ca.gov/siteassets/files/jobs_and_training/warn/warn-report-for-7-1-2024-to-06-30-2025.pdf#page=53 |
| microsoft-2025-06-02 | Microsoft | Microsoft |  | 2025-06-02 | 8 | 2 | Layoff | Santa Clara | 2025-08-01 | https://edd.ca.gov/siteassets/files/jobs_and_training/warn/warn-report-for-7-1-2024-to-06-30-2025.pdf#page=50 |
| google-2025-05-28 | Google | Google |  | 2025-05-28 | 53 | 4 | Layoff | Santa Clara | 2025-07-06 | https://edd.ca.gov/siteassets/files/jobs_and_training/warn/warn-report-for-7-1-2024-to-06-30-2025.pdf#page=50 |
| linkedin-2025-05-27 | Microsoft | LinkedIn | LinkedIn | 2025-05-27 | 281 | 4 | Layoff | Santa Clara, San Francisco, Santa Barbara | 2025-05-15 | https://edd.ca.gov/siteassets/files/jobs_and_training/warn/warn-report-for-7-1-2024-to-06-30-2025.pdf#page=49 |
| amazon-2025-05-15 | Amazon | Amazon |  | 2025-05-15 | 52 | 4 | Layoff | Santa Clara | 2025-07-07 | https://edd.ca.gov/siteassets/files/jobs_and_training/warn/warn-report-for-7-1-2024-to-06-30-2025.pdf#page=48 |
| microsoft-2025-05-13 | Microsoft | Microsoft |  | 2025-05-13 | 86 | 3 | Layoff | Santa Clara | 2025-07-12 | https://edd.ca.gov/siteassets/files/jobs_and_training/warn/warn-report-for-7-1-2024-to-06-30-2025.pdf#page=48 |
| amazon-2025-03-12 | Amazon | Amazon |  | 2025-03-12 | 76 | 1 | Closure | Ventura | 2025-05-13 | https://edd.ca.gov/siteassets/files/jobs_and_training/warn/warn-report-for-7-1-2024-to-06-30-2025.pdf#page=38 |
| google-2025-02-26 | Google | Google |  | 2025-02-26 | 52 | 2 | Layoff | Orange | 2025-04-06 | https://edd.ca.gov/siteassets/files/jobs_and_training/warn/warn-report-for-7-1-2024-to-06-30-2025.pdf#page=35 |
| salesforce-2025-02-04 | Salesforce | Salesforce |  | 2025-02-04 | 153 | 1 | Layoff | San Francisco | 2025-04-25 | https://edd.ca.gov/siteassets/files/jobs_and_training/warn/warn-report-for-7-1-2024-to-06-30-2025.pdf#page=30 |
| intel-2025-01-30 | Intel | Intel |  | 2025-01-30 | 58 | 1 | Layoff | Sacramento | 2025-03-31 | https://edd.ca.gov/siteassets/files/jobs_and_training/warn/warn-report-for-7-1-2024-to-06-30-2025.pdf#page=29 |
| qualcomm-2025-01-09 | Qualcomm | Qualcomm |  | 2025-01-09 | 50 | 1 | Layoff | San Diego | 2025-03-10 | https://edd.ca.gov/siteassets/files/jobs_and_training/warn/warn-report-for-7-1-2024-to-06-30-2025.pdf#page=27 |
| amazon-2025-01-08 | Amazon | Amazon |  | 2025-01-08 | 10 | 1 | Closure | Los Angeles | 2025-03-09 | https://edd.ca.gov/siteassets/files/jobs_and_training/warn/warn-report-for-7-1-2024-to-06-30-2025.pdf#page=27 |
| xilinx-2024-11-11 | AMD | Xilinx | Xilinx | 2024-11-11 | 72 | 1 | Layoff | Santa Clara | 2025-01-13 | https://edd.ca.gov/siteassets/files/jobs_and_training/warn/warn-report-for-7-1-2024-to-06-30-2025.pdf#page=16 |
| amd-2024-11-11 | AMD | AMD |  | 2024-11-11 | 57 | 1 | Layoff | Santa Clara | 2025-01-13 | https://edd.ca.gov/siteassets/files/jobs_and_training/warn/warn-report-for-7-1-2024-to-06-30-2025.pdf#page=16 |
| amazon-2024-10-28 | Amazon | Amazon |  | 2024-10-28 | 57 | 1 | Layoff | Santa Clara | 2024-12-27 | https://edd.ca.gov/siteassets/files/jobs_and_training/warn/warn-report-for-7-1-2024-to-06-30-2025.pdf#page=14 |
| intel-2024-10-15 | Intel | Intel |  | 2024-10-15 | 835 | 7 | Layoff | Santa Clara, Sacramento | 2024-10-31 | https://edd.ca.gov/siteassets/files/jobs_and_training/warn/warn-report-for-7-1-2024-to-06-30-2025.pdf#page=12 |
| ibm-2024-09-17 | IBM | IBM |  | 2024-09-17 | 112 | 2 | Layoff | San Francisco, Santa Clara | 2024-11-18 | https://edd.ca.gov/siteassets/files/jobs_and_training/warn/warn-report-for-7-1-2024-to-06-30-2025.pdf#page=8 |
| activision-blizzard-2024-09-12 | Microsoft | Activision Blizzard | Activision Blizzard | 2024-09-12 | 393 | 3 | Layoff | Los Angeles, Orange | 2024-10-11 | https://edd.ca.gov/siteassets/files/jobs_and_training/warn/warn-report-for-7-1-2024-to-06-30-2025.pdf#page=8 |
| qualcomm-2024-09-10 | Qualcomm | Qualcomm |  | 2024-09-10 | 226 | 1 | Layoff | San Diego | 2024-11-12 | https://edd.ca.gov/siteassets/files/jobs_and_training/warn/warn-report-for-7-1-2024-to-06-30-2025.pdf#page=8 |
| amazon-2024-09-06 | Amazon | Amazon |  | 2024-09-06 | 321 | 2 | Layoff | Orange, Yolo | 2024-10-30 | https://edd.ca.gov/siteassets/files/jobs_and_training/warn/warn-report-for-7-1-2024-to-06-30-2025.pdf#page=8 |
| intel-2024-08-30 | Intel | Intel |  | 2024-08-30 | 54 | 4 | Layoff | Santa Clara | 2024-10-31 | https://edd.ca.gov/siteassets/files/jobs_and_training/warn/warn-report-for-7-1-2024-to-06-30-2025.pdf#page=6 |
| amazon-2024-06-07 | Amazon | Amazon |  | 2024-06-07 | 54 | 1 | Layoff | Los Angeles | 2024-08-07 | https://edd.ca.gov/siteassets/files/jobs_and_training/warn/warn-report-for-7-1-2023-to-06-30-2024.pdf#page=63 |
| amazon-2024-05-14 | Amazon | Amazon |  | 2024-05-14 | 390 | 1 | Layoff | San Joaquin | 2024-07-30 | https://edd.ca.gov/siteassets/files/jobs_and_training/warn/warn-report-for-7-1-2023-to-06-30-2024.pdf#page=62 |
| tesla-2024-05-13 | Tesla | Tesla |  | 2024-05-13 | 601 | 6 | Layoff | Santa Clara, Alameda | 2024-06-20 | https://edd.ca.gov/siteassets/files/jobs_and_training/warn/warn-report-for-7-1-2023-to-06-30-2024.pdf#page=58 |
| google-2024-04-29 | Google | Google |  | 2024-04-29 | 57 | 7 | Layoff | San Francisco | 2024-06-09 | https://edd.ca.gov/siteassets/files/jobs_and_training/warn/warn-report-for-7-1-2023-to-06-30-2024.pdf#page=56 |
| amazon-2024-04-25 | Amazon | Amazon |  | 2024-04-25 | 85 | 1 | Closure | San Francisco | 2024-06-27 | https://edd.ca.gov/siteassets/files/jobs_and_training/warn/warn-report-for-7-1-2023-to-06-30-2024.pdf#page=55 |
| google-2024-04-24 | Google | Google |  | 2024-04-24 | 50 | 3 | Layoff | Santa Clara | 2024-06-15 | https://edd.ca.gov/siteassets/files/jobs_and_training/warn/warn-report-for-7-1-2023-to-06-30-2024.pdf#page=54 |
| tesla-2024-04-22 | Tesla | Tesla |  | 2024-04-22 | 3332 | 28 | Layoff | Alameda, San Joaquin, Santa Clara, Los Angeles | 2024-06-14 | https://edd.ca.gov/siteassets/files/jobs_and_training/warn/warn-report-for-7-1-2023-to-06-30-2024.pdf#page=53 |
| intel-2024-04-18 | Intel | Intel |  | 2024-04-18 | 75 | 1 | Layoff | Santa Clara | 2024-05-31 | https://edd.ca.gov/siteassets/files/jobs_and_training/warn/warn-report-for-7-1-2023-to-06-30-2024.pdf#page=55 |
| activision-blizzard-2024-04-08 | Microsoft | Activision Blizzard | Activision Blizzard | 2024-04-08 | 31 | 4 | Layoff | Orange, Los Angeles | 2024-06-07 | https://edd.ca.gov/siteassets/files/jobs_and_training/warn/warn-report-for-7-1-2023-to-06-30-2024.pdf#page=48 |
| intel-2024-04-04 | Intel | Intel |  | 2024-04-04 | 62 | 2 | Layoff | Santa Clara | 2024-05-25 | https://edd.ca.gov/siteassets/files/jobs_and_training/warn/warn-report-for-7-1-2023-to-06-30-2024.pdf#page=48 |
| apple-2024-03-28 | Apple | Apple |  | 2024-03-28 | 614 | 8 | Layoff | Santa Clara | 2024-05-27 | https://edd.ca.gov/siteassets/files/jobs_and_training/warn/warn-report-for-7-1-2023-to-06-30-2024.pdf#page=47 |
| salesforce-2024-02-01 | Salesforce | Salesforce |  | 2024-02-01 | 51 | 1 | Layoff | San Francisco | 2024-04-23 | https://edd.ca.gov/siteassets/files/jobs_and_training/warn/warn-report-for-7-1-2023-to-06-30-2024.pdf#page=39 |
| activision-blizzard-2024-01-25 | Microsoft | Activision Blizzard | Activision Blizzard | 2024-01-25 | 897 | 6 | Layoff | Orange, Los Angeles, Marin, San Mateo | 2024-03-30 | https://edd.ca.gov/siteassets/files/jobs_and_training/warn/warn-report-for-7-1-2023-to-06-30-2024.pdf#page=37 |
| google-2024-01-22 | Google | Google |  | 2024-01-22 | 73 | 2 | Layoff | Santa Clara | 2024-03-04 | https://edd.ca.gov/siteassets/files/jobs_and_training/warn/warn-report-for-7-1-2023-to-06-30-2024.pdf#page=39 |
| apple-2024-01-11 | Apple | Apple |  | 2024-01-11 | 121 | 1 | Layoff | San Diego | 2024-04-26 | https://edd.ca.gov/siteassets/files/jobs_and_training/warn/warn-report-for-7-1-2023-to-06-30-2024.pdf#page=35 |
| google-2024-01-10 | Google | Google |  | 2024-01-10 | 628 | 27 | Layoff | Santa Clara, San Francisco | 2024-03-10 | https://edd.ca.gov/siteassets/files/jobs_and_training/warn/warn-report-for-7-1-2023-to-06-30-2024.pdf#page=33 |
| twitch-2024-01-10 | Amazon | Twitch | Twitch | 2024-01-10 | 218 | 1 | Layoff | San Francisco | 2024-04-01 | https://edd.ca.gov/siteassets/files/jobs_and_training/warn/warn-report-for-7-1-2023-to-06-30-2024.pdf#page=35 |
| amazon-2024-01-10 | Amazon | Amazon |  | 2024-01-10 | 113 | 3 | Layoff | Los Angeles | 2024-03-11 | https://edd.ca.gov/siteassets/files/jobs_and_training/warn/warn-report-for-7-1-2023-to-06-30-2024.pdf#page=35 |
| linkedin-2023-12-15 | Microsoft | LinkedIn | LinkedIn | 2023-12-15 | 438 | 4 | Layoff | Santa Clara, San Francisco, Santa Barbara | 2023-12-15 | https://edd.ca.gov/siteassets/files/jobs_and_training/warn/warn-report-for-7-1-2023-to-06-30-2024.pdf#page=29 |
| google-2023-12-08 | Google | Google |  | 2023-12-08 | 73 | 1 | Closure | Santa Clara | 2024-08-09 | https://edd.ca.gov/siteassets/files/jobs_and_training/warn/warn-report-for-7-1-2023-to-06-30-2024.pdf#page=28 |
| broadcom-2023-11-27 | Broadcom | Broadcom |  | 2023-11-27 | 1267 | 1 | Layoff | Santa Clara | 2024-01-26 | https://edd.ca.gov/siteassets/files/jobs_and_training/warn/warn-report-for-7-1-2023-to-06-30-2024.pdf#page=26 |
| oracle-2023-11-13 | Oracle | Oracle |  | 2023-11-13 | 65 | 1 | Layoff | Placer | 2024-01-12 | https://edd.ca.gov/siteassets/files/jobs_and_training/warn/warn-report-for-7-1-2023-to-06-30-2024.pdf#page=23 |
| intel-2023-11-03 | Intel | Intel |  | 2023-11-03 | 311 | 5 | Layoff | Sacramento, Santa Clara | 2023-12-31 | https://edd.ca.gov/siteassets/files/jobs_and_training/warn/warn-report-for-7-1-2023-to-06-30-2024.pdf#page=23 |
| amazon-2023-11-02 | Amazon | Amazon |  | 2023-11-02 | 171 | 2 | Layoff and closure | Los Angeles, San Francisco | 2024-01-02 | https://edd.ca.gov/siteassets/files/jobs_and_training/warn/warn-report-for-7-1-2023-to-06-30-2024.pdf#page=22 |
| qualcomm-2023-10-11 | Qualcomm | Qualcomm |  | 2023-10-11 | 1258 | 7 | Layoff | San Diego, Santa Clara | 2023-12-13 | https://edd.ca.gov/siteassets/files/jobs_and_training/warn/warn-report-for-7-1-2023-to-06-30-2024.pdf#page=20 |
| google-2023-09-13 | Google | Google |  | 2023-09-13 | 75 | 2 | Layoff | San Francisco | 2023-11-25 | https://edd.ca.gov/siteassets/files/jobs_and_training/warn/warn-report-for-7-1-2023-to-06-30-2024.pdf#page=16 |
| intel-2023-08-25 | Intel | Intel |  | 2023-08-25 | 58 | 1 | Layoff | Sacramento | 2023-10-15 | https://edd.ca.gov/siteassets/files/jobs_and_training/warn/warn-report-for-7-1-2023-to-06-30-2024.pdf#page=10 |
| microsoft-2023-07-10 | Microsoft | Microsoft |  | 2023-07-10 | 40 | 1 | Layoff | Santa Clara | 2023-09-08 | https://edd.ca.gov/siteassets/files/jobs_and_training/warn/warn-report-for-7-1-2023-to-06-30-2024.pdf#page=5 |
| intel-2023-06-29 | Intel | Intel |  | 2023-06-29 | 315 | 6 | Layoff | Santa Clara, Sacramento | 2023-08-31 | https://edd.ca.gov/siteassets/files/jobs_and_training/warn/warn-report-for-7-1-2023-to-06-30-2024.pdf#page=5 |
| linkedin-2023-06-21 | Microsoft | LinkedIn | LinkedIn | 2023-06-21 | 187 | 3 | Layoff | Santa Clara, San Francisco | 2023-06-09 | https://edd.ca.gov/siteassets/files/jobs_and_training/warn/warn-report-for-7-1-2023-to-06-30-2024.pdf#page=3 |
| microsoft-2023-06-05 | Microsoft | Microsoft |  | 2023-06-05 | 2 | 1 | Layoff | Santa Clara | 2023-08-04 | https://edd.ca.gov/siteassets/files/jobs_and_training/warn/warn-report-for-7-1-2023-to-06-30-2024.pdf#page=1 |
| intel-2023-06-05 | Intel | Intel |  | 2023-06-05 | 78 | 1 | Layoff | Santa Clara | 2023-05-31 | https://edd.ca.gov/siteassets/files/jobs_and_training/warn/warn-report-for-7-1-2023-to-06-30-2024.pdf#page=1 |
| meta-2023-05-29 | Meta | Meta |  | 2023-05-29 | 1234 | 37 | Layoff | San Mateo, San Francisco, Santa Clara, Alameda, Los Angeles, San Benito | 2023-07-28 | https://edd.ca.gov/siteassets/files/jobs_and_training/warn/warn-report-for-7-1-2022-to-06-30-2023.pdf#page=42 |
| lam-research-2023-05-25 | Lam Research | Lam Research |  | 2023-05-25 | 161 | 2 | Layoff | Alameda | 2023-07-26 | https://edd.ca.gov/siteassets/files/jobs_and_training/warn/warn-report-for-7-1-2022-to-06-30-2023.pdf#page=43 |
| qualcomm-2023-05-17 | Qualcomm | Qualcomm |  | 2023-05-17 | 499 | 27 | Layoff | San Diego, Santa Clara | 2023-07-18 | https://edd.ca.gov/siteassets/files/jobs_and_training/warn/warn-report-for-7-1-2022-to-06-30-2023.pdf#page=40 |
| meta-2023-04-24 | Meta | Meta |  | 2023-04-24 | 1506 | 35 | Layoff | San Mateo, Santa Clara, San Francisco, Alameda | 2023-06-23 | https://edd.ca.gov/siteassets/files/jobs_and_training/warn/warn-report-for-7-1-2022-to-06-30-2023.pdf#page=35 |
| intel-2023-04-14 | Intel | Intel |  | 2023-04-14 | 119 | 2 | Layoff | Sacramento, Santa Clara | 2023-05-31 | https://edd.ca.gov/siteassets/files/jobs_and_training/warn/warn-report-for-7-1-2022-to-06-30-2023.pdf#page=34 |
| ibm-2023-04-04 | IBM | IBM |  | 2023-04-04 | 100 | 2 | Layoff | San Francisco, Orange | 2023-06-05 | https://edd.ca.gov/siteassets/files/jobs_and_training/warn/warn-report-for-7-1-2022-to-06-30-2023.pdf#page=32 |
| twitch-2023-04-03 | Amazon | Twitch | Twitch | 2023-04-03 | 153 | 1 | Layoff | San Francisco | 2023-06-02 | https://edd.ca.gov/siteassets/files/jobs_and_training/warn/warn-report-for-7-1-2022-to-06-30-2023.pdf#page=33 |
| salesforce-2023-03-30 | Salesforce | Salesforce |  | 2023-03-30 | 86 | 1 | Layoff | San Francisco | 2023-05-30 | https://edd.ca.gov/siteassets/files/jobs_and_training/warn/warn-report-for-7-1-2022-to-06-30-2023.pdf#page=31 |
| microsoft-2023-03-27 | Microsoft | Microsoft |  | 2023-03-27 | 21 | 3 | Layoff | Santa Clara | 2023-05-26 | https://edd.ca.gov/siteassets/files/jobs_and_training/warn/warn-report-for-7-1-2022-to-06-30-2023.pdf#page=31 |
| salesforce-2023-03-09 | Salesforce | Salesforce |  | 2023-03-09 | 55 | 1 | Layoff | San Francisco | 2023-05-09 | https://edd.ca.gov/siteassets/files/jobs_and_training/warn/warn-report-for-7-1-2022-to-06-30-2023.pdf#page=30 |
| microsoft-2023-03-06 | Microsoft | Microsoft |  | 2023-03-06 | 56 | 3 | Layoff | Santa Clara | 2023-05-05 | https://edd.ca.gov/siteassets/files/jobs_and_training/warn/warn-report-for-7-1-2022-to-06-30-2023.pdf#page=31 |
| kla-2023-03-03 | KLA | KLA |  | 2023-03-03 | 72 | 1 | Layoff | Santa Clara | 2023-05-08 | https://edd.ca.gov/siteassets/files/jobs_and_training/warn/warn-report-for-7-1-2022-to-06-30-2023.pdf#page=29 |
| waymo-2023-03-01 | Google | Waymo | Waymo | 2023-03-01 | 112 | 2 | Layoff | Santa Clara | 2023-05-05 | https://edd.ca.gov/siteassets/files/jobs_and_training/warn/warn-report-for-7-1-2022-to-06-30-2023.pdf#page=29 |
| qualcomm-2023-02-15 | Qualcomm | Qualcomm |  | 2023-02-15 | 79 | 1 | Layoff | San Diego | 2023-04-18 | https://edd.ca.gov/siteassets/files/jobs_and_training/warn/warn-report-for-7-1-2022-to-06-30-2023.pdf#page=27 |
| linkedin-2023-02-14 | Microsoft | LinkedIn | LinkedIn | 2023-02-14 | 91 | 3 | Layoff | Santa Clara, San Francisco | 2023-02-13 | https://edd.ca.gov/siteassets/files/jobs_and_training/warn/warn-report-for-7-1-2022-to-06-30-2023.pdf#page=28 |
| intel-2023-02-14 | Intel | Intel |  | 2023-02-14 | 112 | 4 | Layoff | Santa Clara | 2023-03-31 | https://edd.ca.gov/siteassets/files/jobs_and_training/warn/warn-report-for-7-1-2022-to-06-30-2023.pdf#page=27 |
| microsoft-2023-02-09 | Microsoft | Microsoft |  | 2023-02-09 | 62 | 7 | Layoff | Santa Clara | 2023-04-10 | https://edd.ca.gov/siteassets/files/jobs_and_training/warn/warn-report-for-7-1-2022-to-06-30-2023.pdf#page=25 |
| salesforce-2023-02-02 | Salesforce | Salesforce |  | 2023-02-02 | 258 | 3 | Layoff | San Francisco | 2023-04-24 | https://edd.ca.gov/siteassets/files/jobs_and_training/warn/warn-report-for-7-1-2022-to-06-30-2023.pdf#page=26 |
| lam-research-2023-01-31 | Lam Research | Lam Research |  | 2023-01-31 | 400 | 2 | Layoff | Alameda | 2023-04-03 | https://edd.ca.gov/siteassets/files/jobs_and_training/warn/warn-report-for-7-1-2022-to-06-30-2023.pdf#page=25 |
| google-2023-01-20 | Google | Google |  | 2023-01-20 | 953 | 40 | Layoff | Santa Clara, Los Angeles, San Mateo, San Diego, Orange | 2023-03-31 | https://edd.ca.gov/siteassets/files/jobs_and_training/warn/warn-report-for-7-1-2022-to-06-30-2023.pdf#page=22 |
| microsoft-2023-01-18 | Microsoft | Microsoft |  | 2023-01-18 | 46 | 4 | Layoff | Santa Clara | 2023-03-20 | https://edd.ca.gov/siteassets/files/jobs_and_training/warn/warn-report-for-7-1-2022-to-06-30-2023.pdf#page=25 |
| amazon-2023-01-18 | Amazon | Amazon |  | 2023-01-18 | 504 | 19 | Layoff | Santa Clara, San Francisco, San Diego, Orange, Los Angeles | 2023-03-19 | https://edd.ca.gov/siteassets/files/jobs_and_training/warn/warn-report-for-7-1-2022-to-06-30-2023.pdf#page=21 |
| intel-2023-01-13 | Intel | Intel |  | 2023-01-13 | 344 | 5 | Layoff | Santa Clara, Sacramento | 2023-03-15 | https://edd.ca.gov/siteassets/files/jobs_and_training/warn/warn-report-for-7-1-2022-to-06-30-2023.pdf#page=20 |
| scale-ai-2023-01-09 | Scale AI | Scale AI |  | 2023-01-09 | 68 | 6 | Layoff | San Francisco | 2022-12-23 | https://edd.ca.gov/siteassets/files/jobs_and_training/warn/warn-report-for-7-1-2022-to-06-30-2023.pdf#page=19 |
| salesforce-2023-01-04 | Salesforce | Salesforce |  | 2023-01-04 | 752 | 4 | Layoff | San Francisco | 2023-03-24 | https://edd.ca.gov/siteassets/files/jobs_and_training/warn/warn-report-for-7-1-2022-to-06-30-2023.pdf#page=18 |
| qualcomm-2022-12-06 | Qualcomm | Qualcomm |  | 2022-12-06 | 153 | 1 | Layoff | San Diego | 2023-02-07 | https://edd.ca.gov/siteassets/files/jobs_and_training/warn/warn-report-for-7-1-2022-to-06-30-2023.pdf#page=17 |
| intel-2022-12-02 | Intel | Intel |  | 2022-12-02 | 377 | 2 | Layoff | Santa Clara, Sacramento | 2023-01-31 | https://edd.ca.gov/siteassets/files/jobs_and_training/warn/warn-report-for-7-1-2022-to-06-30-2023.pdf#page=20 |
| amazon-2022-11-15 | Amazon | Amazon |  | 2022-11-15 | 263 | 6 | Layoff | Santa Clara | 2023-01-17 | https://edd.ca.gov/siteassets/files/jobs_and_training/warn/warn-report-for-7-1-2022-to-06-30-2023.pdf#page=14 |
| meta-2022-11-11 | Meta | Meta |  | 2022-11-11 | 2726 | 25 | Layoff | San Mateo, San Francisco, Santa Clara, Los Angeles, Alameda | 2023-01-13 | https://edd.ca.gov/siteassets/files/jobs_and_training/warn/warn-report-for-7-1-2022-to-06-30-2023.pdf#page=11 |
| amazon-2022-11-04 | Amazon | Amazon |  | 2022-11-04 | 53 | 1 | Layoff | Orange | 2023-01-04 | https://edd.ca.gov/siteassets/files/jobs_and_training/warn/warn-report-for-7-1-2022-to-06-30-2023.pdf#page=11 |
| oracle-2022-08-04 | Oracle | Oracle |  | 2022-08-04 | 201 | 1 | Layoff | San Mateo | 2022-10-03 | https://edd.ca.gov/siteassets/files/jobs_and_training/warn/warn-report-for-7-1-2022-to-06-30-2023.pdf#page=7 |
| tesla-2022-06-29 | Tesla | Tesla |  | 2022-06-29 | 229 | 1 | Closure | San Mateo | 2022-08-27 | https://edd.ca.gov/siteassets/files/jobs_and_training/warn/warn-report-for-7-1-2022-to-06-30-2023.pdf#page=1 |
| tesla-2022-06-27 | Tesla | Tesla |  | 2022-06-27 | 69 | 5 | Layoff | Alameda | 2022-08-27 | https://edd.ca.gov/siteassets/files/jobs_and_training/warn/warn-report-for-7-1-2022-to-06-30-2023.pdf#page=1 |
