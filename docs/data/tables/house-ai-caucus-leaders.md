# House AI caucuses: leaders

Table `house-ai-caucus-leaders` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One leader of a House caucus with AI in its name.

Note: A person who leads two caucuses has two rows.

- Rows: 7
- CSV: [house-ai-caucus-leaders.csv](house-ai-caucus-leaders.csv)
- Key: `entry_id`
- Shown on the site at: `#/analysis/what-became-of-the-house-ai-plan`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| bioguide | ai-chip-bill-members | bioguide | 7 | 0 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| entry_id | id | Number of the row. |
| caucus | string | Name of the caucus as registered. |
| member | string | Name of the member. |
| bioguide | id | Number in the Biographical Directory of Congress. |
| person | string | Party and state in words. |
| party | string | D Democrat, R Republican. |
| state | string | State, two letters. |
| next_house | string | yes if the member is on the Clerk’s list for the next Congress. |
| on_task_force | string | yes if the leader was a member of the task force. |
| list_day | date | Day of the list. |
| list_url | url | Address of the House’s list of caucuses and their leaders. |
| clerk_day | date | Day of the Clerk’s list used for next_house. |

## Rows

All 7 rows.

| entry_id | caucus | member | bioguide | person | party | state | next_house | on_task_force | list_day | list_url | clerk_day |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Congressional Artificial Intelligence Caucus | Donald S. Beyer, Jr. | B001292 | Democrat · VA | D | VA | yes | yes | 2026-12-14 | https://cha.house.gov/sites/evo-subsites/cha.house.gov/files/evo-media-document/119th-congress-cmo-list-57.pdf | 2026-12-17 |
| 2 | Congressional Artificial Intelligence Caucus | Jay Obernolte | O000019 | Republican · CA | R | CA | yes | yes | 2026-12-14 | https://cha.house.gov/sites/evo-subsites/cha.house.gov/files/evo-media-document/119th-congress-cmo-list-57.pdf | 2026-12-17 |
| 3 | Congressional Artificial Intelligence Caucus | Michael T. McCaul | M001157 | Republican · TX | R | TX | no | no | 2026-12-14 | https://cha.house.gov/sites/evo-subsites/cha.house.gov/files/evo-media-document/119th-congress-cmo-list-57.pdf | 2026-12-17 |
| 4 | Congressional Artificial Intelligence Caucus | Doris O. Matsui | M001163 | Democrat · CA | D | CA | yes | no | 2026-12-14 | https://cha.house.gov/sites/evo-subsites/cha.house.gov/files/evo-media-document/119th-congress-cmo-list-57.pdf | 2026-12-17 |
| 5 | Congressional AI Safety and Innovation Caucus | George Whitesides | W000830 | Democrat · CA | D | CA | yes | no | 2026-12-14 | https://cha.house.gov/sites/evo-subsites/cha.house.gov/files/evo-media-document/119th-congress-cmo-list-57.pdf | 2026-12-17 |
| 6 | Congressional AI Safety and Innovation Caucus | Nathaniel Moran | M001224 | Republican · TX | R | TX | yes | no | 2026-12-14 | https://cha.house.gov/sites/evo-subsites/cha.house.gov/files/evo-media-document/119th-congress-cmo-list-57.pdf | 2026-12-17 |
| 7 | Congressional AI Safety and Innovation Caucus | Donald S. Beyer, Jr. | B001292 | Democrat · VA | D | VA | yes | yes | 2026-12-14 | https://cha.house.gov/sites/evo-subsites/cha.house.gov/files/evo-media-document/119th-congress-cmo-list-57.pdf | 2026-12-17 |
