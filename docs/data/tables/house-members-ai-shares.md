# House members’ shares in AI companies

Table `house-members-ai-shares` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One reported row of shares, options or stock units in a listed AI or chip company in a House member’s report for 2025.

Note: Say “listed in the report of” the member and give the owner. A holding can belong to a spouse or child. Values are ranges at the end of 2025. Never add them up. Funds are left out. The Senate is not covered.

- Rows: 946
- CSV: [house-members-ai-shares.csv](house-members-ai-shares.csv)
- Key: `holding_id`
- Shown on the site at: `#/analysis/house-members-ai-shares`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| bioguide | house-members-ai-shares-by-member | bioguide | 946 | 0 |
| company_key | house-members-ai-shares-by-company | company_key | 946 | 0 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| holding_id | id | Report number and line together. |
| bioguide | id | Congressional Bioguide ID of the member who filed. |
| member_key | id | Member key used in this site’s addresses. |
| member | string | Member who filed the report. The owner column says whose holding it is. |
| party | string | Party on this site’s roster. |
| state | string | State on this site’s roster. |
| company_key | id | Key of the company in house-members-ai-shares-by-company. |
| company | string | Company on the fixed list of member-ai-trades. |
| ticker | string | Stock symbol the report prints. Blank if it prints none. DVMT is an older class of Dell shares. |
| asset_as_filed | string | Name of the asset as the report prints it. |
| kind | string | Share, option or restricted stock unit. Individual shares inside plans count. Plans themselves, funds and bonds are excluded. |
| option_details | string | The report’s own words on an option. Blank for other lines. |
| owner | string | Asset row owner if given. One Microsoft row is classified as joint from its account heading. Other blank rows stay unassigned even where the account names a spouse. |
| value_as_filed | string | Value at the end of 2025 as the report prints it, in most reports a range. Never add these up. |
| account_as_filed | string | Account the report names above the asset. Accounts inside others are joined by an arrow. Blank if none is named. |
| retirement_account | string | Yes for a retirement account in the account heading. No for another heading. Not stated without a heading. Descriptions are excluded. |
| report_id | id | House document number. |
| report_type | string | Annual report, or the latest amendment that replaces it. |
| report_date | date | Date the report was filed, from the House index. |
| page | integer | Page of the report’s PDF, counting the first page as 1. |
| how_read | string | Text: an electronic report read by program. Picture: a scanned report read by eye. For the electronic reports one line of each member found was looked at in the PDF, 94 in all, and 60 more drawn at random. All 154 agreed. Then 25 reports drawn at random were read whole. They hold 112 such lines, and the program had missed 0. None of the 25 was a picture. |
| note | string | What a reader must know about this line. Blank for most. |
| report_url | url | Official report at the Clerk of the House. |

## Rows

First 20 of 946 rows. The whole table is the CSV.

