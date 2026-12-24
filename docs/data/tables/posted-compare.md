# Card figures and the record today

Table `posted-compare` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One figure on a posted card beside the record's figure today.

- Rows: 603
- CSV: [posted-compare.csv](posted-compare.csv)
- Key: `set`, `card`, `figure`, `card_printed`
- Shown on the site at: no page of its own (a study table used inside analysis pages)
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| set | id | Key of the set of cards posted on X that this row belongs to (one person per set); several keys are joined by a comma and a space. |
| card | integer | Number of the card the figure is on. |
| figure | string | What the figure counts. |
| card_printed | string | The figure as printed on the card. |
| record_today | string | The figure as the record gives it today. |
| same | string | Whether the two agree: yes or no. |
| why_they_differ | string | The reason for a difference, where known. |
| source | string | What the record figure is read from, in words. |
| read_from_the_record_table | string | Name of the record table the figure is read from, where one. |
| origin | string | The research file, and line where given, from which the site read this row (a path in the research record, not an address on this site). |

## Rows

First 20 of 603 rows. The whole table is the CSV.

| set | card | figure | card_printed | record_today | same | why_they_differ | source | read_from_the_record_table | origin |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| ossoff | 1 | Employees’ gifts | $218,499 | $218,639 | no | ActBlue’s reports to the FEC list three small gifts to the campaign ($25, $15, $100) with Anthropic as employer. The card did not count them. Without them the record gives the card’s own figures: $218,499 from 17 people in 20 gifts. | FEC reports of the committees |  | gifts.tsv |
| ossoff | 1 | People who gave | 17 | 20 | no | ActBlue’s reports to the FEC list three small gifts to the campaign ($25, $15, $100) with Anthropic as employer. The card did not count them. Without them the record gives the card’s own figures: $218,499 from 17 people in 20 gifts. | FEC reports of the committees |  | gifts.tsv |
| ossoff | 1 | Gifts | 20 | 23 | no | ActBlue’s reports to the FEC list three small gifts to the campaign ($25, $15, $100) with Anthropic as employer. The card did not count them. Without them the record gives the card’s own figures: $218,499 from 17 people in 20 gifts. | FEC reports of the committees |  | gifts.tsv |
| ossoff | 1 | Rank among the 100 senators | #1 | #2 | no | Pete Ricketts now has more, $234,500. The count behind the card had $100,000 for Ricketts; the record adds $34,000 in shares of gifts to a joint committee and $100,500 given in October 2026. | The record’s totals for every senator |  | research/money-trace-20261126/card_totals.tsv |
| ossoff | 1 | Given in May 2026 | $100,000 | $100,000 | yes |  | FEC reports of the committees |  | gifts.tsv |
| ossoff | 1 | Through the joint fundraising committee | $212,999 | $212,999 | yes |  | FEC reports of the committees |  | gifts.tsv |
| ossoff | 1 | Reported reaching Ossoff’s own committees | $81,000 | $81,000 | yes |  | FEC reports of the committees |  | reach.tsv |
| ossoff | 1 | Senators who received nothing | 44 | 38 | no | The record now counts gifts to six more senators: Raphael Warnock ($40,000: eight gifts of October 2026 to a leadership PAC); Roger Marshall ($14,000: four gifts of Oct. 29, 2026, on a notice); James Lankford ($3,000: one gift of March 25, 2026 to a leadership PAC that was not on the card’s list of committees, FEC report 2015573); Ruben Gallego ($320: two gifts of 2024); Angela Alsobrooks ($20: one gift of 2024); and Bernard Sanders ($10: one gift of May 5, 2026, listed by ActBlue). | The record’s totals for every senator |  | research/money-trace-20261126/card_totals.tsv |
| ossoff | 2 | Gifts in May 2026 | $100,000 · 6 | $100,000 · 6 | yes |  | FEC reports of the committees |  | gifts.tsv |
| ossoff | 2 | Gifts in Jun 2026 | $11,999 · 3 | $12,099 · 4 | no | ActBlue’s report lists one more gift of $100, from Sally Aldous, that the card did not count. | FEC reports of the committees |  | gifts.tsv |
| ossoff | 2 | Gifts in Jul 2026 | $74,000 · 7 | $74,000 · 7 | yes |  | FEC reports of the committees |  | gifts.tsv |
| ossoff | 2 | Gifts in Aug 2026 | $3,500 · 1 | $3,500 · 1 | yes |  | FEC reports of the committees |  | gifts.tsv |
| ossoff | 2 | Gifts in Sep 2026 | $29,000 · 3 | $29,000 · 3 | yes |  | FEC reports of the committees |  | gifts.tsv |
| ossoff | 2 | Total | $218,499 | $218,639 | no | ActBlue’s reports to the FEC list three small gifts to the campaign ($25, $15, $100) with Anthropic as employer. The card did not count them. Without them the record gives the card’s own figures: $218,499 from 17 people in 20 gifts. | FEC reports of the committees |  | gifts.tsv |
| ossoff | 3 | Gift of Reed Hastings | $20,000 | $20,000 | yes |  | FEC report 2027182 |  | research/money-trace-20261126/filings/C00750919/2027182.fec:1883 |
| ossoff | 3 | Of it, reported by Ossoff’s own committees | $6,000 | $6,000 | yes |  | FEC reports 2026660 and 2032691 |  | research/money-trace-20261126/filings/C00718866/2026660.fec:406640 |
| ossoff | 3 | Reported by the campaign | $3,500 | $3,500 | yes |  | FEC report 2026660 |  | research/money-trace-20261126/filings/C00718866/2026660.fec:406640 |
| ossoff | 3 | Reported by the leadership PAC | $2,500 | $2,500 | yes |  | FEC report 2032691 |  | research/money-trace-20261126/filings/C00769109/2032691.fec:20 |
| ossoff | 4 | Employees’ gifts | $218,499 | $218,639 | no | ActBlue’s reports to the FEC list three small gifts to the campaign ($25, $15, $100) with Anthropic as employer. The card did not count them. Without them the record gives the card’s own figures: $218,499 from 17 people in 20 gifts. | FEC reports of the committees |  | gifts.tsv |
| ossoff | 4 | People who gave | 17 | 20 | no | ActBlue’s reports to the FEC list three small gifts to the campaign ($25, $15, $100) with Anthropic as employer. The card did not count them. Without them the record gives the card’s own figures: $218,499 from 17 people in 20 gifts. | FEC reports of the committees |  | gifts.tsv |
