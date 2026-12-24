# Senators at the Lutnick hearing

Table `lutnick-hearing` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One senator who spoke at the Lutnick hearing, with three lines of gifts.

Note: Three kinds of giver, never added: employees, Anthropic's PAC, lobbyists' own gifts. Reports on file Nov. 26, 2026; the site's contribution ledger also holds later reports.

- Rows: 24
- CSV: [lutnick-hearing.csv](lutnick-hearing.csv)
- Key: `bioguide`
- Shown on the site at: `#/analysis/lutnick-hearing`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| bioguide | members | bioguide | 24 | 0 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| bioguide | id | The senator's Bioguide ID; joins members.bioguide. Key of the table. |
| member | string | The senator's name as the gifts study's record gives it. |
| party | string | Party letter: D, R or I. |
| state | string | Two-letter postal code of the senator's state. |
| speaking_order | integer | Place of the senator's first speaker label in the committee's webcast captions, 1 to 24. |
| caption_label | string | The speaker label the committee's captions put on the senator's first stretch. |
| identified_by | string | How the study identifies the speaker: the caption label, or for one senator C-SPAN's captions of the same words. |
| employee_usd | usd | Gifts from people who list Anthropic as their employer, on the gifts study's corrected tables (reports on file the day in gifts_on_file). |
| pac_usd | usd | Gifts from Anthropic's PAC (Anthropic PBC Political Action Committee), on the study's corrected tables. |
| lobbyist_usd | usd | Lobbyists' own gifts on form LD-203, in quarters when a filing names them for Anthropic. |
| any_line | integer | 1 when any of the three amounts is above zero, else 0. |
| hearing_date | date | Day of the hearing. |
| witness | string | The hearing's one witness. |
| gifts_on_file | date | Gifts are those on reports on file this day, with the study's two corrections. |
| lobbyist_table_ends | date | Last day the study's table of lobbyists' gifts covers. |

## Rows

All 24 rows.

