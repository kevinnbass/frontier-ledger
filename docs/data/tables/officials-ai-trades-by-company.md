# Officials’ trades by company

Table `officials-ai-trades-by-company` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One company on the fixed list, with the trades officials reported in it.

Note: Sums are bounds of ranges, not values. Funds that hold these shares are left out.

- Rows: 33
- CSV: [officials-ai-trades-by-company.csv](officials-ai-trades-by-company.csv)
- Key: `company_key`
- Shown on the site at: `#/analysis/officials-ai-stock-reports`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| company_key | member-ai-trades-by-company | company_key | 33 | 0 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| company_key | id | Key of the company in member-ai-trades-by-company. |
| company | string | Company on the fixed list. |
| trades | integer | Trades by all officials in both kinds of report, without the lines marked as not counted in officials-ai-trades. |
| president_trades | integer | Trades in the president’s reports of both kinds. |
| president_annual_only | integer | Those of the president’s trades that stand only in his annual report posted July 1, 2026. |
| president_purchases | integer | Purchases in the president’s reports of both kinds. |
| president_sales | integer | Sales in the president’s reports of both kinds. |
| purchases_low_usd | usd | Sum of the low ends of the ranges of his purchases. |
| purchases_high_usd | usd | Sum of the high ends of the ranges of his purchases. |
| sales_low_usd | usd | Sum of the low ends of the ranges of his sales. |
| sales_high_usd | usd | Sum of the high ends of the ranges of his sales. |
| other_sales | integer | Sales by the other five officials. They reported no purchase. |
| other_officials | list | Names of those officials. |
| trades_in_trade_reports | integer | Trades by all officials that stand in a trade report, OGE Form 278-T. |
| president_in_trade_reports | integer | Those of the president’s trades that stand in a trade report. |
| president_purchases_in_trade_reports | integer | Purchases among them. |
| president_sales_in_trade_reports | integer | Sales among them. |

## Rows

All 33 rows.

