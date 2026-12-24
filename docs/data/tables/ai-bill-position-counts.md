# Positions on AI bills, counted

Table `ai-bill-position-counts` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One AI company or group, with the bills it backed and opposed.

Note: The counts depend on which states print positions. They do not show that anyone is for or against regulation.

- Rows: 35
- CSV: [ai-bill-position-counts.csv](ai-bill-position-counts.csv)
- Key: `organization`
- Shown on the site at: `#/analysis/who-opposes-state-ai-bills`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| organization_id | organizations | organization_id | 8 | 0 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| organization | id | Company or group under one name. |
| kind | string | Kind of organization. ACLU branches are counted apart and not shown: together they backed 38 state AI bills and opposed 29. |
| organization_id | id | Key of the company on this site. Blank for others. |
| state_for | integer | State AI bills backed, also if amended. Groups are listed from at least 20 bills on one side. TechEquity Action and TechEquity are counted apart: they together backed 48. |
| state_for_outright | integer | Of these, backed without a condition. |
| state_for_if_amended | integer | Of these, backed only if amended. |
| state_against | integer | State AI bills opposed, also unless amended. |
| state_against_outright | integer | Of these, opposed without a condition. |
| state_against_unless_amended | integer | Of these, opposed unless amended. |
| state_no_side | integer | State AI bills on which the latest statement is neutral or takes no side. |
| state_both | integer | State AI bills with opposite sides on the same day. |
| california_for | integer | California bills backed. |
| california_against | integer | California bills opposed. |
| states | integer | States and territories where it is on record. Stated positions on AI bills were found in 35 of 53. |
| top_state | string | Place with the most of its sides. |
| congress_for | integer | AI bills in Congress backed. Read for AI companies only. By name, the 33 bills in Congress are 27 acts. |
| congress_against | integer | AI bills in Congress opposed. Read for AI companies only. |
| congress_no_side | integer | AI bills in Congress without a side. Chip export bills: the Chip Security Act, the AI OVERWATCH Act and the MATCH Act. They are left out of all counts, and so is the American Foundries Act of 2020, which IBM backed. |
| bills | integer | All bills counted, from statements collected through Dec. 23, 2026. |
| statements | integer | Statements on these bills. |
| changed | integer | Bills on which statements of different days differ. Montana prints several marks for one filer, so this is not always a change of mind. |
| first_day | date | Day of the oldest dated statement. |
| last_day | date | Day of the newest dated statement. |
| member_companies | list | AI companies of this site that the group’s own page lists. |
| member_list | string | The same in words. |
| member_sides | string | State bills on which the group and a listed company both took a side. A member need not share the group’s position. |
| member_note | string | What the group’s page says. |
| member_page | url | The group’s page. |
| member_page_read | date | Day the page was read. |

## Rows

All 35 rows.

