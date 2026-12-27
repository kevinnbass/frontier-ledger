# Data hosting jobs by state

Table `data-hosting-jobs-by-state` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One state or territory and year of private jobs in data processing and hosting.

Note: Blank jobs were held back by the Bureau of Labor Statistics.

- Rows: 371
- CSV: [data-hosting-jobs-by-state.csv](data-hosting-jobs-by-state.csv)
- Key: `row_id`
- Shown on the site at: `#/analysis/data-center-jobs`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| row_id | id | First two digits of the area code, and the year. |
| area_code | id | Area code of the Bureau. |
| state | string | State or territory. |
| year | integer | Calendar year of the average. |
| workplaces | integer | Workplaces, yearly average. |
| jobs | integer | Jobs at private employers, yearly average. |
| average_pay_usd | usd | All wages divided by the average number of jobs. |
| held_back | string | yes where the Bureau did not publish jobs and pay. |
| file_url | url | Address of the Bureau’s file. |

## Rows

All 371 rows.

| row_id | area_code | state | year | workplaces | jobs | average_pay_usd | held_back | file_url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 01-2025 | 01000 | Alabama | 2025 | 1416 | 3774 | 110769 | no | https://data.bls.gov/cew/data/api/2025/a/industry/518210.csv |
| 01-2024 | 01000 | Alabama | 2024 | 1420 | 3855 | 98804 | no | https://data.bls.gov/cew/data/api/2024/a/industry/518210.csv |
| 01-2023 | 01000 | Alabama | 2023 | 1305 | 3752 | 95233 | no | https://data.bls.gov/cew/data/api/2023/a/industry/518210.csv |
| 01-2022 | 01000 | Alabama | 2022 | 1116 | 2865 | 95367 | no | https://data.bls.gov/cew/data/api/2022/a/industry/518210.csv |
| 01-2021 | 01000 | Alabama | 2021 | 806 | 2345 | 89029 | no | https://data.bls.gov/cew/data/api/2021/a/industry/518210.csv |
| 01-2020 | 01000 | Alabama | 2020 | 553 | 2122 | 79178 | no | https://data.bls.gov/cew/data/api/2020/a/industry/518210.csv |
| 01-2019 | 01000 | Alabama | 2019 | 452 | 2106 | 70248 | no | https://data.bls.gov/cew/data/api/2019/a/industry/518210.csv |
| 02-2025 | 02000 | Alaska | 2025 | 64 |  |  | yes | https://data.bls.gov/cew/data/api/2025/a/industry/518210.csv |
| 02-2024 | 02000 | Alaska | 2024 | 72 | 117 | 111600 | no | https://data.bls.gov/cew/data/api/2024/a/industry/518210.csv |
| 02-2023 | 02000 | Alaska | 2023 | 88 | 126 | 105437 | no | https://data.bls.gov/cew/data/api/2023/a/industry/518210.csv |
| 02-2022 | 02000 | Alaska | 2022 | 74 | 103 | 99915 | no | https://data.bls.gov/cew/data/api/2022/a/industry/518210.csv |
| 02-2021 | 02000 | Alaska | 2021 | 67 | 91 | 78729 | no | https://data.bls.gov/cew/data/api/2021/a/industry/518210.csv |
| 02-2020 | 02000 | Alaska | 2020 | 54 | 79 | 77203 | no | https://data.bls.gov/cew/data/api/2020/a/industry/518210.csv |
| 02-2019 | 02000 | Alaska | 2019 | 39 | 81 | 78682 | no | https://data.bls.gov/cew/data/api/2019/a/industry/518210.csv |
| 04-2025 | 04000 | Arizona | 2025 | 820 | 10723 | 149458 | no | https://data.bls.gov/cew/data/api/2025/a/industry/518210.csv |
| 04-2024 | 04000 | Arizona | 2024 | 859 | 11420 | 145554 | no | https://data.bls.gov/cew/data/api/2024/a/industry/518210.csv |
| 04-2023 | 04000 | Arizona | 2023 | 841 | 12058 | 123474 | no | https://data.bls.gov/cew/data/api/2023/a/industry/518210.csv |
| 04-2022 | 04000 | Arizona | 2022 | 831 | 12297 | 113911 | no | https://data.bls.gov/cew/data/api/2022/a/industry/518210.csv |
| 04-2021 | 04000 | Arizona | 2021 | 811 | 11410 | 112009 | no | https://data.bls.gov/cew/data/api/2021/a/industry/518210.csv |
| 04-2020 | 04000 | Arizona | 2020 | 695 | 10191 | 102253 | no | https://data.bls.gov/cew/data/api/2020/a/industry/518210.csv |
| 04-2019 | 04000 | Arizona | 2019 | 615 | 10203 | 97035 | no | https://data.bls.gov/cew/data/api/2019/a/industry/518210.csv |
| 05-2025 | 05000 | Arkansas | 2025 | 1018 | 3961 | 118347 | no | https://data.bls.gov/cew/data/api/2025/a/industry/518210.csv |
| 05-2024 | 05000 | Arkansas | 2024 | 1067 | 4205 | 112925 | no | https://data.bls.gov/cew/data/api/2024/a/industry/518210.csv |
| 05-2023 | 05000 | Arkansas | 2023 | 1242 | 4598 | 106515 | no | https://data.bls.gov/cew/data/api/2023/a/industry/518210.csv |
| 05-2022 | 05000 | Arkansas | 2022 | 1252 | 4595 | 102916 | no | https://data.bls.gov/cew/data/api/2022/a/industry/518210.csv |
| 05-2021 | 05000 | Arkansas | 2021 | 904 | 3831 | 107234 | no | https://data.bls.gov/cew/data/api/2021/a/industry/518210.csv |
| 05-2020 | 05000 | Arkansas | 2020 | 541 | 3392 | 99221 | no | https://data.bls.gov/cew/data/api/2020/a/industry/518210.csv |
| 05-2019 | 05000 | Arkansas | 2019 | 347 | 1673 | 91334 | no | https://data.bls.gov/cew/data/api/2019/a/industry/518210.csv |
| 06-2025 | 06000 | California | 2025 | 4452 | 81824 | 327171 | no | https://data.bls.gov/cew/data/api/2025/a/industry/518210.csv |
| 06-2024 | 06000 | California | 2024 | 4572 | 79356 | 318049 | no | https://data.bls.gov/cew/data/api/2024/a/industry/518210.csv |
| 06-2023 | 06000 | California | 2023 | 4461 | 83236 | 264564 | no | https://data.bls.gov/cew/data/api/2023/a/industry/518210.csv |
| 06-2022 | 06000 | California | 2022 | 3890 | 71247 | 242407 | no | https://data.bls.gov/cew/data/api/2022/a/industry/518210.csv |
| 06-2021 | 06000 | California | 2021 | 3126 | 56642 | 270410 | no | https://data.bls.gov/cew/data/api/2021/a/industry/518210.csv |
| 06-2020 | 06000 | California | 2020 | 2710 | 54033 | 218313 | no | https://data.bls.gov/cew/data/api/2020/a/industry/518210.csv |
| 06-2019 | 06000 | California | 2019 | 2685 | 51853 | 208647 | no | https://data.bls.gov/cew/data/api/2019/a/industry/518210.csv |
| 08-2025 | 08000 | Colorado | 2025 | 1265 | 13164 | 196914 | no | https://data.bls.gov/cew/data/api/2025/a/industry/518210.csv |
| 08-2024 | 08000 | Colorado | 2024 | 1426 | 15124 | 178310 | no | https://data.bls.gov/cew/data/api/2024/a/industry/518210.csv |
| 08-2023 | 08000 | Colorado | 2023 | 1653 | 15734 | 162286 | no | https://data.bls.gov/cew/data/api/2023/a/industry/518210.csv |
| 08-2022 | 08000 | Colorado | 2022 | 1715 | 16469 | 155734 | no | https://data.bls.gov/cew/data/api/2022/a/industry/518210.csv |
| 08-2021 | 08000 | Colorado | 2021 | 1526 | 15365 | 147036 | no | https://data.bls.gov/cew/data/api/2021/a/industry/518210.csv |
| 08-2020 | 08000 | Colorado | 2020 | 1334 | 14806 | 139423 | no | https://data.bls.gov/cew/data/api/2020/a/industry/518210.csv |
| 08-2019 | 08000 | Colorado | 2019 | 1252 | 13846 | 118741 | no | https://data.bls.gov/cew/data/api/2019/a/industry/518210.csv |
| 09-2025 | 09000 | Connecticut | 2025 | 1522 | 4475 | 203642 | no | https://data.bls.gov/cew/data/api/2025/a/industry/518210.csv |
| 09-2024 | 09000 | Connecticut | 2024 | 1583 | 4269 | 183264 | no | https://data.bls.gov/cew/data/api/2024/a/industry/518210.csv |
| 09-2023 | 09000 | Connecticut | 2023 | 1216 | 3770 | 168398 | no | https://data.bls.gov/cew/data/api/2023/a/industry/518210.csv |
| 09-2022 | 09000 | Connecticut | 2022 | 1112 | 3771 | 160486 | no | https://data.bls.gov/cew/data/api/2022/a/industry/518210.csv |
| 09-2021 | 09000 | Connecticut | 2021 | 941 | 3191 | 145343 | no | https://data.bls.gov/cew/data/api/2021/a/industry/518210.csv |
| 09-2020 | 09000 | Connecticut | 2020 | 652 | 2383 | 135833 | no | https://data.bls.gov/cew/data/api/2020/a/industry/518210.csv |
| 09-2019 | 09000 | Connecticut | 2019 | 401 | 1996 | 119191 | no | https://data.bls.gov/cew/data/api/2019/a/industry/518210.csv |
| 10-2025 | 10000 | Delaware | 2025 | 273 | 516 | 153755 | no | https://data.bls.gov/cew/data/api/2025/a/industry/518210.csv |
| 10-2024 | 10000 | Delaware | 2024 | 262 | 502 | 150220 | no | https://data.bls.gov/cew/data/api/2024/a/industry/518210.csv |
| 10-2023 | 10000 | Delaware | 2023 | 251 | 511 | 136267 | no | https://data.bls.gov/cew/data/api/2023/a/industry/518210.csv |
| 10-2022 | 10000 | Delaware | 2022 | 231 | 502 | 129922 | no | https://data.bls.gov/cew/data/api/2022/a/industry/518210.csv |
| 10-2021 | 10000 | Delaware | 2021 | 167 | 449 | 122869 | no | https://data.bls.gov/cew/data/api/2021/a/industry/518210.csv |
| 10-2020 | 10000 | Delaware | 2020 | 132 | 462 | 103633 | no | https://data.bls.gov/cew/data/api/2020/a/industry/518210.csv |
| 10-2019 | 10000 | Delaware | 2019 | 120 | 375 | 106058 | no | https://data.bls.gov/cew/data/api/2019/a/industry/518210.csv |
| 11-2025 | 11000 | District of Columbia, not unknown | 2025 | 562 | 1653 | 258622 | no | https://data.bls.gov/cew/data/api/2025/a/industry/518210.csv |
| 11-2024 | 11000 | District of Columbia, not unknown | 2024 | 614 | 1667 | 208345 | no | https://data.bls.gov/cew/data/api/2024/a/industry/518210.csv |
| 11-2023 | 11000 | District of Columbia, not unknown | 2023 | 606 | 1781 | 179825 | no | https://data.bls.gov/cew/data/api/2023/a/industry/518210.csv |
| 11-2022 | 11000 | District of Columbia, not unknown | 2022 | 499 | 1791 | 158444 | no | https://data.bls.gov/cew/data/api/2022/a/industry/518210.csv |
| 11-2021 | 11000 | District of Columbia, not unknown | 2021 | 401 | 1667 | 142977 | no | https://data.bls.gov/cew/data/api/2021/a/industry/518210.csv |
| 11-2020 | 11000 | District of Columbia, not unknown | 2020 | 351 | 1421 | 155877 | no | https://data.bls.gov/cew/data/api/2020/a/industry/518210.csv |
| 11-2019 | 11000 | District of Columbia, not unknown | 2019 | 288 | 1189 | 113301 | no | https://data.bls.gov/cew/data/api/2019/a/industry/518210.csv |
| 12-2025 | 12000 | Florida | 2025 | 3263 | 28540 | 160238 | no | https://data.bls.gov/cew/data/api/2025/a/industry/518210.csv |
| 12-2024 | 12000 | Florida | 2024 | 3366 | 29751 | 150621 | no | https://data.bls.gov/cew/data/api/2024/a/industry/518210.csv |
| 12-2023 | 12000 | Florida | 2023 | 3362 | 29593 | 138668 | no | https://data.bls.gov/cew/data/api/2023/a/industry/518210.csv |
| 12-2022 | 12000 | Florida | 2022 | 3039 | 28394 | 134860 | no | https://data.bls.gov/cew/data/api/2022/a/industry/518210.csv |
| 12-2021 | 12000 | Florida | 2021 | 2505 | 22961 | 126293 | no | https://data.bls.gov/cew/data/api/2021/a/industry/518210.csv |
| 12-2020 | 12000 | Florida | 2020 | 2041 | 20336 | 116844 | no | https://data.bls.gov/cew/data/api/2020/a/industry/518210.csv |
| 12-2019 | 12000 | Florida | 2019 | 1772 | 19573 | 118167 | no | https://data.bls.gov/cew/data/api/2019/a/industry/518210.csv |
| 13-2025 | 13000 | Georgia | 2025 | 2305 | 24620 | 171830 | no | https://data.bls.gov/cew/data/api/2025/a/industry/518210.csv |
| 13-2024 | 13000 | Georgia | 2024 | 2269 | 24526 | 163913 | no | https://data.bls.gov/cew/data/api/2024/a/industry/518210.csv |
| 13-2023 | 13000 | Georgia | 2023 | 1840 | 24726 | 149971 | no | https://data.bls.gov/cew/data/api/2023/a/industry/518210.csv |
| 13-2022 | 13000 | Georgia | 2022 | 1490 | 23111 | 143804 | no | https://data.bls.gov/cew/data/api/2022/a/industry/518210.csv |
| 13-2021 | 13000 | Georgia | 2021 | 1308 | 19295 | 138901 | no | https://data.bls.gov/cew/data/api/2021/a/industry/518210.csv |
| 13-2020 | 13000 | Georgia | 2020 | 1101 | 16052 | 128734 | no | https://data.bls.gov/cew/data/api/2020/a/industry/518210.csv |
| 13-2019 | 13000 | Georgia | 2019 | 897 | 13401 | 129475 | no | https://data.bls.gov/cew/data/api/2019/a/industry/518210.csv |
| 15-2025 | 15000 | Hawaii | 2025 | 396 | 528 | 189058 | no | https://data.bls.gov/cew/data/api/2025/a/industry/518210.csv |
| 15-2024 | 15000 | Hawaii | 2024 | 404 | 544 | 186922 | no | https://data.bls.gov/cew/data/api/2024/a/industry/518210.csv |
| 15-2023 | 15000 | Hawaii | 2023 | 401 | 613 | 154272 | no | https://data.bls.gov/cew/data/api/2023/a/industry/518210.csv |
| 15-2022 | 15000 | Hawaii | 2022 | 376 | 618 | 138004 | no | https://data.bls.gov/cew/data/api/2022/a/industry/518210.csv |
| 15-2021 | 15000 | Hawaii | 2021 | 285 | 449 | 182227 | no | https://data.bls.gov/cew/data/api/2021/a/industry/518210.csv |
| 15-2020 | 15000 | Hawaii | 2020 | 169 | 364 | 117519 | no | https://data.bls.gov/cew/data/api/2020/a/industry/518210.csv |
| 15-2019 | 15000 | Hawaii | 2019 | 119 | 339 | 91318 | no | https://data.bls.gov/cew/data/api/2019/a/industry/518210.csv |
| 16-2025 | 16000 | Idaho | 2025 | 786 | 1309 | 160177 | no | https://data.bls.gov/cew/data/api/2025/a/industry/518210.csv |
| 16-2024 | 16000 | Idaho | 2024 | 816 | 1278 | 147219 | no | https://data.bls.gov/cew/data/api/2024/a/industry/518210.csv |
| 16-2023 | 16000 | Idaho | 2023 | 677 | 1157 | 130661 | no | https://data.bls.gov/cew/data/api/2023/a/industry/518210.csv |
| 16-2022 | 16000 | Idaho | 2022 | 510 | 961 | 130894 | no | https://data.bls.gov/cew/data/api/2022/a/industry/518210.csv |
| 16-2021 | 16000 | Idaho | 2021 | 384 | 745 | 113583 | no | https://data.bls.gov/cew/data/api/2021/a/industry/518210.csv |
| 16-2020 | 16000 | Idaho | 2020 | 273 | 662 | 97902 | no | https://data.bls.gov/cew/data/api/2020/a/industry/518210.csv |
| 16-2019 | 16000 | Idaho | 2019 | 233 | 687 | 80919 | no | https://data.bls.gov/cew/data/api/2019/a/industry/518210.csv |
| 17-2025 | 17000 | Illinois | 2025 | 1690 | 16892 | 208615 | no | https://data.bls.gov/cew/data/api/2025/a/industry/518210.csv |
| 17-2024 | 17000 | Illinois | 2024 | 1633 | 16009 | 186659 | no | https://data.bls.gov/cew/data/api/2024/a/industry/518210.csv |
| 17-2023 | 17000 | Illinois | 2023 | 1574 | 15889 | 172533 | no | https://data.bls.gov/cew/data/api/2023/a/industry/518210.csv |
| 17-2022 | 17000 | Illinois | 2022 | 1389 | 15033 | 161068 | no | https://data.bls.gov/cew/data/api/2022/a/industry/518210.csv |
| 17-2021 | 17000 | Illinois | 2021 | 1172 | 12924 | 162055 | no | https://data.bls.gov/cew/data/api/2021/a/industry/518210.csv |
| 17-2020 | 17000 | Illinois | 2020 | 1008 | 11314 | 146868 | no | https://data.bls.gov/cew/data/api/2020/a/industry/518210.csv |
| 17-2019 | 17000 | Illinois | 2019 | 942 | 10977 | 128825 | no | https://data.bls.gov/cew/data/api/2019/a/industry/518210.csv |
| 18-2025 | 18000 | Indiana | 2025 | 649 | 4188 | 109886 | no | https://data.bls.gov/cew/data/api/2025/a/industry/518210.csv |
| 18-2024 | 18000 | Indiana | 2024 | 656 | 3704 | 104574 | no | https://data.bls.gov/cew/data/api/2024/a/industry/518210.csv |
| 18-2023 | 18000 | Indiana | 2023 | 666 | 3706 | 98410 | no | https://data.bls.gov/cew/data/api/2023/a/industry/518210.csv |
| 18-2022 | 18000 | Indiana | 2022 | 595 | 3399 | 93108 | no | https://data.bls.gov/cew/data/api/2022/a/industry/518210.csv |
| 18-2021 | 18000 | Indiana | 2021 | 471 | 2964 | 87874 | no | https://data.bls.gov/cew/data/api/2021/a/industry/518210.csv |
| 18-2020 | 18000 | Indiana | 2020 | 384 | 2600 | 79529 | no | https://data.bls.gov/cew/data/api/2020/a/industry/518210.csv |
| 18-2019 | 18000 | Indiana | 2019 | 353 | 2640 | 75771 | no | https://data.bls.gov/cew/data/api/2019/a/industry/518210.csv |
| 19-2025 | 19000 | Iowa | 2025 | 424 | 3550 | 125759 | no | https://data.bls.gov/cew/data/api/2025/a/industry/518210.csv |
| 19-2024 | 19000 | Iowa | 2024 | 421 | 3320 | 123999 | no | https://data.bls.gov/cew/data/api/2024/a/industry/518210.csv |
| 19-2023 | 19000 | Iowa | 2023 | 421 | 3262 | 108378 | no | https://data.bls.gov/cew/data/api/2023/a/industry/518210.csv |
| 19-2022 | 19000 | Iowa | 2022 | 399 | 3478 | 98634 | no | https://data.bls.gov/cew/data/api/2022/a/industry/518210.csv |
| 19-2021 | 19000 | Iowa | 2021 | 315 | 3413 | 92889 | no | https://data.bls.gov/cew/data/api/2021/a/industry/518210.csv |
| 19-2020 | 19000 | Iowa | 2020 | 263 | 3478 | 84613 | no | https://data.bls.gov/cew/data/api/2020/a/industry/518210.csv |
| 19-2019 | 19000 | Iowa | 2019 | 240 | 3765 | 76462 | no | https://data.bls.gov/cew/data/api/2019/a/industry/518210.csv |
| 20-2025 | 20000 | Kansas | 2025 | 591 | 2389 | 137232 | no | https://data.bls.gov/cew/data/api/2025/a/industry/518210.csv |
| 20-2024 | 20000 | Kansas | 2024 | 637 | 2667 | 130400 | no | https://data.bls.gov/cew/data/api/2024/a/industry/518210.csv |
| 20-2023 | 20000 | Kansas | 2023 | 596 | 2560 | 117203 | no | https://data.bls.gov/cew/data/api/2023/a/industry/518210.csv |
| 20-2022 | 20000 | Kansas | 2022 | 529 | 2549 | 112831 | no | https://data.bls.gov/cew/data/api/2022/a/industry/518210.csv |
| 20-2021 | 20000 | Kansas | 2021 | 344 | 2170 | 109939 | no | https://data.bls.gov/cew/data/api/2021/a/industry/518210.csv |
| 20-2020 | 20000 | Kansas | 2020 | 202 | 1949 | 91997 | no | https://data.bls.gov/cew/data/api/2020/a/industry/518210.csv |
| 20-2019 | 20000 | Kansas | 2019 | 157 | 1961 | 86523 | no | https://data.bls.gov/cew/data/api/2019/a/industry/518210.csv |
| 21-2025 | 21000 | Kentucky | 2025 | 640 | 3642 | 110475 | no | https://data.bls.gov/cew/data/api/2025/a/industry/518210.csv |
| 21-2024 | 21000 | Kentucky | 2024 | 591 | 3830 | 95318 | no | https://data.bls.gov/cew/data/api/2024/a/industry/518210.csv |
| 21-2023 | 21000 | Kentucky | 2023 | 540 | 4043 | 94535 | no | https://data.bls.gov/cew/data/api/2023/a/industry/518210.csv |
| 21-2022 | 21000 | Kentucky | 2022 | 458 | 4290 | 91981 | no | https://data.bls.gov/cew/data/api/2022/a/industry/518210.csv |
| 21-2021 | 21000 | Kentucky | 2021 | 353 | 4461 | 76497 | no | https://data.bls.gov/cew/data/api/2021/a/industry/518210.csv |
| 21-2020 | 21000 | Kentucky | 2020 | 258 | 4037 | 76036 | no | https://data.bls.gov/cew/data/api/2020/a/industry/518210.csv |
| 21-2019 | 21000 | Kentucky | 2019 | 212 | 3729 | 80468 | no | https://data.bls.gov/cew/data/api/2019/a/industry/518210.csv |
| 22-2025 | 22000 | Louisiana | 2025 | 574 | 3166 | 89486 | no | https://data.bls.gov/cew/data/api/2025/a/industry/518210.csv |
| 22-2024 | 22000 | Louisiana | 2024 | 575 | 3341 | 83481 | no | https://data.bls.gov/cew/data/api/2024/a/industry/518210.csv |
| 22-2023 | 22000 | Louisiana | 2023 | 586 | 3396 | 80016 | no | https://data.bls.gov/cew/data/api/2023/a/industry/518210.csv |
| 22-2022 | 22000 | Louisiana | 2022 | 556 | 3331 | 79350 | no | https://data.bls.gov/cew/data/api/2022/a/industry/518210.csv |
| 22-2021 | 22000 | Louisiana | 2021 | 439 | 2892 | 78719 | no | https://data.bls.gov/cew/data/api/2021/a/industry/518210.csv |
| 22-2020 | 22000 | Louisiana | 2020 | 343 | 2563 | 69567 | no | https://data.bls.gov/cew/data/api/2020/a/industry/518210.csv |
| 22-2019 | 22000 | Louisiana | 2019 | 310 | 2400 | 69537 | no | https://data.bls.gov/cew/data/api/2019/a/industry/518210.csv |
| 23-2025 | 23000 | Maine | 2025 | 307 | 805 | 142920 | no | https://data.bls.gov/cew/data/api/2025/a/industry/518210.csv |
| 23-2024 | 23000 | Maine | 2024 | 338 | 881 | 129618 | no | https://data.bls.gov/cew/data/api/2024/a/industry/518210.csv |
| 23-2023 | 23000 | Maine | 2023 | 296 | 856 | 114192 | no | https://data.bls.gov/cew/data/api/2023/a/industry/518210.csv |
| 23-2022 | 23000 | Maine | 2022 | 211 | 817 | 104710 | no | https://data.bls.gov/cew/data/api/2022/a/industry/518210.csv |
| 23-2021 | 23000 | Maine | 2021 | 143 | 740 | 90135 | no | https://data.bls.gov/cew/data/api/2021/a/industry/518210.csv |
| 23-2020 | 23000 | Maine | 2020 | 105 | 654 | 81221 | no | https://data.bls.gov/cew/data/api/2020/a/industry/518210.csv |
| 23-2019 | 23000 | Maine | 2019 | 90 | 611 | 79417 | no | https://data.bls.gov/cew/data/api/2019/a/industry/518210.csv |
| 24-2025 | 24000 | Maryland | 2025 | 1608 | 5551 | 207190 | no | https://data.bls.gov/cew/data/api/2025/a/industry/518210.csv |
| 24-2024 | 24000 | Maryland | 2024 | 1516 | 5519 | 190434 | no | https://data.bls.gov/cew/data/api/2024/a/industry/518210.csv |
| 24-2023 | 24000 | Maryland | 2023 | 1324 | 5135 | 168101 | no | https://data.bls.gov/cew/data/api/2023/a/industry/518210.csv |
| 24-2022 | 24000 | Maryland | 2022 | 995 | 4851 | 152854 | no | https://data.bls.gov/cew/data/api/2022/a/industry/518210.csv |
| 24-2021 | 24000 | Maryland | 2021 | 558 | 3855 | 157899 | no | https://data.bls.gov/cew/data/api/2021/a/industry/518210.csv |
| 24-2020 | 24000 | Maryland | 2020 | 401 | 3737 | 134372 | no | https://data.bls.gov/cew/data/api/2020/a/industry/518210.csv |
| 24-2019 | 24000 | Maryland | 2019 | 379 | 3610 | 109142 | no | https://data.bls.gov/cew/data/api/2019/a/industry/518210.csv |
| 25-2025 | 25000 | Massachusetts | 2025 | 1599 | 9960 | 292029 | no | https://data.bls.gov/cew/data/api/2025/a/industry/518210.csv |
| 25-2024 | 25000 | Massachusetts | 2024 | 1517 | 10064 | 216276 | no | https://data.bls.gov/cew/data/api/2024/a/industry/518210.csv |
| 25-2023 | 25000 | Massachusetts | 2023 | 1485 | 10133 | 187444 | no | https://data.bls.gov/cew/data/api/2023/a/industry/518210.csv |
| 25-2022 | 25000 | Massachusetts | 2022 | 1311 | 10155 | 170456 | no | https://data.bls.gov/cew/data/api/2022/a/industry/518210.csv |
| 25-2021 | 25000 | Massachusetts | 2021 | 977 | 8968 | 171321 | no | https://data.bls.gov/cew/data/api/2021/a/industry/518210.csv |
| 25-2020 | 25000 | Massachusetts | 2020 | 763 | 8725 | 150328 | no | https://data.bls.gov/cew/data/api/2020/a/industry/518210.csv |
| 25-2019 | 25000 | Massachusetts | 2019 | 702 | 8122 | 140905 | no | https://data.bls.gov/cew/data/api/2019/a/industry/518210.csv |
| 26-2025 | 26000 | Michigan | 2025 | 2015 | 10066 | 138764 | no | https://data.bls.gov/cew/data/api/2025/a/industry/518210.csv |
| 26-2024 | 26000 | Michigan | 2024 | 1917 | 10323 | 126113 | no | https://data.bls.gov/cew/data/api/2024/a/industry/518210.csv |
| 26-2023 | 26000 | Michigan | 2023 | 2184 | 10527 | 121633 | no | https://data.bls.gov/cew/data/api/2023/a/industry/518210.csv |
| 26-2022 | 26000 | Michigan | 2022 | 1940 | 10066 | 115281 | no | https://data.bls.gov/cew/data/api/2022/a/industry/518210.csv |
| 26-2021 | 26000 | Michigan | 2021 | 1709 | 8222 | 110262 | no | https://data.bls.gov/cew/data/api/2021/a/industry/518210.csv |
| 26-2020 | 26000 | Michigan | 2020 | 1666 | 7507 | 103671 | no | https://data.bls.gov/cew/data/api/2020/a/industry/518210.csv |
| 26-2019 | 26000 | Michigan | 2019 | 1524 | 7470 | 91705 | no | https://data.bls.gov/cew/data/api/2019/a/industry/518210.csv |
| 27-2025 | 27000 | Minnesota | 2025 | 1435 | 7258 | 166962 | no | https://data.bls.gov/cew/data/api/2025/a/industry/518210.csv |
| 27-2024 | 27000 | Minnesota | 2024 | 1340 | 7497 | 173233 | no | https://data.bls.gov/cew/data/api/2024/a/industry/518210.csv |
| 27-2023 | 27000 | Minnesota | 2023 | 1194 | 7053 | 162920 | no | https://data.bls.gov/cew/data/api/2023/a/industry/518210.csv |
| 27-2022 | 27000 | Minnesota | 2022 | 988 | 6988 | 146486 | no | https://data.bls.gov/cew/data/api/2022/a/industry/518210.csv |
| 27-2021 | 27000 | Minnesota | 2021 | 747 | 6178 | 136243 | no | https://data.bls.gov/cew/data/api/2021/a/industry/518210.csv |
| 27-2020 | 27000 | Minnesota | 2020 | 665 | 5526 | 134923 | no | https://data.bls.gov/cew/data/api/2020/a/industry/518210.csv |
| 27-2019 | 27000 | Minnesota | 2019 | 622 | 5354 | 127465 | no | https://data.bls.gov/cew/data/api/2019/a/industry/518210.csv |
| 28-2025 | 28000 | Mississippi | 2025 | 290 | 1312 | 82376 | no | https://data.bls.gov/cew/data/api/2025/a/industry/518210.csv |
| 28-2024 | 28000 | Mississippi | 2024 | 282 | 944 | 79611 | no | https://data.bls.gov/cew/data/api/2024/a/industry/518210.csv |
| 28-2023 | 28000 | Mississippi | 2023 | 269 | 1011 | 69908 | no | https://data.bls.gov/cew/data/api/2023/a/industry/518210.csv |
| 28-2022 | 28000 | Mississippi | 2022 | 208 | 1058 | 62504 | no | https://data.bls.gov/cew/data/api/2022/a/industry/518210.csv |
| 28-2021 | 28000 | Mississippi | 2021 | 142 | 957 | 59512 | no | https://data.bls.gov/cew/data/api/2021/a/industry/518210.csv |
| 28-2020 | 28000 | Mississippi | 2020 | 105 | 915 | 58959 | no | https://data.bls.gov/cew/data/api/2020/a/industry/518210.csv |
| 28-2019 | 28000 | Mississippi | 2019 | 97 | 861 | 59910 | no | https://data.bls.gov/cew/data/api/2019/a/industry/518210.csv |
| 29-2025 | 29000 | Missouri | 2025 | 1183 | 14429 | 155621 | no | https://data.bls.gov/cew/data/api/2025/a/industry/518210.csv |
| 29-2024 | 29000 | Missouri | 2024 | 1163 | 14588 | 145481 | no | https://data.bls.gov/cew/data/api/2024/a/industry/518210.csv |
| 29-2023 | 29000 | Missouri | 2023 | 1253 | 14646 | 146239 | no | https://data.bls.gov/cew/data/api/2023/a/industry/518210.csv |
| 29-2022 | 29000 | Missouri | 2022 | 1205 | 13650 | 145236 | no | https://data.bls.gov/cew/data/api/2022/a/industry/518210.csv |
| 29-2021 | 29000 | Missouri | 2021 | 889 | 12449 | 133054 | no | https://data.bls.gov/cew/data/api/2021/a/industry/518210.csv |
| 29-2020 | 29000 | Missouri | 2020 | 595 | 11746 | 128531 | no | https://data.bls.gov/cew/data/api/2020/a/industry/518210.csv |
| 29-2019 | 29000 | Missouri | 2019 | 475 | 10843 | 146358 | no | https://data.bls.gov/cew/data/api/2019/a/industry/518210.csv |
| 30-2025 | 30000 | Montana | 2025 | 210 | 506 | 339905 | no | https://data.bls.gov/cew/data/api/2025/a/industry/518210.csv |
| 30-2024 | 30000 | Montana | 2024 | 220 | 480 | 137532 | no | https://data.bls.gov/cew/data/api/2024/a/industry/518210.csv |
| 30-2023 | 30000 | Montana | 2023 | 211 | 468 | 117391 | no | https://data.bls.gov/cew/data/api/2023/a/industry/518210.csv |
| 30-2022 | 30000 | Montana | 2022 | 171 | 434 | 104827 | no | https://data.bls.gov/cew/data/api/2022/a/industry/518210.csv |
| 30-2021 | 30000 | Montana | 2021 | 138 | 474 | 95317 | no | https://data.bls.gov/cew/data/api/2021/a/industry/518210.csv |
| 30-2020 | 30000 | Montana | 2020 | 101 | 504 | 77792 | no | https://data.bls.gov/cew/data/api/2020/a/industry/518210.csv |
| 30-2019 | 30000 | Montana | 2019 | 79 | 510 | 71034 | no | https://data.bls.gov/cew/data/api/2019/a/industry/518210.csv |
| 31-2025 | 31000 | Nebraska | 2025 | 468 | 2196 | 128649 | no | https://data.bls.gov/cew/data/api/2025/a/industry/518210.csv |
| 31-2024 | 31000 | Nebraska | 2024 | 375 | 2007 | 118466 | no | https://data.bls.gov/cew/data/api/2024/a/industry/518210.csv |
| 31-2023 | 31000 | Nebraska | 2023 | 356 | 2175 | 105218 | no | https://data.bls.gov/cew/data/api/2023/a/industry/518210.csv |
| 31-2022 | 31000 | Nebraska | 2022 | 358 | 2346 | 105131 | no | https://data.bls.gov/cew/data/api/2022/a/industry/518210.csv |
| 31-2021 | 31000 | Nebraska | 2021 | 327 | 2387 | 101619 | no | https://data.bls.gov/cew/data/api/2021/a/industry/518210.csv |
| 31-2020 | 31000 | Nebraska | 2020 | 202 | 3528 | 101817 | no | https://data.bls.gov/cew/data/api/2020/a/industry/518210.csv |
| 31-2019 | 31000 | Nebraska | 2019 | 141 | 4142 | 86510 | no | https://data.bls.gov/cew/data/api/2019/a/industry/518210.csv |
| 32-2025 | 32000 | Nevada | 2025 | 336 | 3171 | 187512 | no | https://data.bls.gov/cew/data/api/2025/a/industry/518210.csv |
| 32-2024 | 32000 | Nevada | 2024 | 329 | 3104 | 185542 | no | https://data.bls.gov/cew/data/api/2024/a/industry/518210.csv |
| 32-2023 | 32000 | Nevada | 2023 | 374 | 3211 | 140501 | no | https://data.bls.gov/cew/data/api/2023/a/industry/518210.csv |
| 32-2022 | 32000 | Nevada | 2022 | 370 | 3127 | 140123 | no | https://data.bls.gov/cew/data/api/2022/a/industry/518210.csv |
| 32-2021 | 32000 | Nevada | 2021 | 340 | 2708 | 126085 | no | https://data.bls.gov/cew/data/api/2021/a/industry/518210.csv |
| 32-2020 | 32000 | Nevada | 2020 | 301 | 2287 | 102938 | no | https://data.bls.gov/cew/data/api/2020/a/industry/518210.csv |
| 32-2019 | 32000 | Nevada | 2019 | 290 | 2553 | 87553 | no | https://data.bls.gov/cew/data/api/2019/a/industry/518210.csv |
| 33-2025 | 33000 | New Hampshire | 2025 | 417 | 2070 | 158851 | no | https://data.bls.gov/cew/data/api/2025/a/industry/518210.csv |
| 33-2024 | 33000 | New Hampshire | 2024 | 494 | 1760 | 169971 | no | https://data.bls.gov/cew/data/api/2024/a/industry/518210.csv |
| 33-2023 | 33000 | New Hampshire | 2023 | 418 | 1791 | 165556 | no | https://data.bls.gov/cew/data/api/2023/a/industry/518210.csv |
| 33-2022 | 33000 | New Hampshire | 2022 | 310 | 1562 | 144994 | no | https://data.bls.gov/cew/data/api/2022/a/industry/518210.csv |
| 33-2021 | 33000 | New Hampshire | 2021 | 239 | 1338 | 142923 | no | https://data.bls.gov/cew/data/api/2021/a/industry/518210.csv |
| 33-2020 | 33000 | New Hampshire | 2020 | 189 | 1237 | 122605 | no | https://data.bls.gov/cew/data/api/2020/a/industry/518210.csv |
| 33-2019 | 33000 | New Hampshire | 2019 | 138 | 1324 | 114910 | no | https://data.bls.gov/cew/data/api/2019/a/industry/518210.csv |
| 34-2025 | 34000 | New Jersey | 2025 | 1017 | 16171 | 216341 | no | https://data.bls.gov/cew/data/api/2025/a/industry/518210.csv |
| 34-2024 | 34000 | New Jersey | 2024 | 1038 | 16390 | 200022 | no | https://data.bls.gov/cew/data/api/2024/a/industry/518210.csv |
| 34-2023 | 34000 | New Jersey | 2023 | 1045 | 14606 | 171058 | no | https://data.bls.gov/cew/data/api/2023/a/industry/518210.csv |
| 34-2022 | 34000 | New Jersey | 2022 | 1029 | 13860 | 164000 | no | https://data.bls.gov/cew/data/api/2022/a/industry/518210.csv |
| 34-2021 | 34000 | New Jersey | 2021 | 871 | 11616 | 168533 | no | https://data.bls.gov/cew/data/api/2021/a/industry/518210.csv |
| 34-2020 | 34000 | New Jersey | 2020 | 697 | 11191 | 134590 | no | https://data.bls.gov/cew/data/api/2020/a/industry/518210.csv |
| 34-2019 | 34000 | New Jersey | 2019 | 634 | 10518 | 123884 | no | https://data.bls.gov/cew/data/api/2019/a/industry/518210.csv |
| 35-2025 | 35000 | New Mexico | 2025 | 653 | 997 | 143827 | no | https://data.bls.gov/cew/data/api/2025/a/industry/518210.csv |
| 35-2024 | 35000 | New Mexico | 2024 | 638 | 1043 | 137849 | no | https://data.bls.gov/cew/data/api/2024/a/industry/518210.csv |
| 35-2023 | 35000 | New Mexico | 2023 | 557 | 985 | 125187 | no | https://data.bls.gov/cew/data/api/2023/a/industry/518210.csv |
| 35-2022 | 35000 | New Mexico | 2022 | 453 | 948 | 114461 | no | https://data.bls.gov/cew/data/api/2022/a/industry/518210.csv |
| 35-2021 | 35000 | New Mexico | 2021 | 260 | 695 | 104789 | no | https://data.bls.gov/cew/data/api/2021/a/industry/518210.csv |
| 35-2020 | 35000 | New Mexico | 2020 | 162 | 594 | 86955 | no | https://data.bls.gov/cew/data/api/2020/a/industry/518210.csv |
| 35-2019 | 35000 | New Mexico | 2019 | 140 | 491 | 74416 | no | https://data.bls.gov/cew/data/api/2019/a/industry/518210.csv |
| 36-2025 | 36000 | New York | 2025 | 2638 | 28710 | 239074 | no | https://data.bls.gov/cew/data/api/2025/a/industry/518210.csv |
| 36-2024 | 36000 | New York | 2024 | 2464 | 29033 | 223001 | no | https://data.bls.gov/cew/data/api/2024/a/industry/518210.csv |
| 36-2023 | 36000 | New York | 2023 | 2118 | 27892 | 191739 | no | https://data.bls.gov/cew/data/api/2023/a/industry/518210.csv |
| 36-2022 | 36000 | New York | 2022 | 1760 | 27248 | 190080 | no | https://data.bls.gov/cew/data/api/2022/a/industry/518210.csv |
| 36-2021 | 36000 | New York | 2021 | 1485 | 21333 | 165516 | no | https://data.bls.gov/cew/data/api/2021/a/industry/518210.csv |
| 36-2020 | 36000 | New York | 2020 | 1406 | 20794 | 163167 | no | https://data.bls.gov/cew/data/api/2020/a/industry/518210.csv |
| 36-2019 | 36000 | New York | 2019 | 1236 | 19601 | 156434 | no | https://data.bls.gov/cew/data/api/2019/a/industry/518210.csv |
| 37-2025 | 37000 | North Carolina | 2025 | 1876 | 12554 | 156003 | no | https://data.bls.gov/cew/data/api/2025/a/industry/518210.csv |
| 37-2024 | 37000 | North Carolina | 2024 | 1890 | 12478 | 148392 | no | https://data.bls.gov/cew/data/api/2024/a/industry/518210.csv |
| 37-2023 | 37000 | North Carolina | 2023 | 1697 | 11885 | 131470 | no | https://data.bls.gov/cew/data/api/2023/a/industry/518210.csv |
| 37-2022 | 37000 | North Carolina | 2022 | 1424 | 11425 | 124299 | no | https://data.bls.gov/cew/data/api/2022/a/industry/518210.csv |
| 37-2021 | 37000 | North Carolina | 2021 | 1143 | 10337 | 116684 | no | https://data.bls.gov/cew/data/api/2021/a/industry/518210.csv |
| 37-2020 | 37000 | North Carolina | 2020 | 950 | 9147 | 110070 | no | https://data.bls.gov/cew/data/api/2020/a/industry/518210.csv |
| 37-2019 | 37000 | North Carolina | 2019 | 821 | 9979 | 102129 | no | https://data.bls.gov/cew/data/api/2019/a/industry/518210.csv |
| 38-2025 | 38000 | North Dakota | 2025 | 147 |  |  | yes | https://data.bls.gov/cew/data/api/2025/a/industry/518210.csv |
| 38-2024 | 38000 | North Dakota | 2024 | 178 | 322 | 95236 | no | https://data.bls.gov/cew/data/api/2024/a/industry/518210.csv |
| 38-2023 | 38000 | North Dakota | 2023 | 196 | 370 | 92022 | no | https://data.bls.gov/cew/data/api/2023/a/industry/518210.csv |
| 38-2022 | 38000 | North Dakota | 2022 | 159 | 487 | 77011 | no | https://data.bls.gov/cew/data/api/2022/a/industry/518210.csv |
| 38-2021 | 38000 | North Dakota | 2021 | 54 | 480 | 63932 | no | https://data.bls.gov/cew/data/api/2021/a/industry/518210.csv |
| 38-2020 | 38000 | North Dakota | 2020 | 38 | 482 | 60854 | no | https://data.bls.gov/cew/data/api/2020/a/industry/518210.csv |
| 38-2019 | 38000 | North Dakota | 2019 | 34 | 521 | 52973 | no | https://data.bls.gov/cew/data/api/2019/a/industry/518210.csv |
| 39-2025 | 39000 | Ohio | 2025 | 1990 | 13195 | 134884 | no | https://data.bls.gov/cew/data/api/2025/a/industry/518210.csv |
| 39-2024 | 39000 | Ohio | 2024 | 1912 | 11858 | 123984 | no | https://data.bls.gov/cew/data/api/2024/a/industry/518210.csv |
| 39-2023 | 39000 | Ohio | 2023 | 1777 | 11974 | 110860 | no | https://data.bls.gov/cew/data/api/2023/a/industry/518210.csv |
| 39-2022 | 39000 | Ohio | 2022 | 1520 | 11913 | 104094 | no | https://data.bls.gov/cew/data/api/2022/a/industry/518210.csv |
| 39-2021 | 39000 | Ohio | 2021 | 1163 | 9036 | 103909 | no | https://data.bls.gov/cew/data/api/2021/a/industry/518210.csv |
| 39-2020 | 39000 | Ohio | 2020 | 905 | 8768 | 92758 | no | https://data.bls.gov/cew/data/api/2020/a/industry/518210.csv |
| 39-2019 | 39000 | Ohio | 2019 | 758 | 8435 | 87748 | no | https://data.bls.gov/cew/data/api/2019/a/industry/518210.csv |
| 40-2025 | 40000 | Oklahoma | 2025 | 614 | 1652 | 102501 | no | https://data.bls.gov/cew/data/api/2025/a/industry/518210.csv |
| 40-2024 | 40000 | Oklahoma | 2024 | 567 | 1696 | 96590 | no | https://data.bls.gov/cew/data/api/2024/a/industry/518210.csv |
| 40-2023 | 40000 | Oklahoma | 2023 | 486 | 2051 | 80499 | no | https://data.bls.gov/cew/data/api/2023/a/industry/518210.csv |
| 40-2022 | 40000 | Oklahoma | 2022 | 365 | 1878 | 77340 | no | https://data.bls.gov/cew/data/api/2022/a/industry/518210.csv |
| 40-2021 | 40000 | Oklahoma | 2021 | 258 | 1611 | 73078 | no | https://data.bls.gov/cew/data/api/2021/a/industry/518210.csv |
| 40-2020 | 40000 | Oklahoma | 2020 | 198 | 1416 | 69760 | no | https://data.bls.gov/cew/data/api/2020/a/industry/518210.csv |
| 40-2019 | 40000 | Oklahoma | 2019 | 190 | 1437 | 69070 | no | https://data.bls.gov/cew/data/api/2019/a/industry/518210.csv |
| 41-2025 | 41000 | Oregon | 2025 | 854 | 7644 | 212423 | no | https://data.bls.gov/cew/data/api/2025/a/industry/518210.csv |
| 41-2024 | 41000 | Oregon | 2024 | 794 | 7870 | 197328 | no | https://data.bls.gov/cew/data/api/2024/a/industry/518210.csv |
| 41-2023 | 41000 | Oregon | 2023 | 703 | 7792 | 172700 | no | https://data.bls.gov/cew/data/api/2023/a/industry/518210.csv |
| 41-2022 | 41000 | Oregon | 2022 | 532 | 7803 | 153124 | no | https://data.bls.gov/cew/data/api/2022/a/industry/518210.csv |
| 41-2021 | 41000 | Oregon | 2021 | 443 | 6917 | 143037 | no | https://data.bls.gov/cew/data/api/2021/a/industry/518210.csv |
| 41-2020 | 41000 | Oregon | 2020 | 414 | 6269 | 126624 | no | https://data.bls.gov/cew/data/api/2020/a/industry/518210.csv |
| 41-2019 | 41000 | Oregon | 2019 | 377 | 5547 | 118202 | no | https://data.bls.gov/cew/data/api/2019/a/industry/518210.csv |
| 42-2025 | 42000 | Pennsylvania | 2025 | 1755 | 13152 | 148063 | no | https://data.bls.gov/cew/data/api/2025/a/industry/518210.csv |
| 42-2024 | 42000 | Pennsylvania | 2024 | 1797 | 13679 | 141153 | no | https://data.bls.gov/cew/data/api/2024/a/industry/518210.csv |
| 42-2023 | 42000 | Pennsylvania | 2023 | 1862 | 14426 | 124007 | no | https://data.bls.gov/cew/data/api/2023/a/industry/518210.csv |
| 42-2022 | 42000 | Pennsylvania | 2022 | 1804 | 14134 | 117957 | no | https://data.bls.gov/cew/data/api/2022/a/industry/518210.csv |
| 42-2021 | 42000 | Pennsylvania | 2021 | 1454 | 12199 | 112036 | no | https://data.bls.gov/cew/data/api/2021/a/industry/518210.csv |
| 42-2020 | 42000 | Pennsylvania | 2020 | 1064 | 10919 | 106140 | no | https://data.bls.gov/cew/data/api/2020/a/industry/518210.csv |
| 42-2019 | 42000 | Pennsylvania | 2019 | 891 | 10010 | 96289 | no | https://data.bls.gov/cew/data/api/2019/a/industry/518210.csv |
| 72-2025 | 72000 | Puerto Rico | 2025 | 54 | 2328 | 61901 | no | https://data.bls.gov/cew/data/api/2025/a/industry/518210.csv |
| 72-2024 | 72000 | Puerto Rico | 2024 | 53 | 2442 | 57708 | no | https://data.bls.gov/cew/data/api/2024/a/industry/518210.csv |
| 72-2023 | 72000 | Puerto Rico | 2023 | 57 | 2613 | 53244 | no | https://data.bls.gov/cew/data/api/2023/a/industry/518210.csv |
| 72-2022 | 72000 | Puerto Rico | 2022 | 49 | 2573 | 50504 | no | https://data.bls.gov/cew/data/api/2022/a/industry/518210.csv |
| 72-2021 | 72000 | Puerto Rico | 2021 | 43 | 2512 | 48750 | no | https://data.bls.gov/cew/data/api/2021/a/industry/518210.csv |
| 72-2020 | 72000 | Puerto Rico | 2020 | 44 | 2734 | 46634 | no | https://data.bls.gov/cew/data/api/2020/a/industry/518210.csv |
| 72-2019 | 72000 | Puerto Rico | 2019 | 40 | 2634 | 46378 | no | https://data.bls.gov/cew/data/api/2019/a/industry/518210.csv |
| 44-2025 | 44000 | Rhode Island | 2025 | 446 | 691 | 196406 | no | https://data.bls.gov/cew/data/api/2025/a/industry/518210.csv |
| 44-2024 | 44000 | Rhode Island | 2024 | 447 | 748 | 167451 | no | https://data.bls.gov/cew/data/api/2024/a/industry/518210.csv |
| 44-2023 | 44000 | Rhode Island | 2023 | 432 | 735 | 157165 | no | https://data.bls.gov/cew/data/api/2023/a/industry/518210.csv |
| 44-2022 | 44000 | Rhode Island | 2022 | 358 | 710 | 157513 | no | https://data.bls.gov/cew/data/api/2022/a/industry/518210.csv |
| 44-2021 | 44000 | Rhode Island | 2021 | 222 | 599 | 134423 | no | https://data.bls.gov/cew/data/api/2021/a/industry/518210.csv |
| 44-2020 | 44000 | Rhode Island | 2020 | 165 | 542 | 149118 | no | https://data.bls.gov/cew/data/api/2020/a/industry/518210.csv |
| 44-2019 | 44000 | Rhode Island | 2019 | 142 | 569 | 104439 | no | https://data.bls.gov/cew/data/api/2019/a/industry/518210.csv |
| 45-2025 | 45000 | South Carolina | 2025 | 1436 | 4201 | 134980 | no | https://data.bls.gov/cew/data/api/2025/a/industry/518210.csv |
| 45-2024 | 45000 | South Carolina | 2024 | 1439 | 4034 | 129516 | no | https://data.bls.gov/cew/data/api/2024/a/industry/518210.csv |
| 45-2023 | 45000 | South Carolina | 2023 | 1301 | 4246 | 114639 | no | https://data.bls.gov/cew/data/api/2023/a/industry/518210.csv |
| 45-2022 | 45000 | South Carolina | 2022 | 1110 | 4454 | 100087 | no | https://data.bls.gov/cew/data/api/2022/a/industry/518210.csv |
| 45-2021 | 45000 | South Carolina | 2021 | 788 | 3915 | 93930 | no | https://data.bls.gov/cew/data/api/2021/a/industry/518210.csv |
| 45-2020 | 45000 | South Carolina | 2020 | 631 | 3799 | 82771 | no | https://data.bls.gov/cew/data/api/2020/a/industry/518210.csv |
| 45-2019 | 45000 | South Carolina | 2019 | 517 | 3714 | 75284 | no | https://data.bls.gov/cew/data/api/2019/a/industry/518210.csv |
| 46-2025 | 46000 | South Dakota | 2025 | 280 |  |  | yes | https://data.bls.gov/cew/data/api/2025/a/industry/518210.csv |
| 46-2024 | 46000 | South Dakota | 2024 | 267 | 390 | 104875 | no | https://data.bls.gov/cew/data/api/2024/a/industry/518210.csv |
| 46-2023 | 46000 | South Dakota | 2023 | 253 | 359 | 103727 | no | https://data.bls.gov/cew/data/api/2023/a/industry/518210.csv |
| 46-2022 | 46000 | South Dakota | 2022 | 228 | 336 | 99784 | no | https://data.bls.gov/cew/data/api/2022/a/industry/518210.csv |
| 46-2021 | 46000 | South Dakota | 2021 | 154 | 244 | 111652 | no | https://data.bls.gov/cew/data/api/2021/a/industry/518210.csv |
| 46-2020 | 46000 | South Dakota | 2020 | 108 | 191 | 93940 | no | https://data.bls.gov/cew/data/api/2020/a/industry/518210.csv |
| 46-2019 | 46000 | South Dakota | 2019 | 92 | 168 | 82683 | no | https://data.bls.gov/cew/data/api/2019/a/industry/518210.csv |
| 47-2025 | 47000 | Tennessee | 2025 | 1097 | 7806 | 169132 | no | https://data.bls.gov/cew/data/api/2025/a/industry/518210.csv |
| 47-2024 | 47000 | Tennessee | 2024 | 1304 | 8258 | 149875 | no | https://data.bls.gov/cew/data/api/2024/a/industry/518210.csv |
| 47-2023 | 47000 | Tennessee | 2023 | 1246 | 8631 | 137843 | no | https://data.bls.gov/cew/data/api/2023/a/industry/518210.csv |
| 47-2022 | 47000 | Tennessee | 2022 | 1059 | 9052 | 132503 | no | https://data.bls.gov/cew/data/api/2022/a/industry/518210.csv |
| 47-2021 | 47000 | Tennessee | 2021 | 843 | 6900 | 123577 | no | https://data.bls.gov/cew/data/api/2021/a/industry/518210.csv |
| 47-2020 | 47000 | Tennessee | 2020 | 681 | 6519 | 105728 | no | https://data.bls.gov/cew/data/api/2020/a/industry/518210.csv |
| 47-2019 | 47000 | Tennessee | 2019 | 600 | 6031 | 102931 | no | https://data.bls.gov/cew/data/api/2019/a/industry/518210.csv |
| 48-2025 | 48000 | Texas | 2025 | 3423 | 48266 | 179488 | no | https://data.bls.gov/cew/data/api/2025/a/industry/518210.csv |
| 48-2024 | 48000 | Texas | 2024 | 3378 | 47620 | 174713 | no | https://data.bls.gov/cew/data/api/2024/a/industry/518210.csv |
| 48-2023 | 48000 | Texas | 2023 | 3207 | 48472 | 159378 | no | https://data.bls.gov/cew/data/api/2023/a/industry/518210.csv |
| 48-2022 | 48000 | Texas | 2022 | 2840 | 47254 | 147227 | no | https://data.bls.gov/cew/data/api/2022/a/industry/518210.csv |
| 48-2021 | 48000 | Texas | 2021 | 2315 | 40859 | 139099 | no | https://data.bls.gov/cew/data/api/2021/a/industry/518210.csv |
| 48-2020 | 48000 | Texas | 2020 | 1820 | 38010 | 124447 | no | https://data.bls.gov/cew/data/api/2020/a/industry/518210.csv |
| 48-2019 | 48000 | Texas | 2019 | 1494 | 35964 | 111478 | no | https://data.bls.gov/cew/data/api/2019/a/industry/518210.csv |
| 49-2025 | 49000 | Utah | 2025 | 810 | 8164 | 159253 | no | https://data.bls.gov/cew/data/api/2025/a/industry/518210.csv |
| 49-2024 | 49000 | Utah | 2024 | 801 | 7700 | 132876 | no | https://data.bls.gov/cew/data/api/2024/a/industry/518210.csv |
| 49-2023 | 49000 | Utah | 2023 | 785 | 7459 | 120548 | no | https://data.bls.gov/cew/data/api/2023/a/industry/518210.csv |
| 49-2022 | 49000 | Utah | 2022 | 717 | 7935 | 124999 | no | https://data.bls.gov/cew/data/api/2022/a/industry/518210.csv |
| 49-2021 | 49000 | Utah | 2021 | 547 | 6260 | 108056 | no | https://data.bls.gov/cew/data/api/2021/a/industry/518210.csv |
| 49-2020 | 49000 | Utah | 2020 | 445 | 5909 | 93744 | no | https://data.bls.gov/cew/data/api/2020/a/industry/518210.csv |
| 49-2019 | 49000 | Utah | 2019 | 389 | 5745 | 76395 | no | https://data.bls.gov/cew/data/api/2019/a/industry/518210.csv |
| 50-2025 | 50000 | Vermont | 2025 | 204 | 496 | 158009 | no | https://data.bls.gov/cew/data/api/2025/a/industry/518210.csv |
| 50-2024 | 50000 | Vermont | 2024 | 201 | 510 | 123157 | no | https://data.bls.gov/cew/data/api/2024/a/industry/518210.csv |
| 50-2023 | 50000 | Vermont | 2023 | 196 | 511 | 104393 | no | https://data.bls.gov/cew/data/api/2023/a/industry/518210.csv |
| 50-2022 | 50000 | Vermont | 2022 | 168 | 469 | 102982 | no | https://data.bls.gov/cew/data/api/2022/a/industry/518210.csv |
| 50-2021 | 50000 | Vermont | 2021 | 116 | 380 | 95946 | no | https://data.bls.gov/cew/data/api/2021/a/industry/518210.csv |
| 50-2020 | 50000 | Vermont | 2020 | 92 | 390 | 70687 | no | https://data.bls.gov/cew/data/api/2020/a/industry/518210.csv |
| 50-2019 | 50000 | Vermont | 2019 | 71 | 373 | 72869 | no | https://data.bls.gov/cew/data/api/2019/a/industry/518210.csv |
| 78-2025 | 78000 | Virgin Islands | 2025 | 3 |  |  | yes | https://data.bls.gov/cew/data/api/2025/a/industry/518210.csv |
| 78-2024 | 78000 | Virgin Islands | 2024 | 5 |  |  | yes | https://data.bls.gov/cew/data/api/2024/a/industry/518210.csv |
| 78-2023 | 78000 | Virgin Islands | 2023 | 7 | 3 | 209269 | no | https://data.bls.gov/cew/data/api/2023/a/industry/518210.csv |
| 78-2022 | 78000 | Virgin Islands | 2022 | 7 |  |  | yes | https://data.bls.gov/cew/data/api/2022/a/industry/518210.csv |
| 78-2021 | 78000 | Virgin Islands | 2021 | 7 | 5 | 94269 | no | https://data.bls.gov/cew/data/api/2021/a/industry/518210.csv |
| 78-2020 | 78000 | Virgin Islands | 2020 | 4 |  |  | yes | https://data.bls.gov/cew/data/api/2020/a/industry/518210.csv |
| 78-2019 | 78000 | Virgin Islands | 2019 | 7 |  |  | yes | https://data.bls.gov/cew/data/api/2019/a/industry/518210.csv |
| 51-2025 | 51000 | Virginia | 2025 | 1526 | 20163 | 182092 | no | https://data.bls.gov/cew/data/api/2025/a/industry/518210.csv |
| 51-2024 | 51000 | Virginia | 2024 | 1446 | 19506 | 186466 | no | https://data.bls.gov/cew/data/api/2024/a/industry/518210.csv |
| 51-2023 | 51000 | Virginia | 2023 | 1430 | 18440 | 166446 | no | https://data.bls.gov/cew/data/api/2023/a/industry/518210.csv |
| 51-2022 | 51000 | Virginia | 2022 | 1286 | 17358 | 155837 | no | https://data.bls.gov/cew/data/api/2022/a/industry/518210.csv |
| 51-2021 | 51000 | Virginia | 2021 | 1020 | 15024 | 161421 | no | https://data.bls.gov/cew/data/api/2021/a/industry/518210.csv |
| 51-2020 | 51000 | Virginia | 2020 | 851 | 14370 | 134308 | no | https://data.bls.gov/cew/data/api/2020/a/industry/518210.csv |
| 51-2019 | 51000 | Virginia | 2019 | 797 | 13440 | 134137 | no | https://data.bls.gov/cew/data/api/2019/a/industry/518210.csv |
| 53-2025 | 53000 | Washington | 2025 | 1175 | 23335 | 267744 | no | https://data.bls.gov/cew/data/api/2025/a/industry/518210.csv |
| 53-2024 | 53000 | Washington | 2024 | 1105 | 24167 | 273741 | no | https://data.bls.gov/cew/data/api/2024/a/industry/518210.csv |
| 53-2023 | 53000 | Washington | 2023 | 1054 | 24254 | 223409 | no | https://data.bls.gov/cew/data/api/2023/a/industry/518210.csv |
| 53-2022 | 53000 | Washington | 2022 | 1101 | 26174 | 205540 | no | https://data.bls.gov/cew/data/api/2022/a/industry/518210.csv |
| 53-2021 | 53000 | Washington | 2021 | 945 | 15140 | 204886 | no | https://data.bls.gov/cew/data/api/2021/a/industry/518210.csv |
| 53-2020 | 53000 | Washington | 2020 | 866 | 14115 | 189462 | no | https://data.bls.gov/cew/data/api/2020/a/industry/518210.csv |
| 53-2019 | 53000 | Washington | 2019 | 830 | 13892 | 172301 | no | https://data.bls.gov/cew/data/api/2019/a/industry/518210.csv |
| 54-2025 | 54000 | West Virginia | 2025 | 260 | 1244 | 89721 | no | https://data.bls.gov/cew/data/api/2025/a/industry/518210.csv |
| 54-2024 | 54000 | West Virginia | 2024 | 251 | 1381 | 83686 | no | https://data.bls.gov/cew/data/api/2024/a/industry/518210.csv |
| 54-2023 | 54000 | West Virginia | 2023 | 224 | 1356 | 76627 | no | https://data.bls.gov/cew/data/api/2023/a/industry/518210.csv |
| 54-2022 | 54000 | West Virginia | 2022 | 187 | 1265 | 75208 | no | https://data.bls.gov/cew/data/api/2022/a/industry/518210.csv |
| 54-2021 | 54000 | West Virginia | 2021 | 145 | 1151 | 69523 | no | https://data.bls.gov/cew/data/api/2021/a/industry/518210.csv |
| 54-2020 | 54000 | West Virginia | 2020 | 110 | 1056 | 64803 | no | https://data.bls.gov/cew/data/api/2020/a/industry/518210.csv |
| 54-2019 | 54000 | West Virginia | 2019 | 104 | 1052 | 61290 | no | https://data.bls.gov/cew/data/api/2019/a/industry/518210.csv |
| 55-2025 | 55000 | Wisconsin | 2025 | 470 | 8222 | 130255 | no | https://data.bls.gov/cew/data/api/2025/a/industry/518210.csv |
| 55-2024 | 55000 | Wisconsin | 2024 | 462 | 8262 | 126686 | no | https://data.bls.gov/cew/data/api/2024/a/industry/518210.csv |
| 55-2023 | 55000 | Wisconsin | 2023 | 365 | 8052 | 120675 | no | https://data.bls.gov/cew/data/api/2023/a/industry/518210.csv |
| 55-2022 | 55000 | Wisconsin | 2022 | 348 | 8389 | 109131 | no | https://data.bls.gov/cew/data/api/2022/a/industry/518210.csv |
| 55-2021 | 55000 | Wisconsin | 2021 | 329 | 8404 | 97516 | no | https://data.bls.gov/cew/data/api/2021/a/industry/518210.csv |
| 55-2020 | 55000 | Wisconsin | 2020 | 306 | 8399 | 95222 | no | https://data.bls.gov/cew/data/api/2020/a/industry/518210.csv |
| 55-2019 | 55000 | Wisconsin | 2019 | 268 | 8188 | 102274 | no | https://data.bls.gov/cew/data/api/2019/a/industry/518210.csv |
| 56-2025 | 56000 | Wyoming | 2025 | 147 |  |  | yes | https://data.bls.gov/cew/data/api/2025/a/industry/518210.csv |
| 56-2024 | 56000 | Wyoming | 2024 | 146 | 208 | 196515 | no | https://data.bls.gov/cew/data/api/2024/a/industry/518210.csv |
| 56-2023 | 56000 | Wyoming | 2023 | 146 | 199 | 149227 | no | https://data.bls.gov/cew/data/api/2023/a/industry/518210.csv |
| 56-2022 | 56000 | Wyoming | 2022 | 120 | 181 | 153545 | no | https://data.bls.gov/cew/data/api/2022/a/industry/518210.csv |
| 56-2021 | 56000 | Wyoming | 2021 | 75 | 163 | 91857 | no | https://data.bls.gov/cew/data/api/2021/a/industry/518210.csv |
| 56-2020 | 56000 | Wyoming | 2020 | 46 | 146 | 63808 | no | https://data.bls.gov/cew/data/api/2020/a/industry/518210.csv |
| 56-2019 | 56000 | Wyoming | 2019 | 41 | 193 | 64399 | no | https://data.bls.gov/cew/data/api/2019/a/industry/518210.csv |
