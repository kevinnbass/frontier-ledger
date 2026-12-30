# Trade by partner in processing units and circuits

Table `asia-trade-partners` of Frontier Ledger. Roster as of 2026-11-26.

One row is: A published partner entry for a period, reporter, code and direction

Note: Annual and monthly observations overlap. The U.S. extract covers selected partners for comparison. The UN calls area 490 Other Asia, nes.

- Rows: 27186
- CSV: [asia-trade-partners.csv](asia-trade-partners.csv)
- Key: `key`
- Shown on the site at: `#/analysis/where-the-servers-go-in-asia`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| key | id | Period, reporter, product, flow and partner. |
| period | string | Calendar year or year followed by two digits for month. |
| when | string | Calendar period shown in words. |
| reporter | string | UN reporter code, with Hong Kong separate from China. |
| economy | string | Reporting economy or UN statistical area. |
| code | string | Customs code, 847150 for processing units or 8542 for electronic integrated circuits and their parts. |
| product | string | Short label. Circuits include parts. |
| flow | string | M for gross imports and X for gross exports. |
| side | string | Imports or exports. |
| partner_code | string | UN partner code. |
| partner | string | Label in the UN reference file. |
| value | number | Primary trade value in U.S. dollars at the precision of the source. |
| dollars | usd | Primary value to the nearest U.S. dollar. |
| revision | string | Classification returned by the UN. |
| status | string | Reported record or UN aggregate, as flagged in the file. |
| source_key | string | Record in the source list. |
| url | url | UN Comtrade public data for the period. |

## Rows

First 20 of 27186 rows. The whole table is the CSV.

