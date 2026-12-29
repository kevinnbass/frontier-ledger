# On how many trade group pages each company stands

Table `tech-group-companies` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One of ten large companies in AI.

Note: Seven of ten trade groups had a page that could be read.

- Rows: 10
- CSV: [tech-group-companies.csv](tech-group-companies.csv)
- Key: `company`
- Shown on the site at: `#/analysis/tech-trade-groups-money-and-members`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| company | id | Name of the company. |
| pages | integer | On how many of the member pages it stands. |
| pages_read | integer | How many member pages were read. |
| pages_label | string | Both numbers in words. |
| on_pages_of | string | The groups whose page shows it. |
| not_on_pages_of | string | The groups whose page does not. |

## Rows

All 10 rows.

| company | pages | pages_read | pages_label | on_pages_of | not_on_pages_of |
| --- | --- | --- | --- | --- | --- |
| Amazon | 6 | 7 | 6 of 7 including AWS at DCC | ITI, Data Center Coalition, TechNet, CCIA, Chamber of Progress, NetChoice | SIA |
| Google | 6 | 7 | 6 of 7 | ITI, Data Center Coalition, TechNet, CCIA, Chamber of Progress, NetChoice | SIA |
| Meta | 5 | 7 | 5 of 7 | ITI, Data Center Coalition, TechNet, CCIA, NetChoice | SIA, Chamber of Progress |
| OpenAI | 5 | 7 | 5 of 7 | ITI, Data Center Coalition, TechNet, Chamber of Progress, NetChoice | SIA, CCIA |
| Apple | 4 | 7 | 4 of 7 | ITI, TechNet, CCIA, Chamber of Progress | Data Center Coalition, SIA, NetChoice |
| Nvidia | 3 | 7 | 3 of 7 | ITI, SIA, TechNet | Data Center Coalition, CCIA, Chamber of Progress, NetChoice |
| Anthropic | 2 | 7 | 2 of 7 | Data Center Coalition, TechNet | ITI, SIA, CCIA, Chamber of Progress, NetChoice |
| IBM | 2 | 7 | 2 of 7 | ITI, SIA | Data Center Coalition, TechNet, CCIA, Chamber of Progress, NetChoice |
| Microsoft | 2 | 7 | 2 of 7 | ITI, Data Center Coalition | SIA, TechNet, CCIA, Chamber of Progress, NetChoice |
| xAI | 1 | 7 | 1 of 7 | NetChoice | ITI, Data Center Coalition, SIA, TechNet, CCIA, Chamber of Progress |
