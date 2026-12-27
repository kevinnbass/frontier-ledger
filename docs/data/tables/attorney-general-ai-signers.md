# Signers of these acts

Table `attorney-general-ai-signers` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One office that took part in one of these acts.

Note: One paper with many signers has many lines: count distinct act_id for acts.

- Rows: 727
- CSV: [attorney-general-ai-signers.csv](attorney-general-ai-signers.csv)
- Key: `act_id`, `state`
- Shown on the site at: `#/analysis/state-attorneys-general-on-ai`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| act_id | attorney-general-ai-acts | act_id | 727 | 0 |
| state | attorney-general-ai-states | state | 705 | 22 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| act_id | id | The act in attorney-general-ai-acts. |
| date | date | Day of the act. |
| kind | string | Kind of the act. |
| state | string | State, district or territory of the office. |
| place | string | state, district or territory. |
| office_holder | string | Attorney general on that day. Blank for territories. |
| title_in_own_list | string | For Montana, Oregon and Pennsylvania: yes if the office’s list of releases has a title on this joint paper. Blank elsewhere. |
| party | string | Democrat or Republican as the two party associations list the person, or not counted. |
| source_url | url | Address of the paper that names the state. |

## Rows

First 20 of 727 rows. The whole table is the CSV.

| act_id | date | kind | state | place | office_holder | title_in_own_list | party | source_url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| ntia-2023 | 2023-06-12 | Joint letter | Arizona | state | Kris Mayes |  | Democrat | https://coag.gov/press-releases/6-13-23/ |
| ntia-2023 | 2023-06-12 | Joint letter | Arkansas | state | Tim Griffin |  | Republican | https://coag.gov/press-releases/6-13-23/ |
| ntia-2023 | 2023-06-12 | Joint letter | California | state | Rob Bonta |  | Democrat | https://coag.gov/press-releases/6-13-23/ |
| ntia-2023 | 2023-06-12 | Joint letter | Colorado | state | Phil Weiser |  | Democrat | https://coag.gov/press-releases/6-13-23/ |
| ntia-2023 | 2023-06-12 | Joint letter | Connecticut | state | William Tong |  | Democrat | https://coag.gov/press-releases/6-13-23/ |
| ntia-2023 | 2023-06-12 | Joint letter | Delaware | state | Kathy Jennings |  | Democrat | https://coag.gov/press-releases/6-13-23/ |
| ntia-2023 | 2023-06-12 | Joint letter | District of Columbia | district | Brian Schwalb |  | Democrat | https://coag.gov/press-releases/6-13-23/ |
| ntia-2023 | 2023-06-12 | Joint letter | Illinois | state | Kwame Raoul |  | Democrat | https://coag.gov/press-releases/6-13-23/ |
| ntia-2023 | 2023-06-12 | Joint letter | Maine | state | Aaron Frey |  | Democrat | https://coag.gov/press-releases/6-13-23/ |
| ntia-2023 | 2023-06-12 | Joint letter | Minnesota | state | Keith Ellison |  | Democrat | https://coag.gov/press-releases/6-13-23/ |
| ntia-2023 | 2023-06-12 | Joint letter | Nevada | state | Aaron Ford |  | Democrat | https://coag.gov/press-releases/6-13-23/ |
| ntia-2023 | 2023-06-12 | Joint letter | New Jersey | state | Matthew Platkin |  | Democrat | https://coag.gov/press-releases/6-13-23/ |
| ntia-2023 | 2023-06-12 | Joint letter | New York | state | Letitia James |  | Democrat | https://coag.gov/press-releases/6-13-23/ |
| ntia-2023 | 2023-06-12 | Joint letter | North Carolina | state | Josh Stein |  | Democrat | https://coag.gov/press-releases/6-13-23/ |
| ntia-2023 | 2023-06-12 | Joint letter | Ohio | state | Dave Yost |  | Republican | https://coag.gov/press-releases/6-13-23/ |
| ntia-2023 | 2023-06-12 | Joint letter | Oklahoma | state | Gentner Drummond |  | Republican | https://coag.gov/press-releases/6-13-23/ |
| ntia-2023 | 2023-06-12 | Joint letter | Pennsylvania | state | Michelle Henry | no | Democrat | https://coag.gov/press-releases/6-13-23/ |
| ntia-2023 | 2023-06-12 | Joint letter | South Carolina | state | Alan Wilson |  | Republican | https://coag.gov/press-releases/6-13-23/ |
| ntia-2023 | 2023-06-12 | Joint letter | South Dakota | state | Marty Jackley |  | Republican | https://coag.gov/press-releases/6-13-23/ |
| ntia-2023 | 2023-06-12 | Joint letter | Tennessee | state | Jonathan Skrmetti |  | Republican | https://coag.gov/press-releases/6-13-23/ |
