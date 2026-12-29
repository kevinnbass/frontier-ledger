# What the papers say on causes, the cap and bills

Table `pjm-capacity-cost-and-causes` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One statement in an official paper on the causes of the gap, the price cap or the cost.

Note: Numbers of different kinds. They are never to be added.

- Rows: 37
- CSV: [pjm-capacity-cost-and-causes.csv](pjm-capacity-cost-and-causes.csv)
- Key: `item_id`
- Shown on the site at: `#/analysis/power-shortfall-in-the-largest-grid`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| item_id | id | This site’s name of the statement. |
| subject | string | What it is about. |
| who | string | Who makes the statement in the paper. |
| figure | number | The number. Blank where the paper gives words only. |
| unit | string | Unit of the number. |
| about | string | What the number or the words describe, in this site’s words. |
| words | string | Words copied from the paper. |
| paper | string | Kind of paper that holds the statement. |
| paper_day | date | Day of the paper. |
| paper_url | url | Address of the paper that holds the statement. |

## Rows

All 37 rows.

| item_id | subject | who | figure | unit | about | words | paper | paper_day | paper_url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| risk-2028 | What short means | PJM |  |  | The year from June 2028 | Such a shortage does not necessarily mean that the PJM system will be unable to serve load reliably in the delivery year; it means that PJM would have to operate with slimmer reserves and greater level of risk. | Auction report | 2026-07-14 | https://www.pjm.com/-/media/DotCom/markets-ops/rpm/rpm-auction-info/2028-2029/2028-2029-bra-results-report.pdf |
| risk-2029 | What short means | PJM |  |  | The year from June 2029 | Such a large projected shortage means there is increased risk to the ability to reliably serve all load at all times during the Delivery Year. | Auction report | 2026-12-22 | https://www.pjm.com/-/media/DotCom/markets-ops/rpm/rpm-auction-info/2029-2030/2029-2030-bra-results-report.pdf |
| not-final | What short means | PJM |  |  | The year from June 2029 | PJM will not know the final amount of reserves available to serve load until immediately prior to the delivery year. | Auction report | 2026-12-22 | https://www.pjm.com/-/media/DotCom/markets-ops/rpm/rpm-auction-info/2029-2030/2029-2030-bra-results-report.pdf |
| backstop | What comes next | PJM |  |  | Extra purchase of supply | This resulted in a pending FERC filing | Auction report | 2026-12-22 | https://www.pjm.com/-/media/DotCom/markets-ops/rpm/rpm-auction-info/2029-2030/2029-2030-bra-results-report.pdf |
| outside | Why supply fell | PJM |  |  | The year from June 2029 | Much of the reduction in supply is due to resources committing to serve counterparties outside of the RPM auction. | Auction report | 2026-12-22 | https://www.pjm.com/-/media/DotCom/markets-ops/rpm/rpm-auction-info/2029-2030/2029-2030-bra-results-report.pdf |
| left-out | Why supply fell | PJM | 4665 | MW | Plants committed by self-supplying utilities above what they need now. This site’s subtraction: all supply less the supply PJM counts | Please note this value excludes the amount of capacity committed in the FRR plan above the current FRR obligation | Auction report | 2026-12-22 | https://www.pjm.com/-/media/DotCom/markets-ops/rpm/rpm-auction-info/2029-2030/2029-2030-bra-results-report.pdf |
| credit-2028 | Why supply fell | PJM | 78.30 | percent | Share of a plant’s size that counts, on average, for the year from June 2028 | The Pool Wide Accredited UCAP Factor declined from 78.30% to 76.70% | Auction report | 2026-12-22 | https://www.pjm.com/-/media/DotCom/markets-ops/rpm/rpm-auction-info/2029-2030/2029-2030-bra-results-report.pdf |
| credit-2029 | Why supply fell | PJM | 76.70 | percent | Share of a plant’s size that counts, on average, for the year from June 2029 | The Pool Wide Accredited UCAP Factor declined from 78.30% to 76.70% | Auction report | 2026-12-22 | https://www.pjm.com/-/media/DotCom/markets-ops/rpm/rpm-auction-info/2029-2030/2029-2030-bra-results-report.pdf |
| chicago | Data centers | PJM |  |  | How much power northern Illinois can bring in | increases in load, particularly from data centers | Auction report | 2026-12-22 | https://www.pjm.com/-/media/DotCom/markets-ops/rpm/rpm-auction-info/2029-2030/2029-2030-bra-results-report.pdf |
| dc-load-2028 | Data centers | Market monitor | 21470 | MW | Data centers in the demand forecast for the year from June 2028 | included forecast total data center load of 21,470 MW | Analysis of the auction | 2026-10-30 | https://www.monitoringanalytics.com/reports/Reports/2026/IMM_Analysis_of_the_20282029_RPM_Base_Residual_Auction_Part_A_20261030.pdf |
| dc-shortfall | Data centers | Market monitor |  |  | The shortfalls for the years from June 2026, 2027 and 2028 | There would have been no shortfall but for the forecast data center load. | Analysis of the auction | 2026-10-30 | https://www.monitoringanalytics.com/reports/Reports/2026/IMM_Analysis_of_the_20282029_RPM_Base_Residual_Auction_Part_A_20261030.pdf |
| dc-cost-2028 | Data centers | Market monitor | 6267819123 | USD | Added cost of the auction for the year from June 2028 | was $6,267,819,123 (Scenario 4) | Analysis of the auction | 2026-10-30 | https://www.monitoringanalytics.com/reports/Reports/2026/IMM_Analysis_of_the_20282029_RPM_Base_Residual_Auction_Part_A_20261030.pdf |
| dc-bill-2028 | Data centers | Market monitor | 16407949025 | USD | Whole bill of the auction for the year from June 2028 | compared to the actual auction revenues of $16,407,949,025 | Analysis of the auction | 2026-10-30 | https://www.monitoringanalytics.com/reports/Reports/2026/IMM_Analysis_of_the_20282029_RPM_Base_Residual_Auction_Part_A_20261030.pdf |
| dc-cost-four | Data centers | Market monitor | 29368774465 | USD | Added cost of four auctions, for the years from June 2025 to June 2028 | as a result of data center load in the last four BRAs was $29,368,774,465 | Analysis of the auction | 2026-10-30 | https://www.monitoringanalytics.com/reports/Reports/2026/IMM_Analysis_of_the_20282029_RPM_Base_Residual_Auction_Part_A_20261030.pdf |
| cap-2025 | The price cap | Market monitor |  |  | How the cap came about | The Governor and PJM reached an Agreement. | Analysis of the auction | 2026-10-30 | https://www.monitoringanalytics.com/reports/Reports/2026/IMM_Analysis_of_the_20282029_RPM_Base_Residual_Auction_Part_A_20261030.pdf |
| cap-principles | The price cap | Governors and federal officials |  |  | Statement of principles, signed Jan. 15 and 16, 2026 | The existing price collar should be extended to apply to the next two Base Residual Auctions (BRAs) at the current rate level. | Statement of principles | 2026-01-16 | https://www.energy.gov/documents/statement-principles-regarding-pjm |
| cap-board | The price cap | PJM |  |  | Decision to ask for two more auctions with the cap | the Board believes it appropriate to seek an extension of the current price collar for the 2028/2029 and 2029/2030 capacity auctions | Board decision | 2026-02-12 | https://www.pjm.com/-/media/DotCom/about-pjm/who-we-are/public-disclosures/2026/20260212-board-decision-on-price-collar-for-2028-2029-and-2029-2030-capacity-auctions.pdf |
| cap-approved | The price cap | PJM | 337.83 | USD per MW-day | Cap for the year from June 2029 | As approved by FERC in Docket ER26-1556, a price cap of $337.83/MW-day (UCAP) | Planning parameters | 2026-09-03 | https://www.pjm.com/-/media/DotCom/markets-ops/rpm/rpm-auction-info/2029-2030/2029-2030-planning-period-parameters-for-base-residual-auction-report.pdf |
| cap-last | The price cap | PJM |  |  | End of the cap | is the final year for the cap and floor based on the existing rules | Auction report | 2026-12-22 | https://www.pjm.com/-/media/DotCom/markets-ops/rpm/rpm-auction-info/2029-2030/2029-2030-bra-results-report.pdf |
| cap-effect | The price cap | PJM |  |  | What a low cap can do | can reduce the amount of investment, and therefore supply, in the PJM region. | Auction report | 2026-12-22 | https://www.pjm.com/-/media/DotCom/markets-ops/rpm/rpm-auction-info/2029-2030/2029-2030-bra-results-report.pdf |
| capacity-2025 | What customers pay | Market monitor | 10.72 | USD per MWh | Capacity in the cost of wholesale power, January to September 2025 | The total cost of capacity per MWh increased by $8.70 from $10.72 | Quarterly report, January to September 2026 | 2026-11-12 | https://www.monitoringanalytics.com/reports/PJM_State_of_the_Market/2026/2026q3-som-pjm-sec1.pdf |
| capacity-2026 | What customers pay | Market monitor | 19.42 | USD per MWh | Capacity in the cost of wholesale power, January to September 2026 | to $19.42 in the first nine months of 2026 | Quarterly report, January to September 2026 | 2026-11-12 | https://www.monitoringanalytics.com/reports/PJM_State_of_the_Market/2026/2026q3-som-pjm-sec1.pdf |
| capacity-cents | What customers pay | Market monitor | 1.9 | cents per kWh | The same for 2026 in cents a kilowatt-hour. This site’s conversion | to $19.42 in the first nine months of 2026 | Quarterly report, January to September 2026 | 2026-11-12 | https://www.monitoringanalytics.com/reports/PJM_State_of_the_Market/2026/2026q3-som-pjm-sec1.pdf |
| capacity-share | What customers pay | Market monitor | 17.4 | percent | Capacity’s share of the cost of wholesale power, January to September 2026 | costs (17.4 percent) | Quarterly report, January to September 2026 | 2026-11-12 | https://www.monitoringanalytics.com/reports/PJM_State_of_the_Market/2026/2026q3-som-pjm-sec1.pdf |
| dc-per-mwh | What customers pay | Market monitor | 9.95 | USD per MWh | Added to wholesale power by data centers in the capacity auctions, January to September 2026 | power increased by $9.95 (9.8 percent) from $101.66 to $111.61 as a result of the inclusion of data center load in the PJM Capacity Market. | Quarterly report, January to September 2026 | 2026-11-12 | https://www.monitoringanalytics.com/reports/PJM_State_of_the_Market/2026/2026q3-som-pjm-sec1.pdf |
| nj-2025-ace | What customers pay | New Jersey regulator | 28.02 | USD a month | Change of an average home bill of ACE on June 1, 2025, all power supply | ACE 650 $162.60 $28.02 $190.62 | Auction results for state supply | 2025-02-12 | https://www.nj.gov/bpu/newsroom/2025/approved/20250212.html |
| nj-2025-jcpl | What customers pay | New Jersey regulator | 22.67 | USD a month | Change of an average home bill of JCP&L on June 1, 2025, all power supply | JCP&L 650 $112.25 $22.67 $134.92 | Auction results for state supply | 2025-02-12 | https://www.nj.gov/bpu/newsroom/2025/approved/20250212.html |
| nj-2025-pseg | What customers pay | New Jersey regulator | 26.87 | USD a month | Change of an average home bill of PSE&G on June 1, 2025, all power supply | PSE&G 650 $155.84 $26.87 $182.71 | Auction results for state supply | 2025-02-12 | https://www.nj.gov/bpu/newsroom/2025/approved/20250212.html |
| nj-2025-reco | What customers pay | New Jersey regulator | 25.48 | USD a month | Change of an average home bill of RECO on June 1, 2025, all power supply | RECO 650 $140.16 $25.48 $165.64 | Auction results for state supply | 2025-02-12 | https://www.nj.gov/bpu/newsroom/2025/approved/20250212.html |
| nj-2026-ace | What customers pay | New Jersey regulator | 0.22 | USD a month | Change of an average home bill of ACE on June 1, 2026, all power supply | ACE 650 $201.54 $0.22 $201.76 | Auction results for state supply | 2026-02-12 | https://www.nj.gov/bpu/newsroom/2026/approved/20260212.html |
| nj-2026-jcpl | What customers pay | New Jersey regulator | 2.23 | USD a month | Change of an average home bill of JCP&L on June 1, 2026, all power supply | JCP&L 650 $135.24 $2.23 $137.47 | Auction results for state supply | 2026-02-12 | https://www.nj.gov/bpu/newsroom/2026/approved/20260212.html |
| nj-2026-pseg | What customers pay | New Jersey regulator | -3.23 | USD a month | Change of an average home bill of PSE&G on June 1, 2026, all power supply | PSE&G 650 $183.46 -$3.23 $180.23 | Auction results for state supply | 2026-02-12 | https://www.nj.gov/bpu/newsroom/2026/approved/20260212.html |
| nj-2026-reco | What customers pay | New Jersey regulator | -1.17 | USD a month | Change of an average home bill of RECO on June 1, 2026, all power supply | RECO 650 $170.10 -$1.17 $168.93 | Auction results for state supply | 2026-02-12 | https://www.nj.gov/bpu/newsroom/2026/approved/20260212.html |
| md-bge | What customers pay | Maryland consumer advocate | 16.49 | USD a month | Estimated rise for a home at Baltimore Gas and Electric from two capacity auctions together, before credits | $16.49 $0.83 | Bill estimate | 2025-07-24 | https://content.govdelivery.com/accounts/MDOPC/bulletins/3ead2f8 |
| md-pepco | What customers pay | Maryland consumer advocate | 17.68 | USD a month | Estimated rise for a home at Pepco (Maryland) and SMECO from two capacity auctions together, before credits | $17.68 $3.34 | Bill estimate | 2025-07-24 | https://content.govdelivery.com/accounts/MDOPC/bulletins/3ead2f8 |
| md-delmarva | What customers pay | Maryland consumer advocate | 10.43 | USD a month | Estimated rise for a home at Delmarva Power (Maryland) from two capacity auctions together, before credits | Delmarva Power (Maryland) $10.43 $5.24 | Bill estimate | 2025-07-24 | https://content.govdelivery.com/accounts/MDOPC/bulletins/3ead2f8 |
| md-potomac | What customers pay | Maryland consumer advocate | 20.81 | USD a month | Estimated rise for a home at Potomac Edison (APS-Maryland) from two capacity auctions together, before credits | Potomac Edison (APS-Maryland) $20.81 $3.21 | Bill estimate | 2025-07-24 | https://content.govdelivery.com/accounts/MDOPC/bulletins/3ead2f8 |
