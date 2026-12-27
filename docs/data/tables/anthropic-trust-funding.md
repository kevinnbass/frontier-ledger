# Payments to the Trust and annual rates

Table `anthropic-trust-funding` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One payment period for Anthropic’s Long-Term Benefit Trust or one annual cash rate for trustee service.

Note: Use kind = payment for transfers to the Trust. The last period covers nine months. Annual rates describe pay terms at the prospectus date. Keep them separate from the transfers. The prospectus states no allocation of each transfer between operations and trustee pay. [Prospectus](https://www.sec.gov/Archives/edgar/data/2130357/000162828026074944/anthropicpbc-424b4.htm).

- Rows: 6
- CSV: [anthropic-trust-funding.csv](anthropic-trust-funding.csv)
- Key: `item`
- Shown on the site at: `#/analysis/anthropic-trust-funding`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| person_id | people | person_id | 1 | 0 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| item | id | Unique payment period or trustee rate. Payment keys use the period end date. The same filing’s gift of $450,000 in August 2026 to the Center for a New American Security is not a row, because it was not paid to the Trust. |
| kind | string | Payment to the Trust or annual rate for trustee service. The two measures use different amount columns. |
| description | string | Reporting period for payments or role for annual cash rates. |
| period_end | date | Last day of the payment period. Blank for annual rates. |
| months | integer | Months in the reporting period. Blank for annual rates. |
| paid_to_trust_usd | usd | Amount Anthropic reports paying the Trust for operations and trustee compensation in this period. Zero is printed in the prospectus. Blank for rates. |
| annual_rate_usd | usd | Annual cash rate per trustee or the additional annual rate for the chair as disclosed in the prospectus. Blank for payments to the Trust. |
| prospectus_date | date | Date printed on the cover of Anthropic’s final prospectus. |
| pages | string | Printed pages of the prospectus. The company repeats the same payment series on pages 255 and 295. |
| source_url | url | Anthropic’s final prospectus in the SEC’s EDGAR archive. |
| issuer | string | Company that issued the prospectus. |
| trust_name | string | Name in the company’s announcement of the Trust. |
| person_id | id | Key for the named chair in the people table. Blank for transfers and the general trustee rate. |
| person_page | string | Link to the chair’s profile for the extra annual rate. Blank for the other rows. |

## Rows

All 6 rows.

| item | kind | description | period_end | months | paid_to_trust_usd | annual_rate_usd | prospectus_date | pages | source_url | issuer | trust_name | person_id | person_page |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| paid-2023-12-31 | payment | Year ended Dec. 31, 2023 | 2023-12-31 | 12 | 2716750 |  | 2026-11-18 | 255, 295 | https://www.sec.gov/Archives/edgar/data/2130357/000162828026074944/anthropicpbc-424b4.htm | Anthropic | Long-Term Benefit Trust |  |  |
| paid-2024-12-31 | payment | Year ended Dec. 31, 2024 | 2024-12-31 | 12 | 0 |  | 2026-11-18 | 255, 295 | https://www.sec.gov/Archives/edgar/data/2130357/000162828026074944/anthropicpbc-424b4.htm | Anthropic | Long-Term Benefit Trust |  |  |
| paid-2025-12-31 | payment | Year ended Dec. 31, 2025 | 2025-12-31 | 12 | 906089 |  | 2026-11-18 | 255, 295 | https://www.sec.gov/Archives/edgar/data/2130357/000162828026074944/anthropicpbc-424b4.htm | Anthropic | Long-Term Benefit Trust |  |  |
| paid-2026-09-30 | payment | Nine months ended Sept. 30, 2026 | 2026-09-30 | 9 | 8425213 |  | 2026-11-18 | 255, 295 | https://www.sec.gov/Archives/edgar/data/2130357/000162828026074944/anthropicpbc-424b4.htm | Anthropic | Long-Term Benefit Trust |  |  |
| trustee | annual rate | Each trustee |  |  |  | 400000 | 2026-11-18 | 255 | https://www.sec.gov/Archives/edgar/data/2130357/000162828026074944/anthropicpbc-424b4.htm | Anthropic | Long-Term Benefit Trust |  |  |
| chair-extra | annual rate | Additional amount for Dr. Neil “Buddy” Shah as chair |  |  |  | 25000 | 2026-11-18 | 254–256 | https://www.sec.gov/Archives/edgar/data/2130357/000162828026074944/anthropicpbc-424b4.htm | Anthropic | Long-Term Benefit Trust | neil-buddy-shah | #/person/neil-buddy-shah |
