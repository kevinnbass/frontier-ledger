# Money and actions

Table `money-and-actions` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One member or candidate: each kind of record's figure, the largest 30 days of employee giving, and the ads in the race.

Note: Ad amounts are the filed spending of committees Public First Action gave money to, not Anthropic's or Public First Action's money; "not yet checked" is not zero; candidate rows have no bill, statement, letter, staff or lobbyist figures. The ads_race and traced columns are about the race on file for the person's seat; its ads can name other candidates and not this person (ads_for_member_usd and ads_against_member_usd say what names this person).

- Rows: 535
- CSV: [money-and-actions.csv](money-and-actions.csv)
- Key: `member_key`
- Shown on the site at: `#/patterns`
- All tables: [llms.txt](../../llms.txt). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| member_key | members | member_key | 533 | 2 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| member_key | id | The site's short key for the member or candidate; for a serving member it is the address of the member's page (#/member/<key>). |
| name | string | The member's or candidate's name. |
| candidate | string | Says candidate, not a serving member, for a candidate row; blank for members. |
| chamber | string | House or Senate. |
| state | string | Two-letter postal code of the state. |
| party | string | Party letter of the member (D, R or I); blank for a candidate row. |
| employees_gifts_usd | string | Net total, in dollars, of gifts to the member's committees by people whose filing line names Anthropic as employer, refunds taken out; each gift is that person's own money; or the words not yet checked. |
| employees_giving | integer | Number of different people whose filing names Anthropic as employer and who have a gift above zero to the member's committees; blank where employees' gifts are not yet checked. |
| largest_30_days_usd | usd | Employees' gifts in the 30-day window with the most giving. |
| largest_30_days_from | date | First gift date in that 30-day window. |
| largest_30_days_to | date | Last gift date in that 30-day window. |
| anthropac_usd | string | Net total, in dollars, of AnthroPAC's gifts to the member's or candidate's committees, refunds taken out, or the words not yet checked. |
| lobbyists_gifts_usd | string | Net total, in dollars, of personal gifts to the member by lobbyists registered for Anthropic, as the member page counts them; each is the lobbyist's own money; not yet checked for every candidate row. |
| bills_in_lobbying_reports | string | Number of the member's bills named in lobbying reports for Anthropic, or not yet checked. |
| statements_naming_anthropic | string | Number of the member's statements naming Anthropic, or not yet checked. |
| joint_letters | string | Number of joint letters naming Anthropic the member signed, or not yet checked. |
| former_staff_lobbying_for_anthropic | string | Number of the member's former staff lobbying for Anthropic, or not yet checked. |
| ads_race | string | Race code of the race on file for the person's seat with ads by committees Public First Action gave money to (such as H-AZ-3 or S-OK); none on file when no race is on file in the period; blank otherwise. |
| ads_for_member_usd | string | Dollars of independent ads for this person, as filed by the committees Public First Action gave money to, all dates (before and after its first gift); a committee's whole filed spending, not money of Anthropic or Public First Action; or not yet checked. |
| ads_against_member_usd | string | Dollars of independent ads against this person, as filed by the committees Public First Action gave money to, all dates (before and after its first gift); a committee's whole filed spending, not money of Anthropic or Public First Action; or not yet checked. |
| ads_naming_member_on_or_after_first_gift_usd | string | Dollars of ads for plus ads against this person, as filed by the committees Public First Action gave money to, dated on or after its first gift to each committee; the committees' own filed spending, not Anthropic's money; or not yet checked. |
| ads_for_other_candidates | list | Other candidates in the race on file for this seat with ads for them by committees Public First Action gave money to, each with the filed dollar amount of all dates, separated by semicolons; or not yet checked. |
| ads_against_other_candidates | list | Other candidates in the race on file for this seat with ads against them by committees Public First Action gave money to, each with the filed dollar amount of all dates, separated by semicolons; or not yet checked. |
| committees_and_public_first_action_share | list | Each committee with ads in the race on file, with Public First Action's gifts to it as a percent of all the committee raised in the period read (a dash where not known), separated by semicolons. |
| traced_documented_usd | usd | What the filings alone show of the ads in the race on file for this person's seat as traced to money from Anthropic, directly or through Public First Action; 0 where the filings show none. |
| traced_up_to_usd | usd | A computed ceiling, not a payment: the most of the ads in the race on file for this person's seat that the research could trace to money from Anthropic, directly or through Public First Action; the ads can name other candidates and not this person, and no filing shows that money paid for them. |
| count_of_kinds_present | integer | Number of kinds of record present for the member. |
| kinds_present | list | Keys of the kinds present, separated by spaces. |
| kinds_not_yet_checked | list | Keys of the kinds not yet checked, separated by spaces. |

## Rows

First 20 of 535 rows. The whole table is the CSV.

| member_key | name | candidate | chamber | state | party | employees_gifts_usd | employees_giving | largest_30_days_usd | largest_30_days_from | largest_30_days_to | anthropac_usd | lobbyists_gifts_usd | bills_in_lobbying_reports | statements_naming_anthropic | joint_letters | former_staff_lobbying_for_anthropic | ads_race | ads_for_member_usd | ads_against_member_usd | ads_naming_member_on_or_after_first_gift_usd | ads_for_other_candidates | ads_against_other_candidates | committees_and_public_first_action_share | traced_documented_usd | traced_up_to_usd | count_of_kinds_present | kinds_present | kinds_not_yet_checked |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| aderholt | Robert B. Aderholt |  | House | AL | R | 0 | 0 |  |  |  | 0 | 0 | 0 | 0 | 0 | 0 |  | 0 | 0 | 0 |  |  |  |  |  | 0 |  |  |
| auchincloss | Jake Auchincloss |  | House | MA | D | 46250 | 7 | 34000 | 2026-09-13 | 2026-09-30 | 0 | 1500 | 1 | 1 | 0 | 0 |  | 0 | 0 | 0 |  |  |  |  |  | 4 | employee_gifts lobbyists lobbied_bills statements |  |
| amodei | Mark E. Amodei |  | House | NV | R | 0 | 0 |  |  |  | 0 | 0 | 0 | 0 | 0 | 0 |  | 0 | 0 | 0 |  |  |  |  |  | 0 |  |  |
| adams | Alma S. Adams |  | House | NC | D | 0 | 0 |  |  |  | 0 | 0 | 0 | 0 | 0 | 0 |  | 0 | 0 | 0 |  |  |  |  |  | 0 |  |  |
| aguilar | Pete Aguilar |  | House | CA | D | 30000 | 3 | 25000 | 2026-06-15 | 2026-06-17 | 3500 | 7250 | 0 | 0 | 0 | 0 |  | 0 | 0 | 0 |  |  |  |  |  | 3 | employee_gifts anthropac lobbyists |  |
| allen | Rick W. Allen |  | House | GA | R | 0 | 0 |  |  |  | 0 | 0 | 0 | 0 | 0 | 0 |  | 0 | 0 | 0 |  |  |  |  |  | 0 |  |  |
| arrington | Jodey C. Arrington |  | House | TX | R | 0 | 0 |  |  |  | 0 | 0 | 1 | 0 | 0 | 0 |  | 0 | 0 | 0 |  |  |  |  |  | 1 | lobbied_bills |  |
| alford | Mark Alford |  | House | MO | R | 0 | 0 |  |  |  | 0 | 500 | 0 | 0 | 0 | 1 |  | 0 | 0 | 0 |  |  |  |  |  | 2 | lobbyists former_staff |  |
| amo | Gabe Amo |  | House | RI | D | 29500 | 5 | 29000 | 2026-09-04 | 2026-09-22 | 3500 | 3250 | 1 | 0 | 5 | 0 |  | 0 | 0 | 0 |  |  |  |  |  | 5 | employee_gifts anthropac lobbyists lobbied_bills letters |  |
| ansari | Yassamin Ansari |  | House | AZ | D | 14000 | 4 | 14000 | 2026-10-25 | 2026-10-25 | 0 | 0 | 0 | 1 | 5 | 0 | H-AZ-3 | 260.87 | 0 | 0 |  |  | UnidosUS Action PAC 7.23% | 0 | 0 | 3 | employee_gifts statements letters |  |
| alsobrooks | Angela D. Alsobrooks |  | Senate | MD | D | 36020 | 4 | 36000 | 2026-10-18 | 2026-11-03 | 0 | 3500 | 3 | 0 | 0 | 0 | none on file | 0 | 0 | 0 |  |  |  |  |  | 3 | employee_gifts lobbyists lobbied_bills |  |
| armstrong | Alan Armstrong |  | Senate | OK | R | 0 | 0 |  |  |  | 0 | 0 | 1 | 0 | 0 | 0 | S-OK | 0 | 0 | 0 | Kevin Hern 808341.40 |  | Defending Our Values PAC 93.73% | 0 | 808341.4 | 1 | lobbied_bills |  |
| bishop | Sanford D. Bishop, Jr. |  | House | GA | D | 0 | 0 |  |  |  | 0 | 0 | 1 | 0 | 0 | 0 |  | 0 | 0 | 0 |  |  |  |  |  | 1 | lobbied_bills |  |
| bentz | Cliff Bentz |  | House | OR | R | 0 | 0 |  |  |  | 0 | 0 | 0 | 0 | 0 | 0 |  | 0 | 0 | 0 |  |  |  |  |  | 0 |  |  |
| bice | Stephanie I. Bice |  | House | OK | R | 0 | 0 |  |  |  | 0 | 4500 | 0 | 0 | 0 | 0 |  | 0 | 0 | 0 |  |  |  |  |  | 1 | lobbyists |  |
| boebert | Lauren Boebert |  | House | CO | R | 0 | 0 |  |  |  | 0 | 0 | 1 | 0 | 0 | 0 |  | 0 | 0 | 0 |  |  |  |  |  | 1 | lobbied_bills |  |
| baldwin | Tammy Baldwin |  | Senate | WI | D | 7500 | 2 | 5000 | 2026-02-07 | 2026-02-07 | 0 | 2000 | 0 | 1 | 0 | 1 | none on file | 0 | 0 | 0 |  |  |  |  |  | 4 | employee_gifts lobbyists statements former_staff |  |
| boozman | John Boozman |  | Senate | AR | R | 0 | 0 |  |  |  | 0 | 2000 | 1 | 0 | 0 | 1 | none on file | 0 | 0 | 0 |  |  |  |  |  | 3 | lobbyists lobbied_bills former_staff |  |
| blackburn | Marsha Blackburn |  | Senate | TN | R | 0 | 0 |  |  |  | 0 | 0 | 4 | 0 | 0 | 0 | none on file | 0 | 0 | 0 |  |  |  |  |  | 1 | lobbied_bills |  |
| bilirakis | Gus M. Bilirakis |  | House | FL | R | 0 | 0 |  |  |  | 3500 | 0 | 2 | 0 | 1 | 1 |  | 0 | 0 | 0 |  |  |  |  |  | 4 | anthropac lobbied_bills letters former_staff |  |
