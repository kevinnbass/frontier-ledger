# White House visitor files

Table `wh-visitor-log-files` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One visitor file the White House published, with its number of records and the matches found in it.

Note: The first file covers all of 2021. The file for March 2024 has almost no arrival times, so for that month a visitor badge counts as an arrival. In the other files no record has a badge without an arrival time. Unconfirmed matches are names on the list without proof that the visitor is that person. They stand in no other table and in no count of meetings. The archive of the Biden White House ends with August 2024.

- Rows: 33
- CSV: [wh-visitor-log-files.csv](wh-visitor-log-files.csv)
- Key: `period`
- Shown on the site at: `#/analysis/white-house-ai-visits`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| period | id | Month the file covers, or 2021 for the whole year. |
| first_month | string | First month in the file, YYYY-MM. |
| last_month | string | Last month in the file, YYYY-MM. |
| records | integer | Records in the file. |
| records_with_arrival | integer | Records with an arrival time. |
| records_with_badge | integer | Records with a visitor badge. |
| badge_without_arrival | integer | Records with a badge but no arrival time. |
| confirmed_entries | integer | Entries in the table of visits. |
| unconfirmed_matches | integer | Entries that match a name on the list without proof. |
| unconfirmed_meetings | integer | Meetings in small groups those entries would add. |
| matches_ruled_out | integer | Entries that match a name but carry a different middle initial. |
| file_url | url | Address of the file. |
| read_on | date | Date the file was read. |
| file_sha256 | string | SHA-256 fingerprint of the file. |
| year | year | Year the file covers or falls in. |

## Rows

All 33 rows.

