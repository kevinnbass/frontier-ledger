# Taiwan’s processing unit exports in ministry charts

Table `taiwan-processing-exports` of Frontier Ledger. Roster as of 2026-11-26.

One row is: A publication figure on exports or the share going to the United States

Note: The fourth bar covers January through October. The U.S. share is of the full calendar year.

- Rows: 5
- CSV: [taiwan-processing-exports.csv](taiwan-processing-exports.csv)
- Key: `period`
- Shown on the site at: `#/analysis/where-the-servers-go-in-asia`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| period | string | Span in the ministry graphic. |
| year | year | Calendar year of the exports in the figure. |
| measure | string | Amount or share published. |
| amount | usd | Published value converted from hundreds of millions of U.S. dollars. |
| hundred_millions | integer | Amount in the original units. |
| share | number | Fraction of exports by value. |
| page | integer | Page of the ministry’s study with the figure. |
| url | url | Ministry of Economic Affairs chart. |

## Rows

All 5 rows.

| period | year | measure | amount | hundred_millions | share | page | url |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 2022 | 2022 | Exports worldwide | 5800000000 | 58 |  | 21 | https://ws.dgbas.gov.tw/001/Upload/463/relfile/10315/2561/3-1%28%E9%99%90%E5%88%B6%E6%8E%88%E6%AC%8A%29.pdf |
| 2023 | 2023 | Exports worldwide | 10000000000 | 100 |  | 21 | https://ws.dgbas.gov.tw/001/Upload/463/relfile/10315/2561/3-1%28%E9%99%90%E5%88%B6%E6%8E%88%E6%AC%8A%29.pdf |
| 2024 | 2024 | Exports worldwide | 21500000000 | 215 |  | 21 | https://ws.dgbas.gov.tw/001/Upload/463/relfile/10315/2561/3-1%28%E9%99%90%E5%88%B6%E6%8E%88%E6%AC%8A%29.pdf |
| January through October 2025 | 2025 | Exports worldwide | 40900000000 | 409 |  | 21 | https://ws.dgbas.gov.tw/001/Upload/463/relfile/10315/2561/3-1%28%E9%99%90%E5%88%B6%E6%8E%88%E6%AC%8A%29.pdf |
| 2025 | 2025 | U.S. share of worldwide exports |  |  | 0.706 | 22 | https://ws.dgbas.gov.tw/001/Upload/463/relfile/10315/2720/1-2%28%E9%99%90%29.pdf |
