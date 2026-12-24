# Company gifts in six states

Table `company-state-gifts` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One gift from a tech company’s own funds to a candidate, party or committee in one of six states.

Note: Add counted_usd, not amount_usd: money that a company’s own committee passed on stands twice in the reports. These are not gifts by employees or their political committees.

- Rows: 3383
- CSV: [company-state-gifts.csv](company-state-gifts.csv)
- Key: `row_key`
- Shown on the site at: `#/analysis/company-money-in-california`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| organization_id | organizations | organization_id | 3381 | 0 |
| receiver_id | california-company-committees | receiver_id | 1087 | 2099 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| row_key | id | State and the register’s own number for the entry. Florida gives none: day, receiver and amount. |
| company | string | Company, under one name in every row. Not looked up: Uber reported $77.5 million to a committee it sponsors, from October 2025 to April 2026. |
| giver | string | Giver as filed. |
| state | string | State of the register. California includes San Francisco’s city register. |
| receiver | string | Who received it, as filed. |
| receiver_id | id | The register’s number for the receiver. The largest one in Washington State, COMPW--608, had reported $14.0 million in gifts from all givers by Dec. 11, 2026. Florida gives none. |
| receiver_kind | string | Candidate, party, ballot measure committee, the company’s own committee (it sponsors it by registration or name), or other committee. The groups are this site’s own. |
| day | date | Day of the gift. From January 2023. California’s companies report again in 2027. |
| amount_usd | usd | Amount as filed. Refunds are negative. Entries under $100 outside California are left out. |
| counted_usd | usd | Amount that counts in totals. Zero where a company’s own committee passed the money on. The page on five states lists gifts of at least $25,000. |
| same_dollars | string | Why a gift is not counted again. Blank for all others. |
| in_kind | string | Yes where goods or services were given instead of money. |
| report | string | Kind of report the row comes from. |
| filing | id | Number of the report. Florida gives none. |
| filing_url | url | The report or register. |
| second_url | url | California: the giver’s own report of the same gift, or the report of the committee that passed it on. |
| organization_id | id | Key of the company on this site. Blank for Apple. |

## Rows

First 20 of 3383 rows. The whole table is the CSV.

