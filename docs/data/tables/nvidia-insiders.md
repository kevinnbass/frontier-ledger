# Nvidia insiders who sold stock

Table `nvidia-insiders` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One officer or director who sold Nvidia stock.

Note: SEC forms filed Jan. 1, 2023 to Nov. 23, 2026. Sales only: gifts, shares kept for taxes and uses of options are not sales. An amended form that repeats a sale is not counted again. Shares are in today’s count, after the ten-for-one split of June 7, 2024. Shares held after the last sale are given for the chief executive alone.

- Rows: 18
- CSV: [nvidia-insiders.csv](nvidia-insiders.csv)
- Key: `insider_id`
- Shown on the site at: `#/analysis/nvidia-insider-sales`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| insider_id | id | SEC number of the person. |
| insider | string | Name in usual order. |
| office | string | Office in plain words. |
| sale_days | integer | Days with a sale. |
| filings | integer | Forms with a sale. |
| shares | integer | Shares sold, in today’s count. |
| dollars_usd | usd | Proceeds before tax. |
| planned_usd | usd | Part sold under a plan set in advance. |
| not_planned_usd | usd | Part for which the form says no plan. |
| not_asked_usd | usd | Part on forms from before the box. |
| plan_words | string | All, Part or None, of the sales for which the form asks. |
| first_sale | date | First day of sale since 2023. |
| last_sale | date | Last day of sale. |
| shares_after_last_sale | integer | All shares printed as held on the form of the last sale. Chief executive only. |
| sold_percent | number | Shares sold as a percentage of shares sold plus shares held after the last sale. |
| holding_day | date | Day of that holding. |
| newer_shares_held | integer | All shares printed as held on the newest saved form. Chief executive only. |
| newer_holding_day | date | Last day of a transaction on that form. |
| newer_filing_url | url | The newest saved form, which shows no sale. |
| last_filing_url | url | The form of the last sale. |

## Rows

All 18 rows.

