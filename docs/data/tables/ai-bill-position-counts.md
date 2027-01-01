# Positions on AI bills, counted

Table `ai-bill-position-counts` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One AI company or group, with the bills it backed and opposed.

Note: The counts depend on which states print positions. They do not show that anyone is for or against regulation.

- Rows: 39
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
| kind | string | Kind of organization. ACLU branches are counted apart and not shown: together they backed 42 state AI bills and opposed 36. |
| organization_id | id | Key of the company on this site. Blank for others. |
| state_for | integer | State AI bills backed, also if amended. Groups are listed from at least 20 bills on one side. TechEquity Action and TechEquity are counted apart: they together backed 47. |
| state_for_outright | integer | Of these, backed without a condition. |
| state_for_if_amended | integer | Of these, backed only if amended. |
| state_against | integer | State AI bills opposed, also unless amended. |
| state_against_outright | integer | Of these, opposed without a condition. |
| state_against_unless_amended | integer | Of these, opposed unless amended. |
| state_no_side | integer | State AI bills on which the latest statement is neutral or takes no side. |
| state_both | integer | State AI bills with opposite sides on the same day. |
| california_for | integer | California bills backed. |
| california_against | integer | California bills opposed. |
| states | integer | States and territories where it is on record. Stated positions on AI bills were found in 51 of 53. |
| top_state | string | Place with the most of its sides. |
| congress_for | integer | AI bills in Congress backed. Read for AI companies only. By name, the 36 bills in Congress are 30 acts. |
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

All 39 rows.

