# House debates on AI bills

Table `ai-bill-debates` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One House debate on an AI or chip export bill that then had a recorded vote.

Note: Speakers are those the Record lists in the main debate, not in remarks added elsewhere. The debate can be a day before the vote.

- Rows: 7
- CSV: [ai-bill-debates.csv](ai-bill-debates.csv)
- Key: `vote_id`
- Shown on the site at: `#/analysis/ai-votes-by-party`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| vote_id | ai-roll-call-votes | vote_id | 7 | 0 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| vote_id | id | The recorded vote in ai-roll-call-votes. |
| bill | string | Number of the bill. |
| title | string | Title of the bill. |
| debate_date | date | Day of the debate in the House. |
| vote_date | date | Day of the recorded vote. |
| speakers | integer | Members the Record lists as speaking in the debate. |
| speaker_names | string | Their names, as the Record lists them. |
| voted_no | integer | Members who voted no on the bill. |
| no_voters_speaking | integer | Listed speakers who then voted no. |
| no_voter_names | string | Names of these speakers. |
| no_voter_words | string | All that the Record prints from them in the debate. |
| record_url | url | The debate in the Congressional Record. |

## Rows

All 7 rows.

| vote_id | bill | title | debate_date | vote_date | speakers | speaker_names | voted_no | no_voters_speaking | no_voter_names | no_voter_words | record_url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| house-2026-382 | S. 6088 | Export Controls Modernization Act of 2026 | 2026-12-21 | 2026-12-21 | 16 | Brian J. Mast; Gregory W. Meeks; Brett Guthrie; Bill Foster; Bill Huizenga; Raja Krishnamoorthi; John R. Moolenaar; George Whitesides; Michael Baumgartner; James R. Walkinshaw; Keith Self; Michael T. McCaul; Aumua Amata Coleman Radewagen; Randy Fine; Zoe Lofgren; Sydney Kamlager-Dove | 0 | 0 |  |  | https://www.govinfo.gov/content/pkg/CREC-2026-12-21/html/CREC-2026-12-21-pt1-PgH8119.htm |
| house-2026-33 | H.R. 5764 | AI for Main Street Act | 2026-01-20 | 2026-01-20 | 3 | Roger Williams; Nydia M. Velazquez; Mark Alford | 14 | 0 |  |  | https://www.govinfo.gov/content/pkg/CREC-2026-01-20/html/CREC-2026-01-20-pt1-PgH931.htm |
| house-2026-13 | H.R. 2683 | Remote Access Security Act | 2026-01-12 | 2026-01-12 | 4 | Michael Lawler; Gabe Amo; Bill Huizenga; Michael Baumgartner | 22 | 0 |  |  | https://www.govinfo.gov/content/pkg/CREC-2026-01-12/html/CREC-2026-01-12-pt1-PgH621-5.htm |
| house-2025-192 | H.R. 1770 | Consumer Safety Technology Act | 2025-07-14 | 2025-07-14 | 3 | Robert E. Latta; Frank Pallone, Jr.; Darren Soto | 36 | 0 |  |  | https://www.govinfo.gov/content/pkg/CREC-2025-07-14/html/CREC-2025-07-14-pt1-PgH3212.htm |
| house-2025-104 | S. 146 | TAKE IT DOWN Act | 2025-04-28 | 2025-04-28 | 6 | Gus M. Bilirakis; Frank Pallone, Jr.; Maria Elvira Salazar; Madeleine Dean; Brett Guthrie; Debbie Dingell | 2 | 0 |  |  | https://www.govinfo.gov/content/pkg/CREC-2025-04-28/html/CREC-2025-04-28-pt1-PgH1644.htm |
| house-2022-464 | S. 2551 | AI Training Act | 2022-09-28 | 2022-09-29 | 3 | Carolyn B. Maloney; James Comer; Jody B. Hice | 29 | 1 | Jody B. Hice | Mr. Speaker, on that I demand the yeas and nays. | https://www.govinfo.gov/content/pkg/CREC-2022-09-28/html/CREC-2022-09-28-pt1-PgH8144.htm |
| house-2021-333 | H.R. 2989 | Financial Transparency Act of 2021 | 2021-10-25 | 2021-10-25 | 5 | Maxine Waters; Ann Wagner; Carolyn B. Maloney; Patrick T. McHenry; Randy K. Weber, Sr. | 19 | 0 |  |  | https://www.govinfo.gov/content/pkg/CREC-2021-10-25/html/CREC-2021-10-25-pt1-PgH5840.htm |
