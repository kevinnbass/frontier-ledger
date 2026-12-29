# Data hosting jobs, change

Table `data-hosting-jobs-change` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One state or territory with its covered private jobs in data processing and hosting in 2023 and 2025.

Note: Puerto Rico and the Virgin Islands are not in the total for the United States.

- Rows: 53
- CSV: [data-hosting-jobs-change.csv](data-hosting-jobs-change.csv)
- Key: `area_code`
- Shown on the site at: `#/analysis/data-center-jobs`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| area_code | id | Area code of the Bureau. |
| state | string | Name of the state, the District of Columbia, Puerto Rico or the Virgin Islands. |
| jobs_2023 | integer | Jobs in 2023. Blank where held back. |
| jobs_2025 | integer | Jobs in 2025. Blank where held back. |
| change | integer | Jobs in 2025 less jobs in 2023. Blank where one is held back. |
| jobs_2023_shown | string | Jobs in 2023 in words. |
| jobs_2025_shown | string | Jobs in 2025 in words. |
| jobs_2025_n | integer | Jobs in 2025 for sorting, zero where held back. |
| change_shown | string | Change in words. |
| pay_shown | string | Average pay in 2025 in words. |
| average_pay_2025_usd | usd | Average pay in 2025. |
| workplaces_2025 | integer | Workplaces in 2025. |
| in_us_total | string | no for Puerto Rico and the Virgin Islands. |
| file_url | url | Address of the Bureau’s file. |

## Rows

All 53 rows.

