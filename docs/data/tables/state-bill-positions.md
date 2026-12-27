# Company positions on the same state bills

Table `state-bill-positions` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One bill in Nebraska or Colorado, with the word the register prints for each company.

Note: A blank cell means that the register has no line for the company on that bill. For Microsoft it has none on any of these bills, so the table has no column for it.

- Rows: 7
- CSV: [state-bill-positions.csv](state-bill-positions.csv)
- Key: `row_key`
- Shown on the site at: `#/analysis/anthropic-in-state-capitols`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| row_key | anthropic-state-bills | row_key | 7 | 0 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| row_key | id | State or country, session and bill, such as ca-20252026-SB53. |
| state | string | Name of the state. |
| bill | string | Number of the bill as the state writes it. |
| title | string | Title of the bill, shortened where it is long, as introduced. LB 1083 did not pass. Parts of LB 1185 went into LB 525, which was approved on April 14, 2026. |
| anthropic | string | Word the register prints for Anthropic on this bill. Blank where it has no line. |
| openai | string | Word the register prints for OpenAI on this bill. Blank where it has no line. |
| google | string | Word the register prints for Google on this bill. Blank where it has no line. |
| meta | string | Word the register prints for Meta on this bill. Blank where it has no line. |
| source_url | url | Official page the row rests on. |

## Rows

All 7 rows.

| row_key | state | bill | title | anthropic | openai | google | meta | source_url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| ne-20252026-LB525 | Nebraska | LB 525 | Agricultural Data Privacy Act | neutral |  | support | neutral | https://nebraskalegislature.gov/FloorDocs/Current/PDF/Lobby/activity_final_by_bill.pdf |
| ne-20252026-LB642 | Nebraska | LB 642 | Artificial Intelligence Consumer Protection Act | neutral |  | neutral |  | https://nebraskalegislature.gov/FloorDocs/Current/PDF/Lobby/activity_final_by_bill.pdf |
| ne-20252026-LB939 | Nebraska | LB 939 | Saving Human Connection Act | neutral |  | oppose | oppose | https://nebraskalegislature.gov/FloorDocs/Current/PDF/Lobby/activity_final_by_bill.pdf |
| ne-20252026-LB1006 | Nebraska | LB 1006 | Protecting Consumers and Jobs from Predatory Pricing Act | neutral |  | neutral |  | https://nebraskalegislature.gov/FloorDocs/Current/PDF/Lobby/activity_final_by_bill.pdf |
| ne-20252026-LB1083 | Nebraska | LB 1083 | Transparency in Artificial Intelligence Risk Management Act | support |  | oppose | oppose | https://nebraskalegislature.gov/FloorDocs/Current/PDF/Lobby/activity_final_by_bill.pdf |
| ne-20252026-LB1185 | Nebraska | LB 1185 | Conversational Artificial Intelligence Safety Act | support |  | support | neutral | https://nebraskalegislature.gov/FloorDocs/Current/PDF/Lobby/activity_final_by_bill.pdf |
| co-2026-HB1263 | Colorado | HB26-1263 | Conversational Artificial Intelligence Service Operator Requirements | monitoring | amending | amending | amending | https://data.colorado.gov/resource/sche-yqzf.json?billnumber=HB26-1263 |
