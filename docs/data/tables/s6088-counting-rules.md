# The same comparison under eight counting rules

Table `s6088-counting-rules` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One way to count personal gifts to the eight senators on S. 6088.

Note: The rules overlap, so the rows must not be added.

- Rows: 8
- CSV: [s6088-counting-rules.csv](s6088-counting-rules.csv)
- Key: `rule_id`
- Shown on the site at: `#/analysis/s6088-senators`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| rule_id | id | Short key for the rule. |
| rule | string | What is counted. |
| anthropic_usd | usd | Gifts from people who name Anthropic. |
| other_firms_usd | usd | Gifts from people who name one of the thirteen other firms. |
| larger | string | Which side is larger under this rule. |

## Rows

All 8 rows.

| rule_id | rule | anthropic_usd | other_firms_usd | larger |
| --- | --- | --- | --- | --- |
| direct | Direct gifts only | 46000.00 | 77432.47 | The other thirteen |
| joint | Shares of joint gifts only | 243500.00 | 19547.50 | Anthropic |
| both | Direct gifts and joint shares | 289500.00 | 96979.97 | Anthropic |
| campaign | Campaign committees only | 185200.00 | 78729.97 | Anthropic |
| leadership | Leadership PACs only | 104300.00 | 18250.00 | Anthropic |
| relabeled | Direct gifts, without seven relabeled OpenAI entries | 46000.00 | 68182.47 | The other thirteen |
| june-direct | Direct gifts through June 30, 2026 | 38500.00 | 63457.13 | The other thirteen |
| june-both | Direct gifts and joint shares through June 30, 2026 | 133500.00 | 83004.63 | Anthropic |
