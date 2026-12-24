# Counted financial records

Table `network-records` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One financial record counted in the wider study's member index.

Note: Match network-records.member_id with network-index.id.

- Rows: 10532
- CSV: [network-records.csv](network-records.csv)
- Key: `reference`
- Shown on the site at: `#/network`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| member_id | network-index | id | 10532 | 0 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| source_group | string | Individuals, PACs, Lobbyists or Outside spending. |
| reference | id | The wider study's row reference. |
| member | string | The member or candidate name as the record gives it. |
| member_id | id | ID of the member or candidate; joins network-index.id. |
| date | date | Date of the record. |
| amount_usd | usd | Amount of the gift or spending as filed; the payer's money. |
| paid_by | string | The giver or spender as filed. |
| payer_id | id | ID of the giver or spender, where given. |
| recipient | string | For gifts, the recipient as filed; for outside spending, the candidate the spending supports or opposes, as filed (that candidate receives no money). |
| payee_id | id | FEC committee ID of the receiving committee for gifts, or FEC candidate ID of the candidate supported or opposed for outside spending; blank where not given. |
| position | string | Direction of outside spending: support or oppose. |
| source_url | url | Address of the source query or filing. |
| source_table | url | Address of the wider study's table. |

## Rows

First 20 of 10532 rows. The whole table is the CSV.

