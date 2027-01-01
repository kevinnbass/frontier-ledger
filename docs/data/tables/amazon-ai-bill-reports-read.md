# Bill reports searched for Amazon

Table `amazon-ai-bill-reports-read` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One committee or floor report on a bill that Amazon lobbied on.

Note: times_amazon_is_named counts every mention, most of them in passing or in footnotes.

- Rows: 505
- CSV: [amazon-ai-bill-reports-read.csv](amazon-ai-bill-reports-read.csv)
- Key: `analysis_id`
- Shown on the site at: `#/analysis/amazon-on-california-ai-bills`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| analysis_id | id | The state’s number for the report. |
| bill_key | string | State, session and number of the bill. |
| bill | string | Number of the bill. |
| printed | date | Day in the state’s file. |
| prepared_by | string | Committee or office. |
| times_amazon_is_named | integer | Times the word Amazon stands in the report. |
| amazon_side | string | Amazon’s side in the report. |
| file_in_state_export | string | File in the legislature’s bulk download. |
| sha256 | string | SHA-256 of that file. |
| reports_url | url | The legislature’s reports on the bill. |

## Rows

First 20 of 505 rows. The whole table is the CSV.

| analysis_id | bill_key | bill | printed | prepared_by | times_amazon_is_named | amazon_side | file_in_state_export | sha256 | reports_url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 317730 | ca-20192020-AB976 | AB 976 | 2019-03-22 | Assembly Privacy and Consumer Protection | 0 | none given | pubinfo_2019.zip/BILL_ANALYSIS_TBL_7313.lob | 86d4de118d20ec005ab6f48dafe13adc1950d79943bb960bb983853fb8defd4f | https://leginfo.legislature.ca.gov/faces/billAnalysisClient.xhtml?bill_id=201920200AB976 |
| 319073 | ca-20192020-AB976 | AB 976 | 2019-04-08 | Assembly Accountability and Administrative Review | 0 | none given | pubinfo_2019.zip/BILL_ANALYSIS_TBL_7339.lob | 7228a9e7a7a17aaf0cc5623fde21b34084da88294126397644fb392f2d403942 | https://leginfo.legislature.ca.gov/faces/billAnalysisClient.xhtml?bill_id=201920200AB976 |
| 320643 | ca-20192020-AB976 | AB 976 | 2019-04-23 | Assembly Appropriations | 0 | none given | pubinfo_2019.zip/BILL_ANALYSIS_TBL_2161.lob | 618ad130a39f6d0e0acca64c917d3988d71f31b407ec02d78829d44f72570d22 | https://leginfo.legislature.ca.gov/faces/billAnalysisClient.xhtml?bill_id=201920200AB976 |
| 323046 | ca-20192020-AB976 | AB 976 | 2019-05-21 | ASSEMBLY FLOOR ANALYSIS | 0 | none given | pubinfo_2019.zip/BILL_ANALYSIS_TBL_12013.lob | 152468f51381431cb1da268ab95bb066572b5b22ead8c547a7a7d2a20296184c | https://leginfo.legislature.ca.gov/faces/billAnalysisClient.xhtml?bill_id=201920200AB976 |
| 324720 | ca-20192020-AB976 | AB 976 | 2019-06-24 | Senate Governmental Organization | 0 | none given | pubinfo_2019.zip/BILL_ANALYSIS_TBL_13590.lob | a7f6ae63e782f14df147689b4ae2c7f6d1b8e3057f34f8e76e6aa732223867b4 | https://leginfo.legislature.ca.gov/faces/billAnalysisClient.xhtml?bill_id=201920200AB976 |
| 326659 | ca-20192020-AB976 | AB 976 | 2019-08-12 | Senate Appropriations | 0 | none given | pubinfo_2019.zip/BILL_ANALYSIS_TBL_8339.lob | 422bfe6f7b331a982ffb8000ed624e074f192f5fbba9eabd9b03d4e0790cb3ea | https://leginfo.legislature.ca.gov/faces/billAnalysisClient.xhtml?bill_id=201920200AB976 |
| 335740 | ca-20212022-AB13 | AB 13 | 2021-04-07 | Assembly Privacy and Consumer Protection | 0 | none given | pubinfo_2021.zip/BILL_ANALYSIS_TBL_6755.lob | d99cd06284beaf09eb24f3e0863134e3daaeb0e747d61e0cace202feb51911e7 | https://leginfo.legislature.ca.gov/faces/billAnalysisClient.xhtml?bill_id=202120220AB13 |
| 336698 | ca-20212022-AB13 | AB 13 | 2021-04-19 | Assembly Appropriations | 0 | none given | pubinfo_2021.zip/BILL_ANALYSIS_TBL_60.lob | 9066847e51277cb8b33bbdfd5321f85c323bcb0c18d401107f6c591dc94d4929 | https://leginfo.legislature.ca.gov/faces/billAnalysisClient.xhtml?bill_id=202120220AB13 |
| 339457 | ca-20212022-AB13 | AB 13 | 2021-05-25 | ASSEMBLY FLOOR ANALYSIS | 0 | none given | pubinfo_2021.zip/BILL_ANALYSIS_TBL_7514.lob | 83b3a5ae51281af06b46390ed25bd72aa28f784852c4b1a9fc821ebfbfd84c26 | https://leginfo.legislature.ca.gov/faces/billAnalysisClient.xhtml?bill_id=202120220AB13 |
| 340189 | ca-20212022-AB13 | AB 13 | 2021-06-18 | Senate Governmental Organization | 0 | none given | pubinfo_2021.zip/BILL_ANALYSIS_TBL_10616.lob | 76551db5da43c3dea7a141d321330e1d950103569e46cc321fd4e37443d05516 | https://leginfo.legislature.ca.gov/faces/billAnalysisClient.xhtml?bill_id=202120220AB13 |
| 341689 | ca-20212022-AB13 | AB 13 | 2021-07-09 | Senate Judiciary | 1 | none given | pubinfo_2021.zip/BILL_ANALYSIS_TBL_2336.lob | 6ecf3d431af0fc6e661c61a5d977c01e8084a11790513b177225dcd6e9f37ca6 | https://leginfo.legislature.ca.gov/faces/billAnalysisClient.xhtml?bill_id=202120220AB13 |
| 342038 | ca-20212022-AB13 | AB 13 | 2021-08-13 | Senate Appropriations | 0 | none given | pubinfo_2021.zip/BILL_ANALYSIS_TBL_1000.lob | 8b62a2bd757b9015c91cce6a10dce938381c2094a36d513790e14e6cfc6467be | https://leginfo.legislature.ca.gov/faces/billAnalysisClient.xhtml?bill_id=202120220AB13 |
| 353889 | ca-20212022-AB13 | AB 13 | 2022-08-05 | Senate Appropriations | 0 | none given | pubinfo_2021.zip/BILL_ANALYSIS_TBL_20371.lob | 86b90ae4c5bcd74d396d0679a90f9a19ac14a580a393ef4ea98b20504cda3a39 | https://leginfo.legislature.ca.gov/faces/billAnalysisClient.xhtml?bill_id=202120220AB13 |
| 354050 | ca-20212022-AB13 | AB 13 | 2022-08-10 | Sen. Floor Analyses | 0 | none given | pubinfo_2021.zip/BILL_ANALYSIS_TBL_16301.lob | b337dcdbbe732e142d07d9165d11fc179cdc649f90ab1816f98e7b4c22304c97 | https://leginfo.legislature.ca.gov/faces/billAnalysisClient.xhtml?bill_id=202120220AB13 |
| 355689 | ca-20212022-AB13 | AB 13 | 2022-08-24 | ASSEMBLY FLOOR ANALYSIS | 0 | none given | pubinfo_2021.zip/BILL_ANALYSIS_TBL_19302.lob | 4e0b19a4a74d5d62ffdfe523be9c7a759c30565caa6f56f78b44400d59e10d59 | https://leginfo.legislature.ca.gov/faces/billAnalysisClient.xhtml?bill_id=202120220AB13 |
| 346975 | ca-20212022-AB1651 | AB 1651 | 2022-04-19 | Assembly Labor and Employment | 1 | none given | pubinfo_2021.zip/BILL_ANALYSIS_TBL_12648.lob | f0b780ef72052425f1b3a72ff01cb37155d41199f961f780923fcf20c90dc987 | https://leginfo.legislature.ca.gov/faces/billAnalysisClient.xhtml?bill_id=202120220AB1651 |
| 372893 | ca-20232024-AB2013 | AB 2013 | 2024-04-28 | Assembly Privacy and Consumer Protection | 0 | none given | pubinfo_2023.zip/BILL_ANALYSIS_TBL_18421.lob | d9014d748babe3227f74deba90440111e17c655ce6adb4ec999cbb919b5fe4e3 | https://leginfo.legislature.ca.gov/faces/billAnalysisClient.xhtml?bill_id=202320240AB2013 |
| 373673 | ca-20232024-AB2013 | AB 2013 | 2024-05-08 | ASSEMBLY FLOOR ANALYSIS | 0 | none given | pubinfo_2023.zip/BILL_ANALYSIS_TBL_9937.lob | 4dcd2a4c3128afcf9f7d127146d61dcd2875ab6a4a88f3428a2ca30b8a5a5156 | https://leginfo.legislature.ca.gov/faces/billAnalysisClient.xhtml?bill_id=202320240AB2013 |
| 376771 | ca-20232024-AB2013 | AB 2013 | 2024-06-21 | Senate Judiciary | 0 | none given | pubinfo_2023.zip/BILL_ANALYSIS_TBL_21536.lob | 6f1ea874bd1cd7acf51d4e2680f2c2e3d5c28a51bb1c579baacd773dfd10717b | https://leginfo.legislature.ca.gov/faces/billAnalysisClient.xhtml?bill_id=202320240AB2013 |
| 377678 | ca-20232024-AB2013 | AB 2013 | 2024-06-28 | Sen. Floor Analyses | 0 | none given | pubinfo_2023.zip/BILL_ANALYSIS_TBL_21628.lob | 64fdd534ac92d34d69aa5026707f370e97596ea430234199dfa8320762184939 | https://leginfo.legislature.ca.gov/faces/billAnalysisClient.xhtml?bill_id=202320240AB2013 |
