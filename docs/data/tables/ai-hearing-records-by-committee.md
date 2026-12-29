# Printed records of hearings by committee

Table `ai-hearing-records-by-committee` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One committee, with the printed records of its AI hearings and of its others.

Note: Other hearings are those from 2023 through 2025.

- Rows: 28
- CSV: [ai-hearing-records-by-committee.csv](ai-hearing-records-by-committee.csv)
- Key: `committee`
- Shown on the site at: `#/analysis/what-is-missing-from-ai-hearing-records`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| committee | id | Committee, in short. |
| hearings | integer | Hearings on AI or chips since 2023. |
| printed | integer | With a printed record. |
| house_transcript_only | integer | With a transcript in the House repository only. |
| none_found | integer | Number of its AI hearings with neither a printed record nor a House transcript found. |
| ai_2023_2025 | integer | Hearings on AI or chips from 2023 through 2025. |
| ai_within_year | integer | Of these, in the collection within 365 days. |
| other_2023_2025 | integer | Other hearings of the committee in these years. |
| other_within_year | integer | Of these, in the collection within 365 days. |

## Rows

All 28 rows.

| committee | hearings | printed | house_transcript_only | none_found | ai_2023_2025 | ai_within_year | other_2023_2025 | other_within_year |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| House Administration | 2 | 2 | 0 | 0 | 1 | 1 | 52 | 38 |
| House Armed Services | 4 | 4 | 0 | 0 | 4 | 2 | 114 | 30 |
| House China Select | 3 | 0 | 2 | 1 | 2 | 0 | 23 | 1 |
| House Education and Workforce | 9 | 5 | 0 | 4 | 1 | 1 | 37 | 34 |
| House Energy and Commerce | 16 | 7 | 9 | 0 | 14 | 6 | 183 | 47 |
| House Financial Services | 3 | 3 | 0 | 0 | 3 | 2 | 157 | 98 |
| House Foreign Affairs | 5 | 2 | 0 | 3 | 2 | 1 | 39 | 31 |
| House Homeland Security | 7 | 5 | 0 | 2 | 4 | 3 | 116 | 114 |
| House Judiciary | 9 | 8 | 0 | 1 | 8 | 8 | 131 | 131 |
| House Oversight | 11 | 10 | 0 | 1 | 10 | 10 | 153 | 149 |
| House Science | 11 | 7 | 0 | 4 | 8 | 0 | 58 | 12 |
| House Small Business | 1 | 1 | 0 | 0 | 0 | 0 | 21 | 19 |
| House Transportation | 2 | 2 | 0 | 0 | 2 | 2 | 73 | 61 |
| House Veterans’ Affairs | 3 | 3 | 0 | 0 | 3 | 2 | 142 | 92 |
| Joint Economic Committee | 2 | 2 | 0 | 0 | 2 | 2 | 13 | 10 |
| Senate Aging | 3 | 2 | 0 | 1 | 1 | 1 | 36 | 36 |
| Senate Agriculture | 1 | 1 | 0 | 0 | 1 | 0 | 20 | 5 |
| Senate Armed Services | 2 | 2 | 0 | 0 | 2 | 1 | 89 | 18 |
| Senate Banking | 5 | 2 | 0 | 3 | 3 | 0 | 67 | 5 |
| Senate Commerce | 9 | 9 | 0 | 0 | 6 | 2 | 52 | 24 |
| Senate Energy | 1 | 1 | 0 | 0 | 1 | 0 | 39 | 0 |
| Senate Finance | 1 | 1 | 0 | 0 | 1 | 0 | 47 | 0 |
| Senate Foreign Relations | 2 | 1 | 0 | 1 | 2 | 1 | 67 | 56 |
| Senate HELP | 6 | 3 | 0 | 3 | 4 | 3 | 53 | 31 |
| Senate Homeland Security | 6 | 5 | 0 | 1 | 5 | 3 | 61 | 30 |
| Senate Intelligence | 1 | 1 | 0 | 0 | 1 | 1 | 7 | 3 |
| Senate Judiciary | 16 | 14 | 0 | 2 | 14 | 9 | 104 | 33 |
| Senate Rules | 2 | 2 | 0 | 0 | 2 | 2 | 9 | 9 |
