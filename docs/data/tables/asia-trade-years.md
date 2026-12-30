# Trade in processing units and circuits by year

Table `asia-trade-years` of Frontier Ledger. Roster as of 2026-11-26.

One row is: A reporting area in a full year

Note: World totals in current U.S. dollars. The UN grouping Other Asia is kept separate.

- Rows: 27
- CSV: [asia-trade-years.csv](asia-trade-years.csv)
- Key: `key`
- Shown on the site at: `#/analysis/where-the-servers-go-in-asia`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| key | id | Year and UN reporter. |
| year | year | Calendar year that the full-year totals cover. |
| economy | string | Reporting economy or UN statistical area. |
| reporter | string | UN reporter code, with Hong Kong separate from China. |
| machine_in | usd | Processing unit imports. |
| machine_out | usd | Processing unit exports. |
| chip_in | usd | Integrated circuit and parts imports. |
| chip_out | usd | Integrated circuit and parts exports. |
| machine_in_raw | number | Primary trade value in U.S. dollars at the precision of the source. |
| machine_out_raw | number | Primary trade value in U.S. dollars at the precision of the source. |
| chip_in_raw | number | Primary trade value in U.S. dollars at the precision of the source. |
| chip_out_raw | number | Primary trade value in U.S. dollars at the precision of the source. |
| basis | string | Individual economy or separate UN grouping. |
| checked | date | Day the trade files were checked in Central time. |
| url | url | UN Comtrade public data for the period. |

## Rows

All 27 rows.

