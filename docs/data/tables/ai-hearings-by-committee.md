# AI and chip hearings by committee

Table `ai-hearings-by-committee` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One committee, or two that sat together, with its hearings on AI or chips by year.

Note: Only counted hearings. A joint sitting of two committees has its own row. 2026 runs to the last listed hearing.

- Rows: 31
- CSV: [ai-hearings-by-committee.csv](ai-hearings-by-committee.csv)
- Key: `committee_short`
- Shown on the site at: `#/analysis/ai-hearings-by-year`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| committee_short | string | Chamber and committee in a short form written for this site. Name changes of one committee are kept together. |
| chamber | string | House, Senate or Joint. |
| y2019 | integer | Counted hearings in 2019. |
| y2020 | integer | Counted hearings in 2020. |
| y2021 | integer | Counted hearings in 2021. |
| y2022 | integer | Counted hearings in 2022. |
| y2023 | integer | Counted hearings in 2023. |
| y2024 | integer | Counted hearings in 2024. |
| y2025 | integer | Counted hearings in 2025. |
| y2026 | integer | Counted hearings in 2026. The year runs to the last listed hearing. |
| hearings | integer | Counted hearings in all years. |
| witnesses_listed | integer | Witness listings at those hearings. |
| first_date | date | First counted hearing. |
| last_date | date | Latest counted hearing. |

## Rows

All 31 rows.

| committee_short | chamber | y2019 | y2020 | y2021 | y2022 | y2023 | y2024 | y2025 | y2026 | hearings | witnesses_listed | first_date | last_date |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| House Energy and Commerce | House | 0 | 1 | 0 | 0 | 6 | 1 | 7 | 2 | 17 | 71 | 2020-02-11 | 2026-04-29 |
| Senate Judiciary | Senate | 0 | 0 | 1 | 0 | 7 | 4 | 3 | 2 | 17 | 73 | 2021-04-27 | 2026-09-23 |
| House Science | House | 2 | 0 | 0 | 1 | 4 | 1 | 3 | 3 | 14 | 47 | 2019-06-26 | 2026-12-01 |
| House Financial Services | House | 4 | 2 | 3 | 1 | 0 | 1 | 2 | 0 | 13 | 63 | 2019-06-26 | 2025-12-10 |
| Senate Commerce | Senate | 1 | 0 | 1 | 1 | 2 | 2 | 2 | 3 | 12 | 42 | 2019-11-20 | 2026-07-30 |
| House Oversight | House | 0 | 0 | 0 | 0 | 4 | 3 | 3 | 1 | 11 | 43 | 2023-03-08 | 2026-12-02 |
| House Education and Workforce | House | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 8 | 9 | 36 | 2025-04-01 | 2026-07-24 |
| House Judiciary | House | 0 | 0 | 0 | 0 | 2 | 2 | 4 | 1 | 9 | 38 | 2023-05-17 | 2026-12-10 |
| House Homeland Security | House | 1 | 0 | 0 | 0 | 1 | 1 | 2 | 3 | 8 | 31 | 2019-06-25 | 2026-12-10 |
| House Armed Services | House | 0 | 1 | 0 | 1 | 2 | 1 | 1 | 0 | 6 | 17 | 2020-09-17 | 2025-05-08 |
| Senate HELP | Senate | 0 | 0 | 0 | 0 | 2 | 1 | 1 | 2 | 6 | 25 | 2023-10-31 | 2026-07-29 |
| Senate Homeland Security | Senate | 0 | 0 | 0 | 0 | 4 | 1 | 0 | 1 | 6 | 24 | 2023-03-08 | 2026-09-30 |
| House Foreign Affairs | House | 0 | 0 | 0 | 0 | 0 | 0 | 2 | 3 | 5 | 11 | 2025-06-12 | 2026-12-09 |
| Senate Banking | Senate | 0 | 0 | 0 | 0 | 1 | 1 | 1 | 2 | 5 | 14 | 2023-09-20 | 2026-12-03 |
| Senate Armed Services | Senate | 1 | 0 | 0 | 1 | 1 | 0 | 1 | 0 | 4 | 12 | 2019-03-12 | 2025-03-25 |
| House China Select | House | 0 | 0 | 0 | 0 | 0 | 1 | 1 | 1 | 3 | 9 | 2024-06-26 | 2026-04-16 |
| House Transportation | House | 0 | 0 | 0 | 1 | 2 | 0 | 0 | 0 | 3 | 18 | 2022-02-02 | 2023-09-19 |
| House Veterans’ Affairs | House | 0 | 0 | 0 | 0 | 0 | 2 | 1 | 0 | 3 | 17 | 2024-01-29 | 2025-09-15 |
| Senate Aging | Senate | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 2 | 3 | 13 | 2023-11-16 | 2026-12-02 |
| House Administration | House | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 2 | 5 | 2024-01-30 | 2026-06-25 |
| Joint Economic Committee | Joint | 0 | 0 | 0 | 0 | 0 | 1 | 1 | 0 | 2 | 8 | 2024-06-04 | 2025-04-09 |
| Senate Foreign Relations | Senate | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 0 | 2 | 6 | 2023-11-15 | 2025-12-02 |
| Senate Rules | Senate | 0 | 0 | 0 | 0 | 1 | 1 | 0 | 0 | 2 | 8 | 2023-09-27 | 2024-01-24 |
| House Armed Services and House Oversight | House | 0 | 0 | 1 | 0 | 0 | 0 | 0 | 0 | 1 | 4 | 2021-03-12 | 2021-03-12 |
| House Budget | House | 0 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 4 | 2020-09-10 | 2020-09-10 |
| House Intelligence | House | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 4 | 2019-06-13 | 2019-06-13 |
| House Small Business | House | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 1 | 4 | 2026-07-14 | 2026-07-14 |
| Senate Agriculture | Senate | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 1 | 5 | 2023-11-14 | 2023-11-14 |
| Senate Energy | Senate | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 1 | 4 | 2023-09-07 | 2023-09-07 |
| Senate Finance | Senate | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 1 | 5 | 2024-02-08 | 2024-02-08 |
| Senate Intelligence | Senate | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 1 | 3 | 2023-09-19 | 2023-09-19 |
