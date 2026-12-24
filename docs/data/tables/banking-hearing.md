# Senate Banking

Table `banking-hearing` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One senator at the Senate Banking hearing, with caption label and amounts by source.

Note: The Senate Banking comparison uses LD-203 only for lobbyists and leaves out lines first filed Nov. 29 to Dec. 9, 2026; the supplementary FEC column belongs to the broader ledger.

- Rows: 24
- CSV: [banking-hearing.csv](banking-hearing.csv)
- Key: `bioguide`
- Shown on the site at: no page of its own (a study table used inside analysis pages)
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| bioguide | members | bioguide | 24 | 0 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| bioguide | id | The member's Bioguide ID, the identifier Congress assigns to each member. |
| member | string | The senator's name. |
| first_caption_cue | string | Time in the hearing video of the senator's first caption cue. |
| caption | string | The caption speaker label. |
| employee_usd | usd | The senator's net employee amount as the hearing study prints it: the main ledger's employee entries without the lines first filed Nov. 29 to Dec. 9, 2026. |
| pac_usd | usd | The senator's net AnthroPAC amount as the hearing study prints it, without the lines first filed Nov. 29 to Dec. 9, 2026. |
| ld203_usd | usd | The senator's net amount from lobbyists' gifts reported on LD-203 forms, as the hearing study prints it, without the lines first filed Nov. 29 to Dec. 9, 2026. |
| supplementary_fec_usd | usd | Lobbyist gifts from the supplementary FEC rows; outside the hearing measure. |

## Rows

All 24 rows.

| bioguide | member | first_caption_cue | caption | employee_usd | pac_usd | ld203_usd | supplementary_fec_usd |
| --- | --- | --- | --- | --- | --- | --- | --- |
| W000817 | Elizabeth Warren | 00:22:32.134 | SEN. WARREN: | 0.00 | 0.00 | 0.00 | 0.00 |
| S001184 | Tim Scott | 00:27:56.558 | CHAIR SCOTT: | 75000.00 | 0.00 | 0.00 | 0.00 |
| C000880 | Mike Crapo | 00:51:38.879 | SEN. CRAPO: | 0.00 | 0.00 | 0.00 | 0.00 |
| R000122 | Jack Reed | 00:58:13.439 | SEN. REED: | 58500.00 | 3500.00 | 0.00 | 0.00 |
| R000605 | Mike Rounds | 01:04:53.906 | SEN. ROUNDS: | 161600.00 | 1500.00 | 4500.00 | 1000.00 |
| W000805 | Mark R. Warner | 01:11:37.676 | SEN WARNER: | 133000.00 | 2500.00 | 2000.00 | 0.00 |
| T000476 | Thom Tillis | 01:18:15.474 | SEN. TILLIS: | 0.00 | 0.00 | 0.00 | 0.00 |
| V000128 | Chris Van Hollen | 01:25:27.105 | SEN. VAN HOLLEN: | 84000.00 | 0.00 | 0.00 | 0.00 |
| K000393 | John Kennedy | 01:32:41.305 | SEN. KENNEDY: | 0.00 | 0.00 | 0.00 | 0.00 |
| C001113 | Catherine Cortez Masto | 01:40:17.461 | SEN. CORTEZ MASTO: | 10000.00 | 0.00 | 2500.00 | 0.00 |
| H000601 | Bill Hagerty | 01:50:06.583 | SEN. HAGERTY: | 7000.00 | 2000.00 | 12000.00 | 4500.00 |
| W000790 | Raphael G. Warnock | 01:55:54.864 | SEN. WARNOCK: | 40000.00 | 2500.00 | 0.00 | 0.00 |
| L000571 | Cynthia M. Lummis | 02:01:43.446 | SEN. LUMMIS: | 0.00 | 0.00 | 2000.00 | 0.00 |
| K000394 | Andy Kim | 02:08:32.187 | SEN. KIM: | 500.00 | 0.00 | 8000.00 | 0.00 |
| B001319 | Katie Boyd Britt | 02:14:39.020 | SEN. BRITT: | 69500.00 | 3500.00 | 11300.00 | 0.00 |
| G000574 | Ruben Gallego | 02:21:25.627 | SEN. GALLEGO: | 320.00 | 0.00 | 2000.00 | 0.00 |
| R000618 | Pete Ricketts | 02:29:01.315 | SEN. RICKETTS: | 234500.00 | 2000.00 | 1000.00 | 0.00 |
| B001303 | Lisa Blunt Rochester | 02:35:39.680 | SEN. ROCHESTER: | 5000.00 | 0.00 | 5000.00 | 0.00 |
| B001299 | Jim Banks | 02:41:50.917 | SEN. BANKS: | 67000.00 | 2500.00 | 7500.00 | 0.00 |
| A000382 | Angela D. Alsobrooks | 02:48:58.077 | SEN. ALSOBROOKS: | 20.00 | 0.00 | 3500.00 | 0.00 |
| C001096 | Kevin Cramer | 02:55:13.052 | SEN. CRAMER: | 57000.00 | 1000.00 | 1000.00 | 0.00 |
| M001242 | Bernie Moreno | 03:01:27.226 | SEN. MORENO: | 0.00 | 3500.00 | 5000.00 | 0.00 |
| M001243 | David McCormick | 03:08:45.497 | SEN. MCCORMICK: | 91000.00 | 2000.00 | 7500.00 | 1000.00 |
| S001203 | Tina Smith |  |  | 0.00 | 0.00 | 1000.00 | 0.00 |
