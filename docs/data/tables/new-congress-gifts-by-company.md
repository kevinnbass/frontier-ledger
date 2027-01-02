# Members with gifts, by company, two Congresses

Table `new-congress-gifts-by-company` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One company, with the members of two Congresses who had gifts from people who name it as employer.

Note: A blank means not counted, never zero. The two Congresses are each counted on their first day, with the gifts of the two years before.

- Rows: 7
- CSV: [new-congress-gifts-by-company.csv](new-congress-gifts-by-company.csv)
- Key: `company_key`
- Shown on the site at: `#/analysis/new-congress-first-day-gifts`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| company | string | Company the givers name as employer. Google includes DeepMind, YouTube and Waymo. |
| company_key | id | Short name of the company. |
| first_day_2025 | string | Members with gifts and seats filled on January 3, 2025. Not counted for Nvidia and Amazon. |
| first_day_2027 | string | Members with gifts and seats of the new Congress. |
| members_2025 | integer | Members seated on January 3, 2025 with gifts dated Jan. 1, 2023 to Jan. 2, 2025. Blank where not counted. |
| filled_2025 | integer | Seats filled on January 3, 2025. Two of the 535 were vacant. |
| share_2025 | number | members_2025 divided by filled_2025. |
| members_2027 | integer | Members of the new Congress with gifts dated Jan. 1, 2025 to Nov. 23, 2026. |
| seats_2027 | integer | Seats of the Congress that begins on Jan. 3, 2027. Delegates are not among them. |
| share_2027 | number | members_2027 divided by seats_2027. |
| house_2025 | integer | The part of members_2025 in the House. |
| senate_2025 | integer | The part of members_2025 in the Senate. |
| house_2027 | integer | The part of members_2027 in the House. |
| senate_2027 | integer | The part of members_2027 in the Senate. |
| democrats_2027 | integer | The part of members_2027 who are Democrats. |
| republicans_2027 | integer | The part of members_2027 who are Republicans. |
| independents_2027 | integer | The part of members_2027 who are independents. |
| new_house_democrats | integer | House Democrats who never sat in Congress before, with gifts. |
| new_house_republicans | integer | House Republicans who never sat in Congress before, with gifts. |
| members_1000_2025 | integer | The part of members_2025 whose gifts come to $1,000 or more. |
| members_1000_2027 | integer | The part of members_2027 whose gifts come to $1,000 or more. |
| givers_2025 | integer | People behind the gifts to the members seated in 2025. |
| givers_2027 | integer | People behind the gifts to the members of the new Congress. |
| usd_2025 | usd | Those gifts to the members seated in 2025, after refunds. |
| usd_2027 | usd | Those gifts to the members of the new Congress, after refunds. |
| one_day_recipients | integer | House Democrats, three delegates among them, to whom one person gave $7,000 each on Nov. 13, 2026. Blank for the other companies. |
| one_day_usd | usd | Sum of those gifts of that day. |
| staff_2024 | integer | Employees at the end of 2024, about, from the company’s prospectus. Given for Anthropic only. |
| staff_2026 | integer | Employees on Sept. 30, 2026, about, from the company’s prospectus. Given for Anthropic only. |
| joint_only_2027 | integer | Members of the new Congress who are not in members_2027 and whose own committees report a share of such a gift through a joint fundraising committee. Counted for Anthropic only. |
| with_joint_2027 | integer | members_2027 and joint_only_2027 together. Counted for Anthropic only. |

## Rows

All 7 rows.

| company | company_key | first_day_2025 | first_day_2027 | members_2025 | filled_2025 | share_2025 | members_2027 | seats_2027 | share_2027 | house_2025 | senate_2025 | house_2027 | senate_2027 | democrats_2027 | republicans_2027 | independents_2027 | new_house_democrats | new_house_republicans | members_1000_2025 | members_1000_2027 | givers_2025 | givers_2027 | usd_2025 | usd_2027 | one_day_recipients | one_day_usd | staff_2024 | staff_2026 | joint_only_2027 | with_joint_2027 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Amazon | amazon | Not counted | 349 of 535 |  |  |  | 349 | 535 | 0.6523 |  |  | 268 | 81 | 230 | 118 | 1 | 69 | 16 |  | 145 |  | 7309 |  | 1237756.13 |  |  |  |  |  |  |
| Google | google | 291 of 533 | 310 of 535 | 291 | 533 | 0.5460 | 310 | 535 | 0.5794 | 216 | 75 | 236 | 74 | 252 | 56 | 2 | 67 | 4 | 203 | 215 | 2072 | 4549 | 2470044.86 | 3553953.18 |  |  |  |  |  |  |
| Microsoft | microsoft | 256 of 533 | 268 of 535 | 256 | 533 | 0.4803 | 268 | 535 | 0.5009 | 180 | 76 | 201 | 67 | 221 | 46 | 1 | 62 | 2 | 134 | 152 | 1682 | 3114 | 1148635.18 | 1378324.76 |  |  |  |  |  |  |
| Anthropic | anthropic | 14 of 533 | 241 of 535 | 14 | 533 | 0.0263 | 241 | 535 | 0.4505 | 10 | 4 | 188 | 53 | 201 | 38 | 2 | 74 | 0 | 2 | 234 | 10 | 173 | 15335.00 | 4848346.40 | 83 | 581000.00 | 940 | 5300 | 34 | 275 |
| Meta | meta | 179 of 533 | 227 of 535 | 179 | 533 | 0.3358 | 227 | 535 | 0.4243 | 124 | 55 | 169 | 58 | 196 | 30 | 1 | 60 | 3 | 98 | 119 | 828 | 2047 | 654350.14 | 905704.18 |  |  |  |  |  |  |
| Nvidia | nvidia | Not counted | 189 of 535 |  |  |  | 189 | 535 | 0.3533 |  |  | 138 | 51 | 169 | 19 | 1 | 59 | 1 |  | 101 |  | 627 |  | 700866.91 |  |  |  |  |  |  |
| OpenAI | openai | 52 of 533 | 120 of 535 | 52 | 533 | 0.0976 | 120 | 535 | 0.2243 | 39 | 13 | 90 | 30 | 107 | 12 | 1 | 35 | 0 | 16 | 85 | 32 | 151 | 83861.93 | 600598.48 |  |  |  |  |  |  |
