# AI stock trades by committee

Table `ai-stock-trades-by-committee` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One committee that handles AI or chips, or a group of members.

Note: Do not add the committees: many members sit on more than one. No link between a trade and an act of a committee is stated.

- Rows: 18
- CSV: [ai-stock-trades-by-committee.csv](ai-stock-trades-by-committee.csv)
- Key: `group_key`
- Shown on the site at: `#/analysis/ai-stock-trades-by-committee`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| group_key | id | Committee code used by the public list of committee members, or the name of a group. |
| name | string | Committee or group of members. |
| kind | string | Committee, any of several committees, or none. |
| members | integer | Members on this site’s roster of Nov. 26, 2026 who sat on it at any time since Jan. 3, 2023. For none: who never did. |
| members_with_trade | integer | Of these, members with at least one reported trade dated on any day in office since Jan. 3, 2023. The rule is the same for every row. |
| share_pct | number | Members with a trade as a percentage of members. |
| members_with_trade_on_seat | integer | Of these, members with a trade dated on a day they held the seat. For none: as members_with_trade. |
| trades | integer | Reported trades dated on days the member held the seat. For none: on any day in office since Jan. 3, 2023. |
| all_trades_since_2023 | integer | All reported trades of these members in listed companies dated from Jan. 3, 2023, also those before or after the seat. The rule is the same for every row. |
| most_trades_member | string | Member with the most of these trades. |
| most_trades | integer | That member’s trades. |
| trades_of_top_three | integer | Trades of the three members with the most. |

## Rows

All 18 rows.

| group_key | name | kind | members | members_with_trade | share_pct | members_with_trade_on_seat | trades | all_trades_since_2023 | most_trades_member | most_trades | trades_of_top_three |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| HSIF | House Energy and Commerce | committee | 58 | 13 | 22.4 | 11 | 140 | 190 | Michael A. Rulli | 28 | 70 |
| HSSY | House Science, Space, and Technology | committee | 57 | 10 | 17.5 | 10 | 59 | 77 | Scott Franklin | 24 | 41 |
| HSFA | House Foreign Affairs | committee | 59 | 16 | 27.1 | 16 | 937 | 942 | Michael T. McCaul | 535 | 682 |
| HSAS | House Armed Services | committee | 71 | 12 | 16.9 | 10 | 1624 | 1746 | Ro Khanna | 1372 | 1554 |
| HLIG | House Intelligence | committee | 27 | 3 | 11.1 | 3 | 379 | 379 | Josh Gottheimer | 371 | 379 |
| HSBA | House Financial Services | committee | 56 | 15 | 26.8 | 15 | 830 | 855 | Josh Gottheimer | 371 | 681 |
| HSZS | House Select Committee on China | committee | 28 | 6 | 21.4 | 4 | 1430 | 1472 | Ro Khanna | 1372 | 1424 |
| SSCM | Senate Commerce, Science, and Transportation | committee | 30 | 7 | 23.3 | 6 | 64 | 87 | Shelley Moore Capito | 39 | 53 |
| SSBK | Senate Banking, Housing, and Urban Affairs | committee | 27 | 4 | 14.8 | 2 | 13 | 21 | Katie Boyd Britt | 12 | 13 |
| SSFR | Senate Foreign Relations | committee | 25 | 3 | 12.0 | 2 | 3 | 26 | Cory A. Booker | 2 | 3 |
| SSAS | Senate Armed Services | committee | 27 | 5 | 18.5 | 4 | 77 | 104 | Tommy Tuberville | 59 | 76 |
| SLIN | Senate Intelligence | committee | 22 | 2 | 9.1 | 2 | 16 | 16 | Angus S. King, Jr. | 10 | 16 |
| any-house | Any of the seven House committees | any | 264 | 55 | 20.8 | 50 | 3496 | 3540 | Ro Khanna | 1372 | 2278 |
| any-senate | Any of the five Senate committees | any | 81 | 14 | 17.3 | 11 | 148 | 199 | Tommy Tuberville | 59 | 110 |
| any | Any of the twelve committees | any | 339 | 68 | 20.1 | 61 | 3644 | 3716 | Ro Khanna | 1372 | 2278 |
| none | None of the twelve | none | 194 | 32 | 16.5 | 32 | 1190 | 1190 | Lucy McBath | 478 | 658 |
| none-house | None of the twelve, now in the House | none | 175 | 29 | 16.6 | 29 | 1082 | 1082 | Lucy McBath | 478 | 658 |
| none-senate | None of the twelve, now in the Senate | none | 19 | 3 | 15.8 | 3 | 108 | 108 | John Boozman | 53 | 108 |