| area_code | state | jobs_2023 | jobs_2025 | change | jobs_2023_shown | jobs_2025_shown | jobs_2025_n | change_shown | pay_shown | average_pay_2025_usd | workplaces_2025 | in_us_total | file_url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 06000 | California | 83236 | 81824 | -1412 | 83,236 | 81,824 | 81824 | −1,412 | $327,171 | 327171 | 4452 | yes | https://data.bls.gov/cew/data/api/2025/a/industry/518210.csv |
| 48000 | Texas | 48472 | 48266 | -206 | 48,472 | 48,266 | 48266 | −206 | $179,488 | 179488 | 3423 | yes | https://data.bls.gov/cew/data/api/2025/a/industry/518210.csv |
| 36000 | New York | 27892 | 28710 | 818 | 27,892 | 28,710 | 28710 | +818 | $239,074 | 239074 | 2638 | yes | https://data.bls.gov/cew/data/api/2025/a/industry/518210.csv |
| 12000 | Florida | 29593 | 28540 | -1053 | 29,593 | 28,540 | 28540 | −1,053 | $160,238 | 160238 | 3263 | yes | https://data.bls.gov/cew/data/api/2025/a/industry/518210.csv |
| 13000 | Georgia | 24726 | 24620 | -106 | 24,726 | 24,620 | 24620 | −106 | $171,830 | 171830 | 2305 | yes | https://data.bls.gov/cew/data/api/2025/a/industry/518210.csv |
| 53000 | Washington | 24254 | 23335 | -919 | 24,254 | 23,335 | 23335 | −919 | $267,744 | 267744 | 1175 | yes | https://data.bls.gov/cew/data/api/2025/a/industry/518210.csv |
| 51000 | Virginia | 18440 | 20163 | 1723 | 18,440 | 20,163 | 20163 | +1,723 | $182,092 | 182092 | 1526 | yes | https://data.bls.gov/cew/data/api/2025/a/industry/518210.csv |
| 17000 | Illinois | 15889 | 16892 | 1003 | 15,889 | 16,892 | 16892 | +1,003 | $208,615 | 208615 | 1690 | yes | https://data.bls.gov/cew/data/api/2025/a/industry/518210.csv |
| 34000 | New Jersey | 14606 | 16171 | 1565 | 14,606 | 16,171 | 16171 | +1,565 | $216,341 | 216341 | 1017 | yes | https://data.bls.gov/cew/data/api/2025/a/industry/518210.csv |
| 29000 | Missouri | 14646 | 14429 | -217 | 14,646 | 14,429 | 14429 | −217 | $155,621 | 155621 | 1183 | yes | https://data.bls.gov/cew/data/api/2025/a/industry/518210.csv |
| 39000 | Ohio | 11974 | 13195 | 1221 | 11,974 | 13,195 | 13195 | +1,221 | $134,884 | 134884 | 1990 | yes | https://data.bls.gov/cew/data/api/2025/a/industry/518210.csv |
| 08000 | Colorado | 15734 | 13164 | -2570 | 15,734 | 13,164 | 13164 | −2,570 | $196,914 | 196914 | 1265 | yes | https://data.bls.gov/cew/data/api/2025/a/industry/518210.csv |
| 42000 | Pennsylvania | 14426 | 13152 | -1274 | 14,426 | 13,152 | 13152 | −1,274 | $148,063 | 148063 | 1755 | yes | https://data.bls.gov/cew/data/api/2025/a/industry/518210.csv |
| 37000 | North Carolina | 11885 | 12554 | 669 | 11,885 | 12,554 | 12554 | +669 | $156,003 | 156003 | 1876 | yes | https://data.bls.gov/cew/data/api/2025/a/industry/518210.csv |
| 04000 | Arizona | 12058 | 10723 | -1335 | 12,058 | 10,723 | 10723 | −1,335 | $149,458 | 149458 | 820 | yes | https://data.bls.gov/cew/data/api/2025/a/industry/518210.csv |
| 26000 | Michigan | 10527 | 10066 | -461 | 10,527 | 10,066 | 10066 | −461 | $138,764 | 138764 | 2015 | yes | https://data.bls.gov/cew/data/api/2025/a/industry/518210.csv |
| 25000 | Massachusetts | 10133 | 9960 | -173 | 10,133 | 9,960 | 9960 | −173 | $292,029 | 292029 | 1599 | yes | https://data.bls.gov/cew/data/api/2025/a/industry/518210.csv |
| 55000 | Wisconsin | 8052 | 8222 | 170 | 8,052 | 8,222 | 8222 | +170 | $130,255 | 130255 | 470 | yes | https://data.bls.gov/cew/data/api/2025/a/industry/518210.csv |
| 49000 | Utah | 7459 | 8164 | 705 | 7,459 | 8,164 | 8164 | +705 | $159,253 | 159253 | 810 | yes | https://data.bls.gov/cew/data/api/2025/a/industry/518210.csv |
| 47000 | Tennessee | 8631 | 7806 | -825 | 8,631 | 7,806 | 7806 | −825 | $169,132 | 169132 | 1097 | yes | https://data.bls.gov/cew/data/api/2025/a/industry/518210.csv |
| 41000 | Oregon | 7792 | 7644 | -148 | 7,792 | 7,644 | 7644 | −148 | $212,423 | 212423 | 854 | yes | https://data.bls.gov/cew/data/api/2025/a/industry/518210.csv |
| 27000 | Minnesota | 7053 | 7258 | 205 | 7,053 | 7,258 | 7258 | +205 | $166,962 | 166962 | 1435 | yes | https://data.bls.gov/cew/data/api/2025/a/industry/518210.csv |
| 24000 | Maryland | 5135 | 5551 | 416 | 5,135 | 5,551 | 5551 | +416 | $207,190 | 207190 | 1608 | yes | https://data.bls.gov/cew/data/api/2025/a/industry/518210.csv |
| 09000 | Connecticut | 3770 | 4475 | 705 | 3,770 | 4,475 | 4475 | +705 | $203,642 | 203642 | 1522 | yes | https://data.bls.gov/cew/data/api/2025/a/industry/518210.csv |
| 45000 | South Carolina | 4246 | 4201 | -45 | 4,246 | 4,201 | 4201 | −45 | $134,980 | 134980 | 1436 | yes | https://data.bls.gov/cew/data/api/2025/a/industry/518210.csv |
| 18000 | Indiana | 3706 | 4188 | 482 | 3,706 | 4,188 | 4188 | +482 | $109,886 | 109886 | 649 | yes | https://data.bls.gov/cew/data/api/2025/a/industry/518210.csv |
| 05000 | Arkansas | 4598 | 3961 | -637 | 4,598 | 3,961 | 3961 | −637 | $118,347 | 118347 | 1018 | yes | https://data.bls.gov/cew/data/api/2025/a/industry/518210.csv |
| 01000 | Alabama | 3752 | 3774 | 22 | 3,752 | 3,774 | 3774 | +22 | $110,769 | 110769 | 1416 | yes | https://data.bls.gov/cew/data/api/2025/a/industry/518210.csv |
| 21000 | Kentucky | 4043 | 3642 | -401 | 4,043 | 3,642 | 3642 | −401 | $110,475 | 110475 | 640 | yes | https://data.bls.gov/cew/data/api/2025/a/industry/518210.csv |
| 19000 | Iowa | 3262 | 3550 | 288 | 3,262 | 3,550 | 3550 | +288 | $125,759 | 125759 | 424 | yes | https://data.bls.gov/cew/data/api/2025/a/industry/518210.csv |
| 32000 | Nevada | 3211 | 3171 | -40 | 3,211 | 3,171 | 3171 | −40 | $187,512 | 187512 | 336 | yes | https://data.bls.gov/cew/data/api/2025/a/industry/518210.csv |
| 22000 | Louisiana | 3396 | 3166 | -230 | 3,396 | 3,166 | 3166 | −230 | $89,486 | 89486 | 574 | yes | https://data.bls.gov/cew/data/api/2025/a/industry/518210.csv |
| 20000 | Kansas | 2560 | 2389 | -171 | 2,560 | 2,389 | 2389 | −171 | $137,232 | 137232 | 591 | yes | https://data.bls.gov/cew/data/api/2025/a/industry/518210.csv |
| 72000 | Puerto Rico | 2613 | 2328 | -285 | 2,613 | 2,328 | 2328 | −285 | $61,901 | 61901 | 54 | no | https://data.bls.gov/cew/data/api/2025/a/industry/518210.csv |
| 31000 | Nebraska | 2175 | 2196 | 21 | 2,175 | 2,196 | 2196 | +21 | $128,649 | 128649 | 468 | yes | https://data.bls.gov/cew/data/api/2025/a/industry/518210.csv |
| 33000 | New Hampshire | 1791 | 2070 | 279 | 1,791 | 2,070 | 2070 | +279 | $158,851 | 158851 | 417 | yes | https://data.bls.gov/cew/data/api/2025/a/industry/518210.csv |
| 11000 | District of Columbia | 1781 | 1653 | -128 | 1,781 | 1,653 | 1653 | −128 | $258,622 | 258622 | 562 | yes | https://data.bls.gov/cew/data/api/2025/a/industry/518210.csv |
| 40000 | Oklahoma | 2051 | 1652 | -399 | 2,051 | 1,652 | 1652 | −399 | $102,501 | 102501 | 614 | yes | https://data.bls.gov/cew/data/api/2025/a/industry/518210.csv |
| 28000 | Mississippi | 1011 | 1312 | 301 | 1,011 | 1,312 | 1312 | +301 | $82,376 | 82376 | 290 | yes | https://data.bls.gov/cew/data/api/2025/a/industry/518210.csv |
| 16000 | Idaho | 1157 | 1309 | 152 | 1,157 | 1,309 | 1309 | +152 | $160,177 | 160177 | 786 | yes | https://data.bls.gov/cew/data/api/2025/a/industry/518210.csv |
| 54000 | West Virginia | 1356 | 1244 | -112 | 1,356 | 1,244 | 1244 | −112 | $89,721 | 89721 | 260 | yes | https://data.bls.gov/cew/data/api/2025/a/industry/518210.csv |
| 35000 | New Mexico | 985 | 997 | 12 | 985 | 997 | 997 | +12 | $143,827 | 143827 | 653 | yes | https://data.bls.gov/cew/data/api/2025/a/industry/518210.csv |
| 23000 | Maine | 856 | 805 | -51 | 856 | 805 | 805 | −51 | $142,920 | 142920 | 307 | yes | https://data.bls.gov/cew/data/api/2025/a/industry/518210.csv |
| 44000 | Rhode Island | 735 | 691 | -44 | 735 | 691 | 691 | −44 | $196,406 | 196406 | 446 | yes | https://data.bls.gov/cew/data/api/2025/a/industry/518210.csv |
| 15000 | Hawaii | 613 | 528 | -85 | 613 | 528 | 528 | −85 | $189,058 | 189058 | 396 | yes | https://data.bls.gov/cew/data/api/2025/a/industry/518210.csv |
| 10000 | Delaware | 511 | 516 | 5 | 511 | 516 | 516 | +5 | $153,755 | 153755 | 273 | yes | https://data.bls.gov/cew/data/api/2025/a/industry/518210.csv |
| 30000 | Montana | 468 | 506 | 38 | 468 | 506 | 506 | +38 | $339,905 | 339905 | 210 | yes | https://data.bls.gov/cew/data/api/2025/a/industry/518210.csv |
| 50000 | Vermont | 511 | 496 | -15 | 511 | 496 | 496 | −15 | $158,009 | 158009 | 204 | yes | https://data.bls.gov/cew/data/api/2025/a/industry/518210.csv |
| 02000 | Alaska | 126 |  |  | 126 | Held back | 0 | Held back | Held back |  | 64 | yes | https://data.bls.gov/cew/data/api/2025/a/industry/518210.csv |
| 38000 | North Dakota | 370 |  |  | 370 | Held back | 0 | Held back | Held back |  | 147 | yes | https://data.bls.gov/cew/data/api/2025/a/industry/518210.csv |
| 46000 | South Dakota | 359 |  |  | 359 | Held back | 0 | Held back | Held back |  | 280 | yes | https://data.bls.gov/cew/data/api/2025/a/industry/518210.csv |
| 78000 | Virgin Islands | 3 |  |  | 3 | Held back | 0 | Held back | Held back |  | 3 | no | https://data.bls.gov/cew/data/api/2025/a/industry/518210.csv |
| 56000 | Wyoming | 199 |  |  | 199 | Held back | 0 | Held back | Held back |  | 147 | yes | https://data.bls.gov/cew/data/api/2025/a/industry/518210.csv |