| organization | kind | organization_id | state_for | state_for_outright | state_for_if_amended | state_against | state_against_outright | state_against_unless_amended | state_no_side | state_both | california_for | california_against | states | top_state | congress_for | congress_against | congress_no_side | bills | statements | changed | first_day | last_day | member_companies | member_list | member_sides | member_note | member_page | member_page_read |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Meta | AI company | meta | 0 | 0 | 0 | 8 | 8 | 0 | 21 | 0 | 0 | 0 | 8 | Montana | 4 | 0 | 0 | 33 | 61 | 1 | 2019-02-28 | 2026-05-29 |  |  |  |  |  |  |
| Amazon | AI company | amazon | 0 | 0 | 0 | 6 | 6 | 0 | 16 | 0 | 0 | 0 | 5 | Hawaii | 3 | 0 | 0 | 25 | 39 | 0 | 2019-05-21 | 2026-05-22 |  |  |  |  |  |  |
| Apple | AI company |  | 0 | 0 | 0 | 2 | 2 | 0 | 13 | 0 | 0 | 0 | 5 | Montana | 1 | 0 | 0 | 16 | 22 | 0 | 2022-04-26 | 2026-05-21 |  |  |  |  |  |  |
| IBM | AI company |  | 0 | 0 | 0 | 1 | 1 | 0 | 3 | 0 | 0 | 1 | 2 | California | 15 | 0 | 0 | 19 | 26 | 1 | 2019-02-28 | 2026-07-23 |  |  |  |  |  |  |
| Google | AI company | google | 12 | 12 | 0 | 10 | 9 | 1 | 31 | 0 | 1 | 2 | 11 | Iowa | 14 | 0 | 0 | 67 | 108 | 4 | 2022-02-27 | 2026-12-16 |  |  |  |  |  |  |
| Microsoft | AI company | microsoft | 11 | 11 | 0 | 0 | 0 | 0 | 12 | 0 | 4 | 0 | 12 | California | 15 | 0 | 0 | 38 | 51 | 0 | 2018-09-26 | 2026-12-16 |  |  |  |  |  |  |
| Anthropic | AI company | anthropic | 8 | 8 | 0 | 1 | 1 | 0 | 4 | 0 | 4 | 0 | 4 | California | 3 | 0 | 0 | 16 | 26 | 1 | 2024-07-23 | 2026-08-30 |  |  |  |  |  |  |
| OpenAI | AI company | openai | 4 | 4 | 0 | 2 | 2 | 0 | 2 | 0 | 2 | 1 | 3 | California | 12 | 0 | 0 | 20 | 26 | 1 | 2024-08-21 | 2026-12-16 |  |  |  |  |  |  |
| Nvidia | AI company | nvidia | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  | 0 | 0 | 0 | 0 | 0 | 0 |  |  |  |  |  |  |  |  |
| X Corp | AI company | xai | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  | 3 | 0 | 0 | 3 | 7 | 0 | 2024-02-15 | 2025-04-29 |  |  |  |  |  |  |
| TechNet | Tech trade group |  | 30 | 28 | 2 | 92 | 91 | 1 | 46 | 2 | 16 | 55 | 24 | California | 0 | 0 | 0 | 170 | 426 | 16 | 2019-06-24 | 2026-10-01 | Amazon; Anthropic; Apple; Google; Meta; Nvidia; OpenAI | Amazon, Anthropic, Apple, Google, Meta, Nvidia and OpenAI | Amazon: 2 bills, same side; Anthropic: 5 bills, different sides on 4 (California AB 1405, California SB 53, California SB 813, Nebraska LB 1083); Google: 10 bills, same side; Meta: 3 bills, same side; OpenAI: 4 bills, different sides on 1 (California AB 3211) | Listed as members | https://www.technet.org/our-story/members/ | 2026-12-23 |
| Computer & Communications Industry Association | Tech trade group |  | 10 | 8 | 2 | 61 | 59 | 2 | 7 | 0 | 5 | 32 | 14 | California | 0 | 0 | 0 | 78 | 213 | 6 | 2023-02-28 | 2026-08-31 | Amazon; Apple; Google; Meta | Amazon, Apple, Google and Meta | Amazon: 2 bills, same side; Apple: 1 bill, same side; Google: 6 bills, different sides on 1 (Hawaii SB 3001); Meta: 4 bills, same side | Listed as members | https://ccianet.org/about/members/ | 2026-12-23 |
| Chamber of Progress | Tech trade group |  | 10 | 8 | 2 | 60 | 59 | 1 | 4 | 0 | 5 | 23 | 14 | California | 0 | 0 | 0 | 74 | 160 | 5 | 2024-01-31 | 2026-08-31 | Amazon; Apple; Google; OpenAI | Amazon, Apple, Google and OpenAI | Amazon: 1 bill, same side; Apple: 1 bill, same side; Google: 5 bills, same side; OpenAI: 1 bill, same side | Listed as partners. The page says no partner sits on its board or votes on its work | https://progresschamber.org/partners/ | 2026-12-23 |
| California Chamber of Commerce | Business chamber |  | 8 | 6 | 2 | 60 | 56 | 4 | 0 | 0 | 8 | 60 | 1 | California | 0 | 0 | 0 | 68 | 272 | 10 | 2021-04-07 | 2026-10-01 |  |  |  | No list of members found on its site |  | 2026-12-23 |
| Civil Justice Association of California | Trade group |  | 0 | 0 | 0 | 26 | 25 | 1 | 0 | 0 | 0 | 26 | 1 | California | 0 | 0 | 0 | 26 | 113 | 2 | 2021-06-18 | 2026-08-31 |  |  |  |  |  |  |
| American Property Casualty Insurance Association | Trade group |  | 6 | 3 | 3 | 23 | 22 | 1 | 10 | 0 | 0 | 12 | 10 | California | 0 | 0 | 0 | 39 | 87 | 1 | 2020-02-12 | 2026-08-30 |  |  |  |  |  |  |
| Insights Association | Trade group |  | 2 | 2 | 0 | 21 | 19 | 2 | 1 | 0 | 2 | 21 | 2 | California | 0 | 0 | 0 | 24 | 94 | 5 | 2021-04-07 | 2026-08-31 |  |  |  |  |  |  |
| California Retailers Association | Trade group |  | 0 | 0 | 0 | 21 | 21 | 0 | 0 | 0 | 0 | 21 | 1 | California | 0 | 0 | 0 | 21 | 86 | 1 | 2021-06-18 | 2026-08-31 |  |  |  |  |  |  |
| National Association of Mutual Insurance Companies | Trade group |  | 2 | 1 | 1 | 20 | 20 | 0 | 2 | 0 | 0 | 10 | 10 | California | 0 | 0 | 0 | 24 | 73 | 2 | 2021-02-28 | 2026-08-30 |  |  |  |  |  |  |
| Association of National Advertisers | Trade group |  | 0 | 0 | 0 | 20 | 20 | 0 | 0 | 0 | 0 | 11 | 4 | California | 0 | 0 | 0 | 20 | 58 | 1 | 2020-02-25 | 2026-08-31 | Amazon; IBM; Microsoft | Amazon, IBM and Microsoft | IBM: 1 bill, same side; Microsoft: 1 bill, different sides on 1 (California AB 2930) | Listed as members | https://www.ana.net/members/list | 2026-12-23 |
| Oakland Privacy | Civil rights or consumer group |  | 49 | 45 | 4 | 6 | 6 | 0 | 0 | 0 | 49 | 6 | 1 | California | 0 | 0 | 0 | 55 | 189 | 3 | 2021-04-07 | 2026-10-01 |  |  |  |  |  |  |
| TechEquity Action | Civil rights or consumer group |  | 40 | 39 | 1 | 2 | 2 | 0 | 0 | 0 | 37 | 1 | 3 | California | 0 | 0 | 0 | 42 | 144 | 0 | 2024-04-14 | 2026-10-01 |  |  |  |  |  |  |
| Transparency Coalition | Civil rights or consumer group |  | 39 | 38 | 1 | 0 | 0 | 0 | 0 | 0 | 24 | 0 | 7 | California | 0 | 0 | 0 | 39 | 96 | 0 | 2024-04-21 | 2026-08-31 |  |  |  |  |  |  |
| California Federation of Labor Unions | Union |  | 38 | 38 | 0 | 1 | 1 | 0 | 0 | 0 | 38 | 1 | 1 | California | 0 | 0 | 0 | 39 | 158 | 0 | 2022-04-19 | 2026-10-01 |  |  |  |  |  |  |
| CFT, a teachers’ union in California | Union |  | 31 | 30 | 1 | 0 | 0 | 0 | 0 | 0 | 31 | 0 | 1 | California | 0 | 0 | 0 | 31 | 133 | 0 | 2022-04-19 | 2026-10-01 |  |  |  |  |  |  |
| SEIU California | Union |  | 28 | 27 | 1 | 1 | 1 | 0 | 0 | 0 | 28 | 1 | 1 | California | 0 | 0 | 0 | 29 | 103 | 0 | 2022-04-19 | 2026-10-01 |  |  |  |  |  |  |
| AARP | Civil rights or consumer group |  | 27 | 27 | 0 | 2 | 2 | 0 | 3 | 0 | 4 | 0 | 11 | Colorado | 0 | 0 | 0 | 32 | 60 | 1 | 2021-02-28 | 2026-05-06 |  |  |  |  |  |  |
| California Initiative for Technology and Democracy | Civil rights or consumer group |  | 27 | 27 | 0 | 1 | 1 | 0 | 0 | 0 | 27 | 1 | 1 | California | 0 | 0 | 0 | 28 | 103 | 0 | 2024-04-08 | 2026-08-31 |  |  |  |  |  |  |
| California School Employees Association | Union |  | 23 | 23 | 0 | 0 | 0 | 0 | 0 | 0 | 23 | 0 | 1 | California | 0 | 0 | 0 | 23 | 102 | 0 | 2022-04-19 | 2026-08-31 |  |  |  |  |  |  |
| Maryland Legislative Coalition | Civil rights or consumer group |  | 23 | 23 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | Maryland | 0 | 0 | 0 | 23 | 28 | 0 | 2024-02-20 | 2026-03-12 |  |  |  |  |  |  |
| Public Citizen | Civil rights or consumer group |  | 23 | 23 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 13 | Michigan | 0 | 0 | 0 | 23 | 43 | 0 | 2023-10-17 | 2026-08-30 |  |  |  |  |  |  |
| Consumer Reports | Civil rights or consumer group |  | 22 | 15 | 7 | 0 | 0 | 0 | 3 | 0 | 7 | 0 | 6 | California | 0 | 0 | 0 | 25 | 52 | 2 | 2021-04-07 | 2026-08-31 |  |  |  |  |  |  |
| New York State AFL-CIO | Union |  | 22 | 22 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 1 | New York | 0 | 0 | 0 | 23 | 43 | 0 |  |  |  |  |  |  |  |  |
| California Nurses Association | Union |  | 20 | 18 | 2 | 2 | 2 | 0 | 1 | 0 | 20 | 1 | 2 | California | 0 | 0 | 0 | 23 | 84 | 1 | 2022-04-19 | 2026-08-31 |  |  |  |  |  |  |
| Electronic Privacy Information Center | Civil rights or consumer group |  | 20 | 17 | 3 | 2 | 2 | 0 | 1 | 0 | 6 | 0 | 6 | Maryland | 0 | 0 | 0 | 23 | 46 | 0 | 2021-07-09 | 2026-08-31 |  |  |  |  |  |  |
