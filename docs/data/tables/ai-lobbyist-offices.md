# Offices in those past posts

Table `ai-lobbyist-offices` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One office, with the number of lobbyists whose listed posts name it.

Note: Offices are found by a word rule in the posts as filed. One person can count in several rows.

- Rows: 9
- CSV: [ai-lobbyist-offices.csv](ai-lobbyist-offices.csv)
- Key: `office`
- Shown on the site at: `#/analysis/ai-lobbyists-former-posts`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| office | string | Office group in the word rule. |
| lobbyists | integer | People whose listed posts name it, each counted once. |
| share_percent | number | Per 100 people with a stated post, one decimal. |

## Rows

All 9 rows.

| office | lobbyists | share_percent |
| --- | --- | --- |
| Congress | 915 | 94.7 |
| White House | 100 | 10.4 |
| Commerce | 26 | 2.7 |
| Treasury | 22 | 2.3 |
| Defense | 20 | 2.1 |
| Justice | 12 | 1.2 |
| Homeland Security | 11 | 1.1 |
| State | 10 | 1.0 |
| Other or unmatched wording | 13 | 1.3 |
