# Oregon’s tax break programs by year

Table `oregon-tax-break-totals` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One yearly Oregon list of property tax exemptions.

Note: Lists of Business Oregon for tax years 2019–20 to 2025–26. The sums are the state’s estimates and leave out fees paid to local governments. The two programs are separate lists. Rows of one program can be compared over years.

- Rows: 8
- CSV: [oregon-tax-break-totals.csv](oregon-tax-break-totals.csv)
- Key: `list_key`
- Shown on the site at: `#/analysis/data-center-tax-breaks`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| list_key | id | Key of the state’s list. |
| program | string | Standard or long-term rural. A law of 2026 (House Bill 4084) allows no new approval for a data center in the standard program until 90 days after the 2027 session of the legislature ends. A state school fee applies only to agreements signed since Sept. 24, 2023 (House Bill 2009). |
| tax_year | string | Tax year, July to June. |
| entries | integer | Entries in the list. |
| all_usd | usd | Property tax not charged, all entries. The list of 2025–26 holds an entry for Ascentec Engineering with $9.4 million on property worth $15.1 million, probably an error of the list. |
| data_center_entries | integer | Entries ruled data centers. |
| data_center_entries_with_tax | integer | Those with a sum above zero. The rest are planned or not reported. |
| data_center_usd | usd | Property tax not charged to data centers. |
| data_center_share | number | Their share of all_usd, from 0 to 1. |
| not_shown_entries | integer | Entries of tech companies or firms whose property the list does not describe. |
| not_shown_usd | usd | Property tax not charged to those. |
| list_url | url | The state’s list. |

## Rows

All 8 rows.

| list_key | program | tax_year | entries | all_usd | data_center_entries | data_center_entries_with_tax | data_center_usd | data_center_share | not_shown_entries | not_shown_usd | list_url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 5dh8-hbx4 | Standard | 2019–20 | 302 | 84344320.40 | 16 | 16 | 44834576.48 | 0.5316 | 3 | 3415773.00 | https://data.oregon.gov/d/5dh8-hbx4 |
| ia6i-5c9m | Standard | 2020–21 | 286 | 71818431.00 | 12 | 12 | 33551054.00 | 0.4672 | 4 | 3077536.00 | https://data.oregon.gov/d/ia6i-5c9m |
| rvwj-m6ev | Standard | 2021–22 | 287 | 63618265.00 | 8 | 8 | 18368959.00 | 0.2887 | 8 | 7426608.00 | https://data.oregon.gov/d/rvwj-m6ev |
| mc92-ucqf | Standard | 2022–23 | 278 | 61086690.00 | 8 | 7 | 7600769.00 | 0.1244 | 10 | 15245444.00 | https://data.oregon.gov/d/mc92-ucqf |
| ecbu-9t3b | Standard | 2023–24 | 265 | 60614980.00 | 6 | 5 | 7969738.00 | 0.1315 | 10 | 16268960.00 | https://data.oregon.gov/d/ecbu-9t3b |
| 9cc3-52ar | Standard | 2024–25 | 155 | 68275740.54 | 7 | 7 | 24416982.00 | 0.3576 | 11 | 21035215.00 | https://data.oregon.gov/d/9cc3-52ar |
| dw6g-iym3 | Standard | 2025–26 | 201 | 140768413.00 | 11 | 11 | 68184919.00 | 0.4844 | 15 | 27435127.00 | https://data.oregon.gov/d/dw6g-iym3 |
| re77-krua | Long-term rural | 2025–26 | 30 | 320033014.00 | 22 | 14 | 314097144.00 | 0.9815 | 0 | 0.00 | https://data.oregon.gov/d/re77-krua |