| bioguide | member | party | state | speaking_order | caption_label | identified_by | employee_usd | pac_usd | lobbyist_usd | any_line | hearing_date | witness | gifts_on_file | lobbyist_table_ends |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| S001184 | Tim Scott | R | SC | 1 | CHAIR SCOTT | caption label | 75000 | 0 | 0 | 1 | 2026-12-17 | Howard Lutnick | 2026-11-26 | 2026-06-30 |
| W000817 | Elizabeth Warren | D | MA | 2 | SEN. WARREN | caption label | 0 | 0 | 0 | 0 | 2026-12-17 | Howard Lutnick | 2026-11-26 | 2026-06-30 |
| C000880 | Mike Crapo | R | ID | 3 | SEN. CRAPO | caption label | 0 | 0 | 0 | 0 | 2026-12-17 | Howard Lutnick | 2026-11-26 | 2026-06-30 |
| R000122 | Jack Reed | D | RI | 4 | SEN. REED | caption label | 58500 | 3500 | 0 | 1 | 2026-12-17 | Howard Lutnick | 2026-11-26 | 2026-06-30 |
| R000605 | Mike Rounds | R | SD | 5 | SEN. ROUNDS | caption label | 161600 | 1500 | 4500 | 1 | 2026-12-17 | Howard Lutnick | 2026-11-26 | 2026-06-30 |
| W000805 | Mark R. Warner | D | VA | 6 | SEN. WARNER | caption label | 133000 | 2500 | 2000 | 1 | 2026-12-17 | Howard Lutnick | 2026-11-26 | 2026-06-30 |
| T000476 | Thom Tillis | R | NC | 7 | SEN. TILLIS | caption label | 0 | 0 | 0 | 0 | 2026-12-17 | Howard Lutnick | 2026-11-26 | 2026-06-30 |
| V000128 | Chris Van Hollen | D | MD | 8 | SEN. VAN HOLLEN | caption label | 84000 | 0 | 0 | 1 | 2026-12-17 | Howard Lutnick | 2026-11-26 | 2026-06-30 |
| K000393 | John Kennedy | R | LA | 9 | SEN. KENNEDY | caption label | 0 | 0 | 0 | 0 | 2026-12-17 | Howard Lutnick | 2026-11-26 | 2026-06-30 |
| C001113 | Catherine Cortez Masto | D | NV | 10 | SEN. CORTEZ MASTO | caption label | 10000 | 0 | 2500 | 1 | 2026-12-17 | Howard Lutnick | 2026-11-26 | 2026-06-30 |
| H000601 | Bill Hagerty | R | TN | 11 | SEN. HAGERTY | caption label | 7000 | 2000 | 12000 | 1 | 2026-12-17 | Howard Lutnick | 2026-11-26 | 2026-06-30 |
| S001203 | Tina Smith | D | MN | 12 | SEN. SMITH | caption label | 0 | 0 | 1000 | 1 | 2026-12-17 | Howard Lutnick | 2026-11-26 | 2026-06-30 |
| L000571 | Cynthia M. Lummis | R | WY | 13 | SEN. LUMMIS | caption label | 0 | 0 | 2000 | 1 | 2026-12-17 | Howard Lutnick | 2026-11-26 | 2026-06-30 |
| W000790 | Raphael G. Warnock | D | GA | 14 | SEN. WARNOCK | caption label | 40000 | 2500 | 0 | 1 | 2026-12-17 | Howard Lutnick | 2026-11-26 | 2026-06-30 |
| B001319 | Katie Boyd Britt | R | AL | 15 | SEN. BRITT | caption label | 69500 | 3500 | 11300 | 1 | 2026-12-17 | Howard Lutnick | 2026-11-26 | 2026-06-30 |
| K000394 | Andy Kim | D | NJ | 16 | SEN. KIM | caption label | 500 | 0 | 8000 | 1 | 2026-12-17 | Howard Lutnick | 2026-11-26 | 2026-06-30 |
| R000618 | Pete Ricketts | R | NE | 17 | SEN. RICKETTS | caption label | 234500 | 2000 | 1000 | 1 | 2026-12-17 | Howard Lutnick | 2026-11-26 | 2026-06-30 |
| G000574 | Ruben Gallego | D | AZ | 18 | SEN. GALLEGO | caption label | 320 | 0 | 2000 | 1 | 2026-12-17 | Howard Lutnick | 2026-11-26 | 2026-06-30 |
| B001299 | Jim Banks | R | IN | 19 | SEN. BANKS | caption label | 67000 | 2500 | 7500 | 1 | 2026-12-17 | Howard Lutnick | 2026-11-26 | 2026-06-30 |
| B001303 | Lisa Blunt Rochester | D | DE | 20 | SEN. ALSOBROOKS | C-SPAN captions; committee captions say ALSOBROOKS | 5000 | 0 | 5000 | 1 | 2026-12-17 | Howard Lutnick | 2026-11-26 | 2026-06-30 |
| C001096 | Kevin Cramer | R | ND | 21 | SEN. CRAMER | caption label | 57000 | 1000 | 1000 | 1 | 2026-12-17 | Howard Lutnick | 2026-11-26 | 2026-06-30 |
| A000382 | Angela D. Alsobrooks | D | MD | 22 | SEN. ALSOBROOKS | caption label, after the chair calls on the Senator | 20 | 0 | 3500 | 1 | 2026-12-17 | Howard Lutnick | 2026-11-26 | 2026-06-30 |
| M001242 | Bernie Moreno | R | OH | 23 | SEN. MORENO | caption label | 0 | 3500 | 5000 | 1 | 2026-12-17 | Howard Lutnick | 2026-11-26 | 2026-06-30 |
| M001243 | David McCormick | R | PA | 24 | SEN. MCCORMICK | caption label | 91000 | 2000 | 7500 | 1 | 2026-12-17 | Howard Lutnick | 2026-11-26 | 2026-06-30 |
