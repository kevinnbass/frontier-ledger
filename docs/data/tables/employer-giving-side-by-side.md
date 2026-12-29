# Giving by employer, elections side by side

Table `employer-giving-side-by-side` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One company as employer, with gifts and people for six elections.

Note: The same amounts and people as in employer-giving-by-election.

- Rows: 10
- CSV: [employer-giving-side-by-side.csv](employer-giving-side-by-side.csv)
- Key: `company_key`
- Shown on the site at: `#/analysis/ai-company-employees-giving-since-2016`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| company_key | id | Key of the company. |
| company | string | Company named as employer. |
| company_group | string | AI company, or For scale. |
| usd_2016 | usd | Gifts less refunds for the election of 2016. |
| usd_2018 | usd | Gifts less refunds for the election of 2018. |
| usd_2020 | usd | Gifts less refunds for the election of 2020. |
| usd_2022 | usd | Gifts less refunds for the election of 2022. |
| usd_2024 | usd | Gifts less refunds for the election of 2024. |
| usd_2026 | usd | Gifts less refunds for the election of 2026. |
| people_2016 | integer | People who gave $200 or more for the election of 2016. |
| people_2018 | integer | People who gave $200 or more for the election of 2018. |
| people_2020 | integer | People who gave $200 or more for the election of 2020. |
| people_2022 | integer | People who gave $200 or more for the election of 2022. |
| people_2024 | integer | People who gave $200 or more for the election of 2024. |
| people_2026 | integer | People who gave $200 or more for the election of 2026. |
| people_other_2016 | integer | The same count for 2016 without gifts to the company’s own political action committee. |
| people_other_2018 | integer | The same count for 2018 without gifts to the company’s own political action committee. |
| people_other_2020 | integer | The same count for 2020 without gifts to the company’s own political action committee. |
| people_other_2022 | integer | The same count for 2022 without gifts to the company’s own political action committee. |
| people_other_2024 | integer | The same count for 2024 without gifts to the company’s own political action committee. |
| people_other_2026 | integer | The same count for 2026 without gifts to the company’s own political action committee. |

## Rows

All 10 rows.

| company_key | company | company_group | usd_2016 | usd_2018 | usd_2020 | usd_2022 | usd_2024 | usd_2026 | people_2016 | people_2018 | people_2020 | people_2022 | people_2024 | people_2026 | people_other_2016 | people_other_2018 | people_other_2020 | people_other_2022 | people_other_2024 | people_other_2026 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| openai | OpenAI | AI company | 20700 | 57720 | 589369 | 179876 | 492211 | 26512152 | 2 | 3 | 21 | 13 | 89 | 110 | 2 | 3 | 21 | 13 | 89 | 110 |
| anthropic | Anthropic | AI company | 0 | 0 | 0 | 24493 | 85065 | 17434146 | 0 | 0 | 0 | 8 | 36 | 263 | 0 | 0 | 0 | 8 | 36 | 162 |
| nvidia | Nvidia | AI company | 89993 | 125033 | 985606 | 343805 | 1223797 | 2338717 | 80 | 81 | 384 | 114 | 524 | 341 | 80 | 81 | 384 | 114 | 524 | 277 |
| google | Google | AI company | 6764558 | 6578867 | 23277146 | 7411229 | 18435988 | 9342902 | 2302 | 1928 | 6440 | 2097 | 4675 | 2142 | 1877 | 1540 | 6167 | 1810 | 4432 | 1910 |
| meta | Meta | AI company | 1852757 | 1887811 | 6159388 | 1859687 | 3964411 | 1846352 | 490 | 463 | 2193 | 623 | 1730 | 755 | 440 | 402 | 2141 | 586 | 1701 | 705 |
| microsoft | Microsoft | AI company | 3503108 | 2901750 | 9017582 | 4823361 | 9709555 | 4121839 | 1702 | 1312 | 3621 | 1710 | 3333 | 1542 | 1206 | 865 | 3285 | 1057 | 2593 | 933 |
| xai | xAI | AI company | 0 | 0 | 0 | 0 | 150 | 2068 | 0 | 0 | 0 | 0 | 0 | 3 | 0 | 0 | 0 | 0 | 0 | 3 |
| scale_ai | Scale AI | AI company | 0 | 0 | 6800 | 24550 | 25444 | 256863 | 0 | 0 | 8 | 7 | 8 | 10 | 0 | 0 | 8 | 7 | 8 | 10 |
| jpmorgan_chase | JPMorgan Chase | For scale | 2883233 | 2486277 | 3772479 | 1924452 | 5892038 | 5377938 | 1600 | 1375 | 2005 | 999 | 1585 | 1279 | 798 | 587 | 1305 | 493 | 1050 | 578 |
| boeing | Boeing | For scale | 5140316 | 5473034 | 6925625 | 4674253 | 6013113 | 4314136 | 2900 | 2939 | 4116 | 2545 | 3384 | 2271 | 898 | 647 | 1779 | 777 | 1378 | 563 |
