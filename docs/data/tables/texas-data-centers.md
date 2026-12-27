# Data centers with the Texas sales tax break

Table `texas-data-centers` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One registration in the Texas Comptroller’s list of data centers with a state sales tax break.

Note: Count rows with state “in force”. They are entries, not data centers: a site can have several rows, and a data center that moved to the program for large projects has two. The list has no column for sums or addresses. Read on December 25, 2026.

- Rows: 236
- CSV: [texas-data-centers.csv](texas-data-centers.csv)
- Key: `registration_id`
- Shown on the site at: `#/analysis/texas-data-center-tax-breaks`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| matched_registration_id | texas-data-centers | registration_id | 9 | 0 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| registration_id | id | Registration number the Comptroller prints, without the ending for owner, occupant or operator. |
| list_order | integer | Place of the row on the Comptroller’s page, both lists together. |
| program | string | Data center: at least 100,000 square feet, $200 million and 20 jobs promised within five years, for a break of 10 or 15 years. Large data center project: at least 250,000 square feet, $500 million and 40 jobs promised within five years, for a break of 20 years. The break is from the state sales tax of 6.25 percent. |
| name | string | Name of the data center as printed. |
| began | date | Effective date in the list: the break runs from the day the Comptroller certifies the data center. |
| began_label | string | That day in words. |
| ends | date | Exemption end date in the list. Blank where the list gives none. |
| ends_label | string | That day in words. |
| state | string | ended: an end date is printed and had come by the day the list was saved. in force: all others. |
| state_label | string | That state as shown on the page. |
| occupant | string | The one occupant, as printed: the company that places equipment in the data center for its own use, by contract or as its owner and operator. |
| owner | string | Owner or owners of the building as printed, with a semicolon between them. Blank where the list gives none. |
| owner_label | string | The first of them and the number of the others. |
| operator | string | Operator or operators as printed: who controls access to the data center. |
| operator_label | string | The first of them and the number of the others. |
| matched_registration_id | id | For an ended row, the registration still in force for the same building or project in this list, matched by eye on names and days. It did not always begin later. Blank where none was seen. |
| ended_registration_ids | string | For a row in force, the ended registrations matched to it, with a semicolon between them. Blank where there is none. |
| effective_printed | string | Effective date exactly as printed. |
| end_printed | string | Exemption end date exactly as printed. |
| source_url | url | Address of the paper. |
| source_sha256 | string | Checksum of the saved copy. |
| saved_day | date | Day the copy was saved. |

## Rows

First 20 of 236 rows. The whole table is the CSV.

