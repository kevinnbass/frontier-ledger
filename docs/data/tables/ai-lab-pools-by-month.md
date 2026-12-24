# AI lab pools by month

Table `ai-lab-pools-by-month` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One month, with the pools whose first notice was filed in it.

Note: Match on names alone: a name does not prove what a pool holds. The two BaronxAI funds count. Amounts are from the last notice filed by Dec. 31, 2025. Notices of 2026 come from the SEC’s full-text search, without amounts. A pool stands in the month of its first notice.

- Rows: 48
- CSV: [ai-lab-pools-by-month.csv](ai-lab-pools-by-month.csv)
- Key: `month`
- Shown on the site at: `#/analysis/pools-named-after-ai-labs`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| month | string | Month as year and number. |
| month_name | string | Month in words. |
| anthropic_pools | integer | New pools with Anthropic in the name. |
| openai_pools | integer | New pools with OpenAI in the name. |
| xai_pools | integer | New pools with xAI in the name. |
| pools | integer | New pools in all. |
| sold_usd | usd | Amount these pools had sold by their last notice. Blank for 2026. |
| sold_shown | string | The amount in words, for the page. |
| investors | integer | Investors of these pools. Blank for 2026. |

## Rows

All 48 rows.

| month | month_name | anthropic_pools | openai_pools | xai_pools | pools | sold_usd | sold_shown | investors |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 2023-01 | January 2023 | 0 | 0 | 0 | 0 | 0 | $0.0 million | 0 |
| 2023-02 | February 2023 | 0 | 0 | 0 | 0 | 0 | $0.0 million | 0 |
| 2023-03 | March 2023 | 0 | 1 | 0 | 1 | 2049988 | $2.0 million | 12 |
| 2023-04 | April 2023 | 2 | 0 | 0 | 2 | 7124658 | $7.1 million | 58 |
| 2023-05 | May 2023 | 0 | 0 | 0 | 0 | 0 | $0.0 million | 0 |
| 2023-06 | June 2023 | 2 | 0 | 0 | 2 | 1000000 | $1.0 million | 1 |
| 2023-07 | July 2023 | 0 | 0 | 0 | 0 | 0 | $0.0 million | 0 |
| 2023-08 | August 2023 | 1 | 1 | 0 | 2 | 3422296 | $3.4 million | 123 |
| 2023-09 | September 2023 | 0 | 0 | 0 | 0 | 0 | $0.0 million | 0 |
| 2023-10 | October 2023 | 0 | 0 | 0 | 0 | 0 | $0.0 million | 0 |
| 2023-11 | November 2023 | 0 | 0 | 0 | 0 | 0 | $0.0 million | 0 |
| 2023-12 | December 2023 | 0 | 1 | 0 | 1 | 1549990 | $1.5 million | 10 |
| 2024-01 | January 2024 | 1 | 3 | 0 | 4 | 4440772 | $4.4 million | 106 |
| 2024-02 | February 2024 | 0 | 0 | 0 | 0 | 0 | $0.0 million | 0 |
| 2024-03 | March 2024 | 4 | 2 | 1 | 7 | 12844967 | $12.8 million | 395 |
| 2024-04 | April 2024 | 7 | 1 | 0 | 8 | 48722005 | $48.7 million | 317 |
| 2024-05 | May 2024 | 2 | 2 | 10 | 14 | 179518457 | $179.5 million | 414 |
| 2024-06 | June 2024 | 7 | 1 | 4 | 12 | 11827796 | $11.8 million | 135 |
| 2024-07 | July 2024 | 0 | 0 | 2 | 2 | 14047260 | $14.0 million | 6 |
| 2024-08 | August 2024 | 1 | 0 | 0 | 1 | 1107500 | $1.1 million | 46 |
| 2024-09 | September 2024 | 5 | 0 | 2 | 7 | 10897122 | $10.9 million | 311 |
| 2024-10 | October 2024 | 0 | 1 | 0 | 1 | 4788030 | $4.8 million | 35 |
| 2024-11 | November 2024 | 0 | 2 | 2 | 4 | 8340795 | $8.3 million | 65 |
| 2024-12 | December 2024 | 1 | 0 | 1 | 2 | 2180000 | $2.2 million | 12 |
| 2025-01 | January 2025 | 0 | 1 | 5 | 6 | 10610316 | $10.6 million | 68 |
| 2025-02 | February 2025 | 1 | 3 | 3 | 7 | 11337096 | $11.3 million | 263 |
| 2025-03 | March 2025 | 2 | 1 | 1 | 4 | 5366863 | $5.4 million | 72 |
| 2025-04 | April 2025 | 2 | 1 | 0 | 3 | 10148666 | $10.1 million | 53 |
| 2025-05 | May 2025 | 0 | 0 | 0 | 0 | 0 | $0.0 million | 0 |
| 2025-06 | June 2025 | 1 | 0 | 7 | 8 | 14663368 | $14.7 million | 271 |
| 2025-07 | July 2025 | 1 | 0 | 5 | 6 | 8487476 | $8.5 million | 89 |
| 2025-08 | August 2025 | 0 | 2 | 6 | 8 | 21914217 | $21.9 million | 199 |
| 2025-09 | September 2025 | 5 | 0 | 5 | 10 | 11754047 | $11.8 million | 239 |
| 2025-10 | October 2025 | 0 | 2 | 2 | 4 | 2960000 | $3.0 million | 84 |
| 2025-11 | November 2025 | 0 | 0 | 1 | 1 | 1200000 | $1.2 million | 2 |
| 2025-12 | December 2025 | 3 | 0 | 4 | 7 | 139818872 | $139.8 million | 176 |
| 2026-01 | January 2026 | 0 | 1 | 7 | 8 |  | Not read |  |
| 2026-02 | February 2026 | 9 | 0 | 5 | 14 |  | Not read |  |
| 2026-03 | March 2026 | 4 | 4 | 4 | 12 |  | Not read |  |
| 2026-04 | April 2026 | 9 | 4 | 1 | 14 |  | Not read |  |
| 2026-05 | May 2026 | 3 | 1 | 0 | 4 |  | Not read |  |
| 2026-06 | June 2026 | 1 | 1 | 1 | 3 |  | Not read |  |
| 2026-07 | July 2026 | 1 | 0 | 1 | 2 |  | Not read |  |
| 2026-08 | August 2026 | 0 | 0 | 0 | 0 |  | Not read |  |
| 2026-09 | September 2026 | 1 | 0 | 0 | 1 |  | Not read |  |
| 2026-10 | October 2026 | 0 | 0 | 0 | 0 |  | Not read |  |
| 2026-11 | November 2026 | 2 | 1 | 0 | 3 |  | Not read |  |
| 2026-12 | December 2026 | 1 | 0 | 0 | 1 |  | Not read |  |
