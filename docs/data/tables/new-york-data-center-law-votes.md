# New York: votes on the data center law

Table `new-york-data-center-law-votes` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One party in one chamber, or a whole chamber.

Note: The row of all members is the sum of the parties; never add both.

- Rows: 4
- CSV: [new-york-data-center-law-votes.csv](new-york-data-center-law-votes.csv)
- Key: `row_id`
- Shown on the site at: `#/analysis/laws-that-pause-data-centers`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| row_id | id | Chamber and party. |
| chamber | string | Assembly or Senate. |
| party | string | Party, or all members. |
| yes | integer | Votes for the bill. |
| no | integer | Number of votes against the bill. |
| excused | integer | Absent or excused. |
| vote_day | date | Day of the vote. |
| source_url | url | Page with the vote. |

## Rows

All 4 rows.

| row_id | chamber | party | yes | no | excused | vote_day | source_url |
| --- | --- | --- | --- | --- | --- | --- | --- |
| assembly-democrats | Assembly | Democrats | 93 | 3 | 7 | 2026-06-04 | https://assembly.state.ny.us/leg/?default_fld=&leg_video=&bn=A11560&term=2025&Summary=Y&Actions=Y&Memo=Y&Text=Y |
| assembly-republicans | Assembly | Republicans | 10 | 35 | 2 | 2026-06-04 | https://assembly.state.ny.us/leg/?default_fld=&leg_video=&bn=A11560&term=2025&Summary=Y&Actions=Y&Memo=Y&Text=Y |
| assembly-all | Assembly | All members | 103 | 38 | 9 | 2026-06-04 | https://assembly.state.ny.us/leg/?default_fld=&leg_video=&bn=A11560&term=2025&Summary=Y&Actions=Y&Memo=Y&Text=Y |
| senate-all | Senate | All members | 43 | 17 | 3 | 2026-06-04 | https://www.nysenate.gov/legislation/bills/2025/S10642 |
