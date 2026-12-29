# ActBlue receipt comparisons

Table `actblue-checks` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One ActBlue receipt ID cited by the study of federal gifts, with any member allocations using that receipt ID.

Note: A matching return uses the same transaction suffix. Blank return fields leave other identifiers open. Six of the receipts got their member entry on Dec. 27, 2026. The two studies overlap. Do not add them. See https://kevinnbass.github.io/frontier-ledger/#/methodology?section=returns.

- Rows: 298
- CSV: [actblue-checks.csv](actblue-checks.csv)
- Key: `receipt_transaction`
- Shown on the site at: `#/methodology`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| receipt_filing | conduit-periods | filing | 298 | 0 |
| return_filing | conduit-periods | filing | 3 | 0 |
| gift_offset | giving-lines | line_no | 2 | 0 |
| other_gift_line | giving-lines | line_no | 1 | 0 |
| member_offset | contributions | record_key | 1 | 0 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| receipt_transaction | id | ActBlue receipt transaction ID from a federal study gift. |
| receipt_date | date | Individual receipt date in the compared filing. It can differ from a memo or disclosure. |
| filed_name | string | Name from the filed contributor or payee fields. A comparison may identify another party. |
| receipt_usd | usd | ActBlue amount before allocation to any shares or subtraction of returns. |
| earmark | string | Designation printed by ActBlue on the individual receipt. |
| study_filing | id | ActBlue filing number cited by the federal study, including earlier versions. |
| receipt_filing | id | ActBlue filing containing the receipt in the selected report series. |
| receipt_line | integer | Physical receipt line in the selected ActBlue report, starting at one. |
| gift_lines | list | Numbers in giving-lines citing this ActBlue receipt. Multiple entries can split one payment. A vertical bar separates values. |
| study_gift_usd | usd | Amount on the indicated study gift lines before offsets. A committee line can hold the other part. |
| record_keys | list | Matching positive record_key values in contributions. Shares can use the same filing. A vertical bar separates values. |
| member_filings | list | Original ActBlue filing pointers in contributions, in record_keys order. A vertical bar separates values. |
| other_gift_line | id | Committee line in giving-lines carrying the other part of a divided receipt. |
| return_transaction | id | ActBlue return ID with the same suffix as the receipt, if located. |
| return_filing | id | Selected ActBlue filing containing the matching return. |
| return_line | integer | Physical return line in that ActBlue report, starting at one. |
| return_date | date | Return date on the cited committee or intermediary entry. |
| returned_usd | usd | Full amount on the return, shown as a positive number. |
| return_memo | string | Memo on the ActBlue return entry, where available. |
| gift_offset | id | Federal study line number already subtracting the return, if any. |
| member_offset | id | Member ledger key already subtracting the return, if any. |
| receipt_url | url | FEC report containing the selected ActBlue receipt. |
| return_url | url | FEC report containing the ActBlue return with a corresponding transaction suffix. |
| result | string | What the matching identifier establishes and how the two studies treat the return. |
| methodology_url | url | Public methodology with the comparison rules, limits and links to the related tables. |
| entry_url | url | Link to this comparison row in the public evidence table. |

## Rows

First 20 of 298 rows. The whole table is the CSV.

