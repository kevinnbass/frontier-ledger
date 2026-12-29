# Late AI bills by Congress

Table `ai-bills-after-the-election-by-congress` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One Congress with its listed AI bills and resolutions and how many came after the election.

Note: ai_measures includes resolutions, ai_bills does not. The 119th Congress is counted through December 21, 2026; all_bills and late_all_bills through December 20, 2026.

- Rows: 3
- CSV: [ai-bills-after-the-election-by-congress.csv](ai-bills-after-the-election-by-congress.csv)
- Key: `congress`
- Shown on the site at: `#/analysis/ai-bills-written-after-the-election`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| congress | id | Number of the Congress. |
| years | string | Years of the Congress. |
| election_day | date | Day of the general election in its second year. |
| ends_on | date | Last day of the Congress. |
| counted_through | date | Last day of introduction that is counted for AI bills. |
| all_bills_through | date | Last day counted for all-subject status records. |
| ai_measures | integer | Bills and resolutions with a provision on AI on the site’s list. |
| late_ai | integer | Those introduced after election day. |
| late_ai_by_dec_21 | integer | Those introduced after election day and by December 21. |
| unfinished | integer | Late ones that were unfinished on the day in as_of. |
| ai_bills | integer | Listed H.R. and S. bills, excluding all resolutions. |
| late_ai_bills | integer | Those introduced after election day. |
| all_bills | integer | Status records on all subjects for H.R., S. and joint resolutions. The totals include reserved numbers that were never used. |
| late_all_bills | integer | All-subject records dated after the election, including joint resolutions. |
| looked_for | integer | Late unfinished H.R. and S. bills excluding annual defense, intelligence and spending bills. Blank for the 119th. |
| came_back | integer | Minimum traced to the next Congress. Blank for the 119th. |
| as_of | date | Day for which the results hold. |

## Rows

All 3 rows.

| congress | years | election_day | ends_on | counted_through | all_bills_through | ai_measures | late_ai | late_ai_by_dec_21 | unfinished | ai_bills | late_ai_bills | all_bills | late_all_bills | looked_for | came_back | as_of |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 119 | 2025 to 2026 | 2026-11-03 | 2027-01-03 | 2026-12-21 | 2026-12-20 | 515 | 44 | 44 | 41 | 497 | 41 | 18113 | 1050 |  |  | 2026-12-24 |
| 118 | 2023 to 2024 | 2024-11-05 | 2025-01-03 | 2025-01-03 | 2025-01-03 | 268 | 29 | 28 | 29 | 264 | 28 | 16565 | 841 | 27 | 13 | 2025-01-03 |
| 117 | 2021 to 2022 | 2022-11-08 | 2023-01-03 | 2023-01-03 | 2023-01-03 | 112 | 5 | 5 | 4 | 110 | 4 | 15242 | 733 | 4 | 2 | 2023-01-03 |
