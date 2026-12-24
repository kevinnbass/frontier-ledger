# AI stock trades reported after day 45

Table `late-ai-stock-reports` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One trade in a listed AI or chip company first reported more than 45 days after it.

Note: Say “filed more than 45 days after the trade”. Whether an exception applied or a fee was paid is not public in these files. The trade can belong to a spouse, a child or a trust.

- Rows: 923
- CSV: [late-ai-stock-reports.csv](late-ai-stock-reports.csv)
- Key: `trade_id`
- Shown on the site at: `#/analysis/late-ai-stock-reports`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| trade_id | member-ai-trades | trade_id | 923 | 0 |
| bioguide | late-ai-stock-reports-by-member | bioguide | 923 | 0 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| trade_id | id | Trade in member-ai-trades. |
| bioguide | id | Congressional Bioguide ID of the member who filed. |
| member_key | id | Member key used in this site’s addresses. |
| member | string | Member who filed the report. The owner column says whose trade it was. |
| report_chamber | string | Chamber that received the report. |
| party | string | Party on this site’s roster. |
| state | string | State on this site’s roster. |
| company_key | id | Key of the company in member-ai-trades-by-company. |
| company | string | Company on the fixed list. |
| transaction | string | Purchase, sale or exchange. |
| owner | string | Owner as filed: self, spouse, dependent child, joint, trust or not stated. |
| amount_as_filed | string | Range of the amount as filed. |
| transaction_date | date | Date of the trade as filed. |
| first_report_date | date | Filing date of the first trade report that has the trade. A later amendment does not count, and neither does an annual report. |
| days_to_report | integer | Days from the trade to that filing. The law’s limit is 45 days after the trade and 30 days after the member learns of it. By law a late fee is at least $200 and is due only when a report comes more than 30 days past its due date. |
| delay | string | Group of days_to_report. |
| told_date | date | Date on which the member was told of the trade, as the House report prints it. Blank for Senate rows and for two House lines that print a date before the trade. |
| told | string | Whether told_date lies by day 45 or after it. Blank without a date. |
| note | string | What the reader of one row should know. For six trades it says that the report on the other side of the exchange, the fund, was filed on April 16, 2024. For two it gives a notification date that lies before the trade. |
| annual_report | string | Date of an annual report that had shown the trade before the first trade report did. “None found”, or “not searched” for senators and for one scanned annual report of the House. |
| annual_report_date | date | The same date in digits. Blank if none was found or searched. |
| annual_report_match | string | Same day, or other day if the annual report dates the trade one to three days off. |
| annual_report_url | url | Official address of that annual report. |
| in_largest_report | string | Yes for the trades of report 20035402, filed on Dec. 22, 2026, which holds the most late trades. The page on this table also cites an Associated Press report of March 31, 2025. |
| report_opened | string | Yes if this report was opened for this table. No for Senate rows, whose site refused automated visits. |
| report_id | id | House document number or Senate report ID. |
| report_url | url | Official report. Senate links open after accepting the terms on the Senate’s page. |

## Rows

First 20 of 923 rows. The whole table is the CSV.

