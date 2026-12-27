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
| openai | OpenAI | AI company | 20700 | 60420 | 589369 | 179876 | 492211 | 26519652 | 2 | 3 | 21 | 13 | 89 | 110 | 2 | 3 | 21 | 13 | 89 | 110 |
| anthropic | Anthropic | AI company | 0 | 0 | 0 | 24493 | 85065 | 17440413 | 0 | 0 | 0 | 8 | 36 | 264 | 0 | 0 | 0 | 8 | 36 | 163 |
| nvidia | Nvidia | AI company | 91543 | 126533 | 986684 | 346055 | 1235600 | 2340267 | 80 | 82 | 384 | 115 | 525 | 340 | 80 | 82 | 384 | 115 | 525 | 276 |
| google | Google | AI company | 6846674 | 6684243 | 23462643 | 7503781 | 18570946 | 9364415 | 2304 | 1933 | 6449 | 2098 | 4679 | 2143 | 1879 | 1545 | 6176 | 1811 | 4436 | 1911 |
| meta | Meta | AI company | 1868707 | 1927812 | 6210522 | 1863361 | 3991011 | 1850329 | 491 | 464 | 2195 | 624 | 1732 | 756 | 441 | 403 | 2143 | 587 | 1702 | 706 |
| microsoft | Microsoft | AI company | 3572424 | 2924284 | 9106966 | 4874505 | 9758636 | 4141015 | 1702 | 1312 | 3626 | 1712 | 3334 | 1542 | 1207 | 866 | 3289 | 1060 | 2594 | 933 |
| xai | xAI | AI company | 0 | 0 | 0 | 0 | 150 | 2068 | 0 | 0 | 0 | 0 | 0 | 3 | 0 | 0 | 0 | 0 | 0 | 3 |
| scale_ai | Scale AI | AI company | 0 | 0 | 6800 | 24550 | 25444 | 256863 | 0 | 0 | 8 | 7 | 8 | 10 | 0 | 0 | 8 | 7 | 8 | 10 |
| jpmorgan_chase | JPMorgan Chase | For scale | 2928769 | 2566019 | 3805301 | 1964695 | 5927733 | 5474809 | 1604 | 1383 | 2013 | 1026 | 1588 | 1281 | 801 | 595 | 1313 | 494 | 1053 | 580 |
| boeing | Boeing | For scale | 5161856 | 5504032 | 6949209 | 4676383 | 6019903 | 4315388 | 2906 | 2945 | 4123 | 2548 | 3384 | 2270 | 904 | 653 | 1787 | 781 | 1378 | 562 |
