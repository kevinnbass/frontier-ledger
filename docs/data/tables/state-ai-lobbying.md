# Lobbying reports in two states

Table `state-ai-lobbying` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One lobbying report filed in California or New York by an AI company, technology company, investor or AI policy group.

Note: A total covers all the lobbying in a report, not only AI. New York’s reports include lobbying of cities. Payments to lobbying firms stand inside it. Rows of different filers must not be added: groups report spending money that companies report paying them.

- Rows: 574
- CSV: [state-ai-lobbying.csv](state-ai-lobbying.csv)
- Key: `report_key`
- Shown on the site at: `#/analysis/california-ai-lobbying`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| organization_id | organizations | organization_id | 197 | 0 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| report_key | id | Key of the report: CA or NY and the state’s own number for it. |
| state | string | State the report was filed in. New York’s reports include city lobbying. |
| company | string | Company or group, under one name in every row. |
| company_kind | string | AI company, technology company, investment firm, policy group or trade association. The groups are this site’s own. |
| organization_id | id | Key of the organization on this site. Blank where the site has no page for it. |
| filed_as | string | Name on the report, as filed. |
| filer_id | id | California’s number for the filer. New York’s open data gives none. |
| form | string | Form 635 is California’s quarterly report of a company that employs lobbyists or firms. Form 645 is for others who spend to influence the state. New York’s clients report twice a year. |
| year | string | Year of the period. |
| period | string | Quarter in California, half year in New York. |
| period_from | date | First day of the period. |
| period_to | date | Last day of the period. The newest reports are those on file on Dec. 23, 2026. |
| total_usd | usd | Total. In California the report prints it. In New York it is this site’s sum of the report’s own lines, lobbying of cities included. |
| inhouse_usd | usd | To the filer’s own lobbyists. |
| firms_usd | usd | To lobbying firms, expenses included. Part of the total. |
| activity_usd | usd | California: activity expenses, such as meals for officials. Blank for New York. |
| other_usd | usd | Other payments to influence officials. New York: expenses other than lobbyists’ pay. |
| utility_usd | usd | California: payments for utilities commission cases, which the form lists apart from the total. Blank for New York. |
| amended | string | Yes where this is an amended version. It replaces the earlier one. |
| report_date | date | Date on the report. Blank for New York. |
| safety_bills | string | Which of three AI safety bills the report names: SB 1047, SB 53 or the RAISE Act. |
| bills_named | string | State bills read from the report’s own text. New York numbers keep the letter of a version. |
| report_url | url | The report: California’s copy, or New York’s rows for it. |
| decided | string | AI safety bill signed or vetoed in that period and state. |

## Rows

First 20 of 574 rows. The whole table is the CSV.

