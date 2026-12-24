# Same-day giving

Table `same-day` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One employer at one gift threshold, with observed same-day gifts and the shuffle results.

Note: Same-day and Energy and Commerce comparisons use their own definitions and dates.

- Rows: 42
- CSV: [same-day.csv](same-day.csv)
- Key: `minimum`, `employer`
- Shown on the site at: no page of its own (a study table used inside analysis pages)
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| minimum | string | The gift threshold of this row: Positive (any gift above zero) or 1000 USD (gifts of at least $1,000). |
| employer | string | The employer whose employees' gifts are measured. |
| gifts | integer | Number of gift lines from this employer's employees at the threshold. |
| givers | integer | Number of distinct givers among those lines. |
| members | integer | Number of members who received those gifts. |
| same_day | integer | Observed number of this employer's gifts, at this row's minimum, dated the same day as a gift by another person with the same employer to the same member of Congress. |
| shuffle_average | number | Average number of same-day gifts over the 1,000 runs with gift dates shuffled. |
| ratio | number | Observed count divided by the shuffle average; blank when the shuffle average is zero. |
| runs | integer | Number of shuffle runs. |
| at_least_observed | integer | Number of shuffle runs whose count was at or above the observed count. |
| low | integer | Lowest number of same-day gifts among the shuffle runs. |
| high | integer | Highest number of same-day gifts among the shuffle runs. |
| seed | integer | Random seed the study used for this row's shuffles. |

## Rows

All 42 rows.

