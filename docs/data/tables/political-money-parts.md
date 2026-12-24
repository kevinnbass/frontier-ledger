# Parts of a published political money count

Table `political-money-parts` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One component of the published political money figure, with its dates and type.

Note: The published figure combines different kinds of money. The study found no filing showing payment of the announced commitment in records reviewed through Dec. 6, 2026. Its lobbying row uses company reports from 2024, including firm payments, and the prime firm’s income in 2023. Both PAC rows count outlays. [Source at the cited revision](https://github.com/kevinnbass/anthropic-political-money-and-network/blob/d0b0a88362048bfe745facd6e3ddde09b616a275/tables/grand_total_parts.tsv).

- Rows: 7
- CSV: [political-money-parts.csv](political-money-parts.csv)
- Key: `part`
- Shown on the site at: `#/analysis/network-money-counted`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| part | id | The part's key in the source table grand_total_parts.tsv. The key. |
| part_label | string | The part as the source names it. |
| giver | string | Group under which the source classifies this part. The commitment uses the announcing organization. |
| usd | usd | Amount as counted in the published source. The Public First Action row is an announcement. |
| year_to_last_dollar_usd | usd | Amount assigned by the source to the reported year. The source spreads lobbying evenly over each quarter. |
| year_from | date | First day of the year the source uses. |
| year_to | date | End of the year used by the study for this column. |
| first_dated | date | Earliest date the source assigns to this part. |
| last_dated | date | Latest date the source assigns to this part. |

## Rows

All 7 rows.

| part | part_label | giver | usd | year_to_last_dollar_usd | year_from | year_to | first_dated | last_dated |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| people | People who list Anthropic as their employer (their own money) | people who list Anthropic as employer | 18307793.28 | 17512790.80 | 2025-11-18 | 2026-11-17 | 2022-10-30 | 2026-10-29 |
| company | Anthropic PBC: gifts in state politics | Anthropic PBC | 7342862.77 | 7342862.77 | 2025-11-18 | 2026-11-17 | 2026-03-23 | 2026-11-17 |
| pfa | Anthropic PBC: announced for Public First Action | Anthropic PBC | 40000000.00 | 40000000.00 | 2025-11-18 | 2026-11-17 | 2026-02-12 | 2026-07-21 |
| lobbying | Anthropic PBC: lobbying (its and its firms’ reports) | Anthropic PBC | 9690000.00 | 6041739.13 | 2025-11-18 | 2026-11-17 | 2023-01-01 | 2026-09-30 |
| anthropac | AnthroPAC, its federal PAC | PAC in its name | 310000.00 | 310000.00 | 2025-11-18 | 2026-11-17 | 2026-06-29 | 2026-10-21 |
| txpac | Texas PAC in its name | PAC in its name | 465000.00 | 465000.00 | 2025-11-18 | 2026-11-17 | 2026-09-30 | 2026-10-12 |
| lobbyists | Lobbyists it hired (their own money) | its lobbyists | 640993.02 | 448752.00 | 2025-11-18 | 2026-11-17 | 2023-01-23 | 2026-06-30 |
