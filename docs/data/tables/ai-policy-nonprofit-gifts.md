# Gifts of AI-policy nonprofits to state political groups

Table `ai-policy-nonprofit-gifts` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One gift by a nonprofit that works on AI policy to a political group that reports to the IRS.

Note: In no sum of the companies’ gifts. Who gave the nonprofits the money is not in the file. The list may miss nonprofits.

- Rows: 11
- CSV: [ai-policy-nonprofit-gifts.csv](ai-policy-nonprofit-gifts.csv)
- Key: `entry_id`
- Shown on the site at: `#/analysis/ai-company-money-to-governors-groups`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| entry_id | id | The IRS file’s own number for the entry. |
| day | date | Day of the gift, as the group reports it. |
| nonprofit | string | Nonprofit that gave, under one name in every row. |
| group | string | Group that reported the gift. |
| side | string | Party whose candidates the group says it helps, or Neither party named. |
| amount_usd | usd | Amount as reported. |
| giver_as_filed | string | Nonprofit’s name as the group wrote it. |
| group_ein | id | Tax number of the group. |
| report | id | Number of the group’s report, Form 8872. |
| source_url | url | IRS download page. After the # sign: the numbers of the report and the entry. |

## Rows

All 11 rows.

| entry_id | day | nonprofit | group | side | amount_usd | giver_as_filed | group_ein | report | source_url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 168547492 | 2026-11-17 | Encode AI | Republican Governors Association | Republican | 50000.00 | ENCODE AI | 113655877 | 9778736 | https://forms.irs.gov/app/pod/dataDownload/dataDownload#9778736-168547492 |
| 168515503 | 2026-10-15 | Encode AI | Democratic Attorneys General Association | Democratic | 75000.00 | Encode AI Corporation | 134220019 | 9778647 | https://forms.irs.gov/app/pod/dataDownload/dataDownload#9778647-168515503 |
| 167977684 | 2026-10-02 | Build American AI | Democratic Governors Association | Democratic | 250000.00 | Build American AI | 521304889 | 9777101 | https://forms.irs.gov/app/pod/dataDownload/dataDownload#9777101-167977684 |
| 167644905 | 2026-08-07 | Public First Action | The Statehouse Fund | Neither party named | 525000.00 | Public First Action | 424249710 | 9776508 | https://forms.irs.gov/app/pod/dataDownload/dataDownload#9776508-167644905 |
| 167305261 | 2026-07-10 | Encode AI | Republican Attorneys General Association | Republican | 75000.00 | ENCODE AI | 464501717 | 9776460 | https://forms.irs.gov/app/pod/dataDownload/dataDownload#9776460-167305261 |
| 165511924 | 2026-03-27 | Encode AI | Democratic Attorneys General Association | Democratic | 20000.00 | Encode AI Corporation | 134220019 | 9773334 | https://forms.irs.gov/app/pod/dataDownload/dataDownload#9773334-165511924 |
| 163312028 | 2026-03-13 | Encode AI | Democratic Governors Association | Democratic | 50000.00 | Encode AI Corporation | 521304889 | 9770341 | https://forms.irs.gov/app/pod/dataDownload/dataDownload#9770341-163312028 |
| 165511923 | 2026-02-12 | Encode AI | Democratic Attorneys General Association | Democratic | 25000.00 | Encode AI Corporation | 134220019 | 9773334 | https://forms.irs.gov/app/pod/dataDownload/dataDownload#9773334-165511923 |
| 161714647 | 2025-11-07 | Encode AI | Republican Governors Association | Republican | 500.00 | ENCODE AI | 113655877 | 9768716 | https://forms.irs.gov/app/pod/dataDownload/dataDownload#9768716-161714647 |
| 162869327 | 2025-08-29 | Encode AI | Republican Attorneys General Association | Republican | 15000.00 | ENCODE AI | 464501717 | 9769100 | https://forms.irs.gov/app/pod/dataDownload/dataDownload#9769100-162869327 |
| 152416996 | 2025-06-03 | Encode AI | Republican Attorneys General Association | Republican | 7500.00 | ENCODE AI | 464501717 | 9759823 | https://forms.irs.gov/app/pod/dataDownload/dataDownload#9759823-152416996 |
