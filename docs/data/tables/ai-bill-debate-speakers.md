# Who spoke in House debates on AI bills

Table `ai-bill-debate-speakers` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One House debate before a vote on a bill about AI or chip exports and one member who spoke.

Note: Only the debates of the votes in ai-bill-debates. The record names the speaker.

- Rows: 40
- CSV: [ai-bill-debate-speakers.csv](ai-bill-debate-speakers.csv)
- Key: `row_id`
- Shown on the site at: `#/analysis/ai-votes-by-party`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| bioguide | members | bioguide | 35 | 5 |
| vote_id | ai-bill-debates | vote_id | 40 | 0 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| row_id | id | Vote and place of the name in the debate’s list. |
| vote_id | id | House vote after the debate, in ai-roll-call-votes. |
| day | date | Day of the debate. |
| bill | string | Number of the bill, such as H.R. 3447. |
| title | string | Title of the bill. |
| bioguide | id | Congressional Bioguide ID of the speaker. |
| member_key | id | Member key used in this site’s addresses. Blank for people not on the roster. |
| member | string | Name on the roster. Blank for people not on it. |
| printed_name | string | Name as the debate table prints it. |
| record_url | url | The debate in the Congressional Record. |

## Rows

All 40 rows.

| row_id | vote_id | day | bill | title | bioguide | member_key | member | printed_name | record_url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| house-2026-382/1 | house-2026-382 | 2026-12-21 | S. 6088 | Export Controls Modernization Act of 2026 | M001199 | mast | Brian J. Mast | Brian J. Mast | https://www.govinfo.gov/content/pkg/CREC-2026-12-21/html/CREC-2026-12-21-pt1-PgH8119.htm |
| house-2026-382/2 | house-2026-382 | 2026-12-21 | S. 6088 | Export Controls Modernization Act of 2026 | M001137 | meeks | Gregory W. Meeks | Gregory W. Meeks | https://www.govinfo.gov/content/pkg/CREC-2026-12-21/html/CREC-2026-12-21-pt1-PgH8119.htm |
| house-2026-382/3 | house-2026-382 | 2026-12-21 | S. 6088 | Export Controls Modernization Act of 2026 | G000558 | guthrie | Brett Guthrie | Brett Guthrie | https://www.govinfo.gov/content/pkg/CREC-2026-12-21/html/CREC-2026-12-21-pt1-PgH8119.htm |
| house-2026-382/4 | house-2026-382 | 2026-12-21 | S. 6088 | Export Controls Modernization Act of 2026 | F000454 | foster | Bill Foster | Bill Foster | https://www.govinfo.gov/content/pkg/CREC-2026-12-21/html/CREC-2026-12-21-pt1-PgH8119.htm |
| house-2026-382/5 | house-2026-382 | 2026-12-21 | S. 6088 | Export Controls Modernization Act of 2026 | H001058 | huizenga | Bill Huizenga | Bill Huizenga | https://www.govinfo.gov/content/pkg/CREC-2026-12-21/html/CREC-2026-12-21-pt1-PgH8119.htm |
| house-2026-382/6 | house-2026-382 | 2026-12-21 | S. 6088 | Export Controls Modernization Act of 2026 | K000391 | krishnamoorthi | Raja Krishnamoorthi | Raja Krishnamoorthi | https://www.govinfo.gov/content/pkg/CREC-2026-12-21/html/CREC-2026-12-21-pt1-PgH8119.htm |
| house-2026-382/7 | house-2026-382 | 2026-12-21 | S. 6088 | Export Controls Modernization Act of 2026 | M001194 | moolenaar | John R. Moolenaar | John R. Moolenaar | https://www.govinfo.gov/content/pkg/CREC-2026-12-21/html/CREC-2026-12-21-pt1-PgH8119.htm |
| house-2026-382/8 | house-2026-382 | 2026-12-21 | S. 6088 | Export Controls Modernization Act of 2026 | W000830 | whitesides | George Whitesides | George Whitesides | https://www.govinfo.gov/content/pkg/CREC-2026-12-21/html/CREC-2026-12-21-pt1-PgH8119.htm |
| house-2026-382/9 | house-2026-382 | 2026-12-21 | S. 6088 | Export Controls Modernization Act of 2026 | B001322 | baumgartner | Michael Baumgartner | Michael Baumgartner | https://www.govinfo.gov/content/pkg/CREC-2026-12-21/html/CREC-2026-12-21-pt1-PgH8119.htm |
| house-2026-382/10 | house-2026-382 | 2026-12-21 | S. 6088 | Export Controls Modernization Act of 2026 | W000831 | walkinshaw | James R. Walkinshaw | James R. Walkinshaw | https://www.govinfo.gov/content/pkg/CREC-2026-12-21/html/CREC-2026-12-21-pt1-PgH8119.htm |
| house-2026-382/11 | house-2026-382 | 2026-12-21 | S. 6088 | Export Controls Modernization Act of 2026 | S001224 | self | Keith Self | Keith Self | https://www.govinfo.gov/content/pkg/CREC-2026-12-21/html/CREC-2026-12-21-pt1-PgH8119.htm |
| house-2026-382/12 | house-2026-382 | 2026-12-21 | S. 6088 | Export Controls Modernization Act of 2026 | M001157 | mccaul | Michael T. McCaul | Michael T. McCaul | https://www.govinfo.gov/content/pkg/CREC-2026-12-21/html/CREC-2026-12-21-pt1-PgH8119.htm |
| house-2026-382/13 | house-2026-382 | 2026-12-21 | S. 6088 | Export Controls Modernization Act of 2026 | R000600 |  |  | Aumua Amata Coleman Radewagen | https://www.govinfo.gov/content/pkg/CREC-2026-12-21/html/CREC-2026-12-21-pt1-PgH8119.htm |
| house-2026-382/14 | house-2026-382 | 2026-12-21 | S. 6088 | Export Controls Modernization Act of 2026 | F000484 | fine | Randy Fine | Randy Fine | https://www.govinfo.gov/content/pkg/CREC-2026-12-21/html/CREC-2026-12-21-pt1-PgH8119.htm |
| house-2026-382/15 | house-2026-382 | 2026-12-21 | S. 6088 | Export Controls Modernization Act of 2026 | L000397 | lofgren | Zoe Lofgren | Zoe Lofgren | https://www.govinfo.gov/content/pkg/CREC-2026-12-21/html/CREC-2026-12-21-pt1-PgH8119.htm |
| house-2026-382/16 | house-2026-382 | 2026-12-21 | S. 6088 | Export Controls Modernization Act of 2026 | K000400 | kamlagerdove | Sydney Kamlager-Dove | Sydney Kamlager-Dove | https://www.govinfo.gov/content/pkg/CREC-2026-12-21/html/CREC-2026-12-21-pt1-PgH8119.htm |
| house-2026-33/1 | house-2026-33 | 2026-01-20 | H.R. 5764 | AI for Main Street Act | W000816 | williams-tx | Roger Williams | Roger Williams | https://www.govinfo.gov/content/pkg/CREC-2026-01-20/html/CREC-2026-01-20-pt1-PgH931.htm |
| house-2026-33/2 | house-2026-33 | 2026-01-20 | H.R. 5764 | AI for Main Street Act | V000081 | velazquez | Nydia M. Velázquez | Nydia M. Velazquez | https://www.govinfo.gov/content/pkg/CREC-2026-01-20/html/CREC-2026-01-20-pt1-PgH931.htm |
| house-2026-33/3 | house-2026-33 | 2026-01-20 | H.R. 5764 | AI for Main Street Act | A000379 | alford | Mark Alford | Mark Alford | https://www.govinfo.gov/content/pkg/CREC-2026-01-20/html/CREC-2026-01-20-pt1-PgH931.htm |
| house-2026-13/1 | house-2026-13 | 2026-01-12 | H.R. 2683 | Remote Access Security Act | L000599 | lawler | Michael Lawler | Michael Lawler | https://www.govinfo.gov/content/pkg/CREC-2026-01-12/html/CREC-2026-01-12-pt1-PgH621-5.htm |
| house-2026-13/2 | house-2026-13 | 2026-01-12 | H.R. 2683 | Remote Access Security Act | A000380 | amo | Gabe Amo | Gabe Amo | https://www.govinfo.gov/content/pkg/CREC-2026-01-12/html/CREC-2026-01-12-pt1-PgH621-5.htm |
| house-2026-13/3 | house-2026-13 | 2026-01-12 | H.R. 2683 | Remote Access Security Act | H001058 | huizenga | Bill Huizenga | Bill Huizenga | https://www.govinfo.gov/content/pkg/CREC-2026-01-12/html/CREC-2026-01-12-pt1-PgH621-5.htm |
| house-2026-13/4 | house-2026-13 | 2026-01-12 | H.R. 2683 | Remote Access Security Act | B001322 | baumgartner | Michael Baumgartner | Michael Baumgartner | https://www.govinfo.gov/content/pkg/CREC-2026-01-12/html/CREC-2026-01-12-pt1-PgH621-5.htm |
| house-2025-192/1 | house-2025-192 | 2025-07-14 | H.R. 1770 | Consumer Safety Technology Act | L000566 | latta | Robert E. Latta | Robert E. Latta | https://www.govinfo.gov/content/pkg/CREC-2025-07-14/html/CREC-2025-07-14-pt1-PgH3212.htm |
| house-2025-192/2 | house-2025-192 | 2025-07-14 | H.R. 1770 | Consumer Safety Technology Act | P000034 | pallone | Frank Pallone, Jr. | Frank Pallone, Jr. | https://www.govinfo.gov/content/pkg/CREC-2025-07-14/html/CREC-2025-07-14-pt1-PgH3212.htm |
| house-2025-192/3 | house-2025-192 | 2025-07-14 | H.R. 1770 | Consumer Safety Technology Act | S001200 | soto | Darren Soto | Darren Soto | https://www.govinfo.gov/content/pkg/CREC-2025-07-14/html/CREC-2025-07-14-pt1-PgH3212.htm |
| house-2025-104/1 | house-2025-104 | 2025-04-28 | S. 146 | TAKE IT DOWN Act | B001257 | bilirakis | Gus M. Bilirakis | Gus M. Bilirakis | https://www.govinfo.gov/content/pkg/CREC-2025-04-28/html/CREC-2025-04-28-pt1-PgH1644.htm |
| house-2025-104/2 | house-2025-104 | 2025-04-28 | S. 146 | TAKE IT DOWN Act | P000034 | pallone | Frank Pallone, Jr. | Frank Pallone, Jr. | https://www.govinfo.gov/content/pkg/CREC-2025-04-28/html/CREC-2025-04-28-pt1-PgH1644.htm |
| house-2025-104/3 | house-2025-104 | 2025-04-28 | S. 146 | TAKE IT DOWN Act | S000168 | salazar | Maria Elvira Salazar | Maria Elvira Salazar | https://www.govinfo.gov/content/pkg/CREC-2025-04-28/html/CREC-2025-04-28-pt1-PgH1644.htm |
| house-2025-104/4 | house-2025-104 | 2025-04-28 | S. 146 | TAKE IT DOWN Act | D000631 | dean | Madeleine Dean | Madeleine Dean | https://www.govinfo.gov/content/pkg/CREC-2025-04-28/html/CREC-2025-04-28-pt1-PgH1644.htm |
| house-2025-104/5 | house-2025-104 | 2025-04-28 | S. 146 | TAKE IT DOWN Act | G000558 | guthrie | Brett Guthrie | Brett Guthrie | https://www.govinfo.gov/content/pkg/CREC-2025-04-28/html/CREC-2025-04-28-pt1-PgH1644.htm |
| house-2025-104/6 | house-2025-104 | 2025-04-28 | S. 146 | TAKE IT DOWN Act | D000624 | dingell | Debbie Dingell | Debbie Dingell | https://www.govinfo.gov/content/pkg/CREC-2025-04-28/html/CREC-2025-04-28-pt1-PgH1644.htm |
| house-2022-464/1 | house-2022-464 | 2022-09-28 | S. 2551 | AI Training Act | M000087 |  |  | Carolyn B. Maloney | https://www.govinfo.gov/content/pkg/CREC-2022-09-28/html/CREC-2022-09-28-pt1-PgH8144.htm |
| house-2022-464/2 | house-2022-464 | 2022-09-28 | S. 2551 | AI Training Act | C001108 | comer | James Comer | James Comer | https://www.govinfo.gov/content/pkg/CREC-2022-09-28/html/CREC-2022-09-28-pt1-PgH8144.htm |
| house-2022-464/3 | house-2022-464 | 2022-09-28 | S. 2551 | AI Training Act | H001071 |  |  | Jody B. Hice | https://www.govinfo.gov/content/pkg/CREC-2022-09-28/html/CREC-2022-09-28-pt1-PgH8144.htm |
| house-2021-333/1 | house-2021-333 | 2021-10-25 | H.R. 2989 | Financial Transparency Act of 2021 | W000187 | waters | Maxine Waters | Maxine Waters | https://www.govinfo.gov/content/pkg/CREC-2021-10-25/html/CREC-2021-10-25-pt1-PgH5840.htm |
| house-2021-333/2 | house-2021-333 | 2021-10-25 | H.R. 2989 | Financial Transparency Act of 2021 | W000812 | wagner | Ann Wagner | Ann Wagner | https://www.govinfo.gov/content/pkg/CREC-2021-10-25/html/CREC-2021-10-25-pt1-PgH5840.htm |
| house-2021-333/3 | house-2021-333 | 2021-10-25 | H.R. 2989 | Financial Transparency Act of 2021 | M000087 |  |  | Carolyn B. Maloney | https://www.govinfo.gov/content/pkg/CREC-2021-10-25/html/CREC-2021-10-25-pt1-PgH5840.htm |
| house-2021-333/4 | house-2021-333 | 2021-10-25 | H.R. 2989 | Financial Transparency Act of 2021 | M001156 |  |  | Patrick T. McHenry | https://www.govinfo.gov/content/pkg/CREC-2021-10-25/html/CREC-2021-10-25-pt1-PgH5840.htm |
| house-2021-333/5 | house-2021-333 | 2021-10-25 | H.R. 2989 | Financial Transparency Act of 2021 | W000814 | weber | Randy K. Weber, Sr. | Randy K. Weber, Sr. | https://www.govinfo.gov/content/pkg/CREC-2021-10-25/html/CREC-2021-10-25-pt1-PgH5840.htm |
