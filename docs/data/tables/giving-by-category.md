# Giving by category

Table `giving-by-category` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One category of recipient, with federal gifts from people who name Anthropic as employer from 2025 on, each gift once with the study’s recorded adjustments.

Note: The givers column counts study groups whose net is positive in each category. Do not add the counts across categories. See giving-givers for the keys and giving-lines for each original spelling. The Members of Congress row is not the contribution ledger's employee series: the two have different dates and rules. Section 20 of the study (Dec. 19, 2026) calls for the category on the gift date. It moved gifts to two campaign committees that later became hybrid PACs to Candidates not in Congress (category_key candidates). Three June 2026 gifts to Graham for Maine (C00916437) remain in Other PACs as published. Its Senate campaign designation changed in October. See FEC files 1923912, 1997298 and 2027026. The study count includes gift 3343. ActBlue reported a full refund in filing 2034267, line 9894482, that the study did not deduct. The nominee category cannot establish a balance. Zinc’s service memos in 2029278 repeat names from 2013337 without linking transactions. McBride’s first filing 2010744 and ActBlue filing 2034271 list the same earmark. Amendment 2047378 omits the receipt. Line 1360 counts once as published.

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
| category | string | Name of the category of recipient, such as Members of Congress or party committees. The study specifies gift-date treatment (section 20, Dec. 19, 2026). See the exception for C00916437 in the table notes. |
| record_donors_usd | usd | Gifts by the record’s donors naming Anthropic as employer on the line, each counted once with the study’s recorded adjustments. |
| outside_the_record_usd | usd | Gifts by people outside the record who name Anthropic as employer, after the study’s recorded adjustments. The reconciliation has a separate column. |
| first_filed_nov29_to_dec9_2026_usd | usd | Gifts in this category first filed in reports received Nov. 29 to Dec. 9, 2026. |
| found_by_reconciliation_dec18_2026_usd | usd | Gifts added in the Dec. 18 reconciliation, with the refunds and cents corrections recorded then. This includes gift 3343 without its July refund. |
| together_usd | usd | The four amounts above added together for this category (record donors, outside the record, first filed Nov. 29 to Dec. 9, 2026, found by the reconciliation of Dec. 18, 2026). |
| givers | integer | Number of study giver groups whose net gifts in this category, 2025 on, across all four parts (record donors, outside the record, first filed Nov. 29 to Dec. 9, 2026, found by the reconciliation of Dec. 18, 2026), are above zero. The same group can appear in several categories. Group keys, display names and people may differ. |
| lines | integer | Number of filing lines in this category, 2025 on, that name Anthropic as employer, across all four parts; refund lines and lines of cents are not counted. |
| refunds_taken_out_usd | usd | Refunds deducted by the study as negative amounts. The return of gift 3343 is absent. |
| basis | string | The line names Anthropic as employer. Only adjustments recorded by the study enter the amount. |
| dated_from | date | Earliest gift date counted (2025-01-01). |
| filings_received_to | date | Last date of filings received that the table counts. |

## Rows

All 10 rows.

| category_key | category | record_donors_usd | outside_the_record_usd | first_filed_nov29_to_dec9_2026_usd | found_by_reconciliation_dec18_2026_usd | together_usd | givers | lines | refunds_taken_out_usd | basis | dated_from | filings_received_to |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| members | Members of Congress | 7112312.98 | 6250.00 | 312200.00 | 667.42 | 7431430.40 | 96 | 1352 | -13500.00 | names Anthropic as employer on the line, with the study’s recorded adjustments only | 2025-01-01 | 2026-12-09 |
| candidates | Candidates not in Congress | 1519912.84 | 124291.00 | 703575.00 | 35129.68 | 2382908.52 | 178 | 938 | -122500.00 | names Anthropic as employer on the line, with the study’s recorded adjustments only | 2025-01-01 | 2026-12-09 |
| party | Party committees | 872406.00 | 2000.00 | 60100.00 | 613.11 | 935119.11 | 25 | 89 | 0.00 | names Anthropic as employer on the line, with the study’s recorded adjustments only | 2025-01-01 | 2026-12-09 |
| joint_other | Joint fundraising committees not tied to one member | 360989.00 | 38500.00 | 72800.00 | 128.55 | 472417.55 | 31 | 50 | -47800.00 | names Anthropic as employer on the line, with the study’s recorded adjustments only | 2025-01-01 | 2026-12-09 |
| company_pac | AnthroPAC | 197727.00 | 217938.61 | 11156.97 | 37.75 | 426860.33 | 166 | 579 | 0.00 | names Anthropic as employer on the line, with the study’s recorded adjustments only | 2025-01-01 | 2026-12-09 |
| other_pacs | Other PACs | 357241.68 | 8850.00 | 22920.02 | 707.00 | 389718.70 | 36 | 106 | 0.00 | names Anthropic as employer on the line, with the study’s recorded adjustments only | 2025-01-01 | 2026-12-09 |
| super_hybrid | Super PACs and hybrid PACs | 3854900.00 | 1541300.00 | 64850.00 | 25302.30 | 5486352.30 | 29 | 46 | 0.00 | names Anthropic as employer on the line, with the study’s recorded adjustments only | 2025-01-01 | 2026-12-09 |
| members_other_lines | Gifts sent through a conduit for members’ committees, not in the Members row | 19000.00 | 0.00 | 0.00 | 0.00 | 19000.00 | 4 | 5 | 0.00 | names Anthropic as employer on the line, with the study’s recorded adjustments only | 2025-01-01 | 2026-12-09 |
| held_for_nominee | Gifts earmarked for a party’s nominee and held by the conduit | 0.00 | 0.00 | 0.00 | 18188.04 | 18188.04 | 6 | 11 | 0.00 | names Anthropic as employer on the line, with the study’s recorded adjustments only | 2025-01-01 | 2026-12-09 |
| other | Gifts to a conduit itself | 0.00 | 450.00 | 183.00 | 402.80 | 1035.80 | 23 | 51 | 0.00 | names Anthropic as employer on the line, with the study’s recorded adjustments only | 2025-01-01 | 2026-12-09 |
