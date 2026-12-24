# Visa filings by job title

Table `ai-company-visa-job-titles` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One job title of one AI company with at least three visa filings in 2026.

Note: Certified filings with yearly pay, decided Jan. 1 to Sept. 30, 2026. An offer to the government, not a hire. Pay as stated in the filing; shares and bonuses are not listed.

- Rows: 932
- CSV: [ai-company-visa-job-titles.csv](ai-company-visa-job-titles.csv)
- Key: `row_key`
- Shown on the site at: `#/analysis/what-ai-companies-offer-to-pay`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| company | ai-company-visa-pay | company | 932 | 0 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| row_key | id | Company and place in its list. |
| company | string | Company with units of its name. |
| job_title | string | Title as filed most often. Capitals are ignored. |
| filings | integer | Certified filings with yearly pay. |
| workers | integer | Workers these filings ask for. |
| lowest_usd | usd | Lowest yearly pay offered. The lower end of a range. |
| middle_usd | usd | Median pay by filing, lower end of ranges. |
| middle_top_usd | usd | Median pay by filing, upper end of ranges. |
| highest_usd | usd | Highest of the pay offered, lower end of ranges. |
| highest_top_usd | usd | Highest of the pay offered, upper end of ranges. |
| filings_with_range | integer | Filings that state a range of pay. |

## Rows

First 20 of 932 rows. The whole table is the CSV.

| row_key | company | job_title | filings | workers | lowest_usd | middle_usd | middle_top_usd | highest_usd | highest_top_usd | filings_with_range |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| anthropic-001 | Anthropic | Member of Technical Staff | 43 | 244 | 133952 | 188000 | 500000 | 1380000 | 1380000 | 40 |
| anthropic-002 | Anthropic | Member of Technical Staff (Software Engineering) | 23 | 23 | 114795 | 193149 | 320000 | 221187 | 485000 | 23 |
| anthropic-003 | Anthropic | Member of Technical Staff (Machine Learning) | 17 | 17 | 100422 | 187574 | 500000 | 1380000 | 1380000 | 15 |
| anthropic-004 | Anthropic | Member of Technical Staff (Research Engineer) | 6 | 6 | 134139 | 213512 | 425000 | 213512 | 500000 | 6 |
| anthropic-005 | Anthropic | Member of Technical Staff (Software Engineer) | 5 | 5 | 209082 | 213512 | 320000 | 213512 | 500000 | 5 |
| anthropic-006 | Anthropic | MEMBER OF TECHNICAL STAFF (SOFTWARE ENGINEERING GENERALIST) | 4 | 4 | 187574 | 191370.50 | 320000 | 213512 | 320000 | 4 |
| anthropic-007 | Anthropic | Member of Technical Staff (Applied AI) | 4 | 4 | 165131 | 199305.50 | 300000 | 264514 | 320000 | 4 |
| anthropic-008 | Anthropic | ACCOUNT EXECUTIVE | 3 | 3 | 128814 | 128814 | 217500 | 159328 | 217500 | 3 |
| anthropic-009 | Anthropic | Accounting | 3 | 3 | 120557 | 141378 | 230000 | 141773 | 230000 | 3 |
| anthropic-010 | Anthropic | Finance & Strategy | 3 | 3 | 182978 | 182978 | 235000 | 182978 | 310000 | 3 |
| anthropic-011 | Anthropic | Member of Technical Staff (Reinforcement Learning) | 3 | 3 | 209082 | 213512 | 500000 | 213512 | 500000 | 3 |
| anthropic-012 | Anthropic | Partnerships | 3 | 3 | 100339 | 103646 | 210000 | 227760 | 248500 | 3 |
| openai-001 | OpenAI | Member of Technical Staff | 25 | 576 | 170000 | 250000 | 460000 | 640000 | 850000 | 25 |
| openai-002 | OpenAI | Member of Technical Staff (Software Engineer) | 25 | 364 | 170000 | 250000 | 255000 | 405000 | 460000 | 9 |
| openai-003 | OpenAI | Member of Go To Market Staff | 16 | 190 | 170000 | 250000 | 460000 | 350000 | 460000 | 14 |
| openai-004 | OpenAI | Member of Technical Staff (Hardware Engineering) | 13 | 13 | 295000 | 380000 | 380000 | 460000 | 460000 | 0 |
| openai-005 | OpenAI | Member of Finance Staff | 10 | 126 | 170000 | 250000 | 377500 | 295000 | 460000 | 7 |
| openai-006 | OpenAI | Member of Technical Staff (Data Science) | 9 | 9 | 170000 | 330000 | 330000 | 342000 | 342000 | 0 |
| openai-007 | OpenAI | Member of Technical Staff (Research & AI Systems) | 9 | 58 | 245000 | 380000 | 380000 | 380000 | 380000 | 0 |
| openai-008 | OpenAI | Member of Technical Program Staff | 8 | 104 | 240000 | 250000 | 460000 | 285000 | 460000 | 6 |
