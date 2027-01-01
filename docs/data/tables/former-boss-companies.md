# Former bosses by company

Table `former-boss-companies` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One company or group and its lobbyists with a former boss in Congress.

Note: A lobbyist named for several companies counts for each. The gifts are the lobbyists’ own.

- Rows: 26
- CSV: [former-boss-companies.csv](former-boss-companies.csv)
- Key: `company`
- Shown on the site at: `#/analysis/lobbyists-who-give-to-former-bosses`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| company | id | Company or group. |
| lobbyists | integer | Lobbyists with a former boss in Congress. |
| gave | integer | Those with a gift to a former boss. |
| share | number | gave divided by lobbyists, from zero to one. |
| gave_while_named_for_company | integer | Those with such a gift in a quarter in which reports named the lobbyist for this company. |

## Rows

All 26 rows.

| company | lobbyists | gave | share | gave_while_named_for_company |
| --- | --- | --- | --- | --- |
| Amazon | 59 | 29 | 0.491525 | 22 |
| Google | 54 | 34 | 0.629630 | 26 |
| Meta | 44 | 25 | 0.568182 | 21 |
| Microsoft | 44 | 29 | 0.659091 | 23 |
| Palantir | 43 | 30 | 0.697674 | 21 |
| Oracle | 36 | 25 | 0.694444 | 23 |
| Anduril | 34 | 23 | 0.676471 | 17 |
| Apple | 32 | 18 | 0.562500 | 16 |
| Intel | 32 | 22 | 0.687500 | 18 |
| Scale AI | 26 | 20 | 0.769231 | 16 |
| AMD | 25 | 17 | 0.680000 | 16 |
| Andreessen Horowitz | 23 | 15 | 0.652174 | 13 |
| IBM | 23 | 19 | 0.826087 | 16 |
| Nvidia | 16 | 12 | 0.750000 | 9 |
| Salesforce | 16 | 9 | 0.562500 | 3 |
| Anthropic | 14 | 7 | 0.500000 | 4 |
| OpenAI | 13 | 10 | 0.769231 | 7 |
| SpaceX | 13 | 6 | 0.461538 | 5 |
| Americans for Responsible Innovation | 10 | 6 | 0.600000 | 5 |
| CoreWeave | 6 | 4 | 0.666667 | 2 |
| Databricks | 5 | 4 | 0.800000 | 2 |
| Center for AI Safety Action Fund | 4 | 1 | 0.250000 | 0 |
| Cohere | 4 | 2 | 0.500000 | 2 |
| Encode AI | 2 | 2 | 1.000000 | 1 |
| Hugging Face | 1 | 0 | 0.000000 | 0 |
| xAI | 1 | 0 | 0.000000 | 0 |