| report_key | state | company | company_kind | organization_id | filed_as | filer_id | form | year | period | period_from | period_to | total_usd | inhouse_usd | firms_usd | activity_usd | other_usd | utility_usd | amended | report_date | safety_bills | bills_named | report_url | decided |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| CA-2977335 | California | Anthropic | AI company | anthropic | Anthropic PBC | 1476544 | Form 645 | 2024 | 2024 Q3 | 2024-07-01 | 2024-09-30 | 77605.10 | 0.00 | 0.00 | 0.00 | 77605.10 | 0.00 | no | 2024-10-30 | SB 1047 | AB 2013; SB 1047 | https://cal-access.sos.ca.gov/PDFGen/pdfgen.prg?filingid=2977335&amendid=0 | SB 1047 vetoed Sept. 29, 2024 |
| CA-3038933 | California | Anthropic | AI company | anthropic | Anthropic PBC | 1478037 | Form 635 | 2025 | 2025 Q1 | 2025-01-01 | 2025-03-31 | 25000.00 | 0.00 | 25000.00 | 0.00 | 0.00 | 0.00 | no | 2025-04-28 | SB 1047; SB 53 | SB 53; SB 420; SB 1047 | https://cal-access.sos.ca.gov/PDFGen/pdfgen.prg?filingid=3038933&amendid=0 |  |
| CA-3065514 | California | Anthropic | AI company | anthropic | Anthropic PBC | 1478037 | Form 635 | 2025 | 2025 Q2 | 2025-04-01 | 2025-06-30 | 60927.02 | 0.00 | 37500.00 | 0.00 | 23427.02 | 0.00 | no | 2025-07-29 | SB 53 | SB 53 | https://cal-access.sos.ca.gov/PDFGen/pdfgen.prg?filingid=3065514&amendid=0 |  |
| CA-3090417 | California | Anthropic | AI company | anthropic | Anthropic PBC | 1478037 | Form 635 | 2025 | 2025 Q3 | 2025-07-01 | 2025-09-30 | 80321.90 | 0.00 | 37500.00 | 0.00 | 42821.90 | 0.00 | no | 2025-10-30 | SB 53 | SB 53 | https://cal-access.sos.ca.gov/PDFGen/pdfgen.prg?filingid=3090417&amendid=0 | SB 53 signed Sept. 29, 2025 |
| CA-3110194 | California | Anthropic | AI company | anthropic | Anthropic PBC | 1478037 | Form 635 | 2025 | 2025 Q4 | 2025-10-01 | 2025-12-31 | 37500.00 | 0.00 | 37500.00 | 0.00 | 0.00 | 0.00 | no | 2026-01-30 | SB 53 | SB 53 | https://cal-access.sos.ca.gov/PDFGen/pdfgen.prg?filingid=3110194&amendid=0 |  |
| CA-3145971 | California | Anthropic | AI company | anthropic | Anthropic PBC | 1478037 | Form 635 | 2026 | 2026 Q1 | 2026-01-01 | 2026-03-31 | 41259.60 | 0.00 | 37500.00 | 0.00 | 3759.60 | 0.00 | no | 2026-04-30 | SB 53 | AB 2023; SB 53; SB 1119 | https://cal-access.sos.ca.gov/PDFGen/pdfgen.prg?filingid=3145971&amendid=0 |  |
| CA-3177089 | California | Anthropic | AI company | anthropic | Anthropic PBC | 1478037 | Form 635 | 2026 | 2026 Q2 | 2026-04-01 | 2026-06-30 | 47747.07 | 0.00 | 42500.00 | 0.00 | 5247.07 | 0.00 | no | 2026-07-30 | SB 53 | AB 1405; AB 1864; AB 2023; SB 53; SB 813; SB 1119 | https://cal-access.sos.ca.gov/PDFGen/pdfgen.prg?filingid=3177089&amendid=0 |  |
| CA-3224307 | California | Anthropic | AI company | anthropic | Anthropic PBC | 1478037 | Form 635 | 2026 | 2026 Q3 | 2026-07-01 | 2026-09-30 | 72103.69 | 0.00 | 52500.00 | 0.00 | 19603.69 | 0.00 | no | 2026-10-30 | SB 53 | AB 1405; AB 1864; AB 2023; SB 53; SB 503; SB 813; SB 1106; SB 1119 | https://cal-access.sos.ca.gov/PDFGen/pdfgen.prg?filingid=3224307&amendid=0 |  |
| CA-2926326 | California | OpenAI | AI company | openai | OpenAI OPCO, LLC | 1468792 | Form 635 | 2024 | 2024 Q2 | 2024-04-01 | 2024-06-30 | 34153.80 | 0.00 | 31750.00 | 0.00 | 2403.80 | 0.00 | yes | 2024-08-07 | SB 1047 | AB 2013; AB 2930; AB 3211; SB 1047 | https://cal-access.sos.ca.gov/PDFGen/pdfgen.prg?filingid=2926326&amendid=2 |  |
| CA-2977153 | California | OpenAI | AI company | openai | OpenAI OPCO, LLC | 1468792 | Form 635 | 2024 | 2024 Q3 | 2024-07-01 | 2024-09-30 | 67567.30 | 0.00 | 38000.00 | 0.00 | 29567.30 | 0.00 | no | 2024-10-31 | SB 1047 | AB 1831; AB 2013; AB 2930; AB 3211; SB 942; SB 1047; SB 1288; SB 1381 | https://cal-access.sos.ca.gov/PDFGen/pdfgen.prg?filingid=2977153&amendid=0 | SB 1047 vetoed Sept. 29, 2024 |
| CA-3009255 | California | OpenAI | AI company | openai | OpenAI OPCO, LLC | 1468792 | Form 635 | 2024 | 2024 Q4 | 2024-10-01 | 2024-12-31 | 38154.19 | 0.00 | 38000.00 | 154.19 | 0.00 | 0.00 | no | 2025-01-30 | SB 1047 | AB 2930; AB 3211; SB 942; SB 982; SB 1047 | https://cal-access.sos.ca.gov/PDFGen/pdfgen.prg?filingid=3009255&amendid=0 |  |
| CA-3037677 | California | OpenAI | AI company | openai | OpenAI OPCO, LLC | 1468792 | Form 635 | 2025 | 2025 Q1 | 2025-01-01 | 2025-03-31 | 38000.00 | 0.00 | 38000.00 | 0.00 | 0.00 | 0.00 | no | 2025-04-25 | SB 53 | AB 412; AB 853; SB 53; SB 942; SB 2024 | https://cal-access.sos.ca.gov/PDFGen/pdfgen.prg?filingid=3037677&amendid=0 |  |
| CA-3064197 | California | OpenAI | AI company | openai | OpenAI OPCO, LLC | 1468792 | Form 635 | 2025 | 2025 Q2 | 2025-04-01 | 2025-06-30 | 38624.43 | 0.00 | 37750.00 | 874.43 | 0.00 | 0.00 | no | 2025-07-28 | SB 53 | AB 853; SB 53 | https://cal-access.sos.ca.gov/PDFGen/pdfgen.prg?filingid=3064197&amendid=0 |  |
| CA-3087772 | California | OpenAI | AI company | openai | OpenAI OPCO, LLC | 1468792 | Form 635 | 2025 | 2025 Q3 | 2025-07-01 | 2025-09-30 | 41082.00 | 0.00 | 37750.00 | 0.00 | 3332.00 | 0.00 | yes | 2026-01-30 | SB 53 | AB 853; SB 53 | https://cal-access.sos.ca.gov/PDFGen/pdfgen.prg?filingid=3087772&amendid=1 | SB 53 signed Sept. 29, 2025 |
| CA-3110659 | California | OpenAI | AI company | openai | OpenAI OPCO, LLC | 1468792 | Form 635 | 2025 | 2025 Q4 | 2025-10-01 | 2025-12-31 | 38122.86 | 0.00 | 37750.00 | 372.86 | 0.00 | 0.00 | no | 2026-01-30 | SB 53 | AB 412; AB 853; SB 53; SB 942 | https://cal-access.sos.ca.gov/PDFGen/pdfgen.prg?filingid=3110659&amendid=0 |  |
| CA-3141194 | California | OpenAI | AI company | openai | OpenAI OPCO, LLC | 1468792 | Form 635 | 2026 | 2026 Q1 | 2026-01-01 | 2026-03-31 | 165394.20 | 0.00 | 27750.00 | 0.00 | 137644.20 | 0.00 | no | 2026-04-27 |  | AB 1700; AB 1946; AB 2023; AB 2487; AB 2713; SB 1000; SB 1119 | https://cal-access.sos.ca.gov/PDFGen/pdfgen.prg?filingid=3141194&amendid=0 |  |
| CA-3179339 | California | OpenAI | AI company | openai | OpenAI OPCO, LLC | 1468792 | Form 635 | 2026 | 2026 Q2 | 2026-04-01 | 2026-06-30 | 1169395.42 | 0.00 | 65581.42 | 0.00 | 1103814.00 | 0.00 | no | 2026-07-31 | SB 53 | AB 412; AB 853; AB 2023; SB 53; SB 1000 | https://cal-access.sos.ca.gov/PDFGen/pdfgen.prg?filingid=3179339&amendid=0 |  |
| CA-3221205 | California | OpenAI | AI company | openai | OpenAI OPCO, LLC | 1468792 | Form 635 | 2026 | 2026 Q3 | 2026-07-01 | 2026-09-30 | 510374.12 | 0.00 | 58081.42 | 0.00 | 452292.70 | 0.00 | no | 2026-10-29 | SB 53 | AB 412; AB 1405; AB 1864; AB 1979; AB 2023; AB 2298; AB 2313; SB 53; SB 813; SB 947; SB 1000; SB 1119; SB 2025 | https://cal-access.sos.ca.gov/PDFGen/pdfgen.prg?filingid=3221205&amendid=0 |  |
| CA-2579228 | California | Google | Technology company | google | Google LLC and its Affiliates, Including Google Client Services LLC | 1265187 | Form 635 | 2021 | 2021 Q1 | 2021-01-01 | 2021-03-31 | 27000.00 | 0.00 | 27000.00 | 0.00 | 0.00 | 0.00 | no | 2021-04-29 |  | AB 13; AB 488; AB 587; AB 613; AB 699; AB 814; AB 1182; AB 1262; AB 1323; SB 7; SB 301; SB 388; SB 746 | https://cal-access.sos.ca.gov/PDFGen/pdfgen.prg?filingid=2579228&amendid=0 |  |
| CA-2600743 | California | Google | Technology company | google | Google LLC and its Affiliates, Including Google Client Services LLC | 1265187 | Form 635 | 2021 | 2021 Q2 | 2021-04-01 | 2021-06-30 | 27000.00 | 0.00 | 27000.00 | 0.00 | 0.00 | 0.00 | no | 2021-07-29 |  | AB 13; AB 35; AB 488; AB 587; AB 613; AB 699; AB 814; AB 1182; AB 1252; AB 1262; AB 1323; AB 1436; AB 1545; SB 7; SB 301; SB 388; SB 746 | https://cal-access.sos.ca.gov/PDFGen/pdfgen.prg?filingid=2600743&amendid=0 |  |
