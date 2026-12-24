# Other AnthroPAC payments

Table `anthropac-other-payments` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One contribution reported by AnthroPAC outside the study’s member ledger.

Note: Use #/federal?view=pac-other&payment={record_key}. AnthroPAC reports cover April 3 through Nov. 23, 2026. Count only the PAC payment. The party subtotals use payee IDs on payments marked PTY with FEC type Y and party DEM or REP. A blank party stays unassigned. When the payment lacks an ID, profile_id is a separate reference from a receipt with a different date and address. Keep evidence_note with the profile. Recipient reports and amendments supply context only. An unmatched ID leaves receipt unconfirmed.

- Rows: 11
- CSV: [anthropac-other-payments.csv](anthropac-other-payments.csv)
- Key: `record_key`
- Shown on the site at: `#/federal`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| profile_id | committee-period-totals | committee_id | 11 | 0 |
| filer_id,file_number | committee-period-totals | committee_id,file_number | 11 | 0 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| record_key | id | Unique payment key made from the filing and transaction IDs. Outside the contributions table. |
| filer_id | id | FEC ID of the reporting PAC. |
| date | date | Payment date on AnthroPAC’s Schedule B. |
| amount_usd | usd | Signed contribution on line 23. Count this payment once. |
| payee | string | Payee name as printed in the PAC’s report. |
| payee_id | id | Committee ID as filed on Schedule B. Blank when the reporting PAC supplied none. |
| kind | string | Committee type using the payee ID and FEC registration. A payment without an ID uses its filed joint fundraiser purpose. |
| entity | id | Filed entity code. PTY means party, PAC means PAC and COM means committee. |
| candidate_as_filed | id | Beneficiary candidate ID on Schedule B. Blank on these payments. |
| election | id | Election code on this disbursement, blank where omitted. |
| purpose | string | Payment purpose as filed. |
| category_code | id | Schedule B spending category. Keep leading zeros. |
| memo_code | id | Schedule B memo flag. Rows marked X do not count. |
| memo_text | string | Filed text. A memo description alone does not mark a memo-only entry. |
| party_code | id | Committee master party code for the recipient. Only DEM or REP on a party committee enters a party subtotal. |
| party | string | Official party code label. A blank affiliation stays unassigned. |
| party_basis | string | Basis for the party subtotal or why this payment is outside both. |
| profile_id | id | ID used for the FEC profile. For Receipt ID only this is a separate filing reference. |
| profile_url | url | FEC committee profile for profile_id in the 2026 cycle. |
| registered_name | string | Committee master name for profile_id. |
| committee_type | id | Committee master type for profile_id. Y is a qualified party committee. Q and N are PAC codes. |
| designation | id | FEC designation for profile_id. J means joint fundraiser, D leadership PAC, B lobbyist or registrant PAC and U unauthorized. |
| master_line | integer | One-based row of cm.txt in the November 26, 2026 cm26.zip. |
| confirm_line | integer | Matching row in the December 17, 2026 cm26.zip. |
| file_number | id | AnthroPAC report number. |
| transaction_id | id | Schedule B transaction ID in that filing. |
| line_no | integer | One-based physical line in the .fec file, including the header. |
| schedule | id | SB23 is the contribution line on Form 3X Schedule B. |
| form | id | Filed form and version. F3XN denotes an original Form 3X. |
| report_code | id | FEC report code. The report month may follow the payment month. |
| report_type | string | FEC label for the payer’s report code. |
| coverage_from | date | First date covered by that report. |
| coverage_through | date | Last date covered by that report. |
| archive_day | date | Date of the daily FEC archive containing the filing. |
| filing_url | url | Original .fec file for the payer. |
| report_url | url | FEC browser view for that report number. |
| evidence | string | Both filings, Sender ID only, or Receipt ID only. Every row rests on the payer’s own filing. |
| evidence_note | string | ID match and any limitation. A missing match cannot establish nonreceipt. |
| receipt_filer | id | ID on the supporting recipient report, where available. |
| receipt_date | date | Date on that separate receipt, which may differ from the payment date. |
| receipt_file | id | Latest selected recipient report with the PAC ID and amount. Never count it as another payment. |
| receipt_line | integer | One-based line of the supporting receipt, including the file header. |
| receipt_transaction | id | Transaction ID of the supporting receipt. |
| receipt_schedule | id | Schedule A line on the recipient’s report. |
| receipt_form | id | Form as submitted. F3XA denotes an amendment. |
| receipt_report_code | id | FEC report code of the supporting receipt. |
| receipt_report_type | string | FEC label of the recipient report. |
| receipt_amends | id | Superseded recipient report number, if amended. Do not count both versions. |
| receipt_url | url | Original electronic filing containing the receipt. |
| examined_files | list | Selected recipient reports covering June 29 through November 23, ordered by coverage. Values use \| as the separator. |

