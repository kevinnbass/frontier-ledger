# AnthroPAC payments by member

Table `anthropac-by-recipient-type` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One member of the Nov. 26, 2026 roster with AnthroPAC payments and voids by receiving committee type.

Note: Use #/federal?view=pac-members&member={member_key}. AnthroPAC reports cover April 3 through Nov. 23, 2026. Campaign committees, leadership PACs and joint fundraisers are separate. A joint fundraiser may split a payment among participants. The signed lines already appear in contributions. Split each committee type’s keys on | and use contributions.record_key. Keep all voids. Zero can mean no entry or a full offset. EM12 includes two campaign payments whose committees have multiple candidate IDs. The candidate directory excludes those payments. Keep the overlapping views and personal gifts separate.

- Rows: 533
- CSV: [anthropac-by-recipient-type.csv](anthropac-by-recipient-type.csv)
- Key: `bioguide`
- Shown on the site at: `#/federal`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| bioguide | members | bioguide | 533 | 0 |
| member_key | members | member_key | 533 | 0 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| bioguide | id | Member ID on the November 26, 2026 roster. Joins members.bioguide. |
| member_key | id | Site member key on the same roster. Joins members.member_key. |
| name | string | Member name from the study roster. |
| chamber | string | House or Senate on the roster date. |
| state | id | State code on that roster. |
| party | id | Roster party code for the member. This is separate from the payment recipient’s party. |
| roster_date | date | Date used for membership in the study. |
| coverage_through | date | Last day covered by the selected AnthroPAC reports. |
| status | string | Values are “Positive net”, “Fully offset” and “No line”. The last means EM12 lists no payment. A zero can also mean a full offset. |
| payments | integer | Positive payment lines to the three member-linked committee types together. |
| positive_usd | usd | Positive payments before voids to the three member-linked committee types together. |
| void_count | integer | Void lines to the three member-linked committee types together. |
| voids_usd | usd | Signed amount of voids to the three member-linked committee types together. Already included in the net. |
| net_usd | usd | Payments after voids to the three member-linked committee types together. |
| campaign_payments | integer | Positive payment lines to the member-linked campaign committee. |
| campaign_positive_usd | usd | Positive payments before voids to the member-linked campaign committee. |
| campaign_void_count | integer | Void lines to the member-linked campaign committee. |
| campaign_voids_usd | usd | Signed amount of voids to the member-linked campaign committee. Already included in the net. |
| campaign_net_usd | usd | Payments after voids to the member-linked campaign committee. |
| campaign_ids | list | Distinct FEC payee IDs on campaign committee lines, including voids. Values use \| as the separator. |
| campaign_keys | list | All campaign committee payment and void keys in contributions.record_key, in date order. Values use \| as the separator. |
| leadership_payments | integer | Positive payment lines to the member-linked leadership PAC. |
| leadership_positive_usd | usd | Positive payments before voids to the member-linked leadership PAC. |
| leadership_void_count | integer | Void lines to the member-linked leadership PAC. |
| leadership_voids_usd | usd | Signed amount of voids to the member-linked leadership PAC. Already included in the net. |
| leadership_net_usd | usd | Payments after voids to the member-linked leadership PAC. |
| leadership_ids | list | Distinct FEC payee IDs on leadership PAC lines, including voids. Values use \| as the separator. |
| leadership_keys | list | All leadership PAC payment and void keys in contributions.record_key, in date order. Values use \| as the separator. |
| joint_payments | integer | Positive payment lines to the member-linked joint fundraising committee. |
| joint_positive_usd | usd | Positive payments before voids to the member-linked joint fundraising committee. |
| joint_void_count | integer | Void lines to the member-linked joint fundraising committee. |
| joint_voids_usd | usd | Signed amount of voids to the member-linked joint fundraising committee. Already included in the net. |
| joint_net_usd | usd | Payments after voids to the member-linked joint fundraising committee. |
| joint_ids | list | Distinct FEC payee IDs on joint fundraising committee lines, including voids. Values use \| as the separator. |
| joint_keys | list | All joint fundraising committee payment and void keys in contributions.record_key, in date order. Values use \| as the separator. |
| shared_keys | list | Campaign keys with competing candidate IDs. Retained in EM12 and left out of candidate totals. Values use \| as the separator. |
| first_item | date | First dated item on the member’s lines, including any payment later voided. |
| last_item | date | Last dated item, including any void. |
| files | list | Distinct FEC report numbers supporting these rows. Values use \| as the separator. |
| filing_urls | list | Official electronic filings, in the same order as files. Values use \| as the separator. |

## Rows

First 20 of 533 rows. The whole table is the CSV.

