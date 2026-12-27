# Nominations for AI and chip posts since 2021

Table `ai-chip-post-nominations` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One nomination paper sent to the Senate.

Note: A vote on a group is not a vote on one person. A person sent twice has two rows.

- Rows: 16
- CSV: [ai-chip-post-nominations.csv](ai-chip-post-nominations.csv)
- Key: `nomination_id`
- Shown on the site at: `#/analysis/who-licenses-ai-chip-exports`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| post_id | ai-chip-posts | post_id | 16 | 0 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| nomination_id | id | Congress and paper number. |
| post_id | string | The post, as in ai-chip-posts. |
| post | string | Title of the post. |
| post_short | string | Short name for the card. |
| nominee | string | Person nominated. |
| congress | string | Number of the Congress. |
| paper | string | Number of the nomination paper. |
| sent | date | Day the Senate received it. |
| heard | date | Day of the hearing. Empty: no hearing found on this paper. |
| heard_in_words | string | The same in words. |
| heard_url | url | The committee’s page or printed hearing. |
| outcome | string | Confirmed, Returned, Withdrawn or Waiting. |
| outcome_day | date | Day of the outcome. Empty while waiting. |
| result_in_words | string | Outcome and day. |
| vote_in_words | string | Vote in words, yes to no. |
| kind_of_vote | string | Vote on this nominee; One vote on a group; Voice vote; or No vote. |
| people_in_vote | integer | Nominations decided by that one vote. |
| yes | integer | Votes for the nominee in the Senate; empty where no count is on record. |
| no | integer | Votes against the nominee in the Senate; empty where no count is on record. |
| democrats_yes | integer | Democrats voting yes. |
| democrats_no | integer | Democrats voting no. |
| republicans_yes | integer | Republicans voting yes. |
| republicans_no | integer | Republicans voting no. |
| independents_yes | integer | Independents voting yes. |
| independents_no | integer | Independents voting no. |
| party_split | string | The same in words. |
| party_source | string | Where the split by party comes from. |
| exact_words | string | Words of the record. |
| record_url | url | Address of the vote or of the nomination paper. |
| state_on | date | Day up to which the row is true. The Senate’s vote lists end on Dec. 20, 2026 and the 119th Congress ends on Jan. 3, 2027. |
| post_words | string | Words that tie the nominee to the post. |
| post_words_url | url | Paper with those words. |

## Rows

All 16 rows.