| key | year | economy | reporter | machine_in | machine_out | chip_in | chip_out | machine_in_raw | machine_out_raw | chip_in_raw | chip_out_raw | basis | checked | url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 2025-156 | 2025 | China | 156 | 21735138708 | 20393200339 | 425394180083 | 202695728224 | 21735138708.0 | 20393200339.0 | 425394180083.0 | 202695728224.0 | Economy | 2026-12-28 | https://comtradeapi.un.org/public/v1/preview/C/A/HS?period=2025&reporterCode=458,702,764,360,156,344,490,842&cmdCode=847150,8542&flowCode=M,X&partnerCode=0&partner2Code=0&customsCode=C00&motCode=0&maxRecords=500 |
| 2025-458 | 2025 | Malaysia | 458 | 13797889025 | 10255693265 | 67591916519 | 102410886996 | 13797889024.516 | 10255693264.887 | 67591916519.256 | 102410886996.49 | Economy | 2026-12-28 | https://comtradeapi.un.org/public/v1/preview/C/A/HS?period=2025&reporterCode=458,702,764,360,156,344,490,842&cmdCode=847150,8542&flowCode=M,X&partnerCode=0&partner2Code=0&customsCode=C00&motCode=0&maxRecords=500 |
| 2025-702 | 2025 | Singapore | 702 | 12213566982 | 23504127610 | 113570680106 | 135510577022 | 12213566981.599 | 23504127610.227 | 113570680106.467 | 135510577022.349 | Economy | 2026-12-28 | https://comtradeapi.un.org/public/v1/preview/C/A/HS?period=2025&reporterCode=458,702,764,360,156,344,490,842&cmdCode=847150,8542&flowCode=M,X&partnerCode=0&partner2Code=0&customsCode=C00&motCode=0&maxRecords=500 |
| 2025-344 | 2025 | Hong Kong | 344 | 6910370194 | 8095444835 | 272604761893 | 262765800199 | 6910370193.608 | 8095444835.419 | 272604761892.768 | 262765800199.064 | Economy | 2026-12-28 | https://comtradeapi.un.org/public/v1/preview/C/A/HS?period=2025&reporterCode=458,702,764,360,156,344,490,842&cmdCode=847150,8542&flowCode=M,X&partnerCode=0&partner2Code=0&customsCode=C00&motCode=0&maxRecords=500 |
| 2025-764 | 2025 | Thailand | 764 | 3822737897 | 3804002388 | 34709628540 | 11093445784 | 3822737897.266 | 3804002387.83 | 34709628539.664 | 11093445784.463 | Economy | 2026-12-28 | https://comtradeapi.un.org/public/v1/preview/C/A/HS?period=2025&reporterCode=458,702,764,360,156,344,490,842&cmdCode=847150,8542&flowCode=M,X&partnerCode=0&partner2Code=0&customsCode=C00&motCode=0&maxRecords=500 |
| 2025-360 | 2025 | Indonesia | 360 | 2389077161 | 54829451 | 4495379686 | 766968792 | 2389077161.497 | 54829451.075 | 4495379686.457 | 766968791.986 | Economy | 2026-12-28 | https://comtradeapi.un.org/public/v1/preview/C/A/HS?period=2025&reporterCode=458,702,764,360,156,344,490,842&cmdCode=847150,8542&flowCode=M,X&partnerCode=0&partner2Code=0&customsCode=C00&motCode=0&maxRecords=500 |
| 2024-156 | 2024 | China | 156 | 11795244007 | 20436701045 | 386119256830 | 159747196497 | 11795244007.0 | 20436701045.0 | 386119256830.0 | 159747196497.0 | Economy | 2026-12-28 | https://comtradeapi.un.org/public/v1/preview/C/A/HS?period=2024&reporterCode=458,702,764,360,156,344,490,842&cmdCode=847150,8542&flowCode=M,X&partnerCode=0&partner2Code=0&customsCode=C00&motCode=0&maxRecords=500 |
| 2024-702 | 2024 | Singapore | 702 | 8013721492 | 6800827674 | 97835057694 | 119136929088 | 8013721492.371 | 6800827673.613 | 97835057693.817 | 119136929087.621 | Economy | 2026-12-28 | https://comtradeapi.un.org/public/v1/preview/C/A/HS?period=2024&reporterCode=458,702,764,360,156,344,490,842&cmdCode=847150,8542&flowCode=M,X&partnerCode=0&partner2Code=0&customsCode=C00&motCode=0&maxRecords=500 |
| 2024-344 | 2024 | Hong Kong | 344 | 5855248048 | 6265591826 | 226629456778 | 219797330569 | 5855248047.511 | 6265591825.91 | 226629456778.2 | 219797330569.417 | Economy | 2026-12-28 | https://comtradeapi.un.org/public/v1/preview/C/A/HS?period=2024&reporterCode=458,702,764,360,156,344,490,842&cmdCode=847150,8542&flowCode=M,X&partnerCode=0&partner2Code=0&customsCode=C00&motCode=0&maxRecords=500 |
| 2024-458 | 2024 | Malaysia | 458 | 5442989893 | 5596800617 | 54175551271 | 76603792472 | 5442989892.856 | 5596800617.112 | 54175551271.316 | 76603792472.428 | Economy | 2026-12-28 | https://comtradeapi.un.org/public/v1/preview/C/A/HS?period=2024&reporterCode=458,702,764,360,156,344,490,842&cmdCode=847150,8542&flowCode=M,X&partnerCode=0&partner2Code=0&customsCode=C00&motCode=0&maxRecords=500 |
| 2024-764 | 2024 | Thailand | 764 | 1467524289 | 1792900818 | 24428598654 | 8687476853 | 1467524288.613 | 1792900818.237 | 24428598654.491 | 8687476853.269 | Economy | 2026-12-28 | https://comtradeapi.un.org/public/v1/preview/C/A/HS?period=2024&reporterCode=458,702,764,360,156,344,490,842&cmdCode=847150,8542&flowCode=M,X&partnerCode=0&partner2Code=0&customsCode=C00&motCode=0&maxRecords=500 |
| 2024-360 | 2024 | Indonesia | 360 | 697967262 | 10200065 | 4056321629 | 704035648 | 697967262.0 | 10200065.298 | 4056321629.0 | 704035647.748 | Economy | 2026-12-28 | https://comtradeapi.un.org/public/v1/preview/C/A/HS?period=2024&reporterCode=458,702,764,360,156,344,490,842&cmdCode=847150,8542&flowCode=M,X&partnerCode=0&partner2Code=0&customsCode=C00&motCode=0&maxRecords=500 |
| 2023-156 | 2023 | China | 156 | 4839472064 | 16696286722 | 350138570686 | 136335025390 | 4839472064.0 | 16696286722.0 | 350138570686.0 | 136335025390.0 | Economy | 2026-12-28 | https://comtradeapi.un.org/public/v1/preview/C/A/HS?period=2023&reporterCode=458,702,764,360,156,344,490,842&cmdCode=847150,8542&flowCode=M,X&partnerCode=0&partner2Code=0&customsCode=C00&motCode=0&maxRecords=500 |
| 2023-344 | 2023 | Hong Kong | 344 | 3055170314 | 3244334960 | 202642798470 | 193517533354 | 3055170314.215 | 3244334959.962 | 202642798470.055 | 193517533354.221 | Economy | 2026-12-28 | https://comtradeapi.un.org/public/v1/preview/C/A/HS?period=2023&reporterCode=458,702,764,360,156,344,490,842&cmdCode=847150,8542&flowCode=M,X&partnerCode=0&partner2Code=0&customsCode=C00&motCode=0&maxRecords=500 |
| 2023-702 | 2023 | Singapore | 702 | 2147255323 | 2867438837 | 87675731886 | 104450773511 | 2147255323.371 | 2867438837.009 | 87675731885.943 | 104450773511.433 | Economy | 2026-12-28 | https://comtradeapi.un.org/public/v1/preview/C/A/HS?period=2023&reporterCode=458,702,764,360,156,344,490,842&cmdCode=847150,8542&flowCode=M,X&partnerCode=0&partner2Code=0&customsCode=C00&motCode=0&maxRecords=500 |
| 2023-458 | 2023 | Malaysia | 458 | 1727315941 | 3005144396 | 43922494637 | 74725265636 | 1727315940.552 | 3005144395.963 | 43922494636.872 | 74725265636.388 | Economy | 2026-12-28 | https://comtradeapi.un.org/public/v1/preview/C/A/HS?period=2023&reporterCode=458,702,764,360,156,344,490,842&cmdCode=847150,8542&flowCode=M,X&partnerCode=0&partner2Code=0&customsCode=C00&motCode=0&maxRecords=500 |
| 2023-360 | 2023 | Indonesia | 360 | 581001929 | 7230702 | 3937576130 | 735821775 | 581001929.0 | 7230702.001 | 3937576130.0 | 735821775.151 | Economy | 2026-12-28 | https://comtradeapi.un.org/public/v1/preview/C/A/HS?period=2023&reporterCode=458,702,764,360,156,344,490,842&cmdCode=847150,8542&flowCode=M,X&partnerCode=0&partner2Code=0&customsCode=C00&motCode=0&maxRecords=500 |
| 2023-764 | 2023 | Thailand | 764 | 522657480 | 1099121814 | 19588059644 | 9701652407 | 522657480.42 | 1099121814.285 | 19588059644.307 | 9701652406.626 | Economy | 2026-12-28 | https://comtradeapi.un.org/public/v1/preview/C/A/HS?period=2023&reporterCode=458,702,764,360,156,344,490,842&cmdCode=847150,8542&flowCode=M,X&partnerCode=0&partner2Code=0&customsCode=C00&motCode=0&maxRecords=500 |
| 2022-344 | 2022 | Hong Kong | 344 | 3784484531 | 5171924391 | 222209416713 | 213801054086 | 3784484531.026 | 5171924391.35 | 222209416713.357 | 213801054086.169 | Economy | 2026-12-28 | https://comtradeapi.un.org/public/v1/preview/C/A/HS?period=2022&reporterCode=458,702,764,360,156,344,490,842&cmdCode=847150,8542&flowCode=M,X&partnerCode=0&partner2Code=0&customsCode=C00&motCode=0&maxRecords=500 |
| 2022-156 | 2022 | China | 156 | 3214816201 | 21949106446 | 416525198802 | 154524110996 | 3214816201.0 | 21949106446.0 | 416525198802.0 | 154524110996.0 | Economy | 2026-12-28 | https://comtradeapi.un.org/public/v1/preview/C/A/HS?period=2022&reporterCode=458,702,764,360,156,344,490,842&cmdCode=847150,8542&flowCode=M,X&partnerCode=0&partner2Code=0&customsCode=C00&motCode=0&maxRecords=500 |
| 2022-702 | 2022 | Singapore | 702 | 2505718077 | 3596345719 | 107960571688 | 121992934041 | 2505718077.003 | 3596345718.671 | 107960571688.397 | 121992934040.502 | Economy | 2026-12-28 | https://comtradeapi.un.org/public/v1/preview/C/A/HS?period=2022&reporterCode=458,702,764,360,156,344,490,842&cmdCode=847150,8542&flowCode=M,X&partnerCode=0&partner2Code=0&customsCode=C00&motCode=0&maxRecords=500 |
| 2022-360 | 2022 | Indonesia | 360 | 1030927423 | 11550244 | 3959818735 | 517694452 | 1030927423.0 | 11550244.414 | 3959818735.0 | 517694451.755 | Economy | 2026-12-28 | https://comtradeapi.un.org/public/v1/preview/C/A/HS?period=2022&reporterCode=458,702,764,360,156,344,490,842&cmdCode=847150,8542&flowCode=M,X&partnerCode=0&partner2Code=0&customsCode=C00&motCode=0&maxRecords=500 |
| 2022-458 | 2022 | Malaysia | 458 | 929452535 | 3460601464 | 53537634825 | 78556470551 | 929452535.394 | 3460601463.592 | 53537634824.92 | 78556470551.431 | Economy | 2026-12-28 | https://comtradeapi.un.org/public/v1/preview/C/A/HS?period=2022&reporterCode=458,702,764,360,156,344,490,842&cmdCode=847150,8542&flowCode=M,X&partnerCode=0&partner2Code=0&customsCode=C00&motCode=0&maxRecords=500 |
| 2022-764 | 2022 | Thailand | 764 | 442457194 | 367167315 | 19039358937 | 9308113259 | 442457194.455 | 367167314.955 | 19039358936.845 | 9308113258.867 | Economy | 2026-12-28 | https://comtradeapi.un.org/public/v1/preview/C/A/HS?period=2022&reporterCode=458,702,764,360,156,344,490,842&cmdCode=847150,8542&flowCode=M,X&partnerCode=0&partner2Code=0&customsCode=C00&motCode=0&maxRecords=500 |
| 2024-490 | 2024 | Other Asia, nes | 490 | 2103138547 | 21497407643 | 94290764407 | 164902008511 | 2103138546.597 | 21497407642.546 | 94290764407.198 | 164902008511.368 | Separate grouping | 2026-12-28 | https://comtradeapi.un.org/public/v1/preview/C/A/HS?period=2024&reporterCode=458,702,764,360,156,344,490,842&cmdCode=847150,8542&flowCode=M,X&partnerCode=0&partner2Code=0&customsCode=C00&motCode=0&maxRecords=500 |
| 2023-490 | 2023 | Other Asia, nes | 490 | 1137821165 | 10134926333 | 73267330849 | 166464248663 | 1137821164.556 | 10134926332.606 | 73267330848.831 | 166464248663.244 | Separate grouping | 2026-12-28 | https://comtradeapi.un.org/public/v1/preview/C/A/HS?period=2023&reporterCode=458,702,764,360,156,344,490,842&cmdCode=847150,8542&flowCode=M,X&partnerCode=0&partner2Code=0&customsCode=C00&motCode=0&maxRecords=500 |
| 2022-490 | 2022 | Other Asia, nes | 490 | 1274555513 | 5834452000 | 87522514049 | 183667676507 | 1274555512.83 | 5834451999.98 | 87522514049.32 | 183667676507.22 | Separate grouping | 2026-12-28 | https://comtradeapi.un.org/public/v1/preview/C/A/HS?period=2022&reporterCode=458,702,764,360,156,344,490,842&cmdCode=847150,8542&flowCode=M,X&partnerCode=0&partner2Code=0&customsCode=C00&motCode=0&maxRecords=500 |
