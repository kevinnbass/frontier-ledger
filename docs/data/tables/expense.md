# Lobbying expenses

Table `expense` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One quarter of Anthropic's in-house lobbying expenses, from the latest report in the study.

Note: Lobbying expenses are separate from political contributions.

- Rows: 7
- CSV: [expense.csv](expense.csv)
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
| date | date | Filing date of the report. |
| amount_usd | usd | Anthropic's in-house lobbying expenses for the quarter, from the latest report in the study; separate from political gifts. |
| payer | string | The registrant that filed the lobbying report, as filed. |
| recipient | string | Who received, as filed or stated. |
| committee_id | id | FEC ID of a receiving committee; always blank here, because these rows are lobbying reports. |
| quarter | string | Quarter the lobbying report covers, such as 2025 Q1. |
| form | string | Lobbying report form code, such as Q1 or 2A. |
| versions | integer | Number of versions of the report in the study. |
| employer | string | Employer as filed. |
| occupation | string | Occupation as filed. |
| file | id | FEC file number of the report. |
| line | string | Schedule line of the entry, such as SA11AI. |
| tran | id | Transaction ID on the report. |
| study_table | url | Address of the study table row this record was read from. |
| filing_url | url | Address of the primary document for the record. |
| archive_url | url | Address of the FEC bulk archive file holding the filing. |

## Rows

All 7 rows.

| record_key | type | date | amount_usd | payer | recipient | committee_id | quarter | form | versions | employer | occupation | file | line | tran | study_table | filing_url | archive_url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| q-10 | Lobbying expense | 2025-04-21 | 360000.00 | ANTHROPIC |  |  | 2025 Q1 | Q1 | 1 |  |  |  |  |  | https://github.com/kevinnbass/congress-nvidia-posts-anthropic-gifts/blob/4d38614a95f778aabb6dc822adfae0c09779f8a5/figures/EM12-money-by-month-in-rows-gifts-pacs-lobbying-public-first/record/panel3_five_reports.tsv#L10 | https://lda.gov/filings/public/filing/1fc93141-c0f8-4174-98dd-850afbed1b12/print/ |  |
| q-12 | Lobbying expense | 2025-08-01 | 920000.00 | ANTHROPIC |  |  | 2025 Q2 | 2A | 2 |  |  |  |  |  | https://github.com/kevinnbass/congress-nvidia-posts-anthropic-gifts/blob/4d38614a95f778aabb6dc822adfae0c09779f8a5/figures/EM12-money-by-month-in-rows-gifts-pacs-lobbying-public-first/record/panel3_five_reports.tsv#L12 | https://lda.gov/filings/public/filing/df03939f-9d1d-4d6f-8798-54d9204993d7/print/ |  |
| q-13 | Lobbying expense | 2025-10-20 | 1010000.00 | ANTHROPIC |  |  | 2025 Q3 | Q3 | 1 |  |  |  |  |  | https://github.com/kevinnbass/congress-nvidia-posts-anthropic-gifts/blob/4d38614a95f778aabb6dc822adfae0c09779f8a5/figures/EM12-money-by-month-in-rows-gifts-pacs-lobbying-public-first/record/panel3_five_reports.tsv#L13 | https://lda.gov/filings/public/filing/ba2fc44f-6b7a-42c0-abc8-a833ef824d69/print/ |  |
| q-14 | Lobbying expense | 2026-01-20 | 840000.00 | ANTHROPIC |  |  | 2025 Q4 | Q4 | 1 |  |  |  |  |  | https://github.com/kevinnbass/congress-nvidia-posts-anthropic-gifts/blob/4d38614a95f778aabb6dc822adfae0c09779f8a5/figures/EM12-money-by-month-in-rows-gifts-pacs-lobbying-public-first/record/panel3_five_reports.tsv#L14 | https://lda.gov/filings/public/filing/f1f12efe-e53f-4396-886b-2fb674e4e22e/print/ |  |
| q-15 | Lobbying expense | 2026-04-20 | 1560000.00 | ANTHROPIC |  |  | 2026 Q1 | Q1 | 1 |  |  |  |  |  | https://github.com/kevinnbass/congress-nvidia-posts-anthropic-gifts/blob/4d38614a95f778aabb6dc822adfae0c09779f8a5/figures/EM12-money-by-month-in-rows-gifts-pacs-lobbying-public-first/record/panel3_five_reports.tsv#L15 | https://lda.gov/filings/public/filing/90cc74f3-1bd5-40c1-bba0-8d6e00fbb200/print/ |  |
| q-16 | Lobbying expense | 2026-07-20 | 1970000.00 | ANTHROPIC |  |  | 2026 Q2 | Q2 | 1 |  |  |  |  |  | https://github.com/kevinnbass/congress-nvidia-posts-anthropic-gifts/blob/4d38614a95f778aabb6dc822adfae0c09779f8a5/figures/EM12-money-by-month-in-rows-gifts-pacs-lobbying-public-first/record/panel3_five_reports.tsv#L16 | https://lda.gov/filings/public/filing/812e5787-90df-48ef-a801-500468d63047/print/ |  |
| q-17 | Lobbying expense | 2026-10-20 | 2110000.00 | ANTHROPIC |  |  | 2026 Q3 | Q3 | 1 |  |  |  |  |  | https://github.com/kevinnbass/congress-nvidia-posts-anthropic-gifts/blob/4d38614a95f778aabb6dc822adfae0c09779f8a5/figures/EM12-money-by-month-in-rows-gifts-pacs-lobbying-public-first/record/panel3_five_reports.tsv#L17 | https://lda.gov/filings/public/filing/d0b9f104-2212-4fcc-8304-5c978c366768/print/ |  |
