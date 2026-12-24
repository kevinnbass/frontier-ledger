# AI payments by House offices

Table `house-ai-subscriptions` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One payment line in the House’s spending report that names an AI company or its product as the seller, or Copilot as the program.

Note: House Statement of Disbursements, April 2023 to Sept. 2026. Only purchases that name OpenAI, ChatGPT, Anthropic, Claude or xAI as the seller, or Copilot as the program, are here. AI inside other contracts is not. Copilot was bought centrally, by the House’s computer office, and has the office_kind central: never add it to an office’s own purchases. Refunds are negative rows. member_key is blank for committees, for members who have left the House and for delegates.

- Rows: 2050
- CSV: [house-ai-subscriptions.csv](house-ai-subscriptions.csv)
- Key: `payment_key`
- Shown on the site at: `#/analysis/house-offices-buy-ai`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| office_key | house-ai-offices | office_key | 2050 | 0 |
| quarter | house-ai-by-quarter | quarter | 2050 | 0 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| payment_key | id | Quarter and line of the quarter’s file. |
| quarter | id | Year and quarter of the file. |
| date | date | Transaction date in the file. |
| office_key | id | Bioguide identifier for a member’s office, else a short key. |
| office | string | Member or office. |
| office_printed | string | Organization as printed in the file. |
| office_kind | id | member, committee, leadership, house or central. Central is the House-wide purchase of Copilot by the House’s computer office. |
| bioguide | id | Congressional Bioguide identifier of the member. |
| member_key | id | The site’s key for the sitting member. Blank for all others. |
| party | string | Party in the House Clerk’s newest record of the member. Blank for offices that are not a member’s. |
| state | string | Two-letter postal code of the member’s state. |
| seller | string | Seller as printed. |
| program | string | Program as printed. For Copilot this column names the product, and the seller is a reseller. |
| product | string | OpenAI, Anthropic, Other or Copilot. |
| amount_usd | usd | Amount as printed. Refunds are negative. |
| service_from | date | First day of the service, if printed. |
| service_to | date | Last day of the service, if printed. |
| yearly_plan | string | yes if the printed service runs more than 300 days, else no. |
| description | string | Kind of expense as printed. |
| file_line | integer | Line in the quarter’s file, counting its heading as line 1. |
| file_url | url | The quarter’s file on house.gov. |

## Rows

First 20 of 2050 rows. The whole table is the CSV.

