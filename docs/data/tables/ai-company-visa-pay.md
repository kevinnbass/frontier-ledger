# Pay in AI companies’ visa filings

Table `ai-company-visa-pay` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One AI company in one year of visa filings.

Note: Certified filings with yearly pay, decided Jan. 1, 2024 to Sept. 30, 2026. An offer to the government, not a hire. Pay as stated in the filing; shares and bonuses are not listed. Never compare one end of a range with a single figure.

- Rows: 33
- CSV: [ai-company-visa-pay.csv](ai-company-visa-pay.csv)
- Key: `row_key`
- Shown on the site at: `#/analysis/what-ai-companies-offer-to-pay`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| row_key | id | Company and year together. |
| company | string | Company with units of its name. |
| year | id | Year of the decision. |
| period_words | string | The period in words. 2026 ends in September. |
| first_day | date | First day of the period. |
| last_day | date | Last day of the period. |
| filings | integer | Certified filings with yearly pay. |
| workers | integer | Workers these filings ask for. |
| lowest_usd | usd | Lowest yearly pay offered. The lower end of a range. |
| middle_usd | usd | Median pay by filing, lower end of ranges. |
| middle_top_usd | usd | Median pay by filing, upper end of ranges. |
| highest_usd | usd | Highest of the pay offered, lower end of ranges. |
| highest_top_usd | usd | Highest of the pay offered, upper end of ranges. |
| filings_with_range | integer | Filings that state a range of pay. |
| range_words | string | How the pay is stated, in words. |
| ranked | string | no for fewer than ten filings. |
| filings_for_several | integer | Filings that ask for several workers. |
| workers_in_those | integer | Workers asked for in those filings. |
| middle_per_worker_usd | usd | Median lower end when each worker counts once. |
| middle_top_per_worker_usd | usd | Median upper end when each worker counts once. |
| one_million_or_more | integer | Filings that reach $1,000,000. Some may be typing errors. |
| withdrawn | integer | Filings left out as withdrawn. |
| amended | integer | Certified filings left out because they only amend. |
| denied_or_not_yearly | integer | Filings left out: denied, or pay not by the year. |
| other_employers | integer | Filings of others that place a worker there. |
| visa_kinds | string | Kinds of visa named in the filings. |

## Rows

All 33 rows.

