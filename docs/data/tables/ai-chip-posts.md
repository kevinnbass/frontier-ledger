# Posts that decide on AI and chips

Table `ai-chip-posts` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One post that needs the Senate’s consent.

Note: This site’s rule says which posts count. Nominations checked on the day in state_on.

- Rows: 6
- CSV: [ai-chip-posts.csv](ai-chip-posts.csv)
- Key: `post_id`
- Shown on the site at: `#/analysis/who-licenses-ai-chip-exports`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| post_id | id | Short name of the post. |
| post | string | Title of the post. |
| what_it_does | string | Its part in AI or chips, in this site’s words. The chip rules of Nov. 19, 2026 and Dec. 15, 2026 carry Kessler’s signature. |
| field | string | Export licenses, or AI programs and standards. |
| law | string | Section of the U.S. Code. Not counted: the Director of the Office of Management and Budget, who under the AI in Government Act of 2020 guides agencies on buying and using AI with the science director; the Senate confirmed Russell Vought on Feb. 6, 2025, 53 to 47. |
| law_words | string | Words of that section. |
| law_url | url | Address of the section on the post or its duties. |
| nominees_since_2021 | integer | Distinct nominees found since Jan. 20, 2021. |
| confirmed_2025_2026 | string | Whether a confirmation was found from January 2025 to the check date. |
| last_confirmed | string | Latest confirmed nominee found. |
| last_confirmed_day | date | Day of the latest confirmation found. |
| state_on | date | Day nominations were checked. The Senate’s vote lists end on Dec. 20, 2026. |

## Rows

All 6 rows.

| post_id | post | what_it_does | field | law | law_words | law_url | nominees_since_2021 | confirmed_2025_2026 | last_confirmed | last_confirmed_day | state_on |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| commerce-secretary | Secretary of Commerce | Holds the power by law | Export licenses | 50 U.S.C. 4813 | require licenses or other authorizations, as appropriate, for exports | https://www.law.cornell.edu/uscode/text/50/4813 | 2 | Yes | Howard Lutnick | 2025-02-18 | 2026-12-25 |
| export-bureau-chief | Under Secretary of Commerce for Industry and Security | Runs the export bureau | Export licenses | 50 U.S.C. 4851 | who shall carry out— (1) all functions of the Secretary under this chapter | https://www.law.cornell.edu/uscode/text/50/4851 | 2 | Yes | Jeffrey Kessler | 2025-03-13 | 2026-12-25 |
| export-licenses | Assistant Secretary of Commerce for Export Administration | Oversees the licenses, under the bureau’s chief | Export licenses | 50 U.S.C. 4852 | two Assistant Secretaries of Commerce to assist the Under Secretary of Commerce for Industry and Security | https://www.law.cornell.edu/uscode/text/50/4852 | 3 | No | Thea Rozman Kendler | 2021-12-14 | 2026-12-25 |
| export-enforcement | Assistant Secretary of Commerce for Export Enforcement | Pursues illegal exports | Export licenses | 50 U.S.C. 4852 | two Assistant Secretaries of Commerce to assist the Under Secretary of Commerce for Industry and Security | https://www.law.cornell.edu/uscode/text/50/4852 | 2 | Yes | David Peters | 2025-10-07 | 2026-12-25 |
| science-office | Director of the Office of Science and Technology Policy | Sets up the office that links federal AI work | AI programs and standards | 15 U.S.C. 9412 | shall establish or designate, and appoint a director of, an office to be known as the “National Artificial Intelligence Initiative Office” … The Director of the Initiative Office shall— … serve as the point of contact on Federal artificial intelligence activities for Federal departments and agencies | https://www.law.cornell.edu/uscode/text/15/9412 | 3 | Yes | Michael Kratsios | 2025-03-25 | 2026-12-25 |
| standards-chief | Under Secretary of Commerce for Standards and Technology | Heads the institute that helps develop AI standards | AI programs and standards | 15 U.S.C. 278h-1 | support the development of technical standards and guidelines that promote trustworthy artificial intelligence systems | https://www.law.cornell.edu/uscode/text/15/278h-1 | 2 | Yes | Arvind Raman | 2026-05-18 | 2026-12-25 |
