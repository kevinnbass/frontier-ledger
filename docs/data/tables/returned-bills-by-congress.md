# Returned bills by Congress

Table `returned-bills-by-congress` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One Congress that ended, with either its AI bills or all its House and Senate bills, and how many came back.

Note: The all-bills rows include the AI bills and were counted by the rule alone. came_back of the AI rows is after reading. The columns on sponsors, days and laws that hold a bill are filled for AI bills only.

- Rows: 8
- CSV: [returned-bills-by-congress.csv](returned-bills-by-congress.csv)
- Key: `row_id`
- Shown on the site at: `#/analysis/ai-bills-that-come-back`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| row_id | id | Congress and group. |
| congress | integer | Number of the Congress that ended. |
| years | string | Years in which that Congress sat. |
| ended_on | date | Day on which it ended and the next one began. |
| counted | string | AI bills or All bills. |
| ended | integer | H.R. and S. records without a law of their own, excluding yearly bills. All subjects may include reserved numbers. |
| came_back | integer | Those that came back in the next Congress. |
| per_100 | number | These among every 100. |
| by_rule | integer | Those that came back by the rule alone, before the pairs were read by eye. |
| by_rule_per_100 | number | These among every 100. |
| then_law | integer | Older bills of which a returned version became law. |
| law_inside | integer | Returned AI bills without such a version, but with at least 30 percent of their wording in a larger law of the next Congress. |
| proposals_law | integer | Different proposals behind then_law and law_inside; a House and a Senate bill of one proposal count once. |
| official_link | integer | Older bills with an official link. For AI bills any returned version counts, for all bills those found by that sign. |
| same_sponsor | integer | AI bills that the same sponsor introduced again. |
| median_days | integer | Days until half of the returned AI bills were back. |
| within_year | integer | AI bills that were back within a year. |
| yearly_apart | integer | Yearly bills with a part on AI that were left out. |
| sample | integer | Bills drawn at random from all bills as a second check. |
| sample_back | integer | Those of the sample that came back. |

## Rows

All 8 rows.

| row_id | congress | years | ended_on | counted | ended | came_back | per_100 | by_rule | by_rule_per_100 | then_law | law_inside | proposals_law | official_link | same_sponsor | median_days | within_year | yearly_apart | sample | sample_back |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 118-ai | 118 | 2023–24 | 2025-01-03 | AI bills | 252 | 141 | 56.0 | 135 | 53.6 | 3 | 6 | 5 | 33 | 109 | 195 | 92 | 8 |  |  |
| 118-all | 118 | 2023–24 | 2025-01-03 | All bills | 15819 | 8724 | 55.1 | 8724 | 55.1 | 287 |  |  | 1986 |  |  |  |  | 300 | 158 |
| 117-ai | 117 | 2021–22 | 2023-01-03 | AI bills | 93 | 35 | 37.6 | 35 | 37.6 | 0 | 0 | 0 | 0 | 28 | 189 | 30 | 10 |  |  |
| 117-all | 117 | 2021–22 | 2023-01-03 | All bills | 14591 | 7083 | 48.5 | 7083 | 48.5 | 126 |  |  | 22 |  |  |  |  | 300 | 149 |
| 116-ai | 116 | 2019–20 | 2021-01-03 | AI bills | 68 | 26 | 38.2 | 26 | 38.2 | 0 | 1 | 1 | 0 | 24 | 100 | 22 | 10 |  |  |
| 116-all | 116 | 2019–20 | 2021-01-03 | All bills | 13736 | 6845 | 49.8 | 6845 | 49.8 | 224 |  |  | 0 |  |  |  |  | 300 | 146 |
| 115-ai | 115 | 2017–18 | 2019-01-03 | AI bills | 16 | 8 | 50.0 | 8 | 50.0 | 0 | 2 | 1 | 0 | 7 | 30 | 6 | 3 |  |  |
| 115-all | 115 | 2017–18 | 2019-01-03 | All bills | 10705 | 5249 | 49.0 | 5249 | 49.0 | 165 |  |  | 0 |  |  |  |  | 300 | 154 |
