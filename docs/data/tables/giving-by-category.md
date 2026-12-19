# Giving by category

Table `giving-by-category` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One category of recipient, with federal gifts from people who name Anthropic as employer from 2025 on, each gift once, refunded money out.

Note: The givers column counts names as filed, an upper bound on people; a name can give in several categories, so the column must not be added across rows. The Members of Congress row is not the contribution ledger's employee series: the two have different dates and rules. A gift is placed by what the committee was on the date of the gift (section 20, Dec. 19, 2026): two committees that were candidates' campaign committees then and hybrid PACs later count in the row Candidates not in Congress (category_key candidates).

- Rows: 10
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
| category | string | Name of the category of recipient, such as Members of Congress or party committees. A committee is placed by what it was on the date of the gift, not by what the FEC's committee list calls it now (section 20 of the study's ruling, Dec. 19, 2026). |
| record_donors_usd | usd | Federal gifts in this category by the record's donors, people who name Anthropic as employer on the line, each gift once, refunded money out. |
| outside_the_record_usd | usd | Federal gifts in this category by people outside the record who name Anthropic as employer, refunded money out; the reconciliation of Dec. 18, 2026 is in its own column. |
| first_filed_nov29_to_dec9_2026_usd | usd | Gifts in this category first filed in reports received Nov. 29 to Dec. 9, 2026. |
| found_by_reconciliation_dec18_2026_usd | usd | What the study's reconciliation of Dec. 18, 2026 with a count made by one method found in this category: lines naming Anthropic its tables did not hold, less refunds of those gifts, plus the cents of filed amounts its tables held in whole dollars. |
| together_usd | usd | The four amounts above added together for this category (record donors, outside the record, first filed Nov. 29 to Dec. 9, 2026, found by the reconciliation of Dec. 18, 2026). |
| givers | integer | Number of names as filed whose net gifts in this category, 2025 on, across all four parts (record donors, outside the record, first filed Nov. 29 to Dec. 9, 2026, found by the reconciliation of Dec. 18, 2026), are above zero. Names as filed, not people: an upper bound on the people, since one person filed two ways counts twice. |
| lines | integer | Number of filing lines in this category, 2025 on, that name Anthropic as employer, across all four parts; refund lines and lines of cents are not counted. |
| refunds_taken_out_usd | usd | Refunded money taken out of this category, as a negative amount. |
| basis | string | The counting rule in words: names Anthropic as employer on the line, refunded money out. |
| dated_from | date | Earliest gift date counted (2025-01-01). |
| filings_received_to | date | Last date of filings received that the table counts. |

## Rows

All 10 rows.

| category_key | category | record_donors_usd | outside_the_record_usd | first_filed_nov29_to_dec9_2026_usd | found_by_reconciliation_dec18_2026_usd | together_usd | givers | lines | refunds_taken_out_usd | basis | dated_from | filings_received_to |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| members | Members of Congress | 7112312.98 | 6250.00 | 312200.00 | 667.42 | 7431430.40 | 96 | 1352 | -13500.00 | names Anthropic as employer on the line; refunded money out | 2025-01-01 | 2026-12-09 |
| candidates | Candidates not in Congress | 1519912.84 | 124291.00 | 703575.00 | 35129.68 | 2382908.52 | 178 | 938 | -122500.00 | names Anthropic as employer on the line; refunded money out | 2025-01-01 | 2026-12-09 |
| party | Party committees | 872406.00 | 2000.00 | 60100.00 | 613.11 | 935119.11 | 25 | 89 | 0.00 | names Anthropic as employer on the line; refunded money out | 2025-01-01 | 2026-12-09 |
| joint_other | Joint fundraising committees not tied to one member | 360989.00 | 38500.00 | 72800.00 | 128.55 | 472417.55 | 31 | 50 | -47800.00 | names Anthropic as employer on the line; refunded money out | 2025-01-01 | 2026-12-09 |
| company_pac | AnthroPAC | 197727.00 | 217938.61 | 11156.97 | 37.75 | 426860.33 | 166 | 579 | 0.00 | names Anthropic as employer on the line; refunded money out | 2025-01-01 | 2026-12-09 |
| other_pacs | Other PACs | 357241.68 | 8850.00 | 22920.02 | 707.00 | 389718.70 | 36 | 106 | 0.00 | names Anthropic as employer on the line; refunded money out | 2025-01-01 | 2026-12-09 |
| super_hybrid | Super PACs and hybrid PACs | 3854900.00 | 1541300.00 | 64850.00 | 25302.30 | 5486352.30 | 29 | 46 | 0.00 | names Anthropic as employer on the line; refunded money out | 2025-01-01 | 2026-12-09 |
| members_other_lines | Gifts sent through a conduit for members’ committees, not in the Members row | 19000.00 | 0.00 | 0.00 | 0.00 | 19000.00 | 4 | 5 | 0.00 | names Anthropic as employer on the line; refunded money out | 2025-01-01 | 2026-12-09 |
| held_for_nominee | Gifts earmarked for a party’s nominee and held by the conduit | 0.00 | 0.00 | 0.00 | 18188.04 | 18188.04 | 6 | 11 | 0.00 | names Anthropic as employer on the line; refunded money out | 2025-01-01 | 2026-12-09 |
| other | Gifts to a conduit itself | 0.00 | 450.00 | 183.00 | 402.80 | 1035.80 | 23 | 51 | 0.00 | names Anthropic as employer on the line; refunded money out | 2025-01-01 | 2026-12-09 |
