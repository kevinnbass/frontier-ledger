# How Medicare calculates WISeR payments

Table `wiser-payments` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One review route in the participant guide.

Note: Eligibility and adjustments apply. These are the agency’s rules, not actual payments to any firm.

- Rows: 2
- CSV: [wiser-payments.csv](wiser-payments.csv)
- Key: `route`
- Shown on the site at: `#/analysis/medicares-ai-assisted-review`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| route | string | When the review takes place: before treatment or before payment. |
| base | string | Starting amount for a qualifying review, before the WISeR discount. |
| rate | number | Payment rate on the discounted base, before the quality adjustment. |
| quality | string | Multipliers in the May guide. The first period measures were for reporting. |
| eligibility | string | Principal conditions. See the full text for exclusions. |
| normal_days | integer | Standard timing target in calendar days. |
| expedited_days | integer | Expedited request target in calendar days, where specified. |
| reversal_days | integer | Resubmission period in days for the advance request payment rule. |
| guide_date | date | Participant guide date. |
| guide_url | url | Agency guide at the relevant payment rate. |

## Rows

All 2 rows.

| route | base | rate | quality | eligibility | normal_days | expedited_days | reversal_days | guide_date | guide_url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Before treatment | Regional average spending per encounter | 0.25 | 90%, 95% or 100% multiplier under the guide | Qualifying non-affirmation. Subject to the 120-day resubmission rules. | 3 | 2 | 120 | 2026-05-01 | https://www.cms.gov/priorities/innovation/files/wiser-participant-guide.pdf#page=25 |
| Before payment | Medicare spending averted on the denied item or service | 0.25 | 90%, 95% or 100% multiplier under the guide | Qualifying denial of a claim or line item. | 3 |  |  | 2026-05-01 | https://www.cms.gov/priorities/innovation/files/wiser-participant-guide.pdf#page=27 |
