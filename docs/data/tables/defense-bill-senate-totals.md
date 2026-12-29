# Senate defense bill amendments in all

Table `defense-bill-senate-totals` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One Senate defense bill, with the amendments filed to it.

Note: Bills for 2026 and 2027, Congressional Record through Dec. 21, 2026.

- Rows: 2
- CSV: [defense-bill-senate-totals.csv](defense-bill-senate-totals.csv)
- Key: `fiscal_year`
- Shown on the site at: `#/analysis/ai-amendments-to-the-defense-bill`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| bill | string | Number of the Senate bill. |
| fiscal_year | integer | Fiscal year the bill covers. |
| all_filed | integer | Amendments filed to the bill. |
| names_ai | integer | Those whose text names AI. |
| about_ai | integer | AI amendments among Senate text matches. |
| ideas | integer | Distinct ideas among the AI text matches. |
| passing | integer | Those that name AI in passing. |
| whole_bills | integer | Those of 30 sections or more that name AI. |
| about_ai_voted | integer | Amendments about AI that the Senate adopted by vote, alone or in a group. |
| last_filed | date | Day of the last one printed. |
| read_through | date | Last day of the Record read. |
| outcome | string | What happened to the bill. |
| url | url | Record of that vote. |

## Rows

All 2 rows.

| bill | fiscal_year | all_filed | names_ai | about_ai | ideas | passing | whole_bills | about_ai_voted | last_filed | read_through | outcome | url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| S. 4784 | 2027 | 886 | 72 | 25 | 17 | 42 | 5 | 0 | 2026-12-07 | 2026-12-21 | Not taken up. Votes to end debate on taking it up fell short on July 14, 2026, 50 to 46, and on Dec. 20, 2026, 56 to 42; 60 were needed | https://www.senate.gov/legislative/LIS/roll_call_votes/vote1192/vote_119_2_00340.htm |
| S. 2296 | 2026 | 885 | 46 | 15 | 12 | 16 | 15 | 1 | 2025-12-15 | 2026-12-21 | Passed the Senate on Oct. 9, 2025 | https://www.govinfo.gov/content/pkg/CREC-2025-10-09/html/CREC-2025-10-09-pt1-PgS7062-3.htm |
