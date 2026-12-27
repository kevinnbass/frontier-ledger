# AI chip diversion listings by place

Table `ai-chip-blacklist-places` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One place under which names are listed over diversion of AI chips.

Note: Listings, not names: three names are in two places each.

- Rows: 10
- CSV: [ai-chip-blacklist-places.csv](ai-chip-blacklist-places.csv)
- Key: `place`
- Shown on the site at: `#/analysis/blacklisted-over-ai-chips`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| place | string | Place the rules list names under. |
| listings | integer | Listings over diversion of AI chips under this place. A name listed in two places is in both. |
| named_as_involved | integer | Those the rule says are involved in diversion, or in transshipment or diversion. |
| named_as_a_risk | integer | Those for which the rule speaks only of a significant risk. |

## Rows

All 10 rows.

| place | listings | named_as_involved | named_as_a_risk |
| --- | --- | --- | --- |
| Singapore | 16 | 10 | 6 |
| Malaysia | 12 | 6 | 6 |
| Taiwan | 12 | 12 | 0 |
| China | 3 | 3 | 0 |
| Japan | 3 | 3 | 0 |
| Indonesia | 2 | 0 | 2 |
| Thailand | 2 | 0 | 2 |
| Brazil | 1 | 0 | 1 |
| France | 1 | 0 | 1 |
| South Korea | 1 | 1 | 0 |
