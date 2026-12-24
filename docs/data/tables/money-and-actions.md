# Money and actions

Table `money-and-actions` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One member or candidate with measures for items naming that person.

Note: Ads use all original items for and against that person, with a separate total from each committee’s first Public First Action receipt. Only that last total determines whether the category counts. Race context is navigation only. An unchecked kind stays distinct from zero.

- Rows: 535
- CSV: [money-and-actions.csv](money-and-actions.csv)
- Key: `member_key`
- Shown on the site at: `#/patterns`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| member_key | members | member_key | 533 | 2 |
| candidate_id | independent-spending-by-candidate | candidate_id | 17 | 0 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| member_key | id | The site's short key for the member or candidate; for a serving member it is the address of the member's page (#/member/<key>). |
| name | string | The member's or candidate's name. |
| candidate | string | Says candidate, not a serving member, for a candidate row; blank for members. |
| chamber | string | House or Senate for the member or candidate. |
| state | string | Two-letter postal code of the state. |
| party | string | Party letter of the member (D, R or I); blank for a candidate row. |
| employees_gifts_usd | string | Net personal gifts in dollars to the member’s or candidate’s committees in the study’s employee series after refunds, or the words “not yet checked”. The study links donors in its employee series to Anthropic through their reported work. |
| employees_giving | integer | For a member, the number of donor groups in the employee series with at least one positive gift to that member’s committees. For a candidate, the study’s reported donor count. Blank when employee gifts are not yet checked. |
| largest_30_days_usd | usd | Employees' gifts in the 30-day window with the most giving. |
| largest_30_days_from | date | First gift date in that 30-day window. |
| largest_30_days_to | date | Last gift date in that 30-day window. |
| anthropac_usd | string | Net total, in dollars, of AnthroPAC's gifts to the member's or candidate's committees, refunds taken out, or the words not yet checked. |
| lobbyists_gifts_usd | string | Net total, in dollars, of personal gifts to the member by lobbyists registered for Anthropic, as the member page counts them; each is the lobbyist's own money; not yet checked for every candidate row. |
| bills_in_lobbying_reports | string | Number of the member's bills named in lobbying reports for Anthropic, or not yet checked. |
| statements_naming_anthropic | string | Number of the member's statements naming Anthropic, or not yet checked. |
| joint_letters | string | Number of joint letters naming Anthropic the member signed, or not yet checked. |
| former_staff_lobbying_for_anthropic | string | Number of the member's former staff lobbying for Anthropic, or not yet checked. |
| ads_race | string | Linked race for the person or seat. Use the separate role and row keys to tell the two links apart. |
| candidate_id | id | Resolved FEC ID for the named subject. Blank for a seat link alone. |
| spending_role | string | Named only, named and others, or seat only. Blank if the person has no positive item or seat context. |
| named_spending_rows | list | Keys in independent-spending-joins for spending naming this person. A vertical bar separates values. |
| race_context_rows | list | Keys in independent-spending-joins for other candidates in the race. These amounts stay outside this subject’s totals. A vertical bar separates values. |
| ads_for_member_usd | usd | Original items for this member or candidate across all dates, before adjustments. |
| ads_against_member_usd | usd | Original items against this member or candidate across all dates, before adjustments. |
| ads_naming_member_on_or_after_first_gift_usd | usd | Items for and against this subject from each spender’s first Public First Action receipt date, before adjustments. |
| named_after_refunds_usd | usd | Original items naming this person, less documented refunds across all dates. |
| named_undisputed_usd | usd | Original items naming this person, less documented refunds and disputed follow-ups only. |
| named_adjustment_keys | list | Filing and physical line references for adjustments to amounts naming this subject. A vertical bar separates values. |
| count_of_kinds_present | integer | Number of kinds of record present for the member. |
| kinds_present | list | Keys of the kinds present, separated by spaces. |
| kinds_not_yet_checked | list | Keys of the kinds not yet checked, separated by spaces. |

## Rows

First 20 of 535 rows. The whole table is the CSV.

| member_key | name | candidate | chamber | state | party | employees_gifts_usd | employees_giving | largest_30_days_usd | largest_30_days_from | largest_30_days_to | anthropac_usd | lobbyists_gifts_usd | bills_in_lobbying_reports | statements_naming_anthropic | joint_letters | former_staff_lobbying_for_anthropic | ads_race | candidate_id | spending_role | named_spending_rows | race_context_rows | ads_for_member_usd | ads_against_member_usd | ads_naming_member_on_or_after_first_gift_usd | named_after_refunds_usd | named_undisputed_usd | named_adjustment_keys | count_of_kinds_present | kinds_present | kinds_not_yet_checked |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| aderholt | Robert B. Aderholt |  | House | AL | R | 0 | 0 |  |  |  | 0 | 0 | 0 | 0 | 0 | 0 |  |  |  |  |  | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |  | 0 |  |  |
| auchincloss | Jake Auchincloss |  | House | MA | D | 46250 | 7 | 34000 | 2026-09-13 | 2026-09-30 | 0 | 1500 | 1 | 1 | 0 | 0 |  |  |  |  |  | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |  | 4 | employee_gifts lobbyists lobbied_bills statements |  |
| amodei | Mark E. Amodei |  | House | NV | R | 0 | 0 |  |  |  | 0 | 0 | 0 | 0 | 0 | 0 |  |  |  |  |  | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |  | 0 |  |  |
| adams | Alma S. Adams |  | House | NC | D | 0 | 0 |  |  |  | 0 | 0 | 0 | 0 | 0 | 0 |  |  |  |  |  | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |  | 0 |  |  |
| aguilar | Pete Aguilar |  | House | CA | D | 30000 | 3 | 25000 | 2026-06-15 | 2026-06-17 | 3500 | 7250 | 0 | 0 | 0 | 0 |  |  |  |  |  | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |  | 3 | employee_gifts anthropac lobbyists |  |
| allen | Rick W. Allen |  | House | GA | R | 0 | 0 |  |  |  | 0 | 0 | 0 | 0 | 0 | 0 |  |  |  |  |  | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |  | 0 |  |  |
| arrington | Jodey C. Arrington |  | House | TX | R | 0 | 0 |  |  |  | 0 | 0 | 1 | 0 | 0 | 0 |  |  |  |  |  | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |  | 1 | lobbied_bills |  |
| alford | Mark Alford |  | House | MO | R | 0 | 0 |  |  |  | 0 | 500 | 0 | 0 | 0 | 1 |  |  |  |  |  | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |  | 2 | lobbyists former_staff |  |
| amo | Gabe Amo |  | House | RI | D | 29500 | 5 | 29000 | 2026-09-04 | 2026-09-22 | 3500 | 3250 | 1 | 0 | 5 | 0 |  |  |  |  |  | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |  | 5 | employee_gifts anthropac lobbyists lobbied_bills letters |  |
| ansari | Yassamin Ansari |  | House | AZ | D | 14000 | 4 | 14000 | 2026-10-25 | 2026-10-25 | 0 | 0 | 0 | 1 | 5 | 0 | H-AZ-3 | H4AZ03109 | named only | H-AZ-3:C00684258:H4AZ03109:S |  | 260.87 | 0.00 | 0.00 | 260.87 | 260.87 |  | 3 | employee_gifts statements letters |  |
| alsobrooks | Angela D. Alsobrooks |  | Senate | MD | D | 36020 | 4 | 36000 | 2026-10-18 | 2026-11-03 | 0 | 3500 | 3 | 0 | 0 | 0 | none on file |  |  |  |  | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |  | 3 | employee_gifts lobbyists lobbied_bills |  |
| armstrong | Alan Armstrong |  | Senate | OK | R | 0 | 0 |  |  |  | 0 | 0 | 1 | 0 | 0 | 0 | S-OK |  | seat only |  | S-OK:C00928390:S6OK04247:S | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |  | 1 | lobbied_bills |  |
| bishop | Sanford D. Bishop, Jr. |  | House | GA | D | 0 | 0 |  |  |  | 0 | 0 | 1 | 0 | 0 | 0 |  |  |  |  |  | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |  | 1 | lobbied_bills |  |
| bentz | Cliff Bentz |  | House | OR | R | 0 | 0 |  |  |  | 0 | 0 | 0 | 0 | 0 | 0 |  |  |  |  |  | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |  | 0 |  |  |
| bice | Stephanie I. Bice |  | House | OK | R | 0 | 0 |  |  |  | 0 | 4500 | 0 | 0 | 0 | 0 |  |  |  |  |  | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |  | 1 | lobbyists |  |
| boebert | Lauren Boebert |  | House | CO | R | 0 | 0 |  |  |  | 0 | 0 | 1 | 0 | 0 | 0 |  |  |  |  |  | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |  | 1 | lobbied_bills |  |
| baldwin | Tammy Baldwin |  | Senate | WI | D | 7500 | 2 | 5000 | 2026-02-07 | 2026-02-07 | 0 | 2000 | 0 | 1 | 0 | 1 | none on file |  |  |  |  | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |  | 4 | employee_gifts lobbyists statements former_staff |  |
| boozman | John Boozman |  | Senate | AR | R | 0 | 0 |  |  |  | 0 | 2000 | 1 | 0 | 0 | 1 | none on file |  |  |  |  | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |  | 3 | lobbyists lobbied_bills former_staff |  |
| blackburn | Marsha Blackburn |  | Senate | TN | R | 0 | 0 |  |  |  | 0 | 0 | 4 | 0 | 0 | 0 | none on file |  |  |  |  | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |  | 1 | lobbied_bills |  |
| bilirakis | Gus M. Bilirakis |  | House | FL | R | 0 | 0 |  |  |  | 3500 | 0 | 2 | 0 | 1 | 1 |  |  |  |  |  | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |  | 4 | anthropac lobbied_bills letters former_staff |  |
