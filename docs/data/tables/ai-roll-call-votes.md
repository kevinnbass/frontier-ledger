# Recorded votes on AI

Table `ai-roll-call-votes` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One recorded vote in the House or Senate on AI or chip exports since January 2019.

Note: Main rows are votes on one whole bill under the title rule. Part rows are votes on an amendment about AI, or on several bills at once with an AI bill among them. The final vote on a large defense or budget bill is never here. A vote states nothing beyond the measure.

- Rows: 11
- CSV: [ai-roll-call-votes.csv](ai-roll-call-votes.csv)
- Key: `vote_id`
- Shown on the site at: `#/analysis/how-congress-voted-on-ai`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| congress,bill | ai-bills | congress,bill | 8 | 3 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| vote_id | id | Chamber, year and roll call number. |
| scope | string | main for a vote on one whole bill, part for an amendment or a group of bills. |
| kind | string | whole bill, amendment or group of bills. |
| subject | string | AI or chip exports. |
| chamber | string | House or Senate. |
| vote_date | date | Day of the vote as the roll prints it. |
| congress | integer | Number of the Congress. |
| session | integer | Session of that Congress. |
| roll_call | integer | Roll call number. It starts again each year. |
| bill | string | Bill voted on, the bill the amendment belongs to, or the AI bill in a group. |
| amendment | string | Amendment number. Blank for whole bills. |
| title | string | Title of that bill as the status file prints it. |
| question | string | Question as the roll prints it. |
| yes_meant | string | What a yes vote did, in plain words taken from the official title, summary or purpose. For the Senate vote, from the text its Budget Committee posted, which may differ from the text on the floor. |
| official_purpose | string | Official title of the bill, or official purpose of the amendment, unchanged. |
| rule_basis | string | Why the vote is counted here. |
| result | string | Result as the roll prints it. |
| yes | integer | Number of yes votes on the roll. |
| no | integer | Number of no votes on the roll. |
| present | integer | Members who answered present. |
| not_voting | integer | Members who did not vote. |
| republican_yes | integer | Republicans who voted yes, by the party printed on the roll. |
| republican_no | integer | Republicans who voted no, by the party printed on the roll. |
| republican_not_voting | integer | Republicans who did not vote, by the party printed on the roll. |
| democratic_yes | integer | Democrats who voted yes, by the party printed on the roll. |
| democratic_no | integer | Democrats who voted no, by the party printed on the roll. |
| democratic_not_voting | integer | Democrats who did not vote, by the party printed on the roll. |
| independent_yes | integer | Independents who voted yes, by the party printed on the roll. |
| independent_no | integer | Independents who voted no, by the party printed on the roll. |
| independent_not_voting | integer | Independents who did not vote, by the party printed on the roll. |
| republican_yes_pct | number | Percent of the yes and no votes of Republicans that were yes, to one decimal. |
| democratic_yes_pct | number | Percent of the yes and no votes of Democrats that were yes, to one decimal. |
| in_ai_bills_table | string | Whether the bill voted on is in ai-bills under the title rule or as a chip export bill. Always no for amendments. |
| vote_url | url | Official roll call. |
| measure_url | url | Bill or amendment on congress.gov. |

## Rows

All 11 rows.

