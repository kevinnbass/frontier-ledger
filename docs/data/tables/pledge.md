# Company announcements

Table `pledge` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One company announcement of support for Public First Action.

Note: An announcement alone cannot establish that a payment occurred.

- Rows: 2
- CSV: [pledge.csv](pledge.csv)
- Key: `record_key`
- Shown on the site at: `#/outside`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| record_key | id | The site's unique key for the entry. |
| type | string | Kind of record, in words. |
| date | date | Date of the record. |
| amount_usd | usd | Amount Anthropic announced in support of Public First Action; an announcement alone cannot establish a payment. |
| payer | string | The company that made the announcement, as named in it. |
| recipient | string | The organization the announcement names as the one Anthropic would support. |
| committee_id | id | FEC ID of a receiving committee; always blank here, because these rows are company announcements. |
| quarter | string | Quarter of a lobbying report; always blank here, because these rows are company announcements. |
| form | string | Lobbying report form code; always blank here, because these rows are company announcements. |
| versions | integer | Number of versions of the report in the study. |
| employer | string | Employer as filed. |
| occupation | string | Occupation as filed. |
| file | id | FEC file number of the report. |
| line | string | Schedule line of the entry, such as SA11AI. |
| tran | id | Transaction ID on the report. |
| study_table | url | Address of the study table row this record was read from. |
| filing_url | url | Address of the company's announcement. |
| archive_url | url | Address of the FEC bulk archive file holding the filing. |

## Rows

All 2 rows.

| record_key | type | date | amount_usd | payer | recipient | committee_id | quarter | form | versions | employer | occupation | file | line | tran | study_table | filing_url | archive_url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| a-2 | Company announcement | 2026-02-12 | 20000000.00 | Anthropic PBC | Public First Action |  |  |  |  |  |  |  |  |  | https://github.com/kevinnbass/congress-nvidia-posts-anthropic-gifts/blob/4d38614a95f778aabb6dc822adfae0c09779f8a5/figures/EM12-money-by-month-in-rows-gifts-pacs-lobbying-public-first/record/row4_public_first.tsv#L2 | https://www.anthropic.com/news/donate-public-first-action |  |
| a-3 | Company announcement | 2026-07-21 | 20000000.00 | Anthropic PBC | Public First Action |  |  |  |  |  |  |  |  |  | https://github.com/kevinnbass/congress-nvidia-posts-anthropic-gifts/blob/4d38614a95f778aabb6dc822adfae0c09779f8a5/figures/EM12-money-by-month-in-rows-gifts-pacs-lobbying-public-first/record/row4_public_first.tsv#L3 | https://www.anthropic.com/news/donation-public-first-action |  |
