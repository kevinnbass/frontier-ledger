# Imports and exports over the same months

Table `asia-trade-periods` of Frontier Ledger. Roster as of 2026-11-26.

One row is: A reporting economy and flow in a matched period

Note: Use the same months for each economy across years. End months differ between economies.

- Rows: 20
- CSV: [asia-trade-periods.csv](asia-trade-periods.csv)
- Key: `key`
- Shown on the site at: `#/analysis/where-the-servers-go-in-asia`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| key | id | Year, reporter and direction. |
| economy | string | Reporting economy or UN statistical area. |
| reporter | string | UN reporter code, with Hong Kong separate from China. |
| flow | string | M for gross imports and X for gross exports. |
| direction | string | Imports or exports, with the year of the months added. |
| window | string | Months added together. |
| year | year | Calendar year of the months added together. |
| months | integer | Number of months in this sum. |
| end | string | Calendar year and month as YYYYMM. |
| periods | string | Calendar months in the sum. |
| machines | usd | Processing units, including servers. |
| circuits | usd | Electronic integrated circuits and parts. |
| last_url | url | UN series for the closing month. The monthly file links each month. |

## Rows

All 20 rows.

| key | economy | reporter | flow | direction | window | year | months | end | periods | machines | circuits | last_url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 2025-458-M | Malaysia | 458 | M | Imports, 2025 | January through October | 2025 | 10 | 202510 | 202501, 202502, 202503, 202504, 202505, 202506, 202507, 202508, 202509, 202510 | 12031785062 | 52844688567 | https://comtradeapi.un.org/public/v1/preview/C/M/HS?period=202510&reporterCode=458,702,764,360,156,344,490,842&cmdCode=847150,8542&flowCode=M,X&partnerCode=0&partner2Code=0&customsCode=C00&motCode=0&maxRecords=500 |
| 2026-458-M | Malaysia | 458 | M | Imports, 2026 | January through October | 2026 | 10 | 202610 | 202601, 202602, 202603, 202604, 202605, 202606, 202607, 202608, 202609, 202610 | 7953091389 | 101228873085 | https://comtradeapi.un.org/public/v1/preview/C/M/HS?period=202610&reporterCode=458,702,764,360,156,344,490,842&cmdCode=847150,8542&flowCode=M,X&partnerCode=0&partner2Code=0&customsCode=C00&motCode=0&maxRecords=500 |
| 2025-458-X | Malaysia | 458 | X | Exports, 2025 | January through October | 2025 | 10 | 202510 | 202501, 202502, 202503, 202504, 202505, 202506, 202507, 202508, 202509, 202510 | 8845155553 | 82372089256 | https://comtradeapi.un.org/public/v1/preview/C/M/HS?period=202510&reporterCode=458,702,764,360,156,344,490,842&cmdCode=847150,8542&flowCode=M,X&partnerCode=0&partner2Code=0&customsCode=C00&motCode=0&maxRecords=500 |
| 2026-458-X | Malaysia | 458 | X | Exports, 2026 | January through October | 2026 | 10 | 202610 | 202601, 202602, 202603, 202604, 202605, 202606, 202607, 202608, 202609, 202610 | 9798657962 | 222819217982 | https://comtradeapi.un.org/public/v1/preview/C/M/HS?period=202610&reporterCode=458,702,764,360,156,344,490,842&cmdCode=847150,8542&flowCode=M,X&partnerCode=0&partner2Code=0&customsCode=C00&motCode=0&maxRecords=500 |
| 2025-702-M | Singapore | 702 | M | Imports, 2025 | January through March | 2025 | 3 | 202503 | 202501, 202502, 202503 | 1316483082 | 25431869079 | https://comtradeapi.un.org/public/v1/preview/C/M/HS?period=202503&reporterCode=458,702,764,360,156,344,490,842&cmdCode=847150,8542&flowCode=M,X&partnerCode=0&partner2Code=0&customsCode=C00&motCode=0&maxRecords=500 |
| 2026-702-M | Singapore | 702 | M | Imports, 2026 | January through March | 2026 | 3 | 202603 | 202601, 202602, 202603 | 8626846883 | 33768475074 | https://comtradeapi.un.org/public/v1/preview/C/M/HS?period=202603&reporterCode=458,702,764,360,156,344,490,842&cmdCode=847150,8542&flowCode=M,X&partnerCode=0&partner2Code=0&customsCode=C00&motCode=0&maxRecords=500 |
| 2025-702-X | Singapore | 702 | X | Exports, 2025 | January through March | 2025 | 3 | 202503 | 202501, 202502, 202503 | 1580730732 | 29854786202 | https://comtradeapi.un.org/public/v1/preview/C/M/HS?period=202503&reporterCode=458,702,764,360,156,344,490,842&cmdCode=847150,8542&flowCode=M,X&partnerCode=0&partner2Code=0&customsCode=C00&motCode=0&maxRecords=500 |
| 2026-702-X | Singapore | 702 | X | Exports, 2026 | January through March | 2026 | 3 | 202603 | 202601, 202602, 202603 | 15346022011 | 43956403805 | https://comtradeapi.un.org/public/v1/preview/C/M/HS?period=202603&reporterCode=458,702,764,360,156,344,490,842&cmdCode=847150,8542&flowCode=M,X&partnerCode=0&partner2Code=0&customsCode=C00&motCode=0&maxRecords=500 |
| 2025-764-M | Thailand | 764 | M | Imports, 2025 | January through May | 2025 | 5 | 202505 | 202501, 202502, 202503, 202504, 202505 | 2849253687 | 11225593526 | https://comtradeapi.un.org/public/v1/preview/C/M/HS?period=202505&reporterCode=458,702,764,360,156,344,490,842&cmdCode=847150,8542&flowCode=M,X&partnerCode=0&partner2Code=0&customsCode=C00&motCode=0&maxRecords=500 |
| 2026-764-M | Thailand | 764 | M | Imports, 2026 | January through May | 2026 | 5 | 202605 | 202601, 202602, 202603, 202604, 202605 | 802554144 | 26701597668 | https://comtradeapi.un.org/public/v1/preview/C/M/HS?period=202605&reporterCode=458,702,764,360,156,344,490,842&cmdCode=847150,8542&flowCode=M,X&partnerCode=0&partner2Code=0&customsCode=C00&motCode=0&maxRecords=500 |
| 2025-764-X | Thailand | 764 | X | Exports, 2025 | January through May | 2025 | 5 | 202505 | 202501, 202502, 202503, 202504, 202505 | 2611265801 | 4468214956 | https://comtradeapi.un.org/public/v1/preview/C/M/HS?period=202505&reporterCode=458,702,764,360,156,344,490,842&cmdCode=847150,8542&flowCode=M,X&partnerCode=0&partner2Code=0&customsCode=C00&motCode=0&maxRecords=500 |
| 2026-764-X | Thailand | 764 | X | Exports, 2026 | January through May | 2026 | 5 | 202605 | 202601, 202602, 202603, 202604, 202605 | 2020522157 | 4850587775 | https://comtradeapi.un.org/public/v1/preview/C/M/HS?period=202605&reporterCode=458,702,764,360,156,344,490,842&cmdCode=847150,8542&flowCode=M,X&partnerCode=0&partner2Code=0&customsCode=C00&motCode=0&maxRecords=500 |
| 2025-360-M | Indonesia | 360 | M | Imports, 2025 | January through October | 2025 | 10 | 202510 | 202501, 202502, 202503, 202504, 202505, 202506, 202507, 202508, 202509, 202510 | 2054891183 | 3779702698 | https://comtradeapi.un.org/public/v1/preview/C/M/HS?period=202510&reporterCode=458,702,764,360,156,344,490,842&cmdCode=847150,8542&flowCode=M,X&partnerCode=0&partner2Code=0&customsCode=C00&motCode=0&maxRecords=500 |
| 2026-360-M | Indonesia | 360 | M | Imports, 2026 | January through October | 2026 | 10 | 202610 | 202601, 202602, 202603, 202604, 202605, 202606, 202607, 202608, 202609, 202610 | 3821272189 | 4687252794 | https://comtradeapi.un.org/public/v1/preview/C/M/HS?period=202610&reporterCode=458,702,764,360,156,344,490,842&cmdCode=847150,8542&flowCode=M,X&partnerCode=0&partner2Code=0&customsCode=C00&motCode=0&maxRecords=500 |
| 2025-360-X | Indonesia | 360 | X | Exports, 2025 | January through October | 2025 | 10 | 202510 | 202501, 202502, 202503, 202504, 202505, 202506, 202507, 202508, 202509, 202510 | 45153551 | 648973759 | https://comtradeapi.un.org/public/v1/preview/C/M/HS?period=202510&reporterCode=458,702,764,360,156,344,490,842&cmdCode=847150,8542&flowCode=M,X&partnerCode=0&partner2Code=0&customsCode=C00&motCode=0&maxRecords=500 |
| 2026-360-X | Indonesia | 360 | X | Exports, 2026 | January through October | 2026 | 10 | 202610 | 202601, 202602, 202603, 202604, 202605, 202606, 202607, 202608, 202609, 202610 | 136739219 | 714824418 | https://comtradeapi.un.org/public/v1/preview/C/M/HS?period=202610&reporterCode=458,702,764,360,156,344,490,842&cmdCode=847150,8542&flowCode=M,X&partnerCode=0&partner2Code=0&customsCode=C00&motCode=0&maxRecords=500 |
| 2025-344-M | Hong Kong | 344 | M | Imports, 2025 | January through September | 2025 | 9 | 202509 | 202501, 202502, 202503, 202504, 202505, 202506, 202507, 202508, 202509 | 5237958362 | 193975010137 | https://comtradeapi.un.org/public/v1/preview/C/M/HS?period=202509&reporterCode=458,702,764,360,156,344,490,842&cmdCode=847150,8542&flowCode=M,X&partnerCode=0&partner2Code=0&customsCode=C00&motCode=0&maxRecords=500 |
| 2026-344-M | Hong Kong | 344 | M | Imports, 2026 | January through September | 2026 | 9 | 202609 | 202601, 202602, 202603, 202604, 202605, 202606, 202607, 202608, 202609 | 5358649785 | 307199539323 | https://comtradeapi.un.org/public/v1/preview/C/M/HS?period=202609&reporterCode=458,702,764,360,156,344,490,842&cmdCode=847150,8542&flowCode=M,X&partnerCode=0&partner2Code=0&customsCode=C00&motCode=0&maxRecords=500 |
| 2025-344-X | Hong Kong | 344 | X | Exports, 2025 | January through September | 2025 | 9 | 202509 | 202501, 202502, 202503, 202504, 202505, 202506, 202507, 202508, 202509 | 6496635100 | 189094737738 | https://comtradeapi.un.org/public/v1/preview/C/M/HS?period=202509&reporterCode=458,702,764,360,156,344,490,842&cmdCode=847150,8542&flowCode=M,X&partnerCode=0&partner2Code=0&customsCode=C00&motCode=0&maxRecords=500 |
| 2026-344-X | Hong Kong | 344 | X | Exports, 2026 | January through September | 2026 | 9 | 202609 | 202601, 202602, 202603, 202604, 202605, 202606, 202607, 202608, 202609 | 7230467092 | 303078851866 | https://comtradeapi.un.org/public/v1/preview/C/M/HS?period=202609&reporterCode=458,702,764,360,156,344,490,842&cmdCode=847150,8542&flowCode=M,X&partnerCode=0&partner2Code=0&customsCode=C00&motCode=0&maxRecords=500 |
