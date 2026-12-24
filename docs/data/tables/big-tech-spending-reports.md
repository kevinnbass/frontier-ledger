# Big tech spending on property, by report

Table `big-tech-spending-reports` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One amount a company reported for property and equipment: a fiscal year, or the months since.

Note: Cash paid for property and equipment. Not all of it is for AI, and assets under finance leases are not in it. Microsoft’s fiscal year ends in June, Oracle’s in May. Never add a fiscal year to the months since.

- Rows: 32
- CSV: [big-tech-spending-reports.csv](big-tech-spending-reports.csv)
- Key: `spend_key`
- Shown on the site at: `#/analysis/big-tech-building-spending`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| company_id | big-tech-spending-by-company | company_id | 32 | 0 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| spend_key | id | Company number and fiscal year, or since and the last day. |
| company_id | id | SEC number of the company. |
| company | string | Name in plain words. |
| period | string | Fiscal year or months in words. |
| period_kind | string | year for a full fiscal year, since for the months after it. |
| fiscal_year | id | Year in which the fiscal year ends. |
| start | date | First day of the period. |
| end | date | Last day of the period. |
| months | integer | Length in months. |
| amount_usd | usd | Cash paid, from the newest report that prints the period. |
| first_reported_usd | usd | The amount in the first report that prints it. |
| restated | string | yes if the two differ. |
| year_before_usd | usd | The same months one year before. For since rows only. |
| line | string | Name of the line as the report prints it. |
| line_read_in | string | this report, or the report before where the newest is not in the SEC’s line data yet. |
| tag | string | The SEC’s label for the line. |
| form | string | 10-K for a yearly report, 10-Q for a quarterly one. |
| filed | date | Day the report was filed. |
| accession | id | SEC number of the report. |
| filing_url | url | The report on the SEC’s site. |

## Rows

All 32 rows.

