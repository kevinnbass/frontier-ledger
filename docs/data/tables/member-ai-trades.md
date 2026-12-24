# Reported trades in AI and chip companies

Table `member-ai-trades` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One trade in a listed AI or chip company that a sitting member of Congress reported.

Note: Say “reported by” the member and give the owner. A trade can belong to a spouse, a child or a trust. Amounts are ranges. A line does not show wrongdoing. Senate rows come from an earlier copy that was not compared again with the originals. A trade is one line in a report. manager_note quotes a report that says a manager or broker acted.

- Rows: 5073
- CSV: [member-ai-trades.csv](member-ai-trades.csv)
- Key: `trade_id`
- Shown on the site at: `#/analysis/member-ai-trades`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| bioguide | member-ai-trades-by-member | bioguide | 5073 | 0 |
| company_key | member-ai-trades-by-company | company_key | 5073 | 0 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| trade_id | id | Report ID and line number together. |
| bioguide | id | Congressional Bioguide ID of the member who filed. |
| member_key | id | Member key used in this site’s addresses. |
| member | string | Member who filed the report. The owner column says whose trade it was. |
| report_chamber | string | Chamber that received the report. It can differ from the member’s current chamber. |
| party | string | Party on this site’s roster. |
| state | string | State on this site’s roster. |
| company_key | id | Key of the company in member-ai-trades-by-company. |
| company | string | Company on the fixed list. |
| asset_as_filed | string | Asset name as the report gives it. Names in electronic House reports end with an asset code in brackets. |
| asset_type | string | Stock, option, corporate bond or another type, as coded by the filer. Some lines coded as corporate bonds name shares. For a scanned page, from the asset name, or “not stated”. |
| option_details | string | Terms or comment the report gives for an option. Blank for other assets and where the report gives none. |
| ticker | string | Ticker in the asset name or the Senate ticker column. Blank if the report gives none. |
| transaction | string | Purchase, sale or exchange. A partial sale is a sale. “Not legible” if the page shows no mark. |
| transaction_as_filed | string | Entry in the report. In House reports P is a purchase, S a sale and E an exchange. For a scanned page, the column marked. |
| transaction_date | date | Date of the trade as filed. |
| report_date | date | Date the report was filed. The House index used runs through Dec. 22, 2026. |
| owner | string | Owner as filed: self, spouse, dependent child, joint, trust or not stated. If the trade’s own entry is blank, the owner given for the account is used. Trust means neither gives an owner and the account line names a trust. |
| owner_as_filed | string | Owner entry in the report. House codes are SP for spouse, DC for dependent child and JT for joint. Blank if the report leaves it blank. |
| account_owner_as_filed | string | Owner code the House report gives for that account, if any. |
| account_names_trust | string | Yes if the report’s line for the account names a trust. The account line itself can name a relative and is left to the official report. The name of a bank does not count. “Not recorded” on scanned pages whose line gives an owner code. |
| amount_as_filed | string | Range of the amount as filed. A few House lines give one exact sum. “Not legible” if the page shows no mark. |
| amount_low_usd | usd | Low end of the range. Do not add these up as trade values. |
| amount_high_usd | usd | High end of the range. Blank for an open range such as over $1,000,000 and if not legible. |
| amended | string | Yes if the line is marked as amended or stands in more than one report. It then counts once. |
| report_id | id | House document number or Senate report ID. |
| report_line | integer | Position of the trade in the report. For a scanned page, the page number times 100 plus the line on the page. |
| report_url | url | Official report. Senate links open after accepting the terms on the Senate’s page. |
| how_read | string | How this row was read: the text layer of an electronic House report, a scanned House page read by machine and compared, or an earlier copy of the Senate report. The machine read all 1,834 pages of 262 scanned House reports. A check of 120 of these rows against the page found 2 errors, since corrected. A second check of 120 found 0. |
| page | integer | Page of the report’s PDF, counting the first page as 1. Blank for Senate rows. |
| not_legible | list | Cells the scanned page leaves without a readable mark: transaction, amount or both. Blank if every cell was read. |
| manager_note | string | The report’s own words where an electronic House report says that a manager, adviser or broker runs the account or made the trade. A blank is not a statement. An account’s name alone, such as Managed Account, is not taken. Scanned House reports were not searched for such words. No Senate line counted here has them. |

## Rows

First 20 of 5073 rows. The whole table is the CSV.

