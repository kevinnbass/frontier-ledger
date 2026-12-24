# White House meetings on chip rules

Table `diffusion-rule-meetings` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One meeting of the Office of Information and Regulatory Affairs on the AI Diffusion rule or on a chip rule of October 2023, held or missed.

Note: Names are as the office prints them. The pages do not say what was said.

- Rows: 7
- CSV: [diffusion-rule-meetings.csv](diffusion-rule-meetings.csv)
- Key: `meeting_id`
- Shown on the site at: `#/analysis/who-met-on-the-diffusion-rule`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| rule_number | chip-rule-meeting-counts | rule_number | 7 | 0 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| meeting_id | id | Number of the meeting in the register. |
| rule_number | id | Regulation number that the office gives the rule. |
| rule | string | The rule in a few words. |
| about | string | The rule, or taking the rule back. |
| state | string | held or no-show. |
| rule_title | string | Title of the rule as the meeting page prints it. |
| stage | string | Stage of the rule as the page prints it. |
| date | date | Day of the meeting. |
| time | string | Time of the meeting as printed. |
| requested_by | string | Who asked for the meeting, as printed. |
| client | string | Client for whom it was asked, as printed. Blank where none is named. |
| outside_attendees | list | Outside people on the call with the employer as printed, separated by a semicolon. |
| outside_count | integer | Number of those people. |
| government_attendees | list | Officials on the call with the office as printed, separated by a semicolon. |
| government_count | integer | Number of those officials. |
| documents_filed | string | Names of the files that the page lists for the meeting. |
| source_url | url | Address of the record the row rests on. |
| saved_day | date | Day the copy was saved. |
| source_sha256 | string | Checksum of the saved copy of that record. |
| outside_names | string | The outside people as the page shows them, with each employer once. Private people are counted, not named. |
| asked_by | string | Who asked for the meeting as the page shows it. A private person is not named. |

## Rows

All 7 rows.

