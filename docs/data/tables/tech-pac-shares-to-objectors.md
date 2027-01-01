# Share of tech PAC gifts to members who objected

Table `tech-pac-shares-to-objectors` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One PAC or group of PACs in one period, with the share of its gifts that went to the 147.

Note: The two groups stand together with their PACs. Do not add the rows. A blank share means that the PAC gave candidates nothing.

- Rows: 63
- CSV: [tech-pac-shares-to-objectors.csv](tech-pac-shares-to-objectors.csv)
- Key: `row_id`
- Shown on the site at: `#/analysis/tech-pacs-and-the-147`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| row_id | id | Name and period. |
| who | string | Company, or group of PACs. |
| group | string | What this site found the company said. |
| pacs | integer | PACs in the row. |
| period | string | 2019-2020, 2021-2022 or 2023-2026. |
| candidates_usd | usd | Gifts to candidates’ campaigns, less voids and refunds. |
| to_147_usd | usd | The part that went to the 147. |
| share | number | That part as a fraction of one. |
| paid_of_147 | integer | How many of the 147 got more than they gave back. |
| last_day | date | Last day the reports cover. |

## Rows

All 63 rows.

| row_id | who | group | pacs | period | candidates_usd | to_147_usd | share | paid_of_147 | last_day |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| eight-pacs-that-stopped-2019-2020 | Eight PACs that stopped | Together | 8 | 2019-2020 | 4610565.00 | 825690.00 | 0.179087 | 94 | 2020-12-31 |
| eight-pacs-that-stopped-2021-2022 | Eight PACs that stopped | Together | 8 | 2021-2022 | 4081035.00 | 163150.00 | 0.039978 | 52 | 2022-12-31 |
| eight-pacs-that-stopped-2023-2026 | Eight PACs that stopped | Together | 8 | 2023-2026 | 6921214.32 | 1352310.00 | 0.195386 | 91 | 2026-11-23 |
| six-other-pacs-2019-2020 | Six other PACs | Together | 6 | 2019-2020 | 1492500.00 | 223600.00 | 0.149816 | 43 | 2020-12-31 |
| six-other-pacs-2021-2022 | Six other PACs | Together | 6 | 2021-2022 | 1661500.00 | 202000.00 | 0.121577 | 44 | 2022-12-31 |
| six-other-pacs-2023-2026 | Six other PACs | Together | 6 | 2023-2026 | 4481000.00 | 1138500.00 | 0.254073 | 84 | 2026-11-23 |
| intel-2019-2020 | Intel | Stopped gifts to the 147 | 1 | 2019-2020 | 577750.00 | 109500.00 | 0.189528 | 28 | 2020-12-31 |
| intel-2021-2022 | Intel | Stopped gifts to the 147 | 1 | 2021-2022 | 618000.00 | 94500.00 | 0.152913 | 29 | 2022-12-31 |
| intel-2023-2026 | Intel | Stopped gifts to the 147 | 1 | 2023-2026 | 526000.00 | 102500.00 | 0.194867 | 38 | 2026-11-23 |
| oracle-2019-2020 | Oracle | Stopped gifts to the 147 | 1 | 2019-2020 | 127815.00 | 13190.00 | 0.103196 | 13 | 2020-12-31 |
| oracle-2021-2022 | Oracle | Stopped gifts to the 147 | 1 | 2021-2022 | 148635.00 | 22150.00 | 0.149023 | 14 | 2022-12-31 |
| oracle-2023-2026 | Oracle | Stopped gifts to the 147 | 1 | 2023-2026 | 398380.00 | 100060.00 | 0.251167 | 30 | 2026-11-23 |
| amazon-2019-2020 | Amazon | Stopped gifts to the 147 | 1 | 2019-2020 | 1285500.00 | 256500.00 | 0.199533 | 77 | 2020-12-31 |
| amazon-2021-2022 | Amazon | Stopped gifts to the 147 | 1 | 2021-2022 | 1138500.00 | 46500.00 | 0.040843 | 24 | 2022-12-31 |
| amazon-2023-2026 | Amazon | Stopped gifts to the 147 | 1 | 2023-2026 | 1696500.00 | 400000.00 | 0.235780 | 64 | 2026-11-23 |
| meta-2019-2020 | Meta | Stopped gifts to the 147 | 1 | 2019-2020 | 347500.00 | 36500.00 | 0.105036 | 13 | 2020-12-31 |
| meta-2021-2022 | Meta | Stopped gifts to the 147 | 1 | 2021-2022 | 286500.00 | 0.00 | 0.000000 | 0 | 2022-12-31 |
| meta-2023-2026 | Meta | Stopped gifts to the 147 | 1 | 2023-2026 | 487700.00 | 84500.00 | 0.173262 | 23 | 2026-11-23 |
| cisco-2019-2020 | Cisco | Stopped gifts to the 147 | 1 | 2019-2020 | 169500.00 | 16000.00 | 0.094395 | 5 | 2020-12-31 |
| cisco-2021-2022 | Cisco | Stopped gifts to the 147 | 1 | 2021-2022 | 143000.00 | 0.00 | 0.000000 | 0 | 2022-12-31 |
| cisco-2023-2026 | Cisco | Stopped gifts to the 147 | 1 | 2023-2026 | 500750.00 | 79250.00 | 0.158263 | 22 | 2026-11-23 |
| microsoft-2019-2020 | Microsoft | Stopped gifts to the 147 | 1 | 2019-2020 | 853500.00 | 170000.00 | 0.199180 | 60 | 2020-12-31 |
| microsoft-2021-2022 | Microsoft | Stopped gifts to the 147 | 1 | 2021-2022 | 718400.00 | 0.00 | 0.000000 | 0 | 2022-12-31 |
| microsoft-2023-2026 | Microsoft | Stopped gifts to the 147 | 1 | 2023-2026 | 1374000.00 | 287500.00 | 0.209243 | 55 | 2026-11-23 |
| google-2019-2020 | Google | Stopped gifts to the 147 | 1 | 2019-2020 | 1124500.00 | 201000.00 | 0.178746 | 46 | 2020-12-31 |
| google-2021-2022 | Google | Stopped gifts to the 147 | 1 | 2021-2022 | 868500.00 | 0.00 | 0.000000 | 0 | 2022-12-31 |
| google-2023-2026 | Google | Stopped gifts to the 147 | 1 | 2023-2026 | 1754384.32 | 279000.00 | 0.159030 | 44 | 2026-11-23 |
| texas-instruments-2019-2020 | Texas Instruments | Stopped gifts to the 147 | 1 | 2019-2020 | 124500.00 | 23000.00 | 0.184739 | 15 | 2020-12-31 |
| texas-instruments-2021-2022 | Texas Instruments | Stopped gifts to the 147 | 1 | 2021-2022 | 159500.00 | 0.00 | 0.000000 | 0 | 2022-12-31 |
| texas-instruments-2023-2026 | Texas Instruments | Stopped gifts to the 147 | 1 | 2023-2026 | 183500.00 | 19500.00 | 0.106267 | 7 | 2026-11-23 |
| hpe-2019-2020 | HPE | Compared: no announced stop found | 1 | 2019-2020 | 423500.00 | 56000.00 | 0.132231 | 17 | 2020-12-31 |
| hpe-2021-2022 | HPE | Compared: no announced stop found | 1 | 2021-2022 | 321000.00 | 15000.00 | 0.046729 | 4 | 2022-12-31 |
| hpe-2023-2026 | HPE | Compared: no announced stop found | 1 | 2023-2026 | 689000.00 | 136500.00 | 0.198113 | 20 | 2026-11-23 |
| samsung-2019-2020 | Samsung | Compared: no announced stop found | 1 | 2019-2020 | 291000.00 | 44500.00 | 0.152921 | 15 | 2020-12-31 |
| samsung-2021-2022 | Samsung | Compared: no announced stop found | 1 | 2021-2022 | 396000.00 | 0.00 | 0.000000 | 0 | 2022-12-31 |
| samsung-2023-2026 | Samsung | Compared: no announced stop found | 1 | 2023-2026 | 640000.00 | 102000.00 | 0.159375 | 15 | 2026-11-23 |
| qualcomm-2019-2020 | Qualcomm | Compared: no announced stop found | 1 | 2019-2020 | 141000.00 | 5000.00 | 0.035461 | 1 | 2020-12-31 |
| qualcomm-2021-2022 | Qualcomm | Compared: no announced stop found | 1 | 2021-2022 | 157500.00 | 0.00 | 0.000000 | 0 | 2022-12-31 |
| qualcomm-2023-2026 | Qualcomm | Compared: no announced stop found | 1 | 2023-2026 | 213000.00 | 24000.00 | 0.112676 | 6 | 2026-11-23 |
| sap-2019-2020 | SAP | Compared: no announced stop found | 1 | 2019-2020 | 31500.00 | 0.00 | 0.000000 | 0 | 2020-12-31 |
| sap-2021-2022 | SAP | Compared: no announced stop found | 1 | 2021-2022 | 88500.00 | 0.00 | 0.000000 | 0 | 2022-12-31 |
| sap-2023-2026 | SAP | Compared: no announced stop found | 1 | 2023-2026 | 259000.00 | 53500.00 | 0.206564 | 22 | 2026-11-23 |
| broadcom-2019-2020 | Broadcom | Compared: no announced stop found | 1 | 2019-2020 | 81500.00 | 6600.00 | 0.080982 | 3 | 2020-12-31 |
| broadcom-2021-2022 | Broadcom | Compared: no announced stop found | 1 | 2021-2022 | 44000.00 | 10000.00 | 0.227273 | 2 | 2022-12-31 |
| broadcom-2023-2026 | Broadcom | Compared: no announced stop found | 1 | 2023-2026 | 112000.00 | 27500.00 | 0.245536 | 7 | 2026-11-23 |
| spacex-2019-2020 | SpaceX | Compared: no announced stop found | 1 | 2019-2020 | 524000.00 | 111500.00 | 0.212786 | 24 | 2020-12-31 |
| spacex-2021-2022 | SpaceX | Compared: no announced stop found | 1 | 2021-2022 | 654500.00 | 177000.00 | 0.270435 | 38 | 2022-12-31 |
| spacex-2023-2026 | SpaceX | Compared: no announced stop found | 1 | 2023-2026 | 2568000.00 | 795000.00 | 0.309579 | 72 | 2026-11-23 |
| infineon-2019-2020 | Infineon | Shown apart: gave candidates too little to compare | 1 | 2019-2020 | 25750.00 | 500.00 | 0.019417 | 1 | 2020-12-31 |
| infineon-2021-2022 | Infineon | Shown apart: gave candidates too little to compare | 1 | 2021-2022 | 21500.00 | 1000.00 | 0.046512 | 1 | 2022-12-31 |
| infineon-2023-2026 | Infineon | Shown apart: gave candidates too little to compare | 1 | 2023-2026 | 38500.00 | 2000.00 | 0.051948 | 3 | 2026-11-23 |
| dell-2019-2020 | Dell | Shown apart: statement did not name the vote | 1 | 2019-2020 | 479000.00 | 64500.00 | 0.134656 | 17 | 2020-12-31 |
| dell-2021-2022 | Dell | Shown apart: statement did not name the vote | 1 | 2021-2022 | 543900.00 | 5000.00 | 0.009193 | 1 | 2022-12-31 |
| dell-2023-2026 | Dell | Shown apart: statement did not name the vote | 1 | 2023-2026 | 1769900.00 | 369000.00 | 0.208486 | 41 | 2026-11-23 |
| micron-2019-2020 | Micron | Shown apart: stopped gifts to all candidates for a time | 1 | 2019-2020 | 116000.00 | 7500.00 | 0.064655 | 2 | 2020-12-31 |
| micron-2021-2022 | Micron | Shown apart: stopped gifts to all candidates for a time | 1 | 2021-2022 | 104000.00 | 1000.00 | 0.009615 | 1 | 2022-12-31 |
| micron-2023-2026 | Micron | Shown apart: stopped gifts to all candidates for a time | 1 | 2023-2026 | 258600.00 | 27500.00 | 0.106342 | 9 | 2026-11-23 |
| applied-materials-2019-2020 | Applied Materials | Shown apart: stopped gifts to all candidates for a time | 1 | 2019-2020 | 89000.00 | 5500.00 | 0.061798 | 3 | 2020-12-31 |
| applied-materials-2021-2022 | Applied Materials | Shown apart: stopped gifts to all candidates for a time | 1 | 2021-2022 | 78300.00 | 0.00 | 0.000000 | 0 | 2022-12-31 |
| applied-materials-2023-2026 | Applied Materials | Shown apart: stopped gifts to all candidates for a time | 1 | 2023-2026 | 110400.00 | 18000.00 | 0.163043 | 6 | 2026-11-23 |
| salesforce-2019-2020 | Salesforce | Shown apart: stopped gifts to all candidates for a time | 1 | 2019-2020 | 64000.00 | 4500.00 | 0.070312 | 3 | 2020-12-31 |
| salesforce-2021-2022 | Salesforce | Shown apart: stopped gifts to all candidates for a time | 1 | 2021-2022 | 76000.00 | 0.00 | 0.000000 | 0 | 2022-12-31 |
| salesforce-2023-2026 | Salesforce | Shown apart: stopped gifts to all candidates for a time | 1 | 2023-2026 | 0.00 | 0.00 |  | 0 | 2026-11-23 |
