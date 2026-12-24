# Figures in the published studies

Table `published-money-facts` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One amount, count, date or label from a published study, with a link to its source.

Note: The political money total is quoted from the later study. The separate network grant estimate includes recommendations without payment records, a repeat award and possible repeats. Each filing date belongs to the study identified in the source link.

- Rows: 35
- CSV: [published-money-facts.csv](published-money-facts.csv)
- Key: `fact`
- Shown on the site at: no page of its own (a study table used inside analysis pages)
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| fact | id | Unique key for the published value. |
| value | string | Value as text. See meaning for unit or date basis. |
| meaning | string | What the source counted, named or dated. |
| source_url | url | Published source file at the pinned revision. |

## Rows

All 35 rows.

| fact | value | meaning | source_url |
| --- | --- | --- | --- |
| tl2_received | 2026-12-09 | Last filing date in the gifts study’s count for this donor. | https://github.com/kevinnbass/congress-nvidia-posts-anthropic-gifts/blob/4d38614a95f778aabb6dc822adfae0c09779f8a5/figures/TL2-tao-lin-all-federal-giving-by-category/record/card_totals.tsv |
| tl2_members_and_other_lines_members | 41 | Distinct members on the whole-person basis. | https://github.com/kevinnbass/congress-nvidia-posts-anthropic-gifts/blob/4d38614a95f778aabb6dc822adfae0c09779f8a5/figures/TL2-tao-lin-all-federal-giving-by-category/record/card_totals.tsv |
| tl2_members_and_other_lines_usd | 292074.23 | Dollars to committees linked to members, whole person. | https://github.com/kevinnbass/congress-nvidia-posts-anthropic-gifts/blob/4d38614a95f778aabb6dc822adfae0c09779f8a5/figures/TL2-tao-lin-all-federal-giving-by-category/record/card_totals.tsv |
| tl2_cents_of_filed_amounts_usd | 0.11 | Dollars retained at filing precision above the earlier count. | https://github.com/kevinnbass/congress-nvidia-posts-anthropic-gifts/blob/4d38614a95f778aabb6dc822adfae0c09779f8a5/figures/TL2-tao-lin-all-federal-giving-by-category/record/card_totals.tsv |
| tl2_leads_lines | 3 | Possible matches left out of the whole-person count. | https://github.com/kevinnbass/congress-nvidia-posts-anthropic-gifts/blob/4d38614a95f778aabb6dc822adfae0c09779f8a5/figures/TL2-tao-lin-all-federal-giving-by-category/record/card_totals.tsv |
| tl2_leads_usd | 11000.00 | Dollars on those excluded lines. | https://github.com/kevinnbass/congress-nvidia-posts-anthropic-gifts/blob/4d38614a95f778aabb6dc822adfae0c09779f8a5/figures/TL2-tao-lin-all-federal-giving-by-category/record/card_totals.tsv |
| tl2_members_added_by_other_lines | 2 | Members added by the inferred matches. | https://github.com/kevinnbass/congress-nvidia-posts-anthropic-gifts/blob/4d38614a95f778aabb6dc822adfae0c09779f8a5/figures/TL2-tao-lin-all-federal-giving-by-category/record/card_totals.tsv |
| tl2_inferred_lines | 6 | Lines the study matched by name and ZIP code only. | https://github.com/kevinnbass/congress-nvidia-posts-anthropic-gifts/blob/4d38614a95f778aabb6dc822adfae0c09779f8a5/figures/TL2-tao-lin-all-federal-giving-by-category/LIMITS.md |
| tl2_matched_pac | ARI PAC | PAC with inferred contributions. | https://github.com/kevinnbass/congress-nvidia-posts-anthropic-gifts/blob/4d38614a95f778aabb6dc822adfae0c09779f8a5/figures/TL2-tao-lin-all-federal-giving-by-category/LIMITS.md |
| tl2_candidate | Scott Wiener | Candidate in the earlier count. | https://github.com/kevinnbass/congress-nvidia-posts-anthropic-gifts/blob/4d38614a95f778aabb6dc822adfae0c09779f8a5/figures/TL2-tao-lin-all-federal-giving-by-category/LIMITS.md |
| mw4_roster | 2026-12-07 | Date of the Clerk’s House Intelligence roster in the published figure. | https://github.com/kevinnbass/congress-nvidia-posts-anthropic-gifts/blob/4d38614a95f778aabb6dc822adfae0c09779f8a5/figures/MW4-house-intelligence-tiles/record.tsv |
| mw4_filings | 2026-11-26 | Filings on file as of this date in the published House Intelligence figure. | https://github.com/kevinnbass/congress-nvidia-posts-anthropic-gifts/blob/4d38614a95f778aabb6dc822adfae0c09779f8a5/figures/MW4-house-intelligence-tiles/record.tsv |
| mw4_lobby_form | LD-203 | Form supplying the lobbyist items in the published figure. | https://github.com/kevinnbass/congress-nvidia-posts-anthropic-gifts/blob/4d38614a95f778aabb6dc822adfae0c09779f8a5/figures/MW4-house-intelligence-tiles/LIMITS.md |
| mw4_employee_from | 2022-10-30 | First employee gift date in the published House Intelligence study. | https://github.com/kevinnbass/congress-nvidia-posts-anthropic-gifts/blob/4d38614a95f778aabb6dc822adfae0c09779f8a5/figures/MW4-house-intelligence-tiles/LIMITS.md |
| mw4_employee_to | 2026-10-29 | Last employee gift date in the published House Intelligence study. | https://github.com/kevinnbass/congress-nvidia-posts-anthropic-gifts/blob/4d38614a95f778aabb6dc822adfae0c09779f8a5/figures/MW4-house-intelligence-tiles/LIMITS.md |
| mw4_pac_to | 2026-10-14 | PAC coverage through in the published House Intelligence study. | https://github.com/kevinnbass/congress-nvidia-posts-anthropic-gifts/blob/4d38614a95f778aabb6dc822adfae0c09779f8a5/figures/MW4-house-intelligence-tiles/LIMITS.md |
| mw4_ld_from | 2023-01-23 | First lobbyist disclosure item date in the published House Intelligence study. | https://github.com/kevinnbass/congress-nvidia-posts-anthropic-gifts/blob/4d38614a95f778aabb6dc822adfae0c09779f8a5/figures/MW4-house-intelligence-tiles/LIMITS.md |
| mw4_ld_to | 2026-06-30 | Last lobbyist disclosure item date in the published House Intelligence study. | https://github.com/kevinnbass/congress-nvidia-posts-anthropic-gifts/blob/4d38614a95f778aabb6dc822adfae0c09779f8a5/figures/MW4-house-intelligence-tiles/LIMITS.md |
| money_total | 76756649 | Total in dollars as printed in the published table, across different kinds of money. | https://github.com/kevinnbass/anthropic-political-money-and-network/blob/d0b0a88362048bfe745facd6e3ddde09b616a275/README.md |
| money_year | 72121145 | Dollars within the printed year as the study reports them. | https://github.com/kevinnbass/anthropic-political-money-and-network/blob/d0b0a88362048bfe745facd6e3ddde09b616a275/README.md |
| money_percent | 94 | Percent of the published count within its stated year. | https://github.com/kevinnbass/anthropic-political-money-and-network/blob/d0b0a88362048bfe745facd6e3ddde09b616a275/README.md |
| grants_millions | 916 | Separate network figure in millions of dollars, grants including recommendations. | https://github.com/kevinnbass/anthropic-political-money-and-network/blob/d0b0a88362048bfe745facd6e3ddde09b616a275/README.md |
| recommendations_millions | 48.6 | Recommendations without a payment record, in millions of dollars. | https://github.com/kevinnbass/anthropic-political-money-and-network/blob/d0b0a88362048bfe745facd6e3ddde09b616a275/README.md |
| lobby_report_start | 2024 | First year of company reports used for this published lobbying row. | https://github.com/kevinnbass/anthropic-political-money-and-network/blob/d0b0a88362048bfe745facd6e3ddde09b616a275/docs/METHOD.md |
| lobby_prime_year | 2023 | Earlier year represented by the prime lobbying firm’s income. | https://github.com/kevinnbass/anthropic-political-money-and-network/blob/d0b0a88362048bfe745facd6e3ddde09b616a275/docs/METHOD.md |
| lobby_prime_usd | 200000 | Dollars reported by the prime firm for that earlier year. | https://github.com/kevinnbass/anthropic-political-money-and-network/blob/d0b0a88362048bfe745facd6e3ddde09b616a275/docs/METHOD.md |
| money_revision | v12 | Version of the published political money figure. | https://github.com/kevinnbass/anthropic-political-money-and-network/blob/d0b0a88362048bfe745facd6e3ddde09b616a275/README.md |
| money_recipient | Public First Action | Nonprofit named in the announcement. | https://github.com/kevinnbass/anthropic-political-money-and-network/blob/d0b0a88362048bfe745facd6e3ddde09b616a275/README.md |
| money_from | 2026-11-26 | First filing review date for most parts of the figure. | https://github.com/kevinnbass/anthropic-political-money-and-network/blob/d0b0a88362048bfe745facd6e3ddde09b616a275/README.md |
| money_to | 2026-12-01 | Last filing review date for most parts of the figure. | https://github.com/kevinnbass/anthropic-political-money-and-network/blob/d0b0a88362048bfe745facd6e3ddde09b616a275/README.md |
| money_selected_to | 2026-12-06 | Date of the later review of AnthroPAC reports and filings of committees funded by Public First Action. | https://github.com/kevinnbass/anthropic-political-money-and-network/blob/d0b0a88362048bfe745facd6e3ddde09b616a275/README.md |
| money_year_share | 94% | The year’s share as printed in the study, including the percent sign. | https://github.com/kevinnbass/anthropic-political-money-and-network/blob/d0b0a88362048bfe745facd6e3ddde09b616a275/README.md |
| network_date | 2026-12-08 | Date of the study’s separate network snapshot. | https://github.com/kevinnbass/anthropic-political-money-and-network/blob/d0b0a88362048bfe745facd6e3ddde09b616a275/README.md |
| grants_repeat_usd | 750000 | Repeat award still in the published network count, in dollars. | https://github.com/kevinnbass/anthropic-political-money-and-network/blob/d0b0a88362048bfe745facd6e3ddde09b616a275/README.md |
| grants_possible_repeat_usd | 11790000 | Possible repeats still in the published network count, in dollars. | https://github.com/kevinnbass/anthropic-political-money-and-network/blob/d0b0a88362048bfe745facd6e3ddde09b616a275/README.md |
