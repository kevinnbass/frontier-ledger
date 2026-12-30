# Monthly trade in processing units and circuits

Table `asia-trade-months` of Frontier Ledger. Roster as of 2026-11-26.

One row is: A monthly world total for a reporter, product and direction

Note: Separate rows for each available month of the comparison year, including months outside the common period.

- Rows: 368
- CSV: [asia-trade-months.csv](asia-trade-months.csv)
- Key: `key`
- Shown on the site at: `#/analysis/where-the-servers-go-in-asia`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| key | id | Year and month, reporter, product and flow. |
| period | string | Calendar year and month as YYYYMM. |
| when | string | Calendar period shown in words. |
| economy | string | Reporting economy or UN statistical area. |
| reporter | string | UN reporter code, with Hong Kong separate from China. |
| code | string | Customs code, 847150 for processing units or 8542 for electronic integrated circuits and their parts. |
| flow | string | M for gross imports and X for gross exports. |
| value | number | Primary trade value in U.S. dollars at the precision of the source. |
| dollars | usd | Primary value to the nearest U.S. dollar. |
| url | url | UN Comtrade public data for the period. |

## Rows

First 20 of 368 rows. The whole table is the CSV.

| key | period | when | economy | reporter | code | flow | value | dollars | url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 202610-458-847150-M | 202610 | October 2026 | Malaysia | 458 | 847150 | M | 423066914.498 | 423066914 | https://comtradeapi.un.org/public/v1/preview/C/M/HS?period=202610&reporterCode=458,702,764,360,156,344,490,842&cmdCode=847150,8542&flowCode=M,X&partnerCode=0&partner2Code=0&customsCode=C00&motCode=0&maxRecords=500 |
| 202610-458-847150-X | 202610 | October 2026 | Malaysia | 458 | 847150 | X | 2061160928.101 | 2061160928 | https://comtradeapi.un.org/public/v1/preview/C/M/HS?period=202610&reporterCode=458,702,764,360,156,344,490,842&cmdCode=847150,8542&flowCode=M,X&partnerCode=0&partner2Code=0&customsCode=C00&motCode=0&maxRecords=500 |
| 202610-458-8542-M | 202610 | October 2026 | Malaysia | 458 | 8542 | M | 14884431772.142 | 14884431772 | https://comtradeapi.un.org/public/v1/preview/C/M/HS?period=202610&reporterCode=458,702,764,360,156,344,490,842&cmdCode=847150,8542&flowCode=M,X&partnerCode=0&partner2Code=0&customsCode=C00&motCode=0&maxRecords=500 |
| 202610-458-8542-X | 202610 | October 2026 | Malaysia | 458 | 8542 | X | 31737728033.217 | 31737728033 | https://comtradeapi.un.org/public/v1/preview/C/M/HS?period=202610&reporterCode=458,702,764,360,156,344,490,842&cmdCode=847150,8542&flowCode=M,X&partnerCode=0&partner2Code=0&customsCode=C00&motCode=0&maxRecords=500 |
| 202610-360-847150-M | 202610 | October 2026 | Indonesia | 360 | 847150 | M | 319553965.444 | 319553965 | https://comtradeapi.un.org/public/v1/preview/C/M/HS?period=202610&reporterCode=458,702,764,360,156,344,490,842&cmdCode=847150,8542&flowCode=M,X&partnerCode=0&partner2Code=0&customsCode=C00&motCode=0&maxRecords=500 |
| 202610-360-847150-X | 202610 | October 2026 | Indonesia | 360 | 847150 | X | 3233243.678 | 3233244 | https://comtradeapi.un.org/public/v1/preview/C/M/HS?period=202610&reporterCode=458,702,764,360,156,344,490,842&cmdCode=847150,8542&flowCode=M,X&partnerCode=0&partner2Code=0&customsCode=C00&motCode=0&maxRecords=500 |
| 202610-360-8542-M | 202610 | October 2026 | Indonesia | 360 | 8542 | M | 446048894.161 | 446048894 | https://comtradeapi.un.org/public/v1/preview/C/M/HS?period=202610&reporterCode=458,702,764,360,156,344,490,842&cmdCode=847150,8542&flowCode=M,X&partnerCode=0&partner2Code=0&customsCode=C00&motCode=0&maxRecords=500 |
| 202610-360-8542-X | 202610 | October 2026 | Indonesia | 360 | 8542 | X | 71482389.56 | 71482390 | https://comtradeapi.un.org/public/v1/preview/C/M/HS?period=202610&reporterCode=458,702,764,360,156,344,490,842&cmdCode=847150,8542&flowCode=M,X&partnerCode=0&partner2Code=0&customsCode=C00&motCode=0&maxRecords=500 |
| 202609-458-847150-M | 202609 | September 2026 | Malaysia | 458 | 847150 | M | 751884259.289 | 751884259 | https://comtradeapi.un.org/public/v1/preview/C/M/HS?period=202609&reporterCode=458,702,764,360,156,344,490,842&cmdCode=847150,8542&flowCode=M,X&partnerCode=0&partner2Code=0&customsCode=C00&motCode=0&maxRecords=500 |
| 202609-458-847150-X | 202609 | September 2026 | Malaysia | 458 | 847150 | X | 1522378305.406 | 1522378305 | https://comtradeapi.un.org/public/v1/preview/C/M/HS?period=202609&reporterCode=458,702,764,360,156,344,490,842&cmdCode=847150,8542&flowCode=M,X&partnerCode=0&partner2Code=0&customsCode=C00&motCode=0&maxRecords=500 |
| 202609-458-8542-M | 202609 | September 2026 | Malaysia | 458 | 8542 | M | 12715025676.678 | 12715025677 | https://comtradeapi.un.org/public/v1/preview/C/M/HS?period=202609&reporterCode=458,702,764,360,156,344,490,842&cmdCode=847150,8542&flowCode=M,X&partnerCode=0&partner2Code=0&customsCode=C00&motCode=0&maxRecords=500 |
| 202609-458-8542-X | 202609 | September 2026 | Malaysia | 458 | 8542 | X | 27500129446.877 | 27500129447 | https://comtradeapi.un.org/public/v1/preview/C/M/HS?period=202609&reporterCode=458,702,764,360,156,344,490,842&cmdCode=847150,8542&flowCode=M,X&partnerCode=0&partner2Code=0&customsCode=C00&motCode=0&maxRecords=500 |
| 202609-344-847150-M | 202609 | September 2026 | Hong Kong | 344 | 847150 | M | 788763489.647 | 788763490 | https://comtradeapi.un.org/public/v1/preview/C/M/HS?period=202609&reporterCode=458,702,764,360,156,344,490,842&cmdCode=847150,8542&flowCode=M,X&partnerCode=0&partner2Code=0&customsCode=C00&motCode=0&maxRecords=500 |
| 202609-344-847150-X | 202609 | September 2026 | Hong Kong | 344 | 847150 | X | 610137265.017 | 610137265 | https://comtradeapi.un.org/public/v1/preview/C/M/HS?period=202609&reporterCode=458,702,764,360,156,344,490,842&cmdCode=847150,8542&flowCode=M,X&partnerCode=0&partner2Code=0&customsCode=C00&motCode=0&maxRecords=500 |
| 202609-344-8542-M | 202609 | September 2026 | Hong Kong | 344 | 8542 | M | 43121460982.56 | 43121460983 | https://comtradeapi.un.org/public/v1/preview/C/M/HS?period=202609&reporterCode=458,702,764,360,156,344,490,842&cmdCode=847150,8542&flowCode=M,X&partnerCode=0&partner2Code=0&customsCode=C00&motCode=0&maxRecords=500 |
| 202609-344-8542-X | 202609 | September 2026 | Hong Kong | 344 | 8542 | X | 42353039588.441 | 42353039588 | https://comtradeapi.un.org/public/v1/preview/C/M/HS?period=202609&reporterCode=458,702,764,360,156,344,490,842&cmdCode=847150,8542&flowCode=M,X&partnerCode=0&partner2Code=0&customsCode=C00&motCode=0&maxRecords=500 |
| 202609-360-847150-M | 202609 | September 2026 | Indonesia | 360 | 847150 | M | 363874518.66 | 363874519 | https://comtradeapi.un.org/public/v1/preview/C/M/HS?period=202609&reporterCode=458,702,764,360,156,344,490,842&cmdCode=847150,8542&flowCode=M,X&partnerCode=0&partner2Code=0&customsCode=C00&motCode=0&maxRecords=500 |
| 202609-360-847150-X | 202609 | September 2026 | Indonesia | 360 | 847150 | X | 4237516.418 | 4237516 | https://comtradeapi.un.org/public/v1/preview/C/M/HS?period=202609&reporterCode=458,702,764,360,156,344,490,842&cmdCode=847150,8542&flowCode=M,X&partnerCode=0&partner2Code=0&customsCode=C00&motCode=0&maxRecords=500 |
| 202609-360-8542-M | 202609 | September 2026 | Indonesia | 360 | 8542 | M | 492061537.803 | 492061538 | https://comtradeapi.un.org/public/v1/preview/C/M/HS?period=202609&reporterCode=458,702,764,360,156,344,490,842&cmdCode=847150,8542&flowCode=M,X&partnerCode=0&partner2Code=0&customsCode=C00&motCode=0&maxRecords=500 |
| 202609-360-8542-X | 202609 | September 2026 | Indonesia | 360 | 8542 | X | 77463787.641 | 77463788 | https://comtradeapi.un.org/public/v1/preview/C/M/HS?period=202609&reporterCode=458,702,764,360,156,344,490,842&cmdCode=847150,8542&flowCode=M,X&partnerCode=0&partner2Code=0&customsCode=C00&motCode=0&maxRecords=500 |
