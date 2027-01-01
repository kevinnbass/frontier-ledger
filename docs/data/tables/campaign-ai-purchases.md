# AI payments by federal committees

Table `campaign-ai-purchases` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One payment line in a federal committee’s report whose payee is an AI company or its product.

Note: FEC operating expenditure file of Dec. 20, 2026 and, for reports that file lacks, the reports themselves, received through Dec. 30, 2026; payments dated Jan. 1, 2025 to Nov. 23, 2026. Purchases through a consultant or on a card bill that is not itemized do not show. Only OpenAI, Anthropic, Perplexity, Midjourney and xAI are counted, not other firms that sell AI tools. Rows with itemized_under_another_payment yes are items of a card bill or a repayment whose own line names the bank or the person; never add that line to them. seller_read_as is filled where the report misspells the company. member_key is filled only for campaigns of sitting members.

- Rows: 1753
- CSV: [campaign-ai-purchases.csv](campaign-ai-purchases.csv)
- Key: `record_id`
- Shown on the site at: `#/analysis/campaigns-buy-ai`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| committee_id | campaign-ai-buyers | committee_id | 1753 | 0 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| record_id | id | FEC record number of the line. For a line read from the report itself, the number of the report and the transaction number. |
| committee_id | id | FEC committee ID of the buyer. |
| committee | string | Name in the FEC’s committee list. |
| committee_kind | id | campaign, national, party, leadership, super, hybrid or other. |
| party | string | Party code in the FEC’s committee list. Blank for most PACs. |
| member_key | id | The site’s key for the sitting member. Blank for all others. |
| bioguide | id | Congressional Bioguide identifier of the member. |
| seller | string | Payee as filed. |
| seller_read_as | string | The company’s name spelled right, where the report misspells it. Blank for all other lines. |
| product | string | OpenAI, Anthropic or Other. |
| date | date | Date of the payment as filed. |
| amount_usd | usd | Amount as filed. Voids are negative. |
| purpose | string | Purpose as filed. |
| itemized_under_another_payment | string | yes if the line is an item of another payment. |
| memo_text | string | Explanation the committee filed with the line, if any. |
| file_number | id | FEC number of the report. |
| filing_url | url | The report on the FEC’s site. |

## Rows

First 20 of 1753 rows. The whole table is the CSV.

