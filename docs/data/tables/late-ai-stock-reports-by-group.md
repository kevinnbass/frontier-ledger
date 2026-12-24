# Late trade reports by year and group

Table `late-ai-stock-reports-by-group` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One group of trades, such as a chamber, a year or a length of delay.

Note: Do not add groups of different kinds together.

- Rows: 13
- CSV: [late-ai-stock-reports-by-group.csv](late-ai-stock-reports-by-group.csv)
- Key: `row_key`
- Shown on the site at: `#/analysis/late-ai-stock-reports`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| row_key | id | Kind of group and name. |
| grouping | string | What the rows are grouped by: all trades, chamber, year of first report, delay, or shares. |
| name | string | Name of the group. Trades first reported before 2023 have no year row. |
| trades | integer | Trades in the group. |
| late_trades | integer | Of these, first reported more than 45 days after the trade. |
| late_share_pct | number | Percentage. The basis column says of what. |
| members | integer | Members with a trade in the group. |
| members_with_late | integer | Members with a late trade in the group. |
| trades_without | integer | Trades in the group without report 20035402, filed on Dec. 22, 2026, which holds the most late trades. |
| late_without | integer | Of these, late. |
| late_share_without_pct | number | Late trades as a percentage, without that report. |
| members_with_late_without | integer | Members with a late trade in the group, without that report. |
| cannot_be_told | integer | Trades for which the first report cannot be told. They are in trades and not in late_trades. |
| basis | string | What was counted. The two rows on shares count shares in electronic House reports, each trade at its first report, and leave out options, bonds, amended lines whose first report lies before 2023, and scanned reports. |

## Rows

All 13 rows.

| row_key | grouping | name | trades | late_trades | late_share_pct | members | members_with_late | trades_without | late_without | late_share_without_pct | members_with_late_without | cannot_be_told | basis |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| All\|All trades | All | All trades | 5073 | 923 | 18.2 | 103 | 40 | 4532 | 399 | 8.8 | 39 | 18 | All reports read |
| Chamber\|House | Chamber | House | 4781 | 879 | 18.4 | 86 | 37 | 4240 | 355 | 8.4 | 36 | 4 | All reports read |
| Chamber\|Senate | Chamber | Senate | 292 | 44 | 15.1 | 17 | 3 | 292 | 44 | 15.1 | 3 | 14 | All reports read |
| Year of first report\|2023 | Year of first report | 2023 | 841 | 27 | 3.2 | 38 | 10 | 841 | 27 | 3.2 | 10 | 0 | All reports read |
| Year of first report\|2024 | Year of first report | 2024 | 843 | 61 | 7.2 | 31 | 7 | 843 | 61 | 7.2 | 7 | 4 | All reports read |
| Year of first report\|2025 | Year of first report | 2025 | 1629 | 159 | 9.8 | 53 | 11 | 1629 | 159 | 9.8 | 11 | 0 | All reports read |
| Year of first report\|2026 | Year of first report | 2026 | 1754 | 676 | 38.5 | 58 | 15 | 1213 | 152 | 12.5 | 14 | 14 | All reports read |
| Delay\|46 to 90 days | Delay | 46 to 90 days | 102 | 102 | 11.1 | 18 | 18 | 84 | 84 | 21.1 | 17 | 0 | Share is of all late trades |
| Delay\|91 to 180 days | Delay | 91 to 180 days | 165 | 165 | 17.9 | 15 | 15 | 86 | 86 | 21.6 | 14 | 0 | Share is of all late trades |
| Delay\|181 to 365 days | Delay | 181 to 365 days | 227 | 227 | 24.6 | 20 | 20 | 139 | 139 | 34.8 | 19 | 0 | Share is of all late trades |
| Delay\|More than 365 days | Delay | More than 365 days | 429 | 429 | 46.5 | 19 | 19 | 90 | 90 | 22.6 | 18 | 0 | Share is of all late trades |
| Shares\|listed | Shares | AI and chip companies on the list | 2606 | 830 | 31.8 | 76 | 31 | 2065 | 306 | 14.8 | 30 | 0 | Shares in electronic House reports only |
| Shares\|other | Shares | All other shares | 15619 | 4372 | 28.0 | 123 | 60 | 13148 | 1940 | 14.8 | 59 | 0 | Shares in electronic House reports only |
