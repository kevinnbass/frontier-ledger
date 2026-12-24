# AI bills on the floor, in brief

Table `ai-bills-floor-summary` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One count of AI and chip export bills on the floor of Congress since January 2019.

Note: Separate counts. One counts bills in ai-bills introduced since January 2019. The other counts each time a chamber passed a bill or resolution, under the rule of ai-roll-call-votes. Do not add them. The two rows on a Medicare payment test are the tally of a vote that was read and left out.

- Rows: 11
- CSV: [ai-bills-floor-summary.csv](ai-bills-floor-summary.csv)
- Key: `row_id`
- Shown on the site at: `#/analysis/how-congress-voted-on-ai`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| row_id | id | Short key of the count. |
| counted | string | What is counted: bills in ai-bills, times a chamber passed a bill or resolution, or the votes in one Senate vote left out. |
| label | string | Step, way of passing or side of the vote. |
| count | integer | Number of bills, of times or of votes. |

## Rows

All 11 rows.

| row_id | counted | label | count |
| --- | --- | --- | --- |
| introduced | Bills in this site’s table since January 2019 | Introduced | 575 |
| passed | Bills in this site’s table since January 2019 | Passed the House or the Senate | 29 |
| recorded | Bills in this site’s table since January 2019 | Had a recorded vote of its own | 6 |
| law | Bills in this site’s table since January 2019 | Became law | 3 |
| by-voice | Times a chamber passed a bill or resolution | By voice vote | 17 |
| by-consent | Times a chamber passed a bill or resolution | By unanimous consent or without objection | 11 |
| by-roll-call | Times a chamber passed a bill or resolution | By a recorded vote on that bill alone | 7 |
| in-a-group | Times a chamber passed a bill or resolution | By a recorded vote on several bills at once | 1 |
| committee | Bills in this site’s table since January 2019 | Had a recorded vote in a House committee | 40 |
| left-out-yes | Senate vote of July 16, 2026 on a Medicare payment test, read and left out | Voted yes | 46 |
| left-out-no | Senate vote of July 16, 2026 on a Medicare payment test, read and left out | Voted no | 50 |
