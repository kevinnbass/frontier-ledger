# Members at a glance

Table `member-at-a-glance` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One sitting member of Congress and one kind of record on AI, as one sentence with its count and days.

Note: The lines at the top of each member’s page. Each count or sum comes from the table named in the column table, by the rule of the page named in the column page. Kinds overlap, so rows cannot be added. A kind without records has a row only where a reader would look for one: bills, votes, speeches and company PACs.

- Rows: 4724
- CSV: [member-at-a-glance.csv](member-at-a-glance.csv)
- Key: `row_id`
- Shown on the site at: `#/members`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| bioguide | members | bioguide | 4724 | 0 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| row_id | id | Bioguide ID and kind. |
| bioguide | id | Congressional Bioguide ID. |
| member_key | id | Member key used in this site’s addresses. |
| member | string | Name on the roster. |
| place | integer | Order of the line on the member’s page. The same order of kinds for all members. |
| section | string | Part of the page: Work in Congress, Votes, Words, Money, or Own finances, trips and AI tools. |
| kind | string | Short key for the kind of record. |
| sentence | string | The line as printed on the member’s page. |
| count | integer | Records behind the line: bills and resolutions, votes, speeches, companies, employers, trades, trips or payments, as the sentence says. |
| amount_usd | usd | Sum of money in the sentence, after refunds. Blank for other kinds, and for outside spending, where money for and money against stand apart in the sentence. |
| first_day | date | First day of the records behind the line. Blank where the source gives only a month or a year. |
| last_day | date | Last day of the records behind the line. Blank where the source gives only a month or a year. |
| table | string | Table that holds the records. |
| page | string | Short analysis page, or address in the interactive site, whose rule the count follows. |

## Rows

First 20 of 4724 rows. The whole table is the CSV.

