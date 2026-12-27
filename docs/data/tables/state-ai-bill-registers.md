# State lobbying registers and bill numbers

Table `state-ai-bill-registers` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One state or territory, with what its lobbying register prints.

Note: A blank means unknown, never none.

- Rows: 53
- CSV: [state-ai-bill-registers.csv](state-ai-bill-registers.csv)
- Key: `state`
- Shown on the site at: `#/analysis/lobbying-on-state-ai-bills`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| state | id | State, the District of Columbia, Puerto Rico or Guam. |
| prints_bills | string | Yes, a few, no, or not read. Not read: the site refused programs or gave no answer. |
| ai_bills | integer | State AI bills named there. Blank where the register prints no bills or could not be read. |
| clients | integer | Clients that named one. Blank likewise. |
| first_year | year | First year with a line. |
| last_year | year | Last year with a line. |
| prints_side | string | Whether a side is printed on any of these lines. |
| what | string | What the register prints. |
| named_words | string | AI bills and clients in words. Not known where the register prints no bills or could not be read. |

## Rows

All 53 rows.

| state | prints_bills | ai_bills | clients | first_year | last_year | prints_side | what | named_words |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Alabama | no |  |  |  |  |  | The pages read name lobbyists and clients, and no bill number. | not known |
| Alaska | no |  |  |  |  |  | The pages read name lobbyists and clients, and no bill number. | not known |
| Arizona | not read |  |  |  |  |  | The register’s site refused this program or could not be read. | not known |
| Arkansas | no |  |  |  |  |  | The pages read name lobbyists and clients, and no bill number. | not known |
| California | yes | 137 | 1040 | 2019 | 2026 | no | Employers and their lobbying firms list bills every quarter, often in an attachment. No side. | 137 by 1,040 clients |
| Colorado | yes | 24 | 457 | 2021 | 2026 | yes | Lobbyists list each bill every month, with the client’s side: supporting, opposing, amending or monitoring. | 24 by 457 clients |
| Connecticut | not read |  |  |  |  |  | The register’s site refused this program or could not be read. | not known |
| Delaware | not read |  |  |  |  |  | The register’s site refused this program or could not be read. | not known |
| District of Columbia | yes | 2 | 23 | 2022 | 2023 | no | Contacts with officials. Few entries name a bill. | 2 by 23 clients |
| Florida | not read |  |  |  |  |  | The register’s site refused this program or could not be read. | not known |
| Georgia | yes | 0 | 0 |  |  |  | Spending lines of 2021 to 2023. Later reports refuse programs. | none in 2021 to 2023; later reports not read |
| Guam | not read |  |  |  |  |  | The register’s site refused this program or could not be read. | not known |
| Hawaii | yes | 27 | 50 | 2024 | 2026 | yes | Reports of 2025 and 2026 by bill, with a side. | 27 by 50 clients |
| Idaho | yes | 11 | 45 | 2025 | 2026 | no | Reports of 2025 and 2026, by bill. The register’s own list is not complete. No side. | 11 by 45 clients |
| Illinois | no |  |  |  |  |  | The pages read name lobbyists and clients, and no bill number. | not known |
| Indiana | no |  |  |  |  |  | The pages read name lobbyists and clients, and no bill number. | not known |
| Iowa | yes | 30 | 153 | 2024 | 2026 | yes | Lobbyists declare a side on each bill. | 30 by 153 clients |
| Kansas | no |  |  |  |  |  | The pages read name lobbyists and clients, and no bill number. | not known |
| Kentucky | yes | 19 | 110 | 2022 | 2026 | no | Employers’ bill lists of 2022 and 2024 to 2026. No side. | 19 by 110 clients |
| Louisiana | not read |  |  |  |  |  | The register’s site refused this program or could not be read. | not known |
| Maine | yes | 12 | 55 | 2025 | 2026 | no | Lobbyists’ monthly reports, by bill. No side. | 12 by 55 clients |
| Maryland | no |  |  |  |  |  | The pages read name lobbyists and clients, and no bill number. | not known |
| Massachusetts | not read |  |  |  |  |  | The register’s site refused this program or could not be read. | not known |
| Michigan | no |  |  |  |  |  | The pages read name lobbyists and clients, and no bill number. | not known |
| Minnesota | not read |  |  |  |  |  | The register’s site refused this program or could not be read. | not known |
| Mississippi | not read |  |  |  |  |  | The register’s site refused this program or could not be read. | not known |
| Missouri | not read |  |  |  |  |  | The register’s site refused this program or could not be read. | not known |
| Montana | yes | 8 | 26 | 2025 | 2026 | yes | Employers register issues in their own words, with a side. | 8 by 26 clients |
| Nebraska | yes | 7 | 78 | 2024 | 2026 | yes | One list by bill for the sessions of 2022, 2024 and 2026, with a side. | 7 by 78 clients |
| Nevada | no |  |  |  |  |  | The pages read name lobbyists and clients, and no bill number. | not known |
| New Hampshire | no |  |  |  |  |  | The pages read name lobbyists and clients, and no bill number. | not known |
| New Jersey | not read |  |  |  |  |  | The register’s site refused this program or could not be read. | not known |
| New Mexico | not read |  |  |  |  |  | The register’s site refused this program or could not be read. | not known |
| New York | yes | 79 | 237 | 2025 | 2026 | no | Lobbyists and clients name bills. No side. Only 2025 and 2026 are counted here; 2019 to 2024 are still being completed. | 79 by 237 clients |
| North Carolina | not read |  |  |  |  |  | The register’s site refused this program or could not be read. | not known |
| North Dakota | not read |  |  |  |  |  | The register’s site refused this program or could not be read. | not known |
| Ohio | yes | 22 | 197 | 2023 | 2026 | no | Employers list bills three times a year. No side. | 22 by 197 clients |
| Oklahoma | no |  |  |  |  |  | The pages read name lobbyists and clients, and no bill number. | not known |
| Oregon | not read |  |  |  |  |  | The register’s site refused this program or could not be read. | not known |
| Pennsylvania | no |  |  |  |  |  | The pages read print no bill number. The reports themselves did not open. | not known |
| Puerto Rico | no |  |  |  |  |  | The pages read name lobbyists and clients, and no bill number. | not known |
| Rhode Island | yes | 28 | 40 | 2022 | 2026 | no | A list by bill for each session. No side. | 28 by 40 clients |
| South Carolina | no |  |  |  |  |  | The pages read name lobbyists and clients, and no bill number. | not known |
| South Dakota | a few |  |  |  |  |  | Free text that rarely names a bill. No AI bill was found there. | not known |
| Tennessee | not read |  |  |  |  |  | The register’s site refused this program or could not be read. | not known |
| Texas | no |  |  |  |  |  | The pages read name lobbyists and clients, and no bill number. | not known |
| Utah | not read |  |  |  |  |  | The register’s site refused this program or could not be read. | not known |
| Vermont | no |  |  |  |  |  | The pages read name lobbyists and clients, and no bill number. | not known |
| Virginia | a few |  |  |  |  |  | Free text of 2016 and 2017 only. No AI bill was found there. | not known |
| Washington | yes | 31 | 105 | 2019 | 2026 | yes | Lobbyists type bill numbers into monthly reports. Only public agencies mark a side. | 31 by 105 clients |
| West Virginia | no |  |  |  |  |  | The pages read name lobbyists and clients, and no bill number. | not known |
| Wisconsin | not read |  |  |  |  |  | The register’s site refused this program or could not be read. | not known |
| Wyoming | not read |  |  |  |  |  | The register’s site refused this program or could not be read. | not known |