| row_key | company | giver | state | receiver | receiver_id | receiver_kind | day | amount_usd | counted_usd | same_dollars | in_kind | report | filing | filing_url | second_url | organization_id |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| IL-6730227 | Amazon | Aristotle Int’l Inc. FBO Amazon.com Services LLC | Illinois | Dave Syverson Campaign Committee | 8081 | Candidate | 2026-12-22 | 2000.00 | 2000.00 |  |  | Receiver’s report | 1031601 | https://www.elections.il.gov/CampaignDisclosure/DownloadCDDataFiles.aspx#receipt-6730227 |  | amazon |
| IL-6730370 | Amazon | Amazon.com Services, LLC | Illinois | William Davis for State Representative | 16392 | Candidate | 2026-12-21 | 1000.00 | 1000.00 |  |  | Receiver’s report | 1031652 | https://www.elections.il.gov/CampaignDisclosure/DownloadCDDataFiles.aspx#receipt-6730370 |  | amazon |
| IL-6730097 | Google | Google Client Services LLC | Illinois | New Democrats Caucus | 36899 | Other committee | 2026-12-21 | 5000.00 | 5000.00 |  |  | Receiver’s report | 1031544 | https://www.elections.il.gov/CampaignDisclosure/DownloadCDDataFiles.aspx#receipt-6730097 |  | google |
| IL-6730057 | Amazon | Amazon.com Services LLC | Illinois | Friends for Debra Silverstein | 22982 | Candidate | 2026-12-20 | 1000.00 | 1000.00 |  |  | Receiver’s report | 1031510 | https://www.elections.il.gov/CampaignDisclosure/DownloadCDDataFiles.aspx#receipt-6730057 |  | amazon |
| IL-6730039 | Google | Google Client Services LLC | Illinois | People for Yolonda Morris | 39543 | Candidate | 2026-12-19 | 1000.00 | 1000.00 |  |  | Receiver’s report | 1031507 | https://www.elections.il.gov/CampaignDisclosure/DownloadCDDataFiles.aspx#receipt-6730039 |  | google |
| IL-6730064 | Anthropic | Anthropic PBC | Illinois | Friends of Jehan Gordon | 20886 | Candidate | 2026-12-18 | 7300.00 | 7300.00 |  |  | Receiver’s report | 1031513 | https://www.elections.il.gov/CampaignDisclosure/DownloadCDDataFiles.aspx#receipt-6730064 |  | anthropic |
| IL-6730063 | Anthropic | Anthropic PBC | Illinois | Friends of Jehan Gordon | 20886 | Candidate | 2026-12-18 | 2700.00 | 2700.00 |  |  | Receiver’s report | 1031513 | https://www.elections.il.gov/CampaignDisclosure/DownloadCDDataFiles.aspx#receipt-6730063 |  | anthropic |
| IL-6730061 | Google | Google Client Services LLC | Illinois | Friends of Jehan Gordon | 20886 | Candidate | 2026-12-18 | 11600.00 | 11600.00 |  |  | Receiver’s report | 1031513 | https://www.elections.il.gov/CampaignDisclosure/DownloadCDDataFiles.aspx#receipt-6730061 |  | google |
| IL-6729984 | Google | Google Client Services | Illinois | Peters for Illinois | 35141 | Candidate | 2026-12-18 | 1000.00 | 1000.00 |  |  | Receiver’s report | 1031482 | https://www.elections.il.gov/CampaignDisclosure/DownloadCDDataFiles.aspx#receipt-6729984 |  | google |
| IL-6729912 | Google | Google Client Services | Illinois | Citizens for Carina | 40126 | Candidate | 2026-12-18 | 1000.00 | 1000.00 |  |  | Receiver’s report | 1031456 | https://www.elections.il.gov/CampaignDisclosure/DownloadCDDataFiles.aspx#receipt-6729912 |  | google |
| IL-6729797 | Google | Google Client Services LLC | Illinois | Chicagoland Chamber of Commerce PAC | 580 | Other committee | 2026-12-17 | 24100.00 | 24100.00 |  |  | Receiver’s report | 1031419 | https://www.elections.il.gov/CampaignDisclosure/DownloadCDDataFiles.aspx#receipt-6729797 |  | google |
| IL-6729778 | Google | Google Client Services LLC | Illinois | Faraci for Senate | 39258 | Candidate | 2026-12-17 | 1000.00 | 1000.00 |  |  | Receiver’s report | 1031416 | https://www.elections.il.gov/CampaignDisclosure/DownloadCDDataFiles.aspx#receipt-6729778 |  | google |
| WA-21934697 | Microsoft | Microsoft Corp. | Washington | Vanessa E. Kritzer (Vanessa Kritzer) | KRITV  103 | Candidate | 2026-12-16 | 1200.00 | 1200.00 |  |  | Receiver’s report | 110408186 | https://my.pdc.wa.gov/campaign/public/-/#/public/campaign-finance-report/110408186 |  | microsoft |
| IL-6729752 | Anthropic | Anthropic PBC | Illinois | Friends for Anna Moeller | 25879 | Candidate | 2026-12-16 | 1500.00 | 1500.00 |  |  | Receiver’s report | 1031402 | https://www.elections.il.gov/CampaignDisclosure/DownloadCDDataFiles.aspx#receipt-6729752 |  | anthropic |
| IL-6729272 | Amazon | Amazon.com Services LLC | Illinois | Citizens for Monique Scott | 38561 | Candidate | 2026-12-16 | 1000.00 | 1000.00 |  |  | Receiver’s report | 1031385 | https://www.elections.il.gov/CampaignDisclosure/DownloadCDDataFiles.aspx#receipt-6729272 |  | amazon |
| IL-6729245 | Amazon | Amazon International Inc | Illinois | Citizens for John M Cabello | 22261 | Candidate | 2026-12-16 | 1000.00 | 1000.00 |  |  | Receiver’s report | 1031369 | https://www.elections.il.gov/CampaignDisclosure/DownloadCDDataFiles.aspx#receipt-6729245 |  | amazon |
| IL-6729235 | Google | Google Client Services LLC | Illinois | Cochran for Illinois | 40957 | Candidate | 2026-12-16 | 1000.00 | 1000.00 |  |  | Receiver’s report | 1031363 | https://www.elections.il.gov/CampaignDisclosure/DownloadCDDataFiles.aspx#receipt-6729235 |  | google |
| WA-21928257 | Amazon | Amazon.com Services LLC | Washington | Diana H. Perez | PERED  683 | Candidate | 2026-12-14 | 1200.00 | 1200.00 |  |  | Receiver’s report | 110407932 | https://my.pdc.wa.gov/campaign/public/-/#/public/campaign-finance-report/110407932 |  | amazon |
| IL-6729180 | Anthropic | Anthropic PBC | Illinois | Friends of Ram | 34224 | Candidate | 2026-12-14 | 4000.00 | 4000.00 |  |  | Receiver’s report | 1031335 | https://www.elections.il.gov/CampaignDisclosure/DownloadCDDataFiles.aspx#receipt-6729180 |  | anthropic |
| WA-21939002 | Microsoft | Microsoft | Washington | Laurie Jinkins | JINKL  407 | Candidate | 2026-12-11 | 1200.00 | 1200.00 |  |  | Receiver’s report | 110408470 | https://my.pdc.wa.gov/campaign/public/-/#/public/campaign-finance-report/110408470 |  | microsoft |