| trade_id | bioguide | member_key | member | report_chamber | party | state | company_key | company | asset_as_filed | asset_type | option_details | ticker | transaction | transaction_as_filed | transaction_date | report_date | owner | owner_as_filed | account_owner_as_filed | account_names_trust | amount_as_filed | amount_low_usd | amount_high_usd | amended | report_id | report_line | report_url | how_read | page | not_legible | manager_note |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 20025151-8 | W000816 | williams-tx | Roger Williams | House | R | TX | nvidia | Nvidia | NVIDIA Corporation - Common Stock (NVDA) [ST] | stock |  | NVDA | sale | S | 2019-03-01 | 2024-06-12 | spouse | SP | SP | no | $1,001 - $15,000 | 1001 | 15000 | no | 20025151 | 8 | https://disclosures-clerk.house.gov/public_disc/ptr-pdfs/2024/20025151.pdf | text layer | 2 |  |  |
| 20035402-155 | M001208 | mcbath | Lucy McBath | House | D | GA | alphabet | Alphabet | Alphabet Inc. - Class C Capital Stock (GOOG) [ST] | stock |  | GOOG | purchase | P | 2019-08-23 | 2026-12-22 | spouse | SP | SP | no | $1,001 - $15,000 | 1001 | 15000 | no | 20035402 | 155 | https://disclosures-clerk.house.gov/public_disc/ptr-pdfs/2026/20035402.pdf | text layer | 18 |  |  |
| 20035402-337 | M001208 | mcbath | Lucy McBath | House | D | GA | apple | Apple | Apple Inc. - Common Stock (AAPL) [ST] | stock |  | AAPL | purchase | P | 2019-08-23 | 2026-12-22 | spouse | SP | SP | no | $1,001 - $15,000 | 1001 | 15000 | no | 20035402 | 337 | https://disclosures-clerk.house.gov/public_disc/ptr-pdfs/2026/20035402.pdf | text layer | 38 |  |  |
| 20035402-630 | M001208 | mcbath | Lucy McBath | House | D | GA | broadcom | Broadcom | Broadcom Inc. - Common Stock (AVGO) [ST] | stock |  | AVGO | purchase | P | 2019-08-23 | 2026-12-22 | spouse | SP | SP | no | $1,001 - $15,000 | 1001 | 15000 | no | 20035402 | 630 | https://disclosures-clerk.house.gov/public_disc/ptr-pdfs/2026/20035402.pdf | text layer | 70 |  |  |
| 20035402-1424 | M001208 | mcbath | Lucy McBath | House | D | GA | intel | Intel | Intel Corporation - Common Stock (INTC) [ST] | stock |  | INTC | purchase | P | 2019-08-23 | 2026-12-22 | spouse | SP | SP | no | $1,001 - $15,000 | 1001 | 15000 | no | 20035402 | 1424 | https://disclosures-clerk.house.gov/public_disc/ptr-pdfs/2026/20035402.pdf | text layer | 158 |  |  |
| 20035402-1447 | M001208 | mcbath | Lucy McBath | House | D | GA | ibm | IBM | International Business Machines Corporation Common Stock (IBM) [ST] | stock |  | IBM | purchase | P | 2019-08-23 | 2026-12-22 | spouse | SP | SP | no | $1,001 - $15,000 | 1001 | 15000 | no | 20035402 | 1447 | https://disclosures-clerk.house.gov/public_disc/ptr-pdfs/2026/20035402.pdf | text layer | 161 |  |  |
| 20035402-1793 | M001208 | mcbath | Lucy McBath | House | D | GA | meta | Meta | Meta Platforms, Inc. - Class A (FB) [ST] | stock |  | FB | purchase | P | 2019-08-23 | 2026-12-22 | spouse | SP | SP | no | $1,001 - $15,000 | 1001 | 15000 | no | 20035402 | 1793 | https://disclosures-clerk.house.gov/public_disc/ptr-pdfs/2026/20035402.pdf | text layer | 199 |  |  |
| 20035402-1861 | M001208 | mcbath | Lucy McBath | House | D | GA | microsoft | Microsoft | Microsoft Corporation - Common Stock (MSFT) [ST] | stock |  | MSFT | purchase | P | 2019-08-23 | 2026-12-22 | spouse | SP | SP | no | $1,001 - $15,000 | 1001 | 15000 | no | 20035402 | 1861 | https://disclosures-clerk.house.gov/public_disc/ptr-pdfs/2026/20035402.pdf | text layer | 207 |  |  |
| 20035402-2063 | M001208 | mcbath | Lucy McBath | House | D | GA | nvidia | Nvidia | NVIDIA Corporation - Common Stock (NVDA) [ST] | stock |  | NVDA | purchase | P | 2019-08-23 | 2026-12-22 | spouse | SP | SP | no | $1,001 - $15,000 | 1001 | 15000 | no | 20035402 | 2063 | https://disclosures-clerk.house.gov/public_disc/ptr-pdfs/2026/20035402.pdf | text layer | 229 |  |  |
| 20035402-2119 | M001208 | mcbath | Lucy McBath | House | D | GA | oracle | Oracle | Oracle Corporation Common Stock (ORCL) [ST] | stock |  | ORCL | purchase | P | 2019-08-23 | 2026-12-22 | spouse | SP | SP | no | $1,001 - $15,000 | 1001 | 15000 | no | 20035402 | 2119 | https://disclosures-clerk.house.gov/public_disc/ptr-pdfs/2026/20035402.pdf | text layer | 235 |  |  |
| 20035402-2391 | M001208 | mcbath | Lucy McBath | House | D | GA | salesforce | Salesforce | Salesforce, Inc. Common Stock (CRM) [ST] | stock |  | CRM | purchase | P | 2019-08-23 | 2026-12-22 | spouse | SP | SP | no | $1,001 - $15,000 | 1001 | 15000 | no | 20035402 | 2391 | https://disclosures-clerk.house.gov/public_disc/ptr-pdfs/2026/20035402.pdf | text layer | 265 |  |  |
| 20023082-79 | A000372 | allen | Rick W. Allen | House | R | GA | microsoft | Microsoft | Microsoft Corporation (MSFT) [ST] | stock |  | MSFT | purchase | P | 2019-08-27 | 2023-08-10 | not stated |  |  | no | $15,001 - $50,000 | 15001 | 50000 | no | 20023082 | 79 | https://disclosures-clerk.house.gov/public_disc/ptr-pdfs/2023/20023082.pdf | text layer | 9 |  |  |
| 20023082-19 | A000372 | allen | Rick W. Allen | House | R | GA | amazon | Amazon | Amazon.com, Inc. (AMZN) [ST] | stock |  | AMZN | purchase | P | 2019-09-10 | 2023-08-10 | not stated |  |  | no | $15,001 - $50,000 | 15001 | 50000 | no | 20023082 | 19 | https://disclosures-clerk.house.gov/public_disc/ptr-pdfs/2023/20023082.pdf | text layer | 3 |  |  |
| 20035402-207 | M001208 | mcbath | Lucy McBath | House | D | GA | amazon | Amazon | Amazon.com, Inc. - Common Stock (AMZN) [ST] | stock |  | AMZN | sale | S | 2019-09-26 | 2026-12-22 | spouse | SP | SP | no | $1,001 - $15,000 | 1001 | 15000 | no | 20035402 | 207 | https://disclosures-clerk.house.gov/public_disc/ptr-pdfs/2026/20035402.pdf | text layer | 24 |  |  |
| 20035402-209 | M001208 | mcbath | Lucy McBath | House | D | GA | amazon | Amazon | Amazon.com, Inc. - Common Stock (AMZN) [ST] | stock |  | AMZN | purchase | P | 2019-11-27 | 2026-12-22 | spouse | SP | SP | no | $1,001 - $15,000 | 1001 | 15000 | no | 20035402 | 209 | https://disclosures-clerk.house.gov/public_disc/ptr-pdfs/2026/20035402.pdf | text layer | 24 |  |  |
| 20023082-18 | A000372 | allen | Rick W. Allen | House | R | GA | alphabet | Alphabet | Alphabet Inc. - Class A (GOOGL) [ST] | stock |  | GOOGL | purchase | P | 2019-12-27 | 2023-08-10 | spouse | SP | SP | no | $15,001 - $50,000 | 15001 | 50000 | no | 20023082 | 18 | https://disclosures-clerk.house.gov/public_disc/ptr-pdfs/2023/20023082.pdf | text layer | 3 |  |  |
| 20035402-190 | M001208 | mcbath | Lucy McBath | House | D | GA | amazon | Amazon | Amazon.com, Inc. - Common Stock (AMZN) [ST] | stock |  | AMZN | sale | S (partial) | 2019-12-30 | 2026-12-22 | spouse | SP | SP | no | $1,001 - $15,000 | 1001 | 15000 | no | 20035402 | 190 | https://disclosures-clerk.house.gov/public_disc/ptr-pdfs/2026/20035402.pdf | text layer | 22 |  |  |
| 20023082-17 | A000372 | allen | Rick W. Allen | House | R | GA | alphabet | Alphabet | Alphabet Inc. - Class A (GOOGL) [ST] | stock |  | GOOGL | purchase | P | 2020-02-28 | 2023-08-10 | spouse | SP |  | no | $15,001 - $50,000 | 15001 | 50000 | yes | 20023082 | 17 | https://disclosures-clerk.house.gov/public_disc/ptr-pdfs/2023/20023082.pdf | text layer | 3 |  |  |
| 20035402-129 | M001208 | mcbath | Lucy McBath | House | D | GA | alphabet | Alphabet | Alphabet Inc. - Class A Common Stock (GOOGL) [ST] | stock |  | GOOGL | purchase | P | 2020-03-05 | 2026-12-22 | spouse | SP | SP | no | $1,001 - $15,000 | 1001 | 15000 | no | 20035402 | 129 | https://disclosures-clerk.house.gov/public_disc/ptr-pdfs/2026/20035402.pdf | text layer | 15 |  |  |
| 20035402-157 | M001208 | mcbath | Lucy McBath | House | D | GA | alphabet | Alphabet | Alphabet Inc. - Class C Capital Stock (GOOG) [ST] | stock |  | GOOG | purchase | P | 2020-03-05 | 2026-12-22 | spouse | SP | SP | no | $1,001 - $15,000 | 1001 | 15000 | no | 20035402 | 157 | https://disclosures-clerk.house.gov/public_disc/ptr-pdfs/2026/20035402.pdf | text layer | 18 |  |  |
