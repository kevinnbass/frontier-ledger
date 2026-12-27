# Money of Meta’s state groups

Table `meta-state-groups-money` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One payment into, between or out of the three state groups connected with Meta that report to the IRS.

Note: Do not add the rows: the same dollars move several times. Meta’s group for California reports to that state and is not here.

- Rows: 21
- CSV: [meta-state-groups-money.csv](meta-state-groups-money.csv)
- Key: `move_id`
- Shown on the site at: `#/analysis/ai-company-money-to-governors-groups`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| move_id | id | The IRS file’s own number for the entry. |
| day | date | Day as reported. |
| payer | string | Company or group that paid. |
| receiver | string | Who got the money. |
| kind | string | Gift (from Meta), Passed on (by one of its groups) or Paid back. |
| amount_usd | usd | Amount as reported. |
| payer_report | id | Number of the payer’s report. Blank for Meta, which files none. |
| receiver_report | id | Number of the receiver’s report that shows the same payment. Blank for Meta, and where the receiver’s report does not show it. |
| source_url | url | IRS download page. After the # sign: the numbers of the report and the entry. |

## Rows

All 21 rows.

| move_id | day | payer | receiver | kind | amount_usd | payer_report | receiver_report | source_url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 161673810 | 2025-09-24 | Meta | American Technology Excellence Project | Gift | 45000000.00 |  | 9768191 | https://forms.irs.gov/app/pod/dataDownload/dataDownload#9768191-161673810 |
| 163319871 | 2026-01-14 | American Technology Excellence Project | Forge the Future Project | Passed on | 1000.00 | 9770473 | 9770482 | https://forms.irs.gov/app/pod/dataDownload/dataDownload#9770473-163319871 |
| 163319872 | 2026-01-14 | American Technology Excellence Project | Making Our Tomorrow | Passed on | 1000.00 | 9770473 | 9770490 | https://forms.irs.gov/app/pod/dataDownload/dataDownload#9770473-163319872 |
| 163319873 | 2026-01-27 | American Technology Excellence Project | Forge the Future Project | Passed on | 250000.00 | 9770473 | 9770482 | https://forms.irs.gov/app/pod/dataDownload/dataDownload#9770473-163319873 |
| 163319879 | 2026-02-04 | American Technology Excellence Project | Forge the Future Project | Passed on | 500000.00 | 9770473 | 9770482 | https://forms.irs.gov/app/pod/dataDownload/dataDownload#9770473-163319879 |
| 163319880 | 2026-02-04 | American Technology Excellence Project | Making Our Tomorrow | Passed on | 750000.00 | 9770473 | 9770490 | https://forms.irs.gov/app/pod/dataDownload/dataDownload#9770473-163319880 |
| 163319881 | 2026-02-17 | American Technology Excellence Project | Forge the Future Project | Passed on | 2000000.00 | 9770473 | 9770482 | https://forms.irs.gov/app/pod/dataDownload/dataDownload#9770473-163319881 |
| 163319882 | 2026-02-17 | American Technology Excellence Project | Making Our Tomorrow | Passed on | 2000000.00 | 9770473 | 9770490 | https://forms.irs.gov/app/pod/dataDownload/dataDownload#9770473-163319882 |
| 166028807 | 2026-05-08 | Meta | Forge the Future Project | Gift | 540000.00 |  | 9773544 | https://forms.irs.gov/app/pod/dataDownload/dataDownload#9773544-166028807 |
| 166027179 | 2026-05-21 | Meta | Making Our Tomorrow | Gift | 400000.00 |  | 9773528 | https://forms.irs.gov/app/pod/dataDownload/dataDownload#9773528-166027179 |
| 166026854 | 2026-06-11 | American Technology Excellence Project | Forge the Future Project | Passed on | 300000.00 | 9773513 | 9773544 | https://forms.irs.gov/app/pod/dataDownload/dataDownload#9773513-166026854 |
| 167753417 | 2026-07-27 | American Technology Excellence Project | Meta | Paid back | 10000000.00 | 9776542 |  | https://forms.irs.gov/app/pod/dataDownload/dataDownload#9776542-167753417 |
| 167753423 | 2026-08-21 | American Technology Excellence Project | Forge the Future Project | Passed on | 500000.00 | 9776542 | 9776543 | https://forms.irs.gov/app/pod/dataDownload/dataDownload#9776542-167753423 |
| 167753428 | 2026-08-25 | American Technology Excellence Project | Meta | Paid back | 12000000.00 | 9776542 |  | https://forms.irs.gov/app/pod/dataDownload/dataDownload#9776542-167753428 |
| 168535927 | 2026-10-16 | American Technology Excellence Project | Meta | Paid back | 10000000.00 | 9778709 |  | https://forms.irs.gov/app/pod/dataDownload/dataDownload#9778709-168535927 |
| 168536024 | 2026-10-16 | Meta | Forge the Future Project | Gift | 360000.00 |  | 9778711 | https://forms.irs.gov/app/pod/dataDownload/dataDownload#9778711-168536024 |
| 168535928 | 2026-10-19 | American Technology Excellence Project | Forge the Future Project | Passed on | 2790000.00 | 9778709 | 9778711 | https://forms.irs.gov/app/pod/dataDownload/dataDownload#9778709-168535928 |
| 168536027 | 2026-10-20 | Forge the Future Project | Republican State Leadership Committee | Passed on | 100000.00 | 9778711 |  | https://forms.irs.gov/app/pod/dataDownload/dataDownload#9778711-168536027 |
| 168536040 | 2026-11-03 | Forge the Future Project | Meta | Paid back | 10116.00 | 9778711 |  | https://forms.irs.gov/app/pod/dataDownload/dataDownload#9778711-168536040 |
| 168536092 | 2026-11-09 | Making Our Tomorrow | American Technology Excellence Project | Paid back | 1000000.00 | 9778714 | 9778709 | https://forms.irs.gov/app/pod/dataDownload/dataDownload#9778714-168536092 |
| 168535934 | 2026-11-10 | American Technology Excellence Project | Meta | Paid back | 3158000.00 | 9778709 |  | https://forms.irs.gov/app/pod/dataDownload/dataDownload#9778709-168535934 |