| minimum | employer | gifts | givers | members | same_day | shuffle_average | ratio | runs | at_least_observed | low | high | seed |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Positive | Amazon | 18800 | 4130 | 339 | 9261 | 9192.705 | 1.01 | 1000 | 77 | 9036 | 9342 | 121000 |
| Positive | AMD | 768 | 194 | 82 | 99 | 98.744 | 1 | 1000 | 512 | 66 | 131 | 121001 |
| Positive | Anthropic | 1339 | 96 | 215 | 465 | 235.511 | 1.97 | 1000 | 0 | 187 | 282 | 121002 |
| Positive | Apple | 8886 | 1870 | 240 | 4932 | 4780.776 | 1.03 | 1000 | 0 | 4677 | 4887 | 121003 |
| Positive | AT&T | 8229 | 1724 | 297 | 3757 | 3544.425 | 1.06 | 1000 | 0 | 3438 | 3661 | 121004 |
| Positive | Boeing | 10336 | 1642 | 298 | 3994 | 3749.419 | 1.07 | 1000 | 0 | 3592 | 3889 | 121005 |
| Positive | Broadcom | 1675 | 326 | 150 | 289 | 231.919 | 1.25 | 1000 | 0 | 183 | 273 | 121006 |
| Positive | Comcast | 2547 | 762 | 204 | 843 | 695.79 | 1.21 | 1000 | 0 | 624 | 757 | 121007 |
| Positive | Goldman Sachs | 445 | 146 | 127 | 45 | 37.744 | 1.19 | 1000 | 84 | 24 | 55 | 121008 |
| Positive | Google | 11533 | 2518 | 283 | 6833 | 6627.232 | 1.03 | 1000 | 0 | 6515 | 6749 | 121009 |
| Positive | Intel | 3428 | 667 | 161 | 1271 | 1164.234 | 1.09 | 1000 | 0 | 1084 | 1233 | 121010 |
| Positive | JPMorgan Chase | 3914 | 1241 | 232 | 1567 | 1406.96 | 1.11 | 1000 | 0 | 1332 | 1482 | 121011 |
| Positive | Lockheed Martin | 5598 | 987 | 243 | 1823 | 1698.28 | 1.07 | 1000 | 0 | 1592 | 1796 | 121012 |
| Positive | Meta | 3944 | 1085 | 189 | 1965 | 1865.751 | 1.05 | 1000 | 0 | 1795 | 1936 | 121013 |
| Positive | Micron | 409 | 92 | 59 | 18 | 34.498 | 0.52 | 1000 | 999 | 15 | 52 | 121014 |
| Positive | Microsoft | 8745 | 1878 | 260 | 4397 | 4228.403 | 1.04 | 1000 | 0 | 4120 | 4323 | 121015 |
| Positive | Nvidia | 1984 | 352 | 147 | 490 | 476.102 | 1.03 | 1000 | 219 | 424 | 536 | 121016 |
| Positive | OpenAI | 236 | 73 | 84 | 19 | 9.535 | 1.99 | 1000 | 2 | 2 | 19 | 121017 |
| Positive | Pfizer | 2149 | 517 | 144 | 542 | 485.941 | 1.12 | 1000 | 0 | 429 | 533 | 121018 |
| Positive | Qualcomm | 1226 | 215 | 108 | 154 | 119.583 | 1.29 | 1000 | 5 | 81 | 158 | 121019 |
| Positive | Walmart | 23893 | 2927 | 328 | 11160 | 10913.863 | 1.02 | 1000 | 0 | 10716 | 11121 | 121020 |
| 1000 USD | Amazon | 207 | 96 | 75 | 22 | 12.482 | 1.76 | 1000 | 5 | 4 | 25 | 122000 |
| 1000 USD | AMD | 34 | 10 | 20 | 0 | 0 |  | 1000 | 1000 | 0 | 0 | 122001 |
| 1000 USD | Anthropic | 1274 | 71 | 208 | 463 | 236.587 | 1.96 | 1000 | 0 | 191 | 295 | 122002 |
| 1000 USD | Apple | 189 | 73 | 75 | 7 | 5.497 | 1.27 | 1000 | 286 | 0 | 18 | 122003 |
| 1000 USD | AT&T | 216 | 67 | 62 | 71 | 63.235 | 1.12 | 1000 | 23 | 52 | 78 | 122004 |
| 1000 USD | Boeing | 67 | 32 | 39 | 12 | 6.974 | 1.72 | 1000 | 24 | 4 | 14 | 122005 |
| 1000 USD | Broadcom | 50 | 27 | 20 | 4 | 5.566 | 0.72 | 1000 | 910 | 2 | 12 | 122006 |
| 1000 USD | Comcast | 306 | 96 | 78 | 86 | 67.715 | 1.27 | 1000 | 3 | 48 | 92 | 122007 |
| 1000 USD | Goldman Sachs | 227 | 93 | 76 | 40 | 28.571 | 1.4 | 1000 | 7 | 18 | 42 | 122008 |
| 1000 USD | Google | 562 | 194 | 158 | 80 | 61.558 | 1.3 | 1000 | 17 | 36 | 89 | 122009 |
| 1000 USD | Intel | 56 | 20 | 32 | 0 | 0.504 | 0 | 1000 | 1000 | 0 | 4 | 122010 |
| 1000 USD | JPMorgan Chase | 269 | 119 | 97 | 40 | 29.519 | 1.36 | 1000 | 8 | 19 | 43 | 122011 |
| 1000 USD | Lockheed Martin | 236 | 93 | 36 | 151 | 143.692 | 1.05 | 1000 | 21 | 133 | 154 | 122012 |
| 1000 USD | Meta | 157 | 62 | 81 | 24 | 7.749 | 3.1 | 1000 | 0 | 3 | 17 | 122013 |
| 1000 USD | Micron | 8 | 3 | 3 | 0 | 0 |  | 1000 | 1000 | 0 | 0 | 122014 |
| 1000 USD | Microsoft | 383 | 120 | 121 | 91 | 60.177 | 1.51 | 1000 | 0 | 42 | 79 | 122015 |
| 1000 USD | Nvidia | 104 | 31 | 48 | 2 | 5 | 0.4 | 1000 | 957 | 0 | 14 | 122016 |
| 1000 USD | OpenAI | 90 | 31 | 51 | 11 | 6.55 | 1.68 | 1000 | 67 | 0 | 15 | 122017 |
| 1000 USD | Pfizer | 23 | 15 | 19 | 0 | 0 |  | 1000 | 1000 | 0 | 0 | 122018 |
| 1000 USD | Qualcomm | 67 | 29 | 26 | 24 | 17.636 | 1.36 | 1000 | 8 | 9 | 25 | 122019 |
| 1000 USD | Walmart | 33 | 28 | 19 | 7 | 5.204 | 1.35 | 1000 | 159 | 3 | 7 | 122020 |
