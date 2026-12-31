# Vetoed AI bills and AI laws by state

Table `ai-bill-vetoes-by-state` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One place, or a group of places, with its vetoed bills on AI and its laws with a part on AI.

Note: ai_laws follows the rule of state-ai-laws and has the same total. A bill whose veto was overridden is in both counts. Add only rows of group State and the row no-veto; one-veto repeats places.

- Rows: 18
- CSV: [ai-bill-vetoes-by-state.csv](ai-bill-vetoes-by-state.csv)
- Key: `row_key`
- Shown on the site at: `#/analysis/ai-bills-governors-vetoed`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| row_key | id | Key of the place or group. |
| group | string | All, State or Group. |
| name | string | Name of the place or group. |
| governors | string | Governors who vetoed the counted bills. Blank for groups. |
| vetoes | integer | Vetoed bills on this list. |
| ai_laws | integer | Laws counted here, some on earlier wording or a title. |
| overridden | integer | Of the vetoes, those that were overridden. |
| first_day | date | Day of the first counted veto. |
| last_day | date | Day of the last counted veto. |

## Rows

All 18 rows.

| row_key | group | name | governors | vetoes | ai_laws | overridden | first_day | last_day |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| all | All | All places |  | 37 | 441 | 2 | 2019-10-02 | 2026-12-19 |
| california | State | California | Gavin Newsom | 11 | 66 | 0 | 2019-10-02 | 2026-09-30 |
| arizona | State | Arizona | Katie Hobbs | 6 | 8 | 0 | 2023-04-18 | 2026-06-19 |
| new-york | State | New York | Kathy Hochul | 4 | 20 | 0 | 2023-11-17 | 2026-12-19 |
| virginia | State | Virginia | Glenn Youngkin | 3 | 14 | 0 | 2025-03-24 | 2025-03-25 |
| maryland | State | Maryland | Wes Moore | 2 | 29 | 2 | 2025-05-16 | 2025-05-16 |
| puerto-rico | State | Puerto Rico | Jenniffer González-Colón | 2 | 4 | 0 | 2026-03-12 | 2026-06-02 |
| colorado | State | Colorado | Jared Polis | 1 | 13 | 0 | 2026-06-02 | 2026-06-02 |
| florida | State | Florida | Ron DeSantis | 1 | 8 | 0 | 2025-06-27 | 2025-06-27 |
| louisiana | State | Louisiana | Jeff Landry | 1 | 12 | 0 | 2024-06-20 | 2024-06-20 |
| nevada | State | Nevada | Joe Lombardo | 1 | 5 | 0 | 2025-06-10 | 2025-06-10 |
| new-mexico | State | New Mexico | Michelle Lujan Grisham | 1 | 3 | 0 | 2025-04-11 | 2025-04-11 |
| texas | State | Texas | Greg Abbott | 1 | 17 | 0 | 2025-06-22 | 2025-06-22 |
| washington | State | Washington | Jay Inslee | 1 | 9 | 0 | 2021-05-18 | 2021-05-18 |
| west-virginia | State | West Virginia | Jim Justice | 1 | 5 | 0 | 2024-03-27 | 2024-03-27 |
| wisconsin | State | Wisconsin | Tony Evers | 1 | 4 | 0 | 2026-03-20 | 2026-03-20 |
| one-veto | Group | States with one veto each |  | 9 | 76 | 0 | 2021-05-18 | 2026-06-02 |
| no-veto | Group | Places with no such veto found |  | 0 | 224 | 0 |  |  |