| registration_id | list_order | program | name | began | began_label | ends | ends_label | state | state_label | occupant | owner | owner_label | operator | operator_label | matched_registration_id | ended_registration_ids | effective_printed | end_printed | source_url | source_sha256 | saved_day |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| DC832828 | 1 | Data center | 1102 McKinzie LLC Data Center | 2024-02-23 | Feb. 23, 2024 |  | No day given | in force | In force | 1102 McKinzie LLC | 1102 McKinzie LLC | 1102 McKinzie LLC | 1102 McKinzie LLC | 1102 McKinzie LLC |  |  | 02/23/2024 |  | https://comptroller.texas.gov/taxes/data-centers/data-center-lists.php | ff1893a62b99eb1dfe2ba2743093efe103b38562e5294069f4b3e40662cb8012 | 2026-12-25 |
| DC778911 | 2 | Data center | 1242 McKinzie LLC Data Center | 2024-06-11 | June 11, 2024 |  | No day given | in force | In force | 1242 McKinzie LLC | 1242 McKinzie LLC | 1242 McKinzie LLC | 1102 McKinzie LLC | 1102 McKinzie LLC |  |  | 06/11/2024 |  | https://comptroller.texas.gov/taxes/data-centers/data-center-lists.php | ff1893a62b99eb1dfe2ba2743093efe103b38562e5294069f4b3e40662cb8012 | 2026-12-25 |
| DC481494 | 3 | Data center | 3301 Hibbetts Road Data Center | 2024-02-20 | Feb. 20, 2024 |  | No day given | in force | In force | Coreweave, Inc. |  | None listed | Core Scientific, Inc.; Coreweave Compute Acquisition Co. II. LLC; CCAC IV.II, LLC | Core Scientific, Inc. and 2 more |  |  | 02/20/2024 |  | https://comptroller.texas.gov/taxes/data-centers/data-center-lists.php | ff1893a62b99eb1dfe2ba2743093efe103b38562e5294069f4b3e40662cb8012 | 2026-12-25 |
| DC046706 | 4 | Data center | ALE60 Data Center | 2021-01-01 | Jan. 1, 2021 |  | No day given | in force | In force | Amazon Data Services Inc. | COPT San Antonio LP | COPT San Antonio LP | Amazon Data Services Inc. | Amazon Data Services Inc. |  |  | 01/01/2021 |  | https://comptroller.texas.gov/taxes/data-centers/data-center-lists.php | ff1893a62b99eb1dfe2ba2743093efe103b38562e5294069f4b3e40662cb8012 | 2026-12-25 |
| DC271710 | 5 | Data center | ALE61 Data Center | 2021-01-01 | Jan. 1, 2021 |  | No day given | in force | In force | Amazon Data Services Inc. | Amazon Data Services Inc. | Amazon Data Services Inc. | Amazon Data Services Inc. | Amazon Data Services Inc. |  |  | 01/01/2021 |  | https://comptroller.texas.gov/taxes/data-centers/data-center-lists.php | ff1893a62b99eb1dfe2ba2743093efe103b38562e5294069f4b3e40662cb8012 | 2026-12-25 |
| DC470569 | 6 | Data center | ALE62 Data Center | 2021-01-01 | Jan. 1, 2021 |  | No day given | in force | In force | Amazon Data Services Inc. | Amazon Data Services Inc. | Amazon Data Services Inc. | Amazon Data Services Inc. | Amazon Data Services Inc. |  |  | 01/01/2021 |  | https://comptroller.texas.gov/taxes/data-centers/data-center-lists.php | ff1893a62b99eb1dfe2ba2743093efe103b38562e5294069f4b3e40662cb8012 | 2026-12-25 |
| DC106300 | 7 | Data center | Austin Data Center 2 LLC | 2025-01-15 | Jan. 15, 2025 |  | No day given | in force | In force | Design, LLC | Austin Data Center 2 LLC | Austin Data Center 2 LLC | Google, LLC | Google, LLC |  |  | 01/15/2025 |  | https://comptroller.texas.gov/taxes/data-centers/data-center-lists.php | ff1893a62b99eb1dfe2ba2743093efe103b38562e5294069f4b3e40662cb8012 | 2026-12-25 |
| DC737649 | 8 | Data center | Bastrop Project One | 2023-12-06 | Dec. 6, 2023 |  | No day given | in force | In force | Ocean Blockchain LLC | Ocean Blockchain LLC | Ocean Blockchain LLC | Ocean Blockchain LLC | Ocean Blockchain LLC |  |  | 12/06/2023 |  | https://comptroller.texas.gov/taxes/data-centers/data-center-lists.php | ff1893a62b99eb1dfe2ba2743093efe103b38562e5294069f4b3e40662cb8012 | 2026-12-25 |
| DC463597 | 9 | Data center | Bexar 1 | 2026-07-24 | July 24, 2026 |  | No day given | in force | In force | Amazon Data Services, Inc. | Amazon Data Services, Inc. | Amazon Data Services, Inc. | Amazon Data Services, Inc. | Amazon Data Services, Inc. |  |  | 07/24/2026 |  | https://comptroller.texas.gov/taxes/data-centers/data-center-lists.php | ff1893a62b99eb1dfe2ba2743093efe103b38562e5294069f4b3e40662cb8012 | 2026-12-25 |
| DC719806 | 10 | Data center | C1 Dallas - Allen (LOT 1) LLC | 2024-11-01 | Nov. 1, 2024 |  | No day given | in force | In force | Oracle America Cloud Services LLC | C1 Dallas - Allen (LOT 1) LLC | C1 Dallas - Allen (LOT 1) LLC | C1 Dallas - Allen (LOT 1) LLC; Oracle America, Inc. | C1 Dallas - Allen (LOT 1) LLC and 1 more |  |  | 11/01/2024 |  | https://comptroller.texas.gov/taxes/data-centers/data-center-lists.php | ff1893a62b99eb1dfe2ba2743093efe103b38562e5294069f4b3e40662cb8012 | 2026-12-25 |
| DC037947 | 11 | Data center | C1 Richardson LLC Data Center | 2025-05-08 | May 8, 2025 |  | No day given | in force | In force | Coreweave, Inc. | C1 Richardson LLC | C1 Richardson LLC | C1 Richardson LLC | C1 Richardson LLC |  |  | 05/08/2025 |  | https://comptroller.texas.gov/taxes/data-centers/data-center-lists.php | ff1893a62b99eb1dfe2ba2743093efe103b38562e5294069f4b3e40662cb8012 | 2026-12-25 |
| DC536163 | 12 | Data center | Canadian Breaks Data Center | 2024-09-05 | Sept. 5, 2024 |  | No day given | in force | In force | American Bitcoin Operating LLC | Zephyr Infrastructure LLC | Zephyr Infrastructure LLC | Zephyr Infrastructure LLC | Zephyr Infrastructure LLC |  |  | 09/05/2024 |  | https://comptroller.texas.gov/taxes/data-centers/data-center-lists.php | ff1893a62b99eb1dfe2ba2743093efe103b38562e5294069f4b3e40662cb8012 | 2026-12-25 |
| DC961705 | 13 | Data center | Cedarvale, Barslow/Pyote TX Data Center | 2024-01-30 | Jan. 30, 2024 | 2026-03-15 | March 15, 2026 | ended | Ended | Ionic Digital Mining LLC | Ionic Digital Cedarvale LLC | Ionic Digital Cedarvale LLC | Ionic Digital Mining LLC | Ionic Digital Mining LLC | LD449964 |  | 01/30/2024 | 03/15/2026 | https://comptroller.texas.gov/taxes/data-centers/data-center-lists.php | ff1893a62b99eb1dfe2ba2743093efe103b38562e5294069f4b3e40662cb8012 | 2026-12-25 |
| DC470713 | 14 | Data center | Cipher Black Pearl LLC Data Center | 2024-02-15 | Feb. 15, 2024 | 2026-01-22 | Jan. 22, 2026 | ended | Ended | Cipher Black Pearl LLC | Cipher Black Pearl LLC | Cipher Black Pearl LLC | Cipher Black Pearl LLC | Cipher Black Pearl LLC | LD089477 |  | 02/15/2024 | 01/22/2026 | https://comptroller.texas.gov/taxes/data-centers/data-center-lists.php | ff1893a62b99eb1dfe2ba2743093efe103b38562e5294069f4b3e40662cb8012 | 2026-12-25 |
| DC453534 | 15 | Data center | Cipher Mining Technologies Inc. - Odessa Site | 2023-01-24 | Jan. 24, 2023 |  | No day given | in force | In force | Cipher Mining Technologies Inc. | Cipher Mining Technologies Inc. | Cipher Mining Technologies Inc. | Cipher Mining Technologies Inc. | Cipher Mining Technologies Inc. |  |  | 01/24/2023 |  | https://comptroller.texas.gov/taxes/data-centers/data-center-lists.php | ff1893a62b99eb1dfe2ba2743093efe103b38562e5294069f4b3e40662cb8012 | 2026-12-25 |
| DC071777 | 16 | Data center | Comanche AIDC | 2026-11-05 | Nov. 5, 2026 |  | No day given | in force | In force | Comanche Cloud LLC | InnoMatrix Comanche AIDC LLC | InnoMatrix Comanche AIDC LLC | InnoMatrix Comanche AIDC LLC | InnoMatrix Comanche AIDC LLC |  |  | 11/5/2026 |  | https://comptroller.texas.gov/taxes/data-centers/data-center-lists.php | ff1893a62b99eb1dfe2ba2743093efe103b38562e5294069f4b3e40662cb8012 | 2026-12-25 |
| DC931697 | 17 | Data center | CV Propco 1 – Building 2 | 2026-12-07 | Dec. 7, 2026 |  | No day given | in force | In force | Caldwell Valley Propco 1, LLC | Caldwell Valley Propco 1, LLC | Caldwell Valley Propco 1, LLC | Caldwell Valley Propco 1, LLC; Fleet I Equipment Holding, LLC | Caldwell Valley Propco 1, LLC and 1 more |  |  | 12/07/2026 |  | https://comptroller.texas.gov/taxes/data-centers/data-center-lists.php | ff1893a62b99eb1dfe2ba2743093efe103b38562e5294069f4b3e40662cb8012 | 2026-12-25 |
| DC401935 | 18 | Data center | CV Propco 2 – Building 3 | 2026-12-07 | Dec. 7, 2026 |  | No day given | in force | In force | Caldwell Valley Propco 2, LLC | Caldwell Valley Propco 2, LLC | Caldwell Valley Propco 2, LLC | Caldwell Valley Propco 2, LLC; Fleet I Equipment Holding, LLC | Caldwell Valley Propco 2, LLC and 1 more |  |  | 12/07/2026 |  | https://comptroller.texas.gov/taxes/data-centers/data-center-lists.php | ff1893a62b99eb1dfe2ba2743093efe103b38562e5294069f4b3e40662cb8012 | 2026-12-25 |
| DC157685 | 19 | Data center | CV Propco 2 – Building 4 | 2026-12-07 | Dec. 7, 2026 |  | No day given | in force | In force | Caldwell Valley Propco 2, LLC | Caldwell Valley Propco 2, LLC | Caldwell Valley Propco 2, LLC | Caldwell Valley Propco 2, LLC; Fleet I Equipment Holding, LLC | Caldwell Valley Propco 2, LLC and 1 more |  |  | 12/07/2026 |  | https://comptroller.texas.gov/taxes/data-centers/data-center-lists.php | ff1893a62b99eb1dfe2ba2743093efe103b38562e5294069f4b3e40662cb8012 | 2026-12-25 |
| DC319687 | 20 | Data center | CV Propco 3 – Building 3 | 2026-12-07 | Dec. 7, 2026 |  | No day given | in force | In force | Caldwell Valley Propco 3, LLC | Caldwell Valley Propco 3, LLC | Caldwell Valley Propco 3, LLC | Caldwell Valley Propco 3, LLC; Fleet I Equipment Holding, LLC | Caldwell Valley Propco 3, LLC and 1 more |  |  | 12/07/2026 |  | https://comptroller.texas.gov/taxes/data-centers/data-center-lists.php | ff1893a62b99eb1dfe2ba2743093efe103b38562e5294069f4b3e40662cb8012 | 2026-12-25 |