| row_key | company | year | period_words | first_day | last_day | filings | workers | lowest_usd | middle_usd | middle_top_usd | highest_usd | highest_top_usd | filings_with_range | range_words | ranked | filings_for_several | workers_in_those | middle_per_worker_usd | middle_top_per_worker_usd | one_million_or_more | withdrawn | amended | denied_or_not_yearly | other_employers | visa_kinds |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| anthropic-2024 | Anthropic | 2024 | All of 2024 | 2024-01-01 | 2024-12-31 | 50 | 50 | 126000 | 320000 | 320000 | 600000 | 600000 | 0 | one figure in every filing | yes | 0 | 0 | 320000 | 320000 | 0 | 2 | 1 | 0 | 0 | E-3 Australian; H-1B; H-1B1 Singapore |
| openai-2024 | OpenAI | 2024 | All of 2024 | 2024-01-01 | 2024-12-31 | 89 | 214 | 145000 | 310000 | 310000 | 530000 | 530000 | 5 | a range in 5 of 89 filings | yes | 5 | 130 | 245000 | 440000 | 0 | 1 | 2 | 2 | 0 | E-3 Australian; H-1B; H-1B1 Chile; H-1B1 Singapore |
| xai-2024 | xAI | 2024 | All of 2024 | 2024-01-01 | 2024-12-31 | 18 | 34 | 200000 | 300000 | 300000 | 500000 | 500000 | 4 | a range in 4 of 18 filings | yes | 4 | 20 | 275000 | 300000 | 0 | 1 | 0 | 2 | 0 | E-3 Australian; H-1B |
| meta-2024 | Meta | 2024 | All of 2024 | 2024-01-01 | 2024-12-31 | 6060 | 6420 | 90500.80 | 205000 | 205000 | 2130000 | 2130000 | 0 | one figure in every filing | yes | 15 | 375 | 204000 | 204000 | 1 | 197 | 480 | 19 | 178 | E-3 Australian; H-1B; H-1B1 Chile; H-1B1 Singapore |
| nvidia-2024 | Nvidia | 2024 | All of 2024 | 2024-01-01 | 2024-12-31 | 1377 | 34118 | 88608 | 180000 | 253000 | 360000 | 546250 | 1377 | a range in every filing | yes | 964 | 33705 | 180000 | 247250 | 0 | 31 | 42 | 6 | 24 | E-3 Australian; H-1B; H-1B1 Singapore |
| google-2024 | Google | 2024 | All of 2024 | 2024-01-01 | 2024-12-31 | 7515 | 7515 | 82492.80 | 179000 | 179000 | 3030000 | 3030000 | 0 | one figure in every filing | yes | 0 | 0 | 179000 | 179000 | 2 | 240 | 1559 | 31 | 280 | E-3 Australian; H-1B; H-1B1 Chile; H-1B1 Singapore |
| scale-ai-2024 | Scale AI | 2024 | All of 2024 | 2024-01-01 | 2024-12-31 | 27 | 27 | 85000 | 175000 | 195000 | 280000 | 310000 | 27 | a range in every filing | yes | 0 | 0 | 175000 | 195000 | 0 | 15 | 0 | 0 | 0 | E-3 Australian; H-1B |
| apple-2024 | Apple | 2024 | All of 2024 | 2024-01-01 | 2024-12-31 | 3886 | 7469 | 77896 | 169329 | 237500 | 294299 | 455200 | 3886 | a range in every filing | yes | 152 | 3735 | 160338 | 216900 | 0 | 297 | 356 | 5 | 735 | E-3 Australian; H-1B; H-1B1 Chile; H-1B1 Singapore |
| microsoft-2024 | Microsoft | 2024 | All of 2024 | 2024-01-01 | 2024-12-31 | 9809 | 10994 | 80371 | 164340 | 164745 | 292300 | 292300 | 42 | a range in 42 of 9,809 filings | yes | 40 | 1225 | 160095 | 165400 | 0 | 0 | 612 | 1 | 234 | E-3 Australian; H-1B; H-1B1 Chile; H-1B1 Singapore |
| amazon-2024 | Amazon | 2024 | All of 2024 | 2024-01-01 | 2024-12-31 | 16714 | 80397 | 35235 | 153600 | 153600 | 339680 | 339680 | 12 | a range in 12 of 16,714 filings | yes | 6527 | 70210 | 137259 | 137259 | 0 | 29 | 5336 | 16 | 180 | E-3 Australian; H-1B; H-1B1 Chile; H-1B1 Singapore |
| palantir-2024 | Palantir | 2024 | All of 2024 | 2024-01-01 | 2024-12-31 | 90 | 90 | 120000 | 153500 | 153500 | 250000 | 250000 | 0 | one figure in every filing | yes | 0 | 0 | 153500 | 153500 | 0 | 4 | 3 | 0 | 5 | E-3 Australian; H-1B; H-1B1 Singapore |
| openai-2025 | OpenAI | 2025 | All of 2025 | 2025-01-01 | 2025-12-31 | 154 | 324 | 150000 | 310000 | 314750 | 685000 | 685000 | 18 | a range in 18 of 154 filings | yes | 10 | 180 | 255000 | 440000 | 0 | 1 | 3 | 0 | 0 | E-3 Australian; H-1B; H-1B1 Chile; H-1B1 Singapore |
| xai-2025 | xAI | 2025 | All of 2025 | 2025-01-01 | 2025-12-31 | 34 | 177 | 150000 | 300000 | 320000 | 430000 | 488918 | 8 | a range in 8 of 34 filings | yes | 8 | 151 | 318781 | 400000 | 0 | 2 | 5 | 0 | 0 | E-3 Australian; H-1B |
| anthropic-2025 | Anthropic | 2025 | All of 2025 | 2025-01-01 | 2025-12-31 | 143 | 551 | 94328 | 210000 | 340000 | 690000 | 690000 | 82 | a range in 82 of 143 filings | yes | 42 | 450 | 156000 | 500000 | 0 | 3 | 4 | 1 | 0 | E-3 Australian; H-1B; H-1B1 Chile; H-1B1 Singapore |
| meta-2025 | Meta | 2025 | All of 2025 | 2025-01-01 | 2025-12-31 | 5411 | 7790 | 90917 | 203350 | 203350 | 650000 | 650000 | 0 | one figure in every filing | yes | 104 | 2483 | 193000 | 193000 | 0 | 1 | 420 | 0 | 205 | E-3 Australian; H-1B; H-1B1 Chile; H-1B1 Singapore |
| scale-ai-2025 | Scale AI | 2025 | All of 2025 | 2025-01-01 | 2025-12-31 | 55 | 55 | 115000 | 190000 | 220000 | 350000 | 400000 | 55 | a range in every filing | yes | 0 | 0 | 190000 | 220000 | 0 | 20 | 4 | 0 | 0 | E-3 Australian; H-1B; H-1B1 Chile |
| nvidia-2025 | Nvidia | 2025 | All of 2025 | 2025-01-01 | 2025-12-31 | 1833 | 38224 | 72000 | 186472 | 264500 | 368000 | 557750 | 1833 | a range in every filing | yes | 1084 | 37475 | 185536 | 253000 | 0 | 43 | 75 | 18 | 34 | E-3 Australian; H-1B; H-1B1 Singapore |
| google-2025 | Google | 2025 | All of 2025 | 2025-01-01 | 2025-12-31 | 7740 | 7740 | 73299 | 186000 | 186000 | 21300000 | 21300000 | 2 | a range in 2 of 7,740 filings | yes | 0 | 0 | 186000 | 186000 | 2 | 112 | 402 | 38 | 249 | E-3 Australian; H-1B; H-1B1 Chile; H-1B1 Singapore |
| apple-2025 | Apple | 2025 | All of 2025 | 2025-01-01 | 2025-12-31 | 5396 | 12702 | 88100 | 176535 | 248700 | 349000 | 16376129 | 5396 | a range in every filing | yes | 278 | 7584 | 172931 | 236300 | 1 | 495 | 482 | 4 | 675 | E-3 Australian; H-1B; H-1B1 Singapore |
| microsoft-2025 | Microsoft | 2025 | All of 2025 | 2025-01-01 | 2025-12-31 | 7395 | 9969 | 79331 | 173600 | 173715 | 325000 | 325000 | 27 | a range in 27 of 7,395 filings | yes | 26 | 2600 | 166488 | 174600 | 0 | 86 | 636 | 35 | 164 | E-3 Australian; H-1B; H-1B1 Chile; H-1B1 Singapore |
| amazon-2025 | Amazon | 2025 | All of 2025 | 2025-01-01 | 2025-12-31 | 17004 | 60771 | 40997 | 153475 | 153500 | 650000 | 650000 | 15 | a range in 15 of 17,004 filings | yes | 4458 | 48225 | 143700 | 143700 | 0 | 42 | 4566 | 28 | 187 | E-3 Australian; H-1B; H-1B1 Chile; H-1B1 Singapore |
| palantir-2025 | Palantir | 2025 | All of 2025 | 2025-01-01 | 2025-12-31 | 111 | 111 | 107987 | 150000 | 150000 | 260000 | 260000 | 0 | one figure in every filing | yes | 0 | 0 | 150000 | 150000 | 0 | 1 | 2 | 0 | 1 | E-3 Australian; H-1B; H-1B1 Singapore |
| openai-2026 | OpenAI | 2026 | January to September 2026 | 2026-01-01 | 2026-09-30 | 231 | 2506 | 145000 | 250000 | 340000 | 640000 | 850000 | 113 | a range in 113 of 231 filings | yes | 80 | 2355 | 250000 | 460000 | 0 | 8 | 12 | 1 | 3 | E-3 Australian; H-1B; H-1B1 Singapore |
| xai-2026 | xAI | 2026 | January to September 2026 | 2026-01-01 | 2026-09-30 | 44 | 372 | 135000 | 240000 | 287500 | 375000 | 480000 | 13 | a range in 13 of 44 filings | yes | 12 | 340 | 240000 | 400000 | 0 | 0 | 0 | 1 | 0 | E-3 Australian; H-1B |
| scale-ai-2026 | Scale AI | 2026 | January to September 2026 | 2026-01-01 | 2026-09-30 | 80 | 80 | 135000 | 220000 | 265000 | 375000 | 425000 | 80 | a range in every filing | yes | 0 | 0 | 220000 | 265000 | 0 | 27 | 5 | 0 | 0 | E-3 Australian; H-1B; H-1B1 Singapore |
| meta-2026 | Meta | 2026 | January to September 2026 | 2026-01-01 | 2026-09-30 | 4482 | 13194 | 76128 | 211778 | 211778 | 489700 | 489700 | 0 | one figure in every filing | yes | 363 | 9075 | 178006 | 178006 | 0 | 0 | 819 | 7 | 189 | E-3 Australian; H-1B; H-1B1 Chile; H-1B1 Singapore |
| google-2026 | Google | 2026 | January to September 2026 | 2026-01-01 | 2026-09-30 | 7775 | 9062 | 86008 | 197000 | 197000 | 28436200 | 28436200 | 1 | a range in 1 of 7,775 filings | yes | 13 | 1300 | 190000 | 190000 | 4 | 82 | 429 | 38 | 205 | E-3 Australian; H-1B; H-1B1 Chile; H-1B1 Singapore |
| anthropic-2026 | Anthropic | 2026 | January to September 2026 | 2026-01-01 | 2026-09-30 | 205 | 406 | 98322 | 194834 | 350000 | 1380000 | 1380000 | 200 | a range in 200 of 205 filings | yes | 9 | 210 | 188000 | 500000 | 7 | 34 | 19 | 1 | 1 | E-3 Australian; H-1B; H-1B1 Chile; H-1B1 Singapore |
| nvidia-2026 | Nvidia | 2026 | January to September 2026 | 2026-01-01 | 2026-09-30 | 2446 | 9727 | 84000 | 187359 | 264500 | 460000 | 661250 | 2445 | a range in 2,445 of 2,446 filings | yes | 159 | 7440 | 180710 | 241500 | 0 | 91 | 108 | 11 | 31 | E-3 Australian; H-1B |
| microsoft-2026 | Microsoft | 2026 | January to September 2026 | 2026-01-01 | 2026-09-30 | 4431 | 4791 | 98636 | 176720 | 176867 | 303000 | 304200 | 15 | a range in 15 of 4,431 filings | yes | 15 | 375 | 177000 | 179000 | 0 | 0 | 336 | 9 | 137 | E-3 Australian; H-1B; H-1B1 Chile; H-1B1 Singapore |
| apple-2026 | Apple | 2026 | January to September 2026 | 2026-01-01 | 2026-09-30 | 4926 | 16644 | 79300 | 176030 | 258100 | 318781 | 435400 | 4926 | a range in every filing | yes | 638 | 12356 | 160553 | 220900 | 0 | 478 | 435 | 5 | 538 | E-3 Australian; H-1B; H-1B1 Singapore |
| amazon-2026 | Amazon | 2026 | January to September 2026 | 2026-01-01 | 2026-09-30 | 19473 | 42007 | 46072 | 164370 | 164370 | 898138 | 898138 | 1 | a range in 1 of 19,473 filings | yes | 2151 | 24685 | 153560 | 153560 | 0 | 30 | 2668 | 6 | 142 | E-3 Australian; H-1B; H-1B1 Chile; H-1B1 Singapore |
| palantir-2026 | Palantir | 2026 | January to September 2026 | 2026-01-01 | 2026-09-30 | 189 | 189 | 110000 | 145333 | 145333 | 312000 | 312000 | 1 | a range in 1 of 189 filings | yes | 0 | 0 | 145333 | 145333 | 0 | 7 | 2 | 0 | 0 | E-3 Australian; H-1B; H-1B1 Singapore |