| nomination_id | post_id | post | post_short | nominee | congress | paper | sent | heard | heard_in_words | heard_url | outcome | outcome_day | result_in_words | vote_in_words | kind_of_vote | people_in_vote | yes | no | democrats_yes | democrats_no | republicans_yes | republicans_no | independents_yes | independents_no | party_split | party_source | exact_words | record_url | state_on | post_words | post_words_url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 117-pn78-15 | commerce-secretary | Secretary of Commerce | Commerce secretary | Gina Raimondo | 117 | PN78-15 | 2021-01-20 | 2021-01-26 | Jan. 26, 2021 | https://www.commerce.senate.gov/meetings/nomination-hearing-17/ | Confirmed | 2021-03-02 | Confirmed March 2, 2021 | 84 to 15 | Vote on this nominee | 1 | 84 | 15 | 48 | 0 | 34 | 15 | 2 | 0 | Democrats 48 to 0; Republicans 34 to 15; independents 2 to 0 | Senate vote file | Nomination Confirmed (84-15) | https://www.senate.gov/legislative/LIS/roll_call_votes/vote1171/vote_117_1_00070.htm | 2026-12-25 | Secretary of Commerce | https://www.senate.gov/legislative/LIS/roll_call_votes/vote1171/vote_117_1_00070.htm |
| 117-pn870 | export-bureau-chief | Under Secretary of Commerce for Industry and Security | Export bureau chief | Alan Estevez | 117 | PN870 | 2021-07-15 | 2021-09-21 | Sept. 21, 2021 | https://www.banking.senate.gov/hearings/09/14/2021/nomination-hearing | Confirmed | 2022-03-31 | Confirmed March 31, 2022 | Voice vote, no names kept | Voice vote |  |  |  |  |  |  |  |  |  | No count by party |  | Confirmed by the Senate by Voice Vote. | https://www.congress.gov/nomination/117th-congress/870 | 2026-12-25 | Under Secretary of Commerce for Industry and Security | https://www.congress.gov/nomination/117th-congress/870 |
| 117-pn943 | export-licenses | Assistant Secretary of Commerce for Export Administration | Export licenses | Thea Rozman Kendler | 117 | PN943 | 2021-07-29 | 2021-09-21 | Sept. 21, 2021 | https://www.banking.senate.gov/hearings/09/14/2021/nomination-hearing | Confirmed | 2021-12-14 | Confirmed Dec. 14, 2021 | Voice vote, no names kept | Voice vote |  |  |  |  |  |  |  |  |  | No count by party |  | Confirmed by the Senate by Voice Vote. | https://www.congress.gov/nomination/117th-congress/943 | 2026-12-25 | As Assistant Secretary of Commerce for Export Administration, Ms. Kendler would be responsible for safeguarding our national security by overseeing BIS’s export licensing system. | https://www.banking.senate.gov/newsroom/majority/brown-these-nominees-are-prepared-to-protect-us-interests-at-home-and-abroad |
| 117-pn1047 | export-enforcement | Assistant Secretary of Commerce for Export Enforcement | Export enforcement | Matthew Axelrod | 117 | PN1047 | 2021-09-13 | 2021-10-07 | Oct. 7, 2021 | https://www.banking.senate.gov/hearings/09/30/2021/nomination-hearing | Confirmed | 2021-12-18 | Confirmed Dec. 18, 2021 | Voice vote, no names kept | Voice vote |  |  |  |  |  |  |  |  |  | No count by party |  | Confirmed by the Senate by Voice Vote. | https://www.congress.gov/nomination/117th-congress/1047 | 2026-12-25 | As Assistant Secretary for Export Enforcement, Mr. Axelrod would be responsible for leading a division within the Commerce Department’s Bureau of Industry and Security that detects, investigates, and deters illegal behavior. | https://www.banking.senate.gov/newsroom/majority/brown-these-nominees-will-strengthen-national-security-and-expand-housing-opportunities-across-the-country |
| 117-pn78-12 | science-office | Director of the Office of Science and Technology Policy | Science office director | Eric Lander | 117 | PN78-12 | 2021-01-20 | 2021-04-29 | April 29, 2021 | https://www.commerce.senate.gov/meetings/nomination-hearing-13/ | Confirmed | 2021-05-28 | Confirmed May 28, 2021 | Voice vote, no names kept | Voice vote |  |  |  |  |  |  |  |  |  | No count by party |  | Confirmed by the Senate by Voice Vote. | https://www.congress.gov/nomination/117th-congress/78/12 | 2026-12-25 | Director of the Office of Science and Technology Policy | https://www.congress.gov/nomination/117th-congress/78/12 |
| 117-pn2267 | science-office | Director of the Office of Science and Technology Policy | Science office director | Arati Prabhakar | 117 | PN2267 | 2022-06-22 | 2022-07-20 | July 20, 2022 | https://www.govinfo.gov/content/pkg/CHRG-117shrg55820/html/CHRG-117shrg55820.htm | Confirmed | 2022-09-22 | Confirmed Sept. 22, 2022 | 56 to 40 | Vote on this nominee | 1 | 56 | 40 | 44 | 1 | 10 | 39 | 2 | 0 | Democrats 44 to 1; Republicans 10 to 39; independents 2 to 0 | Voteview; the Senate file did not open | Nomination Confirmed (56-40) | https://www.senate.gov/legislative/LIS/roll_call_votes/vote1172/vote_117_2_00348.htm | 2026-12-25 | Director of the Office of Science and Technology Policy | https://www.senate.gov/legislative/LIS/roll_call_votes/vote1172/vote_117_2_00348.htm |
| 117-pn909 | standards-chief | Under Secretary of Commerce for Standards and Technology | Standards chief | Laurie Locascio | 117 | PN909 | 2021-07-20 | 2021-10-20 | Oct. 20, 2021 | https://www.commerce.senate.gov/2021/10/executive-session-and-nominations-hearing | Returned | 2022-01-03 | Returned unconfirmed Jan. 3, 2022 | No vote | No vote |  |  |  |  |  |  |  |  |  | No count by party |  | Returned to the President under the provisions of Senate Rule XXXI, paragraph 6 of the Standing Rules of the Senate. | https://www.congress.gov/nomination/117th-congress/909 | 2026-12-25 | Under Secretary of Commerce for Standards and Technology | https://www.congress.gov/nomination/117th-congress/909 |
| 117-pn1545 | standards-chief | Under Secretary of Commerce for Standards and Technology | Standards chief | Laurie Locascio | 117 | PN1545 | 2022-01-04 |  | No new hearing found; heard Oct. 20, 2021 on the first paper | https://www.commerce.senate.gov/2021/10/executive-session-and-nominations-hearing | Confirmed | 2022-04-07 | Confirmed April 7, 2022 | Voice vote, no names kept | Voice vote |  |  |  |  |  |  |  |  |  | No count by party |  | Confirmed by the Senate by Voice Vote. | https://www.congress.gov/nomination/117th-congress/1545 | 2026-12-25 | Under Secretary of Commerce for Standards and Technology | https://www.congress.gov/nomination/117th-congress/1545 |
| 119-pn11-9 | commerce-secretary | Secretary of Commerce | Commerce secretary | Howard Lutnick | 119 | PN11-9 | 2025-01-20 | 2025-01-29 | Jan. 29, 2025 | https://www.commerce.senate.gov/nominations-details | Confirmed | 2025-02-18 | Confirmed Feb. 18, 2025 | 51 to 45 | Vote on this nominee | 1 | 51 | 45 | 0 | 43 | 51 | 0 | 0 | 2 | Democrats 0 to 43; Republicans 51 to 0; independents 0 to 2 | Voteview; the Senate file did not open | Nomination Confirmed (51-45) | https://www.senate.gov/legislative/LIS/roll_call_votes/vote1191/vote_119_1_00057.htm | 2026-12-25 | Secretary of Commerce | https://www.senate.gov/legislative/LIS/roll_call_votes/vote1191/vote_119_1_00057.htm |
| 119-pn22-12 | export-bureau-chief | Under Secretary of Commerce for Industry and Security | Export bureau chief | Jeffrey Kessler | 119 | PN22-12 | 2025-02-03 | 2025-02-27 | Feb. 27, 2025 | https://www.banking.senate.gov/hearings/02/20/2025/nomination-hearing | Confirmed | 2025-03-13 | Confirmed March 13, 2025 | 54 to 45 | Vote on this nominee | 1 | 54 | 45 | 1 | 43 | 53 | 0 | 0 | 2 | Democrats 1 to 43; Republicans 53 to 0; independents 0 to 2 | Senate vote file | Nomination Confirmed (54-45) | https://www.senate.gov/legislative/LIS/roll_call_votes/vote1191/vote_119_1_00123.htm | 2026-12-25 | Under Secretary of Commerce for Industry and Security | https://www.senate.gov/legislative/LIS/roll_call_votes/vote1191/vote_119_1_00123.htm |
| 119-pn25-17 | export-licenses | Assistant Secretary of Commerce for Export Administration | Export licenses | Landon Heid | 119 | PN25-17 | 2025-02-11 | 2025-04-10 | April 10, 2025 | https://www.banking.senate.gov/hearings/04/03/2025/nomination-hearing | Withdrawn | 2025-09-10 | Withdrawn Sept. 10, 2025 | No vote | No vote |  |  |  |  |  |  |  |  |  | No count by party |  | Received message of withdrawal of nomination from the President. | https://www.senate.gov/legislative/LIS/nominations/NomWithdrawn.xml | 2026-12-25 | Mr. Landon Heid, nominated to be the Assistant Secretary of Commerce for Export Administration | https://www.banking.senate.gov/newsroom/majority/scott-highlights-qualifications-of-trump-administration-financial-regulator-nominees |
| 119-pn937-10 | export-licenses | Assistant Secretary of Commerce for Export Administration | Export licenses | Abby Warren | 119 | PN937-10 | 2026-04-27 | 2026-07-23 | July 23, 2026 | https://www.banking.senate.gov/hearings/07/16/2026/nomination-hearing | Waiting |  | Waiting on Dec. 25, 2026 | No vote | No vote |  |  |  |  |  |  |  |  |  | No count by party |  | * 921 937-10 Abby Warren, of Virginia, to be an Assistant | https://www.senate.gov/legislative/LIS/executive_calendar/2026/12_28_2026.pdf | 2026-12-25 | Abby Warren to serve as Assistant Secretary for Export Administration at the Department of Commerce | https://www.banking.senate.gov/newsroom/majority/chairman-scott-president-trumps-nominees-will-protect-taxpayers-counter-china-and-protect-consumer-choice |
| 119-pn129-11 | export-enforcement | Assistant Secretary of Commerce for Export Enforcement | Export enforcement | David Peters | 119 | PN129-11 | 2025-04-29 | 2025-06-12 | June 12, 2025 | https://www.banking.senate.gov/hearings/06/05/2025/nomination-hearing | Confirmed | 2025-10-07 | Confirmed Oct. 7, 2025 | 51 to 47, one vote on 107 nominations | One vote on a group | 107 | 51 | 47 | 0 | 45 | 51 | 0 | 0 | 2 | Democrats 0 to 45; Republicans 51 to 0; independents 0 to 2 | Senate vote file | Nomination Confirmed (51-47) | https://www.senate.gov/legislative/LIS/roll_call_votes/vote1191/vote_119_1_00547.htm | 2026-12-25 | David Peters Assistant Secretary for Export Enforcement | https://www.bis.gov/about-bis/bis-leadership-and-offices |
| 119-pn13-8 | science-office | Director of the Office of Science and Technology Policy | Science office director | Michael Kratsios | 119 | PN13-8 | 2025-01-22 | 2025-02-25 | Feb. 25, 2025 | https://www.commerce.senate.gov/nominations-details | Confirmed | 2025-03-25 | Confirmed March 25, 2025 | 74 to 25 | Vote on this nominee | 1 | 74 | 25 | 20 | 24 | 53 | 0 | 1 | 1 | Democrats 20 to 24; Republicans 53 to 0; independents 1 to 1 | Senate vote file | Nomination Confirmed (74-25) | https://www.senate.gov/legislative/LIS/roll_call_votes/vote1191/vote_119_1_00139.htm | 2026-12-25 | Director of the Office of Science and Technology Policy | https://www.senate.gov/legislative/LIS/roll_call_votes/vote1191/vote_119_1_00139.htm |
| 119-pn585-6 | standards-chief | Under Secretary of Commerce for Standards and Technology | Standards chief | Arvind Raman | 119 | PN585-6 | 2025-10-02 |  | No hearing found; heard March 5, 2026 on the second paper | https://www.commerce.senate.gov/nominations-details | Returned | 2026-01-03 | Returned unconfirmed Jan. 3, 2026 | No vote | No vote |  |  |  |  |  |  |  |  |  | No count by party |  | Returned to the President under the provisions of Senate Rule XXXI, paragraph 6 of the Standing Rules of the Senate. | https://www.senate.gov/legislative/LIS/nominations/NomFailedOrReturned.xml | 2026-12-25 | Under Secretary of Commerce for Standards and Technology | https://www.senate.gov/legislative/LIS/nominations/NomFailedOrReturned.xml |
| 119-pn730-54 | standards-chief | Under Secretary of Commerce for Standards and Technology | Standards chief | Arvind Raman | 119 | PN730-54 | 2026-01-13 | 2026-03-05 | March 5, 2026 | https://www.commerce.senate.gov/meetings/chairman-cruz-announces-hearing-for-nasa-and-nist-nominees/ | Confirmed | 2026-05-18 | Confirmed May 18, 2026 | 46 to 43, one vote on 49 nominations | One vote on a group | 49 | 46 | 43 | 0 | 41 | 46 | 0 | 0 | 2 | Democrats 0 to 41; Republicans 46 to 0; independents 0 to 2 | Senate vote file | Nomination Confirmed (46-43) | https://www.senate.gov/legislative/LIS/roll_call_votes/vote1192/vote_119_2_00125.htm | 2026-12-25 | Under Secretary of Commerce for Standards and Technology | https://www.senate.gov/legislative/LIS/roll_call_votes/vote1192/vote_119_2_00125.htm |
