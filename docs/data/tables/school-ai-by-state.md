# School AI requirements by state

Table `school-ai-by-state` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One of the fifty states.

Note: Each state goes in the first group that fits, starting with local policy. A blank list means no such bill in this selection.

- Rows: 50
- CSV: [school-ai-by-state.csv](school-ai-by-state.csv)
- Key: `state`
- Shown on the site at: `#/analysis/ai-laws-for-schools`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| state | string | Full name of the state. |
| group_name | string | Strongest type of classroom requirement found in this selection. |
| acts | integer | Measures in this list. |
| policies | integer | Bills with a local instructional AI policy duty. |
| classroom | integer | Bills with a classroom or training duty, including policies. |
| bill_numbers | string | Bill numbers with year of action. |
| policy_laws | string | Bills requiring a local policy. |
| study_only | string | Whether the sole action was to order a study by a public body. Research grants and other spending count separately. |

## Rows

All 50 rows.

| state | group_name | acts | policies | classroom | bill_numbers | policy_laws | study_only |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Alabama | Other tagged acts | 2 | 0 | 0 | HB168 (2024), HB238 (2026) |  | no |
| Alaska | No tagged act | 0 | 0 | 0 |  |  | outside list |
| Arizona | No tagged act | 0 | 0 | 0 |  |  | outside list |
| Arkansas | No tagged act | 0 | 0 | 0 |  |  | outside list |
| California | Other classroom duty | 11 | 0 | 1 | AB2370 (2024), AB2876 (2024), SB1288 (2024), AB1159 (2026), AB1766 (2026), AB2148 (2026), AB2392 (2026), AB2504 (2026), SB103 (2025), SB241 (2025), SB928 (2026) |  | no |
| Colorado | Other tagged acts | 1 | 0 | 0 | SB113 (2022) |  | no |
| Connecticut | Other classroom duty | 3 | 0 | 1 | HB5524 (2024), SB5 (2024), SB5 (2026) |  | no |
| Delaware | No tagged act | 0 | 0 | 0 |  |  | outside list |
| Florida | Other classroom duty | 1 | 0 | 1 | HB1361 (2024) |  | no |
| Georgia | No tagged act | 0 | 0 | 0 |  |  | outside list |
| Hawaii | No tagged act | 0 | 0 | 0 |  |  | outside list |
| Idaho | Local AI policy | 1 | 1 | 1 | S1227 (2026) | S1227 | no |
| Illinois | Other classroom duty | 4 | 0 | 1 | HB1859 (2025), HB3851 (2025), SB1920 (2025), SB2909 (2026) |  | no |
| Indiana | No tagged act | 0 | 0 | 0 |  |  | outside list |
| Iowa | Other tagged acts | 2 | 0 | 0 | SF2435 (2024), SF647 (2025) |  | no |
| Kansas | No tagged act | 0 | 0 | 0 |  |  | outside list |
| Kentucky | No tagged act | 0 | 0 | 0 |  |  | outside list |
| Louisiana | Other tagged acts | 2 | 0 | 0 | SB346 (2026), SB347 (2026) |  | no |
| Maine | No tagged act | 0 | 0 | 0 |  |  | outside list |
| Maryland | Local AI policy | 8 | 1 | 2 | HB1390 (2024), SB360 (2024), HB1316 (2025), HB504 (2025), HB782 (2025), SB198 (2026), SB597 (2026), SB720 (2026) | SB720 | no |
| Massachusetts | No tagged act | 0 | 0 | 0 |  |  | outside list |
| Michigan | Other tagged acts | 2 | 0 | 0 | HB5507 (2024), SB166 (2025) |  | no |
| Minnesota | No tagged act | 0 | 0 | 0 |  |  | outside list |
| Mississippi | Other classroom duty | 1 | 0 | 1 | SB2294 (2026) |  | no |
| Missouri | Other tagged acts | 1 | 0 | 0 | HB2 (2025) |  | no |
| Montana | No tagged act | 0 | 0 | 0 |  |  | outside list |
| Nebraska | Other tagged acts | 1 | 0 | 0 | LB1284 (2024) |  | no |
| Nevada | Other tagged acts | 1 | 0 | 0 | AB406 (2025) |  | no |
| New Hampshire | No tagged act | 0 | 0 | 0 |  |  | outside list |
| New Jersey | Other tagged acts | 2 | 0 | 0 | A4700 (2024), S2026 (2025) |  | no |
| New Mexico | No tagged act | 0 | 0 | 0 |  |  | outside list |
| New York | Other tagged acts | 1 | 0 | 0 | A10000 (2026) |  | no |
| North Carolina | Other tagged acts | 3 | 0 | 0 | HB259 (2023), SB382 (2024), HB268 (2026) |  | no |
| North Dakota | No tagged act | 0 | 0 | 0 |  |  | outside list |
| Ohio | Local AI policy | 1 | 1 | 1 | HB96 (2025) | HB96 | no |
| Oklahoma | Local AI policy | 1 | 1 | 1 | SB1734 (2026) | SB1734 | no |
| Oregon | No tagged act | 0 | 0 | 0 |  |  | outside list |
| Pennsylvania | No tagged act | 0 | 0 | 0 |  |  | outside list |
| Rhode Island | No tagged act | 0 | 0 | 0 |  |  | outside list |
| South Carolina | Other tagged acts | 1 | 0 | 0 | H5100 (2024) |  | no |
| South Dakota | No tagged act | 0 | 0 | 0 |  |  | outside list |
| Tennessee | Local AI policy | 3 | 1 | 3 | SB1711 (2024), HB825 (2025), SB677 (2026) | SB1711 | no |
| Texas | No tagged act | 0 | 0 | 0 |  |  | outside list |
| Utah | Local AI policy | 5 | 1 | 2 | HB61 (2023), SB84 (2024), HB273 (2026), HB44 (2026), SB2 (2026) | HB273 | no |
| Vermont | No tagged act | 0 | 0 | 0 |  |  | outside list |
| Virginia | Local AI policy | 3 | 2 | 3 | HB1186 (2026), HB171 (2026), SB394 (2026) | HB1186, SB394 | no |
| Washington | No tagged act | 0 | 0 | 0 |  |  | outside list |
| West Virginia | No tagged act | 0 | 0 | 0 |  |  | outside list |
| Wisconsin | No tagged act | 0 | 0 | 0 |  |  | outside list |
| Wyoming | No tagged act | 0 | 0 | 0 |  |  | outside list |
