# AI lab pools by company named

Table `ai-lab-pools-by-lab` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One AI company, with the private pools that carry its name.

Note: Match on names alone: a name does not prove what a pool holds. The two BaronxAI funds count. Amounts are from the last notice filed by Dec. 31, 2025. Notices of 2026 come from the SEC’s full-text search, without amounts. An investor in two pools counts twice.

- Rows: 3
- CSV: [ai-lab-pools-by-lab.csv](ai-lab-pools-by-lab.csv)
- Key: `lab`
- Shown on the site at: `#/analysis/pools-named-after-ai-labs`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| lab | id | The AI company in the name. |
| pools | integer | Pools in the count. |
| pools_to_2025 | integer | Pools with a notice by Dec. 31, 2025. |
| sold_usd | usd | Amount these had sold. |
| investors | integer | Investors they counted. |
| no_sale_yet | integer | Pools among them that had sold nothing. |
| largest_usd | usd | Amount sold by the largest pool. |
| pools_2026 | integer | Pools whose first notice came in 2026. |
| first_filed | date | Day of the first notice. |
| last_filed | date | Day of the newest first notice. |
| notice_published | date | Day the company’s own notice on such sales was published. |
| notice_changed | date | Day the notice was last changed, where the page says so. |
| notice_words | string | Words from it, exact. Blank if none was found. |
| notice_url | url | The company’s notice. |

## Rows

All 3 rows.

| lab | pools | pools_to_2025 | sold_usd | investors | no_sale_yet | largest_usd | pools_2026 | first_filed | last_filed | notice_published | notice_changed | notice_words | notice_url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Anthropic | 79 | 48 | 107215817 | 1591 | 3 | 18400000 | 31 | 2023-04-25 | 2026-12-01 | 2026-02-11 | 2026-06-29 | Any sale or transfer of Anthropic stock, or any interest in Anthropic stock, that has not been approved by our Board of Directors is void and will not be recognized on our books and records. | https://support.claude.com/en/articles/13704655-unauthorized-anthropic-stock-sales-and-investment-scams |
| OpenAI | 37 | 25 | 44683928 | 694 | 1 | 9197350 | 12 | 2023-03-28 | 2026-11-12 | 2025-07-16 |  | OpenAI does not endorse or participate in any of these transactions, which are a violation of our transfer restrictions and may result in the invalidation of the underlying equity. | https://openai.com/policies/unauthorized-openai-equity-transactions/ |
| xAI | 80 | 61 | 400222812 | 1277 | 8 | 158160001 | 19 | 2024-03-19 | 2026-07-21 |  |  |  |  |
