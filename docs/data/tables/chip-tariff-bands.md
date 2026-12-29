# AI chips that pay the tariff

Table `chip-tariff-bands` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One band of AI chips that pay the tariff.

Note: The order names no chip.

- Rows: 2
- CSV: [chip-tariff-bands.csv](chip-tariff-bands.csv)
- Key: `band`
- Shown on the site at: `#/analysis/the-ai-chip-tariff`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| band | id | First or second band. |
| power_over | integer | Total processing performance over this score. |
| power_under | integer | And under this score. |
| memory_over | integer | Memory bandwidth over this many gigabytes a second. |
| memory_under | integer | And under this many. |
| words | string | Exact words of the order. |
| url | url | Address of the tariff order in the Federal Register. |

## Rows

All 2 rows.

| band | power_over | power_under | memory_over | memory_under | words | url |
| --- | --- | --- | --- | --- | --- | --- |
| first | 14000 | 17500 | 4500 | 5000 | a total processing performance greater than 14,000 and less than 17,500, and a total DRAM bandwidth greater than 4,500 GB/s and less than 5,000 GB/s | https://www.federalregister.gov/d/2026-01052 |
| second | 20800 | 21100 | 5800 | 6200 | a total processing performance greater than 20,800 and less than 21,100, and total DRAM bandwidth greater than 5,800 GB/s and less than 6,200 GB/s | https://www.federalregister.gov/d/2026-01052 |
