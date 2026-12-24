# Nvidia stock sold by insiders

Table `nvidia-insider-sales` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One day of stock sales by one Nvidia officer or director, as one SEC form reports it.

Note: SEC forms filed Jan. 1, 2023 to Nov. 23, 2026. Sales only: gifts, shares kept for taxes and uses of options are not sales. An amended form that repeats a sale is not counted again. Shares are in today’s count, after the ten-for-one split of June 7, 2024. Forms filed later are missing.

- Rows: 323
- CSV: [nvidia-insider-sales.csv](nvidia-insider-sales.csv)
- Key: `sale_key`
- Shown on the site at: `#/analysis/nvidia-insider-sales`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| insider_id | nvidia-insiders | insider_id | 323 | 0 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| sale_key | id | SEC number of the form and day of sale. |
| insider_id | id | SEC number of the person. |
| insider | string | Name in usual order. |
| insider_printed | string | Name as printed on the form. |
| office | string | Office in plain words. |
| office_printed | string | Office as printed. Blank for directors. |
| day | date | Day of the sale. |
| sale_lines | integer | Sale lines on the form for that day. |
| shares | integer | Shares sold, in today’s count. |
| average_price_usd | usd | Average price of one share in today’s count. |
| dollars_usd | usd | Shares times price, all lines. |
| shares_printed | integer | Shares sold as printed. |
| average_price_printed_usd | usd | Average price in the shares of the form. |
| plan | string | yes or no as the form’s box on 10b5-1 plans says. not asked for forms from before the box. |
| plan_in_a_note | string | yes if a footnote of a sale line names such a plan. |
| plan_adopted | date | Day the plan was adopted, if a footnote prints it. |
| second_copy | string | yes if a separate copy of the SEC’s forms holds the same sale lines. |
| form | string | SEC form number, with /A for an amended form. |
| filed | date | Day the form was filed. |
| accession | id | SEC number of the form. |
| repeated_by | id | SEC number of an amended form that repeats the sale. |
| filing_url | url | The form on the SEC’s site. |

## Rows

First 20 of 323 rows. The whole table is the CSV.

