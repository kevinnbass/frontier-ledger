# Medicare WISeR accuracy audit

Table `wiser-audit` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One outcome and route or a combined outcome in the first audit period.

Note: Rates weighted by eligible volume. A combined rate is the published figure, not an average of these sample counts.

- Rows: 6
- CSV: [wiser-audit.csv](wiser-audit.csv)
- Key: `audit_key`
- Shown on the site at: `#/analysis/medicares-ai-assisted-review`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| audit_key | id | Review route and outcome. |
| route | string | Stage of review. |
| outcome | string | Approval includes provisional affirmations. Refusal means non-affirmation on an advance request. Denial concerns a claim. |
| audited | integer | Audited counts reported by group, or their sum for both routes. |
| weighted_accuracy | number | Share in agreement with Medicare criteria, weighted by volume. |
| starts | date | Opening of the operational period in this report. |
| ends | date | Last day of the audit period. |
| sample | string | Source of group size. |
| rate_url | url | Report figure showing the weighted rate. |
| size_url | url | Report table showing group sizes. |

## Rows

All 6 rows.

| audit_key | route | outcome | audited | weighted_accuracy | starts | ends | sample | rate_url | size_url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| prior_yes | Before treatment | Approval | 344 | 0.50 | 2026-01-05 | 2026-03-31 | Published group size | https://www.cms.gov/priorities/innovation/data-and-reports/2026/wiser-six-month-report#page=5 | https://www.cms.gov/priorities/innovation/data-and-reports/2026/wiser-six-month-report#page=8 |
| prior_no | Before treatment | Refusal | 146 | 0.99 | 2026-01-05 | 2026-03-31 | Published group size | https://www.cms.gov/priorities/innovation/data-and-reports/2026/wiser-six-month-report#page=5 | https://www.cms.gov/priorities/innovation/data-and-reports/2026/wiser-six-month-report#page=8 |
| claim_yes | Before payment | Approval | 134 | 0.47 | 2026-01-05 | 2026-03-31 | Published group size | https://www.cms.gov/priorities/innovation/data-and-reports/2026/wiser-six-month-report#page=5 | https://www.cms.gov/priorities/innovation/data-and-reports/2026/wiser-six-month-report#page=8 |
| claim_no | Before payment | Denial | 68 | 0.96 | 2026-01-05 | 2026-03-31 | Published group size | https://www.cms.gov/priorities/innovation/data-and-reports/2026/wiser-six-month-report#page=5 | https://www.cms.gov/priorities/innovation/data-and-reports/2026/wiser-six-month-report#page=8 |
| both_yes | Both routes | Approval | 478 | 0.50 | 2026-01-05 | 2026-03-31 | Sum of both routes | https://www.cms.gov/priorities/innovation/data-and-reports/2026/wiser-six-month-report#page=5 | https://www.cms.gov/priorities/innovation/data-and-reports/2026/wiser-six-month-report#page=8 |
| both_no | Both routes | Negative | 214 | 0.99 | 2026-01-05 | 2026-03-31 | Sum of both routes | https://www.cms.gov/priorities/innovation/data-and-reports/2026/wiser-six-month-report#page=5 | https://www.cms.gov/priorities/innovation/data-and-reports/2026/wiser-six-month-report#page=8 |
