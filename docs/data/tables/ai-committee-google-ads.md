# Google and YouTube ads of the AI political committees

Table `ai-committee-google-ads` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One advertiser account at Google of an AI political committee, or of a nonprofit that gave to one.

Note: Google’s own report. Not to be added to spending in the election reports.

- Rows: 14
- CSV: [ai-committee-google-ads.csv](ai-committee-google-ads.csv)
- Key: `account`
- Shown on the site at: `#/analysis/what-the-ai-super-pacs-have-left`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| account | id | Google’s number of the advertiser. |
| advertiser | string | Committee or nonprofit. |
| money_group | string | Group of the committee, or Nonprofits. |
| matched_by | string | FEC number, tax number in a public record, or name only. |
| spend_usd | usd | Sum of weekly spending from January 5, 2025, as Google rounds it. |
| first_week | date | First day of the first week with spending in that time. |
| last_week | date | First day of the last week with spending. |
| ads | integer | Ads of the account since it opened. |
| url | url | The advertiser in Google’s report. |

## Rows

All 14 rows.

| account | advertiser | money_group | matched_by | spend_usd | first_week | last_week | ads | url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| AR16861729901139460097 | American Mission | Leading the Future group | name only | 1176300 | 2026-01-18 | 2026-11-01 | 57 | https://adstransparency.google.com/advertiser/AR16861729901139460097?region=US |
| AR09026281321990717441 | Guardrails Alliance | Other committees | FEC number | 666300 | 2026-10-04 | 2026-11-01 | 14 | https://adstransparency.google.com/advertiser/AR09026281321990717441?region=US |
| AR16855255152041394177 | Think Big | Leading the Future group | name only | 634000 | 2026-02-15 | 2026-08-02 | 57 | https://adstransparency.google.com/advertiser/AR16855255152041394177?region=US |
| AR09462075813676449793 | Public First Action | Nonprofits | tax number | 535400 | 2026-07-05 | 2026-08-30 | 20 | https://adstransparency.google.com/advertiser/AR09462075813676449793?region=US |
| AR09593142607639216129 | Latino Victory Fund | Other committees | FEC number | 517000 | 2025-10-05 | 2026-11-01 | 158 | https://adstransparency.google.com/advertiser/AR09593142607639216129?region=US |
| AR09578239973065228289 | Think Big | Leading the Future group | FEC number | 449500 | 2026-01-18 | 2026-11-01 | 38 | https://adstransparency.google.com/advertiser/AR09578239973065228289?region=US |
| AR05748421895829585921 | Jobs and Democracy PAC | Public First group | name only | 352800 | 2026-02-15 | 2026-11-01 | 159 | https://adstransparency.google.com/advertiser/AR05748421895829585921?region=US |
| AR02404235289716326401 | Defending Our Values PAC | Public First group | tax number | 288100 | 2026-02-15 | 2026-11-01 | 21 | https://adstransparency.google.com/advertiser/AR02404235289716326401?region=US |
| AR14815874911758712833 | Build American AI | Nonprofits | tax number | 282700 | 2025-12-07 | 2026-09-27 | 9 | https://adstransparency.google.com/advertiser/AR14815874911758712833?region=US |
| AR02830410051091431425 | Abundant Future | Other committees | FEC number | 175200 | 2026-09-06 | 2026-11-01 | 37 | https://adstransparency.google.com/advertiser/AR02830410051091431425?region=US |
| AR17061135062210183169 | Building the Future | Other committees | FEC number | 165200 | 2026-10-11 | 2026-11-01 | 6 | https://adstransparency.google.com/advertiser/AR17061135062210183169?region=US |
| AR08899055903827820545 | Defending Our Values PAC | Public First group | FEC number | 156100 | 2026-07-19 | 2026-08-16 | 5 | https://adstransparency.google.com/advertiser/AR08899055903827820545?region=US |
| AR09684974239697862657 | Jobs and Democracy PAC | Public First group | FEC number | 110800 | 2026-02-15 | 2026-03-01 | 13 | https://adstransparency.google.com/advertiser/AR09684974239697862657?region=US |
| AR13274170519386587137 | Public First | Public First group | FEC number | 40400 | 2026-03-01 | 2026-06-21 | 6 | https://adstransparency.google.com/advertiser/AR13274170519386587137?region=US |
