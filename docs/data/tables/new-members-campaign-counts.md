# New members on AI, counted

Table `new-members-campaign-counts` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One subject or word and one group of members, with the number of new members who named it.

Note: members counts sites with words shown in new-members-campaign-words. Jobs, China and guardrails are counted on the whole saved sites, so the passage may not be in that table.

- Rows: 33
- CSV: [new-members-campaign-counts.csv](new-members-campaign-counts.csv)
- Key: `row_id`
- Shown on the site at: `#/analysis/new-members-on-ai`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| row_id | id | Subject and group. |
| measure | string | Subject or word that is counted. |
| members_in | string | All, Democrats or Republicans. |
| members | integer | Members whose site named it. |
| out_of | integer | Sites read in the group. For the first two subjects, all new members in the group. |
| house | integer | The part of members in the House. |
| house_out_of | integer | House sites read in the group. |
| senate | integer | The part of members in the Senate. |
| senate_out_of | integer | Senate sites read in the group. |
| median_pages | integer | Half of the group’s sites had this many pages or fewer. Given once a group. |

## Rows

All 33 rows.

| row_id | measure | members_in | members | out_of | house | house_out_of | senate | senate_out_of | median_pages |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| new-all | New members | All | 118 | 118 | 107 | 107 | 11 | 11 |  |
| new-democrats | New members | Democrats | 84 | 84 | 74 | 74 | 10 | 10 |  |
| new-republicans | New members | Republicans | 34 | 34 | 33 | 33 | 1 | 1 |  |
| read-all | Campaign site read | All | 109 | 118 | 100 | 107 | 9 | 11 | 23 |
| read-democrats | Campaign site read | Democrats | 78 | 84 | 69 | 74 | 9 | 10 | 26 |
| read-republicans | Campaign site read | Republicans | 31 | 34 | 31 | 33 | 0 | 1 | 7 |
| ai-all | AI | All | 55 | 109 | 48 | 100 | 7 | 9 |  |
| ai-democrats | AI | Democrats | 48 | 78 | 41 | 69 | 7 | 9 |  |
| ai-republicans | AI | Republicans | 7 | 31 | 7 | 31 | 0 | 0 |  |
| dc-all | Data centers | All | 58 | 109 | 51 | 100 | 7 | 9 |  |
| dc-democrats | Data centers | Democrats | 52 | 78 | 45 | 69 | 7 | 9 |  |
| dc-republicans | Data centers | Republicans | 6 | 31 | 6 | 31 | 0 | 0 |  |
| power-all | Data centers and power costs | All | 44 | 109 | 38 | 100 | 6 | 9 |  |
| power-democrats | Data centers and power costs | Democrats | 41 | 78 | 35 | 69 | 6 | 9 |  |
| power-republicans | Data centers and power costs | Republicans | 3 | 31 | 3 | 31 | 0 | 0 |  |
| pause-all | A pause on new data centers | All | 17 | 109 | 15 | 100 | 2 | 9 |  |
| pause-democrats | A pause on new data centers | Democrats | 17 | 78 | 15 | 69 | 2 | 9 |  |
| pause-republicans | A pause on new data centers | Republicans | 0 | 31 | 0 | 31 | 0 | 0 |  |
| kids-all | Children online | All | 28 | 109 | 25 | 100 | 3 | 9 |  |
| kids-democrats | Children online | Democrats | 26 | 78 | 23 | 69 | 3 | 9 |  |
| kids-republicans | Children online | Republicans | 2 | 31 | 2 | 31 | 0 | 0 |  |
| none-all | None of the three subjects | All | 35 | 109 | 35 | 100 | 0 | 9 |  |
| none-democrats | None of the three subjects | Democrats | 15 | 78 | 15 | 69 | 0 | 9 |  |
| none-republicans | None of the three subjects | Republicans | 20 | 31 | 20 | 31 | 0 | 0 |  |
| jobs-all | AI and jobs or workers in one passage, anywhere on the site | All | 35 | 109 | 30 | 100 | 5 | 9 |  |
| jobs-democrats | AI and jobs or workers in one passage, anywhere on the site | Democrats | 30 | 78 | 25 | 69 | 5 | 9 |  |
| jobs-republicans | AI and jobs or workers in one passage, anywhere on the site | Republicans | 5 | 31 | 5 | 31 | 0 | 0 |  |
| china-all | AI and China in one passage, anywhere on the site | All | 8 | 109 | 8 | 100 | 0 | 9 |  |
| china-democrats | AI and China in one passage, anywhere on the site | Democrats | 3 | 78 | 3 | 69 | 0 | 9 |  |
| china-republicans | AI and China in one passage, anywhere on the site | Republicans | 5 | 31 | 5 | 31 | 0 | 0 |  |
| guard-all | The word guardrails on AI or data centers, anywhere on the site | All | 17 | 109 | 15 | 100 | 2 | 9 |  |
| guard-democrats | The word guardrails on AI or data centers, anywhere on the site | Democrats | 16 | 78 | 14 | 69 | 2 | 9 |  |
| guard-republicans | The word guardrails on AI or data centers, anywhere on the site | Republicans | 1 | 31 | 1 | 31 | 0 | 0 |  |