## Rows

All 11 rows.

| record_key | filer_id | date | amount_usd | payee | payee_id | kind | entity | candidate_as_filed | election | purpose | category_code | memo_code | memo_text | party_code | party | party_basis | profile_id | profile_url | registered_name | committee_type | designation | master_line | confirm_line | file_number | transaction_id | line_no | schedule | form | report_code | report_type | coverage_from | coverage_through | archive_day | filing_url | report_url | evidence | evidence_note | receipt_filer | receipt_date | receipt_file | receipt_line | receipt_transaction | receipt_schedule | receipt_form | receipt_report_code | receipt_report_type | receipt_amends | receipt_url | examined_files |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| p-1999114-22735639 | C00946111 | 2026-06-29 | 15000.00 | NRCC | C00075820 | Party committee | PTY |  |  | Direct Contribution | 011 |  | Direct Contribution | REP | Republican Party | Payee ID as filed, entity PTY, FEC type Y and affiliation REP | C00075820 | https://www.fec.gov/data/committee/C00075820/?cycle=2026 | NRCC | Y | U | 352 | 352 | 1999114 | 22735639 | 83 | SB23 | F3XN | M7 | July monthly | 2026-06-01 | 2026-06-30 | 2026-07-17 | https://docquery.fec.gov/dcdev/posted/1999114.fec | https://docquery.fec.gov/cgi-bin/forms/C00946111/1999114/ | Both filings | Both committees report the other committee ID and the same amount. | C00075820 | 2026-06-30 | 2000696 | 56219 | SA11C.29515661 | SA11C | F3XN | M7 | July monthly |  | https://docquery.fec.gov/dcdev/posted/2000696.fec | 2000696\|2009081\|2014487\|2033415\|2039287\|2058177 |
| p-1999114-22735684 | C00946111 | 2026-06-29 | 5000.00 | GOP Winning Women 2026 |  | Joint fundraiser | COM |  |  | Joint Fundraiser | 011 |  | Joint Fundraiser |  |  | No payee ID on Schedule B. No party assigned. | C00899633 | https://www.fec.gov/data/committee/C00899633/?cycle=2026 | GOP WINNING WOMEN 2026 | N | J | 13725 | 13821 | 1999114 | 22735684 | 86 | SB23 | F3XN | M7 | July monthly | 2026-06-01 | 2026-06-30 | 2026-07-17 | https://docquery.fec.gov/dcdev/posted/1999114.fec | https://docquery.fec.gov/cgi-bin/forms/C00946111/1999114/ | Receipt ID only | The payment has no committee ID. The joint fundraiser reports the PAC ID and the same amount. The dates and addresses differ. The receipt is a separate reference. | C00899633 | 2026-08-11 | 2024451 | 24 | SA11C.4953 | SA11C | F3XN | Q3 | October quarterly |  | https://docquery.fec.gov/dcdev/posted/2024451.fec | 1994293\|2024451\|2035667\|2058362 |
| p-1999114-22735691 | C00946111 | 2026-06-29 | 5000.00 | Elect Democratic Women | C00685297 | Other PAC | PAC |  |  | Direct Contribution | 011 |  | Direct Contribution |  |  | No party affiliation in the committee master. | C00685297 | https://www.fec.gov/data/committee/C00685297/?cycle=2026 | ELECT DEMOCRATIC WOMEN | Q | U | 5370 | 5370 | 1999114 | 22735691 | 90 | SB23 | F3XN | M7 | July monthly | 2026-06-01 | 2026-06-30 | 2026-07-17 | https://docquery.fec.gov/dcdev/posted/1999114.fec | https://docquery.fec.gov/cgi-bin/forms/C00946111/1999114/ | Both filings | Both committees report the other committee ID and the same amount. | C00685297 | 2026-07-07 | 2008313 | 3480 | 45834366 | SA11C | F3XN | M8 | August monthly |  | https://docquery.fec.gov/dcdev/posted/2008313.fec | 2000407\|2008313\|2013521\|2032313\|2036348\|2055015 |
| p-1999114-22735693 | C00946111 | 2026-06-29 | 5000.00 | Congressional Black Caucus PAC | C00147512 | Other PAC | PAC |  |  | Direct Contribution | 011 |  | Direct Contribution |  |  | No party affiliation in the committee master. | C00147512 | https://www.fec.gov/data/committee/C00147512/?cycle=2026 | CONGRESSIONAL BLACK CAUCUS PAC | Q | U | 729 | 729 | 1999114 | 22735693 | 92 | SB23 | F3XN | M7 | July monthly | 2026-06-01 | 2026-06-30 | 2026-07-17 | https://docquery.fec.gov/dcdev/posted/1999114.fec | https://docquery.fec.gov/cgi-bin/forms/C00946111/1999114/ | Sender ID only | The PAC reports this committee ID. No matching donor ID appears in the selected recipient reports for June 1 through November 23. Receipt remains unconfirmed. |  |  |  |  |  |  |  |  |  |  |  | 2053425\|2053443\|2053457\|2053474\|2053486\|2053510 |
| p-1999114-22735694 | C00946111 | 2026-06-29 | 5000.00 | CHC Bold PAC | C00365536 | Other PAC | PAC |  |  | Direct Contribution | 011 |  | Direct Contribution |  |  | No party affiliation in the committee master. | C00365536 | https://www.fec.gov/data/committee/C00365536/?cycle=2026 | CHC BOLD PAC | Q | U | 1890 | 1890 | 1999114 | 22735694 | 93 | SB23 | F3XN | M7 | July monthly | 2026-06-01 | 2026-06-30 | 2026-07-17 | https://docquery.fec.gov/dcdev/posted/1999114.fec | https://docquery.fec.gov/cgi-bin/forms/C00946111/1999114/ | Both filings | Both committees report the other committee ID and the same amount. | C00365536 | 2026-07-06 | 2020917 | 1717 | 28547902 | SA11C | F3XA | M8 | August monthly | 2009027 | https://docquery.fec.gov/dcdev/posted/2020917.fec | 2002108\|2020917\|2020930\|2033455\|2039346\|2059451 |
| p-1999114-22735695 | C00946111 | 2026-06-29 | 5000.00 | Aspire PAC | C00506907 | Other PAC | PAC |  |  | Direct Contribution | 011 |  | Direct Contribution |  |  | No party affiliation in the committee master. | C00506907 | https://www.fec.gov/data/committee/C00506907/?cycle=2026 | ASPIRE PAC | Q | B | 3429 | 3429 | 1999114 | 22735695 | 94 | SB23 | F3XN | M7 | July monthly | 2026-06-01 | 2026-06-30 | 2026-07-17 | https://docquery.fec.gov/dcdev/posted/1999114.fec | https://docquery.fec.gov/cgi-bin/forms/C00946111/1999114/ | Both filings | Both committees report the other committee ID and the same amount. | C00506907 | 2026-07-07 | 2009086 | 209 | 9339048 | SA11C | F3XN | M8 | August monthly |  | https://docquery.fec.gov/dcdev/posted/2009086.fec | 2009082\|2009086\|2014341\|2033086\|2035833\|2055350 |
| p-2013792-23134194 | C00946111 | 2026-08-06 | 15000.00 | NRSC | C00027466 | Party committee | PTY |  |  | Direct Contribution | 011 |  | Direct Contribution | REP | Republican Party | Payee ID as filed, entity PTY, FEC type Y and affiliation REP | C00027466 | https://www.fec.gov/data/committee/C00027466/?cycle=2026 | NRSC | Y | U | 193 | 193 | 2013792 | 23134194 | 96 | SB23 | F3XN | M9 | September monthly | 2026-08-01 | 2026-08-31 | 2026-09-18 | https://docquery.fec.gov/dcdev/posted/2013792.fec | https://docquery.fec.gov/cgi-bin/forms/C00946111/2013792/ | Both filings | Both committees report the other committee ID and the same amount. | C00027466 | 2026-08-26 | 2014360 | 51130 | SA11C.30984703 | SA11C | F3XN | M9 | September monthly |  | https://docquery.fec.gov/dcdev/posted/2014360.fec | 2000421\|2008793\|2014360\|2032982\|2038496\|2057124 |
| p-2013792-23134226 | C00946111 | 2026-08-06 | 15000.00 | DSCC | C00042366 | Party committee | PTY |  |  | Direct Contribution | 011 |  | Direct Contribution | DEM | Democratic Party | Payee ID as filed, entity PTY, FEC type Y and affiliation DEM | C00042366 | https://www.fec.gov/data/committee/C00042366/?cycle=2026 | DSCC | Y | U | 288 | 288 | 2013792 | 23134226 | 103 | SB23 | F3XN | M9 | September monthly | 2026-08-01 | 2026-08-31 | 2026-09-18 | https://docquery.fec.gov/dcdev/posted/2013792.fec | https://docquery.fec.gov/cgi-bin/forms/C00946111/2013792/ | Both filings | Both committees report the other committee ID and the same amount. | C00042366 | 2026-08-13 | 2028658 | 108176 | 30100766 | SA11C | F3XA | M9 | September monthly | 2014363 | https://docquery.fec.gov/dcdev/posted/2028658.fec | 2000346\|2008622\|2028658\|2033001\|2038862\|2057577 |
| p-2031402-23345084 | C00946111 | 2026-09-25 | 5000.00 | House Conservatives Fund | C00326439 | Leadership PAC | PAC |  |  | Direct Contribution | 011 |  | Direct Contribution |  |  | No party affiliation in the committee master. | C00326439 | https://www.fec.gov/data/committee/C00326439/?cycle=2026 | HOUSE CONSERVATIVES FUND | Q | D | 1582 | 1582 | 2031402 | 23345084 | 110 | SB23 | F3XN | M10 | October monthly | 2026-09-01 | 2026-09-30 | 2026-10-20 | https://docquery.fec.gov/dcdev/posted/2031402.fec | https://docquery.fec.gov/cgi-bin/forms/C00946111/2031402/ | Both filings | Both committees report the other committee ID and the same amount. | C00326439 | 2026-09-30 | 2032380 | 3391 | A970CCBFE434942FA804 | SA11C | F3XN | M10 | October monthly |  | https://docquery.fec.gov/dcdev/posted/2032380.fec | 1999836\|2008648\|2013438\|2032380\|2037298\|2055056 |
| p-2031402-23345091 | C00946111 | 2026-09-25 | 15000.00 | DCCC | C00000935 | Party committee | PTY |  |  | Direct Contribution | 011 |  | Direct Contribution | DEM | Democratic Party | Payee ID as filed, entity PTY, FEC type Y and affiliation DEM | C00000935 | https://www.fec.gov/data/committee/C00000935/?cycle=2026 | DCCC | Y | U | 7 | 7 | 2031402 | 23345091 | 117 | SB23 | F3XN | M10 | October monthly | 2026-09-01 | 2026-09-30 | 2026-10-20 | https://docquery.fec.gov/dcdev/posted/2031402.fec | https://docquery.fec.gov/cgi-bin/forms/C00946111/2031402/ | Both filings | Both committees report the other committee ID and the same amount. | C00000935 | 2026-10-01 | 2059875 | 24479 | 47846569 | SA11C | F3XA | 12G | Pre-general | 2038977 | https://docquery.fec.gov/dcdev/posted/2059875.fec | 2012366\|2012660\|2013581\|2033299\|2059875\|2058432 |
| p-2031402-23345093 | C00946111 | 2026-09-25 | 5000.00 | New Democrat Coalition Action Fund | C00409730 | Other PAC | PAC |  |  | Direct Contribution | 011 |  | Direct Contribution |  |  | No party affiliation in the committee master. | C00409730 | https://www.fec.gov/data/committee/C00409730/?cycle=2026 | NEW DEMOCRAT COALITION ACTION FUND | Q | U | 2336 | 2336 | 2031402 | 23345093 | 119 | SB23 | F3XN | M10 | October monthly | 2026-09-01 | 2026-09-30 | 2026-10-20 | https://docquery.fec.gov/dcdev/posted/2031402.fec | https://docquery.fec.gov/cgi-bin/forms/C00946111/2031402/ | Both filings | Both committees report the other committee ID and the same amount. | C00409730 | 2026-09-30 | 2033250 | 158 | 20700325 | SA11C | F3XN | M10 | October monthly |  | https://docquery.fec.gov/dcdev/posted/2033250.fec | 2000502\|2008086\|2013737\|2033250\|2036994\|2056933 |
