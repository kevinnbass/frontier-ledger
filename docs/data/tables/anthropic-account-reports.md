# Anthropic’s account reports

Table `anthropic-account-reports` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One half-year of banned accounts, appeals and appeal overturns as Anthropic reported them.

Note: The reports cover July 2024 through June 2026. The enforcement paragraph names additional policies starting in July–December 2025. Counts are rounded. Appeals and overturns may refer to earlier bans. [Published table](https://github.com/kevinnbass/nvidia-doj-letter-network/blob/0d214ec9c660e69eddf19a2a31492a1664c0cd16/figures/SF8-anthropics-own-count-of-banned-accounts/tables/series.tsv).

- Rows: 4
- CSV: [anthropic-account-reports.csv](anthropic-account-reports.csv)
- Key: `half`
- Shown on the site at: `#/analysis/anthropic-account-reports`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| organization_id | organizations | organization_id | 4 | 0 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| half | id | Half-year identifier in the published series. H1 covers January through June and H2 covers July through December. |
| period | string | Reporting period in the table and summary, using a dash between the months. |
| period_as_printed | string | Reporting period exactly as shown in the company report. |
| period_start | date | First calendar day of the stated reporting period. |
| period_end | date | Last calendar day of the stated reporting period. |
| banned_as_printed | string | Anthropic’s rounded Banned Accounts figure with its original unit. |
| appeals_as_printed | string | Anthropic’s rounded Appeals figure with its original unit. |
| overturns_as_printed | string | Anthropic’s rounded Appeal Overturns figure with its original unit. |
| banned | integer | The printed Banned Accounts figure in units of accounts. Expanding thousands or millions preserves the rounding. |
| appeals | integer | The rounded Appeals figure expanded to individual appeals. |
| overturns | integer | The rounded Appeal Overturns figure expanded to decisions. Appeals may concern earlier bans. |
| policies_named | string | Policies named in the enforcement paragraph of this edition. The wording alone cannot establish a change in counting. |
| publisher | string | Company that published these figures in its Transparency Hub. |
| organization_id | id | Publisher’s key in the organization directory. |
| document | string | Company report title in the published series. |
| report | id | Report identifier in the study’s list of originals. |
| updated_date | date | Date of the report’s update in calendar format. |
| last_updated | string | Update date as printed by the company. |
| address | url | Company report as linked from the study. The most recent report in this series was a changing web page. |
| served_from | url | Final address from which the study retrieved the saved report, including any redirect. |
| locator | string | Pages or section of the original report where the counts appear. |
| fetched_utc | string | UTC timestamp when the study saved this report. |
| sha256 | string | SHA-256 of the report saved at that time. |
| study_url | url | Public compilation of the half-year reports at the cited revision. |
| row_url | url | Exact line of this period in the published series. |
| study_fetched_utc | string | UTC timestamp when this edition retrieved the published series. |

## Rows

All 4 rows.

| half | period | period_as_printed | period_start | period_end | banned_as_printed | appeals_as_printed | overturns_as_printed | banned | appeals | overturns | policies_named | publisher | organization_id | document | report | updated_date | last_updated | address | served_from | locator | fetched_utc | sha256 | study_url | row_url | study_fetched_utc |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 2024H2 | July–December 2024 | July - December 2024 | 2024-07-01 | 2024-12-31 | 1.1M | 36k | 1.5k | 1100000 | 36000 | 1500 | Usage Policy | Anthropic | anthropic | Anthropic’s Transparency Hub, Platform Security | r2024H2 | 2025-02-27 | Feb 27, 2025 | https://assets.anthropic.com/m/545ed3faa0bf5093/original/Anthropic-Platform-Security-Web-Archive.pdf | https://assets.claude.com/4d0c80683bac8a1ae3df9ccbf3a4be85b749a047.pdf | PDF page 1 | 2026-12-19T05:45:53Z | 813e5d07600d70557eee79db08f5b070efee83ff68979cfa0de2047acd901dac | https://github.com/kevinnbass/nvidia-doj-letter-network/tree/0d214ec9c660e69eddf19a2a31492a1664c0cd16/figures/SF8-anthropics-own-count-of-banned-accounts | https://github.com/kevinnbass/nvidia-doj-letter-network/blob/0d214ec9c660e69eddf19a2a31492a1664c0cd16/figures/SF8-anthropics-own-count-of-banned-accounts/tables/series.tsv#L2 | 2026-12-20T08:06:51Z |
| 2025H1 | January–June 2025 | January - June 2025 | 2025-01-01 | 2025-06-30 | 690k | 35k | 1.0k | 690000 | 35000 | 1000 | Usage Policy | Anthropic | anthropic | Anthropic’s Transparency Hub, System Trust and Reporting | r2025H1 | 2025-08-07 | August 7, 2025 | https://assets.claude.com/1ad8a528583bdc77728d1e9a24492e69eeaa3b5f.pdf | https://assets.claude.com/1ad8a528583bdc77728d1e9a24492e69eeaa3b5f.pdf | PDF pages 1 and 2 | 2026-12-19T05:45:52Z | 4bc51eb8ba9b6d10d432ad4285c412122c018885ff0c75408a1dbbf7dc632061 | https://github.com/kevinnbass/nvidia-doj-letter-network/tree/0d214ec9c660e69eddf19a2a31492a1664c0cd16/figures/SF8-anthropics-own-count-of-banned-accounts | https://github.com/kevinnbass/nvidia-doj-letter-network/blob/0d214ec9c660e69eddf19a2a31492a1664c0cd16/figures/SF8-anthropics-own-count-of-banned-accounts/tables/series.tsv#L3 | 2026-12-20T08:06:51Z |
| 2025H2 | July–December 2025 | July - December 2025 | 2025-07-01 | 2025-12-31 | 1.45 million | 52k | 1.7k | 1450000 | 52000 | 1700 | Usage Policy, consumer and commercial terms, and Supported Region Policy | Anthropic | anthropic | Anthropic’s Transparency Hub, System Trust and Reporting | r2025H2 | 2026-01-29 | January 29, 2026 | https://assets.claude.com/96721850b17dfa09b4efe674ccf576a68906e508.pdf | https://assets.claude.com/96721850b17dfa09b4efe674ccf576a68906e508.pdf | PDF pages 1 and 2 | 2026-12-19T05:45:52Z | c552204b8b0a9dc85069abf143b27b8b6ce3510cfcfdc7563b65d029d7fb864c | https://github.com/kevinnbass/nvidia-doj-letter-network/tree/0d214ec9c660e69eddf19a2a31492a1664c0cd16/figures/SF8-anthropics-own-count-of-banned-accounts | https://github.com/kevinnbass/nvidia-doj-letter-network/blob/0d214ec9c660e69eddf19a2a31492a1664c0cd16/figures/SF8-anthropics-own-count-of-banned-accounts/tables/series.tsv#L4 | 2026-12-20T08:06:51Z |
| 2026H1 | January–June 2026 | January - June 2026 | 2026-01-01 | 2026-06-30 | 11.4 million | 398k | 42k | 11400000 | 398000 | 42000 | Usage Policy, consumer and commercial terms, and Supported Region Policy | Anthropic | anthropic | Anthropic’s Transparency Hub, System Trust and Reporting | r2026H1 | 2026-07-23 | July 23, 2026 | https://www.anthropic.com/transparency/system-trust-reporting | https://www.anthropic.com/transparency/system-trust-reporting | Banned Accounts section | 2026-12-19T05:45:33Z | 23596f42bfc76764221681da4e39d22b9d41a5988b30a220b99de02f0f80f14f | https://github.com/kevinnbass/nvidia-doj-letter-network/tree/0d214ec9c660e69eddf19a2a31492a1664c0cd16/figures/SF8-anthropics-own-count-of-banned-accounts | https://github.com/kevinnbass/nvidia-doj-letter-network/blob/0d214ec9c660e69eddf19a2a31492a1664c0cd16/figures/SF8-anthropics-own-count-of-banned-accounts/tables/series.tsv#L5 | 2026-12-20T08:06:51Z |
