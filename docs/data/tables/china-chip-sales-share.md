# Government share and duty on chip sales to China

Table `china-chip-sales-share` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One share of sales or import duty that a company or a proclamation ties to chip sales to China.

Note: A share of sales and a duty on imports are different things. The 15% share rests on what officials said, not on a published rule.

- Rows: 6
- CSV: [china-chip-sales-share.csv](china-chip-sales-share.csv)
- Key: `entry_id`
- Shown on the site at: `#/analysis/government-shares-in-chip-companies`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| entry_id | id | Short key of the row. |
| company | string | Company or companies the row is about. |
| what | string | What the government would take or takes. |
| rate | string | The rate as the record prints it. |
| standing | string | What the rate rests on: an expectation of officials with no rule published, the president’s words, a proclamation, or a condition of export licenses. |
| quote | string | Words of the record, exact. |
| paper | string | Name of the record. |
| source_url | url | Address of the record. |
| source_sha256 | string | Checksum of the saved copy. |
| saved_day | date | Day the copy was saved. |
| note | string | What a reader should know about this row. |
| since_label | string | Month or day from which it applies, the month of the licenses it goes with, or the last day the report covers. |

## Rows

All 6 rows.

| entry_id | company | what | rate | standing | quote | paper | source_url | source_sha256 | saved_day | note | since_label |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| nvidia-15 | Nvidia | Share of sales of the H20 chip | 15% or more | expectation of officials, no rule published | In August 2025, the USG granted licenses that would allow us to ship certain H20 products to certain China-based customers. … USG officials expressed an expectation that the USG will receive 15% or more of the revenue generated from licensed sales of our products, but the USG did not publish a regulation codifying such requirement. | Nvidia, Form 10-K for Jan. 25, 2026 | https://www.sec.gov/Archives/edgar/data/1045810/000104581026000021/nvda-20260125.htm | ff08f2e51ff4f08764f849f0b549fd85c60f3672b66436fe22630d00f8b3e8fc | 2026-12-24 | The company reports about $60 million in H20 sales under those licenses. The papers read do not say that a share was paid. | licenses of August 2025 |
| nvidia-president | Nvidia | Share of sales of the H20 chip, in the president’s words | 15% | words of the president, no rule published | And he said, "Would you make it 15?" So we negotiate a little deal. | The president’s news conference, official transcript, Aug. 11, 2025 | https://www.govinfo.gov/content/pkg/DCPD-202500841/html/DCPD-202500841.htm | 52ac50dfe50bd45e70ed9941def8bb536cbe70d20dd69f260873d8c7532c99c0 | 2026-12-24 | Said at a news conference. “He” is Jensen Huang, head of Nvidia. The president said he had first asked for 20 percent. AMD is named only in a reporter’s question. No rule followed, by the companies’ reports. | said on Aug. 11, 2025 |
| amd-15 | AMD | Share of sales of the MI308 chip | 15% | expectation of officials, no rule published | In August 2025, U.S. government officials expressed an expectation that the U.S. government will receive 15% of the revenue generated from licensed MI308 sales to China. However, to date, the U.S. government has not published a regulation establishing such requirement. | AMD, Form 10-Q, Nov. 4, 2026 | https://www.sec.gov/Archives/edgar/data/2488/000000248826000191/amd-20260926.htm | 14663f87a6531f7b1eba1b4e743ee780fa1c65733225b09dbc0cd2371be8e4a8 | 2026-12-24 | The company reports about $390 million in MI308 sales to China in the quarter ended Dec. 27, 2025. Its report of Nov. 4, 2026, still says no rule was published. The papers read do not say that a share was paid. | since August 2025 |
| duty-25 | Nvidia, AMD and others | Duty on some advanced chips brought into the United States | 25% | proclamation of the President | imports of Covered Products will be subject to a 25 percent ad valorem duty rate. This tariff shall be effective with respect to goods entered for consumption, or withdrawn from warehouse for consumption, on or after 12:01 a.m. eastern standard time on January 15, 2026 | Proclamation, Federal Register, Jan. 20, 2026 | https://www.federalregister.gov/documents/2026/01/20/2026-01052/adjusting-imports-of-semiconductors-semiconductor-manufacturing-equipment-and-their-derivative | 6403082c63213ded56973d7025abf89e2ccdde1f3fbd7f72391ee0afb60b742d | 2026-12-24 | A duty on imports, not a share of sales. Chips for data centers and other uses in the United States are exempt. | since Jan. 15, 2026 |
| nvidia-h200 | Nvidia | Duty on H200 chips that pass through the United States on their way to China | 25% | condition of export licenses | As a result, any H200s shipped under the licensing program were subject to a 25% tariff upon importation into the United States. We were unable to pass along any of the tariff to our customers. | Nvidia, Form 10-Q for Oct. 25, 2026 | https://www.sec.gov/Archives/edgar/data/1045810/000104581026000101/nvda-20261025.htm | 18464f944861fc0ef66335f821cfe81d70951702e0af06580af6714874a0b34d | 2026-12-24 | The report does not give the sum of the duty. Nvidia said in November 2026 that it no longer ships the chip to China. | report to Oct. 25, 2026 |
| amd-mi325 | AMD | Duty on MI325 chips that pass through the United States on their way to China | 25% | condition of export licenses | any MI325 shipped under the licenses will be subject to a 25% tariff upon importation into the United States for the inspection. | AMD, Form 10-Q, Nov. 4, 2026 | https://www.sec.gov/Archives/edgar/data/2488/000000248826000191/amd-20260926.htm | 14663f87a6531f7b1eba1b4e743ee780fa1c65733225b09dbc0cd2371be8e4a8 | 2026-12-24 | The report does not give the sum of the duty. | report to Sept. 26, 2026 |
