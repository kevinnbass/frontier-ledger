# Lobbying from abroad, by year

Table `foreign-technology-lobbying-years` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One such company in one year.

Note: Federal lobbying reports, 2021 Q1 to 2026 Q3, posted by Dec. 23, 2026. The report posted last counts. Never add own spending and firms’ income. Reports marked no activity add nothing. 2026 has three quarters. The group china leaves out the TikTok joint venture and chip makers elsewhere.

- Rows: 119
- CSV: [foreign-technology-lobbying-years.csv](foreign-technology-lobbying-years.csv)
- Key: `company_year`
- Shown on the site at: `#/analysis/chinese-tech-lobbying`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| company | foreign-technology-lobbying | company | 119 | 0 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| company_year | id | Company and year. |
| company | string | Company the lobbying is for. |
| group | id | china, joint venture or chips abroad. |
| group_name | string | The group in words. |
| year | id | Year of the reports. |
| months | integer | Months covered: 9 in 2026. |
| own_filed | string | yes if there is an own report with activity. |
| own_usd | usd | Own reported spending. |
| own_first_nine_months_usd | usd | The part for January to September. |
| own_reports | integer | Own reports with activity. |
| own_reports_no_activity | integer | Own reports marked no activity. |
| own_printed_no_activity_usd | usd | Amounts printed on those. In no total. |
| firms_usd | usd | Income outside firms reported. |
| firms | integer | Outside firms with activity. |
| firms_reports | integer | Reports of outside firms, those without activity included. |
| subcontract_usd | usd | Income of firms hired by another firm. In no total. |
| latest_own_report_url | url | Latest own report of the year. |

## Rows

All 119 rows.

