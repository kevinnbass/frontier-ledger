# Labor board cases of tech companies

Table `labor-board-cases` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One charge or petition at a company on the list of 33, or at a firm it owns.

Note: Filed January 2023 to Dec. 23, 2026. A charge is a claim, not a finding. Only 17 of the 33 companies have any. Firms with another name are marked in owned_firm.

- Rows: 818
- CSV: [labor-board-cases.csv](labor-board-cases.csv)
- Key: `case_number`
- Shown on the site at: `#/analysis/ai-companies-at-the-labor-board`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| company | labor-board-companies | company | 818 | 0 |
| year | labor-board-by-year | year | 818 | 0 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| case_number | id | Number the board gave the case: region, kind and running number. |
| company | string | Company of the list of 33 the case stands under. |
| owned_firm | string | The firm’s name if the company owns it and it appears under another name; else blank. |
| name_as_printed | string | Case name as the board prints it. |
| other_employer | string | Yes if the case name also gives an employer outside the company, such as a delivery contractor; else blank. |
| kind | string | Charge: a claim that an employer broke the labor law. Petition: a request about a union, most often for a vote. |
| date_filed | date | Day the case was filed. |
| year | year | Year of that day. |
| state | string | State or territory the board prints. |
| status | string | Open or closed, as the board printed it on Dec. 25, 2026. |
| outcome | string | For charges: open, settled or remedied, withdrawn, dismissed, or closed with the reason not read. For petitions: open or closed. |
| board_word | string | The board’s own reason for closing. Where the older copy gives none: the newest paper on the case’s page that can end a charge (settlement agreement, letter approving withdrawal, dismissal letter); it does not settle how the case ended. Blank if there is none. |
| complaint_seen | string | Yes if the case is open and a complaint is proven by a paper that can only follow one (the complaint, an answer to it, a judge’s decision, an appeal from it or from a ruling during the hearing) among the ten newest on its page, or by a ruling read; else blank. |
| ruling | string | Number of the newest ruling read that covers the charge; blank if none was found. A ruling may cover several charges; which finding belongs to which charge is not told. |
| ruling_by | string | Judge: a judge of the board, whose order is a recommendation that the board adopts if nobody objects. Board: the board’s members. |
| ruling_day | date | Day of the ruling. |
| ruling_result | string | Violation found: at least one violation in the ruling, others may be dismissed. Complaint dismissed: none. |
| ruling_url | url | Address of that ruling at the labor board. |
| url | url | The board’s page of the case. |

## Rows

First 20 of 818 rows. The whole table is the CSV.

