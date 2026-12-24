# Chip and data center policy

Table `policy-overlap` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One data center record of one of the nine members in both the chip group and the data center group.

- Rows: 13
- CSV: [policy-overlap.csv](policy-overlap.csv)
- Key: `bioguide`, `data_center_record`
- Shown on the site at: no page of its own (a study table used inside analysis pages)
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| bioguide | members | bioguide | 13 | 0 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| bioguide | id | The member's Bioguide ID, the identifier Congress assigns to each member. |
| member | string | The member's name as the site shows it. |
| chip_record | string | The member's chip record: the bill or statement, the role and date. |
| type | string | Kind of data center record: pause bill, post for a pause, other statement, or rein-in wording. |
| data_center_record | string | The data center record as the study describes it. |
| post | url | Address of the post, where the record is a post. |

## Rows

All 13 rows.

| bioguide | member | chip_record | type | data_center_record | post |
| --- | --- | --- | --- | --- | --- |
| C001072 | André Carson | Chip Security Act (H.R. 3447, cosponsor, 2025-08-22) | Pause bill | H.R. 9442 (Artificial Intelligence Data Center Moratorium Act), cosponsor, introduced 2026-06-24 |  |
| S001208 | Elissa Slotkin | Chip Security Act (S. 1705, cosponsor, 2026-06-02); Remote Access Security Act (S. 3519, cosponsor, 2026-08-04); AI OVERWATCH Act (S. 4456, cosponsor, 2026-08-04) | Other statement | FOR A PAUSE, WITH A CONDITION; own post on X; 2026-12-07 8:00 PM |  |
| S001208 | Elissa Slotkin | Chip Security Act (S. 1705, cosponsor, 2026-06-02); Remote Access Security Act (S. 3519, cosponsor, 2026-08-04); AI OVERWATCH Act (S. 4456, cosponsor, 2026-08-04) | Other statement | FOR A PAUSE, WITH A CONDITION; own post on X; 2026-12-08 10:23 AM |  |
| S001208 | Elissa Slotkin | Chip Security Act (S. 1705, cosponsor, 2026-06-02); Remote Access Security Act (S. 3519, cosponsor, 2026-08-04); AI OVERWATCH Act (S. 4456, cosponsor, 2026-08-04) | Other statement | FOR A PAUSE, WITH A CONDITION; own post on X; 2026-12-08 6:01 PM |  |
| W000817 | Elizabeth Warren | GAIN AI Act (S. 3150, cosponsor, 2025-11-06); Chip Security Act (S. 1705, cosponsor, 2026-02-12); AI OVERWATCH Act (S. 4456, cosponsor, 2026-04-30); MATCH Act (S. 4281, cosponsor, 2026-05-18) | Other statement | FOR A PAUSE, WITH A CONDITION; television interview (CNBC, Squawk on the Street), words as CNBC's captions give them; 2026-09-29 |  |
| W000817 | Elizabeth Warren | GAIN AI Act (S. 3150, cosponsor, 2025-11-06); Chip Security Act (S. 1705, cosponsor, 2026-02-12); AI OVERWATCH Act (S. 4456, cosponsor, 2026-04-30); MATCH Act (S. 4281, cosponsor, 2026-05-18) | “Rein in” wording | 2026-11-17 https://x.com/SenWarren/status/2122817915812761773; deciding words: reining in Big Tech, data centers, and AI | https://x.com/SenWarren/status/2122817915812761773 |
| L000601 | Greg Landsman | Chip Security Act (H.R. 3447, cosponsor, 2025-12-16) | “Rein in” wording | 2026-12-04 https://x.com/RepGregLandsman/status/2128921820757954942; deciding words: Congress needs to rein in data centers and regulate AI now. | https://x.com/RepGregLandsman/status/2128921820757954942 |
| M001194 | John R. Moolenaar | Remote Access Security Act (H.R. 2683, cosponsor, 2025-04-07); Chip Security Act (H.R. 3447, cosponsor, 2025-05-15); GAIN AI Act (H.R. 5885, sponsor, 2025-10-31); AI OVERWATCH Act (H.R. 6875, cosponsor, 2025-12-18); MATCH Act (H.R. 8170, cosponsor, 2026-04-02) | Other statement | FOR PAUSES BY STATES AND LOCALITIES, WITH A CONDITION; the member's campaign site (johnmoolenaarforcongress.com), first person; no date on the page |  |
| H001089 | Josh Hawley | Chip Security Act (S. 1705, cosponsor, 2025-12-17) | Pause bill | S. 5889 (Moratorium on AI Data Centers Act), sponsor, introduced 2026-12-09 |  |
| H001089 | Josh Hawley | Chip Security Act (S. 1705, cosponsor, 2025-12-17) | Post for a pause | 2026-11-11 https://x.com/HawleyMO/status/2120540934287114356 | https://x.com/HawleyMO/status/2120540934287114356 |
| R000579 | Patrick Ryan | Chip Security Act (H.R. 3447, cosponsor, 2026-09-14) | Other statement | FOR A PAUSE IN ONE STATE (New York's temporary statewide moratorium); the member's own newsletter on Substack (The Patriot Weekly; the page does not say whether it is official or campaign); 2026-10-13 |  |
| G000574 | Ruben Gallego | on the roster of HK1 by own posts; on no chip-export bill | “Rein in” wording | 2026-11-04 https://x.com/RubenGallego/status/2118035133060284475; deciding words: Rein in AI and Big Tech data centers. | https://x.com/RubenGallego/status/2118035133060284475 |
| C001068 | Steve Cohen | Chip Security Act (H.R. 3447, cosponsor, 2025-09-08) | Pause bill | H.R. 9442 (Artificial Intelligence Data Center Moratorium Act), cosponsor, introduced 2026-06-24 |  |
