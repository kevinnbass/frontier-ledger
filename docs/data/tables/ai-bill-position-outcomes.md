# What became of the bills

Table `ai-bill-position-outcomes` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One group and side, with the bills that became law.

Note: A comparison with all bills on which a position is on record. It shows no cause.

- Rows: 30
- CSV: [ai-bill-position-outcomes.csv](ai-bill-position-outcomes.csv)
- Key: `row_key`
- Shown on the site at: `#/analysis/who-opposes-state-ai-bills`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| organization | ai-bill-position-counts | organization | 30 | 0 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| row_key | id | Key of the row: the group’s name and the side it took. |
| organization | string | Trade group, union or other group, under one name. |
| side | string | Opposed or supported, with or without conditions. |
| bills | integer | State AI bills on which the group’s latest statement is on that side. |
| became_law | integer | Of these, bills that became law with an AI part in the final text. |
| expected | number | How many would have, had they fared like all bills with a stated position in the same states and years. |

## Rows

All 30 rows.

| row_key | organization | side | bills | became_law | expected |
| --- | --- | --- | --- | --- | --- |
| TechNet\|Opposed | TechNet | Opposed | 108 | 29 | 36.5 |
| Chamber of Progress\|Opposed | Chamber of Progress | Opposed | 70 | 14 | 20.5 |
| Computer & Communications Industry Association\|Opposed | Computer & Communications Industry Association | Opposed | 63 | 20 | 22.2 |
| California Chamber of Commerce\|Opposed | California Chamber of Commerce | Opposed | 60 | 20 | 24.1 |
| Civil Justice Association of California\|Opposed | Civil Justice Association of California | Opposed | 26 | 8 | 10.5 |
| American Property Casualty Insurance Association\|Opposed | American Property Casualty Insurance Association | Opposed | 25 | 6 | 8.2 |
| Association of National Advertisers\|Opposed | Association of National Advertisers | Opposed | 25 | 2 | 6.7 |
| NetChoice\|Opposed | NetChoice | Opposed | 24 | 7 | 8.0 |
| California Retailers Association\|Opposed | California Retailers Association | Opposed | 21 | 5 | 8.4 |
| Insights Association\|Opposed | Insights Association | Opposed | 21 | 8 | 8.4 |
| National Association of Mutual Insurance Companies\|Opposed | National Association of Mutual Insurance Companies | Opposed | 20 | 4 | 6.5 |
| Software & Information Industry Association\|Opposed | Software & Information Industry Association | Opposed | 20 | 4 | 7.2 |
| Oakland Privacy\|Supported | Oakland Privacy | Supported | 50 | 23 | 20.2 |
| Transparency Coalition\|Supported | Transparency Coalition | Supported | 43 | 19 | 14.4 |
| California Federation of Labor Unions\|Supported | California Federation of Labor Unions | Supported | 40 | 17 | 15.8 |
| TechEquity Action\|Supported | TechEquity Action | Supported | 40 | 19 | 16.1 |
| Public Citizen\|Supported | Public Citizen | Supported | 34 | 17 | 12.7 |
| TechNet\|Supported | TechNet | Supported | 33 | 18 | 13.4 |
| CFT, a teachers’ union in California\|Supported | CFT, a teachers’ union in California | Supported | 31 | 14 | 12.5 |
| California Initiative for Technology and Democracy\|Supported | California Initiative for Technology and Democracy | Supported | 29 | 16 | 11.9 |
| Maryland Legislative Coalition\|Supported | Maryland Legislative Coalition | Supported | 28 | 6 | 6.0 |
| SEIU California\|Supported | SEIU California | Supported | 28 | 10 | 11.2 |
| AARP\|Supported | AARP | Supported | 27 | 9 | 8.6 |
| Consumer Reports\|Supported | Consumer Reports | Supported | 27 | 6 | 7.9 |
| Electronic Privacy Information Center\|Supported | Electronic Privacy Information Center | Supported | 24 | 3 | 6.5 |
| California School Employees Association\|Supported | California School Employees Association | Supported | 23 | 6 | 9.2 |
| New York State AFL-CIO\|Supported | New York State AFL-CIO | Supported | 22 | 7 | 4.5 |
| SAG-AFTRA\|Supported | SAG-AFTRA | Supported | 21 | 7 | 6.5 |
| California Nurses Association\|Supported | California Nurses Association | Supported | 20 | 9 | 8.0 |
| Common Sense Media\|Supported | Common Sense Media | Supported | 20 | 9 | 6.7 |
