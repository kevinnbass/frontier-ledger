# House shortcut votes by party

Table `house-shortcut-votes-by-party` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One party’s yes and no votes in House votes that used the two-thirds shortcut, on all subjects or on AI and chip export bills, over all days or in one period.

Note: The shortcut is a motion to suspend the rules. The rows on all subjects end on June 11, 2026, and hold six of the seven AI and chip export votes. The rows by period hold the same six, so the two periods add up to one vote less than the seven. Do not add a period to the rows on all days. A member is counted once in every vote. Everybody includes independents.

- Rows: 18
- CSV: [house-shortcut-votes-by-party.csv](house-shortcut-votes-by-party.csv)
- Key: `row_id`
- Shown on the site at: `#/analysis/ai-votes-by-party`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| row_id | id | Short key of the row. |
| votes_on | string | All subjects, or AI and chip export bills only. |
| period | string | Days the row covers. The first six rows cover all days. The others split them at January 2023, when the House majority went from Democrats to Republicans. |
| party | string | Republicans, Democrats or everybody, by the party printed on the roll. |
| first_day | date | Day of the first vote counted in the period. |
| last_day | date | Day of the newest vote counted in the period. |
| recorded_votes | integer | Number of recorded votes. |
| yes | integer | Yes votes in all of them, added up. |
| no | integer | No votes in all of them, added up. |
| yes_pct | number | Percent of these yes and no votes that were yes, to one decimal. |
| no_pct | number | Percent of these yes and no votes that were no, to one decimal. |
| share_of_no_pct | number | Percent of all no votes that came from this party, to one decimal. |

## Rows

All 18 rows.

| row_id | votes_on | period | party | first_day | last_day | recorded_votes | yes | no | yes_pct | no_pct | share_of_no_pct |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| all-republican | All subjects | Oct. 25, 2021 to June 11, 2026 | Republicans | 2021-10-25 | 2026-06-11 | 678 | 124119 | 15282 | 89.0 | 11.0 | 78.5 |
| all-democratic | All subjects | Oct. 25, 2021 to June 11, 2026 | Democrats | 2021-10-25 | 2026-06-11 | 678 | 136259 | 4176 | 97.0 | 3.0 | 21.5 |
| all-everybody | All subjects | Oct. 25, 2021 to June 11, 2026 | Everybody | 2021-10-25 | 2026-06-11 | 678 | 260405 | 19459 | 93.0 | 7.0 | 100.0 |
| ai-republican | AI and chip export bills | Oct. 25, 2021 to Dec. 21, 2026 | Republicans | 2021-10-25 | 2026-12-21 | 7 | 1258 | 115 | 91.6 | 8.4 | 94.3 |
| ai-democratic | AI and chip export bills | Oct. 25, 2021 to Dec. 21, 2026 | Democrats | 2021-10-25 | 2026-12-21 | 7 | 1375 | 7 | 99.5 | 0.5 | 5.7 |
| ai-everybody | AI and chip export bills | Oct. 25, 2021 to Dec. 21, 2026 | Everybody | 2021-10-25 | 2026-12-21 | 7 | 2633 | 122 | 95.6 | 4.4 | 100.0 |
| all-republican-2021-2022 | All subjects | Oct. 25, 2021 to Dec. 31, 2022 | Republicans | 2021-10-25 | 2022-12-22 | 308 | 53458 | 9404 | 85.0 | 15.0 | 95.6 |
| all-democratic-2021-2022 | All subjects | Oct. 25, 2021 to Dec. 31, 2022 | Democrats | 2021-10-25 | 2022-12-22 | 308 | 66074 | 435 | 99.3 | 0.7 | 4.4 |
| all-everybody-2021-2022 | All subjects | Oct. 25, 2021 to Dec. 31, 2022 | Everybody | 2021-10-25 | 2022-12-22 | 308 | 119532 | 9839 | 92.4 | 7.6 | 100.0 |
| ai-republican-2021-2022 | AI and chip export bills | Oct. 25, 2021 to Dec. 31, 2022 | Republicans | 2021-10-25 | 2022-09-29 | 2 | 361 | 48 | 88.3 | 11.7 | 100.0 |
| ai-democratic-2021-2022 | AI and chip export bills | Oct. 25, 2021 to Dec. 31, 2022 | Democrats | 2021-10-25 | 2022-09-29 | 2 | 432 | 0 | 100.0 | 0.0 | 0.0 |
| ai-everybody-2021-2022 | AI and chip export bills | Oct. 25, 2021 to Dec. 31, 2022 | Everybody | 2021-10-25 | 2022-09-29 | 2 | 793 | 48 | 94.3 | 5.7 | 100.0 |
| all-republican-2023-2026 | All subjects | Jan. 1, 2023 to June 11, 2026 | Republicans | 2023-01-24 | 2026-06-11 | 370 | 70661 | 5878 | 92.3 | 7.7 | 61.1 |
| all-democratic-2023-2026 | All subjects | Jan. 1, 2023 to June 11, 2026 | Democrats | 2023-01-24 | 2026-06-11 | 370 | 70185 | 3741 | 94.9 | 5.1 | 38.9 |
| all-everybody-2023-2026 | All subjects | Jan. 1, 2023 to June 11, 2026 | Everybody | 2023-01-24 | 2026-06-11 | 370 | 140873 | 9620 | 93.6 | 6.4 | 100.0 |
| ai-republican-2023-2026 | AI and chip export bills | Jan. 1, 2023 to June 11, 2026 | Republicans | 2025-04-28 | 2026-01-20 | 4 | 731 | 67 | 91.6 | 8.4 | 90.5 |
| ai-democratic-2023-2026 | AI and chip export bills | Jan. 1, 2023 to June 11, 2026 | Democrats | 2025-04-28 | 2026-01-20 | 4 | 778 | 7 | 99.1 | 0.9 | 9.5 |
| ai-everybody-2023-2026 | AI and chip export bills | Jan. 1, 2023 to June 11, 2026 | Everybody | 2025-04-28 | 2026-01-20 | 4 | 1509 | 74 | 95.3 | 4.7 | 100.0 |
