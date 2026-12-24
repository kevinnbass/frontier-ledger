# What became of the bills

Table `ai-bill-position-outcomes` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One group and side, with the bills that became law.

Note: A comparison with all bills on which a position is on record. It shows no cause.

- Rows: 26
- CSV: [ai-bill-position-outcomes.csv](ai-bill-position-outcomes.csv)
- Key: `row_key`
- Shown on the site at: `#/analysis/who-opposes-state-ai-bills`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| organization | ai-bill-position-counts | organization | 26 | 0 |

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

All 26 rows.

| row_key | organization | side | bills | became_law | expected |
| --- | --- | --- | --- | --- | --- |
| TechNet\|Opposed | TechNet | Opposed | 92 | 26 | 31.5 |
| Computer & Communications Industry Association\|Opposed | Computer & Communications Industry Association | Opposed | 61 | 21 | 22.0 |
| California Chamber of Commerce\|Opposed | California Chamber of Commerce | Opposed | 60 | 22 | 24.4 |
| Chamber of Progress\|Opposed | Chamber of Progress | Opposed | 60 | 16 | 18.4 |
| Civil Justice Association of California\|Opposed | Civil Justice Association of California | Opposed | 26 | 9 | 10.7 |
| American Property Casualty Insurance Association\|Opposed | American Property Casualty Insurance Association | Opposed | 23 | 6 | 7.1 |
| California Retailers Association\|Opposed | California Retailers Association | Opposed | 21 | 6 | 8.5 |
| Insights Association\|Opposed | Insights Association | Opposed | 21 | 9 | 8.4 |
| Association of National Advertisers\|Opposed | Association of National Advertisers | Opposed | 20 | 4 | 6.2 |
| National Association of Mutual Insurance Companies\|Opposed | National Association of Mutual Insurance Companies | Opposed | 20 | 5 | 6.4 |
| Oakland Privacy\|Supported | Oakland Privacy | Supported | 49 | 23 | 19.9 |
| TechEquity Action\|Supported | TechEquity Action | Supported | 40 | 21 | 16.7 |
| Transparency Coalition\|Supported | Transparency Coalition | Supported | 39 | 18 | 13.8 |
| California Federation of Labor Unions\|Supported | California Federation of Labor Unions | Supported | 38 | 18 | 15.7 |
| CFT, a teachers’ union in California\|Supported | CFT, a teachers’ union in California | Supported | 31 | 14 | 12.8 |
| TechNet\|Supported | TechNet | Supported | 30 | 16 | 11.8 |
| SEIU California\|Supported | SEIU California | Supported | 28 | 11 | 11.3 |
| AARP\|Supported | AARP | Supported | 27 | 10 | 8.9 |
| California Initiative for Technology and Democracy\|Supported | California Initiative for Technology and Democracy | Supported | 27 | 14 | 11.4 |
| California School Employees Association\|Supported | California School Employees Association | Supported | 23 | 7 | 9.4 |
| Maryland Legislative Coalition\|Supported | Maryland Legislative Coalition | Supported | 23 | 6 | 6.5 |
| Public Citizen\|Supported | Public Citizen | Supported | 23 | 9 | 8.0 |
| Consumer Reports\|Supported | Consumer Reports | Supported | 22 | 8 | 7.3 |
| New York State AFL-CIO\|Supported | New York State AFL-CIO | Supported | 22 | 7 | 7.4 |
| California Nurses Association\|Supported | California Nurses Association | Supported | 20 | 10 | 8.3 |
| Electronic Privacy Information Center\|Supported | Electronic Privacy Information Center | Supported | 20 | 4 | 5.7 |
