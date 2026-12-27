# Companies in California layoff notices

Table `california-layoff-companies` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One of 33 AI, chip and big tech companies, with or without a notice.

Note: The list of companies was fixed before the count. Firms of the same group with other names stand in their own column and are not in the sums.

- Rows: 33
- CSV: [california-layoff-companies.csv](california-layoff-companies.csv)
- Key: `company`
- Shown on the site at: `#/analysis/tech-layoff-notices-in-california`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| company | id | Name of the company. |
| kind | string | Kind of company, in this site’s words. |
| on_list | string | Yes if the state’s list since July 2022 has a notice under its name; else None. |
| workers | integer | Workers named in its notices, all years. |
| work_sites_listed | integer | Lines of the list. One site can stand on several. |
| notice_days | integer | Different days on which it wrote notices. |
| workers_2022 | integer | Workers in notices the state took in in 2022, from July 8. |
| workers_2023 | integer | Workers in notices the state took in in 2023. |
| workers_2024 | integer | Workers in notices the state took in in 2024. |
| workers_2025 | integer | Workers in notices the state took in in 2025. |
| workers_2026 | integer | Workers in notices the state took in in 2026, to Dec. 21. |
| largest_county | string | County with the most of these workers. |
| latest_notice | date | Day of its newest notice. |
| workers_if_newer_replaces | integer | Workers if a newer notice for the same site and last day replaced the older one. |
| workers_owned_firms | integer | Workers in notices of firms of its group that file under other names. Not in workers. |
| owned_firms | string | These firms, each with its workers. |
| older_notice | string | For companies without a notice since July 2022: the newest one found in the older lists. |
| older_notice_date | date | Day of that older notice. |
| older_workers | integer | Workers in that older notice. |
| older_name | string | Employer name in that older notice. |
| older_url | url | The older list that holds it. |

## Rows

All 33 rows.

