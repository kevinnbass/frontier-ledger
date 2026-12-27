# Lobbyists named for Anthropic, by quarter

Table `anthropic-lobbyists-by-quarter` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One quarter, with the people named as lobbyists on reports by or for Anthropic.

Note: A person counts once a quarter. Registrations without a report are not counted. These are names on reports, not people at work at one time.

- Rows: 7
- CSV: [anthropic-lobbyists-by-quarter.csv](anthropic-lobbyists-by-quarter.csv)
- Key: `quarter`
- Shown on the site at: `#/analysis/anthropic-outside-firms`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| quarter | string | Year and quarter of the reports. |
| lobbyists | integer | People named as lobbyists in the quarter, each counted once. |
| at_anthropic | integer | People named on Anthropic’s own report. |
| at_outside_firms | integer | People named on an outside firm’s report. |
| outside_firms | integer | Outside firms that filed a report. |
| openai_lobbyists | integer | People named as lobbyists on reports by or for OpenAI, counted the same way. Includes the firm that files under the name OPEN AI. |
| nvidia_lobbyists | integer | People named as lobbyists on reports by or for Nvidia, counted the same way. |

## Rows

All 7 rows.

| quarter | lobbyists | at_anthropic | at_outside_firms | outside_firms | openai_lobbyists | nvidia_lobbyists |
| --- | --- | --- | --- | --- | --- | --- |
| 2025 Q1 | 7 | 2 | 5 | 2 | 14 | 7 |
| 2025 Q2 | 11 | 4 | 7 | 3 | 18 | 8 |
| 2025 Q3 | 11 | 4 | 7 | 3 | 14 | 31 |
| 2025 Q4 | 22 | 5 | 17 | 6 | 17 | 30 |
| 2026 Q1 | 37 | 7 | 30 | 9 | 18 | 30 |
| 2026 Q2 | 40 | 7 | 33 | 9 | 17 | 32 |
| 2026 Q3 | 42 | 9 | 33 | 9 | 22 | 29 |