| row_id | bioguide | member_key | member | place | section | kind | sentence | count | amount_usd | first_day | last_day | table | page |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| A000055-bills | A000055 | aderholt | Robert B. Aderholt | 1 | Work in Congress | bills | Signed at least 2 bills with AI provisions in this Congress (119th), none of them as sponsor. | 2 |  | 2026-05-21 | 2026-09-17 | ai-chip-bill-members | members-behind-ai-bills |
| A000055-votes | A000055 | aderholt | Robert B. Aderholt | 2 | Votes | votes | In 7 recorded House votes on a whole bill about AI or chip exports: 6 yes, 0 no, 1 not voting. Latest: yes on the Export Controls Modernization Act of 2026 (Dec. 21, 2026). | 7 |  | 2021-10-25 | 2026-12-21 | ai-member-votes | ai-votes-by-party |
| A000055-no-speeches | A000055 | aderholt | Robert B. Aderholt | 3 | Words | no-speeches | No floor speech since January 2023 that names an AI company or a data center is in the tables. | 0 |  |  |  | ai-names-in-speeches | ai-companies-named-in-congress |
| A000055-company-pacs | A000055 | aderholt | Robert B. Aderholt | 4 | Money | company-pacs | No payment by the PACs of the 39 AI and technology companies followed here to this member’s own committees since January 2025, in reports through Nov. 23, 2026. | 0 | 0.00 |  |  | ai-company-pac-payments | ai-company-pac-reach |
| A000055-shares | A000055 | aderholt | Robert B. Aderholt | 5 | Own finances, trips and AI tools | shares | The yearly report for 2025 lists shares or stock awards in 8 AI and chip companies, the family’s included. | 8 |  | 2026-08-13 | 2026-08-13 | house-members-ai-shares-by-member | house-members-ai-shares |
| A000055-trips | A000055 | aderholt | Robert B. Aderholt | 6 | Own finances, trips and AI tools | trips | Technology sponsors paid for 1 trip since 2023 by staff of the office. It began Jan. 9, 2024. | 1 |  | 2024-01-09 | 2024-01-09 | house-technology-trips | technology-paid-trips |
| A000148-bills | A000148 | auchincloss | Jake Auchincloss | 1 | Work in Congress | bills | Signed at least 11 bills with AI provisions in this Congress (119th), 2 of them as sponsor. Latest of these 2: H.R. 10857, Faster Clinical Trials Act (Oct. 22, 2026). | 11 |  | 2025-09-15 | 2026-10-22 | ai-chip-bill-members | members-behind-ai-bills |
| A000148-defense-amendments | A000148 | auchincloss | Jake Auchincloss | 2 | Work in Congress | defense-amendments | Joined 1 amendment about AI to the defense bill for fiscal 2024, one filed again counted once. Its idea: Create a United States–Israel AI center. | 1 |  |  |  | defense-bill-ai-amendments-by-sponsor | ai-amendments-to-the-defense-bill |
| A000148-projects | A000148 | auchincloss | Jake Auchincloss | 3 | Work in Congress | projects | Asked for 1 project with AI or machine learning in the name in the spending bills for fiscal 2027: Artificial Intelligence Innovation Laboratory. | 1 |  |  |  | ai-projects-asked-for | ai-projects-members-asked-for |
| A000148-votes | A000148 | auchincloss | Jake Auchincloss | 4 | Votes | votes | In 7 recorded House votes on a whole bill about AI or chip exports: 7 yes, 0 no. Latest: yes on the Export Controls Modernization Act of 2026 (Dec. 21, 2026). | 7 |  | 2021-10-25 | 2026-12-21 | ai-member-votes | ai-votes-by-party |
| A000148-no-speeches | A000148 | auchincloss | Jake Auchincloss | 5 | Words | no-speeches | No floor speech since January 2023 that names an AI company or a data center is in the tables. | 0 |  |  |  | ai-names-in-speeches | ai-companies-named-in-congress |
| A000148-statements | A000148 | auchincloss | Jake Auchincloss | 6 | Words | statements | 1 statement about Anthropic or its chief, found by searches. Latest: Sept. 2026. | 1 |  |  |  | statements | #/statements |
| A000148-company-pacs | A000148 | auchincloss | Jake Auchincloss | 7 | Money | company-pacs | PACs of 4 AI and technology companies paid this member’s own committees $19,000 since January 2025: Dell $12,500, Google $3,000, Qualcomm $2,500 and 1 more. Last payment: Oct. 9, 2026. | 4 | 19000.00 | 2025-04-28 | 2026-10-09 | ai-company-pac-payments | ai-company-pac-reach |
| A000148-employees-of-21 | A000148 | auchincloss | Jake Auchincloss | 8 | Money | employees-of-21 | People who work at 9 of the 21 large employers counted here gave this member’s own committees $20,338 of their own money since January 2025. The largest share came from people at Anthropic ($12,250). Last gift: Aug. 9, 2026. | 9 | 20337.65 | 2025-02-18 | 2026-08-09 | members-by-employers | employers-by-member |
| A000148-anthropic-employees | A000148 | auchincloss | Jake Auchincloss | 9 | Money | anthropic-employees | People who work at Anthropic gave $46,250 of their own money to committees linked to this member, shares of joint fundraising included, between Feb. 7, 2026 and Sept. 30, 2026. | 7 | 46250.00 | 2026-02-07 | 2026-09-30 | contributions | #/member/auchincloss |
| A000148-anthropic-lobbyists | A000148 | auchincloss | Jake Auchincloss | 10 | Money | anthropic-lobbyists | One lobbyist registered for Anthropic gave $1,500 of their own money to committees linked to this member on March 2, 2026. | 1 | 1500.00 | 2026-03-02 | 2026-03-02 | contributions | #/member/auchincloss |
| A000148-shares | A000148 | auchincloss | Jake Auchincloss | 11 | Own finances, trips and AI tools | shares | The yearly report for 2025 lists no shares in the AI and chip companies followed here. Funds are not counted. | 0 |  | 2026-04-09 | 2026-04-09 | house-members-ai-shares-by-member | house-members-ai-shares |
| A000148-trips | A000148 | auchincloss | Jake Auchincloss | 12 | Own finances, trips and AI tools | trips | Technology sponsors paid for 2 trips since 2023, each traveler’s counted as one: 2 by staff of the office. Latest began July 27, 2026. | 2 |  | 2026-03-31 | 2026-07-27 | house-technology-trips | technology-paid-trips |
| A000148-campaign-tools | A000148 | auchincloss | Jake Auchincloss | 13 | Own finances, trips and AI tools | campaign-tools | The member’s campaign or leadership PAC paid $1,020 for an AI tool other than ChatGPT and Claude. Last payment: April 22, 2026. | 5 | 1019.64 | 2026-04-06 | 2026-04-22 | campaign-ai-buyers | campaigns-buy-ai |
| A000369-bills | A000369 | amodei | Mark E. Amodei | 1 | Work in Congress | bills | Signed at least 1 bill with AI provisions in this Congress (119th), as cosponsor. | 1 |  | 2026-09-14 | 2026-09-14 | ai-chip-bill-members | members-behind-ai-bills |