| company | kind | on_list | workers | work_sites_listed | notice_days | workers_2022 | workers_2023 | workers_2024 | workers_2025 | workers_2026 | largest_county | latest_notice | workers_if_newer_replaces | workers_owned_firms | owned_firms | older_notice | older_notice_date | older_workers | older_name | older_url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Meta | Big tech and software | Yes | 9616 | 118 | 8 | 2726 | 2740 | 0 | 308 | 3842 | San Mateo | 2026-05-22 | 9616 | 0 |  |  |  |  |  |  |
| Amazon | Big tech and software | Yes | 9366 | 140 | 19 | 316 | 675 | 1020 | 2233 | 5122 | Los Angeles | 2026-11-02 | 9366 | 371 | Twitch 371 |  |  |  |  |  |
| Intel | Chips and computers | Yes | 4668 | 88 | 23 | 0 | 1714 | 1026 | 1649 | 279 | Santa Clara | 2026-11-16 | 3258 | 82 | Altera 82 |  |  |  |  |  |
| Tesla | Big tech and software | Yes | 4231 | 40 | 4 | 298 | 0 | 3933 | 0 | 0 | Alameda | 2024-05-13 | 4231 | 0 |  |  |  |  |  |  |
| Qualcomm | Chips and computers | Yes | 2887 | 68 | 9 | 153 | 1836 | 226 | 50 | 622 | San Diego | 2026-11-13 | 2887 | 0 |  |  |  |  |  |  |
| Google | Big tech and software | Yes | 2141 | 104 | 11 | 0 | 1028 | 881 | 155 | 77 | Santa Clara | 2026-01-26 | 2141 | 112 | Waymo 112 |  |  |  |  |  |
| Oracle | Big tech and software | Yes | 1957 | 17 | 7 | 201 | 65 | 0 | 548 | 1143 | San Mateo | 2026-09-14 | 1957 | 0 |  |  |  |  |  |  |
| Salesforce | Big tech and software | Yes | 1828 | 15 | 10 | 0 | 1151 | 51 | 415 | 211 | San Francisco | 2026-08-05 | 1828 | 35 | Informatica 35 |  |  |  |  |  |
| Broadcom | Chips and computers | Yes | 1636 | 3 | 3 | 0 | 0 | 1267 | 247 | 122 | Santa Clara | 2026-12-03 | 1636 | 0 |  |  |  |  |  |  |
| Apple | Big tech and software | Yes | 939 | 13 | 4 | 0 | 0 | 735 | 0 | 204 | Santa Clara | 2026-08-20 | 939 | 0 |  |  |  |  |  |  |
| Lam Research | Chips and computers | Yes | 561 | 4 | 2 | 0 | 561 | 0 | 0 | 0 | Alameda | 2023-05-25 | 561 | 0 |  |  |  |  |  |  |
| Applied Materials | Chips and computers | Yes | 363 | 15 | 1 | 0 | 0 | 0 | 363 | 0 | Santa Clara | 2025-10-23 | 363 | 0 |  |  |  |  |  |  |
| Microsoft | Big tech and software | Yes | 321 | 24 | 8 | 0 | 227 | 0 | 94 | 0 | Santa Clara | 2025-06-02 | 321 | 3067 | LinkedIn 1,673; Activision Blizzard 1,394 |  |  |  |  |  |
| IBM | Big tech and software | Yes | 287 | 5 | 3 | 0 | 100 | 112 | 75 | 0 | Santa Clara | 2025-11-04 | 287 | 0 |  |  |  |  |  |  |
| KLA | Chips and computers | Yes | 72 | 1 | 1 | 0 | 72 | 0 | 0 | 0 | Santa Clara | 2023-03-03 | 72 | 0 |  |  |  |  |  |  |
| Scale AI | AI company | Yes | 68 | 6 | 1 | 0 | 68 | 0 | 0 | 0 | San Francisco | 2023-01-09 | 68 | 0 |  |  |  |  |  |  |
| AMD | Chips and computers | Yes | 57 | 1 | 1 | 0 | 0 | 57 | 0 | 0 | Santa Clara | 2024-11-11 | 57 | 72 | Xilinx 72 |  |  |  |  |  |
| Anthropic | AI company | None | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  |  | 0 | 0 |  |  |  |  |  |  |
| Arista | Chips and computers | None | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  |  | 0 | 0 |  |  |  |  |  |  |
| Arm | Chips and computers | None | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  |  | 0 | 0 |  | 80 workers, notice of 2022-03-29 | 2022-03-29 | 80 | Arm, Inc. | https://edd.ca.gov/siteassets/files/jobs_and_training/warn/warn-report-for-7-1-2021-to-06-30-2022.pdf |
| ASML | Chips and computers | None | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  |  | 0 | 0 |  |  |  |  |  |  |
| CoreWeave | AI company | None | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  |  | 0 | 0 |  |  |  |  |  |  |
| Dell | Chips and computers | None | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  |  | 0 | 0 |  | 60 workers, notice of 2019-08-21 | 2019-08-21 | 60 | Dell Products LP, Engineering | https://edd.ca.gov/siteassets/files/jobs_and_training/warn/warn-report-for-7-1-2019-to-6-30-2020.pdf |
| Micron | Chips and computers | None | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  |  | 0 | 0 |  | 57 workers, notice of 2017-06-30 | 2017-06-30 | 57 | Micron Technology, Inc. | https://edd.ca.gov/siteassets/files/jobs_and_training/warn/warn-report-for-7-1-2017-to-06-30-2018.pdf |
| Nvidia | Chips and computers | None | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  |  | 0 | 0 |  |  |  |  |  |  |
| OpenAI | AI company | None | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  |  | 0 | 0 |  |  |  |  |  |  |
| Palantir | AI company | None | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  |  | 0 | 0 |  |  |  |  |  |  |
| Snowflake | Big tech and software | None | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  |  | 0 | 0 |  |  |  |  |  |  |
| SpaceX | Rockets and AI | None | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  |  | 0 | 0 |  | 577 workers, notice of 2019-01-11 | 2019-01-11 | 577 | Space Exploration Technologies, Corp. | https://edd.ca.gov/siteassets/files/jobs_and_training/warn/warn-report-for-7-1-2018-to-06-30-2019.pdf |
| Super Micro | Chips and computers | None | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  |  | 0 | 0 |  |  |  |  |  |  |
| TSMC | Chips and computers | None | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  |  | 0 | 0 |  |  |  |  |  |  |
| Vertiv | Chips and computers | None | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  |  | 0 | 0 |  |  |  |  |  |  |
| xAI | AI company | None | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  |  | 0 | 0 |  |  |  |  |  |  |
