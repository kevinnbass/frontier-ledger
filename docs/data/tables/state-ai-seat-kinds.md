# Whom the seats are for

Table `state-ai-seat-kinds` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One kind of member, with the number of AI groups that must have one.

Note: A group with several kinds counts in each, so the rows must not be added.

- Rows: 16
- CSV: [state-ai-seat-kinds.csv](state-ai-seat-kinds.csv)
- Key: `kind`
- Shown on the site at: `#/analysis/state-ai-task-forces`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| kind | string | Whom the seat is for. |
| bodies | integer | Bodies whose text requires at least one such member. |
| states | integer | States with such a body. |
| allowed_only | integer | Bodies whose text only allows such a member. |

## Rows

All 16 rows.

| kind | bodies | states | allowed_only |
| --- | --- | --- | --- |
| State office | 35 | 24 | 0 |
| College or university | 22 | 16 | 2 |
| State legislator | 21 | 18 | 0 |
| Expert, no side named | 18 | 13 | 2 |
| No side named | 13 | 10 | 3 |
| Civil rights, privacy or community group | 12 | 8 | 0 |
| Worker or union | 11 | 9 | 1 |
| Other business | 10 | 10 | 3 |
| Technology or AI industry | 10 | 9 | 2 |
| Police, prosecutors or public safety | 8 | 7 | 1 |
| Schools, teachers, students, parents | 8 | 5 | 2 |
| Business that knows or uses AI | 7 | 5 | 1 |
| Consumer group | 6 | 5 | 0 |
| Courts | 5 | 4 | 0 |
| Local government | 5 | 5 | 2 |
| Health care | 4 | 4 | 1 |