| spend_key | company_id | company | period | period_kind | fiscal_year | start | end | months | amount_usd | first_reported_usd | restated | year_before_usd | line | line_read_in | tag | form | filed | accession | filing_url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1018724-2021 | 1018724 | Amazon | Fiscal 2021 | year | 2021 | 2021-01-01 | 2021-12-31 | 12 | 61053000000 | 61053000000 | no |  | Purchases of property and equipment | this report | PaymentsToAcquireProductiveAssets | 10-K | 2024-02-02 | 0001018724-24-000008 | https://www.sec.gov/Archives/edgar/data/1018724/000101872424000008/0001018724-24-000008-index.htm |
| 1018724-2022 | 1018724 | Amazon | Fiscal 2022 | year | 2022 | 2022-01-01 | 2022-12-31 | 12 | 63645000000 | 63645000000 | no |  | Purchases of property and equipment | this report | PaymentsToAcquireProductiveAssets | 10-K | 2025-02-07 | 0001018724-25-000004 | https://www.sec.gov/Archives/edgar/data/1018724/000101872425000004/0001018724-25-000004-index.htm |
| 1018724-2023 | 1018724 | Amazon | Fiscal 2023 | year | 2023 | 2023-01-01 | 2023-12-31 | 12 | 52729000000 | 52729000000 | no |  | Purchases of property and equipment | this report | PaymentsToAcquireProductiveAssets | 10-K | 2026-02-06 | 0001018724-26-000004 | https://www.sec.gov/Archives/edgar/data/1018724/000101872426000004/0001018724-26-000004-index.htm |
| 1018724-2024 | 1018724 | Amazon | Fiscal 2024 | year | 2024 | 2024-01-01 | 2024-12-31 | 12 | 82999000000 | 82999000000 | no |  | Purchases of property and equipment | this report | PaymentsToAcquireProductiveAssets | 10-K | 2026-02-06 | 0001018724-26-000004 | https://www.sec.gov/Archives/edgar/data/1018724/000101872426000004/0001018724-26-000004-index.htm |
| 1018724-2025 | 1018724 | Amazon | Fiscal 2025 | year | 2025 | 2025-01-01 | 2025-12-31 | 12 | 131819000000 | 131819000000 | no |  | Purchases of property and equipment | this report | PaymentsToAcquireProductiveAssets | 10-K | 2026-02-06 | 0001018724-26-000004 | https://www.sec.gov/Archives/edgar/data/1018724/000101872426000004/0001018724-26-000004-index.htm |
| 1018724-since-2026-09-30 | 1018724 | Amazon | 9 months to Sept. 30, 2026 | since |  | 2026-01-01 | 2026-09-30 | 9 | 175670000000 | 175670000000 | no | 92297000000 | Purchases of property and equipment | the report before | PaymentsToAcquireProductiveAssets | 10-Q | 2026-10-30 | 0001018724-26-000040 | https://www.sec.gov/Archives/edgar/data/1018724/000101872426000040/0001018724-26-000040-index.htm |
| 1652044-2021 | 1652044 | Alphabet (Google) | Fiscal 2021 | year | 2021 | 2021-01-01 | 2021-12-31 | 12 | 24640000000 | 24640000000 | no |  | Purchases of property and equipment | this report | PaymentsToAcquirePropertyPlantAndEquipment | 10-K | 2024-01-31 | 0001652044-24-000022 | https://www.sec.gov/Archives/edgar/data/1652044/000165204424000022/0001652044-24-000022-index.htm |
| 1652044-2022 | 1652044 | Alphabet (Google) | Fiscal 2022 | year | 2022 | 2022-01-01 | 2022-12-31 | 12 | 31485000000 | 31485000000 | no |  | Purchases of property and equipment | this report | PaymentsToAcquirePropertyPlantAndEquipment | 10-K | 2025-02-05 | 0001652044-25-000014 | https://www.sec.gov/Archives/edgar/data/1652044/000165204425000014/0001652044-25-000014-index.htm |
| 1652044-2023 | 1652044 | Alphabet (Google) | Fiscal 2023 | year | 2023 | 2023-01-01 | 2023-12-31 | 12 | 32251000000 | 32251000000 | no |  | Purchases of property and equipment | this report | PaymentsToAcquirePropertyPlantAndEquipment | 10-K | 2026-02-05 | 0001652044-26-000018 | https://www.sec.gov/Archives/edgar/data/1652044/000165204426000018/0001652044-26-000018-index.htm |
| 1652044-2024 | 1652044 | Alphabet (Google) | Fiscal 2024 | year | 2024 | 2024-01-01 | 2024-12-31 | 12 | 52535000000 | 52535000000 | no |  | Purchases of property and equipment | this report | PaymentsToAcquirePropertyPlantAndEquipment | 10-K | 2026-02-05 | 0001652044-26-000018 | https://www.sec.gov/Archives/edgar/data/1652044/000165204426000018/0001652044-26-000018-index.htm |
| 1652044-2025 | 1652044 | Alphabet (Google) | Fiscal 2025 | year | 2025 | 2025-01-01 | 2025-12-31 | 12 | 91447000000 | 91447000000 | no |  | Purchases of property and equipment | this report | PaymentsToAcquirePropertyPlantAndEquipment | 10-K | 2026-02-05 | 0001652044-26-000018 | https://www.sec.gov/Archives/edgar/data/1652044/000165204426000018/0001652044-26-000018-index.htm |
| 1652044-since-2026-09-30 | 1652044 | Alphabet (Google) | 9 months to Sept. 30, 2026 | since |  | 2026-01-01 | 2026-09-30 | 9 | 131953000000 | 131953000000 | no | 63596000000 | Purchases of property and equipment | the report before | PaymentsToAcquirePropertyPlantAndEquipment | 10-Q | 2026-10-29 | 0001652044-26-000084 | https://www.sec.gov/Archives/edgar/data/1652044/000165204426000084/0001652044-26-000084-index.htm |
| 1326801-2021 | 1326801 | Meta | Fiscal 2021 | year | 2021 | 2021-01-01 | 2021-12-31 | 12 | 18690000000 | 18567000000 | yes |  | Purchases of property and equipment | this report | PaymentsToAcquirePropertyPlantAndEquipment | 10-K | 2024-02-02 | 0001326801-24-000012 | https://www.sec.gov/Archives/edgar/data/1326801/000132680124000012/0001326801-24-000012-index.htm |
| 1326801-2022 | 1326801 | Meta | Fiscal 2022 | year | 2022 | 2022-01-01 | 2022-12-31 | 12 | 31186000000 | 31431000000 | yes |  | Purchases of property and equipment | this report | PaymentsToAcquirePropertyPlantAndEquipment | 10-K | 2025-01-30 | 0001326801-25-000017 | https://www.sec.gov/Archives/edgar/data/1326801/000132680125000017/0001326801-25-000017-index.htm |
| 1326801-2023 | 1326801 | Meta | Fiscal 2023 | year | 2023 | 2023-01-01 | 2023-12-31 | 12 | 27045000000 | 27266000000 | yes |  | Purchases of property and equipment | this report | PaymentsToAcquirePropertyPlantAndEquipment | 10-K | 2026-01-29 | 0001628280-26-003942 | https://www.sec.gov/Archives/edgar/data/1326801/000162828026003942/0001628280-26-003942-index.htm |
| 1326801-2024 | 1326801 | Meta | Fiscal 2024 | year | 2024 | 2024-01-01 | 2024-12-31 | 12 | 37256000000 | 37256000000 | no |  | Purchases of property and equipment | this report | PaymentsToAcquirePropertyPlantAndEquipment | 10-K | 2026-01-29 | 0001628280-26-003942 | https://www.sec.gov/Archives/edgar/data/1326801/000162828026003942/0001628280-26-003942-index.htm |
| 1326801-2025 | 1326801 | Meta | Fiscal 2025 | year | 2025 | 2025-01-01 | 2025-12-31 | 12 | 69691000000 | 69691000000 | no |  | Purchases of property and equipment | this report | PaymentsToAcquirePropertyPlantAndEquipment | 10-K | 2026-01-29 | 0001628280-26-003942 | https://www.sec.gov/Archives/edgar/data/1326801/000162828026003942/0001628280-26-003942-index.htm |
| 1326801-since-2026-09-30 | 1326801 | Meta | 9 months to Sept. 30, 2026 | since |  | 2026-01-01 | 2026-09-30 | 9 | 83055000000 | 83055000000 | no | 48308000000 | Purchases of property and equipment | the report before | PaymentsToAcquirePropertyPlantAndEquipment | 10-Q | 2026-10-22 | 0001628280-26-066773 | https://www.sec.gov/Archives/edgar/data/1326801/000162828026066773/0001628280-26-066773-index.htm |
| 789019-2021 | 789019 | Microsoft | Fiscal 2021 | year | 2021 | 2020-07-01 | 2021-06-30 | 12 | 20622000000 | 20622000000 | no |  | Additions to property and equipment | this report | PaymentsToAcquirePropertyPlantAndEquipment | 10-K | 2023-07-27 | 0000950170-23-035122 | https://www.sec.gov/Archives/edgar/data/789019/000095017023035122/0000950170-23-035122-index.htm |
| 789019-2022 | 789019 | Microsoft | Fiscal 2022 | year | 2022 | 2021-07-01 | 2022-06-30 | 12 | 23886000000 | 23886000000 | no |  | Additions to property and equipment | this report | PaymentsToAcquirePropertyPlantAndEquipment | 10-K | 2024-07-30 | 0000950170-24-087843 | https://www.sec.gov/Archives/edgar/data/789019/000095017024087843/0000950170-24-087843-index.htm |
| 789019-2023 | 789019 | Microsoft | Fiscal 2023 | year | 2023 | 2022-07-01 | 2023-06-30 | 12 | 28107000000 | 28107000000 | no |  | Additions to property and equipment | this report | PaymentsToAcquirePropertyPlantAndEquipment | 10-K | 2025-07-30 | 0000950170-25-100235 | https://www.sec.gov/Archives/edgar/data/789019/000095017025100235/0000950170-25-100235-index.htm |
| 789019-2024 | 789019 | Microsoft | Fiscal 2024 | year | 2024 | 2023-07-01 | 2024-06-30 | 12 | 44477000000 | 44477000000 | no |  | Additions to property and equipment | this report | PaymentsToAcquirePropertyPlantAndEquipment | 10-K | 2026-07-29 | 0001193125-26-323660 | https://www.sec.gov/Archives/edgar/data/789019/000119312526323660/0001193125-26-323660-index.htm |
| 789019-2025 | 789019 | Microsoft | Fiscal 2025 | year | 2025 | 2024-07-01 | 2025-06-30 | 12 | 64551000000 | 64551000000 | no |  | Additions to property and equipment | this report | PaymentsToAcquirePropertyPlantAndEquipment | 10-K | 2026-07-29 | 0001193125-26-323660 | https://www.sec.gov/Archives/edgar/data/789019/000119312526323660/0001193125-26-323660-index.htm |
| 789019-2026 | 789019 | Microsoft | Fiscal 2026 | year | 2026 | 2025-07-01 | 2026-06-30 | 12 | 115948000000 | 115948000000 | no |  | Additions to property and equipment | this report | PaymentsToAcquirePropertyPlantAndEquipment | 10-K | 2026-07-29 | 0001193125-26-323660 | https://www.sec.gov/Archives/edgar/data/789019/000119312526323660/0001193125-26-323660-index.htm |
| 789019-since-2026-09-30 | 789019 | Microsoft | 3 months to Sept. 30, 2026 | since |  | 2026-07-01 | 2026-09-30 | 3 | 39367000000 | 39367000000 | no | 19394000000 | Additions to property and equipment | the report before | PaymentsToAcquirePropertyPlantAndEquipment | 10-Q | 2026-10-28 | 0001193125-26-436133 | https://www.sec.gov/Archives/edgar/data/789019/000119312526436133/0001193125-26-436133-index.htm |
| 1341439-2021 | 1341439 | Oracle | Fiscal 2021 | year | 2021 | 2020-06-01 | 2021-05-31 | 12 | 2135000000 | 2135000000 | no |  | Capital expenditures | this report | PaymentsToAcquirePropertyPlantAndEquipment | 10-K | 2023-06-20 | 0000950170-23-028914 | https://www.sec.gov/Archives/edgar/data/1341439/000095017023028914/0000950170-23-028914-index.htm |
| 1341439-2022 | 1341439 | Oracle | Fiscal 2022 | year | 2022 | 2021-06-01 | 2022-05-31 | 12 | 4511000000 | 4511000000 | no |  | Capital expenditures | this report | PaymentsToAcquirePropertyPlantAndEquipment | 10-K | 2024-06-20 | 0000950170-24-075605 | https://www.sec.gov/Archives/edgar/data/1341439/000095017024075605/0000950170-24-075605-index.htm |
| 1341439-2023 | 1341439 | Oracle | Fiscal 2023 | year | 2023 | 2022-06-01 | 2023-05-31 | 12 | 8695000000 | 8695000000 | no |  | Capital expenditures | this report | PaymentsToAcquirePropertyPlantAndEquipment | 10-K | 2025-06-18 | 0000950170-25-087926 | https://www.sec.gov/Archives/edgar/data/1341439/000095017025087926/0000950170-25-087926-index.htm |
| 1341439-2024 | 1341439 | Oracle | Fiscal 2024 | year | 2024 | 2023-06-01 | 2024-05-31 | 12 | 6866000000 | 6866000000 | no |  | Capital expenditures | this report | PaymentsToAcquirePropertyPlantAndEquipment | 10-K | 2026-06-22 | 0001193125-26-277521 | https://www.sec.gov/Archives/edgar/data/1341439/000119312526277521/0001193125-26-277521-index.htm |
| 1341439-2025 | 1341439 | Oracle | Fiscal 2025 | year | 2025 | 2024-06-01 | 2025-05-31 | 12 | 21215000000 | 21215000000 | no |  | Capital expenditures | this report | PaymentsToAcquirePropertyPlantAndEquipment | 10-K | 2026-06-22 | 0001193125-26-277521 | https://www.sec.gov/Archives/edgar/data/1341439/000119312526277521/0001193125-26-277521-index.htm |
| 1341439-2026 | 1341439 | Oracle | Fiscal 2026 | year | 2026 | 2025-06-01 | 2026-05-31 | 12 | 55663000000 | 55663000000 | no |  | Capital expenditures | this report | PaymentsToAcquirePropertyPlantAndEquipment | 10-K | 2026-06-22 | 0001193125-26-277521 | https://www.sec.gov/Archives/edgar/data/1341439/000119312526277521/0001193125-26-277521-index.htm |
| 1341439-since-2026-11-30 | 1341439 | Oracle | 6 months to Nov. 30, 2026 | since |  | 2026-06-01 | 2026-11-30 | 6 | 59324000000 | 59324000000 | no | 20535000000 | Capital expenditures | the report before | PaymentsToAcquirePropertyPlantAndEquipment | 10-Q | 2026-12-15 | 0001193125-26-497485 | https://www.sec.gov/Archives/edgar/data/1341439/000119312526497485/0001193125-26-497485-index.htm |
