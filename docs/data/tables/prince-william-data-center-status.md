# Data center buildings in Prince William County

Table `prince-william-data-center-status` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One status of data center buildings in Prince William County, Virginia.

Note: County list read Dec. 23, 2026, changed almost daily. A planned building may never be built. Sizes of finished buildings come mostly from tax assessments, the others from permits and plans.

- Rows: 4
- CSV: [prince-william-data-center-status.csv](prince-william-data-center-status.csv)
- Key: `status_key`
- Shown on the site at: `#/analysis/data-center-tax-breaks`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| status_key | id | Short key of the status. |
| status | string | Status in plain words. |
| county_word | string | The county’s own word. |
| buildings | integer | Number of buildings. |
| buildings_sqft | integer | Gross floor area in square feet, all of these buildings. For finished ones mostly from tax assessments, for the others from permits and plans. |
| buildings_without_size | integer | Buildings for which the county gives no size. |
| last_edited | date | Day the county last changed one of these entries. |

## Rows

All 4 rows.

| status_key | status | county_word | buildings | buildings_sqft | buildings_without_size | last_edited |
| --- | --- | --- | --- | --- | --- | --- |
| completed | Finished | Completed | 60 | 13932469 | 0 | 2026-11-16 |
| under-construction | Being built | Under Construction | 28 | 8372432 | 4 | 2026-12-21 |
| pending | Approval pending | Pending | 75 | 35475834 | 0 | 2026-12-22 |
| planned | Planned | Planned | 90 | 29896992 | 0 | 2026-12-22 |
