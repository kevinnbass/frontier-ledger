# Technical staff in AI companies’ visa filings

Table `ai-company-visa-technical-staff` of Frontier Ledger. Roster as of 2026-11-26.

One row is: Technical staff of one AI company in one year of visa filings.

Note: Certified filings with yearly pay, decided Jan. 1, 2024 to Sept. 30, 2026. An offer to the government, not a hire. Pay as stated in the filing; shares and bonuses are not listed. A lower end is often the usual local pay.

- Rows: 11
- CSV: [ai-company-visa-technical-staff.csv](ai-company-visa-technical-staff.csv)
- Key: `row_key`
- Shown on the site at: `#/analysis/what-ai-companies-offer-to-pay`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| row_key | ai-company-visa-pay | row_key | 11 | 0 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| row_key | id | Company and year together. |
| company | string | Company with units of its name. |
| year | id | Year of the decision. |
| period_words | string | The period in words. 2026 ends in September. |
| first_day | date | First day of the period. |
| last_day | date | Last day of the period. |
| label | string | Company and year in words. |
| filings | integer | Certified filings with yearly pay. |
| workers | integer | Workers these filings ask for. |
| lowest_usd | usd | Lowest yearly pay offered. The lower end of a range. |
| middle_usd | usd | Median pay by filing, lower end of ranges. |
| middle_top_usd | usd | Median pay by filing, upper end of ranges. |
| highest_usd | usd | Highest of the pay offered, lower end of ranges. |
| highest_top_usd | usd | Highest of the pay offered, upper end of ranges. |
| filings_with_range | integer | Filings that state a range of pay. |
| start_300k | integer | Filings that offer $300,000 or more, lower end. |
| reach_300k | integer | Filings that reach $300,000 by the upper end. |
| ranges_from_usual_pay | integer | Ranges whose lower end is the usual local pay. |
| filings_at_highest | integer | Filings whose lower end is the highest one. |
| ranked | string | no for fewer than ten filings. |
| filings_for_several | integer | Filings that ask for several workers. |
| workers_in_those | integer | Workers asked for in those filings. |
| middle_per_worker_usd | usd | Median lower end when each worker counts once. |
| middle_top_per_worker_usd | usd | Median upper end when each worker counts once. |

## Rows

All 11 rows.

| row_key | company | year | period_words | first_day | last_day | label | filings | workers | lowest_usd | middle_usd | middle_top_usd | highest_usd | highest_top_usd | filings_with_range | start_300k | reach_300k | ranges_from_usual_pay | filings_at_highest | ranked | filings_for_several | workers_in_those | middle_per_worker_usd | middle_top_per_worker_usd |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| anthropic-2024 | Anthropic | 2024 | All of 2024 | 2024-01-01 | 2024-12-31 | Anthropic, 2024 | 45 | 45 | 300000 | 320000 | 320000 | 600000 | 600000 | 0 | 45 | 45 | 0 | 1 | yes | 0 | 0 | 320000 | 320000 |
| anthropic-2025 | Anthropic | 2025 | All of 2025 | 2025-01-01 | 2025-12-31 | Anthropic, 2025 | 80 | 164 | 155605 | 315000 | 320000 | 690000 | 690000 | 31 | 46 | 76 | 18 | 1 | yes | 6 | 90 | 188000 | 500000 |
| anthropic-2026 | Anthropic | 2026 | January to September 2026 | 2026-01-01 | 2026-09-30 | Anthropic, 2026 | 159 | 360 | 99715 | 209082 | 350000 | 1380000 | 1380000 | 154 | 5 | 149 | 85 | 3 | yes | 9 | 210 | 188000 | 500000 |
| openai-2024 | OpenAI | 2024 | All of 2024 | 2024-01-01 | 2024-12-31 | OpenAI, 2024 | 60 | 185 | 200000 | 310000 | 360000 | 530000 | 530000 | 5 | 37 | 42 | 0 | 3 | yes | 5 | 130 | 245000 | 440000 |
| openai-2025 | OpenAI | 2025 | All of 2025 | 2025-01-01 | 2025-12-31 | OpenAI, 2025 | 99 | 269 | 170000 | 310000 | 325000 | 685000 | 685000 | 15 | 59 | 68 | 0 | 1 | yes | 10 | 180 | 255000 | 440000 |
| openai-2026 | OpenAI | 2026 | January to September 2026 | 2026-01-01 | 2026-09-30 | OpenAI, 2026 | 109 | 1454 | 170000 | 255000 | 380000 | 640000 | 850000 | 48 | 47 | 76 | 0 | 2 | yes | 45 | 1390 | 250000 | 460000 |
| xai-2024 | xAI | 2024 | All of 2024 | 2024-01-01 | 2024-12-31 | xAI, 2024 | 6 | 22 | 200000 | 247500 | 302500 | 330000 | 350000 | 4 | 1 | 3 | 0 | 1 | no | 4 | 20 | 247500 | 302500 |
| xai-2025 | xAI | 2025 | All of 2025 | 2025-01-01 | 2025-12-31 | xAI, 2025 | 28 | 171 | 150000 | 318781 | 350000 | 430000 | 488918 | 8 | 17 | 21 | 4 | 1 | yes | 8 | 151 | 318781 | 400000 |
| xai-2026 | xAI | 2026 | January to September 2026 | 2026-01-01 | 2026-09-30 | xAI, 2026 | 19 | 318 | 150000 | 240000 | 375000 | 375000 | 480000 | 12 | 5 | 15 | 1 | 2 | yes | 11 | 310 | 240000 | 400000 |
| amazon-2025 | Amazon | 2025 | All of 2025 | 2025-01-01 | 2025-12-31 | Amazon, 2025 | 14 | 50 | 150000 | 209541 | 209541 | 350000 | 350000 | 0 | 4 | 4 | 0 | 1 | yes | 4 | 40 | 194834 | 194834 |
| amazon-2026 | Amazon | 2026 | January to September 2026 | 2026-01-01 | 2026-09-30 | Amazon, 2026 | 24 | 33 | 181700 | 288900 | 288900 | 350000 | 350000 | 0 | 11 | 11 | 0 | 2 | yes | 1 | 10 | 270000 | 270000 |
