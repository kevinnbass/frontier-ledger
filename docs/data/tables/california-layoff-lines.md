# Lines of California layoff notices

Table `california-layoff-lines` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One line of the state’s list for one of 33 companies or a firm of its group. A site can stand on several lines.

Note: Received July 2022 to Dec. 21, 2026. A notice is a plan. Firms filing under another name are marked in owned_firm.

- Rows: 705
- CSV: [california-layoff-lines.csv](california-layoff-lines.csv)
- Key: `line_id`
- Shown on the site at: `#/analysis/tech-layoff-notices-in-california`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| company | california-layoff-companies | company | 705 | 0 |
| year | california-layoff-by-year | year | 705 | 0 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| line_id | id | Fiscal year of the state’s list and number of the line in the whole list. |
| company | string | Company of the list of 33 the line stands under. |
| owned_firm | string | The firm’s name if it belongs to the company or its parent and files under another name; else blank. |
| name_as_printed | string | Employer as the state prints it. |
| notice_date | date | Day the notice was written. |
| received_date | date | Day the state received or processed it. |
| year | year | Year of that day. |
| last_day_planned | date | Day the layoffs take effect, as printed. |
| last_day_note | string | Marks a day of effect printed before the day of the notice: up to 45 days before, or so far before that the year seems wrong; else blank. |
| workers | integer | Workers named on this line. |
| kind | string | Layoff or closure, permanent or temporary, as printed. |
| county | string | County of the site. |
| address | string | Address of the work site as printed. |
| place_in_file | string | Page or row in the state’s file. |
| url | url | The state’s file that holds the line. |

## Rows

First 20 of 705 rows. The whole table is the CSV.