| payment_key | quarter | date | office_key | office | office_printed | office_kind | bioguide | member_key | party | state | seller | program | product | amount_usd | service_from | service_to | yearly_plan | description | file_line | file_url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 2023Q2-3787 | 2023Q2 | 2023-05-30 | chief-administrative-officer | Chief Administrative Officer | FISCAL YEAR 2023 CHIEF ADMIN OFCR OF THE HOUSE | house |  |  |  |  | CITI PCARD-CHATGPT SUBSCRIPTION | ADMIN AND OPS | OpenAI | 21.20 | 2023-03-29 | 2023-04-29 | no | WEB DEV HST EMAIL & RLTD SERV | 3787 | https://www.house.gov/sites/default/files/2023-08/APRIL-JUNE%202023%20SOD%20DETAIL%20GRID-FINAL.csv |
| 2023Q2-3788 | 2023Q2 | 2023-05-30 | chief-administrative-officer | Chief Administrative Officer | FISCAL YEAR 2023 CHIEF ADMIN OFCR OF THE HOUSE | house |  |  |  |  | CITI PCARD-CHATGPT SUBSCRIPTION | ADMIN AND OPS | OpenAI | 84.80 | 2023-04-06 | 2023-05-06 | no | WEB DEV HST EMAIL & RLTD SERV | 3788 | https://www.house.gov/sites/default/files/2023-08/APRIL-JUNE%202023%20SOD%20DETAIL%20GRID-FINAL.csv |
| 2023Q2-3789 | 2023Q2 | 2023-05-30 | chief-administrative-officer | Chief Administrative Officer | FISCAL YEAR 2023 CHIEF ADMIN OFCR OF THE HOUSE | house |  |  |  |  | CITI PCARD-CHATGPT SUBSCRIPTION | ADMIN AND OPS | OpenAI | 318.00 | 2023-04-26 | 2023-05-26 | no | WEB DEV HST EMAIL & RLTD SERV | 3789 | https://www.house.gov/sites/default/files/2023-08/APRIL-JUNE%202023%20SOD%20DETAIL%20GRID-FINAL.csv |
| 2023Q2-4080 | 2023Q2 | 2023-05-12 | chief-administrative-officer | Chief Administrative Officer | FISCAL YEAR 2023 CHIEF ADMIN OFCR OF THE HOUSE | house |  |  |  |  | CITI PCARD-CHATGPT SUBSCRIPTION | ADMIN AND OPS | OpenAI | 20.00 | 2023-04-11 | 2023-05-10 | no | SOFTWARE  LESS THAN  $500 | 4080 | https://www.house.gov/sites/default/files/2023-08/APRIL-JUNE%202023%20SOD%20DETAIL%20GRID-FINAL.csv |
| 2023Q2-4081 | 2023Q2 | 2023-05-12 | chief-administrative-officer | Chief Administrative Officer | FISCAL YEAR 2023 CHIEF ADMIN OFCR OF THE HOUSE | house |  |  |  |  | CITI PCARD-CHATGPT SUBSCRIPTION | ADMIN AND OPS | OpenAI | 80.00 | 2023-04-12 | 2023-05-11 | no | SOFTWARE  LESS THAN  $500 | 4081 | https://www.house.gov/sites/default/files/2023-08/APRIL-JUNE%202023%20SOD%20DETAIL%20GRID-FINAL.csv |
| 2023Q2-4082 | 2023Q2 | 2023-05-12 | chief-administrative-officer | Chief Administrative Officer | FISCAL YEAR 2023 CHIEF ADMIN OFCR OF THE HOUSE | house |  |  |  |  | CITI PCARD-CHATGPT SUBSCRIPTION | ADMIN AND OPS | OpenAI | 300.00 | 2023-04-26 | 2023-05-25 | no | SOFTWARE  LESS THAN  $500 | 4082 | https://www.house.gov/sites/default/files/2023-08/APRIL-JUNE%202023%20SOD%20DETAIL%20GRID-FINAL.csv |
| 2023Q2-106767 | 2023Q2 | 2023-06-26 | T000472 | Mark Takano | 2023 HON. MARK TAKANO | member | T000472 | takano | D | CA | CITIBANK -CHATGPT SUBSCRIPTION | OFFICIAL EXPENSES OF MEMBERS | OpenAI | 21.20 | 2023-04-25 | 2023-05-25 | no | SOFTWARE  LESS THAN  $500 | 106767 | https://www.house.gov/sites/default/files/2023-08/APRIL-JUNE%202023%20SOD%20DETAIL%20GRID-FINAL.csv |
| 2023Q3-4012 | 2023Q3 | 2023-07-21 | chief-administrative-officer | Chief Administrative Officer | FISCAL YEAR 2023 CHIEF ADMIN OFCR OF THE HOUSE | house |  |  |  |  | CITI PCARD-CHATGPT SUBSCRIPTION | ADMIN AND OPS | OpenAI | 21.20 | 2023-06-27 | 2023-07-22 | no | SOFTWARE  LESS THAN  $500 | 4012 | https://www.house.gov/sites/default/files/2023-11/JULY-SEPTEMBER-2023-SOD-DETAIL-GRID-FINAL.csv |
| 2023Q3-4036 | 2023Q3 | 2023-07-25 | chief-administrative-officer | Chief Administrative Officer | FISCAL YEAR 2023 CHIEF ADMIN OFCR OF THE HOUSE | house |  |  |  |  | CITI PCARD-CHATGPT SUBSCRIPTION | ADMIN AND OPS | OpenAI | 318.00 | 2023-05-26 | 2023-06-26 | no | SOFTWARE  LESS THAN  $500 | 4036 | https://www.house.gov/sites/default/files/2023-11/JULY-SEPTEMBER-2023-SOD-DETAIL-GRID-FINAL.csv |
| 2023Q3-4037 | 2023Q3 | 2023-07-25 | chief-administrative-officer | Chief Administrative Officer | FISCAL YEAR 2023 CHIEF ADMIN OFCR OF THE HOUSE | house |  |  |  |  | CITI PCARD-CHATGPT SUBSCRIPTION | ADMIN AND OPS | OpenAI | 21.20 | 2023-05-29 | 2023-06-29 | no | SOFTWARE  LESS THAN  $500 | 4037 | https://www.house.gov/sites/default/files/2023-11/JULY-SEPTEMBER-2023-SOD-DETAIL-GRID-FINAL.csv |
| 2023Q3-4038 | 2023Q3 | 2023-07-25 | chief-administrative-officer | Chief Administrative Officer | FISCAL YEAR 2023 CHIEF ADMIN OFCR OF THE HOUSE | house |  |  |  |  | CITI PCARD-CHATGPT SUBSCRIPTION | ADMIN AND OPS | OpenAI | 84.80 | 2023-06-06 | 2023-07-06 | no | SOFTWARE  LESS THAN  $500 | 4038 | https://www.house.gov/sites/default/files/2023-11/JULY-SEPTEMBER-2023-SOD-DETAIL-GRID-FINAL.csv |
| 2023Q3-4039 | 2023Q3 | 2023-07-25 | chief-administrative-officer | Chief Administrative Officer | FISCAL YEAR 2023 CHIEF ADMIN OFCR OF THE HOUSE | house |  |  |  |  | CITI PCARD-CHATGPT SUBSCRIPTION | ADMIN AND OPS | OpenAI | 318.00 | 2023-06-26 | 2023-07-26 | no | SOFTWARE  LESS THAN  $500 | 4039 | https://www.house.gov/sites/default/files/2023-11/JULY-SEPTEMBER-2023-SOD-DETAIL-GRID-FINAL.csv |
| 2023Q3-4041 | 2023Q3 | 2023-07-26 | chief-administrative-officer | Chief Administrative Officer | FISCAL YEAR 2023 CHIEF ADMIN OFCR OF THE HOUSE | house |  |  |  |  | CITI PCARD-CHATGPT SUBSCRIPTION | ADMIN AND OPS | OpenAI | 300.00 | 2023-05-12 | 2023-06-11 | no | SOFTWARE  LESS THAN  $500 | 4041 | https://www.house.gov/sites/default/files/2023-11/JULY-SEPTEMBER-2023-SOD-DETAIL-GRID-FINAL.csv |
| 2023Q3-4042 | 2023Q3 | 2023-07-26 | chief-administrative-officer | Chief Administrative Officer | FISCAL YEAR 2023 CHIEF ADMIN OFCR OF THE HOUSE | house |  |  |  |  | CITI PCARD-CHATGPT SUBSCRIPTION | ADMIN AND OPS | OpenAI | 400.00 | 2023-06-12 | 2023-07-11 | no | SOFTWARE  LESS THAN  $500 | 4042 | https://www.house.gov/sites/default/files/2023-11/JULY-SEPTEMBER-2023-SOD-DETAIL-GRID-FINAL.csv |
| 2023Q3-4132 | 2023Q3 | 2023-08-10 | chief-administrative-officer | Chief Administrative Officer | FISCAL YEAR 2023 CHIEF ADMIN OFCR OF THE HOUSE | house |  |  |  |  | CITI PCARD-CHATGPT SUBSCRIPTION | ADMIN AND OPS | OpenAI | 20.00 | 2023-07-27 | 2023-08-26 | no | SOFTWARE  LESS THAN  $500 | 4132 | https://www.house.gov/sites/default/files/2023-11/JULY-SEPTEMBER-2023-SOD-DETAIL-GRID-FINAL.csv |
| 2023Q3-4196 | 2023Q3 | 2023-08-23 | chief-administrative-officer | Chief Administrative Officer | FISCAL YEAR 2023 CHIEF ADMIN OFCR OF THE HOUSE | house |  |  |  |  | CITI PCARD-CHATGPT SUBSCRIPTION | ADMIN AND OPS | OpenAI | 318.00 | 2023-07-26 | 2023-08-26 | no | SOFTWARE  LESS THAN  $500 | 4196 | https://www.house.gov/sites/default/files/2023-11/JULY-SEPTEMBER-2023-SOD-DETAIL-GRID-FINAL.csv |
| 2023Q3-4197 | 2023Q3 | 2023-08-23 | chief-administrative-officer | Chief Administrative Officer | FISCAL YEAR 2023 CHIEF ADMIN OFCR OF THE HOUSE | house |  |  |  |  | CITI PCARD-CHATGPT SUBSCRIPTION | ADMIN AND OPS | OpenAI | 21.20 | 2023-07-29 | 2023-08-29 | no | SOFTWARE  LESS THAN  $500 | 4197 | https://www.house.gov/sites/default/files/2023-11/JULY-SEPTEMBER-2023-SOD-DETAIL-GRID-FINAL.csv |
| 2023Q3-4198 | 2023Q3 | 2023-08-23 | chief-administrative-officer | Chief Administrative Officer | FISCAL YEAR 2023 CHIEF ADMIN OFCR OF THE HOUSE | house |  |  |  |  | CITI PCARD-CHATGPT SUBSCRIPTION | ADMIN AND OPS | OpenAI | 84.80 | 2023-08-06 | 2023-09-06 | no | SOFTWARE  LESS THAN  $500 | 4198 | https://www.house.gov/sites/default/files/2023-11/JULY-SEPTEMBER-2023-SOD-DETAIL-GRID-FINAL.csv |
| 2023Q3-4289 | 2023Q3 | 2023-09-15 | chief-administrative-officer | Chief Administrative Officer | FISCAL YEAR 2023 CHIEF ADMIN OFCR OF THE HOUSE | house |  |  |  |  | CITI PCARD-CHATGPT SUBSCRIPTION | ADMIN AND OPS | OpenAI | 400.00 | 2023-07-26 | 2023-08-26 | no | SOFTWARE  LESS THAN  $500 | 4289 | https://www.house.gov/sites/default/files/2023-11/JULY-SEPTEMBER-2023-SOD-DETAIL-GRID-FINAL.csv |
| 2023Q3-4291 | 2023Q3 | 2023-09-15 | chief-administrative-officer | Chief Administrative Officer | FISCAL YEAR 2023 CHIEF ADMIN OFCR OF THE HOUSE | house |  |  |  |  | CITI PCARD-CHATGPT SUBSCRIPTION | ADMIN AND OPS | OpenAI | 20.00 | 2023-08-11 | 2023-09-11 | no | SOFTWARE  LESS THAN  $500 | 4291 | https://www.house.gov/sites/default/files/2023-11/JULY-SEPTEMBER-2023-SOD-DETAIL-GRID-FINAL.csv |
