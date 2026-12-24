# Data center proposals

Table `data-centers` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One qualifying data center pause record of one member.

- Rows: 42
- CSV: [data-centers.csv](data-centers.csv)
- Key: `bioguide`, `evidence`
- Shown on the site at: no page of its own (a study table used inside analysis pages)
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| bioguide | members | bioguide | 42 | 0 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| bioguide | id | The member's Bioguide ID, the identifier Congress assigns to each member. |
| member | string | The member's name as the site shows it. |
| chip_group | boolean | Whether the member is also in the chip group. |
| type | string | Kind of record: pause bill, post for a pause, other statement, or rein-in wording. |
| evidence | string | The record as the study describes it. |
| link | url | Address of the post, where the record is a post. |

## Rows

All 42 rows.

| bioguide | member | chip_group | type | evidence | link |
| --- | --- | --- | --- | --- | --- |
| G000606 | Adelita S. Grijalva | false | Pause bill | H.R. 9442 (Artificial Intelligence Data Center Moratorium Act), cosponsor, introduced 2026-06-24 |  |
| O000172 | Alexandria Ocasio-Cortez | false | Pause bill | H.R. 9442 (Artificial Intelligence Data Center Moratorium Act), sponsor, introduced 2026-06-24 |  |
| M001246 | Analilia Mejia | false | Pause bill | H.R. 9442 (Artificial Intelligence Data Center Moratorium Act), cosponsor, introduced 2026-06-24 |  |
| C001072 | André Carson | true | Pause bill | H.R. 9442 (Artificial Intelligence Data Center Moratorium Act), cosponsor, introduced 2026-06-24 |  |
| S000033 | Bernard Sanders | false | Pause bill | S. 4214 (Artificial Intelligence Data Center Moratorium Act), sponsor, introduced 2026-03-25 |  |
| W000822 | Bonnie Watson Coleman | false | Pause bill | H.R. 9442 (Artificial Intelligence Data Center Moratorium Act), cosponsor, introduced 2026-06-24 |  |
| P000597 | Chellie Pingree | false | Pause bill | H.R. 9442 (Artificial Intelligence Data Center Moratorium Act), cosponsor, introduced 2026-06-24 |  |
| G000599 | Daniel S. Goldman | false | Pause bill | H.R. 9442 (Artificial Intelligence Data Center Moratorium Act), cosponsor, introduced 2026-06-24 |  |
| C001131 | Greg Casar | false | Pause bill | H.R. 9442 (Artificial Intelligence Data Center Moratorium Act), cosponsor, introduced 2026-06-24 |  |
| M000312 | James P. McGovern | false | Pause bill | H.R. 9442 (Artificial Intelligence Data Center Moratorium Act), cosponsor, introduced 2026-06-24 |  |
| H001068 | Jared Huffman | false | Pause bill | H.R. 9442 (Artificial Intelligence Data Center Moratorium Act), cosponsor, introduced 2026-06-24 |  |
| G000586 | Jesús G. "Chuy" García | false | Pause bill | H.R. 9442 (Artificial Intelligence Data Center Moratorium Act), cosponsor, introduced 2026-06-24 |  |
| H001089 | Josh Hawley | true | Pause bill | S. 5889 (Moratorium on AI Data Centers Act), sponsor, introduced 2026-12-09 |  |
| M000687 | Kweisi Mfume | false | Pause bill | H.R. 9442 (Artificial Intelligence Data Center Moratorium Act), cosponsor, introduced 2026-06-24 |  |
| M001229 | LaMonica McIver | false | Pause bill | H.R. 9442 (Artificial Intelligence Data Center Moratorium Act), cosponsor, introduced 2026-06-24 |  |
| D000623 | Mark DeSaulnier | false | Pause bill | H.R. 9442 (Artificial Intelligence Data Center Moratorium Act), cosponsor, introduced 2026-06-24 |  |
| W000187 | Maxine Waters | false | Pause bill | H.R. 9442 (Artificial Intelligence Data Center Moratorium Act), cosponsor, introduced 2026-06-24 |  |
| F000476 | Maxwell Frost | false | Pause bill | H.R. 9442 (Artificial Intelligence Data Center Moratorium Act), cosponsor, introduced 2026-06-24 |  |
| T000481 | Rashida Tlaib | false | Pause bill | H.R. 9442 (Artificial Intelligence Data Center Moratorium Act), cosponsor, introduced 2026-06-24 |  |
| F000481 | Shomari Figures | false | Pause bill | H.R. 9442 (Artificial Intelligence Data Center Moratorium Act), cosponsor, introduced 2026-06-24 |  |
| C001068 | Steve Cohen | true | Pause bill | H.R. 9442 (Artificial Intelligence Data Center Moratorium Act), cosponsor, introduced 2026-06-24 |  |
| L000602 | Summer L. Lee | false | Pause bill | H.R. 9442 (Artificial Intelligence Data Center Moratorium Act), cosponsor, introduced 2026-06-24 |  |
| S001185 | Terri A. Sewell | false | Pause bill | H.R. 9442 (Artificial Intelligence Data Center Moratorium Act), cosponsor, introduced 2026-06-24 |  |
| S000033 | Bernard Sanders | false | Post for a pause | 2026-11-04 https://x.com/SenSanders/status/2118131101562454038 | https://x.com/SenSanders/status/2118131101562454038 |
| S000033 | Bernard Sanders | false | Post for a pause | 2026-11-06 https://x.com/BernieSanders/status/2118750436060537325 | https://x.com/BernieSanders/status/2118750436060537325 |
| S000033 | Bernard Sanders | false | Post for a pause | 2026-11-07 https://x.com/SenSanders/status/2119160575171383799 | https://x.com/SenSanders/status/2119160575171383799 |
| S000033 | Bernard Sanders | false | Post for a pause | 2026-11-14 https://x.com/SenSanders/status/2121594996436451742 | https://x.com/SenSanders/status/2121594996436451742 |
| S000033 | Bernard Sanders | false | Post for a pause | 2026-11-18 https://x.com/SenSanders/status/2123104465838374964 | https://x.com/SenSanders/status/2123104465838374964 |
| S000033 | Bernard Sanders | false | Post for a pause | 2026-11-22 https://x.com/BernieSanders/status/2124568144677159414 | https://x.com/BernieSanders/status/2124568144677159414 |
| P000597 | Chellie Pingree | false | Post for a pause | 2026-11-17 https://x.com/chelliepingree/status/2122845072949420071 | https://x.com/chelliepingree/status/2122845072949420071 |
| M000312 | James P. McGovern | false | Post for a pause | 2026-11-19 https://x.com/RepMcGovern/status/2123463766595481821 | https://x.com/RepMcGovern/status/2123463766595481821 |
| M000312 | James P. McGovern | false | Post for a pause | 2026-11-19 https://x.com/RepMcGovern/status/2123471159304028561 | https://x.com/RepMcGovern/status/2123471159304028561 |
| H001089 | Josh Hawley | true | Post for a pause | 2026-11-11 https://x.com/HawleyMO/status/2120540934287114356 | https://x.com/HawleyMO/status/2120540934287114356 |
| S001208 | Elissa Slotkin | true | Other statement | FOR A PAUSE, WITH A CONDITION; own post on X; 2026-12-07 8:00 PM |  |
| S001208 | Elissa Slotkin | true | Other statement | FOR A PAUSE, WITH A CONDITION; own post on X; 2026-12-08 10:23 AM |  |
| S001208 | Elissa Slotkin | true | Other statement | FOR A PAUSE, WITH A CONDITION; own post on X; 2026-12-08 6:01 PM |  |
| W000817 | Elizabeth Warren | true | Other statement | FOR A PAUSE, WITH A CONDITION; television interview (CNBC, Squawk on the Street), words as CNBC's captions give them; 2026-09-29 |  |
| M001194 | John R. Moolenaar | true | Other statement | FOR PAUSES BY STATES AND LOCALITIES, WITH A CONDITION; the member's campaign site (johnmoolenaarforcongress.com), first person; no date on the page |  |
| R000579 | Patrick Ryan | true | Other statement | FOR A PAUSE IN ONE STATE (New York's temporary statewide moratorium); the member's own newsletter on Substack (The Patriot Weekly; the page does not say whether it is official or campaign); 2026-10-13 |  |
| W000817 | Elizabeth Warren | true | “Rein in” wording | 2026-11-17 https://x.com/SenWarren/status/2122817915812761773; deciding words: reining in Big Tech, data centers, and AI | https://x.com/SenWarren/status/2122817915812761773 |
| L000601 | Greg Landsman | true | “Rein in” wording | 2026-12-04 https://x.com/RepGregLandsman/status/2128921820757954942; deciding words: Congress needs to rein in data centers and regulate AI now. | https://x.com/RepGregLandsman/status/2128921820757954942 |
| G000574 | Ruben Gallego | true | “Rein in” wording | 2026-11-04 https://x.com/RubenGallego/status/2118035133060284475; deciding words: Rein in AI and Big Tech data centers. | https://x.com/RubenGallego/status/2118035133060284475 |
