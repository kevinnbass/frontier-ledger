# Supporters of AI bills, counts

Table `congress-ai-bill-counts` of Frontier Ledger. Roster as of 2026-11-26.

One row is: The counts of the page on backers of AI bills, for one edition.

Note: One row.

- Rows: 1
- CSV: [congress-ai-bill-counts.csv](congress-ai-bill-counts.csv)
- Key: `edition`
- Shown on the site at: `#/analysis/who-backs-ai-bills-in-congress`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| edition | date | Last day covered. |
| bills | integer | AI bills, House and Senate version counted once. |
| bill_numbers | integer | Their bill numbers. |
| pairs | integer | Bills with a House and a Senate number. |
| with_supporter | integer | Bills with an organization that says it supports them. |
| only_praised | integer | Bills with praise only. |
| release_no_group | integer | Bills with a release that names no such group. |
| no_release | integer | Bills for which the search found neither a group nor a release. |
| with_opponent | integer | Bills with an opponent. |
| organizations | integer | Organizations that support, praise or oppose at least one bill. |
| supporting | integer | Organizations that support at least one bill. |
| opposing | integer | Organizations that oppose at least one bill. |
| one_bill_only | integer | Organizations that support exactly one bill. |
| statements | integer | Statements with a side or praise. |
| new_statements | integer | Statements added by the searches of December 24 and 25, 2026, those without a side included. |
| test_bills | integer | Bills drawn by lot and searched a second time. |
| test_first | integer | Supporters of these bills that the first search had. |
| test_both | integer | Supporters of these bills after both searches. |
| test_missed | integer | Supporters that only the second search found. |
| test_bills_first | integer | Of these bills, those with a supporter after the first search. |
| test_bills_both | integer | The same after both searches. |
| test_bills_added | integer | Bills whose first supporter only the second search found. |
| no_web_search | integer | Bills without a supporter that were not searched on the open web. |
| kids_only_march | integer | Opponents of the KIDS Act whose only documents are from March 2026, before the bill was rewritten in June. |
| broad_left_out | integer | Defense, spending and other very long acts left out. |
| chip_left_out | integer | Bills on chip exports left out. |
| not_on_site_list | integer | Bills counted here and too new for this site’s list. |
| site_list | integer | Bills of this Congress in this site’s list. |
| site_bills_left_out | integer | Of those, left out here. |

## Rows

All 1 rows.

| edition | bills | bill_numbers | pairs | with_supporter | only_praised | release_no_group | no_release | with_opponent | organizations | supporting | opposing | one_bill_only | statements | new_statements | test_bills | test_first | test_both | test_missed | test_bills_first | test_bills_both | test_bills_added | no_web_search | kids_only_march | broad_left_out | chip_left_out | not_on_site_list | site_list | site_bills_left_out |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 2026-12-24 | 405 | 493 | 88 | 178 | 23 | 151 | 53 | 18 | 1689 | 1497 | 302 | 1130 | 3636 | 1391 | 39 | 253 | 406 | 153 | 17 | 21 | 4 | 0 | 71 | 34 | 15 | 21 | 515 | 43 |