| trade_id | bioguide | member_key | member | report_chamber | party | state | company_key | company | transaction | owner | amount_as_filed | transaction_date | first_report_date | days_to_report | delay | told_date | told | note | annual_report | annual_report_date | annual_report_match | annual_report_url | in_largest_report | report_opened | report_id | report_url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 20035402-1424 | M001208 | mcbath | Lucy McBath | House | D | GA | intel | Intel | purchase | spouse | $1,001 - $15,000 | 2019-08-23 | 2026-12-22 | 2678 | More than 365 days | 2019-08-31 | by day 45 |  | None found |  |  |  | yes | yes | 20035402 | https://disclosures-clerk.house.gov/public_disc/ptr-pdfs/2026/20035402.pdf |
| 20035402-1447 | M001208 | mcbath | Lucy McBath | House | D | GA | ibm | IBM | purchase | spouse | $1,001 - $15,000 | 2019-08-23 | 2026-12-22 | 2678 | More than 365 days | 2019-08-31 | by day 45 |  | None found |  |  |  | yes | yes | 20035402 | https://disclosures-clerk.house.gov/public_disc/ptr-pdfs/2026/20035402.pdf |
| 20035402-155 | M001208 | mcbath | Lucy McBath | House | D | GA | alphabet | Alphabet | purchase | spouse | $1,001 - $15,000 | 2019-08-23 | 2026-12-22 | 2678 | More than 365 days | 2019-08-31 | by day 45 |  | None found |  |  |  | yes | yes | 20035402 | https://disclosures-clerk.house.gov/public_disc/ptr-pdfs/2026/20035402.pdf |
| 20035402-1793 | M001208 | mcbath | Lucy McBath | House | D | GA | meta | Meta | purchase | spouse | $1,001 - $15,000 | 2019-08-23 | 2026-12-22 | 2678 | More than 365 days | 2019-08-31 | by day 45 |  | None found |  |  |  | yes | yes | 20035402 | https://disclosures-clerk.house.gov/public_disc/ptr-pdfs/2026/20035402.pdf |
| 20035402-1861 | M001208 | mcbath | Lucy McBath | House | D | GA | microsoft | Microsoft | purchase | spouse | $1,001 - $15,000 | 2019-08-23 | 2026-12-22 | 2678 | More than 365 days | 2019-08-31 | by day 45 |  | None found |  |  |  | yes | yes | 20035402 | https://disclosures-clerk.house.gov/public_disc/ptr-pdfs/2026/20035402.pdf |
| 20035402-2063 | M001208 | mcbath | Lucy McBath | House | D | GA | nvidia | Nvidia | purchase | spouse | $1,001 - $15,000 | 2019-08-23 | 2026-12-22 | 2678 | More than 365 days | 2019-08-31 | by day 45 |  | None found |  |  |  | yes | yes | 20035402 | https://disclosures-clerk.house.gov/public_disc/ptr-pdfs/2026/20035402.pdf |
| 20035402-2119 | M001208 | mcbath | Lucy McBath | House | D | GA | oracle | Oracle | purchase | spouse | $1,001 - $15,000 | 2019-08-23 | 2026-12-22 | 2678 | More than 365 days | 2019-08-31 | by day 45 |  | None found |  |  |  | yes | yes | 20035402 | https://disclosures-clerk.house.gov/public_disc/ptr-pdfs/2026/20035402.pdf |
| 20035402-2391 | M001208 | mcbath | Lucy McBath | House | D | GA | salesforce | Salesforce | purchase | spouse | $1,001 - $15,000 | 2019-08-23 | 2026-12-22 | 2678 | More than 365 days | 2019-08-31 | by day 45 |  | None found |  |  |  | yes | yes | 20035402 | https://disclosures-clerk.house.gov/public_disc/ptr-pdfs/2026/20035402.pdf |
| 20035402-337 | M001208 | mcbath | Lucy McBath | House | D | GA | apple | Apple | purchase | spouse | $1,001 - $15,000 | 2019-08-23 | 2026-12-22 | 2678 | More than 365 days | 2019-08-31 | by day 45 |  | None found |  |  |  | yes | yes | 20035402 | https://disclosures-clerk.house.gov/public_disc/ptr-pdfs/2026/20035402.pdf |
| 20035402-630 | M001208 | mcbath | Lucy McBath | House | D | GA | broadcom | Broadcom | purchase | spouse | $1,001 - $15,000 | 2019-08-23 | 2026-12-22 | 2678 | More than 365 days | 2019-08-31 | by day 45 |  | None found |  |  |  | yes | yes | 20035402 | https://disclosures-clerk.house.gov/public_disc/ptr-pdfs/2026/20035402.pdf |
| 20035402-207 | M001208 | mcbath | Lucy McBath | House | D | GA | amazon | Amazon | sale | spouse | $1,001 - $15,000 | 2019-09-26 | 2026-12-22 | 2644 | More than 365 days | 2019-09-30 | by day 45 |  | None found |  |  |  | yes | yes | 20035402 | https://disclosures-clerk.house.gov/public_disc/ptr-pdfs/2026/20035402.pdf |
| 20035402-209 | M001208 | mcbath | Lucy McBath | House | D | GA | amazon | Amazon | purchase | spouse | $1,001 - $15,000 | 2019-11-27 | 2026-12-22 | 2582 | More than 365 days | 2019-11-30 | by day 45 |  | None found |  |  |  | yes | yes | 20035402 | https://disclosures-clerk.house.gov/public_disc/ptr-pdfs/2026/20035402.pdf |
| 20035402-190 | M001208 | mcbath | Lucy McBath | House | D | GA | amazon | Amazon | sale | spouse | $1,001 - $15,000 | 2019-12-30 | 2026-12-22 | 2549 | More than 365 days | 2019-12-31 | by day 45 |  | None found |  |  |  | yes | yes | 20035402 | https://disclosures-clerk.house.gov/public_disc/ptr-pdfs/2026/20035402.pdf |
| 20035402-129 | M001208 | mcbath | Lucy McBath | House | D | GA | alphabet | Alphabet | purchase | spouse | $1,001 - $15,000 | 2020-03-05 | 2026-12-22 | 2483 | More than 365 days | 2020-03-31 | by day 45 |  | None found |  |  |  | yes | yes | 20035402 | https://disclosures-clerk.house.gov/public_disc/ptr-pdfs/2026/20035402.pdf |
| 20035402-157 | M001208 | mcbath | Lucy McBath | House | D | GA | alphabet | Alphabet | purchase | spouse | $1,001 - $15,000 | 2020-03-05 | 2026-12-22 | 2483 | More than 365 days | 2020-03-31 | by day 45 |  | None found |  |  |  | yes | yes | 20035402 | https://disclosures-clerk.house.gov/public_disc/ptr-pdfs/2026/20035402.pdf |
| 20035402-187 | M001208 | mcbath | Lucy McBath | House | D | GA | amazon | Amazon | purchase | spouse | $1,001 - $15,000 | 2020-03-05 | 2026-12-22 | 2483 | More than 365 days | 2020-03-31 | by day 45 |  | None found |  |  |  | yes | yes | 20035402 | https://disclosures-clerk.house.gov/public_disc/ptr-pdfs/2026/20035402.pdf |
| 20035402-1882 | M001208 | mcbath | Lucy McBath | House | D | GA | microsoft | Microsoft | purchase | spouse | $1,001 - $15,000 | 2020-03-05 | 2026-12-22 | 2483 | More than 365 days | 2020-03-31 | by day 45 |  | None found |  |  |  | yes | yes | 20035402 | https://disclosures-clerk.house.gov/public_disc/ptr-pdfs/2026/20035402.pdf |
| 20035402-352 | M001208 | mcbath | Lucy McBath | House | D | GA | apple | Apple | purchase | spouse | $1,001 - $15,000 | 2020-03-05 | 2026-12-22 | 2483 | More than 365 days | 2020-03-31 | by day 45 |  | None found |  |  |  | yes | yes | 20035402 | https://disclosures-clerk.house.gov/public_disc/ptr-pdfs/2026/20035402.pdf |
| 20035402-128 | M001208 | mcbath | Lucy McBath | House | D | GA | alphabet | Alphabet | sale | spouse | $1,001 - $15,000 | 2020-04-16 | 2026-12-22 | 2441 | More than 365 days | 2020-04-30 | by day 45 |  | None found |  |  |  | yes | yes | 20035402 | https://disclosures-clerk.house.gov/public_disc/ptr-pdfs/2026/20035402.pdf |
| 20035402-158 | M001208 | mcbath | Lucy McBath | House | D | GA | alphabet | Alphabet | sale | spouse | $1,001 - $15,000 | 2020-04-16 | 2026-12-22 | 2441 | More than 365 days | 2020-04-30 | by day 45 |  | None found |  |  |  | yes | yes | 20035402 | https://disclosures-clerk.house.gov/public_disc/ptr-pdfs/2026/20035402.pdf |
