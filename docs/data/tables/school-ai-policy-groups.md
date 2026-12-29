# AI rules in schools and colleges

Table `school-ai-policy-groups` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One group of states by duties written into law.

Note: Local policy first, then other teaching duties, then other tagged acts, then states absent from the selection.

- Rows: 4
- CSV: [school-ai-policy-groups.csv](school-ai-policy-groups.csv)
- Key: `group_name`
- Shown on the site at: `#/analysis/ai-laws-for-schools`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| group_name | string | Most specific group that fits. |
| states | integer | Number of states. |
| places | string | Names of these states. |

## Rows

All 4 rows.

| group_name | states | places |
| --- | --- | --- |
| Local AI policy | 7 | Idaho, Maryland, Ohio, Oklahoma, Tennessee, Utah, Virginia |
| Other classroom duty | 5 | California, Connecticut, Florida, Illinois, Mississippi |
| Other tagged acts | 12 | Alabama, Colorado, Iowa, Louisiana, Michigan, Missouri, Nebraska, Nevada, New Jersey, New York, North Carolina, South Carolina |
| No tagged act | 26 | Alaska, Arizona, Arkansas, Delaware, Georgia, Hawaii, Indiana, Kansas, Kentucky, Maine, Massachusetts, Minnesota, Montana, New Hampshire, New Mexico, North Dakota, Oregon, Pennsylvania, Rhode Island, South Dakota, Texas, Vermont, Washington, West Virginia, Wisconsin, Wyoming |