| holding_id | bioguide | member_key | member | party | state | company_key | company | ticker | asset_as_filed | kind | option_details | owner | value_as_filed | account_as_filed | retirement_account | report_id | report_type | report_date | page | how_read | note | report_url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 10078366-46 | A000055 | aderholt | Robert B. Aderholt | R | AL | alphabet | Alphabet | GOOGL | Alphabet Inc. - Class A Common Stock (GOOGL) [ST] | share |  | not stated | $1,001 - $15,000 | Robert B Aderholt - Individual TOD | no | 10078366 | annual report | 2026-08-13 | 4 | text |  | https://disclosures-clerk.house.gov/public_disc/financial-pdfs/2025/10078366.pdf |
| 10078366-56 | A000055 | aderholt | Robert B. Aderholt | R | AL | broadcom | Broadcom | AVGO | Broadcom Inc. - Common Stock (AVGO) [ST] | share |  | not stated | $1,001 - $15,000 | Robert B Aderholt - Individual TOD | no | 10078366 | annual report | 2026-08-13 | 5 | text |  | https://disclosures-clerk.house.gov/public_disc/financial-pdfs/2025/10078366.pdf |
| 10078366-87 | A000055 | aderholt | Robert B. Aderholt | R | AL | ibm | IBM | IBM | International Business Machines Corporation Common Stock (IBM) [ST] | share |  | not stated | $1,001 - $15,000 | Robert B Aderholt - Individual TOD | no | 10078366 | annual report | 2026-08-13 | 8 | text |  | https://disclosures-clerk.house.gov/public_disc/financial-pdfs/2025/10078366.pdf |
| 10078366-98 | A000055 | aderholt | Robert B. Aderholt | R | AL | meta | Meta | META | Meta Platforms, Inc. - Class A Common Stock (META) [ST] | share |  | not stated | $1,001 - $15,000 | Robert B Aderholt - Individual TOD | no | 10078366 | annual report | 2026-08-13 | 9 | text |  | https://disclosures-clerk.house.gov/public_disc/financial-pdfs/2025/10078366.pdf |
| 10078366-100 | A000055 | aderholt | Robert B. Aderholt | R | AL | microsoft | Microsoft | MSFT | Microsoft Corporation - Common Stock (MSFT) [ST] | share |  | not stated | $1,001 - $15,000 | Robert B Aderholt - Individual TOD | no | 10078366 | annual report | 2026-08-13 | 9 | text |  | https://disclosures-clerk.house.gov/public_disc/financial-pdfs/2025/10078366.pdf |
| 10078366-115 | A000055 | aderholt | Robert B. Aderholt | R | AL | qualcomm | Qualcomm | QCOM | QUALCOMM Incorporated - Common Stock (QCOM) [ST] | share |  | not stated | $1,001 - $15,000 | Robert B Aderholt - Individual TOD | no | 10078366 | annual report | 2026-08-13 | 11 | text |  | https://disclosures-clerk.house.gov/public_disc/financial-pdfs/2025/10078366.pdf |
| 10078366-144 | A000055 | aderholt | Robert B. Aderholt | R | AL | apple | Apple | AAPL | Apple Inc. (AAPL) [ST] | share |  | not stated | $1,001 - $15,000 | Webull Financial LLC | no | 10078366 | annual report | 2026-08-13 | 13 | text |  | https://disclosures-clerk.house.gov/public_disc/financial-pdfs/2025/10078366.pdf |
| 10078366-151 | A000055 | aderholt | Robert B. Aderholt | R | AL | tesla | Tesla | TSLA | Tesla, Inc. (TSLA) [ST] | share |  | not stated | $1 - $1,000 | Webull Financial LLC | no | 10078366 | annual report | 2026-08-13 | 14 | text |  | https://disclosures-clerk.house.gov/public_disc/financial-pdfs/2025/10078366.pdf |
| 10076207-47 | A000379 | alford | Mark Alford | R | MO | amazon | Amazon | AMZN | Amazon.com, Inc. - Common Stock (AMZN) [ST] | share |  | not stated | $1,001 - $15,000 | Equitable Advisors Retirement Account | yes | 10076207 | annual report | 2026-08-07 | 5 | text |  | https://disclosures-clerk.house.gov/public_disc/financial-pdfs/2025/10076207.pdf |
| 10076207-48 | A000379 | alford | Mark Alford | R | MO | apple | Apple | AAPL | Apple Inc. - Common Stock (AAPL) [ST] | share |  | not stated | $1,001 - $15,000 | Equitable Advisors Retirement Account | yes | 10076207 | annual report | 2026-08-07 | 5 | text |  | https://disclosures-clerk.house.gov/public_disc/financial-pdfs/2025/10076207.pdf |
| 10074380-63 | A000372 | allen | Rick W. Allen | R | GA | alphabet | Alphabet | GOOGL | Alphabet Inc. - Class A (GOOGL) [ST] | share |  | spouse | $100,001 - $250,000 | LIVTR | no | 10074380 | annual report | 2026-08-11 | 6 | text |  | https://disclosures-clerk.house.gov/public_disc/financial-pdfs/2025/10074380.pdf |
| 10074380-64 | A000372 | allen | Rick W. Allen | R | GA | amazon | Amazon | AMZN | Amazon.com, Inc. (AMZN) [ST] | share |  | spouse | $15,001 - $50,000 | LIVTR | no | 10074380 | annual report | 2026-08-11 | 6 | text |  | https://disclosures-clerk.house.gov/public_disc/financial-pdfs/2025/10074380.pdf |
| 10074380-80 | A000372 | allen | Rick W. Allen | R | GA | microsoft | Microsoft | MSFT | Microsoft Corporation (MSFT) [ST] | share |  | spouse | $50,001 - $100,000 | LIVTR | no | 10074380 | annual report | 2026-08-11 | 7 | text |  | https://disclosures-clerk.house.gov/public_disc/financial-pdfs/2025/10074380.pdf |
| 10074380-106 | A000372 | allen | Rick W. Allen | R | GA | alphabet | Alphabet | GOOGL | Alphabet Inc. - Class A (GOOGL) [ST] | share |  | spouse | $100,001 - $250,000 | R.W. Allen & Associates, Inc. ⇒ RWA&A - Securities | no | 10074380 | annual report | 2026-08-11 | 9 | text |  | https://disclosures-clerk.house.gov/public_disc/financial-pdfs/2025/10074380.pdf |
| 10074380-107 | A000372 | allen | Rick W. Allen | R | GA | amazon | Amazon | AMZN | Amazon.com, Inc. (AMZN) [ST] | share |  | spouse | $100,001 - $250,000 | R.W. Allen & Associates, Inc. ⇒ RWA&A - Securities | no | 10074380 | annual report | 2026-08-11 | 9 | text |  | https://disclosures-clerk.house.gov/public_disc/financial-pdfs/2025/10074380.pdf |
| 10074380-127 | A000372 | allen | Rick W. Allen | R | GA | microsoft | Microsoft | MSFT | Microsoft Corporation (MSFT) [ST] | share |  | spouse | $100,001 - $250,000 | R.W. Allen & Associates, Inc. ⇒ RWA&A - Securities | no | 10074380 | annual report | 2026-08-11 | 10 | text |  | https://disclosures-clerk.house.gov/public_disc/financial-pdfs/2025/10074380.pdf |
| 10076774-16 | B001281 | beatty | Joyce Beatty | D | OH | meta | Meta | META | Meta Platforms, Inc. - Class A Common Stock (META) [ST] | share |  | not stated | $50,001 - $100,000 |  | not stated | 10076774 | annual report | 2026-05-12 | 2 | text |  | https://disclosures-clerk.house.gov/public_disc/financial-pdfs/2025/10076774.pdf |
| 10076774-17 | B001281 | beatty | Joyce Beatty | D | OH | microsoft | Microsoft | MSFT | Microsoft Corporation (MSFT) [ST] | share |  | not stated | $1,001 - $15,000 |  | not stated | 10076774 | annual report | 2026-05-12 | 2 | text |  | https://disclosures-clerk.house.gov/public_disc/financial-pdfs/2025/10076774.pdf |
| 10075533-3 | B000668 | bentz | Cliff Bentz | R | OR | amazon | Amazon | AMZN | Amazon.com, Inc. - Common Stock (AMZN) [ST] | share |  | spouse | $1,001 - $15,000 |  | not stated | 10075533 | annual report | 2026-05-11 | 1 | text |  | https://disclosures-clerk.house.gov/public_disc/financial-pdfs/2025/10075533.pdf |
| 10075533-6 | B000668 | bentz | Cliff Bentz | R | OR | apple | Apple | AAPL | Apple Inc. - Common Stock (AAPL) [ST] | share |  | spouse | $1,001 - $15,000 |  | not stated | 10075533 | annual report | 2026-05-11 | 1 | text |  | https://disclosures-clerk.house.gov/public_disc/financial-pdfs/2025/10075533.pdf |