| period | first_month | last_month | records | records_with_arrival | records_with_badge | badge_without_arrival | confirmed_entries | unconfirmed_matches | unconfirmed_meetings | matches_ruled_out | file_url | read_on | file_sha256 | year |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 2021 | 2021-01 | 2021-12 | 41412 | 28055 | 14375 | 0 | 35 | 33 | 17 | 4 | https://bidenwhitehouse.archives.gov/wp-content/uploads/2022/04/2021_WAVES-ACCESS-RECORDS.csv | 2026-12-23 | f64f9dd87f857b3fef78e01bf6c9dfd31cda36a49cf5b0b4aa75c457f39162e7 | 2021 |
| 2022-01 | 2022-01 | 2022-01 | 1185 | 716 | 650 | 0 | 5 | 2 | 0 | 0 | https://bidenwhitehouse.archives.gov/wp-content/uploads/2022/05/2022.01_WAVES-ACCESS-RECORDS.csv | 2026-12-23 | 53da0afb175c32c3f1be44803e7f98666720145e912fdb80ac95554915f2992e | 2022 |
| 2022-02 | 2022-02 | 2022-02 | 2155 | 1335 | 1172 | 0 | 0 | 4 | 3 | 0 | https://bidenwhitehouse.archives.gov/wp-content/uploads/2022/05/2022.02_WAVES-ACCESS-RECORDS.csv | 2026-12-23 | ae1ba1df0b7890f14ef71be2cf65a62e97d641d1e71fc5d6bfc69d660855dd09 | 2022 |
| 2022-03 | 2022-03 | 2022-03 | 6065 | 4258 | 2932 | 0 | 5 | 4 | 1 | 0 | https://bidenwhitehouse.archives.gov/wp-content/uploads/2022/07/2022.03_WAVES-ACCESS-RECORDS-.csv | 2026-12-23 | c310aac0a96e328db6ca6b36401b6de9a7fbb26bba3f8b2eab3812ec7a2a7480 | 2022 |
| 2022-04 | 2022-04 | 2022-04 | 13524 | 9409 | 3700 | 0 | 15 | 5 | 1 | 1 | https://bidenwhitehouse.archives.gov/wp-content/uploads/2022/08/2022.04_WAVES-ACCESS-RECORDS.csv | 2026-12-23 | 3cba84f3b71ad69c8cf7a82077a88b847913cb1dedde04b0c33a265caada600e | 2022 |
| 2022-05 | 2022-05 | 2022-05 | 20105 | 13103 | 4027 | 0 | 2 | 8 | 3 | 3 | https://bidenwhitehouse.archives.gov/wp-content/uploads/2022/08/2022.05-WAVES-ACCESS-RECORDS.csv | 2026-12-23 | cac3f6ecf9e4839764a5e30b9a082e7208e2259fe3e362a914f420897e848ccc | 2022 |
| 2022-06 | 2022-06 | 2022-06 | 17400 | 12492 | 4416 | 0 | 2 | 7 | 6 | 6 | https://bidenwhitehouse.archives.gov/wp-content/uploads/2022/10/2022.06_WAVES-ACCESS-RECORDS.csv | 2026-12-23 | 1e61f7cea8a80ec1aa86a25d4312e7021cdcd319409cf14407e26cf11d65f8a1 | 2022 |
| 2022-07 | 2022-07 | 2022-07 | 39780 | 27752 | 5368 | 0 | 8 | 12 | 3 | 4 | https://bidenwhitehouse.archives.gov/wp-content/uploads/2022/10/2022.07_WAVES-ACCESS-RECORDS.csv | 2026-12-23 | b4a45b90435b4122952658e69db15442fca121d66fc9a67520524dbdc1dc0e51 | 2022 |
| 2022-08 | 2022-08 | 2022-08 | 31055 | 22152 | 4442 | 0 | 3 | 13 | 4 | 2 | https://bidenwhitehouse.archives.gov/wp-content/uploads/2022/11/2022.08_WAVES-ACCESS-RECORDS.csv | 2026-12-23 | 132f62f0948f24e42a6fb5ce099545fdcce25a14d6370c666ffdc4049b371d0b | 2022 |
| 2022-09 | 2022-09 | 2022-09 | 37269 | 23573 | 5834 | 0 | 3 | 20 | 6 | 9 | https://bidenwhitehouse.archives.gov/wp-content/uploads/2022/12/2022.09_WAVES-ACCESS-RECORDS.csv | 2026-12-23 | 62d63aa3cd333d62a360959267be316560e2cbf8f31e5ff9a4577385512aac0c | 2022 |
| 2022-10 | 2022-10 | 2022-10 | 39293 | 26418 | 6496 | 0 | 3 | 19 | 5 | 4 | https://bidenwhitehouse.archives.gov/wp-content/uploads/2023/01/2022.10_WAVES-ACCESS-RECORDS.csv | 2026-12-23 | 104f8e5d01ee789b70c4f2377bdf4ac9e03600f1fbd534b90d144851ac7e49f7 | 2022 |
| 2022-11 | 2022-11 | 2022-11 | 27938 | 19976 | 6369 | 0 | 2 | 3 | 2 | 7 | https://bidenwhitehouse.archives.gov/wp-content/uploads/2023/02/2022.11_WAVES-ACCESS-RECORDS.csv | 2026-12-23 | 1a3d3a04f6c5f06e6870cb63c08fe517aa6f71ae83a0663538e2d7317004a3b0 | 2022 |
| 2022-12 | 2022-12 | 2022-12 | 87061 | 57275 | 7640 | 0 | 13 | 30 | 3 | 12 | https://bidenwhitehouse.archives.gov/wp-content/uploads/2023/03/2022.12_WAVES-ACCESS-RECORDS.csv | 2026-12-23 | a2d32b6c33982f8cf7750bc006739aa9e76869ae8b9192fc24b2b7f788cbe49f | 2022 |
| 2023-01 | 2023-01 | 2023-01 | 34734 | 26007 | 6766 | 0 | 2 | 13 | 5 | 2 | https://bidenwhitehouse.archives.gov/wp-content/uploads/2023/04/2023.01_WAVES-ACCESS-RECORDS.csv | 2026-12-23 | 14f7f479074455a43efbdb7da5a285b625719493ace22446298169c840fb1c55 | 2023 |
| 2023-02 | 2023-02 | 2023-02 | 45610 | 33686 | 7707 | 0 | 1 | 16 | 8 | 5 | https://bidenwhitehouse.archives.gov/wp-content/uploads/2023/05/2023.02_WAVES-ACCESS-RECORDS.csv | 2026-12-23 | 441ff2a38c54ea021c716beec88ff9d6054e1ae0bde7caa7c9bf74658a4d17ad | 2023 |
| 2023-03 | 2023-03 | 2023-03 | 69770 | 50103 | 9825 | 0 | 23 | 28 | 7 | 5 | https://bidenwhitehouse.archives.gov/wp-content/uploads/2023/06/2023.03_WAVES-ACCESS-RECORDS.csv | 2026-12-23 | dc4e97471b9e0e36af8bf5423ddcc4694923724aff76afd80b1cbec750e24646 | 2023 |
| 2023-04 | 2023-04 | 2023-04 | 69858 | 47220 | 9569 | 0 | 17 | 22 | 5 | 10 | https://bidenwhitehouse.archives.gov/wp-content/uploads/2023/07/2023.04_WAVES-ACCESS-RECORDS.csv | 2026-12-23 | 1b12408809bb486b80e519d84657a6d1daea0586ddec6eea7ee9da274937f346 | 2023 |
| 2023-05 | 2023-05 | 2023-05 | 83402 | 61643 | 10781 | 0 | 33 | 32 | 10 | 10 | https://bidenwhitehouse.archives.gov/wp-content/uploads/2023/08/2023.05_WAVES-ACCESS-RECORDS.csv | 2026-12-23 | 19ff6a4fc863685fb361b84f74d55c6f52d23bcaa93bc2f0bf2ad089ba186fea | 2023 |
| 2023-06 | 2023-06 | 2023-06 | 94836 | 63652 | 10529 | 0 | 20 | 26 | 8 | 10 | https://bidenwhitehouse.archives.gov/wp-content/uploads/2023/09/2023.06_WAVES-ACCESS-RECORDS.csv | 2026-12-23 | 015c8f17d3d59c9b7ec90f38da5cc978fa9259e38293ee751519cacc5bef0fa2 | 2023 |
| 2023-07 | 2023-07 | 2023-07 | 84905 | 58611 | 9851 | 0 | 22 | 31 | 14 | 13 | https://bidenwhitehouse.archives.gov/wp-content/uploads/2023/10/2023.07_WAVES-ACCESS-RECORDS.csv | 2026-12-23 | cfadc7266ec21e651a7fcae79b2b9036af71a73c42494c319f6d23a42df31f84 | 2023 |
| 2023-08 | 2023-08 | 2023-08 | 44452 | 32729 | 6638 | 0 | 2 | 13 | 8 | 7 | https://bidenwhitehouse.archives.gov/wp-content/uploads/2023/11/2023.08_WAVES-ACCESS-RECORDS.csv | 2026-12-23 | 5a20af94b580c9233337d923de57d799c6d9d64e4a04fcb776049accf1c37a06 | 2023 |
| 2023-09 | 2023-09 | 2023-09 | 70308 | 49947 | 10682 | 0 | 32 | 30 | 11 | 11 | https://bidenwhitehouse.archives.gov/wp-content/uploads/2023/12/2023.09_WAVES-ACCESS-RECORDS.csv | 2026-12-23 | 4b9cfe05201650278976aba1cb66b288533588446400143646157f69d71f3d9a | 2023 |
| 2023-10 | 2023-10 | 2023-10 | 83315 | 51821 | 8832 | 0 | 25 | 42 | 12 | 8 | https://bidenwhitehouse.archives.gov/wp-content/uploads/2024/01/2023.10_WAVES-ACCESS-RECORDS.csv | 2026-12-23 | 1fcbbbc912dbdc2407a124075ce45d2a66e755e63c19a2714389be9dd2a01ae0 | 2023 |
| 2023-11 | 2023-11 | 2023-11 | 39888 | 28843 | 8113 | 0 | 4 | 15 | 6 | 4 | https://bidenwhitehouse.archives.gov/wp-content/uploads/2024/02/2023.11_WAVES-ACCESS-RECORDS.csv | 2026-12-23 | 53205051c6e82540d073e6b7bbe0c8323b5fbb746ad68194361328833dd5929f | 2023 |
| 2023-12 | 2023-12 | 2023-12 | 122138 | 93913 | 7002 | 0 | 15 | 48 | 9 | 17 | https://bidenwhitehouse.archives.gov/wp-content/uploads/2024/03/2023.12_WAVES-ACCESS-RECORDS.csv | 2026-12-23 | 8c30977d34321a5a90a569ae8aba454b79610ca137335a2f7dc45d6cc29ffc8a | 2023 |
| 2024-01 | 2024-01 | 2024-01 | 48634 | 32419 | 7213 | 0 | 21 | 23 | 8 | 2 | https://bidenwhitehouse.archives.gov/wp-content/uploads/2024/04/2024.01_WAVES-ACCESS-RECORDS.csv | 2026-12-23 | d9b780f6d1b1ac6ad4f03bb0fb61981afe5237a60e2fbd932ba57ac89d16415d | 2024 |
| 2024-02 | 2024-02 | 2024-02 | 52727 | 38559 | 11173 | 0 | 35 | 21 | 7 | 4 | https://bidenwhitehouse.archives.gov/wp-content/uploads/2024/06/2024.02_WAVES-Access-Records.csv | 2026-12-23 | 36e256094f587ab1155f937ec5506fd15b21d10060a76bbb9a1a4efc1a3a9bf8 | 2024 |
| 2024-03 | 2024-03 | 2024-03 | 85040 | 279 | 11649 | 11582 | 15 | 29 | 10 | 13 | https://bidenwhitehouse.archives.gov/wp-content/uploads/2024/07/2024.03_WAVES-Access-Records.csv | 2026-12-23 | 6d39e616b80baa1ee3bbce136f32abcf6f74afb8c66314c0b939ce4c29480af2 | 2024 |
| 2024-04 | 2024-04 | 2024-04 | 81637 | 56797 | 11970 | 0 | 16 | 25 | 8 | 10 | https://bidenwhitehouse.archives.gov/wp-content/uploads/2024/08/2024.04_WAVES-Access-Records.csv | 2026-12-23 | a2ede06db17c62c4a322d5ce75f6de678ed161de422fbdf3165f5cc0934987f7 | 2024 |
| 2024-05 | 2024-05 | 2024-05 | 87040 | 62513 | 12145 | 0 | 14 | 40 | 11 | 11 | https://bidenwhitehouse.archives.gov/wp-content/uploads/2024/09/2024.05_WAVES-Access-Records.csv | 2026-12-23 | 743998ded18266a6e296ef00a4afc31c42375d256dcaadb1e1369a1060c02ad9 | 2024 |
| 2024-06 | 2024-06 | 2024-06 | 90735 | 67729 | 11235 | 0 | 15 | 38 | 11 | 6 | https://bidenwhitehouse.archives.gov/wp-content/uploads/2024/10/2024.06_WAVES-Access-Records.csv | 2026-12-23 | f75d8c656aa4db667eb2cbbc542df1352869558238600f6167efe11e16f1e101 | 2024 |
| 2024-07 | 2024-07 | 2024-07 | 89356 | 60129 | 9884 | 0 | 10 | 25 | 5 | 9 | https://bidenwhitehouse.archives.gov/wp-content/uploads/2024/11/2024.07_WAVES-Access-Records.csv | 2026-12-23 | 3299bcfe8cc1a5013e8b9a05f14ed94b4e2ded3a760a107402010c5d6c12fe8a | 2024 |
| 2024-08 | 2024-08 | 2024-08 | 43783 | 32660 | 6844 | 0 | 6 | 8 | 3 | 5 | https://bidenwhitehouse.archives.gov/wp-content/uploads/2025/01/2024.08_WAVES-Access-Records.csv | 2026-12-23 | 416b457cba1089e85f1d9b5cd843d19c348c1e836b216ed71b0b1fdf3fa856d8 | 2024 |
