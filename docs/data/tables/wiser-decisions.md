# Medicare WISeR decisions

Table `wiser-decisions` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One review route or the published combined result, Jan. 5 through June 30, 2026.

Note: Decisions include resubmissions. The last row combines the first two. Dismissals are excluded.

- Rows: 3
- CSV: [wiser-decisions.csv](wiser-decisions.csv)
- Key: `route`
- Shown on the site at: `#/analysis/medicares-ai-assisted-review`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| route | string | Before treatment means prior authorization. Before payment means review of the submitted claim after care. |
| begin | date | First day covered. |
| end | date | Last day covered. |
| decisions | integer | Decisions across submissions. |
| initial | integer | Initial submissions received. |
| repeats | integer | Resubmissions processed. Blank where this route does not allow them. |
| approved | integer | Provisional affirmations or approvals. |
| negative | integer | Non-affirmations for advance requests or denials on claim review. |
| negative_rate | number | Negative decisions divided by determinations within this route. |
| timely | number | On-time share from the separate timing table at reported precision. |
| mean_days | number | Mean elapsed calendar days from receipt to notice. |
| median_days | integer | Median elapsed calendar days. |
| volume_url | url | Report table on volume. |
| time_url | url | Report table on timing. |

## Rows

All 3 rows.

| route | begin | end | decisions | initial | repeats | approved | negative | negative_rate | timely | mean_days | median_days | volume_url | time_url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Before treatment | 2026-01-05 | 2026-06-30 | 184889 | 153447 | 31442 | 155241 | 29648 | 0.16035567286317737 | 0.875 | 2 | 1 | https://www.cms.gov/priorities/innovation/data-and-reports/2026/wiser-six-month-report#page=4 | https://www.cms.gov/priorities/innovation/data-and-reports/2026/wiser-six-month-report#page=5 |
| Before payment | 2026-01-05 | 2026-06-30 | 21480 | 21480 |  | 5799 | 15681 | 0.7300279329608939 | 0.857 | 2.6 | 2 | https://www.cms.gov/priorities/innovation/data-and-reports/2026/wiser-six-month-report#page=4 | https://www.cms.gov/priorities/innovation/data-and-reports/2026/wiser-six-month-report#page=5 |
| Both routes | 2026-01-05 | 2026-06-30 | 206369 | 174927 | 31442 | 161040 | 45329 | 0.21965023816561596 | 0.874 | 2 | 1 | https://www.cms.gov/priorities/innovation/data-and-reports/2026/wiser-six-month-report#page=4 | https://www.cms.gov/priorities/innovation/data-and-reports/2026/wiser-six-month-report#page=5 |