| company_year | company | group | group_name | year | months | own_filed | own_usd | own_first_nine_months_usd | own_reports | own_reports_no_activity | own_printed_no_activity_usd | firms_usd | firms | firms_reports | subcontract_usd | latest_own_report_url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Alibaba 2021 | Alibaba | china | Chinese technology company | 2021 | 12 | yes | 3090000 | 2340000 | 4 | 0 |  | 926325 | 7 | 24 |  | https://lda.gov/filings/public/filing/197ffa27-eded-450e-baf4-f662843cc00d/print/ |
| Alibaba 2022 | Alibaba | china | Chinese technology company | 2022 | 12 | yes | 2530000 | 1900000 | 4 | 0 |  | 1240000 | 6 | 24 |  | https://lda.gov/filings/public/filing/a03fc67e-e8bf-4ec7-897e-e1e798c4743d/print/ |
| Alibaba 2023 | Alibaba | china | Chinese technology company | 2023 | 12 | yes | 2620000 | 2010000 | 4 | 0 |  | 1290000 | 6 | 24 |  | https://lda.gov/filings/public/filing/77a393a3-13d9-41dc-84bc-6f94e0dddd25/print/ |
| Alibaba 2024 | Alibaba | china | Chinese technology company | 2024 | 12 | yes | 2620000 | 1880000 | 4 | 0 |  | 1280000 | 6 | 24 |  | https://lda.gov/filings/public/filing/eb4f83d7-2db6-4203-9cf6-e5605601e31d/print/ |
| Alibaba 2025 | Alibaba | china | Chinese technology company | 2025 | 12 | yes | 3360000 | 2490000 | 4 | 0 |  | 1730000 | 7 | 29 |  | https://lda.gov/filings/public/filing/4c129318-5900-4a20-b8bd-45f578bbdf04/print/ |
| Alibaba 2026 | Alibaba | china | Chinese technology company | 2026 | 9 | yes | 2550000 | 2550000 | 3 | 0 |  | 850000 | 7 | 14 |  | https://lda.gov/filings/public/filing/9e715ca9-8672-4aaf-a8e9-819f0f1156de/print/ |
| Ant Group 2021 | Ant Group | china | Chinese technology company | 2021 | 12 | yes | 1070000 | 950000 | 4 | 0 |  | 890000 | 1 | 7 |  | https://lda.gov/filings/public/filing/7d31fbfd-666b-4862-b576-1fc90c8cedac/print/ |
| Ant Group 2022 | Ant Group | china | Chinese technology company | 2022 | 12 | yes | 1090000 | 820000 | 4 | 0 |  | 490000 | 2 | 11 |  | https://lda.gov/filings/public/filing/3af036f1-3565-4790-b2c8-4f2f2c1a1b3f/print/ |
| Ant Group 2023 | Ant Group | china | Chinese technology company | 2023 | 12 | yes | 980000 | 740000 | 4 | 0 |  | 620000 | 2 | 8 |  | https://lda.gov/filings/public/filing/ce123938-1656-4c56-a9a0-0bdd560c7636/print/ |
| Ant Group 2024 | Ant Group | china | Chinese technology company | 2024 | 12 | yes | 610000 | 610000 | 3 | 1 | 150000 | 260000 | 1 | 8 |  | https://lda.gov/filings/public/filing/d8161218-1776-4852-bfc9-30a818eb8519/print/ |
| Ant Group 2025 | Ant Group | china | Chinese technology company | 2025 | 12 | yes | 1070000 | 660000 | 3 | 1 | 230000 | 530000 | 2 | 12 |  | https://lda.gov/filings/public/filing/0e429352-8283-4723-9ac5-c62c80e4aded/print/ |
| Ant Group 2026 | Ant Group | china | Chinese technology company | 2026 | 9 | yes | 790000 | 790000 | 2 | 1 | 250000 | 410000 | 2 | 6 |  | https://lda.gov/filings/public/filing/ea2f10dd-d7ea-4020-b998-ee3d7afba52d/print/ |
| ByteDance and TikTok 2021 | ByteDance and TikTok | china | Chinese technology company | 2021 | 12 | yes | 4740000 | 3630000 | 4 | 0 |  | 920000 | 3 | 13 |  | https://lda.gov/filings/public/filing/a66e5778-7ab7-4c65-b479-5b3444a9d89e/print/ |
| ByteDance and TikTok 2022 | ByteDance and TikTok | china | Chinese technology company | 2022 | 12 | yes | 4940000 | 3950000 | 4 | 0 |  | 970000 | 4 | 16 |  | https://lda.gov/filings/public/filing/0be6fdc0-09d9-4a96-9152-31da812491cf/print/ |
| ByteDance and TikTok 2023 | ByteDance and TikTok | china | Chinese technology company | 2023 | 12 | yes | 8740000 | 7390000 | 4 | 0 |  | 1610000 | 7 | 25 |  | https://lda.gov/filings/public/filing/b5c9895d-a72c-4272-b2b3-1b6e7684d5a7/print/ |
| ByteDance and TikTok 2024 | ByteDance and TikTok | china | Chinese technology company | 2024 | 12 | yes | 10360000 | 8060000 | 4 | 0 |  | 2180000 | 8 | 28 |  | https://lda.gov/filings/public/filing/35562b3f-45ca-40dc-b239-6d4abcae144e/print/ |
| ByteDance and TikTok 2025 | ByteDance and TikTok | china | Chinese technology company | 2025 | 12 | yes | 8330000 | 6650000 | 4 | 0 |  | 2360000 | 6 | 24 |  | https://lda.gov/filings/public/filing/46c451b1-14e0-4e18-b3bc-3824fb910768/print/ |
| ByteDance and TikTok 2026 | ByteDance and TikTok | china | Chinese technology company | 2026 | 9 | yes | 3620000 | 3620000 | 3 | 0 |  | 1280000 | 6 | 17 |  | https://lda.gov/filings/public/filing/08dd9286-d7a7-4701-a50f-5d100c389532/print/ |
| DJI 2021 | DJI | china | Chinese technology company | 2021 | 12 | yes | 860000 | 860000 | 3 | 1 | 140000 | 520000 | 2 | 10 |  | https://lda.gov/filings/public/filing/e1fa0fea-5df5-450a-a3af-e906c9951970/print/ |
| DJI 2022 | DJI | china | Chinese technology company | 2022 | 12 | yes | 1470000 | 1070000 | 4 | 0 |  | 1190000 | 4 | 12 |  | https://lda.gov/filings/public/filing/dd86297f-695e-448c-8793-01f4b3c91917/print/ |
| DJI 2023 | DJI | china | Chinese technology company | 2023 | 12 | yes | 1600000 | 1200000 | 4 | 0 |  | 1420000 | 4 | 13 |  | https://lda.gov/filings/public/filing/ed28a8d0-e1de-4d16-9ba6-1be3f05a19df/print/ |
| DJI 2024 | DJI | china | Chinese technology company | 2024 | 12 | yes | 1430000 | 1050000 | 4 | 0 |  | 1312500 | 6 | 18 |  | https://lda.gov/filings/public/filing/58ceb53f-d2ff-49fb-a408-d95c4b08e850/print/ |
| DJI 2025 | DJI | china | Chinese technology company | 2025 | 12 | yes | 2200000 | 1560000 | 4 | 0 |  | 1460000 | 5 | 17 |  | https://lda.gov/filings/public/filing/125d0845-9125-4255-9cf7-3d203f4a4aeb/print/ |
| DJI 2026 | DJI | china | Chinese technology company | 2026 | 9 | yes | 580000 | 580000 | 3 | 0 |  | 532500 | 4 | 9 |  | https://lda.gov/filings/public/filing/34acdd5d-2792-4041-97d9-2e16d44e7773/print/ |
| Tencent 2021 | Tencent | china | Chinese technology company | 2021 | 12 | yes | 1320000 | 1020000 | 4 | 0 |  | 800000 | 2 | 11 |  | https://lda.gov/filings/public/filing/b0a895f9-aed3-4308-81f0-8de0ee04dc85/print/ |
| Tencent 2022 | Tencent | china | Chinese technology company | 2022 | 12 | yes | 1240000 | 940000 | 4 | 0 |  | 800000 | 1 | 4 |  | https://lda.gov/filings/public/filing/d67e4745-3227-4b9b-a6d2-5023bb3cb7e4/print/ |
| Tencent 2023 | Tencent | china | Chinese technology company | 2023 | 12 | yes | 1220000 | 930000 | 4 | 0 |  | 800000 | 1 | 4 |  | https://lda.gov/filings/public/filing/cd8989ae-4e3a-45c9-a5f9-770e0a455562/print/ |
| Tencent 2024 | Tencent | china | Chinese technology company | 2024 | 12 | yes | 1120000 | 870000 | 4 | 0 |  | 800000 | 1 | 4 |  | https://lda.gov/filings/public/filing/15e688ed-fab8-40bd-9a20-1cd320cf4fc2/print/ |
| Tencent 2025 | Tencent | china | Chinese technology company | 2025 | 12 | yes | 4240000 | 2680000 | 4 | 0 |  | 4040000 | 6 | 15 |  | https://lda.gov/filings/public/filing/c8ffef2f-cd0a-4e2e-85dd-1d72fe5ec7a1/print/ |
| Tencent 2026 | Tencent | china | Chinese technology company | 2026 | 9 | yes | 3870000 | 3870000 | 3 | 0 |  | 3305000 | 6 | 12 |  | https://lda.gov/filings/public/filing/b0b85854-2610-452d-a96c-5a1055a776c2/print/ |
| Lenovo 2021 | Lenovo | china | Chinese technology company | 2021 | 12 | no |  |  | 0 | 0 |  | 200000 | 1 | 4 |  |  |
| Lenovo 2022 | Lenovo | china | Chinese technology company | 2022 | 12 | no |  |  | 0 | 0 |  | 120000 | 2 | 5 |  |  |
| Lenovo 2023 | Lenovo | china | Chinese technology company | 2023 | 12 | yes | 140000 |  | 1 | 0 |  | 100000 | 1 | 8 |  | https://lda.gov/filings/public/filing/56e23eb1-7abe-4271-9e54-1105925eed1c/print/ |
| Lenovo 2024 | Lenovo | china | Chinese technology company | 2024 | 12 | yes | 820000 | 540000 | 4 | 0 |  | 400000 | 1 | 5 |  | https://lda.gov/filings/public/filing/50628da1-bc4f-4fae-b7a2-a5d41b08c208/print/ |
| Lenovo 2025 | Lenovo | china | Chinese technology company | 2025 | 12 | yes | 1350000 | 930000 | 4 | 0 |  | 710000 | 3 | 9 |  | https://lda.gov/filings/public/filing/4e337054-4657-48fb-9f45-38340b575f4a/print/ |
| Lenovo 2026 | Lenovo | china | Chinese technology company | 2026 | 9 | yes | 1710000 | 1710000 | 3 | 0 |  | 570000 | 3 | 9 |  | https://lda.gov/filings/public/filing/8f56103a-84b5-4467-b77c-7b176bca726c/print/ |
| Huawei 2021 | Huawei | china | Chinese technology company | 2021 | 12 | yes | 3590000 | 2610000 | 4 | 4 |  | 1538000 | 9 | 26 |  | https://lda.gov/filings/public/filing/58ffce95-2fd1-42ad-8a20-b701af271075/print/ |
| Huawei 2022 | Huawei | china | Chinese technology company | 2022 | 12 | yes | 3156000 | 2406000 | 4 | 4 |  | 1494997 | 7 | 28 |  | https://lda.gov/filings/public/filing/d95bd256-fb0c-4925-a62d-0dc73c91004b/print/ |
| Huawei 2023 | Huawei | china | Chinese technology company | 2023 | 12 | yes | 1040000 | 1040000 | 2 | 2 | 390000 | 420000 | 3 | 14 |  | https://lda.gov/filings/public/filing/2797b5eb-bd88-4fe8-b40e-43777d719159/print/ |
| Huawei 2024 | Huawei | china | Chinese technology company | 2024 | 12 | no |  |  | 0 | 4 |  |  | 0 | 0 |  | https://lda.gov/filings/public/filing/55fa8b5f-5a4c-4998-b849-8ec6f0a98c62/print/ |
| Huawei 2025 | Huawei | china | Chinese technology company | 2025 | 12 | no |  |  | 0 | 4 |  |  | 0 | 0 |  | https://lda.gov/filings/public/filing/25ec7cbc-72c7-4b73-a367-de60e0002c0f/print/ |
| Huawei 2026 | Huawei | china | Chinese technology company | 2026 | 9 | no |  |  | 0 | 3 |  |  | 0 | 0 |  | https://lda.gov/filings/public/filing/a186637c-3730-4344-b6a8-f5aed5622364/print/ |
| ZTE 2021 | ZTE | china | Chinese technology company | 2021 | 12 | no |  |  | 0 | 4 | 40000 | 1200000 | 1 | 8 |  | https://lda.gov/filings/public/filing/348488ca-81cd-4767-bdc0-cebaa034160e/print/ |
| ZTE 2022 | ZTE | china | Chinese technology company | 2022 | 12 | no |  |  | 0 | 4 | 10000 | 1270000 | 1 | 4 |  | https://lda.gov/filings/public/filing/0adcd6a9-56d7-4a76-800d-0763b3acfc89/print/ |
| ZTE 2023 | ZTE | china | Chinese technology company | 2023 | 12 | no |  |  | 0 | 0 |  |  | 0 | 4 |  |  |
| ZTE 2024 | ZTE | china | Chinese technology company | 2024 | 12 | no |  |  | 0 | 0 |  |  | 0 | 4 |  |  |
| ZTE 2025 | ZTE | china | Chinese technology company | 2025 | 12 | no |  |  | 0 | 0 |  |  | 0 | 4 |  |  |
| ZTE 2026 | ZTE | china | Chinese technology company | 2026 | 9 | no |  |  | 0 | 0 |  |  | 0 | 3 |  |  |
| DHgate 2025 | DHgate | china | Chinese technology company | 2025 | 12 | yes | 30000 | 30000 | 2 | 1 |  |  | 0 | 0 |  | https://lda.gov/filings/public/filing/40dbbddf-748c-441d-9fed-e29879f21019/print/ |
| DHgate 2026 | DHgate | china | Chinese technology company | 2026 | 9 | yes | 20000 | 20000 | 1 | 2 |  |  | 0 | 0 |  | https://lda.gov/filings/public/filing/83667e04-5441-437c-aa0d-4e2a9d169a17/print/ |
| Xiaomi 2021 | Xiaomi | china | Chinese technology company | 2021 | 12 | no |  |  | 0 | 0 |  | 1030000 | 2 | 8 |  |  |
| Xiaomi 2022 | Xiaomi | china | Chinese technology company | 2022 | 12 | no |  |  | 0 | 0 |  | 490000 | 1 | 8 |  |  |
| Xiaomi 2023 | Xiaomi | china | Chinese technology company | 2023 | 12 | no |  |  | 0 | 0 |  | 480000 | 1 | 8 |  |  |
| Xiaomi 2024 | Xiaomi | china | Chinese technology company | 2024 | 12 | no |  |  | 0 | 0 |  | 480000 | 1 | 5 |  |  |
| Xiaomi 2025 | Xiaomi | china | Chinese technology company | 2025 | 12 | no |  |  | 0 | 0 |  | 810000 | 2 | 8 |  |  |
| Xiaomi 2026 | Xiaomi | china | Chinese technology company | 2026 | 9 | no |  |  | 0 | 0 |  | 600000 | 2 | 6 |  |  |
| Inspur 2021 | Inspur | china | Chinese technology company | 2021 | 12 | no |  |  | 0 | 0 |  | 0 | 1 | 4 |  |  |
| Inspur 2022 | Inspur | china | Chinese technology company | 2022 | 12 | no |  |  | 0 | 0 |  | 0 | 1 | 4 |  |  |
| Inspur 2023 | Inspur | china | Chinese technology company | 2023 | 12 | no |  |  | 0 | 0 |  | 150000 | 2 | 7 |  |  |
| Inspur 2024 | Inspur | china | Chinese technology company | 2024 | 12 | no |  |  | 0 | 0 |  |  | 0 | 8 |  |  |
| Inspur 2025 | Inspur | china | Chinese technology company | 2025 | 12 | no |  |  | 0 | 0 |  |  | 0 | 4 |  |  |
| Inspur 2026 | Inspur | china | Chinese technology company | 2026 | 9 | no |  |  | 0 | 0 |  |  | 0 | 1 |  |  |
| Hikvision 2021 | Hikvision | china | Chinese technology company | 2021 | 12 | no |  |  | 0 | 0 |  | 2000000 | 1 | 4 |  |  |
| Hikvision 2022 | Hikvision | china | Chinese technology company | 2022 | 12 | no |  |  | 0 | 0 |  | 1875000 | 2 | 5 |  |  |
| SMIC 2021 | SMIC | china | Chinese technology company | 2021 | 12 | no |  |  | 0 | 0 |  |  | 0 | 5 | 120000 |  |
| SMIC 2022 | SMIC | china | Chinese technology company | 2022 | 12 | no |  |  | 0 | 0 |  |  | 0 | 1 |  |  |
| Quectel 2023 | Quectel | china | Chinese technology company | 2023 | 12 | no |  |  | 0 | 0 |  | 320000 | 1 | 2 |  |  |
| Quectel 2024 | Quectel | china | Chinese technology company | 2024 | 12 | no |  |  | 0 | 0 |  | 560000 | 1 | 4 |  |  |
| Quectel 2025 | Quectel | china | Chinese technology company | 2025 | 12 | no |  |  | 0 | 0 |  | 430000 | 1 | 4 |  |  |
| Quectel 2026 | Quectel | china | Chinese technology company | 2026 | 9 | no |  |  | 0 | 0 |  | 90000 | 1 | 2 |  |  |
| Hesai 2023 | Hesai | china | Chinese technology company | 2023 | 12 | no |  |  | 0 | 0 |  | 330000 | 2 | 4 |  |  |
| Hesai 2024 | Hesai | china | Chinese technology company | 2024 | 12 | no |  |  | 0 | 0 |  | 130000 | 2 | 2 |  |  |
| Megvii 2021 | Megvii | china | Chinese technology company | 2021 | 12 | no |  |  | 0 | 0 |  | 290000 | 1 | 4 |  |  |
| Megvii 2022 | Megvii | china | Chinese technology company | 2022 | 12 | no |  |  | 0 | 0 |  | 60000 | 1 | 1 |  |  |
| NetEase 2023 | NetEase | china | Chinese technology company | 2023 | 12 | no |  |  | 0 | 0 |  | 150000 | 1 | 2 | 30000 |  |
| Yealink 2022 | Yealink | china | Chinese technology company | 2022 | 12 | no |  |  | 0 | 0 |  | 240000 | 1 | 3 |  |  |
| Yealink 2023 | Yealink | china | Chinese technology company | 2023 | 12 | no |  |  | 0 | 0 |  |  | 0 | 1 |  |  |
| Fujian Jinhua 2021 | Fujian Jinhua | china | Chinese technology company | 2021 | 12 | no |  |  | 0 | 0 |  | 480000 | 1 | 4 |  |  |
| Fujian Jinhua 2022 | Fujian Jinhua | china | Chinese technology company | 2022 | 12 | no |  |  | 0 | 0 |  |  | 0 | 1 |  |  |
| Ninestar 2023 | Ninestar | china | Chinese technology company | 2023 | 12 | no |  |  | 0 | 0 |  | 0 | 1 | 2 |  |  |
| Ninestar 2024 | Ninestar | china | Chinese technology company | 2024 | 12 | no |  |  | 0 | 0 |  | 15000 | 1 | 4 |  |  |
| Ninestar 2025 | Ninestar | china | Chinese technology company | 2025 | 12 | no |  |  | 0 | 0 |  | 0 | 1 | 4 |  |  |
| Ninestar 2026 | Ninestar | china | Chinese technology company | 2026 | 9 | no |  |  | 0 | 0 |  |  | 0 | 3 |  |  |
| Insta360 2025 | Insta360 | china | Chinese technology company | 2025 | 12 | no |  |  | 0 | 0 |  | 50000 | 1 | 1 |  |  |
| Insta360 2026 | Insta360 | china | Chinese technology company | 2026 | 9 | no |  |  | 0 | 0 |  | 370000 | 1 | 3 |  |  |
| Innolight 2026 | Innolight | china | Chinese technology company | 2026 | 9 | no |  |  | 0 | 0 |  | 200000 | 1 | 1 | 880000 |  |
| Autel 2022 | Autel | china | Chinese technology company | 2022 | 12 | no |  |  | 0 | 0 |  | 80000 | 1 | 2 |  |  |
| Autel 2023 | Autel | china | Chinese technology company | 2023 | 12 | no |  |  | 0 | 0 |  | 180000 | 1 | 4 |  |  |
| TikTok U.S. joint venture 2026 | TikTok U.S. joint venture | joint venture | U.S. joint venture | 2026 | 9 | yes | 2570000 | 2570000 | 3 | 0 |  | 540000 | 4 | 8 |  | https://lda.gov/filings/public/filing/a81b7bda-96d5-457e-8d85-67bfc229344b/print/ |
| TSMC 2021 | TSMC | chips abroad | Chip maker abroad | 2021 | 12 | yes | 2211630 | 1681630 | 4 | 0 |  | 90000 | 3 | 3 |  | https://lda.gov/filings/public/filing/3f8e44aa-b0ed-40f3-bb0e-556fbca68a31/print/ |
| TSMC 2022 | TSMC | chips abroad | Chip maker abroad | 2022 | 12 | yes | 2210000 | 1690000 | 4 | 0 |  | 600000 | 3 | 12 |  | https://lda.gov/filings/public/filing/23bf67cc-9ff0-460a-ba12-2301bb80409f/print/ |
| TSMC 2023 | TSMC | chips abroad | Chip maker abroad | 2023 | 12 | yes | 2370000 | 1830000 | 4 | 0 |  | 600000 | 3 | 12 |  | https://lda.gov/filings/public/filing/d63f551e-b72b-4a6a-ae64-1baa69e45b74/print/ |
| TSMC 2024 | TSMC | chips abroad | Chip maker abroad | 2024 | 12 | yes | 2410000 | 1870000 | 4 | 0 |  | 600000 | 3 | 12 |  | https://lda.gov/filings/public/filing/60f938d1-e428-407d-959d-7d6befd42f62/print/ |
| TSMC 2025 | TSMC | chips abroad | Chip maker abroad | 2025 | 12 | yes | 2680000 | 2110000 | 4 | 0 |  | 600000 | 4 | 12 |  | https://lda.gov/filings/public/filing/142e1f7b-05d0-4607-a79f-f6ab3013a5f7/print/ |
| TSMC 2026 | TSMC | chips abroad | Chip maker abroad | 2026 | 9 | yes | 2110000 | 2110000 | 3 | 0 |  | 450000 | 3 | 9 |  | https://lda.gov/filings/public/filing/e44c90b4-208d-431b-8b2e-e54c3ac1a25c/print/ |
| Samsung Electronics 2021 | Samsung Electronics | chips abroad | Chip maker abroad | 2021 | 12 | yes | 3720000 | 2910000 | 4 | 0 |  | 1840000 | 5 | 24 |  | https://lda.gov/filings/public/filing/4bf9814a-a80c-401e-b3ea-792932a95756/print/ |
| Samsung Electronics 2022 | Samsung Electronics | chips abroad | Chip maker abroad | 2022 | 12 | yes | 5030000 | 4170000 | 4 | 0 |  | 2130000 | 8 | 33 |  | https://lda.gov/filings/public/filing/378feee9-034f-4f3c-8b74-27b47579e870/print/ |
| Samsung Electronics 2023 | Samsung Electronics | chips abroad | Chip maker abroad | 2023 | 12 | yes | 4890000 | 3870000 | 4 | 0 |  | 2170000 | 11 | 43 |  | https://lda.gov/filings/public/filing/9fb39926-ce1b-43e0-a5a7-0fd19754afce/print/ |
| Samsung Electronics 2024 | Samsung Electronics | chips abroad | Chip maker abroad | 2024 | 12 | yes | 5450000 | 4520000 | 4 | 0 |  | 2140000 | 10 | 46 |  | https://lda.gov/filings/public/filing/0988fdce-1aa9-4e89-9982-1612ffa0efef/print/ |
| Samsung Electronics 2025 | Samsung Electronics | chips abroad | Chip maker abroad | 2025 | 12 | yes | 5710000 | 4390000 | 4 | 0 |  | 2370000 | 10 | 46 |  | https://lda.gov/filings/public/filing/52286461-629b-4080-99aa-0354441ef448/print/ |
| Samsung Electronics 2026 | Samsung Electronics | chips abroad | Chip maker abroad | 2026 | 9 | yes | 3530000 | 3530000 | 3 | 0 |  | 1960000 | 8 | 30 |  | https://lda.gov/filings/public/filing/1dde2cb8-2ec2-447a-85c4-50d85529ef5a/print/ |
| SK Hynix and SK Americas 2021 | SK Hynix and SK Americas | chips abroad | Chip maker abroad | 2021 | 12 | yes | 3680000 | 2830000 | 4 | 0 |  | 1215000 | 4 | 15 |  | https://lda.gov/filings/public/filing/a68cc432-85d2-4448-a51f-c797c6ff0892/print/ |
| SK Hynix and SK Americas 2022 | SK Hynix and SK Americas | chips abroad | Chip maker abroad | 2022 | 12 | yes | 5160000 | 3360000 | 4 | 0 |  | 1600000 | 6 | 20 |  | https://lda.gov/filings/public/filing/dc4c66a6-6c9b-4c06-826d-1f2521ba1945/print/ |
| SK Hynix and SK Americas 2023 | SK Hynix and SK Americas | chips abroad | Chip maker abroad | 2023 | 12 | yes | 4330000 | 3340000 | 4 | 0 |  | 1690000 | 5 | 20 |  | https://lda.gov/filings/public/filing/b96cfaf4-0dca-4dbb-87a4-b5a2cf308a4f/print/ |
| SK Hynix and SK Americas 2024 | SK Hynix and SK Americas | chips abroad | Chip maker abroad | 2024 | 12 | yes | 5290000 | 3930000 | 5 | 0 |  | 1790000 | 5 | 21 |  | https://lda.gov/filings/public/filing/778ffe7e-5980-44eb-9927-e1b4c425e366/print/ |
| SK Hynix and SK Americas 2025 | SK Hynix and SK Americas | chips abroad | Chip maker abroad | 2025 | 12 | yes | 5770000 | 4200000 | 4 | 0 |  | 1570000 | 4 | 13 |  | https://lda.gov/filings/public/filing/7ca88de1-8e02-4a18-a29b-f4708cd3ee59/print/ |
| SK Hynix and SK Americas 2026 | SK Hynix and SK Americas | chips abroad | Chip maker abroad | 2026 | 9 | yes | 4900000 | 4900000 | 3 | 0 |  | 1520000 | 5 | 12 |  | https://lda.gov/filings/public/filing/086e617f-ac32-41be-83d4-aa9aac4ca228/print/ |
| ASML 2021 | ASML | chips abroad | Chip maker abroad | 2021 | 12 | yes | 820000 | 510000 | 3 | 0 |  | 380000 | 4 | 10 | 70000 | https://lda.gov/filings/public/filing/f5a98afd-a589-419c-985e-0836b185856d/print/ |
| ASML 2022 | ASML | chips abroad | Chip maker abroad | 2022 | 12 | yes | 1255000 | 930000 | 4 | 0 |  | 760000 | 3 | 16 | 130000 | https://lda.gov/filings/public/filing/9aee4c6c-b7a1-48e5-be08-6f640df838a1/print/ |
| ASML 2023 | ASML | chips abroad | Chip maker abroad | 2023 | 12 | yes | 1330000 | 975000 | 4 | 0 |  | 870000 | 4 | 16 | 120000 | https://lda.gov/filings/public/filing/e77dc3ca-b22f-4a4d-bb30-7f394b430100/print/ |
| ASML 2024 | ASML | chips abroad | Chip maker abroad | 2024 | 12 | yes | 1225000 | 975000 | 4 | 0 |  | 790000 | 3 | 16 | 120000 | https://lda.gov/filings/public/filing/3d5ee425-2e37-49c4-a01e-430d6b2c01ae/print/ |
| ASML 2025 | ASML | chips abroad | Chip maker abroad | 2025 | 12 | yes | 1500000 | 1000000 | 4 | 0 |  | 560000 | 2 | 12 |  | https://lda.gov/filings/public/filing/ada32fb6-6ab6-461b-b33c-d64457e52fbd/print/ |
| ASML 2026 | ASML | chips abroad | Chip maker abroad | 2026 | 9 | yes | 1700000 | 1700000 | 3 | 0 |  | 420000 | 2 | 9 |  | https://lda.gov/filings/public/filing/ef1feda9-3b85-41d3-8299-89a8a1dc6dfe/print/ |
| Arm 2021 | Arm | chips abroad | Chip maker abroad | 2021 | 12 | yes | 80000 | 50000 | 4 | 0 |  |  | 0 | 0 |  | https://lda.gov/filings/public/filing/a92530be-8e5c-47c0-b2fe-5fb2274bc72c/print/ |
| Arm 2022 | Arm | chips abroad | Chip maker abroad | 2022 | 12 | yes | 170000 | 150000 | 4 | 0 |  |  | 0 | 0 |  | https://lda.gov/filings/public/filing/d1deb69c-39ba-4cb6-969e-cd4e6ca50994/print/ |
| Arm 2023 | Arm | chips abroad | Chip maker abroad | 2023 | 12 | yes | 170000 | 140000 | 4 | 0 |  | 460000 | 2 | 4 |  | https://lda.gov/filings/public/filing/a63576c1-7a25-4077-ba4b-68d14ae3a836/print/ |
| Arm 2024 | Arm | chips abroad | Chip maker abroad | 2024 | 12 | yes | 160000 | 120000 | 4 | 0 |  | 440000 | 1 | 4 |  | https://lda.gov/filings/public/filing/e8b46287-9b20-4a0e-9ffa-ab87d3279610/print/ |
| Arm 2025 | Arm | chips abroad | Chip maker abroad | 2025 | 12 | yes | 320000 | 210000 | 4 | 0 |  | 670000 | 2 | 6 |  | https://lda.gov/filings/public/filing/2690317a-d826-4d21-b6d6-3d62a4a6a631/print/ |
| Arm 2026 | Arm | chips abroad | Chip maker abroad | 2026 | 9 | yes | 700000 | 700000 | 3 | 0 |  | 740000 | 4 | 10 |  | https://lda.gov/filings/public/filing/df914869-beaa-40dc-815c-b77c82a27f28/print/ |
