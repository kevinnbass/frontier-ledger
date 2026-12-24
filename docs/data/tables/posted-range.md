# Employees’ gifts and the company’s money

Table `posted-range` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One end of the range of employees' gifts or the company's money for a set, with what it assumes.

- Rows: 36
- CSV: [posted-range.csv](posted-range.csv)
- Key: `set`, `whose_money`, `end`, `what`
- Shown on the site at: no page of its own (a study table used inside analysis pages)
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| set | id | Key of the set of cards posted on X that this row belongs to (one person per set); several keys are joined by a comma and a space. |
| whose_money | string | Whose money the line is: employees or company. |
| end | string | Which end or part of the range the line is: documented, at most, other side, or after the ads. |
| what | string | What the amount is, in words. |
| amount_usd | usd | A computed amount at this end of the range, for the money named in whose_money and under the assumption in what_it_assumes; not a single filed payment. |
| what_it_assumes | string | What this end assumes. |
| source | string | Where the amount is read from, in words. |
| origin | string | The research file, and line where given, from which the site read this row (a path in the research record, not an address on this site). |

## Rows

All 36 rows.

| set | whose_money | end | what | amount_usd | what_it_assumes | source | origin |
| --- | --- | --- | --- | --- | --- | --- | --- |
| ossoff | employees | documented | Gifts to the committees, employer Anthropic | 218639.00 | Nothing beyond the employer written on each filing. Each gift is that person’s own money. | The gift lines on this page | gifts.tsv, recounted |
| ossoff | employees | other side | To SLF PAC, whose ads opposed Ossoff | 250000.00 | Nothing. A gift of Thomas Benton Brown, a co-founder of Anthropic, to a committee on the other side. It is in no total here. | FEC reports of SLF PAC | research/money-trace-20261126/db_csv/spender_card.csv:13 |
| ossoff | employees | at most | More, through Indivisible Action | 500.00 | That the gift of Jaclyn Opritza, to Indivisible Action ($500) went to its ads in this race on or after Oct. 18, 2025, the day the committee had it. It raised $10,923,517 in all. | FEC reports of Indivisible Action | research/money-trace-20261126/db_csv/spender_card.csv:47 |
| ossoff | company | documented | Shown by any filing | 0.00 | Only what a filing says. No filing shows Anthropic’s money behind an ad in this race. | The ad lines and committee reports in the record | research/money-trace-20261126/network/member_outside_ads.tsv |
| ossoff | company | at most | Through Public First Action | 0.00 | No committee that took money from Public First Action reports an ad for Ossoff in the lines read here, so the high end is zero too. | The ad lines and committee reports in the record | research/money-trace-20261126/network/member_outside_ads.tsv |
| elsayed | employees | documented | Gifts to the committees, employer Anthropic | 185100.00 | Nothing beyond the employer written on each filing. Each gift is that person’s own money. | The gift lines on this page | gifts.tsv, recounted |
| elsayed | employees | other side | To SLF PAC, whose ads opposed El-Sayed | 250000.00 | Nothing. A gift of Thomas Benton Brown, a co-founder of Anthropic, to a committee on the other side. It is in no total here. | FEC reports of SLF PAC | research/money-trace-20261126/db_csv/spender_card.csv:4 |
| elsayed | employees | at most | More, through Indivisible Action | 500.00 | That the gift of Jaclyn Opritza, to Indivisible Action ($500) went to its ads in this race on or after Oct. 18, 2025, the day the committee had it. It raised $10,923,517 in all. | FEC reports of Indivisible Action | research/money-trace-20261126/db_csv/spender_card.csv:30 |
| elsayed | employees | at most | More, through CFFE PAC | 5000.00 | That the gift of Mike Krieger, to CFFE PAC ($5,000) went to its ads in this race on or after Sept. 30, 2026, the day the committee had it. It raised $24,643,883 in all. | FEC reports of CFFE PAC | research/money-trace-20261126/db_csv/spender_card.csv:71 |
| elsayed | company | documented | Shown by any filing | 0.00 | Only what a filing says. No filing shows Anthropic’s money behind an ad in this race. | The ad lines and committee reports in the record | research/money-trace-20261126/network/member_outside_ads.tsv |
| elsayed | company | at most | Two steps from Public First Action, through Working Families Party PAC | 25000.00 | That every dollar passed on at each step was Anthropic’s and went to ads in this race. The first such money reached Working Families Party PAC on May 26, 2026; its ads here ran from July 11, 2026. | FEC reports of the committees | research/money-trace-20261126/network/member_outside_ads.tsv:168,169 |
| warner | employees | documented | Gifts to the committees, employer Anthropic | 133000.00 | Nothing beyond the employer written on each filing. Each gift is that person’s own money. | The gift lines on this page | gifts.tsv, recounted |
| warner | employees | at most | More, through committees that backed Warner | 0.00 | No committee in the record’s table took a gift from an Anthropic employee and then ran ads for Warner. | The record’s table of committees that advertised in the race | research/money-trace-20261126/db_csv/spender_card.csv |
| warner | company | documented | Shown by any filing | 0.00 | Only what a filing says. No filing shows Anthropic’s money behind an ad in this race. | The ad lines and committee reports in the record | research/money-trace-20261126/network/member_outside_ads.tsv |
| warner | company | at most | Through Public First Action | 0.00 | No committee that took money from Public First Action reports an ad for Warner in the lines read here, so the high end is zero too. | The ad lines and committee reports in the record | research/money-trace-20261126/network/member_outside_ads.tsv |
| ricketts | employees | documented | Gifts to the committees, employer Anthropic | 234500.00 | Nothing beyond the employer written on each filing. Each gift is that person’s own money. | The gift lines on this page | gifts.tsv, recounted |
| ricketts | employees | at most | More, through SLF PAC | 250000.00 | That the gift of Thomas Benton Brown, a co-founder of Anthropic, to SLF PAC ($250,000) went to its ads in this race on or after Sept. 30, 2026, the day the committee had it. It raised $545,581,109 in all. | FEC reports of SLF PAC | research/money-trace-20261126/db_csv/spender_card.csv:16 |
| ricketts | employees | after the ads | To Defending Our Values PAC, after its ads for Ricketts | 105000.00 | Nothing. Both gifts came after those ads ran, so they are in no total here. | FEC reports of Defending Our Values PAC | research/money-trace-20261126/dossier-ricketts/RANGE.txt section A; card 5 |
| ricketts | company | documented | Shown by any filing | 0.00 | Only what a filing says. No filing shows Anthropic’s money behind an ad in this race. | The ad lines and committee reports in the record | research/money-trace-20261126/network/member_outside_ads.tsv |
| ricketts | company | at most | Through Public First Action and Defending Our Values PAC | 35431.38 | That $23,571, what was left on Dec. 31, 2025 of Public First Action’s first $50,000, paid part of the $250,765 of ads paid for on Feb. 10 and 11, 2026, that its later gifts (from Feb. 17, 2026) paid the $11,860 paid for on April 22, 2026, and that all of that money was Anthropic’s. The ads cost $262,625 in all. | FEC reports of Defending Our Values PAC | recounted from pfa.tsv, ads.tsv (paid) and reports.tsv (cash) |
| wiener | employees | documented | Gifts to the campaign, employer Anthropic | 214499.00 | Nothing beyond the employer written on each filing. Each gift is that person’s own money. | The record’s range for this race | research/money-trace-20261126/dossier-wiener/RANGE.txt:7 |
| wiener | employees | at most | More, through two committees | 44437.51 | That each committee spent on ads for Wiener what it had received from Anthropic’s employees by the day it paid for each ad. Without regard to dates the record’s table gives $62,533.54. | FEC reports of the two committees | research/money-trace-20261126/dossier-wiener/spender_receipts.csv; ads.tsv (paid); research/money-trace-20261126/dossier-wiener/RANGE.txt:10 |
| wiener | company | documented | Shown by any filing | 0.00 | Only what a filing says. No filing shows Anthropic’s money behind an ad in this race. | The record’s range for this race | research/money-trace-20261126/dossier-wiener/RANGE.txt:17 |
| wiener | company | at most | Through Public First Action and Abundant Future | 3500000.00 | That all of what Public First Action gave Abundant Future was Anthropic’s money, and that it was spent on these ads. | The record’s range for this race | research/money-trace-20261126/dossier-wiener/RANGE.txt:18 |
| becerra | employees | documented | Gifts to the campaign, employer Anthropic | 844300.00 | Nothing beyond the employer written on each filing. Each gift is that person’s own money. | The gift lines on this page | gifts.tsv, recounted |
| becerra | employees | at most | More, through the committee Californians for Responsible Artificial Intelligence | 39200.00 | That all of that committee’s gift to the campaign, made July 14, 2026, came from its Anthropic-filed donors, who had given it $92,200 by that day, of the $265,550 it had reported. | CAL-ACCESS | research/money-trace-20261126/special/becerra/tables/more_committee_funders.tsv:4 and after; receipt_lines.tsv RCPT.p2.tsv:482337 |
| becerra | company | documented | Shown by any filing | 0.00 | Only what a filing says. Read: the campaign’s lines and the reports of the five committees formed to back the campaign. | State campaign filings | research/money-trace-20261126/special/becerra/tables |
| becerra | company | at most | Through committees | 0.00 | No line in those filings names Anthropic as a giver. The donors behind some large givers to outside groups are not in the record, so this end covers only the filings read. | State campaign filings | research/money-trace-20261126/special/becerra/tables |
| kreiss-tomkins | employees | documented | Gifts to the campaign, employer Anthropic | 372000.00 | Nothing beyond the employer written on each filing. Each gift is that person’s own money. | The gift lines on this page | gifts.tsv, recounted |
| kreiss-tomkins | employees | at most | More, through outside groups | 0.00 | No income line of the six outside groups in the record names Anthropic. | Alaska Public Offices Commission export | research/money-trace-20261126/special/kreiss-tomkins/tables/outside_group_income_rows.tsv |
| kreiss-tomkins | company | documented | Shown by any filing | 0.00 | Only what a filing says. Read: the campaign’s lines and the income lines of the six outside groups in the record. | State campaign filings | research/money-trace-20261126/special/kreiss-tomkins/tables |
| kreiss-tomkins | company | at most | Through committees | 0.00 | No line in those filings names Anthropic as a giver. The donors behind some large givers to outside groups are not in the record, so this end covers only the filings read. | State campaign filings | research/money-trace-20261126/special/kreiss-tomkins/tables |
| britt | employees | documented | Gifts to the committees, employer Anthropic | 72000.00 | Nothing beyond the employer written on each filing. Each gift is that person’s own money. | The gift lines on this page | gifts.tsv, recounted |
| britt | employees | at most | More, through committees that backed Britt | 0.00 | No committee in the record’s table took a gift from an Anthropic employee and then ran ads for Britt. | The record’s table of committees that advertised in the race | research/money-trace-20261126/db_csv/spender_card.csv |
| britt | company | documented | Shown by any filing | 0.00 | Only what a filing says. No filing shows Anthropic’s money behind an ad in this race. | The ad lines and committee reports in the record | research/money-trace-20261126/network/member_outside_ads.tsv |
| britt | company | at most | Through Public First Action | 0.00 | No committee that took money from Public First Action reports an ad for Britt in the lines read here, so the high end is zero too. | The ad lines and committee reports in the record | research/money-trace-20261126/network/member_outside_ads.tsv |
