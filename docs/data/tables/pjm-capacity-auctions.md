# PJM’s last five auctions for power supply

Table `pjm-capacity-auctions` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One yearly auction in which PJM buys power supply in advance.

Note: Megawatts are those PJM credits, not the full size of the plants. A gap is a forecast, not a blackout.

- Rows: 5
- CSV: [pjm-capacity-auctions.csv](pjm-capacity-auctions.csv)
- Key: `auction`
- Shown on the site at: `#/analysis/power-shortfall-in-the-largest-grid`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| auction | id | Planning year the auction buys for, as PJM writes it. |
| year_label | string | The same year in months. |
| year_start | date | First day of the planning year. |
| year_end | date | Last day of the planning year. |
| report_day | date | Day of PJM’s report. |
| need_mw | number | Reliability requirement of the auction in megawatts, without utilities that supply themselves. |
| bought_mw | number | Megawatts bought in the auction. |
| gap_mw | number | Need less purchase. Below zero where more was bought than needed. |
| gap_whole_mw | integer | Size of the gap in whole megawatts, without a sign. |
| outcome | string | Short of the target or Above the target. |
| reserve_pct | number | Reserve of the whole region over peak demand in percent, self-supplying utilities included. |
| target_pct | number | PJM’s target for the reserve in percent, from the report on that auction. |
| reserve_line | string | Reserve and target in words. |
| auction_reserve_pct | number | Reserve of the auction alone in percent. |
| region_need_mw | number | Reliability requirement of the whole region in megawatts. |
| price_usd | usd | Price for one megawatt for one day in most of the region. |
| cap_usd | usd | Highest price allowed under the agreed cap. Blank before the agreement. |
| price_no_cap_usd | usd | Price in PJM’s simulation without the cap. Blank before the agreement. |
| auction_total_usd | usd | Purchase times price as PJM prints it, to a tenth of a billion. |
| peak_growth_mw | number | Rise of the peak demand forecast since the auction before. |
| demand_words | string | The report’s words on that rise. |
| report_url | url | Address of PJM’s report on the auction. |
| results_url | url | PJM’s workbook with need and purchase. |

## Rows

All 5 rows.

| auction | year_label | year_start | year_end | report_day | need_mw | bought_mw | gap_mw | gap_whole_mw | outcome | reserve_pct | target_pct | reserve_line | auction_reserve_pct | region_need_mw | price_usd | cap_usd | price_no_cap_usd | auction_total_usd | peak_growth_mw | demand_words | report_url | results_url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 2025/2026 | June 2025 to May 2026 | 2025-06-01 | 2026-05-31 | 2024-07-30 | 134813.1 | 135684.0 | -870.9 | 871 | Above the target | 18.5 | 17.8 | 18.5% reserve, target 17.8% | 18.6 | 144450 | 269.92 |  |  | 14700000000 | 3243 | 3,243 MW increase in forecasted load | https://www.pjm.com/-/media/DotCom/markets-ops/rpm/rpm-auction-info/2025-2026/2025-2026-base-residual-auction-report.pdf | https://www.pjm.com/-/media/DotCom/markets-ops/rpm/rpm-auction-info/2025-2026/2025-2026-base-residual-auction-results.xlsx |
| 2026/2027 | June 2026 to May 2027 | 2026-06-01 | 2027-05-31 | 2025-07-22 | 134414.0 | 134205.3 | 208.7 | 209 | Short of the target | 18.9 | 19.1 | 18.9% reserve, target 19.1% | 18.9 | 146105 | 329.17 | 329.17 | 388.57 | 16100000000 | 5446.1 | 5,446.1 MW increase in forecasted load | https://www.pjm.com/-/media/DotCom/markets-ops/rpm/rpm-auction-info/2026-2027/2026-2027-bra-report.pdf | https://www.pjm.com/-/media/DotCom/markets-ops/rpm/rpm-auction-info/2026-2027/2026-2027-bra-results.xlsx |
| 2027/2028 | June 2027 to May 2028 | 2027-06-01 | 2028-05-31 | 2025-12-17 | 140994.7 | 134478.1 | 6516.6 | 6517 | Short of the target | 14.9 | 20.0 | 14.9% reserve, target 20.0% | 14.4 | 152400 | 333.44 | 333.44 | 529.80 | 16400000000 | 5249.9 | 5,249.9 MW increase in forecasted load, largely due to additional Large Loads | https://www.pjm.com/-/media/DotCom/markets-ops/rpm/rpm-auction-info/2027-2028/2027-2028-bra-report.pdf | https://www.pjm.com/-/media/DotCom/markets-ops/rpm/rpm-auction-info/2027-2028/2027-2028-bra-results.xlsx |
| 2028/2029 | June 2028 to May 2029 | 2028-06-01 | 2029-05-31 | 2026-07-14 | 145149.1 | 138317.8 | 6831.3 | 6831 | Short of the target | 14.7 | 20.0 | 14.7% reserve, target 20.0% | 14.4 | 156013 | 325.00 | 325.00 | 554.72 | 16400000000 | 1374.5 | 1,374.5 MW increase in forecasted load, largely due to additional Large Loads | https://www.pjm.com/-/media/DotCom/markets-ops/rpm/rpm-auction-info/2028-2029/2028-2029-bra-results-report.pdf | https://www.pjm.com/-/media/DotCom/markets-ops/rpm/rpm-auction-info/2028-2029/2028-2029-bra-results.xlsx |
| 2029/2030 | June 2029 to May 2030 | 2029-06-01 | 2030-05-31 | 2026-12-22 | 147779.5 | 131466.2 | 16313.3 | 16313 | Short of the target | 8.0 | 20.4 | 8.0% reserve, target 20.4% | 7.1 | 158712 | 337.83 | 337.83 | 594.48 | 16200000000 | 5963 | RTO Forecast Peak Load (MW) increased 5,963 (or a 3.6% increase) mainly from additional Large Loads | https://www.pjm.com/-/media/DotCom/markets-ops/rpm/rpm-auction-info/2029-2030/2029-2030-bra-results-report.pdf | https://www.pjm.com/-/media/DotCom/markets-ops/rpm/rpm-auction-info/2029-2030/2029-2030-bra-results.xlsx |
