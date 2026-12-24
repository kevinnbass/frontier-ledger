# Reid Hoffman’s political money by kind of recipient

Table `reid-hoffman-giving` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One kind of political recipient, with the money the public filings carry in Reid Hoffman’s name.

Note: The count keeps only filing lines that two separate counts agree on. The study rates some lines as probably, not certainly, Hoffman’s. The row marked Spent is campaign spending of Hoffman’s own and is not a gift.

- Rows: 10
- CSV: [reid-hoffman-giving.csv](reid-hoffman-giving.csv)
- Key: `kind`
- Shown on the site at: `#/analysis/reid-hoffman-giving`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| kind | string | Kind of recipient. |
| money | string | Given to a recipient, or spent by Hoffman directly. |
| gift_lines | integer | Filing lines above zero. |
| usd | usd | Net dollars after refunds. |
| democratic_usd | usd | Part on the Democratic side by the study’s rule. |
| republican_usd | usd | Part on the Republican side. |
| no_side_usd | usd | Part with no party side. |
| probable_usd | usd | Part of the total on lines the study rates as probably Hoffman’s, net of refunds. Most are Wisconsin state filings with no employer. Below zero where the lines so rated are refunds. |
| first_cycle | integer | First election cycle in the study, named by its last year. |
| last_cycle | integer | Last election cycle. |

## Rows

All 10 rows.

| kind | money | gift_lines | usd | democratic_usd | republican_usd | no_side_usd | probable_usd | first_cycle | last_cycle |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Super PACs | Given | 73 | 59806385.00 | 54131385.00 | 650000.00 | 5025000.00 | 2015385.00 | 2008 | 2026 |
| Hybrid PACs | Given | 77 | 36826623.86 | 36536623.86 | 250000.00 | 40000.00 | -26200.00 | 2008 | 2026 |
| State and local committees | Given | 233 | 32064034.97 | 28766005.56 | 23504.41 | 3274525.00 | 24799754.41 | 2008 | 2026 |
| Joint fundraising committees | Given | 75 | 6904171.62 | 6884171.62 | 20000.00 | 0.00 | -67181.00 | 2008 | 2026 |
| Groups that report to the IRS | Given | 31 | 5110399.00 | 1559999.00 | 0.00 | 3550400.00 | 5400.00 | 2008 | 2026 |
| Party committees | Given | 86 | 3341799.84 | 3306799.84 | 10000.00 | 25000.00 | 25000.00 | 2008 | 2026 |
| Federal candidates | Given | 423 | 1365648.00 | 1333848.00 | 13900.00 | 17900.00 | -22552.00 | 2008 | 2026 |
| Other federal committees | Given | 70 | 699950.00 | 199950.00 | 0.00 | 500000.00 | 0.00 | 2008 | 2026 |
| Other PACs | Given | 15 | 303400.00 | 292800.00 | 2900.00 | 7700.00 | -2700.00 | 2008 | 2026 |
| Own campaign spending | Spent | 8 | 4514212.00 | 4514212.00 | 0.00 | 0.00 | 0.00 | 2008 | 2026 |
