# Rules and dates for the AI chip tariff

Table `chip-tariff-rule` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One rule, date or quotation used for the page on the AI chip tariff.

Note: The paper is named in each row.

- Rows: 18
- CSV: [chip-tariff-rule.csv](chip-tariff-rule.csv)
- Key: `key`
- Shown on the site at: `#/analysis/the-ai-chip-tariff`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| key | id | Short name of the rule, date or quotation. |
| subject | string | What it is about. |
| value | string | The figure or day used. |
| words | string | Exact words of the paper, or how it was worked out. |
| url | url | The paper. Blank for this site’s own. |

## Rows

All 18 rows.

| key | subject | value | words | url |
| --- | --- | --- | --- | --- |
| money_from | First month of the customs figures used | October 2025 | Customs’ budget year begins on Oct. 1. | https://www.cbp.gov/newsroom/stats/trade |
| money_turn | Last month of the first budget year | September 2026 |  | https://www.cbp.gov/newsroom/stats/trade |
| money_new | First month of the second budget year | October 2026 |  | https://www.cbp.gov/newsroom/stats/trade |
| read | Day the papers were read | Dec. 26, 2026 |  |  |
| rate | Rate | 25% | imports of Covered Products will be subject to a 25 percent ad valorem duty rate | https://www.federalregister.gov/d/2026-01052 |
| signed | Day of the proclamation | Jan. 14, 2026 |  | https://www.federalregister.gov/d/2026-01052 |
| start | First day of the tariff | Jan. 15, 2026 |  | https://www.federalregister.gov/d/2026-01052 |
| load | Size of a spared data center | 100 megawatts | refers to a facility that requires greater than 100 megawatts (MW) of new load | https://www.federalregister.gov/d/2026-01052 |
| update | Report due to the president on data center chips | July 1, 2026 | By July 1, 2026, the Secretary shall provide me with an update on the market for semiconductors that are used in United States data centers | https://www.federalregister.gov/d/2026-01052 |
| examples | Chips named by the White House | Nvidia H200 and AMD MI325X | such as the NVIDIA H200 and AMD MI325X | https://www.whitehouse.gov/fact-sheets/2026/01/fact-sheet-president-donald-j-trump-takes-action-on-certain-advanced-computing-chips-to-protect-americas-economic-and-national-security/ |
| crs | Congress’s research service on who pays |  | it is unclear if any chips imported for domestic use will be subject to the tariff | https://www.everycrsreport.com/reports/LSB11409.html |
| goods | Value of goods that this duty stands for | $3.9 billion | This site’s arithmetic: the duties divided by the rate. |  |
| ruling | Supreme Court ruling on the 2025 tariffs | Feb. 20, 2026 | does not authorize the President to impose tariffs | https://storage.courtlistener.com/recap/gov.uscourts.cit.17092/gov.uscourts.cit.17092.25.0.pdf |
| refunds | Refunds sent to the Treasury for payment | $86.3 billion | approximately $86.3 billion in refunds have been sent to the U.S. Department of Treasury for disbursement | https://storage.courtlistener.com/recap/gov.uscourts.cit.17092/gov.uscourts.cit.17092.25.0.pdf |
| refunds_day | Day of that order | July 15, 2026 |  | https://storage.courtlistener.com/recap/gov.uscourts.cit.17092/gov.uscourts.cit.17092.25.0.pdf |
| suits | Lawsuits in which the court ordered new duty bills without the 2025 tariffs | 4,000 | The court has previously ordered reliquidation of entries in more than 4,000 lawsuits brought by individual importers | https://www.cit.uscourts.gov/sites/cit/files/26-123.pdf |
| suits_day | Day of that count | Oct. 8, 2026 |  | https://www.cit.uscourts.gov/sites/cit/files/26-123.pdf |
| class | Order for importers that did not sue | Dec. 18, 2026 | refunds subject to this class action have the potential to amount to more than $30 billion | https://www.cit.uscourts.gov/sites/cit/files/26-156.pdf |