| line_id | company | owned_firm | name_as_printed | notice_date | received_date | year | last_day_planned | last_day_note | workers | kind | county | address | place_in_file | url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 2022-23-8 | Tesla |  | Tesla, Inc. | 2022-06-29 | 2022-07-11 | 2022 | 2022-08-27 |  | 229 | Closure Permanent | San Mateo County | 3055 Clearview Way San Mateo CA 94402 | page 1 | https://edd.ca.gov/siteassets/files/jobs_and_training/warn/warn-report-for-7-1-2022-to-06-30-2023.pdf#page=1 |
| 2022-23-14 | Tesla |  | Tesla, Inc. | 2022-06-27 | 2022-07-12 | 2022 | 2022-08-27 |  | 20 | Layoff Permanent | Alameda County | 901 Page Avenue Fremont CA 94538 | page 1 | https://edd.ca.gov/siteassets/files/jobs_and_training/warn/warn-report-for-7-1-2022-to-06-30-2023.pdf#page=1 |
| 2022-23-15 | Tesla |  | Tesla, Inc. | 2022-06-27 | 2022-07-12 | 2022 | 2022-08-27 |  | 5 | Layoff Permanent | Alameda County | 47700 Kato Road Fremont CA 94538 | page 1 | https://edd.ca.gov/siteassets/files/jobs_and_training/warn/warn-report-for-7-1-2022-to-06-30-2023.pdf#page=1 |
| 2022-23-16 | Tesla |  | Tesla, Inc. | 2022-06-27 | 2022-07-12 | 2022 | 2022-08-27 |  | 2 | Layoff Permanent | Alameda County | 47400 Kato Road Fremotn CA 94538 | page 1 | https://edd.ca.gov/siteassets/files/jobs_and_training/warn/warn-report-for-7-1-2022-to-06-30-2023.pdf#page=1 |
| 2022-23-17 | Tesla |  | Tesla, Inc. | 2022-06-27 | 2022-07-12 | 2022 | 2022-08-27 |  | 1 | Layoff Permanent | Alameda County | 45201 Fremont Blvd. Fremont CA 94538 | page 1 | https://edd.ca.gov/siteassets/files/jobs_and_training/warn/warn-report-for-7-1-2022-to-06-30-2023.pdf#page=1 |
| 2022-23-18 | Tesla |  | Tesla, Inc. | 2022-06-27 | 2022-07-12 | 2022 | 2022-08-27 |  | 41 | Layoff Permanent | Alameda County | 45500 Fremont Blvd. Fremont CA 94538 | page 1 | https://edd.ca.gov/siteassets/files/jobs_and_training/warn/warn-report-for-7-1-2022-to-06-30-2023.pdf#page=1 |
| 2022-23-204 | Oracle |  | Oracle America, Inc. | 2022-08-04 | 2022-09-30 | 2022 | 2022-10-03 |  | 201 | Layoff Permanent | San Mateo County | 500 Oracle Parkway Redwood City CA 94065 | page 7 | https://edd.ca.gov/siteassets/files/jobs_and_training/warn/warn-report-for-7-1-2022-to-06-30-2023.pdf#page=7 |
| 2022-23-332 | Amazon |  | Amazon | 2022-11-04 | 2022-11-09 | 2022 | 2023-01-04 |  | 53 | Layoff Permanent | Orange County | 17871 Von Karman Ave Irvine CA 92614 | page 11 | https://edd.ca.gov/siteassets/files/jobs_and_training/warn/warn-report-for-7-1-2022-to-06-30-2023.pdf#page=11 |
| 2022-23-358 | Meta |  | Meta Platforms, Inc. | 2022-11-11 | 2022-11-16 | 2022 | 2023-01-13 |  | 162 | Layoff Permanent | Los Angeles County | 12105 E Waterfront Dr. Los Angeles CA 90094 | page 11 | https://edd.ca.gov/siteassets/files/jobs_and_training/warn/warn-report-for-7-1-2022-to-06-30-2023.pdf#page=11 |
| 2022-23-361 | Meta |  | Meta Platforms, Inc. | 2022-11-11 | 2022-11-16 | 2022 | 2023-01-13 |  | 362 | Layoff Permanent | San Francisco County | 250 Howard St. San Francisco CA 94105 | page 11 | https://edd.ca.gov/siteassets/files/jobs_and_training/warn/warn-report-for-7-1-2022-to-06-30-2023.pdf#page=11 |
| 2022-23-436 | Meta |  | Meta Platforms, Inc. | 2022-11-11 | 2022-12-02 | 2022 | 2023-01-13 |  | 25 | Layoff Permanent | Alameda County | 34760 Campus Dr. Fremont CA 94555 | page 14 | https://edd.ca.gov/siteassets/files/jobs_and_training/warn/warn-report-for-7-1-2022-to-06-30-2023.pdf#page=14 |
| 2022-23-437 | Meta |  | Meta Platforms, Inc. | 2022-11-11 | 2022-12-02 | 2022 | 2023-01-13 |  | 7 | Layoff Permanent | Alameda County | 6422 Commerce Dr. Fremont CA 94555 | page 14 | https://edd.ca.gov/siteassets/files/jobs_and_training/warn/warn-report-for-7-1-2022-to-06-30-2023.pdf#page=14 |
| 2022-23-438 | Meta |  | Meta Platforms, Inc. | 2022-11-11 | 2022-12-02 | 2022 | 2023-01-13 |  | 64 | Layoff Permanent | Alameda County | 6591 Dumbarton Cir. Fremont CA 94555 | page 14 | https://edd.ca.gov/siteassets/files/jobs_and_training/warn/warn-report-for-7-1-2022-to-06-30-2023.pdf#page=14 |
| 2022-23-439 | Meta |  | Meta Platforms, Inc. | 2022-11-11 | 2022-12-02 | 2022 | 2023-01-13 |  | 18 | Layoff Permanent | Alameda County | 6700 Dumbarton Cir. Fremont CA 94555 | page 14 | https://edd.ca.gov/siteassets/files/jobs_and_training/warn/warn-report-for-7-1-2022-to-06-30-2023.pdf#page=14 |
| 2022-23-440 | Meta |  | Meta Platforms, Inc. | 2022-11-11 | 2022-12-02 | 2022 | 2023-01-13 |  | 13 | Layoff Permanent | Alameda County | 6504 Kaiser Dr. Fremont CA 94555 | page 14 | https://edd.ca.gov/siteassets/files/jobs_and_training/warn/warn-report-for-7-1-2022-to-06-30-2023.pdf#page=14 |
| 2022-23-441 | Meta |  | Meta Platforms, Inc. | 2022-11-11 | 2022-12-02 | 2022 | 2023-01-13 |  | 14 | Layoff Permanent | Alameda County | 6552 Kaiser Dr. Fremont CA 94555 | page 14 | https://edd.ca.gov/siteassets/files/jobs_and_training/warn/warn-report-for-7-1-2022-to-06-30-2023.pdf#page=14 |
| 2022-23-442 | Meta |  | Meta Platforms, Inc. | 2022-11-11 | 2022-12-02 | 2022 | 2023-01-13 |  | 3 | Layoff Permanent | Alameda County | 6530 Paseo Padre Pkwy Fremont CA 94555 | page 14 | https://edd.ca.gov/siteassets/files/jobs_and_training/warn/warn-report-for-7-1-2022-to-06-30-2023.pdf#page=14 |
| 2022-23-443 | Meta |  | Meta Platforms, Inc. | 2022-11-11 | 2022-12-02 | 2022 | 2023-01-13 |  | 67 | Layoff Permanent | San Mateo County | 311 Airport Blvd. Burlingame CA 94010 | page 14 | https://edd.ca.gov/siteassets/files/jobs_and_training/warn/warn-report-for-7-1-2022-to-06-30-2023.pdf#page=14 |
| 2022-23-444 | Meta |  | Meta Platforms, Inc. | 2022-11-11 | 2022-12-02 | 2022 | 2023-01-13 |  | 32 | Layoff Permanent | San Mateo County | 312 Airport Blvd. Burlingame CA 94010 | page 14 | https://edd.ca.gov/siteassets/files/jobs_and_training/warn/warn-report-for-7-1-2022-to-06-30-2023.pdf#page=14 |
| 2022-23-445 | Meta |  | Meta Platforms, Inc. | 2022-11-11 | 2022-12-02 | 2022 | 2023-01-13 |  | 34 | Layoff Permanent | San Mateo County | 322 Airport Blvd. Burlingame CA 94010 | page 14 | https://edd.ca.gov/siteassets/files/jobs_and_training/warn/warn-report-for-7-1-2022-to-06-30-2023.pdf#page=14 |
