# Committee leaders and gifts

Table `committee-leaders-gifts` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One chair or ranking member on the selected committees, with personal gifts to linked committees.

Note: Titles come from the latest seats roster that lists the office. The year column uses Nov. 30, 2025 through Nov. 30, 2026, inclusive. The other amount uses all dates. Joint fundraising committees may route shares to other participants. See owned_usd in contributions for receipts of the leaders’ own committees.

- Rows: 8
- CSV: [committee-leaders-gifts.csv](committee-leaders-gifts.csv)
- Key: `bioguide`
- Shown on the site at: `#/analysis/eight-leaders`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| bioguide | members | bioguide | 8 | 0 |
| member_key | members | member_key | 8 | 0 |
| bioguide,title,title_roster_date | seats | member_id,title,date | 8 | 0 |
| bioguide | contributions | bioguide | 7 | 1 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| bioguide | id | Member's Bioguide id. Key. Joins members.bioguide. |
| member_key | id | Key for the leader in members.member_key. |
| member | string | Member's name as the members table gives it. |
| party | string | Party letter from the members table. |
| committee | string | Committee name from the later roster, with each leader’s title dated separately. |
| title | string | Title on the committee as the seats roster lists it. |
| title_roster_date | date | Date of the seats roster naming this member in this office. |
| employee_usd | usd | Net personal gifts to linked committees on the Employees line of the contributions ledger. |
| employee_lines | integer | Number of filing entries used for the linked amount, including adjustments. |
| employee_usd_2025_11_30_to_2026_11_30 | usd | Same linked amount, gift dates Nov. 30, 2025 to Nov. 30, 2026 only. |
| first_date | date | Earliest gift date of those lines. Empty when none. |
| last_date | date | Latest gift date of those lines. Empty when none. |

## Rows

All 8 rows.

| bioguide | member_key | member | party | committee | title | title_roster_date | employee_usd | employee_lines | employee_usd_2025_11_30_to_2026_11_30 | first_date | last_date |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| M001199 | mast | Brian J. Mast | R | Committee on Foreign Affairs | Chair | 2026-12-07 | 57000.00 | 10 | 52000.00 | 2025-10-06 | 2026-05-11 |
| M001137 | meeks | Gregory W. Meeks | D | Committee on Foreign Affairs | Ranking Member | 2026-04-16 | 53000.00 | 11 | 25000.00 | 2025-10-10 | 2026-06-29 |
| C001087 | crawford | Eric A. "Rick" Crawford | R | Permanent Select Committee on Intelligence | Chairman | 2026-12-07 | 45500.00 | 5 | 38500.00 | 2025-09-11 | 2026-10-05 |
| H001047 | himes | James A. Himes | D | Permanent Select Committee on Intelligence | Ranking Member | 2026-04-16 | 29000.00 | 6 | 22000.00 | 2025-08-28 | 2026-07-20 |
| M001194 | moolenaar | John R. Moolenaar | R | Select Committee on the Strategic Competition Between the United States and the Chinese Communist Party | Chairman | 2026-12-07 | 31750.00 | 7 | 27750.00 | 2025-09-29 | 2026-10-14 |
| K000389 | khanna | Ro Khanna | D | Select Committee on the Strategic Competition Between the United States and the Chinese Communist Party | Ranking Member | 2026-04-16 | 52300.00 | 20 | 17500.00 | 2025-03-05 | 2026-10-16 |
| S001184 | scott | Tim Scott | R | Committee on Banking, Housing, and Urban Affairs | Chairman | 2026-12-07 | 75000.00 | 9 | 75000.00 | 2026-07-13 | 2026-08-10 |
| W000817 | warren | Elizabeth Warren | D | Committee on Banking, Housing, and Urban Affairs | Ranking Member | 2026-12-07 | 0.00 | 0 | 0.00 |  |  |
