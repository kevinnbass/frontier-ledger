# What AI contracts buy

Table `ai-contracts-what-is-bought` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One answer to the question what the contracts buy, for one group of contracts read by hand.

Note: The two groups overlap: some contracts of the random sample belong to the ten largest sellers.

- Rows: 8
- CSV: [ai-contracts-what-is-bought.csv](ai-contracts-what-is-bought.csv)
- Key: `result_id`
- Shown on the site at: `#/analysis/who-sells-ai-to-the-government`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| result_id | id | Group and answer. |
| read_group | string | Group of contracts read. |
| bought | string | What is bought. |
| awards | integer | Contracts with this answer. |
| of | integer | Contracts read in the group. |
| four_years_usd | usd | Net obligations in fiscal 2023 to 2026. |

## Rows

All 8 rows.

| result_id | read_group | bought | awards | of | four_years_usd |
| --- | --- | --- | --- | --- | --- |
| ten/1 | Ten largest sellers | AI itself | 14 | 31 | 258550986.30 |
| ten/2 | Ten largest sellers | AI together with other work | 7 | 31 | 148739783.59 |
| ten/3 | Ten largest sellers | Support, training, data or equipment for AI | 9 | 31 | 95017699.89 |
| ten/4 | Ten largest sellers | AI only as a name or a target | 1 | 31 | 36709970.00 |
| random/1 | Random sample of all awards | AI itself | 36 | 60 | 47717739.67 |
| random/2 | Random sample of all awards | AI together with other work | 3 | 60 | 3525065.00 |
| random/3 | Random sample of all awards | Support, training, data or equipment for AI | 18 | 60 | 5186393.21 |
| random/4 | Random sample of all awards | AI only as a name or a target | 3 | 60 | 1170011.80 |