| organization | kind | organization_id | state_for | state_for_outright | state_for_if_amended | state_against | state_against_outright | state_against_unless_amended | state_no_side | state_both | california_for | california_against | states | top_state | congress_for | congress_against | congress_no_side | bills | statements | changed | first_day | last_day | member_companies | member_list | member_sides | member_note | member_page | member_page_read |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Meta | AI company | meta | 0 | 0 | 0 | 10 | 10 | 0 | 21 | 0 | 0 | 0 | 10 | Montana | 5 | 0 | 0 | 36 | 64 | 1 | 2019-02-28 | 2026-05-29 |  |  |  |  |  |  |
| Amazon | AI company | amazon | 0 | 0 | 0 | 6 | 6 | 0 | 16 | 0 | 0 | 0 | 5 | Hawaii | 3 | 0 | 0 | 25 | 39 | 0 | 2019-05-21 | 2026-05-22 |  |  |  |  |  |  |
| Apple | AI company |  | 0 | 0 | 0 | 2 | 2 | 0 | 13 | 0 | 0 | 0 | 5 | Montana | 1 | 0 | 0 | 16 | 22 | 0 | 2022-04-26 | 2026-05-21 |  |  |  |  |  |  |
| IBM | AI company |  | 0 | 0 | 0 | 1 | 1 | 0 | 3 | 0 | 0 | 1 | 2 | California | 15 | 0 | 0 | 19 | 26 | 1 | 2019-02-28 | 2026-07-23 |  |  |  |  |  |  |
| Microsoft | AI company | microsoft | 13 | 12 | 1 | 0 | 0 | 0 | 15 | 0 | 5 | 0 | 14 | California | 17 | 0 | 0 | 45 | 59 | 0 | 2018-09-26 | 2026-12-16 |  |  |  |  |  |  |
| Google | AI company | google | 12 | 12 | 0 | 10 | 9 | 1 | 31 | 0 | 1 | 2 | 11 | Iowa | 14 | 0 | 0 | 67 | 108 | 4 | 2022-02-27 | 2026-12-16 |  |  |  |  |  |  |
| Anthropic | AI company | anthropic | 8 | 8 | 0 | 1 | 1 | 0 | 4 | 0 | 4 | 0 | 4 | California | 3 | 0 | 0 | 16 | 26 | 1 | 2024-07-23 | 2026-08-30 |  |  |  |  |  |  |
| OpenAI | AI company | openai | 8 | 8 | 0 | 2 | 2 | 0 | 2 | 0 | 6 | 1 | 3 | California | 14 | 0 | 1 | 27 | 33 | 1 | 2024-08-21 | 2026-12-16 |  |  |  |  |  |  |
| Nvidia | AI company | nvidia | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  | 0 | 0 | 0 | 0 | 0 | 0 |  |  |  |  |  |  |  |  |
| X Corp | AI company | xai | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  | 3 | 0 | 0 | 3 | 7 | 0 | 2024-02-15 | 2025-04-29 |  |  |  |  |  |  |
| TechNet | Tech trade group |  | 33 | 31 | 2 | 108 | 107 | 1 | 55 | 2 | 18 | 56 | 31 | California | 0 | 0 | 0 | 198 | 457 | 16 | 2019-06-24 | 2026-10-01 | Amazon; Anthropic; Apple; Google; Meta; Nvidia; OpenAI | Amazon, Anthropic, Apple, Google, Meta, Nvidia and OpenAI | Amazon: 2 bills, same side; Anthropic: 5 bills, different sides on 4 (California AB 1405, California SB 53, California SB 813, Nebraska LB 1083); Apple: 1 bill, same side; Google: 10 bills, same side; Meta: 6 bills, same side; OpenAI: 7 bills, different sides on 4 (California AB 3211, California AB 1405, California SB 1119, California SB 813) | Listed as members | https://www.technet.org/our-story/members/ | 2026-12-23 |
| Chamber of Progress | Tech trade group |  | 10 | 8 | 2 | 70 | 68 | 2 | 5 | 0 | 5 | 23 | 17 | California | 0 | 0 | 0 | 85 | 172 | 5 | 2024-01-31 | 2026-08-31 | Amazon; Apple; Google; OpenAI | Amazon, Apple, Google and OpenAI | Amazon: 1 bill, same side; Apple: 1 bill, same side; Google: 5 bills, same side; OpenAI: 2 bills, different sides on 1 (California SB 813) | Listed as partners. The page says no partner sits on its board or votes on its work | https://progresschamber.org/partners/ | 2026-12-23 |
| Computer & Communications Industry Association | Tech trade group |  | 11 | 8 | 3 | 63 | 61 | 2 | 9 | 0 | 5 | 32 | 15 | California | 0 | 0 | 0 | 83 | 219 | 6 | 2023-02-28 | 2026-08-31 | Amazon; Apple; Google; Meta | Amazon, Apple, Google and Meta | Amazon: 2 bills, same side; Apple: 1 bill, same side; Google: 6 bills, different sides on 1 (Hawaii SB 3001); Meta: 4 bills, same side | Listed as members | https://ccianet.org/about/members/ | 2026-12-23 |
| California Chamber of Commerce | Business chamber |  | 8 | 6 | 2 | 60 | 56 | 4 | 1 | 0 | 8 | 60 | 1 | California | 0 | 0 | 0 | 69 | 273 | 10 | 2021-04-07 | 2026-10-01 |  |  |  | No list of members found on its site |  | 2026-12-23 |
| Civil Justice Association of California | Trade group |  | 0 | 0 | 0 | 26 | 25 | 1 | 0 | 0 | 0 | 26 | 1 | California | 0 | 0 | 0 | 26 | 113 | 2 | 2021-06-18 | 2026-08-31 |  |  |  |  |  |  |
| American Property Casualty Insurance Association | Trade group |  | 6 | 3 | 3 | 25 | 24 | 1 | 12 | 0 | 0 | 12 | 13 | California | 0 | 0 | 0 | 43 | 91 | 1 | 2020-02-12 | 2026-08-30 |  |  |  |  |  |  |
| Association of National Advertisers | Trade group |  | 0 | 0 | 0 | 25 | 25 | 0 | 0 | 0 | 0 | 11 | 6 | California | 0 | 0 | 0 | 25 | 63 | 1 | 2020-02-25 | 2026-08-31 | Amazon; IBM; Microsoft | Amazon, IBM and Microsoft | IBM: 1 bill, same side; Microsoft: 2 bills, different sides on 2 (California AB 2930, Minnesota SF 2915) | Listed as members | https://www.ana.net/members/list | 2026-12-23 |
| NetChoice | Tech trade group |  | 2 | 2 | 0 | 24 | 24 | 0 | 2 | 0 | 0 | 6 | 16 | California | 0 | 0 | 0 | 28 | 48 | 0 | 2023-04-09 | 2026-05-12 | Amazon; Google; Meta; OpenAI | Amazon, Google, Meta and OpenAI | Amazon: 2 bills, same side; Google: 5 bills, different sides on 1 (Hawaii SB 3001); Meta: 4 bills, same side; OpenAI: 2 bills, different sides on 1 (California AB 3211) | Listed as members. xAI is listed too | https://netchoice.org/about/#association-members | 2026-12-23 |
| Insights Association | Trade group |  | 2 | 2 | 0 | 21 | 19 | 2 | 2 | 0 | 2 | 21 | 3 | California | 0 | 0 | 0 | 25 | 95 | 5 | 2021-04-07 | 2026-08-31 |  |  |  |  |  |  |
| California Retailers Association | Trade group |  | 0 | 0 | 0 | 21 | 21 | 0 | 0 | 0 | 0 | 21 | 1 | California | 0 | 0 | 0 | 21 | 86 | 1 | 2021-06-18 | 2026-08-31 |  |  |  |  |  |  |
| National Association of Mutual Insurance Companies | Trade group |  | 3 | 1 | 2 | 20 | 20 | 0 | 3 | 0 | 0 | 10 | 11 | California | 0 | 0 | 0 | 26 | 75 | 2 | 2021-02-28 | 2026-08-30 |  |  |  |  |  |  |
| Software & Information Industry Association | Tech trade group |  | 3 | 2 | 1 | 20 | 20 | 0 | 0 | 0 | 3 | 17 | 4 | California | 0 | 0 | 0 | 23 | 86 | 5 | 2023-04-09 | 2026-08-31 |  |  |  |  |  |  |
| Oakland Privacy | Civil rights or consumer group |  | 50 | 46 | 4 | 6 | 6 | 0 | 1 | 0 | 50 | 6 | 1 | California | 0 | 0 | 0 | 57 | 191 | 3 | 2021-04-07 | 2026-10-01 |  |  |  |  |  |  |
| Transparency Coalition | Civil rights or consumer group |  | 43 | 42 | 1 | 0 | 0 | 0 | 0 | 0 | 24 | 0 | 9 | California | 0 | 0 | 0 | 43 | 100 | 0 | 2024-04-21 | 2026-09-28 |  |  |  |  |  |  |
| California Federation of Labor Unions | Union |  | 40 | 40 | 0 | 1 | 1 | 0 | 0 | 0 | 40 | 1 | 1 | California | 0 | 0 | 0 | 41 | 160 | 0 | 2019-04-29 | 2026-10-01 |  |  |  |  |  |  |
| TechEquity Action | Civil rights or consumer group |  | 40 | 39 | 1 | 2 | 2 | 0 | 0 | 0 | 37 | 1 | 3 | California | 0 | 0 | 0 | 42 | 144 | 0 | 2024-04-14 | 2026-10-01 |  |  |  |  |  |  |
| Public Citizen | Civil rights or consumer group |  | 34 | 34 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 18 | Michigan | 0 | 0 | 0 | 34 | 54 | 0 | 2023-10-17 | 2026-09-28 |  |  |  |  |  |  |
| CFT, a teachers’ union in California | Union |  | 31 | 30 | 1 | 0 | 0 | 0 | 0 | 0 | 31 | 0 | 1 | California | 0 | 0 | 0 | 31 | 133 | 0 | 2022-04-19 | 2026-10-01 |  |  |  |  |  |  |
| California Initiative for Technology and Democracy | Civil rights or consumer group |  | 29 | 29 | 0 | 1 | 1 | 0 | 0 | 0 | 29 | 1 | 1 | California | 0 | 0 | 0 | 30 | 105 | 0 | 2024-04-08 | 2026-08-31 |  |  |  |  |  |  |
| Maryland Legislative Coalition | Civil rights or consumer group |  | 28 | 28 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | Maryland | 0 | 0 | 0 | 28 | 33 | 0 | 2024-02-20 | 2026-04-01 |  |  |  |  |  |  |
| SEIU California | Union |  | 28 | 27 | 1 | 1 | 1 | 0 | 0 | 0 | 28 | 1 | 1 | California | 0 | 0 | 0 | 29 | 103 | 0 | 2022-04-19 | 2026-10-01 |  |  |  |  |  |  |
| AARP | Civil rights or consumer group |  | 27 | 27 | 0 | 2 | 2 | 0 | 3 | 0 | 4 | 0 | 11 | Colorado | 0 | 0 | 0 | 32 | 60 | 1 | 2021-02-28 | 2026-05-06 |  |  |  |  |  |  |
| Consumer Reports | Civil rights or consumer group |  | 27 | 17 | 10 | 1 | 0 | 1 | 4 | 0 | 7 | 0 | 9 | California | 0 | 0 | 0 | 32 | 59 | 2 | 2021-04-07 | 2026-08-31 |  |  |  |  |  |  |
| Electronic Privacy Information Center | Civil rights or consumer group |  | 24 | 21 | 3 | 3 | 3 | 0 | 1 | 0 | 6 | 0 | 8 | Maryland | 0 | 0 | 0 | 28 | 51 | 0 | 2021-07-09 | 2026-08-31 |  |  |  |  |  |  |
| California School Employees Association | Union |  | 23 | 23 | 0 | 0 | 0 | 0 | 0 | 0 | 23 | 0 | 1 | California | 0 | 0 | 0 | 23 | 102 | 0 | 2022-04-19 | 2026-08-31 |  |  |  |  |  |  |
| New York State AFL-CIO | Union |  | 22 | 22 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 1 | New York | 0 | 0 | 0 | 23 | 43 | 0 |  |  |  |  |  |  |  |  |
| SAG-AFTRA | Union |  | 21 | 21 | 0 | 1 | 0 | 1 | 0 | 0 | 12 | 0 | 5 | California | 0 | 0 | 0 | 22 | 64 | 1 | 2019-04-29 | 2026-08-31 |  |  |  |  |  |  |
| California Nurses Association | Union |  | 20 | 18 | 2 | 2 | 2 | 0 | 1 | 0 | 20 | 1 | 2 | California | 0 | 0 | 0 | 23 | 84 | 1 | 2022-04-19 | 2026-08-31 |  |  |  |  |  |  |
| Common Sense Media | Civil rights or consumer group |  | 20 | 20 | 0 | 0 | 0 | 0 | 0 | 0 | 14 | 0 | 6 | California | 0 | 0 | 0 | 20 | 60 | 0 | 2022-04-18 | 2026-08-31 |  |  |  |  |  |  |
