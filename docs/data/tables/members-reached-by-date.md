# Members reached by date

Table `members-reached-by-date` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One year end or the last gift date, with net personal gifts to committees linked to members.

Note: The gifts study groups donors by employer. Individual lines can have a different or blank entry. The ledger keeps first reports for the gifts in first-filed-then-amended. The last row includes the eight entries this site added to contributions on Dec. 27, 2026. Joint funds can route money to others. See owned_usd in contributions for amounts reported by members’ own committees. The roster is fixed and the last year partial.

- Rows: 5
- CSV: [members-reached-by-date.csv](members-reached-by-date.csv)
- Key: `as_of`
- Shown on the site at: `#/analysis/members-reached`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| as_of | date | Cut-off date: Dec. 31 of each year on file, and the last gift date in the ledger. Key. |
| label | string | What the cut-off is: end of a year, or the last gift date on file. |
| members_net_positive | integer | Members on the roster of Nov. 26, 2026, whose linked committees have positive net personal gifts on the Employees line through this date. |
| members_any_gift_line | integer | Members with at least one positive Employees entry at a linked committee through this date. |
| usd_to_date | usd | Net dollars on the Employees line at linked committees through this date. |
| usd_in_year | usd | Net dollars on the Employees line at linked committees since the start of the calendar year. |
| lines_to_date | integer | Number of entries, including adjustments, through this date. A payment may have multiple entries. |

## Rows

All 5 rows.

| as_of | label | members_net_positive | members_any_gift_line | usd_to_date | usd_in_year | lines_to_date |
| --- | --- | --- | --- | --- | --- | --- |
| 2022-12-31 | end of 2022 | 2 | 2 | 3900.00 | 3900.00 | 2 |
| 2023-12-31 | end of 2023 | 3 | 3 | 4150.00 | 250.00 | 3 |
| 2024-12-31 | end of 2024 | 16 | 16 | 22535.00 | 18385.00 | 23 |
| 2025-12-31 | end of 2025 | 66 | 66 | 514131.12 | 491596.12 | 172 |
| 2026-11-22 | last gift date on file | 218 | 218 | 7453215.29 | 6939084.17 | 1372 |