| sale_key | insider_id | insider | insider_printed | office | office_printed | day | sale_lines | shares | average_price_usd | dollars_usd | shares_printed | average_price_printed_usd | plan | plan_in_a_note | plan_adopted | second_copy | form | filed | accession | repeated_by | filing_url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 0001045810-23-000002-2023-01-09 | 1199039 | Mark Stevens | STEVENS MARK A | Director |  | 2023-01-09 | 3 | 1200000 | 15.88 | 19061100.00 | 120000 | 158.84 | not asked | no |  | yes | 4 | 2023-01-11 | 0001045810-23-000002 |  | https://www.sec.gov/Archives/edgar/data/1045810/000104581023000002/wf-form4_167348377750508.xml |
| 0001045810-23-000002-2023-01-10 | 1199039 | Mark Stevens | STEVENS MARK A | Director |  | 2023-01-10 | 1 | 900000 | 15.79 | 14212800.00 | 90000 | 157.92 | not asked | no |  | yes | 4 | 2023-01-11 | 0001045810-23-000002 |  | https://www.sec.gov/Archives/edgar/data/1045810/000104581023000002/wf-form4_167348377750508.xml |
| 0001045810-23-000004-2023-01-12 | 1199039 | Mark Stevens | STEVENS MARK A | Director |  | 2023-01-12 | 1 | 450000 | 16.47 | 7411500.00 | 45000 | 164.70 | not asked | no |  | yes | 4 | 2023-01-17 | 0001045810-23-000004 |  | https://www.sec.gov/Archives/edgar/data/1045810/000104581023000004/wf-form4_167399011794948.xml |
| 0001045810-23-000004-2023-01-13 | 1199039 | Mark Stevens | STEVENS MARK A | Director |  | 2023-01-13 | 1 | 200000 | 16.74 | 3348400.00 | 20000 | 167.42 | not asked | no |  | yes | 4 | 2023-01-17 | 0001045810-23-000004 |  | https://www.sec.gov/Archives/edgar/data/1045810/000104581023000004/wf-form4_167399011794948.xml |
| 0001045810-23-000006-2023-01-26 | 1588670 | Colette Kress | Kress Colette | Chief financial officer | EVP & Chief Financial Officer | 2023-01-26 | 1 | 107410 | 20.00 | 2148200.00 | 10741 | 200.00 | not asked | yes |  | yes | 4 | 2023-01-27 | 0001045810-23-000006 | 0001045810-23-000050 | https://www.sec.gov/Archives/edgar/data/1045810/000104581023000006/wf-form4_167486488448198.xml |
| 0001045810-23-000008-2023-01-27 | 1283854 | Debora Shoquist | Shoquist Debora | Head of operations | EVP, Operations | 2023-01-27 | 1 | 235320 | 20.50 | 4824060.00 | 23532 | 205.00 | not asked | yes |  | yes | 4 | 2023-01-27 | 0001045810-23-000008 |  | https://www.sec.gov/Archives/edgar/data/1045810/000104581023000008/wf-form4_167487118994414.xml |
| 0001045810-23-000025-2023-02-24 | 1219888 | Dawn Hudson | HUDSON DAWN E | Director |  | 2023-02-24 | 1 | 75000 | 23.04 | 1728002.25 | 7500 | 230.40 | not asked | no |  | yes | 4 | 2023-02-28 | 0001045810-23-000025 |  | https://www.sec.gov/Archives/edgar/data/1045810/000104581023000025/wf-form4_167762154912359.xml |
| 0001045810-23-000024-2023-02-27 | 1190270 | Mark Perry | PERRY MARK L | Director |  | 2023-02-27 | 4 | 200000 | 23.64 | 4727428.01 | 20000 | 236.37 | not asked | no |  | yes | 4 | 2023-02-28 | 0001045810-23-000024 |  | https://www.sec.gov/Archives/edgar/data/1045810/000104581023000024/wf-form4_167762152866810.xml |
| 0001045810-23-000048-2023-03-13 | 1588670 | Colette Kress | Kress Colette | Chief financial officer | EVP & Chief Financial Officer | 2023-03-13 | 6 | 60000 | 22.93 | 1375747.08 | 6000 | 229.29 | not asked | yes |  | yes | 4 | 2023-03-14 | 0001045810-23-000048 |  | https://www.sec.gov/Archives/edgar/data/1045810/000104581023000048/wf-form4_167882506077586.xml |
| 0001045810-23-000065-2023-03-30 | 1219888 | Dawn Hudson | HUDSON DAWN E | Director |  | 2023-03-30 | 1 | 50000 | 27.46 | 1372765.00 | 5000 | 274.55 | no | no |  | yes | 4 | 2023-03-31 | 0001045810-23-000065 |  | https://www.sec.gov/Archives/edgar/data/1045810/000104581023000065/wf-form4_168030243036492.xml |
| 0001045810-23-000085-2023-05-18 | 1283854 | Debora Shoquist | Shoquist Debora | Head of operations | EVP, Operations | 2023-05-18 | 1 | 230840 | 30.50 | 7040620.00 | 23084 | 305.00 | yes | yes | 2022-03-03 | yes | 4 | 2023-05-22 | 0001045810-23-000085 |  | https://www.sec.gov/Archives/edgar/data/1045810/000104581023000085/wf-form4_168478772714126.xml |
| 0001225208-23-006291-2023-05-26 | 1197647 | Tench Coxe | COXE TENCH | Director |  | 2023-05-26 | 1 | 1000000 | 37.90 | 37900000.00 | 100000 | 379.00 | no | no |  | yes | 4 | 2023-05-31 | 0001225208-23-006291 |  | https://www.sec.gov/Archives/edgar/data/1045810/000122520823006291/doc4.xml |
| 0001045810-23-000101-2023-05-26 | 1636665 | Persis Drell | Drell Persis | Director |  | 2023-05-26 | 1 | 78000 | 38.60 | 3011041.80 | 7800 | 386.03 | no | no |  | yes | 4 | 2023-05-31 | 0001045810-23-000101 |  | https://www.sec.gov/Archives/edgar/data/1045810/000104581023000101/wk-form4_1685568019.xml |
| 0001045810-23-000103-2023-05-30 | 1588670 | Colette Kress | Kress Colette | Chief financial officer | EVP & Chief Financial Officer | 2023-05-30 | 13 | 61240 | 40.65 | 2489467.53 | 6124 | 406.51 | yes | yes | 2022-03-24 | yes | 4 | 2023-06-01 | 0001045810-23-000103 |  | https://www.sec.gov/Archives/edgar/data/1045810/000104581023000103/wk-form4_1685651792.xml |
| 0001045810-23-000105-2023-06-01 | 1818224 | John Dabiri | Dabiri John | Director |  | 2023-06-01 | 1 | 3830 | 38.49 | 147412.87 | 383 | 384.89 | yes | yes | 2023-03-01 | yes | 4 | 2023-06-05 | 0001045810-23-000105 |  | https://www.sec.gov/Archives/edgar/data/1045810/000104581023000105/wk-form4_1686009736.xml |
| 0001045810-23-000107-2023-06-02 | 1197650 | Harvey Jones | JONES HARVEY C | Director |  | 2023-06-02 | 1 | 702050 | 40.50 | 28433025.00 | 70205 | 405.00 | no | no |  | yes | 4 | 2023-06-06 | 0001045810-23-000107 |  | https://www.sec.gov/Archives/edgar/data/1045810/000104581023000107/wk-form4_1686085076.xml |
| 0001045810-23-000109-2023-06-07 | 1219888 | Dawn Hudson | HUDSON DAWN E | Director |  | 2023-06-07 | 1 | 35000 | 38.40 | 1344108.15 | 3500 | 384.03 | no | no |  | yes | 4 | 2023-06-09 | 0001045810-23-000109 |  | https://www.sec.gov/Archives/edgar/data/1045810/000104581023000109/wk-form4_1686341558.xml |
| 0001045810-23-000113-2023-06-13 | 1197650 | Harvey Jones | JONES HARVEY C | Director |  | 2023-06-13 | 9 | 1197950 | 40.32 | 48297292.99 | 119795 | 403.17 | no | no |  | yes | 4 | 2023-06-14 | 0001045810-23-000113 |  | https://www.sec.gov/Archives/edgar/data/1045810/000104581023000113/wk-form4_1686776037.xml |
| 0001225208-23-006913-2023-06-14 | 1197647 | Tench Coxe | COXE TENCH | Director |  | 2023-06-14 | 1 | 500000 | 42.22 | 21107720.00 | 50000 | 422.15 | no | no |  | yes | 4 | 2023-06-16 | 0001225208-23-006913 |  | https://www.sec.gov/Archives/edgar/data/1045810/000122520823006913/doc4.xml |
| 0001045810-23-000115-2023-06-14 | 1197652 | Brooke Seawell | SEAWELL A BROOKE | Director |  | 2023-06-14 | 1 | 8600 | 42.47 | 365233.40 | 860 | 424.69 | no | no |  | yes | 4 | 2023-06-15 | 0001045810-23-000115 |  | https://www.sec.gov/Archives/edgar/data/1045810/000104581023000115/wk-form4_1686862732.xml |
