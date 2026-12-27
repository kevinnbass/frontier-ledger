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
| anthropic | Anthropic | AI company | 0 | 0 | 0 | 24493 | 85065 | 17434672 | 0 | 0 | 0 | 8 | 36 | 263 | 0 | 0 | 0 | 8 | 36 | 162 |
| nvidia | Nvidia | AI company | 91543 | 126533 | 986496 | 345805 | 1235600 | 2338767 | 80 | 82 | 384 | 115 | 525 | 340 | 80 | 82 | 384 | 115 | 525 | 276 |
| google | Google | AI company | 6827074 | 6665748 | 23382329 | 7443931 | 18554556 | 9358135 | 2302 | 1933 | 6449 | 2098 | 4678 | 2143 | 1877 | 1545 | 6176 | 1811 | 4435 | 1911 |
| meta | Meta | AI company | 1868707 | 1919012 | 6207124 | 1860687 | 3988871 | 1849727 | 491 | 464 | 2195 | 624 | 1730 | 755 | 441 | 403 | 2143 | 587 | 1700 | 705 |
| microsoft | Microsoft | AI company | 3559774 | 2917634 | 9061941 | 4835696 | 9740353 | 4133710 | 1702 | 1312 | 3625 | 1712 | 3334 | 1542 | 1207 | 866 | 3288 | 1060 | 2594 | 933 |
| xai | xAI | AI company | 0 | 0 | 0 | 0 | 150 | 2068 | 0 | 0 | 0 | 0 | 0 | 3 | 0 | 0 | 0 | 0 | 0 | 3 |
| scale_ai | Scale AI | AI company | 0 | 0 | 6800 | 24550 | 25444 | 256863 | 0 | 0 | 8 | 7 | 8 | 10 | 0 | 0 | 8 | 7 | 8 | 10 |
| jpmorgan_chase | JPMorgan Chase | For scale | 2927769 | 2562269 | 3797951 | 1956795 | 5922233 | 5442003 | 1604 | 1383 | 2012 | 1026 | 1588 | 1281 | 801 | 595 | 1312 | 494 | 1053 | 580 |
| boeing | Boeing | For scale | 5157706 | 5501332 | 6942754 | 4676383 | 6017903 | 4314715 | 2904 | 2945 | 4122 | 2548 | 3384 | 2269 | 902 | 653 | 1786 | 781 | 1378 | 561 |
