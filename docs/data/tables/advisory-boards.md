# Federal boards that advise on AI and chips

Table `advisory-boards` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One federal board, with its state and identified affiliations by sector. Zero can mean unknown.

Note: States as of Dec. 24, 2026. Rosters are of different days: see the column roster.

- Rows: 10
- CSV: [advisory-boards.csv](advisory-boards.csv)
- Key: `board_id`
- Shown on the site at: `#/analysis/who-advises-the-government-on-ai`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| board_id | id | Short name of the board. |
| board | string | Name; a year or a word in brackets is added by this site. |
| agency | string | Office or department advised. |
| state | string | State on Dec. 24, 2026. |
| started | string | Approval, establishment or first appointments. For the new defense board this is approval. |
| ended | date | Day the board ended; empty where it has not. |
| roster | string | Which list of members is counted. |
| seats | integer | Members in the table. |
| tech_company | integer | Technology and chip company affiliations identified. |
| other_company | integer | Other company affiliations identified, including founders. |
| investment_firm | integer | Investment firm affiliations identified. |
| university_lab | integer | Members employed by a university, college or research lab. |
| nonprofit | integer | Members employed by a policy or civil rights group, another nonprofit, a union or a trade group. |
| government | integer | Members in a government post. |
| not_printed | integer | Members with no main affiliation counted. |
| company_or_investor | integer | The three company columns together. |
| state_note | string | What to know about the state. |
| url | url | Paper that shows the state. |

## Rows

All 10 rows.

| board_id | board | agency | state | started | ended | roster | seats | tech_company | other_company | investment_firm | university_lab | nonprofit | government | not_printed | company_or_investor | state_note | url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| pcast-2026 | President’s Council of Advisors on Science and Technology (2026) | White House | Active | 2025-01-23 |  | Names on the council’s page on Dec. 24, 2026 | 16 | 6 | 2 | 0 | 0 | 0 | 1 | 7 | 8 | Executive Order 14177; members named from March 25, 2026. A public meeting set for November 2026 was called off. | https://www.govinfo.gov/content/pkg/FR-2025-01-31/html/2025-02121.htm |
| defense-2026 | Science, Technology and Innovation Board | Defense | Active | 2026-01 |  | Board’s page on Dec. 24, 2026 | 33 | 3 | 11 | 4 | 6 | 2 | 2 | 5 | 18 | Approved in January 2026 to combine two earlier boards. | https://www.govinfo.gov/content/pkg/FR-2026-02-19/html/2026-03215.htm |
| export-tech | Emerging Technology Technical Advisory Committee | Commerce | Active |  |  | Bureau’s page on Dec. 24, 2026 | 10 | 2 | 2 | 0 | 6 | 0 | 0 | 0 | 4 | Advises on export limits for new technology. Charter filed Aug. 6, 2026. | https://www.bis.gov/media/documents/2026-doc-34750-charter-08-06-2026.pdf |
| naiac | National Artificial Intelligence Advisory Committee | President and National Artificial Intelligence Initiative Office | In law, names not printed | 2022-04-14 |  | First members, April 14, 2022 | 27 | 12 | 0 | 0 | 7 | 8 | 0 | 0 | 12 | Its page prints no names and says to write for a list of current members. In July 2026 the agency asked for nominations. | https://www.nist.gov/itl/national-artificial-intelligence-advisory-committee-naiac |
| chips | Industrial Advisory Committee (chips) | Commerce | Inactive | 2022-09-29 |  | Members identified from 2022 to October 2024 | 35 | 19 | 3 | 0 | 9 | 4 | 0 | 0 | 22 | Its page says it is currently inactive. A meeting set for Nov. 3, 2025 was canceled. | https://www.nist.gov/chips/industrial-advisory-committee |
| dhs-ai | Artificial Intelligence Safety and Security Board | Homeland Security | Ended | 2024-04-26 | 2025-03-07 | First members including nonvoting chair, April 26, 2024 | 23 | 10 | 3 | 0 | 1 | 5 | 4 | 0 | 13 | Ended by a notice of the department. | https://www.govinfo.gov/content/pkg/FR-2025-03-13/html/2025-04011.htm |
| pcast-2021 | President’s Council of Advisors on Science and Technology (2021) | White House | Ended | 2021-01-27 | 2025-01-23 | Members named Sept. 22, 2021, and two later ones | 32 | 4 | 2 | 1 | 19 | 1 | 2 | 3 | 7 | Executive Order 14177 revoked the order it rested on. | https://www.govinfo.gov/content/pkg/FR-2025-01-31/html/2025-02121.htm |
| dib | Defense Innovation Board | Defense | Merged |  |  | List in its report of January 2025 | 9 | 0 | 0 | 0 | 0 | 0 | 0 | 9 | 0 | Merged into the new defense board of 2026. | https://www.govinfo.gov/content/pkg/FR-2026-02-19/html/2026-03215.htm |
| dsb | Defense Science Board | Defense | Merged |  |  | List in a study put online in January 2025 | 40 | 0 | 0 | 0 | 0 | 0 | 0 | 40 | 0 | Merged into the new defense board of 2026. | https://www.govinfo.gov/content/pkg/FR-2026-02-19/html/2026-03215.htm |
| ai-commission | National Security Commission on Artificial Intelligence | Independent | Closed |  |  | Commission’s page, saved Oct. 5, 2021 | 15 | 4 | 2 | 2 | 5 | 2 | 0 | 0 | 8 | Its final report came out in 2021. A public library keeps its closed site. | https://cybercemetery.unt.edu/nscai/20211005230853mp_/https://www.nscai.gov/commissioners/ |