| record_id | committee_id | committee | committee_kind | party | member_key | bioguide | seller | seller_read_as | product | date | amount_usd | purpose | itemized_under_another_payment | memo_text | file_number | filing_url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 4021620251177300084 | C00841288 | JENN TRAN FOR CONGRESS | campaign | DEM |  |  | OPENAI |  | OpenAI | 2025-01-24 | 60.00 | SOFTWARE RENTAL | no |  | 1876357 | https://docquery.fec.gov/cgi-bin/forms/C00841288/1876357/ |
| 4041620251184898207 | C00815415 | LAWLER FOR CONGRESS, INC. | campaign | REP | lawler | L000599 | CHATGPT |  | OpenAI | 2025-02-10 | 216.75 | MEETING NOTES | yes | MEMO: SUBVENDOR OF-M&T CREDIT CARD PAYMENT PROCESSING | 1885757 | https://docquery.fec.gov/cgi-bin/forms/C00815415/1885757/ |
| 4042420251186632390 | C00597013 | FLEMING FOR LOUISIANA, INC. | campaign | REP |  |  | OPENAI |  | OpenAI | 2025-02-18 | 22.10 | CHAT GPT SUBSCRIPTION | yes |  | 1886177 | https://docquery.fec.gov/cgi-bin/forms/C00597013/1886177/ |
| 4071620251208999358 | C00907626 | LARRY THOMPSON FOR CONGRESS | campaign | REP |  |  | MIDJOURMEY, INC. | MIDJOURNEY, INC. | Other | 2025-01-20 | 10.00 | SUBSCRIPTION | yes |  | 1900288 | https://docquery.fec.gov/cgi-bin/forms/C00907626/1900288/ |
| 4071620251208999394 | C00907626 | LARRY THOMPSON FOR CONGRESS | campaign | REP |  |  | MIDJOURMEY, INC. | MIDJOURNEY, INC. | Other | 2025-03-20 | 10.00 | SUBSCRIPTION | yes |  | 1900288 | https://docquery.fec.gov/cgi-bin/forms/C00907626/1900288/ |
| 4071620251208999404 | C00907626 | LARRY THOMPSON FOR CONGRESS | campaign | REP |  |  | MIDJOURMEY, INC. | MIDJOURNEY, INC. | Other | 2025-04-20 | 10.00 | SUBSCRIPTION | yes |  | 1900288 | https://docquery.fec.gov/cgi-bin/forms/C00907626/1900288/ |
| 4071620251208999368 | C00907626 | LARRY THOMPSON FOR CONGRESS | campaign | REP |  |  | MIDJOURMEY, INC. | MIDJOURNEY, INC. | Other | 2025-02-20 | 10.00 | SUBSCRIPTION | yes |  | 1900288 | https://docquery.fec.gov/cgi-bin/forms/C00907626/1900288/ |
| 4071720251209250047 | C00739581 | THE BILLY PREMPEH FOR CONGRESS COMMITTEE | campaign | REP |  |  | OPENAI |  | OpenAI | 2025-05-19 | 21.31 | SOFTWARE | no |  | 1903451 | https://docquery.fec.gov/cgi-bin/forms/C00739581/1903451/ |
| 4071720251209250048 | C00739581 | THE BILLY PREMPEH FOR CONGRESS COMMITTEE | campaign | REP |  |  | OPENAI |  | OpenAI | 2025-06-17 | 21.31 | SOFTWARE | no |  | 1903451 | https://docquery.fec.gov/cgi-bin/forms/C00739581/1903451/ |
| 4071720251209250046 | C00739581 | THE BILLY PREMPEH FOR CONGRESS COMMITTEE | campaign | REP |  |  | OPENAI |  | OpenAI | 2025-04-17 | 21.31 | SOFTWARE | no |  | 1903451 | https://docquery.fec.gov/cgi-bin/forms/C00739581/1903451/ |
| 4011220261301174221 | C00892794 | SHOLDON DANIELS FOR THE PEOPLE | campaign | REP |  |  | MIDJOURNEY |  | Other | 2025-07-21 | 63.84 | SYSTEMS & SOFTWARE | no |  | 1927399 | https://docquery.fec.gov/cgi-bin/forms/C00892794/1927399/ |
| 4011220261301174222 | C00892794 | SHOLDON DANIELS FOR THE PEOPLE | campaign | REP |  |  | MIDJOURNEY |  | Other | 2025-08-21 | 63.84 | SYSTEMS & SOFTWARE | no |  | 1927399 | https://docquery.fec.gov/cgi-bin/forms/C00892794/1927399/ |
| 4011220261301174223 | C00892794 | SHOLDON DANIELS FOR THE PEOPLE | campaign | REP |  |  | MIDJOURNEY |  | Other | 2025-08-21 | 63.84 | SYSTEMS & SOFTWARE | no |  | 1927399 | https://docquery.fec.gov/cgi-bin/forms/C00892794/1927399/ |
| 4011220261301174224 | C00892794 | SHOLDON DANIELS FOR THE PEOPLE | campaign | REP |  |  | MIDJOURNEY |  | Other | 2025-09-22 | 63.84 | SYSTEMS & SOFTWARE | no |  | 1927399 | https://docquery.fec.gov/cgi-bin/forms/C00892794/1927399/ |
| 4011220261301174225 | C00892794 | SHOLDON DANIELS FOR THE PEOPLE | campaign | REP |  |  | MIDJOURNEY |  | Other | 2025-09-22 | 63.84 | SYSTEMS & SOFTWARE | no |  | 1927399 | https://docquery.fec.gov/cgi-bin/forms/C00892794/1927399/ |
| 4013020261304414166 | C00608398 | JOHN KENNEDY FOR US | campaign | REP | kennedy | K000393 | CHATGPT |  | OpenAI | 2025-09-11 | 216.10 | OFFICE EXPENSE: SOFTWARE | yes |  | 1937362 | https://docquery.fec.gov/cgi-bin/forms/C00608398/1937362/ |
| 4013020261304414228 | C00608398 | JOHN KENNEDY FOR US | campaign | REP | kennedy | K000393 | CHATGPT |  | OpenAI | 2025-10-11 | 219.00 | OFFICE EXPENSE: SOFTWARE | yes |  | 1937362 | https://docquery.fec.gov/cgi-bin/forms/C00608398/1937362/ |
| 4013020261304414185 | C00608398 | JOHN KENNEDY FOR US | campaign | REP | kennedy | K000393 | CHATGPT |  | OpenAI | 2025-11-11 | 219.00 | OFFICE EXPENSE: SOFTWARE | yes |  | 1937362 | https://docquery.fec.gov/cgi-bin/forms/C00608398/1937362/ |
| 4072520251211958218 | C00897439 | ANDRES CASTRO FOR CONGRESS | campaign | DEM |  |  | OPENAI |  | OpenAI | 2025-06-12 | 90.00 |  | no |  | 1903154 | https://docquery.fec.gov/cgi-bin/forms/C00897439/1903154/ |
| 4080720251215652296 | C00710103 | NANCY MACE FOR CONGRESS | campaign | REP | mace | M000194 | CHATGPT |  | OpenAI | 2025-06-04 | 129.60 | SOFTWARE | yes |  | 1901937 | https://docquery.fec.gov/cgi-bin/forms/C00710103/1901937/ |