| bioguide | member_key | name | chamber | state | party | roster_date | coverage_through | status | payments | positive_usd | void_count | voids_usd | net_usd | campaign_payments | campaign_positive_usd | campaign_void_count | campaign_voids_usd | campaign_net_usd | campaign_ids | campaign_keys | leadership_payments | leadership_positive_usd | leadership_void_count | leadership_voids_usd | leadership_net_usd | leadership_ids | leadership_keys | joint_payments | joint_positive_usd | joint_void_count | joint_voids_usd | joint_net_usd | joint_ids | joint_keys | shared_keys | first_item | last_item | files | filing_urls |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| A000055 | aderholt | Robert B. Aderholt | House | AL | R | 2026-11-26 | 2026-11-23 | No line | 0 | 0.00 | 0 | 0.00 | 0.00 | 0 | 0.00 | 0 | 0.00 | 0.00 |  |  | 0 | 0.00 | 0 | 0.00 | 0.00 |  |  | 0 | 0.00 | 0 | 0.00 | 0.00 |  |  |  |  |  |  |  |
| A000148 | auchincloss | Jake Auchincloss | House | MA | D | 2026-11-26 | 2026-11-23 | No line | 0 | 0.00 | 0 | 0.00 | 0.00 | 0 | 0.00 | 0 | 0.00 | 0.00 |  |  | 0 | 0.00 | 0 | 0.00 | 0.00 |  |  | 0 | 0.00 | 0 | 0.00 | 0.00 |  |  |  |  |  |  |  |
| A000369 | amodei | Mark E. Amodei | House | NV | R | 2026-11-26 | 2026-11-23 | No line | 0 | 0.00 | 0 | 0.00 | 0.00 | 0 | 0.00 | 0 | 0.00 | 0.00 |  |  | 0 | 0.00 | 0 | 0.00 | 0.00 |  |  | 0 | 0.00 | 0 | 0.00 | 0.00 |  |  |  |  |  |  |  |
| A000370 | adams | Alma S. Adams | House | NC | D | 2026-11-26 | 2026-11-23 | No line | 0 | 0.00 | 0 | 0.00 | 0.00 | 0 | 0.00 | 0 | 0.00 | 0.00 |  |  | 0 | 0.00 | 0 | 0.00 | 0.00 |  |  | 0 | 0.00 | 0 | 0.00 | 0.00 |  |  |  |  |  |  |  |
| A000371 | aguilar | Pete Aguilar | House | CA | D | 2026-11-26 | 2026-11-23 | Positive net | 1 | 3500.00 | 0 | 0.00 | 3500.00 | 1 | 3500.00 | 0 | 0.00 | 3500.00 | C00510461 | p-2031402-23345117 | 0 | 0.00 | 0 | 0.00 | 0.00 |  |  | 0 | 0.00 | 0 | 0.00 | 0.00 |  |  |  | 2026-09-25 | 2026-09-25 | 2031402 | https://docquery.fec.gov/dcdev/posted/2031402.fec |
| A000372 | allen | Rick W. Allen | House | GA | R | 2026-11-26 | 2026-11-23 | No line | 0 | 0.00 | 0 | 0.00 | 0.00 | 0 | 0.00 | 0 | 0.00 | 0.00 |  |  | 0 | 0.00 | 0 | 0.00 | 0.00 |  |  | 0 | 0.00 | 0 | 0.00 | 0.00 |  |  |  |  |  |  |  |
| A000375 | arrington | Jodey C. Arrington | House | TX | R | 2026-11-26 | 2026-11-23 | No line | 0 | 0.00 | 0 | 0.00 | 0.00 | 0 | 0.00 | 0 | 0.00 | 0.00 |  |  | 0 | 0.00 | 0 | 0.00 | 0.00 |  |  | 0 | 0.00 | 0 | 0.00 | 0.00 |  |  |  |  |  |  |  |
| A000379 | alford | Mark Alford | House | MO | R | 2026-11-26 | 2026-11-23 | No line | 0 | 0.00 | 0 | 0.00 | 0.00 | 0 | 0.00 | 0 | 0.00 | 0.00 |  |  | 0 | 0.00 | 0 | 0.00 | 0.00 |  |  | 0 | 0.00 | 0 | 0.00 | 0.00 |  |  |  |  |  |  |  |
| A000380 | amo | Gabe Amo | House | RI | D | 2026-11-26 | 2026-11-23 | Positive net | 1 | 3500.00 | 0 | 0.00 | 3500.00 | 0 | 0.00 | 0 | 0.00 | 0.00 |  |  | 1 | 3500.00 | 0 | 0.00 | 3500.00 | C00866111 | p-2013792-23212544 | 0 | 0.00 | 0 | 0.00 | 0.00 |  |  |  | 2026-08-25 | 2026-08-25 | 2013792 | https://docquery.fec.gov/dcdev/posted/2013792.fec |
| A000381 | ansari | Yassamin Ansari | House | AZ | D | 2026-11-26 | 2026-11-23 | No line | 0 | 0.00 | 0 | 0.00 | 0.00 | 0 | 0.00 | 0 | 0.00 | 0.00 |  |  | 0 | 0.00 | 0 | 0.00 | 0.00 |  |  | 0 | 0.00 | 0 | 0.00 | 0.00 |  |  |  |  |  |  |  |
| A000382 | alsobrooks | Angela D. Alsobrooks | Senate | MD | D | 2026-11-26 | 2026-11-23 | No line | 0 | 0.00 | 0 | 0.00 | 0.00 | 0 | 0.00 | 0 | 0.00 | 0.00 |  |  | 0 | 0.00 | 0 | 0.00 | 0.00 |  |  | 0 | 0.00 | 0 | 0.00 | 0.00 |  |  |  |  |  |  |  |
| A000383 | armstrong | Alan Armstrong | Senate | OK | R | 2026-11-26 | 2026-11-23 | No line | 0 | 0.00 | 0 | 0.00 | 0.00 | 0 | 0.00 | 0 | 0.00 | 0.00 |  |  | 0 | 0.00 | 0 | 0.00 | 0.00 |  |  | 0 | 0.00 | 0 | 0.00 | 0.00 |  |  |  |  |  |  |  |
| B000490 | bishop | Sanford D. Bishop, Jr. | House | GA | D | 2026-11-26 | 2026-11-23 | No line | 0 | 0.00 | 0 | 0.00 | 0.00 | 0 | 0.00 | 0 | 0.00 | 0.00 |  |  | 0 | 0.00 | 0 | 0.00 | 0.00 |  |  | 0 | 0.00 | 0 | 0.00 | 0.00 |  |  |  |  |  |  |  |
| B000668 | bentz | Cliff Bentz | House | OR | R | 2026-11-26 | 2026-11-23 | No line | 0 | 0.00 | 0 | 0.00 | 0.00 | 0 | 0.00 | 0 | 0.00 | 0.00 |  |  | 0 | 0.00 | 0 | 0.00 | 0.00 |  |  | 0 | 0.00 | 0 | 0.00 | 0.00 |  |  |  |  |  |  |  |
| B000740 | bice | Stephanie I. Bice | House | OK | R | 2026-11-26 | 2026-11-23 | No line | 0 | 0.00 | 0 | 0.00 | 0.00 | 0 | 0.00 | 0 | 0.00 | 0.00 |  |  | 0 | 0.00 | 0 | 0.00 | 0.00 |  |  | 0 | 0.00 | 0 | 0.00 | 0.00 |  |  |  |  |  |  |  |
| B000825 | boebert | Lauren Boebert | House | CO | R | 2026-11-26 | 2026-11-23 | No line | 0 | 0.00 | 0 | 0.00 | 0.00 | 0 | 0.00 | 0 | 0.00 | 0.00 |  |  | 0 | 0.00 | 0 | 0.00 | 0.00 |  |  | 0 | 0.00 | 0 | 0.00 | 0.00 |  |  |  |  |  |  |  |
| B001230 | baldwin | Tammy Baldwin | Senate | WI | D | 2026-11-26 | 2026-11-23 | No line | 0 | 0.00 | 0 | 0.00 | 0.00 | 0 | 0.00 | 0 | 0.00 | 0.00 |  |  | 0 | 0.00 | 0 | 0.00 | 0.00 |  |  | 0 | 0.00 | 0 | 0.00 | 0.00 |  |  |  |  |  |  |  |
| B001236 | boozman | John Boozman | Senate | AR | R | 2026-11-26 | 2026-11-23 | No line | 0 | 0.00 | 0 | 0.00 | 0.00 | 0 | 0.00 | 0 | 0.00 | 0.00 |  |  | 0 | 0.00 | 0 | 0.00 | 0.00 |  |  | 0 | 0.00 | 0 | 0.00 | 0.00 |  |  |  |  |  |  |  |
| B001243 | blackburn | Marsha Blackburn | Senate | TN | R | 2026-11-26 | 2026-11-23 | No line | 0 | 0.00 | 0 | 0.00 | 0.00 | 0 | 0.00 | 0 | 0.00 | 0.00 |  |  | 0 | 0.00 | 0 | 0.00 | 0.00 |  |  | 0 | 0.00 | 0 | 0.00 | 0.00 |  |  |  |  |  |  |  |
| B001257 | bilirakis | Gus M. Bilirakis | House | FL | R | 2026-11-26 | 2026-11-23 | Positive net | 1 | 3500.00 | 0 | 0.00 | 3500.00 | 1 | 3500.00 | 0 | 0.00 | 3500.00 | C00408534 | p-2031402-23345078 | 0 | 0.00 | 0 | 0.00 | 0.00 |  |  | 0 | 0.00 | 0 | 0.00 | 0.00 |  |  |  | 2026-09-25 | 2026-09-25 | 2031402 | https://docquery.fec.gov/dcdev/posted/2031402.fec |
