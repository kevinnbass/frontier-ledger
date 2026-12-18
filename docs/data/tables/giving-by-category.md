# Giving by category

Table `giving-by-category` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One category of recipient, with federal gifts from people who name Anthropic as employer from 2025 on, each gift once, refunded money out.

Note: People can give in several categories, so the givers column must not be added across rows. The Members of Congress row is not the contribution ledger's employee series: the two have different dates and rules.

- Rows: 9
- CSV: [giving-by-category.csv](giving-by-category.csv)
- Key: `category_key`
- Shown on the site at: no page of its own (a study table used inside analysis pages)
- All tables: [llms.txt](../../llms.txt). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| category_key | id | Short key of the giving category. |
| category | string | Name of the category of recipient, such as Members of Congress or party committees. |
| record_donors_usd | usd | Federal gifts in this category by the record's donors, people who name Anthropic as employer on the line, each gift once, refunded money out. |
| outside_the_record_usd | usd | Federal gifts in this category by people outside the record who name Anthropic as employer, refunded money out. |
| first_filed_nov29_to_dec9_2026_usd | usd | Gifts in this category first filed in reports received Nov. 29 to Dec. 9, 2026. |
| together_usd | usd | The three amounts above added together for this category. |
| givers | integer | Number of people whose net gifts in this category, 2025 on, across all three parts (record donors, outside the record, first filed Nov. 29 to Dec. 9, 2026), are above zero. |
| lines | integer | Number of filing lines in this category, 2025 on, that name Anthropic as employer, across all three parts; refund lines are not counted. |
| refunds_taken_out_usd | usd | Refunded money taken out of this category, as a negative amount. |
| basis | string | The counting rule in words: names Anthropic as employer on the line, refunded money out. |
| dated_from | date | Earliest gift date counted (2025-01-01). |
| filings_received_to | date | Last date of filings received that the table counts. |

## Rows

All 9 rows.

| category_key | category | record_donors_usd | outside_the_record_usd | first_filed_nov29_to_dec9_2026_usd | together_usd | givers | lines | refunds_taken_out_usd | basis | dated_from | filings_received_to |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| members | Members of Congress | 7112312.98 | 6250.00 | 312200.00 | 7430762.98 | 94 | 1345 | -13000.00 | names Anthropic as employer on the line; refunded money out | 2025-01-01 | 2026-12-09 |
| candidates | Candidates not in Congress | 1509925.66 | 120791.00 | 703575.00 | 2334291.66 | 131 | 829 | -119000.00 | names Anthropic as employer on the line; refunded money out | 2025-01-01 | 2026-12-09 |
| party | Party committees | 872406.00 | 2000.00 | 60100.00 | 934506.00 | 22 | 74 | 0.00 | names Anthropic as employer on the line; refunded money out | 2025-01-01 | 2026-12-09 |
| joint_other | Joint fundraising committees not tied to one member | 360989.00 | 38500.00 | 72800.00 | 472289.00 | 28 | 47 | -47800.00 | names Anthropic as employer on the line; refunded money out | 2025-01-01 | 2026-12-09 |
| company_pac | AnthroPAC | 197727.00 | 217938.61 | 11156.97 | 426822.58 | 166 | 579 | 0.00 | names Anthropic as employer on the line; refunded money out | 2025-01-01 | 2026-12-09 |
| other_pacs | Other PACs | 357241.68 | 8850.00 | 22920.02 | 389011.70 | 32 | 90 | 0.00 | names Anthropic as employer on the line; refunded money out | 2025-01-01 | 2026-12-09 |
| super_hybrid | Super PACs and hybrid PACs | 3868900.00 | 1541300.00 | 64850.00 | 5475050.00 | 25 | 45 | 0.00 | names Anthropic as employer on the line; refunded money out | 2025-01-01 | 2026-12-09 |
| members_other_lines | Members’ committees, five conduit lines the study’s count does not hold | 19000.00 | 0.00 | 0.00 | 19000.00 | 4 | 5 | 0.00 | names Anthropic as employer on the line; refunded money out | 2025-01-01 | 2026-12-09 |
| other | Gifts to the conduit ActBlue itself | 0.00 | 450.00 | 183.00 | 633.00 | 6 | 9 | 0.00 | names Anthropic as employer on the line; refunded money out | 2025-01-01 | 2026-12-09 |
