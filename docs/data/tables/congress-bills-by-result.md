# Bills by result, AI and all

Table `congress-bills-by-result` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One Congress, with either its AI bills or all its bills, by how far they got.

Note: Counts H.R. and S. bills and all joint resolutions, including proposed constitutional amendments. Other resolutions are left out. The rows with all bills include the AI bills.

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
| bills_counted | string | Site AI list or comparison set, counting H.R., S. and all joint resolutions. |
| bills | integer | H.R., S. and joint resolution records, including constitutional amendments. All subjects include 9 reserved numbers in the 118th and 5 in the 119th. |
| became_law | integer | Bills that became public or private laws. The status file of H.R. 766 names a law that is S. 766; it is not counted. |
| private_laws | integer | Of these, private laws, each for one named person. |
| law_per_100 | number | Laws among every 100 bills. |
| passed_both | integer | Both chambers passed a version, including vetoed measures, outside laws in the count. |
| passed_one | integer | Passed only the House or only the Senate. |
| cleared_committee | integer | Reported or ordered reported by a full committee, even unfavorably, without chamber passage. |
| no_committee_vote | integer | Outside the recorded full committee report, order to report and chamber passage groups. Failed votes can occur. |
| no_vote_per_100 | number | These among every 100 bills. |
| looked_for | integer | For the 118th: House and Senate bills that did not become law, each looked for in the 119th. |
| came_back | integer | H.R. and S. matches found by the display or short title and wording test, or by wording alone. |
| came_back_per_100 | number | These among every 100 looked for. |
| same_title | integer | Matches found by display or short title ignoring terminal years, regardless of wording. |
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
| 119-all | 119 | 2025–26 | 2027-01-03 | All bills | 18146 | 167 | 2 | 0.9 | 212 | 802 | 919 | 16046 | 88.4 |  |  |  |  |  |  |  |  | 2026-12-23 |
| 118-ai | 118 | 2023–24 | 2025-01-03 | AI bills | 264 | 4 | 0 | 1.5 | 1 | 11 | 53 | 195 | 73.9 | 260 | 122 | 46.9 | 137 | 52.7 | 252 | 121 | 48.0 | 2026-12-11 |
| 118-all | 118 | 2023–24 | 2025-01-03 | All bills | 16565 | 274 | 0 | 1.7 | 16 | 672 | 1020 | 14583 | 88.0 | 15944 | 8166 | 51.2 | 8392 | 52.6 | 15867 | 8161 | 51.4 | 2026-12-11 |