| meeting_id | rule_number | rule | about | state | rule_title | stage | date | time | requested_by | client | outside_attendees | outside_count | government_attendees | government_count | documents_filed | source_url | saved_day | source_sha256 | outside_names | asked_by |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 786373 | 0694-AJ90 | AI Diffusion rule | The rule | held | Export Control Framework for Artificial Intelligence Diffusion | Interim Final Rule Stage | 2024-12-20 | 11:30 AM | Information Technology Industry Council (ITI) |  | Naomi Wilson - Information Technology Industry Council (ITI); Mike Flynn - Information Technology Industry Council (ITI); Sean Murphy - Information Technology Industry Council (ITI); John Miller - Information Technology Industry Council (ITI); Megan Funkhouser - Information Technology Industry Council (ITI) | 5 | Jasmeet Seehra - OMB/OIRA; Peter Robbins - Commerce; Saif Khan - Commerce; Hillary Hess - Commerce; Emily Weinstein - Commerce; Julia Khersonsky - Commerce | 6 |  | https://www.reginfo.gov/public/do/viewEO12866Meeting?viewRule=false&rin=0694-AJ90&meetingId=786373&acronym=0694-DOC/BIS | 2026-12-23 | 4064d3cce3bde3dfe59a69c6cbc77230c76e984f0d5e456f84139bbc8dc27511 | Naomi Wilson, Mike Flynn, Sean Murphy, John Miller, Megan Funkhouser (Information Technology Industry Council (ITI)) | Information Technology Industry Council (ITI) |
| 813873 | 0694-AJ90 | AI Diffusion rule | The rule | held | Export Control Framework for Artificial Intelligence Diffusion | Interim Final Rule Stage | 2025-01-07 | 03:00 PM | Tiber Creek Group | Nvidia | Mr. Timothy A. Molino - Nvidia; Mr. Timothy Teter - Nvidia General Counsel; Mr. Ned Finkle - Nvidia | 3 | Jasmeet Seehra - OMB; Andre Barbe - OMB | 2 | 25.01.02 To Commerce re Chips export controls part 2_Padilla AI Export Control IFR Coalition Letter FINAL 2024.12.19_Sens._Cruz_Cantwell_Letter_to_Pres_Biden_re_Export_Control_Rule ITI AI Diffusion Letter to Raimondo 010725 SIA Letter on AI Diffusion IFR Final | https://www.reginfo.gov/public/do/viewEO12866Meeting?viewRule=false&rin=0694-AJ90&meetingId=813873&acronym=0694-DOC/BIS | 2026-12-23 | 4914c031b1fb0f3d0c1c3b6461c9c761064639060f22735e66c05c36e47d5d8a | Timothy A. Molino, Timothy Teter, Ned Finkle (Nvidia; Nvidia General Counsel) | Tiber Creek Group |
| 944023 | 0694-AJ90 | AI Diffusion rule | Taking the rule back | held | Rescinding: Framework for Artificial Intelligence Diffusion | Final Rule Stage | 2025-05-14 | 02:30 PM | Mario Loyola |  | Mario Loyola - Heritage Foundation | 1 | Jasmeet Seehra - OMB; Kevin Kurland - Commerce/BIS; Logan Norton - Commerce/BIS; Peter Robbins - Commerce; Candida Harty - Commerce; Michael Ding - Commerce/BIS; Jennifer Lucus - Commerce; Robby Saunders - Commerce/BIS; Anne Amundson - Commerce/BIS; Ross Kennedy - Commerce/BIS; Anita Zinzuvadia - Commerce/BIS; Julia Khersonsky - Commerce/BIS; Sharron Cook - Commerce/BIS | 13 |  | https://www.reginfo.gov/public/do/viewEO12866Meeting?viewRule=false&rin=0694-AJ90&meetingId=944023&acronym=0694-DOC/BIS | 2026-12-23 | a79ea03b550f88281852b696f926ca61fd3bb4e1aacb5613a30b5eb7ea86d1bf | Mario Loyola (Heritage Foundation) | Mario Loyola |
| 989323 | 0694-AJ90 | AI Diffusion rule | Taking the rule back | no-show | Rescinding: Framework for Artificial Intelligence Diffusion | Final Rule Stage | 2025-06-12 | 02:00 PM | lance raikoglo |  |  | 0 |  | 0 |  | https://www.reginfo.gov/public/do/viewEO12866Meeting?viewRule=false&rin=0694-AJ90&meetingId=989323&acronym=0694-DOC/BIS | 2026-12-23 | 18fca746688263f857245bfe0fd2662f1fad0e65306fe3228ac8d80182ee12d4 |  | A private person |
| 227123 | 0694-AJ23 | Chipmaking equipment rule of October 2023 | The rule | held | Export Controls on Semiconductor Manufacturing Items; Entity List Modifications | Interim Final Rule Stage | 2023-10-11 | 03:30 PM | Horizon Investments |  | Ronald Saba - NONE; Dzhan Yusnyu - NONE | 2 | Jasmeet Seehra - OMB; Xenia Kler - Commerce; Tim Mooney - Commerce/BIS; Adrienne Frazier - Commerce; Peter Klason - Commerce/BIS; Anne Fisher - Commerce/BIS | 6 |  | https://www.reginfo.gov/public/do/viewEO12866Meeting?viewRule=false&rin=0694-AJ23&meetingId=227123&acronym=0694-DOC/BIS | 2026-12-23 | 4fb68ecc6f19a8af562b2959687acfa94273f63c446adae06ed649745243093a | Two people (no employer printed) | Horizon Investments |
| 227773 | 0694-AI94 | AI chip rule of October 2023 | The rule | no-show | Implementation of Additional Export Controls: Certain Advanced Computing Items and Semiconductor Manufacturing Items; Supercomputer and Semiconductor End Use; Updates to the Controls and Corrections | Interim Final Rule Stage | 2023-10-12 | 10:00 AM | yang jun |  |  | 0 |  | 0 |  | https://www.reginfo.gov/public/do/viewEO12866Meeting?viewRule=false&rin=0694-AI94&meetingId=227773&acronym=0694-DOC/BIS | 2026-12-23 | 1f3b6c0023cac63cd95edd75de29d51b36a3a75e66537c290c439b5b41e39879 |  | A private person |
| 228073 | 0694-AI94 | AI chip rule of October 2023 | The rule | held | Implementation of Additional Export Controls: Certain Advanced Computing Items and Semiconductor Manufacturing Items; Supercomputer and Semiconductor End Use; Updates to the Controls and Corrections | Interim Final Rule Stage | 2023-10-12 | 10:30 AM | Beryl Capital |  | David Witkin - Beryl Capital; Tyler Tulenko - Beryl Capital | 2 | Jasmeet Seehra - OMB; Brittany Henderson - DOC; Peter Klason - DOC; Regina Powers - DOC; Anne Fisher - DOC; Tim Mooney - DOC | 6 |  | https://www.reginfo.gov/public/do/viewEO12866Meeting?viewRule=false&rin=0694-AI94&meetingId=228073&acronym=0694-DOC/BIS | 2026-12-23 | 37ded3714f835c0da37151c229423981006e2295d49adba5e31b20b61095bbea | Two people (Beryl Capital) | Beryl Capital |