| key | period | when | reporter | economy | code | product | flow | side | partner_code | partner | value | dollars | revision | status | source_key | url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 2025-156-847150-M-490 | 2025 | 2025 | 156 | China | 847150 | Processing units | M | Imports | 490 | Other Asia, nes | 10656701085.0 | 10656701085 | H6 | Reported | un-156-2025-847150 | https://comtradeapi.un.org/public/v1/preview/C/A/HS?period=2025&reporterCode=156&cmdCode=847150&flowCode=M,X&partner2Code=0&customsCode=C00&motCode=0&maxRecords=500 |
| 2025-156-847150-M-704 | 2025 | 2025 | 156 | China | 847150 | Processing units | M | Imports | 704 | Viet Nam | 6276577999.0 | 6276577999 | H6 | Reported | un-156-2025-847150 | https://comtradeapi.un.org/public/v1/preview/C/A/HS?period=2025&reporterCode=156&cmdCode=847150&flowCode=M,X&partner2Code=0&customsCode=C00&motCode=0&maxRecords=500 |
| 2025-156-847150-M-458 | 2025 | 2025 | 156 | China | 847150 | Processing units | M | Imports | 458 | Malaysia | 2411187806.0 | 2411187806 | H6 | Reported | un-156-2025-847150 | https://comtradeapi.un.org/public/v1/preview/C/A/HS?period=2025&reporterCode=156&cmdCode=847150&flowCode=M,X&partner2Code=0&customsCode=C00&motCode=0&maxRecords=500 |
| 2025-156-847150-M-156 | 2025 | 2025 | 156 | China | 847150 | Processing units | M | Imports | 156 | China | 603765433.0 | 603765433 | H6 | Reported | un-156-2025-847150 | https://comtradeapi.un.org/public/v1/preview/C/A/HS?period=2025&reporterCode=156&cmdCode=847150&flowCode=M,X&partner2Code=0&customsCode=C00&motCode=0&maxRecords=500 |
| 2025-156-847150-M-484 | 2025 | 2025 | 156 | China | 847150 | Processing units | M | Imports | 484 | Mexico | 401235420.0 | 401235420 | H6 | Reported | un-156-2025-847150 | https://comtradeapi.un.org/public/v1/preview/C/A/HS?period=2025&reporterCode=156&cmdCode=847150&flowCode=M,X&partner2Code=0&customsCode=C00&motCode=0&maxRecords=500 |
| 2025-156-847150-M-764 | 2025 | 2025 | 156 | China | 847150 | Processing units | M | Imports | 764 | Thailand | 396652447.0 | 396652447 | H6 | Reported | un-156-2025-847150 | https://comtradeapi.un.org/public/v1/preview/C/A/HS?period=2025&reporterCode=156&cmdCode=847150&flowCode=M,X&partner2Code=0&customsCode=C00&motCode=0&maxRecords=500 |
| 2025-156-847150-M-702 | 2025 | 2025 | 156 | China | 847150 | Processing units | M | Imports | 702 | Singapore | 345001098.0 | 345001098 | H6 | Reported | un-156-2025-847150 | https://comtradeapi.un.org/public/v1/preview/C/A/HS?period=2025&reporterCode=156&cmdCode=847150&flowCode=M,X&partner2Code=0&customsCode=C00&motCode=0&maxRecords=500 |
| 2025-156-847150-M-842 | 2025 | 2025 | 156 | China | 847150 | Processing units | M | Imports | 842 | USA | 188812673.0 | 188812673 | H6 | Reported | un-156-2025-847150 | https://comtradeapi.un.org/public/v1/preview/C/A/HS?period=2025&reporterCode=156&cmdCode=847150&flowCode=M,X&partner2Code=0&customsCode=C00&motCode=0&maxRecords=500 |
| 2025-156-847150-M-276 | 2025 | 2025 | 156 | China | 847150 | Processing units | M | Imports | 276 | Germany | 91293943.0 | 91293943 | H6 | Reported | un-156-2025-847150 | https://comtradeapi.un.org/public/v1/preview/C/A/HS?period=2025&reporterCode=156&cmdCode=847150&flowCode=M,X&partner2Code=0&customsCode=C00&motCode=0&maxRecords=500 |
| 2025-156-847150-M-826 | 2025 | 2025 | 156 | China | 847150 | Processing units | M | Imports | 826 | United Kingdom | 76638849.0 | 76638849 | H6 | Reported | un-156-2025-847150 | https://comtradeapi.un.org/public/v1/preview/C/A/HS?period=2025&reporterCode=156&cmdCode=847150&flowCode=M,X&partner2Code=0&customsCode=C00&motCode=0&maxRecords=500 |
| 2025-156-847150-M-348 | 2025 | 2025 | 156 | China | 847150 | Processing units | M | Imports | 348 | Hungary | 61921291.0 | 61921291 | H6 | Reported | un-156-2025-847150 | https://comtradeapi.un.org/public/v1/preview/C/A/HS?period=2025&reporterCode=156&cmdCode=847150&flowCode=M,X&partner2Code=0&customsCode=C00&motCode=0&maxRecords=500 |
| 2025-156-847150-M-410 | 2025 | 2025 | 156 | China | 847150 | Processing units | M | Imports | 410 | Rep. of Korea | 60020251.0 | 60020251 | H6 | Reported | un-156-2025-847150 | https://comtradeapi.un.org/public/v1/preview/C/A/HS?period=2025&reporterCode=156&cmdCode=847150&flowCode=M,X&partner2Code=0&customsCode=C00&motCode=0&maxRecords=500 |
| 2025-156-847150-M-528 | 2025 | 2025 | 156 | China | 847150 | Processing units | M | Imports | 528 | Netherlands | 30451038.0 | 30451038 | H6 | Reported | un-156-2025-847150 | https://comtradeapi.un.org/public/v1/preview/C/A/HS?period=2025&reporterCode=156&cmdCode=847150&flowCode=M,X&partner2Code=0&customsCode=C00&motCode=0&maxRecords=500 |
| 2025-156-847150-M-203 | 2025 | 2025 | 156 | China | 847150 | Processing units | M | Imports | 203 | Czechia | 29342123.0 | 29342123 | H6 | Reported | un-156-2025-847150 | https://comtradeapi.un.org/public/v1/preview/C/A/HS?period=2025&reporterCode=156&cmdCode=847150&flowCode=M,X&partner2Code=0&customsCode=C00&motCode=0&maxRecords=500 |
| 2025-156-847150-M-392 | 2025 | 2025 | 156 | China | 847150 | Processing units | M | Imports | 392 | Japan | 27057064.0 | 27057064 | H6 | Reported | un-156-2025-847150 | https://comtradeapi.un.org/public/v1/preview/C/A/HS?period=2025&reporterCode=156&cmdCode=847150&flowCode=M,X&partner2Code=0&customsCode=C00&motCode=0&maxRecords=500 |
| 2025-156-847150-M-376 | 2025 | 2025 | 156 | China | 847150 | Processing units | M | Imports | 376 | Israel | 20155958.0 | 20155958 | H6 | Reported | un-156-2025-847150 | https://comtradeapi.un.org/public/v1/preview/C/A/HS?period=2025&reporterCode=156&cmdCode=847150&flowCode=M,X&partner2Code=0&customsCode=C00&motCode=0&maxRecords=500 |
| 2025-156-847150-M-40 | 2025 | 2025 | 156 | China | 847150 | Processing units | M | Imports | 40 | Austria | 9090352.0 | 9090352 | H6 | Reported | un-156-2025-847150 | https://comtradeapi.un.org/public/v1/preview/C/A/HS?period=2025&reporterCode=156&cmdCode=847150&flowCode=M,X&partner2Code=0&customsCode=C00&motCode=0&maxRecords=500 |
| 2025-156-847150-M-124 | 2025 | 2025 | 156 | China | 847150 | Processing units | M | Imports | 124 | Canada | 8241195.0 | 8241195 | H6 | Reported | un-156-2025-847150 | https://comtradeapi.un.org/public/v1/preview/C/A/HS?period=2025&reporterCode=156&cmdCode=847150&flowCode=M,X&partner2Code=0&customsCode=C00&motCode=0&maxRecords=500 |
| 2025-156-847150-M-616 | 2025 | 2025 | 156 | China | 847150 | Processing units | M | Imports | 616 | Poland | 6869652.0 | 6869652 | H6 | Reported | un-156-2025-847150 | https://comtradeapi.un.org/public/v1/preview/C/A/HS?period=2025&reporterCode=156&cmdCode=847150&flowCode=M,X&partner2Code=0&customsCode=C00&motCode=0&maxRecords=500 |
| 2025-156-847150-M-642 | 2025 | 2025 | 156 | China | 847150 | Processing units | M | Imports | 642 | Romania | 6068995.0 | 6068995 | H6 | Reported | un-156-2025-847150 | https://comtradeapi.un.org/public/v1/preview/C/A/HS?period=2025&reporterCode=156&cmdCode=847150&flowCode=M,X&partner2Code=0&customsCode=C00&motCode=0&maxRecords=500 |
