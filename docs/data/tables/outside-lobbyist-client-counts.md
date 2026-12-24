# Clients of outside lobbyists, by company

Table `outside-lobbyist-client-counts` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One company, with the number of other clients its outside lobbyists have.

Note: Federal lobbying reports, 2025 Q1 to 2026 Q3, posted by Dec. 23, 2026. A client counts when the same firm’s report for the same quarter names the same person. Sharing a lobbyist is usual and shows no conflict. The median is the middle value. The last row covers all people at outside firms in the register.

- Rows: 23
- CSV: [outside-lobbyist-client-counts.csv](outside-lobbyist-client-counts.csv)
- Key: `company`
- Shown on the site at: `#/analysis/anthropics-lobbyists-other-clients`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| company | id | Company whose outside lobbyists are counted. |
| kind | string | Kind of company, as in ai-lobbying-filings. |
| quarter | string | Quarter the counts are for. |
| outside_lobbyists | integer | People outside firms name for it. |
| with_other_clients | integer | Of them, people with at least one other client at the same firm. |
| median_other_clients | number | Middle value of the number of other clients. |
| fewest | integer | Smallest number of other clients. |
| most | integer | Largest number of other clients. |
| firms | integer | Outside firms in the quarter. |

## Rows

All 23 rows.

| company | kind | quarter | outside_lobbyists | with_other_clients | median_other_clients | fewest | most | firms |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Google | big technology | 2026 Q3 | 80 | 80 | 19 | 1 | 54 | 25 |
| Meta | big technology | 2026 Q3 | 76 | 76 | 32.5 | 1 | 120 | 22 |
| Amazon | big technology | 2026 Q3 | 75 | 75 | 20 | 2 | 299 | 23 |
| Apple | big technology | 2026 Q3 | 55 | 55 | 18 | 1 | 172 | 12 |
| Microsoft | big technology | 2026 Q3 | 55 | 53 | 12 | 0 | 59 | 19 |
| Oracle | enterprise software | 2026 Q3 | 47 | 45 | 25 | 0 | 172 | 19 |
| AMD | chips and computing | 2026 Q3 | 41 | 41 | 103 | 21 | 120 | 5 |
| Anduril | defense and space | 2026 Q3 | 39 | 39 | 109 | 3 | 120 | 4 |
| Andreessen Horowitz | investor | 2026 Q3 | 37 | 37 | 112 | 2 | 172 | 7 |
| Palantir | defense and space | 2026 Q3 | 37 | 37 | 25 | 3 | 299 | 10 |
| Anthropic | lab | 2026 Q3 | 33 | 33 | 21 | 4 | 299 | 9 |
| SpaceX | defense and space | 2026 Q3 | 30 | 30 | 20.5 | 1 | 172 | 8 |
| IBM | enterprise software | 2026 Q3 | 29 | 29 | 113 | 5 | 120 | 6 |
| Salesforce | enterprise software | 2026 Q3 | 28 | 27 | 26 | 0 | 123 | 6 |
| Nvidia | chips and computing | 2026 Q3 | 25 | 25 | 26 | 7 | 64 | 5 |
| Scale AI | lab | 2026 Q3 | 24 | 24 | 114 | 102 | 120 | 1 |
| OpenAI | lab | 2026 Q3 | 16 | 15 | 16.5 | 0 | 172 | 4 |
| Intel | chips and computing | 2026 Q3 | 15 | 15 | 33 | 5 | 54 | 3 |
| Cohere | lab | 2026 Q3 | 11 | 11 | 39 | 19 | 122 | 1 |
| CoreWeave | chips and computing | 2026 Q3 | 10 | 10 | 38 | 19 | 122 | 2 |
| Databricks | enterprise software | 2026 Q3 | 10 | 10 | 114 | 34 | 120 | 2 |
| xAI | lab | 2026 Q3 | 4 | 4 | 11.5 | 9 | 13 | 2 |
| All outside lobbyists | every client in the register | 2026 Q3 | 5755 | 4313 | 4 | 0 | 299 |  |
