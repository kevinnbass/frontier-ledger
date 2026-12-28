# Sponsors of chip export bills who spoke about them

Table `chip-bill-speakers` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One House member who had signed a chip export bill and spoke about one, with their votes on two bills in December 2026.

Note: Not a full list of sponsors or speakers. Nobody voted no on the chip bill. A vote on a whole bill shows no view on each part.

- Rows: 16
- CSV: [chip-bill-speakers.csv](chip-bill-speakers.csv)
- Key: `bioguide`
- Shown on the site at: `#/analysis/chip-bill-words-and-votes`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| bioguide | members | bioguide | 16 | 0 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| bioguide | id | Bioguide identifier of the member. |
| member | string | Name of the member. |
| last_name | string | Last name of the member. |
| party | string | Party in the House Clerk’s record. |
| state | string | Two-letter code of the state. |
| bills | string | Chip export bills the member’s statements are about. |
| signed | string | Which of the three earlier House bills the member had sponsored or cosponsored. |
| first_signed | date | Day the member first signed one of them. |
| statements | integer | Statements in the statements table. The member may have made more. |
| on_the_bill | integer | Statements that judge or recommend a bill; 0 where the only words listed speak of the aim. |
| first_said | date | Day of the earliest of them. |
| vote_dec16 | string | Vote on H.R. 11244, the yearly defense bill, on Dec. 16, 2026: yes, no or not voting. |
| vote_dec21 | string | Vote on S. 6088, the chip export bill, on Dec. 21, 2026: yes, no or not voting. |
| both_votes | string | The two votes in order: the defense bill, then the chip bill. |

## Rows

All 16 rows.

| bioguide | member | last_name | party | state | bills | signed | first_signed | statements | on_the_bill | first_said | vote_dec16 | vote_dec21 | both_votes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| F000454 | Bill Foster | Foster | Democrat | IL | Chip Security Act | cosponsor of the Chip Security Act | 2025-05-15 | 1 | 1 | 2025-05-15 | no | yes | no, then yes |
| G000592 | Jared F. Golden | Golden | Democrat | ME | MATCH Act | cosponsor of the MATCH Act | 2026-04-02 | 1 | 1 | 2026-04-03 | no | yes | no, then yes |
| G000604 | Maggie Goodlander | Goodlander | Democrat | NH | MATCH Act | cosponsor of the AI OVERWATCH Act, Chip Security Act and MATCH Act | 2026-04-02 | 1 | 1 | 2026-04-03 | no | yes | no, then yes |
| K000391 | Raja Krishnamoorthi | Krishnamoorthi | Democrat | IL | AI OVERWATCH Act, Chip Security Act | cosponsor of the Chip Security Act | 2025-05-15 | 2 | 2 | 2025-05-15 | no | yes | no, then yes |
| M001231 | John W. Mannion | Mannion | Democrat | NY | MATCH Act | cosponsor of the MATCH Act | 2026-04-02 | 1 | 1 | 2026-04-03 | no | yes | no, then yes |
| M001218 | Richard McCormick | McCormick | Republican | GA | MATCH Act | cosponsor of the MATCH Act | 2026-04-02 | 1 | 1 | 2026-04-03 | yes | not voting | yes, then not voting |
| B001322 | Michael Baumgartner | Baumgartner | Republican | WA | MATCH Act | sponsor of the MATCH Act | 2026-04-02 | 1 | 1 | 2026-04-03 | yes | yes | yes, then yes |
| C001087 | Eric A. "Rick" Crawford | Crawford | Republican | AR | AI OVERWATCH Act, Chip Security Act, MATCH Act | cosponsor of the AI OVERWATCH Act, Chip Security Act and MATCH Act | 2025-05-15 | 2 | 2 | 2025-12-19 | yes | yes | yes, then yes |
| H001058 | Bill Huizenga | Huizenga | Republican | MI | AI OVERWATCH Act, Chip Security Act, MATCH Act | sponsor of the Chip Security Act; cosponsor of the AI OVERWATCH Act and MATCH Act | 2025-05-15 | 3 | 3 | 2025-05-15 | yes | yes | yes, then yes |
| K000397 | Young Kim | Kim | Republican | CA | AI OVERWATCH Act | cosponsor of the AI OVERWATCH Act | 2025-12-18 | 1 | 1 | 2025-12-19 | yes | yes | yes, then yes |
| L000585 | Darin LaHood | LaHood | Republican | IL | AI OVERWATCH Act | cosponsor of the AI OVERWATCH Act and Chip Security Act | 2025-05-15 | 1 | 0 | 2025-12-19 | yes | yes | yes, then yes |
| L000599 | Michael Lawler | Lawler | Republican | NY | MATCH Act | cosponsor of the AI OVERWATCH Act, Chip Security Act and MATCH Act | 2025-06-06 | 1 | 1 | 2026-04-03 | yes | yes | yes, then yes |
| M001199 | Brian J. Mast | Mast | Republican | FL | AI OVERWATCH Act, Chip Security Act, MATCH Act | sponsor of the AI OVERWATCH Act | 2025-12-18 | 4 | 3 | 2025-12-19 | yes | yes | yes, then yes |
| M001194 | John R. Moolenaar | Moolenaar | Republican | MI | AI OVERWATCH Act, Chip Security Act, MATCH Act | cosponsor of the AI OVERWATCH Act, Chip Security Act and MATCH Act | 2025-05-15 | 5 | 5 | 2025-06-25 | yes | yes | yes, then yes |
| S001224 | Keith Self | Self | Republican | TX | AI OVERWATCH Act | cosponsor of the AI OVERWATCH Act, Chip Security Act and MATCH Act | 2025-10-03 | 1 | 0 | 2025-12-19 | yes | yes | yes, then yes |
| S001229 | Jefferson Shreve | Shreve | Republican | IN | MATCH Act | cosponsor of the Chip Security Act and MATCH Act | 2025-07-14 | 1 | 1 | 2026-04-03 | yes | yes | yes, then yes |
