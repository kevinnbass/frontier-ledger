# Bills by result, AI and all

Table `congress-bills-by-result` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One Congress, with either its AI bills or all its bills, by how far they got.

Note: Counts bills that can become law (H.R., S. and joint resolutions). Other resolutions are left out. The rows with all bills include the AI bills.

- Rows: 4
- CSV: [congress-bills-by-result.csv](congress-bills-by-result.csv)
- Key: `result_id`
- Shown on the site at: `#/analysis/ai-bills-ending-in-january`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| result_id | id | Congress and group. |
| congress | integer | Number of the Congress. |
| years | string | Years of the Congress. |
| ends_on | date | Day on which the Congress ends. |
| bills_counted | string | AI bills or All bills. |
| bills | integer | House and Senate bills and joint resolutions introduced. |
| became_law | integer | Bills that became public or private laws. The status file of H.R. 766 names a law that is S. 766; it is not counted. |
| private_laws | integer | Of these, private laws, each for one named person. |
| law_per_100 | number | Laws among every 100 bills. |
| passed_both | integer | Passed both chambers and not law when read. For the 118th Congress these are vetoed bills and bills whose two versions were not reconciled. |
| passed_one | integer | Passed only the House or only the Senate. |
| cleared_committee | integer | Approved by a committee, or written and reported by it, and no further. |
| no_committee_vote | integer | No committee vote to approve in the official file, and no vote of a chamber to pass. |
| no_vote_per_100 | number | These among every 100 bills. |
| looked_for | integer | For the 118th: House and Senate bills that did not become law, each looked for in the 119th. |
| came_back | integer | Of these, bills introduced again in the 119th by the rule of ai-bills-at-the-end. |
| came_back_per_100 | number | These among every 100 looked for. |
| same_title | integer | Of these, bills with the same title in the 119th, whatever the wording. |
| same_title_per_100 | number | These among every 100 looked for. |
| without_yearly_looked | integer | Bills looked for, without yearly defense, intelligence and spending bills. |
| without_yearly_back | integer | Of these, bills that came back. |
| without_yearly_per_100 | number | These among every 100. |
| status_read | date | Day to which the status files were read. For all bills of the 119th, the day the files were saved; their laws are counted to the day in the row on AI bills. |

## Rows

All 4 rows.

| result_id | congress | years | ends_on | bills_counted | bills | became_law | private_laws | law_per_100 | passed_both | passed_one | cleared_committee | no_committee_vote | no_vote_per_100 | looked_for | came_back | came_back_per_100 | same_title | same_title_per_100 | without_yearly_looked | without_yearly_back | without_yearly_per_100 | status_read |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 119-ai | 119 | 2025–26 | 2027-01-03 | AI bills | 498 | 7 | 0 | 1.4 | 5 | 22 | 52 | 412 | 82.7 |  |  |  |  |  |  |  |  | 2026-12-24 |
| 119-all | 119 | 2025–26 | 2027-01-03 | All bills | 18113 | 167 | 2 | 0.9 | 209 | 805 | 919 | 16013 | 88.4 |  |  |  |  |  |  |  |  | 2026-12-23 |
| 118-ai | 118 | 2023–24 | 2025-01-03 | AI bills | 264 | 4 | 0 | 1.5 | 1 | 11 | 53 | 195 | 73.9 | 260 | 122 | 46.9 | 137 | 52.7 | 252 | 121 | 48.0 | 2026-12-11 |
| 118-all | 118 | 2023–24 | 2025-01-03 | All bills | 16565 | 274 | 0 | 1.7 | 16 | 672 | 1020 | 14583 | 88.0 | 15944 | 8166 | 51.2 | 8392 | 52.6 | 15867 | 8161 | 51.4 | 2026-12-11 |
