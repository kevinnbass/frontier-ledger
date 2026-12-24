# Nvidia insider sales by year

Table `nvidia-insider-years` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One year of stock sales by Nvidia’s officers and directors.

Note: SEC forms filed Jan. 1, 2023 to Nov. 23, 2026. Sales only: gifts, shares kept for taxes and uses of options are not sales. An amended form that repeats a sale is not counted again. Shares are in today’s count, after the ten-for-one split of June 7, 2024. The columns on gifts, taxes and options are apart from the sales and never added to them.

- Rows: 4
- CSV: [nvidia-insider-years.csv](nvidia-insider-years.csv)
- Key: `year`
- Shown on the site at: `#/analysis/nvidia-insider-sales`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| year | id | Calendar year of the sale. |
| sellers | integer | People with a sale. |
| sale_days | integer | Days of sale, counted for each person. |
| chief_usd | usd | Sales by Jensen Huang. |
| others_usd | usd | Sales by all others. |
| dollars_usd | usd | Sales by all insiders in the year, before tax. |
| last_sale | date | Last day of sale in the year. |
| gift_lines | integer | Lines for gifts given. |
| gift_shares | integer | Shares in them, today’s count. |
| other_transfer_lines | integer | Lines for other transfers out without payment (code J). |
| other_transfer_shares | integer | Shares in them, today’s count. |
| tax_lines | integer | Lines for shares the company kept for taxes. |
| tax_shares | integer | Shares in them, today’s count. |
| tax_usd | usd | Their value on the form. |
| option_lines | integer | Lines for the use of stock options. |
| option_shares | integer | Shares in them, today’s count. |
| forms_read | integer | Insider forms filed in the year and read. |
| last_form_read | date | Filing day of the last one. |
| sale_forms_not_read | integer | Forms 4 or 5 on the SEC’s list that could not be opened. |
| last_form_listed | date | Filing day of the last form on the SEC’s list of Dec. 23, 2026. |

## Rows

All 4 rows.

| year | sellers | sale_days | chief_usd | others_usd | dollars_usd | last_sale | gift_lines | gift_shares | other_transfer_lines | other_transfer_shares | tax_lines | tax_shares | tax_usd | option_lines | option_shares | forms_read | last_form_read | sale_forms_not_read | last_form_listed |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 2023 | 12 | 47 | 110188526.50 | 351820839.53 | 462009366.03 | 2023-12-18 | 19 | 6959980 | 3 | 2719240 | 24 | 2629190 | 90648781.58 | 10 | 4750000 | 96 | 2023-12-20 | 0 | 2023-12-20 |
| 2024 | 14 | 106 | 712992027.69 | 1318751648.25 | 2031743675.94 | 2024-12-16 | 13 | 5240049 | 2 | 24000 | 24 | 2432600 | 255702272.30 | 0 | 0 | 119 | 2024-12-20 | 1 | 2024-12-20 |
| 2025 | 15 | 141 | 1048586164.83 | 1101007298.37 | 2149593463.20 | 2025-12-19 | 12 | 5181272 | 3 | 49489560 | 24 | 1415091 | 195214456.98 | 0 | 0 | 119 | 2025-12-22 | 0 | 2025-12-22 |
| 2026 | 8 | 27 | 0.00 | 1652408929.25 | 1652408929.25 | 2026-11-19 | 11 | 62608632 | 0 | 0 | 16 | 1074496 | 205273026.00 | 0 | 0 | 68 | 2026-11-23 | 13 | 2026-12-16 |