| insider_id | insider | office | sale_days | filings | shares | dollars_usd | planned_usd | not_planned_usd | not_asked_usd | plan_words | first_sale | last_sale | shares_after_last_sale | sold_percent | holding_day | newer_shares_held | newer_holding_day | newer_filing_url | last_filing_url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1199039 | Mark Stevens | Director | 54 | 37 | 18705415 | 2495455424.24 | 0.00 | 2451421624.24 | 44033800.00 | None | 2023-01-09 | 2026-09-18 |  |  |  |  |  |  | https://www.sec.gov/Archives/edgar/data/1045810/000119903926000016/wk-form4_1790110579.xml |
| 1197649 | Jensen Huang | Chief executive and director | 141 | 61 | 14375000 | 1871766719.02 | 1871766719.02 | 0.00 | 0.00 | All | 2023-09-01 | 2025-10-29 | 851983603 | 1.7 | 2025-10-29 | 811521160 | 2026-09-17 | https://www.sec.gov/Archives/edgar/data/1045810/000119764926000012/wk-form4_1789765856.xml | https://www.sec.gov/Archives/edgar/data/1045810/000119764925000056/wk-form4_1761944802.xml |
| 1197647 | Tench Coxe | Director | 8 | 7 | 8500000 | 858295056.25 | 0.00 | 858295056.25 | 0.00 | None | 2023-05-26 | 2025-06-09 |  |  |  |  |  |  | https://www.sec.gov/Archives/edgar/data/1045810/000122520825005831/doc4.xml |
| 1347842 | Ajay Puri | Head of sales | 8 | 7 | 1305000 | 227244734.92 | 227244734.92 | 0.00 | 0.00 | All | 2024-07-12 | 2026-03-18 |  |  |  |  |  |  | https://www.sec.gov/Archives/edgar/data/1045810/000134784226000011/wk-form4_1774051696.xml |
| 1197650 | Harvey Jones | Director | 5 | 5 | 3050000 | 218149179.74 | 0.00 | 218149179.74 | 0.00 | None | 2023-06-02 | 2025-12-15 |  |  |  |  |  |  | https://www.sec.gov/Archives/edgar/data/1045810/000119765025000009/wk-form4_1766008616.xml |
| 1588670 | Colette Kress | Chief financial officer | 21 | 20 | 1313368 | 166189978.29 | 162666031.21 | 0.00 | 3523947.08 | All | 2023-01-26 | 2026-09-17 |  |  |  |  |  |  | https://www.sec.gov/Archives/edgar/data/1045810/000158867026000014/wk-form4_1789765959.xml |
| 1283854 | Debora Shoquist | Head of operations | 14 | 12 | 2002400 | 155433967.56 | 150609907.56 | 0.00 | 4824060.00 | All | 2023-01-27 | 2025-12-12 |  |  |  |  |  |  | https://www.sec.gov/Archives/edgar/data/1045810/000128385425000011/wk-form4_1765591964.xml |
| 1197652 | Brooke Seawell | Director | 18 | 9 | 806230 | 124312390.66 | 119998758.86 | 4313631.80 | 0.00 | Part | 2023-06-14 | 2025-12-02 |  |  |  |  |  |  | https://www.sec.gov/Archives/edgar/data/1045810/000119765225000009/wk-form4_1764884607.xml |
| 1219888 | Dawn Hudson | Director | 10 | 8 | 620000 | 52912329.14 | 0.00 | 51184326.89 | 1728002.25 | None | 2023-02-24 | 2025-09-03 |  |  |  |  |  |  | https://www.sec.gov/Archives/edgar/data/1045810/000121988825000005/wk-form4_1757019606.xml |
| 1526111 | Donald Robertson | Principal accounting officer | 11 | 11 | 144986 | 24683891.90 | 24683891.90 | 0.00 | 0.00 | All | 2024-01-05 | 2026-03-20 |  |  |  |  |  |  | https://www.sec.gov/Archives/edgar/data/1045810/000152611126000005/wk-form4_1774051982.xml |
| 1190270 | Mark Perry | Director | 3 | 3 | 420000 | 22889378.91 | 0.00 | 18161950.90 | 4727428.01 | None | 2023-02-27 | 2024-04-02 |  |  |  |  |  |  | https://www.sec.gov/Archives/edgar/data/1045810/000104581024000090/wk-form4_1712176010.xml |
| 1636665 | Persis Drell | Director | 5 | 4 | 267000 | 21957544.60 | 0.00 | 21957544.60 | 0.00 | None | 2023-05-26 | 2025-09-19 |  |  |  |  |  |  | https://www.sec.gov/Archives/edgar/data/1045810/000163666525000006/wk-form4_1758662649.xml |
| 1696841 | Timothy Teter | General counsel | 3 | 3 | 90460 | 17865829.02 | 17865829.02 | 0.00 | 0.00 | All | 2026-08-31 | 2026-11-19 |  |  |  |  |  |  | https://www.sec.gov/Archives/edgar/data/1045810/000169684126000016/wk-form4_1795470863.xml |
| 1198782 | Robert Burgess | Director | 2 | 2 | 103324 | 12899224.76 | 0.00 | 12899224.76 | 0.00 | None | 2025-03-13 | 2025-05-30 |  |  |  |  |  |  | https://www.sec.gov/Archives/edgar/data/1045810/000104581025000124/wk-form4_1748982906.xml |
| 1256735 | Michael McCaffery | Director | 3 | 3 | 121860 | 9669631.31 | 0.00 | 9669631.31 | 0.00 | None | 2023-12-13 | 2024-05-28 |  |  |  |  |  |  | https://www.sec.gov/Archives/edgar/data/1045810/000104581024000129/wk-form4_1717100932.xml |
| 1768670 | Stephen Neal | Director | 2 | 2 | 43500 | 8316206.65 | 0.00 | 8316206.65 | 0.00 | None | 2025-09-12 | 2026-06-03 |  |  |  |  |  |  | https://www.sec.gov/Archives/edgar/data/1045810/000176867026000002/wk-form4_1780693972.xml |
| 1725292 | Aarti Shah | Director | 2 | 2 | 39000 | 5725926.15 | 5725926.15 | 0.00 | 0.00 | All | 2025-03-20 | 2026-03-19 |  |  |  |  |  |  | https://www.sec.gov/Archives/edgar/data/1045810/000172529226000002/wk-form4_1774052040.xml |
| 1818224 | John Dabiri | Director | 11 | 11 | 20394 | 1988021.30 | 1988021.30 | 0.00 | 0.00 | All | 2023-06-01 | 2026-05-27 |  |  |  |  |  |  | https://www.sec.gov/Archives/edgar/data/1045810/000181822426000004/wk-form4_1780087807.xml |