| vote_id | scope | kind | subject | chamber | vote_date | congress | session | roll_call | bill | amendment | title | question | yes_meant | official_purpose | rule_basis | result | yes | no | present | not_voting | republican_yes | republican_no | republican_not_voting | democratic_yes | democratic_no | democratic_not_voting | independent_yes | independent_no | independent_not_voting | republican_yes_pct | democratic_yes_pct | in_ai_bills_table | vote_url | measure_url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| house-2026-382 | main | whole bill | chip exports | House | 2026-12-21 | 119 | 2 | 382 | S. 6088 |  | Export Controls Modernization Act of 2026 | On Motion to Suspend the Rules and Pass | Require a license to export certain advanced computer chips to countries of concern. | A bill to require the Under Secretary of Commerce for Industry and Security to require a license for the export, reexport, or in-country transfer of certain integrated circuits, and for other purposes. | official title | Passed | 331 | 0 | 0 | 101 | 166 | 0 | 52 | 165 | 0 | 48 | 0 | 0 | 1 | 100.0 | 100.0 | no | https://clerk.house.gov/evs/2026/roll382.xml | https://www.congress.gov/bill/119th-congress/senate-bill/6088 |
| house-2026-33 | main | whole bill | AI | House | 2026-01-20 | 119 | 2 | 33 | H.R. 5764 |  | AI for Main Street Act | On Motion to Suspend the Rules and Pass, as Amended | Have Small Business Development Centers help small businesses use AI. | To amend the Small Business Act to require small business development centers to assist small business concerns with the use of artificial intelligence, and for other purposes. | title | Passed | 395 | 14 | 0 | 22 | 196 | 11 | 11 | 199 | 3 | 11 | 0 | 0 | 0 | 94.7 | 98.5 | yes | https://clerk.house.gov/evs/2026/roll033.xml | https://www.congress.gov/bill/119th-congress/house-bill/5764 |
| house-2026-13 | main | whole bill | chip exports | House | 2026-01-12 | 119 | 2 | 13 | H.R. 2683 |  | Remote Access Security Act | On Motion to Suspend the Rules and Pass, as Amended | Let U.S. export controls cover remote access to controlled items, such as through a cloud service. | To provide for control of remote access of items under the Export Control Reform Act of 2018. | title, read as a chip export bill | Passed | 369 | 22 | 0 | 39 | 167 | 22 | 28 | 202 | 0 | 11 | 0 | 0 | 0 | 88.4 | 100.0 | yes | https://clerk.house.gov/evs/2026/roll013.xml | https://www.congress.gov/bill/119th-congress/house-bill/2683 |
| house-2025-192 | main | whole bill | AI | House | 2025-07-14 | 119 | 1 | 192 | H.R. 1770 |  | Consumer Safety Technology Act | On Motion to Suspend the Rules and Pass | Have the Consumer Product Safety Commission test the use of AI, and order reports on blockchain and digital tokens. | To direct the Consumer Product Safety Commission to establish a pilot program to explore the use of artificial intelligence in support of the mission of the Commission and to direct the Secretary of Commerce and the Federal Trade Commission to study and report on the use of blockchain technology and tokens, respectively. | official title | Passed | 336 | 36 | 0 | 59 | 161 | 32 | 26 | 175 | 4 | 33 | 0 | 0 | 0 | 83.4 | 97.8 | yes | https://clerk.house.gov/evs/2025/roll192.xml | https://www.congress.gov/bill/119th-congress/house-bill/1770 |
| senate-2025-363 | part | amendment | AI | Senate | 2025-07-01 | 119 | 1 | 363 | H.R. 1 | S.Amdt. 2814 | An act to provide for reconciliation pursuant to title II of H. Con. Res. 14. | On the Amendment | Take out of the budget bill a section that offered $500 million, for states that paused their own AI rules for ten years. | To strike the section relating to support for artificial intelligence. | amendment purpose | Amendment Agreed to | 99 | 1 | 0 | 0 | 52 | 1 | 0 | 45 | 0 | 0 | 2 | 0 | 0 | 98.1 | 100.0 | no | https://www.senate.gov/legislative/LIS/roll_call_votes/vote1191/vote_119_1_00363.htm | https://www.congress.gov/amendment/119th-congress/senate-amendment/2814 |
| house-2025-104 | main | whole bill | AI | House | 2025-04-28 | 119 | 1 | 104 | S. 146 |  | TAKE IT DOWN Act | On Motion to Suspend the Rules and Pass | Ban publishing intimate images of people without consent, real or computer-made, and make platforms take them down on notice. | A bill to require covered platforms to remove nonconsensual intimate visual depictions, and for other purposes. | title | Passed | 409 | 2 | 0 | 22 | 207 | 2 | 11 | 202 | 0 | 11 | 0 | 0 | 0 | 99.0 | 100.0 | yes | https://clerk.house.gov/evs/2025/roll104.xml | https://www.congress.gov/bill/119th-congress/senate-bill/146 |
| house-2024-244 | part | amendment | AI | House | 2024-06-05 | 118 | 2 | 244 | H.R. 8580 | H.Amdt. 956 | Military Construction, Veterans Affairs, and Related Agencies Appropriations Act, 2025 | On Agreeing to the Amendment | Raise and lower Veterans Affairs funding by $10 million, to back a study of AI in oversight and financial management. | Amendment increases and decreases funding by $10 million to conduct a study on the benefits of utilizing artificial intelligence (AI) to streamline oversight, mitigate and reduce fraud, and improve data accuracy and financial management practices at the Department of Veterans Affairs. | amendment purpose | Agreed to | 392 | 11 | 0 | 33 | 200 | 3 | 17 | 192 | 8 | 16 | 0 | 0 | 0 | 98.5 | 96.0 | no | https://clerk.house.gov/evs/2024/roll244.xml | https://www.congress.gov/amendment/118th-congress/house-amendment/956 |
| house-2024-243 | part | amendment | AI | House | 2024-06-05 | 118 | 2 | 243 | H.R. 8580 | H.Amdt. 955 | Military Construction, Veterans Affairs, and Related Agencies Appropriations Act, 2025 | On Agreeing to the Amendment | Raise and lower veterans’ benefits funding by $1 million, to back the use of AI to speed up claims. | Amendment increases and decreases funding by $1 million for the Veterans Benefits Administration to provide support for utilizing artificial intelligence to expedite claims. | amendment purpose | Agreed to | 333 | 70 | 0 | 33 | 201 | 3 | 16 | 132 | 67 | 17 | 0 | 0 | 0 | 98.5 | 66.3 | no | https://clerk.house.gov/evs/2024/roll243.xml | https://www.congress.gov/amendment/118th-congress/house-amendment/955 |
| house-2022-464 | main | whole bill | AI | House | 2022-09-29 | 117 | 2 | 464 | S. 2551 |  | AI Training Act | On Motion to Suspend the Rules and Pass | Have the White House budget office set up AI training for federal purchasing staff. | A bill to require the Director of the Office of Management and Budget to establish or otherwise provide an artificial intelligence training program for the acquisition workforce, and for other purposes. | official title | Passed | 393 | 29 | 0 | 10 | 177 | 29 | 6 | 216 | 0 | 4 | 0 | 0 | 0 | 85.9 | 100.0 | yes | https://clerk.house.gov/evs/2022/roll464.xml | https://www.congress.gov/bill/117th-congress/senate-bill/2551 |
| house-2021-333 | main | whole bill | AI | House | 2021-10-25 | 117 | 1 | 333 | H.R. 2989 |  | Financial Transparency Act of 2021 | On Motion to Suspend the Rules and Pass, as Amended | Make financial regulators use shared, searchable data standards. The official title names AI applications as one aim. | To amend securities and banking laws to make the information reported to financial regulatory agencies electronically searchable, to further enable the development of RegTech and Artificial Intelligence applications, to put the United States on a path towards building a comprehensive Standard Business Reporting program to ultimately harmonize and reduce the private sector’s regulatory compliance burden, while enhancing transparency and accountability, and for other purposes. | official title | Passed | 400 | 19 | 0 | 12 | 184 | 19 | 9 | 216 | 0 | 3 | 0 | 0 | 0 | 90.6 | 100.0 | yes | https://clerk.house.gov/evs/2021/roll333.xml | https://www.congress.gov/bill/117th-congress/house-bill/2989 |
| house-2021-177 | part | group of bills | AI | House | 2021-06-23 | 117 | 1 | 177 | H.R. 3723 |  | Consumer Safety Technology Act | On Motion to Suspend the Rules and Pass Certain Bills | Pass 16 bills at once. One of them, H.R. 3723, would have the Consumer Product Safety Commission test the use of AI. | To direct the Consumer Product Safety Commission to establish a pilot program to explore the use of artificial intelligence in support of the mission of the Commission and direct the Secretary of Commerce and the Federal Trade Commission to study and report on the use of blockchain technology and digital tokens, respectively. | official title of one bill in the group | Passed | 325 | 103 | 0 | 2 | 107 | 103 | 1 | 218 | 0 | 1 | 0 | 0 | 0 | 51.0 | 100.0 | yes | https://clerk.house.gov/evs/2021/roll177.xml | https://www.congress.gov/bill/117th-congress/house-bill/3723 |