| company_key | company | trades | president_trades | president_annual_only | president_purchases | president_sales | purchases_low_usd | purchases_high_usd | sales_low_usd | sales_high_usd | other_sales | other_officials | trades_in_trade_reports | president_in_trade_reports | president_purchases_in_trade_reports | president_sales_in_trade_reports |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| microsoft | Microsoft | 147 | 143 | 80 | 105 | 38 | 27381105 | 110640000 | 15711038 | 67890000 | 4 | Doug Burgum; Pete Hegseth; Walter J. Clayton | 67 | 63 | 38 | 25 |
| meta | Meta | 145 | 143 | 82 | 103 | 40 | 23019103 | 92985000 | 10482040 | 45705000 | 2 | Doug Burgum; Walter J. Clayton | 63 | 61 | 36 | 25 |
| amazon | Amazon | 127 | 125 | 72 | 98 | 27 | 20582098 | 78855000 | 12040027 | 54400000 | 2 | Pete Hegseth; Walter J. Clayton | 55 | 53 | 36 | 17 |
| alphabet | Alphabet | 141 | 138 | 92 | 118 | 20 | 13583118 | 35620000 | 1301020 | 2990000 | 3 | Doug Burgum; Pete Hegseth; Walter J. Clayton | 49 | 46 | 31 | 15 |
| nvidia | Nvidia | 108 | 106 | 62 | 79 | 27 | 21244079 | 82710000 | 5319027 | 13885000 | 2 | Tulsi Gabbard; Walter J. Clayton | 46 | 44 | 29 | 15 |
| ibm | IBM | 84 | 82 | 41 | 59 | 23 | 2072059 | 5280000 | 902023 | 2180000 | 2 | Pete Hegseth; Walter J. Clayton | 43 | 41 | 25 | 16 |
| oracle | Oracle | 88 | 86 | 45 | 62 | 24 | 3981062 | 12115000 | 2684024 | 11785000 | 2 | Pete Hegseth; Walter J. Clayton | 43 | 41 | 25 | 16 |
| palantir | Palantir | 88 | 87 | 47 | 69 | 18 | 3369069 | 10810000 | 2068018 | 7420000 | 1 | Walter J. Clayton | 41 | 40 | 25 | 15 |
| broadcom | Broadcom | 106 | 105 | 66 | 83 | 22 | 10766083 | 38040000 | 3037022 | 9505000 | 1 | Walter J. Clayton | 40 | 39 | 22 | 17 |
| qualcomm | Qualcomm | 78 | 77 | 42 | 58 | 19 | 3129058 | 10310000 | 1069019 | 2585000 | 1 | Walter J. Clayton | 36 | 35 | 21 | 14 |
| salesforce | Salesforce | 79 | 78 | 43 | 49 | 29 | 2874049 | 9610000 | 1291029 | 3040000 | 1 | Walter J. Clayton | 36 | 35 | 19 | 16 |
| tesla | Tesla | 89 | 88 | 55 | 65 | 23 | 5066065 | 14390000 | 947023 | 2255000 | 1 | Tulsi Gabbard | 34 | 33 | 16 | 17 |
| apple | Apple | 102 | 98 | 69 | 81 | 17 | 20816081 | 79040000 | 1673017 | 3620000 | 4 | Doug Burgum; Pete Hegseth; Tulsi Gabbard; Walter J. Clayton | 33 | 29 | 21 | 8 |
| amd | AMD | 77 | 75 | 49 | 56 | 19 | 2128056 | 5045000 | 1356019 | 6015000 | 2 | Pete Hegseth; Walter J. Clayton | 28 | 26 | 18 | 8 |
| coreweave | CoreWeave | 33 | 33 | 10 | 23 | 10 | 4105023 | 14550000 | 1037010 | 5205000 | 0 |  | 23 | 23 | 18 | 5 |
| arista | Arista | 39 | 38 | 21 | 30 | 8 | 820030 | 2150000 | 248008 | 695000 | 1 | Walter J. Clayton | 18 | 17 | 12 | 5 |
| micron | Micron | 58 | 57 | 40 | 48 | 9 | 971048 | 2640000 | 633009 | 1345000 | 1 | Walter J. Clayton | 18 | 17 | 12 | 5 |
| snowflake | Snowflake | 30 | 30 | 13 | 18 | 12 | 200018 | 650000 | 117012 | 405000 | 0 |  | 17 | 17 | 9 | 8 |
| applied-materials | Applied Materials | 52 | 51 | 37 | 41 | 10 | 1541041 | 3665000 | 557010 | 1205000 | 1 | Walter J. Clayton | 15 | 14 | 11 | 3 |
| kla | KLA | 52 | 51 | 37 | 43 | 8 | 1130043 | 2850000 | 398008 | 945000 | 1 | Walter J. Clayton | 15 | 14 | 12 | 2 |
| intel | Intel | 50 | 49 | 36 | 40 | 9 | 1666040 | 6865000 | 199009 | 560000 | 1 | Walter J. Clayton | 14 | 13 | 10 | 3 |
| super-micro | Super Micro | 43 | 42 | 29 | 28 | 14 | 580028 | 1600000 | 389014 | 935000 | 1 | Walter J. Clayton | 14 | 13 | 8 | 5 |
| lam-research | Lam Research | 51 | 50 | 38 | 43 | 7 | 1493043 | 3620000 | 298007 | 695000 | 1 | Walter J. Clayton | 13 | 12 | 9 | 3 |
| vertiv | Vertiv | 21 | 21 | 10 | 15 | 6 | 318015 | 920000 | 332006 | 730000 | 0 |  | 11 | 11 | 7 | 4 |
| dell | Dell | 34 | 34 | 24 | 22 | 12 | 1379022 | 6085000 | 616012 | 1390000 | 0 |  | 10 | 10 | 6 | 4 |
| spacex | SpaceX | 7 | 7 | 0 | 6 | 1 | 1146006 | 5415000 | 1001 | 15000 | 0 |  | 7 | 7 | 6 | 1 |
| anthropic | Anthropic | 0 | 0 | 0 | 0 | 0 |  |  |  |  | 0 |  | 0 | 0 | 0 | 0 |
| arm | Arm | 0 | 0 | 0 | 0 | 0 |  |  |  |  | 0 |  | 0 | 0 | 0 | 0 |
| asml | ASML | 0 | 0 | 0 | 0 | 0 |  |  |  |  | 0 |  | 0 | 0 | 0 | 0 |
| openai | OpenAI | 0 | 0 | 0 | 0 | 0 |  |  |  |  | 0 |  | 0 | 0 | 0 | 0 |
| scale-ai | Scale AI | 2 | 0 | 0 | 0 | 0 |  |  |  |  | 2 | Michael Kratsios | 2 | 0 | 0 | 0 |
| tsmc | TSMC | 0 | 0 | 0 | 0 | 0 |  |  |  |  | 0 |  | 0 | 0 | 0 | 0 |
| xai | xAI | 0 | 0 | 0 | 0 | 0 |  |  |  |  | 0 |  | 0 | 0 | 0 | 0 |
