# Medicare WISeR companies by state

Table `wiser-states` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One participating company and its assigned state.

Note: The Medicare administrative contractor is different from the WISeR company.

- Rows: 6
- CSV: [wiser-states.csv](wiser-states.csv)
- Key: `state`
- Shown on the site at: `#/analysis/medicares-ai-assisted-review`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| state | string | State of assignment. |
| company | string | Company named by the agency. |
| contractor | string | Medicare administrative contractor jurisdiction and contractor name. |
| skin_authorization | string | Limits on review of skin substitutes. |
| source_url | url | Agency list of participants. |

## Rows

All 6 rows.

| state | company | contractor | skin_authorization | source_url |
| --- | --- | --- | --- | --- |
| Texas | Cohere Health, Inc. | JH Novitas | Subject to active local policy | https://www.cms.gov/priorities/innovation/innovation-models/wiser |
| New Jersey | Genzeon Corporation | JL Novitas | Subject to active local policy | https://www.cms.gov/priorities/innovation/innovation-models/wiser |
| Oklahoma | Humata Health, Inc. | JH Novitas | Subject to active local policy | https://www.cms.gov/priorities/innovation/innovation-models/wiser |
| Ohio | Innovaccer Inc. | J15 CGS | Subject to active local policy | https://www.cms.gov/priorities/innovation/innovation-models/wiser |
| Washington | Virtix Health LLC | JF Noridian | Excluded in this area | https://www.cms.gov/priorities/innovation/innovation-models/wiser |
| Arizona | Zyter Inc. | JF Noridian | Excluded in this area | https://www.cms.gov/priorities/innovation/innovation-models/wiser |
