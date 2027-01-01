# Other California bills with a side of Amazon

Table `amazon-sides-on-other-bills` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One other California bill since 2019 on which a committee or floor report prints a side of Amazon or its robotaxi company Zoox.

Note: Found by searching the reports since 2019 for the names. There may be more.

- Rows: 17
- CSV: [amazon-sides-on-other-bills.csv](amazon-sides-on-other-bills.csv)
- Key: `bill_key`
- Shown on the site at: `#/analysis/amazon-on-california-ai-bills`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| bill_key | id | State, session and number. |
| bill | string | Number of the bill in California. |
| what | string | What the bill is about. |
| company | string | Amazon or Zoox, which Amazon owns. |
| named_as | string | The name in the report. |
| side | string | Side in the report. |
| day | date | Day of one such report. |
| in_last_list | string | Yes if the last report that lists supporters or opponents still names the company, No if it does not. |
| last_list_day | date | Day of that last report. |
| reports_url | url | The legislature’s reports on the bill. |

## Rows

All 17 rows.

| bill_key | bill | what | company | named_as | side | day | in_last_list | last_list_day | reports_url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| ca-20192020-AB1790 | AB 1790 | Contracts between online marketplaces and their sellers | Amazon | Amazon | oppose | 2019-08-14 | No | 2019-09-11 | https://leginfo.legislature.ca.gov/faces/billAnalysisClient.xhtml?bill_id=201920200AB1790 |
| ca-20192020-AB3262 | AB 3262 | Liability of online marketplaces for defective products | Amazon | Amazon | support | 2020-08-25 | Yes | 2020-08-25 | https://leginfo.legislature.ca.gov/faces/billAnalysisClient.xhtml?bill_id=201920200AB3262 |
| ca-20212022-AB1853 | AB 1853 | Grants to train computer science teachers | Amazon | Amazon | support | 2022-04-04 | Yes | 2022-04-04 | https://leginfo.legislature.ca.gov/faces/billAnalysisClient.xhtml?bill_id=202120220AB1853 |
| ca-20212022-AB1706 | AB 1706 | Clearing of old cannabis convictions | Amazon | Amazon | support | 2022-08-15 | Yes | 2022-08-15 | https://leginfo.legislature.ca.gov/faces/billAnalysisClient.xhtml?bill_id=202120220AB1706 |
| ca-20212022-AB1322 | AB 1322 | Plan to cut emissions from aviation | Amazon | Amazon.com | support | 2022-08-26 | Yes | 2022-08-26 | https://leginfo.legislature.ca.gov/faces/billAnalysisClient.xhtml?bill_id=202120220AB1322 |
| ca-20232024-AB1054 | AB 1054 | High school computer science courses | Amazon | Amazon | support | 2023-04-24 | Yes | 2023-07-10 | https://leginfo.legislature.ca.gov/faces/billAnalysisClient.xhtml?bill_id=202320240AB1054 |
| ca-20232024-SB430 | SB 430 | Alcohol makers’ advertising with film and television studios | Amazon | Amazon Studios and Prime Video | support | 2023-08-14 | Yes | 2023-06-13 | https://leginfo.legislature.ca.gov/faces/billAnalysisClient.xhtml?bill_id=202320240SB430 |
| ca-20232024-AB2097 | AB 2097 | High school computer science courses | Amazon | Amazon | support | 2024-04-08 | No | 2024-06-10 | https://leginfo.legislature.ca.gov/faces/billAnalysisClient.xhtml?bill_id=202320240AB2097 |
| ca-20252026-SB540 | SB 540 | Regional power market | Amazon | AWS Americas (Amazon) | support | 2025-04-20 | Yes | 2025-06-06 | https://leginfo.legislature.ca.gov/faces/billAnalysisClient.xhtml?bill_id=202520260SB540 |
| ca-20252026-AB825 | AB 825 | Regional power market | Amazon | Amazon | support | 2025-09-11 | Yes | 2025-09-12 | https://leginfo.legislature.ca.gov/faces/billAnalysisClient.xhtml?bill_id=202520260AB825 |
| ca-20252026-AB736 | AB 736 | Limit on transfer taxes | Amazon | Amazon.com | support | 2026-04-16 | No | 2026-06-24 | https://leginfo.legislature.ca.gov/faces/billAnalysisClient.xhtml?bill_id=202520260AB736 |
| ca-20252026-SB417 | SB 417 | Housing bonds | Amazon | Amazon.com | support | 2026-04-20 | Yes | 2026-07-07 | https://leginfo.legislature.ca.gov/faces/billAnalysisClient.xhtml?bill_id=202520260SB417 |
| ca-20232024-SB915 | SB 915 | Local rules for driverless vehicle services | Zoox | Zoox | oppose | 2024-06-14 | Yes | 2024-06-14 | https://leginfo.legislature.ca.gov/faces/billAnalysisClient.xhtml?bill_id=202320240SB915 |
| ca-20252026-AB33 | AB 33 | Limits on deliveries by driverless vehicles | Zoox | Zoox | oppose | 2025-08-29 | Yes | 2025-08-29 | https://leginfo.legislature.ca.gov/faces/billAnalysisClient.xhtml?bill_id=202520260AB33 |
| ca-20252026-SB1246 | SB 1246 | Rules for driverless vehicles | Zoox | Zoox | oppose | 2026-06-29 | No | 2026-11-24 | https://leginfo.legislature.ca.gov/faces/billAnalysisClient.xhtml?bill_id=202520260SB1246 |
| ca-20212022-SB500 | SB 500 | Zero-emission driverless vehicles | Zoox | Zoox | support | 2021-06-18 | Yes | 2021-09-01 | https://leginfo.legislature.ca.gov/faces/billAnalysisClient.xhtml?bill_id=202120220SB500 |
| ca-20212022-SB570 | SB 570 | Equipment of vehicles that no person can drive | Zoox | Zoox | support | 2021-09-09 | Yes | 2021-09-09 | https://leginfo.legislature.ca.gov/faces/billAnalysisClient.xhtml?bill_id=202120220SB570 |
