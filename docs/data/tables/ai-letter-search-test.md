# What the first search had

Table `ai-letter-search-test` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One member, or all three, with the letters that the first search had and those added later.

Note: A letter signed by two of the three counts once in the row for all three.

- Rows: 4
- CSV: [ai-letter-search-test.csv](ai-letter-search-test.csv)
- Key: `member_id`
- Shown on the site at: `#/analysis/letters-to-ai-companies`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| member | string | Member chosen for the test before the search was measured, or all three together. |
| member_id | id | Short name of the member. |
| letters | integer | Counted letters that the member signed. |
| first_search | integer | Of these, already in the first web search. |
| added_later | integer | Of these, found only later. |

## Rows

All 4 rows.

| member | member_id | letters | first_search | added_later |
| --- | --- | --- | --- | --- |
| Elizabeth Warren | warren | 19 | 13 | 6 |
| Josh Hawley | hawley | 13 | 8 | 5 |
| Edward Markey | markey | 16 | 10 | 6 |
| All three | all | 45 | 30 | 15 |