| case_number | company | owned_firm | name_as_printed | other_employer | kind | date_filed | year | state | status | outcome | board_word | complaint_seen | ruling | ruling_by | ruling_day | ruling_result | ruling_url | url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 14-CA-402023 | Amazon |  | Amazon |  | Charge | 2026-12-23 | 2026 | MO | Open | Open |  |  |  |  |  |  |  | https://www.nlrb.gov/case/14-CA-402023 |
| 29-CA-401855 | Amazon |  | Amazon.com Services, LLC and its agent Amazon Logistics, Inc. (collectively “Amazon”) as a single or joint employer with Amazon Delivery Service Partner (“DSP”) DNA Logistics, Inc. (“DNAL”) | Yes | Charge | 2026-12-21 | 2026 | NY | Open | Open |  |  |  |  |  |  |  | https://www.nlrb.gov/case/29-CA-401855 |
| 22-CA-402027 | Amazon |  | Amazon |  | Charge | 2026-12-21 | 2026 | NJ | Open | Open |  |  |  |  |  |  |  | https://www.nlrb.gov/case/22-CA-402027 |
| 29-CA-401695 | Amazon |  | Amazon.com Services, LLC as an agent to/for, and/or as a single employer with, Amazon Logistics, Inc. (collectively “Amazon”), as a single and/or joint employer with its Delivery Service Partner Citydel Transport, LLC | Yes | Charge | 2026-12-15 | 2026 | NY | Open | Open |  |  |  |  |  |  |  | https://www.nlrb.gov/case/29-CA-401695 |
| 31-CA-401696 | Amazon |  | Amazon.com Services, LLC aka Amazon Logistics, Inc. ("Amazon") |  | Charge | 2026-12-14 | 2026 | CA | Open | Open |  |  |  |  |  |  |  | https://www.nlrb.gov/case/31-CA-401696 |
| 21-CA-401323 | Amazon |  | Amazon.com Services, LLC aka Amazon Logistics, Inc. ("Amazon") |  | Charge | 2026-12-14 | 2026 | CA | Open | Open |  |  |  |  |  |  |  | https://www.nlrb.gov/case/21-CA-401323 |
| 10-CA-401304 | Amazon |  | Amazon.com Services, LLC |  | Charge | 2026-12-14 | 2026 | GA | Open | Open |  |  |  |  |  |  |  | https://www.nlrb.gov/case/10-CA-401304 |
| 08-CA-401346 | Amazon |  | Amazon.com Services LLC (DCL5) |  | Charge | 2026-12-14 | 2026 | OH | Open | Open |  |  |  |  |  |  |  | https://www.nlrb.gov/case/08-CA-401346 |
| 05-CA-401401 | Microsoft | ZeniMax Media | Bethesda Game Studios, a studio of ZeniMax Media, Inc. |  | Charge | 2026-12-14 | 2026 | MD | Open | Open |  |  |  |  |  |  |  | https://www.nlrb.gov/case/05-CA-401401 |
| 19-CA-401113 | Amazon | Whole Foods | Whole Foods Market Pacific Northwest LLC |  | Charge | 2026-12-10 | 2026 | WA | Open | Open |  |  |  |  |  |  |  | https://www.nlrb.gov/case/19-CA-401113 |
| 19-CA-400785 | Amazon |  | Amazon.com, Inc. |  | Charge | 2026-12-07 | 2026 | OR | Open | Open |  |  |  |  |  |  |  | https://www.nlrb.gov/case/19-CA-400785 |
| 16-CA-400987 | SpaceX |  | Space Exploration Technologies Corp. (SpaceX) |  | Charge | 2026-12-04 | 2026 | TX | Open | Open |  |  |  |  |  |  |  | https://www.nlrb.gov/case/16-CA-400987 |
| 05-RD-400689 | Microsoft | ZeniMax Media | Bethesda Game Studios |  | Petition | 2026-12-04 | 2026 | MD | Open | Open |  |  |  |  |  |  |  | https://www.nlrb.gov/case/05-RD-400689 |
| 32-CA-400827 | Meta |  | Meta Platforms, Inc., and Quality AI as joint employers | Yes | Charge | 2026-12-03 | 2026 | CA | Open | Open |  |  |  |  |  |  |  | https://www.nlrb.gov/case/32-CA-400827 |
| 07-CA-400648 | Amazon |  | Amazon |  | Charge | 2026-12-03 | 2026 | MI | Open | Open |  |  |  |  |  |  |  | https://www.nlrb.gov/case/07-CA-400648 |
| 10-CA-400380 | Amazon |  | Amazon.com Services LLC, RDU1 |  | Charge | 2026-12-02 | 2026 | NC | Open | Open |  |  |  |  |  |  |  | https://www.nlrb.gov/case/10-CA-400380 |
| 29-CA-400242 | Amazon |  | Amazon.com Services, LLC |  | Charge | 2026-11-30 | 2026 | NY | Open | Open |  |  |  |  |  |  |  | https://www.nlrb.gov/case/29-CA-400242 |
| 29-CA-400181 | Amazon |  | Amazon.com Services, LLC |  | Charge | 2026-11-30 | 2026 | NY | Open | Open |  |  |  |  |  |  |  | https://www.nlrb.gov/case/29-CA-400181 |
| 29-CA-400171 | Amazon |  | Amazon.com Services, LLC |  | Charge | 2026-11-30 | 2026 | NY | Open | Open |  |  |  |  |  |  |  | https://www.nlrb.gov/case/29-CA-400171 |
| 19-CA-399925 | Amazon |  | Amazon.com Services LLC |  | Charge | 2026-11-23 | 2026 | OR | Open | Open |  |  |  |  |  |  |  | https://www.nlrb.gov/case/19-CA-399925 |