| source_group | reference | member | member_id | date | amount_usd | paid_by | payer_id | recipient | payee_id | position | source_url | source_table |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Individuals | HM002 | WIENER, SCOTT | CAND:H8CA11116 | 2023-06-12 | 3300.00 | HERNANDEZ STEWART, DANIEL |  | SCOTT WIENER FOR CONGRESS | H8CA11116 |  | https://api.open.fec.gov/v1/schedules/schedule_a/?contributor_employer=ANTHROPIC&two_year_transaction_period=2026&per_page=100&sort=contribution_receipt_date | https://github.com/kevinnbass/anthropic-network-money-congress/blob/1abad0ee86424e64b65364cd81906c026bd190f7/research/hard_money.csv |
| Individuals | HM006 | Mike Rogers | R000575 | 2026-06-25 | 3500.00 | ZIEGLER, DANIEL |  | MIKE ROGERS FOR CONGRESS | H2AL03032 |  | https://api.open.fec.gov/v1/schedules/schedule_a/?contributor_employer=ANTHROPIC+MACHINE+LEARNING&two_year_transaction_period=2026&per_page=100&sort=contribution_receipt_date | https://github.com/kevinnbass/anthropic-network-money-congress/blob/1abad0ee86424e64b65364cd81906c026bd190f7/research/hard_money.csv |
| Individuals | HM1000 | RUTINEL, MANNY | CAND:H6CO08013 | 2026-02-05 | 3500.00 | LIN, TAO |  | MANNY RUTINEL FOR CONGRESS | H6CO08013 |  | https://docquery.fec.gov/cgi-bin/fecimg/?202604159862874650 | https://github.com/kevinnbass/anthropic-network-money-congress/blob/1abad0ee86424e64b65364cd81906c026bd190f7/research/hard_money.csv |
| Individuals | HM10001 | Maggie Goodlander | G000604 | 2026-03-15 | 1000.00 | CHHABRA, TARUN |  | GOODLANDER VICTORY FUND | C00890137 |  | https://docquery.fec.gov/cgi-bin/fecimg/?202604159857813898 | https://github.com/kevinnbass/anthropic-network-money-congress/blob/1abad0ee86424e64b65364cd81906c026bd190f7/research/hard_money.csv |
| Individuals | HM10004 | Maggie Goodlander | G000604 | 2025-10-02 | 2000.00 | CHHABRA, TARUN |  | MAGGIE FOR CONGRESS | C00878454 |  | https://docquery.fec.gov/cgi-bin/fecimg/?202601309795017026 | https://github.com/kevinnbass/anthropic-network-money-congress/blob/1abad0ee86424e64b65364cd81906c026bd190f7/research/hard_money.csv |
| Individuals | HM10008 | Andy Kim | K000394 | 2018-03-10 | 250.00 | CHHABRA, TARUN |  | ANDY KIM FOR CONGRESS | C00648220 |  | https://docquery.fec.gov/cgi-bin/fecimg/?201812139143513786 | https://github.com/kevinnbass/anthropic-network-money-congress/blob/1abad0ee86424e64b65364cd81906c026bd190f7/research/hard_money.csv |
| Individuals | HM10009 | Andy Kim | K000394 | 2017-09-27 | 250.00 | CHHABRA, TARUN |  | ANDY KIM FOR CONGRESS | C00648220 |  | https://docquery.fec.gov/cgi-bin/fecimg/?201805249113335331 | https://github.com/kevinnbass/anthropic-network-money-congress/blob/1abad0ee86424e64b65364cd81906c026bd190f7/research/hard_money.csv |
| Individuals | HM1003 | John Cornyn | C001056 | 2026-02-12 | 3500.00 | MARKOV, TODOR MR. |  | TEXANS FOR SENATOR JOHN CORNYN INC. | C00369033 |  | https://docquery.fec.gov/cgi-bin/fecimg/?202604159857288186 | https://github.com/kevinnbass/anthropic-network-money-congress/blob/1abad0ee86424e64b65364cd81906c026bd190f7/research/hard_money.csv |
| Individuals | HM1004 | Dan Crenshaw | C001120 | 2026-02-12 | 3500.00 | MARKOV, TODOR |  | DAN CRENSHAW FOR CONGRESS | C00660795 |  | https://docquery.fec.gov/cgi-bin/fecimg/?202604159857812609 | https://github.com/kevinnbass/anthropic-network-money-congress/blob/1abad0ee86424e64b65364cd81906c026bd190f7/research/hard_money.csv |
| Individuals | HM10048 | Ro Khanna | K000389 | 2012-02-22 | 1000.00 | SCHMIDT, ERIC |  | RO FOR CONGRESS, INC | H4CA12055 |  | https://api.open.fec.gov/v1/schedules/schedule_a/?committee_id=C00503185&contributor_name=SCHMIDT%2C+ERIC&per_page=100&sort=contribution_receipt_date | https://github.com/kevinnbass/anthropic-network-money-congress/blob/1abad0ee86424e64b65364cd81906c026bd190f7/research/hard_money.csv |
| Individuals | HM10049 | Ro Khanna | K000389 | 2014-02-13 | 1600.00 | SCHMIDT, ERIC |  | RO FOR CONGRESS INC. | H4CA12055 |  | https://api.open.fec.gov/v1/schedules/schedule_a/?committee_id=C00503185&contributor_name=SCHMIDT%2C+ERIC&per_page=100&sort=contribution_receipt_date | https://github.com/kevinnbass/anthropic-network-money-congress/blob/1abad0ee86424e64b65364cd81906c026bd190f7/research/hard_money.csv |
| Individuals | HM10050 | Ro Khanna | K000389 | 2014-02-13 | 2600.00 | SCHMIDT, ERIC |  | RO FOR CONGRESS INC. | H4CA12055 |  | https://api.open.fec.gov/v1/schedules/schedule_a/?committee_id=C00503185&contributor_name=SCHMIDT%2C+ERIC&per_page=100&sort=contribution_receipt_date | https://github.com/kevinnbass/anthropic-network-money-congress/blob/1abad0ee86424e64b65364cd81906c026bd190f7/research/hard_money.csv |
| Individuals | HM10052 | Ro Khanna | K000389 | 2014-03-21 | 2600.00 | SCHMIDT, WENDY |  | RO FOR CONGRESS INC. | H4CA12055 |  | https://api.open.fec.gov/v1/schedules/schedule_a/?committee_id=C00503185&contributor_name=SCHMIDT%2C+WENDY&per_page=100&sort=contribution_receipt_date | https://github.com/kevinnbass/anthropic-network-money-congress/blob/1abad0ee86424e64b65364cd81906c026bd190f7/research/hard_money.csv |
| Individuals | HM10053 | Ro Khanna | K000389 | 2014-03-21 | 2600.00 | SCHMIDT, WENDY |  | RO FOR CONGRESS INC. | H4CA12055 |  | https://api.open.fec.gov/v1/schedules/schedule_a/?committee_id=C00503185&contributor_name=SCHMIDT%2C+WENDY&per_page=100&sort=contribution_receipt_date | https://github.com/kevinnbass/anthropic-network-money-congress/blob/1abad0ee86424e64b65364cd81906c026bd190f7/research/hard_money.csv |
| Individuals | HM1013 | Tony Gonzales | G000594 | 2026-02-23 | 3500.00 | MARKOV, TODOR |  | TONY GONZALES FOR CONGRESS | C00706614 |  | https://docquery.fec.gov/cgi-bin/fecimg/?202604159857349300 | https://github.com/kevinnbass/anthropic-network-money-congress/blob/1abad0ee86424e64b65364cd81906c026bd190f7/research/hard_money.csv |
| Individuals | HM10151 | Greg Casar | C001131 | 2022-01-31 | 1000.00 | COCKBURN, CHLOE |  | GREG CASAR FOR CONGRESS | H2TX35144 |  | https://api.open.fec.gov/v1/schedules/schedule_a/?committee_id=C00791897&two_year_transaction_period=2022&per_page=100&sort=contribution_receipt_date&contributor_employer=OPEN+PHILANTHROPY | https://github.com/kevinnbass/anthropic-network-money-congress/blob/1abad0ee86424e64b65364cd81906c026bd190f7/research/hard_money.csv |
| Individuals | HM1017 | Mike Kennedy | K000403 | 2026-02-26 | 2500.00 | LOFGREN, PETER |  | MIKE KENNEDY FOR UTAH | C00864488 |  | https://docquery.fec.gov/cgi-bin/fecimg/?202607039874759676 | https://github.com/kevinnbass/anthropic-network-money-congress/blob/1abad0ee86424e64b65364cd81906c026bd190f7/research/hard_money.csv |
| Individuals | HM1018 | Donald S. Beyer, Jr. | B001292 | 2026-03-01 | 3500.00 | MARKOV, TODOR |  | FRIENDS OF DON BEYER | C00555888 |  | https://docquery.fec.gov/cgi-bin/fecimg/?202604159857696631 | https://github.com/kevinnbass/anthropic-network-money-congress/blob/1abad0ee86424e64b65364cd81906c026bd190f7/research/hard_money.csv |
| Individuals | HM1019 | Donald S. Beyer, Jr. | B001292 | 2026-03-01 | 3500.00 | MARKOV, TODOR |  | FRIENDS OF DON BEYER | C00555888 |  | https://docquery.fec.gov/cgi-bin/fecimg/?202604159857696631 | https://github.com/kevinnbass/anthropic-network-money-congress/blob/1abad0ee86424e64b65364cd81906c026bd190f7/research/hard_money.csv |
| Individuals | HM1020 | Laurel M. Lee | L000597 | 2026-03-03 | 7000.00 | MIHAYLOV, TODOR |  | LAUREL LEE FOR CONGRESS, INC. | C00815373 |  | https://docquery.fec.gov/cgi-bin/fecimg/?202604159862436434 | https://github.com/kevinnbass/anthropic-network-money-congress/blob/1abad0ee86424e64b65364cd81906c026bd190f7/research/hard_money.csv |