| receipt_transaction | receipt_date | filed_name | receipt_usd | earmark | study_filing | receipt_filing | receipt_line | gift_lines | study_gift_usd | record_keys | member_filings | other_gift_line | return_transaction | return_filing | return_line | return_date | returned_usd | return_memo | gift_offset | member_offset | receipt_url | return_url | result | methodology_url | entry_url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| SA11AI_686803128 | 2025-01-28 | HARLEY, SARAH | 27.00 | Earmarked for ALEXANDRIA OCASIO-CORTEZ FOR CONGRESS (C00639591) | 1909062 | 1909062 | 9263964 | 1 | 27.00 | e-O000172-1 | 1909062 |  |  |  |  |  |  |  |  |  | https://docquery.fec.gov/dcdev/posted/1909062.fec |  | No matching return ID in the individual lines checked. Other identifiers remain possible. | https://kevinnbass.github.io/frontier-ledger/#/methodology?section=returns | https://kevinnbass.github.io/frontier-ledger/#/methodology?check=actblue-checks&entry=SA11AI_686803128 |
| SA11AI_687007166 | 2025-01-29 | GARDNER-PRICE, DELIA | 25.00 | Earmarked for ILHAN FOR CONGRESS (C00680934) | 1909062 | 1909062 | 7732350 | 2 | 25.00 | e-O000173-1 | 1909062 |  |  |  |  |  |  |  |  |  | https://docquery.fec.gov/dcdev/posted/1909062.fec |  | No matching return ID in the individual lines checked. Other identifiers remain possible. | https://kevinnbass.github.io/frontier-ledger/#/methodology?section=returns | https://kevinnbass.github.io/frontier-ledger/#/methodology?check=actblue-checks&entry=SA11AI_687007166 |
| SA11AI_698434665 | 2025-03-13 | TULEK, CAGDAS | 50.00 | Earmarked for ALEXANDRIA OCASIO-CORTEZ FOR CONGRESS (C00639591) | 1909062 | 1909062 | 22916376 | 6 | 50.00 | e-O000172-2 | 1909062 |  |  |  |  |  |  |  |  |  | https://docquery.fec.gov/dcdev/posted/1909062.fec |  | No matching return ID in the individual lines checked. Other identifiers remain possible. | https://kevinnbass.github.io/frontier-ledger/#/methodology?section=returns | https://kevinnbass.github.io/frontier-ledger/#/methodology?check=actblue-checks&entry=SA11AI_698434665 |
| SA11AI_699601581 | 2025-03-19 | GARDNER-PRICE, DELIA | 25.00 | Earmarked for ILHAN FOR CONGRESS (C00680934) | 1909062 | 1909062 | 7732353 | 7 | 25.00 | e-O000173-2 | 1909062 |  |  |  |  |  |  |  |  |  | https://docquery.fec.gov/dcdev/posted/1909062.fec |  | No matching return ID in the individual lines checked. Other identifiers remain possible. | https://kevinnbass.github.io/frontier-ledger/#/methodology?section=returns | https://kevinnbass.github.io/frontier-ledger/#/methodology?check=actblue-checks&entry=SA11AI_699601581 |
| SA11AI_700823733 | 2025-03-23 | TULEK, CAGDAS | 20.00 | Earmarked for ALEXANDRIA OCASIO-CORTEZ FOR CONGRESS (C00639591) | 1909062 | 1909062 | 22916377 | 9 | 20.00 | e-O000172-3 | 1909062 |  |  |  |  |  |  |  |  |  | https://docquery.fec.gov/dcdev/posted/1909062.fec |  | No matching return ID in the individual lines checked. Other identifiers remain possible. | https://kevinnbass.github.io/frontier-ledger/#/methodology?section=returns | https://kevinnbass.github.io/frontier-ledger/#/methodology?check=actblue-checks&entry=SA11AI_700823733 |
| SA11AI_703867028 | 2025-04-01 | BOST, KIM | 50.00 | Earmarked for CORY BOOKER FOR SENATE (C00540500) | 1909062 | 1909062 | 2236662 | 12 | 50.00 | e-B001288-1 | 1909062 |  |  |  |  |  |  |  |  |  | https://docquery.fec.gov/dcdev/posted/1909062.fec |  | No matching return ID in the individual lines checked. Other identifiers remain possible. | https://kevinnbass.github.io/frontier-ledger/#/methodology?section=returns | https://kevinnbass.github.io/frontier-ledger/#/methodology?check=actblue-checks&entry=SA11AI_703867028 |
| SA11AI_707733168 | 2025-04-20 | PARROTT, NATHANIEL | 100.00 | Earmarked for ALEXANDRIA OCASIO-CORTEZ FOR CONGRESS (C00639591) | 1909062 | 1909062 | 17268047 | 13 | 100.00 | e-O000172-4 | 1909062 |  |  |  |  |  |  |  |  |  | https://docquery.fec.gov/dcdev/posted/1909062.fec |  | No matching return ID in the individual lines checked. Other identifiers remain possible. | https://kevinnbass.github.io/frontier-ledger/#/methodology?section=returns | https://kevinnbass.github.io/frontier-ledger/#/methodology?check=actblue-checks&entry=SA11AI_707733168 |
| SA11AI_718970028 | 2025-06-13 | GARDNER-PRICE, DELIA | 50.00 | Earmarked for RO FOR CONGRESS (C00503185) | 1909062 | 1909062 | 7732356 | 26 | 50.00 | e-K000389-4 | 1909062 |  |  |  |  |  |  |  |  |  | https://docquery.fec.gov/dcdev/posted/1909062.fec |  | No matching return ID in the individual lines checked. Other identifiers remain possible. | https://kevinnbass.github.io/frontier-ledger/#/methodology?section=returns | https://kevinnbass.github.io/frontier-ledger/#/methodology?check=actblue-checks&entry=SA11AI_718970028 |
| SA11AI_718970029 | 2025-06-13 | GARDNER-PRICE, DELIA | 50.00 | Earmarked for ALEX PADILLA FOR SENATE (C00765164) | 1909062 | 1909062 | 7732354 | 29 | 50.00 | e-P000145-2 | 1909062 |  |  |  |  |  |  |  |  |  | https://docquery.fec.gov/dcdev/posted/1909062.fec |  | No matching return ID in the individual lines checked. Other identifiers remain possible. | https://kevinnbass.github.io/frontier-ledger/#/methodology?section=returns | https://kevinnbass.github.io/frontier-ledger/#/methodology?check=actblue-checks&entry=SA11AI_718970029 |
| SA11AI_720732524 | 2025-06-22 | GARDNER-PRICE, DELIA | 50.00 | Earmarked for JASMINE FOR US (C00795450) | 1909062 | 1909062 | 7732359 | 30 | 50.00 | e-C001130-1 | 1909062 |  |  |  |  |  |  |  |  |  | https://docquery.fec.gov/dcdev/posted/1909062.fec |  | No matching return ID in the individual lines checked. Other identifiers remain possible. | https://kevinnbass.github.io/frontier-ledger/#/methodology?section=returns | https://kevinnbass.github.io/frontier-ledger/#/methodology?check=actblue-checks&entry=SA11AI_720732524 |
| SA11AI_728189087 | 2025-07-26 | TULEK, CAGDAS | 10.00 | Earmarked for MGP VICTORY FUND (C00896225) | 1953256 | 1953256 | 23432829 | 43 | 10.00 | e-G000600-2 | 1953256 |  |  |  |  |  |  |  |  |  | https://docquery.fec.gov/dcdev/posted/1953256.fec |  | No matching return ID in the individual lines checked. Other identifiers remain possible. | https://kevinnbass.github.io/frontier-ledger/#/methodology?section=returns | https://kevinnbass.github.io/frontier-ledger/#/methodology?check=actblue-checks&entry=SA11AI_728189087 |
| SA11AI_729741703 | 2025-08-02 | GARDNER-PRICE, DELIA | 25.00 | Earmarked for JASMINE FOR US (C00795450) | 1953256 | 1953256 | 7895612 | 44 | 25.00 | e-C001130-2 | 1953256 |  |  |  |  |  |  |  |  |  | https://docquery.fec.gov/dcdev/posted/1953256.fec |  | No matching return ID in the individual lines checked. Other identifiers remain possible. | https://kevinnbass.github.io/frontier-ledger/#/methodology?section=returns | https://kevinnbass.github.io/frontier-ledger/#/methodology?check=actblue-checks&entry=SA11AI_729741703 |
| SA11AI_734065557 | 2025-08-21 | GARDNER-PRICE, DELIA | 100.00 | Earmarked for JASMINE FOR US (C00795450) | 1953256 | 1953256 | 7895622 | 47 | 100.00 | e-C001130-3 | 1953256 |  |  |  |  |  |  |  |  |  | https://docquery.fec.gov/dcdev/posted/1953256.fec |  | No matching return ID in the individual lines checked. Other identifiers remain possible. | https://kevinnbass.github.io/frontier-ledger/#/methodology?section=returns | https://kevinnbass.github.io/frontier-ledger/#/methodology?check=actblue-checks&entry=SA11AI_734065557 |
| SA11AI_734418562 | 2025-08-22 | GARDNER-PRICE, DELIA | 35.00 | Earmarked for RAJA FOR ILLINOIS (C00904466) | 1953256 | 1953256 | 7895624 | 49 | 35.00 | e-K000391-4 | 1953256 |  |  |  |  |  |  |  |  |  | https://docquery.fec.gov/dcdev/posted/1953256.fec |  | No matching return ID in the individual lines checked. Other identifiers remain possible. | https://kevinnbass.github.io/frontier-ledger/#/methodology?section=returns | https://kevinnbass.github.io/frontier-ledger/#/methodology?check=actblue-checks&entry=SA11AI_734418562 |
| SA11AI_742474998 | 2025-09-24 | LIN, TAO | 7000.00 | Earmarked for TED LIEU FOR CONGRESS (C00556506) | 1953256 | 1953256 | 13619767 | 69\|70 | 7000.00 | e-L000582-3\|e-L000582-4 | 1953256\|1953256 |  |  |  |  |  |  |  |  |  | https://docquery.fec.gov/dcdev/posted/1953256.fec |  | No matching return ID in the individual lines checked. Other identifiers remain possible. | https://kevinnbass.github.io/frontier-ledger/#/methodology?section=returns | https://kevinnbass.github.io/frontier-ledger/#/methodology?check=actblue-checks&entry=SA11AI_742474998 |
| SA11AI_747508749 | 2025-10-10 | BILLS, STEVEN | 7000.00 | Earmarked for FRIENDS OF MARK WARNER (C00438713) | 1953256 | 1953256 | 1873361 | 86\|87 | 7000.00 | e-W000805-1\|e-W000805-2 | 1953256\|1953256 |  |  |  |  |  |  |  |  |  | https://docquery.fec.gov/dcdev/posted/1953256.fec |  | No matching return ID in the individual lines checked. Other identifiers remain possible. | https://kevinnbass.github.io/frontier-ledger/#/methodology?section=returns | https://kevinnbass.github.io/frontier-ledger/#/methodology?check=actblue-checks&entry=SA11AI_747508749 |
| SA11AI_749413451 | 2025-10-18 | BILLS, STEVEN | 15000.00 | Earmarked for MARK WARNER VICTORY FUND (C00895219) | 1953256 | 1953256 | 1873363 | 98 | 15000.00 | e-W000805-5 | 1953256 |  |  |  |  |  |  |  |  |  | https://docquery.fec.gov/dcdev/posted/1953256.fec |  | No matching return ID in the individual lines checked. Other identifiers remain possible. | https://kevinnbass.github.io/frontier-ledger/#/methodology?section=returns | https://kevinnbass.github.io/frontier-ledger/#/methodology?check=actblue-checks&entry=SA11AI_749413451 |
| SA11AI_758151160 | 2025-11-25 | BILLS, STEVEN | 5000.00 | Earmarked for ADVANCING DEMOCRACY AND MOBILIZATION PAC (C00422774) | 1953256 | 1953256 | 1873372 | 142 | 5000.00 | e-S001150-5 | 1953256 |  |  |  |  |  |  |  |  |  | https://docquery.fec.gov/dcdev/posted/1953256.fec |  | No matching return ID in the individual lines checked. Other identifiers remain possible. | https://kevinnbass.github.io/frontier-ledger/#/methodology?section=returns | https://kevinnbass.github.io/frontier-ledger/#/methodology?check=actblue-checks&entry=SA11AI_758151160 |
| SA11AI_759894324 | 2025-12-03 | SMITH, PAUL | 100.00 | Earmarked for MARK KELLY FOR SENATE (C00696526) | 1953256 | 1953256 | 21576009 | 144 | 100.00 | e-K000377-1 | 1953256 |  |  |  |  |  |  |  |  |  | https://docquery.fec.gov/dcdev/posted/1953256.fec |  | No matching return ID in the individual lines checked. Other identifiers remain possible. | https://kevinnbass.github.io/frontier-ledger/#/methodology?section=returns | https://kevinnbass.github.io/frontier-ledger/#/methodology?check=actblue-checks&entry=SA11AI_759894324 |
| SA11AI_764716130 | 2025-12-28 | ESCAMILLA, MIGUEL | 25.00 | Earmarked for JON OSSOFF FOR SENATE (C00718866) | 1953256 | 1953256 | 6658864 | 152 | 25.00 | e-O000174-1 | 1953256 |  |  |  |  |  |  |  |  |  | https://docquery.fec.gov/dcdev/posted/1953256.fec |  | No matching return ID in the individual lines checked. Other identifiers remain possible. | https://kevinnbass.github.io/frontier-ledger/#/methodology?section=returns | https://kevinnbass.github.io/frontier-ledger/#/methodology?check=actblue-checks&entry=SA11AI_764716130 |
