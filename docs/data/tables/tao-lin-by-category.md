# Tao Lin’s federal gifts by category

Table `tao-lin-by-category` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One category in the gifts study’s whole-person count for Tao Lin.

Note: The whole-person amount includes the lines naming Anthropic as employer and inferred matches by name and ZIP code. The columns overlap. The member rows include linked joint fundraisers. Categories follow committee type on the gift date. AnthroPAC here received a personal gift. [Source at the cited revision](https://github.com/kevinnbass/congress-nvidia-posts-anthropic-gifts/blob/4d38614a95f778aabb6dc822adfae0c09779f8a5/figures/TL2-tao-lin-all-federal-giving-by-category/record/card_rows.tsv).

- Rows: 8
- CSV: [tao-lin-by-category.csv](tao-lin-by-category.csv)
- Key: `category_key`
- Shown on the site at: `#/analysis/tao-lin`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| category_key | id | Key of the category, as the gifts study's TL2 entry writes it (members, party, candidates, ...). |
| category | string | The category's name on the TL2 card. |
| order | integer | Order of the category on the TL2 card. |
| usd | usd | All gifts in this category for the whole person, including the subset naming Anthropic. |
| usd_names_anthropic | usd | Dollars of the category on lines that name Anthropic as employer. |
| usd_matched_by_name_and_zip | usd | Dollars the study matched to this donor by name and ZIP code, separate from the lines naming Anthropic. |
| lines | integer | Filing lines counted in the category. |
| recipients | integer | Recipients in the category, in the unit of recipient_unit. |
| recipient_unit | string | What recipients counts: members, committees or candidates. |
| usd_in_posted_card | usd | Dollars from this category included in the earlier posted figure, at its original precision. |
| first_date | date | Earliest gift date in the category. |
| last_date | date | Latest gift date in the category. |

## Rows

All 8 rows.

| category_key | category | order | usd | usd_names_anthropic | usd_matched_by_name_and_zip | lines | recipients | recipient_unit | usd_in_posted_card | first_date | last_date |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| members | Members of Congress | 1 | 279074.23 | 279074.23 | 0.00 | 66 | 39 | members | 279074.12 | 2025-07-26 | 2026-10-15 |
| members_other_lines | Members of Congress, lines that name another employer or none | 2 | 13000.00 | 0.00 | 13000.00 | 4 | 3 | committees | 0.00 | 2025-03-24 | 2026-07-07 |
| party | Party committees | 3 | 69300.00 | 69300.00 | 0.00 | 6 | 4 | committees | 0.00 | 2026-02-08 | 2026-11-02 |
| candidates | Candidates not in Congress | 4 | 64500.00 | 64500.00 | 0.00 | 19 | 15 | candidates | 7000.00 | 2025-10-20 | 2026-10-13 |
| joint_other | Joint fundraising committees not tied to one member | 5 | 12000.00 | 12000.00 | 0.00 | 2 | 1 | committees | 0.00 | 2026-09-30 | 2026-09-30 |
| other_pacs | Other PACs | 6 | 10000.00 | 5000.00 | 5000.00 | 3 | 2 | committees | 0.00 | 2025-03-18 | 2026-05-03 |
| company_pac | AnthroPAC | 7 | 5000.00 | 5000.00 | 0.00 | 1 | 1 | committees | 0.00 | 2026-05-31 | 2026-05-31 |
| super_hybrid | Super PACs and hybrid PACs | 8 | 5000.00 | 5000.00 | 0.00 | 1 | 1 | committees | 0.00 | 2026-08-16 | 2026-08-16 |
