# Labor board cases by year

Table `labor-board-by-year` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One year of the board’s list, all employers and the companies on the list of 33.

Note: 2026 ends with Dec. 23. Only 17 of the 33 companies have a charge.

- Rows: 4
- CSV: [labor-board-by-year.csv](labor-board-by-year.csv)
- Key: `year`
- Shown on the site at: `#/analysis/ai-companies-at-the-labor-board`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| year | id | Year the case was filed. |
| first_day | date | First day read. |
| last_day | date | Last day read; for 2026 the last day with a case on the list. |
| cases_all | integer | All cases on the board’s list: charges and petitions, all employers and unions. |
| charges_all | integer | Charges against employers with CA in the case number, all employers. The few charges over agreements to boycott another firm (CE), which can be against a union or an employer, are not in it. |
| charges_33 | integer | Charges against companies on the list of 33 under their own names. Only 17 of the 33 have any. |

## Rows

All 4 rows.

| year | first_day | last_day | cases_all | charges_all | charges_33 |
| --- | --- | --- | --- | --- | --- |
| 2023 | 2023-01-01 | 2023-12-31 | 23077 | 16615 | 250 |
| 2024 | 2024-01-01 | 2024-12-31 | 24626 | 17404 | 251 |
| 2025 | 2025-01-01 | 2025-12-31 | 20563 | 13761 | 126 |
| 2026 | 2026-01-01 | 2026-12-23 | 23571 | 15612 | 148 |
