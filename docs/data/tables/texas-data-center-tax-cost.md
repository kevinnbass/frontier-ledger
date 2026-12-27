# Cost of the Texas data center tax break

Table `texas-data-center-tax-cost` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One fiscal year in one report of the Texas Comptroller, with the estimated cost of the data center sales tax break.

Note: Estimates, not payments. Never add the two reports: they cover some of the same years.

- Rows: 12
- CSV: [texas-data-center-tax-cost.csv](texas-data-center-tax-cost.csv)
- Key: `cost_id`
- Shown on the site at: `#/analysis/texas-data-center-tax-breaks`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| cost_id | id | Year of the report and fiscal year. |
| report | string | Which report of the Comptroller. |
| report_year | year | Year of the report. |
| fiscal_year | year | State fiscal year. Fiscal 2027 runs from Sept. 1, 2026, to Aug. 31, 2027. |
| estimate_usd | usd | State sales tax not collected on what data centers of both kinds buy, as estimated. The two reports estimate the same thing: never add them. |
| all_exemptions_usd | usd | Total of the same table of sales tax exemptions. Exemptions the report marks “cbe”, cannot be estimated, are not in it. |
| quote | string | The line of the report’s table, exact. |
| all_quote | string | The line with the total, exact. |
| source_url | url | Address of the paper. |
| source_sha256 | string | Checksum of the saved copy. |
| saved_day | date | Day the copy was saved. |

## Rows

All 12 rows.

| cost_id | report | report_year | fiscal_year | estimate_usd | all_exemptions_usd | quote | all_quote | source_url | source_sha256 | saved_day |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 2026-2027 | Latest report, December 2026 | 2026 | 2027 | 2615000000 | 54163100000 | 151.359 Property used in certain data centers; temporary exemption *** 2,615.0 3,971.0 1,866.0 2,349.0 2,649.0 2,272.0 | Total**** 54,163.1 57,349.1 57,634.8 61,174.1 64,623.9 67,594.0 | https://comptroller.texas.gov/transparency/reports/tax-exemptions-and-incidence/2026/96-463.pdf | ade04939c0d215517d7921fc1d02ebe82305b7ff34a033504e694563ae41cd7a | 2026-12-25 |
| 2026-2028 | Latest report, December 2026 | 2026 | 2028 | 3971000000 | 57349100000 | 151.359 Property used in certain data centers; temporary exemption *** 2,615.0 3,971.0 1,866.0 2,349.0 2,649.0 2,272.0 | Total**** 54,163.1 57,349.1 57,634.8 61,174.1 64,623.9 67,594.0 | https://comptroller.texas.gov/transparency/reports/tax-exemptions-and-incidence/2026/96-463.pdf | ade04939c0d215517d7921fc1d02ebe82305b7ff34a033504e694563ae41cd7a | 2026-12-25 |
| 2026-2029 | Latest report, December 2026 | 2026 | 2029 | 1866000000 | 57634800000 | 151.359 Property used in certain data centers; temporary exemption *** 2,615.0 3,971.0 1,866.0 2,349.0 2,649.0 2,272.0 | Total**** 54,163.1 57,349.1 57,634.8 61,174.1 64,623.9 67,594.0 | https://comptroller.texas.gov/transparency/reports/tax-exemptions-and-incidence/2026/96-463.pdf | ade04939c0d215517d7921fc1d02ebe82305b7ff34a033504e694563ae41cd7a | 2026-12-25 |
| 2026-2030 | Latest report, December 2026 | 2026 | 2030 | 2349000000 | 61174100000 | 151.359 Property used in certain data centers; temporary exemption *** 2,615.0 3,971.0 1,866.0 2,349.0 2,649.0 2,272.0 | Total**** 54,163.1 57,349.1 57,634.8 61,174.1 64,623.9 67,594.0 | https://comptroller.texas.gov/transparency/reports/tax-exemptions-and-incidence/2026/96-463.pdf | ade04939c0d215517d7921fc1d02ebe82305b7ff34a033504e694563ae41cd7a | 2026-12-25 |
| 2026-2031 | Latest report, December 2026 | 2026 | 2031 | 2649000000 | 64623900000 | 151.359 Property used in certain data centers; temporary exemption *** 2,615.0 3,971.0 1,866.0 2,349.0 2,649.0 2,272.0 | Total**** 54,163.1 57,349.1 57,634.8 61,174.1 64,623.9 67,594.0 | https://comptroller.texas.gov/transparency/reports/tax-exemptions-and-incidence/2026/96-463.pdf | ade04939c0d215517d7921fc1d02ebe82305b7ff34a033504e694563ae41cd7a | 2026-12-25 |
| 2026-2032 | Latest report, December 2026 | 2026 | 2032 | 2272000000 | 67594000000 | 151.359 Property used in certain data centers; temporary exemption *** 2,615.0 3,971.0 1,866.0 2,349.0 2,649.0 2,272.0 | Total**** 54,163.1 57,349.1 57,634.8 61,174.1 64,623.9 67,594.0 | https://comptroller.texas.gov/transparency/reports/tax-exemptions-and-incidence/2026/96-463.pdf | ade04939c0d215517d7921fc1d02ebe82305b7ff34a033504e694563ae41cd7a | 2026-12-25 |
| 2025-2025 | Report before it, January 2025 | 2025 | 2025 | 1015600000 | 51160400000 | 151.359 Property used in certain data centers; temporary exemption 1,015.6 1,305.1 1,598.0 1,600.9 1,692.9 1,753.3 | Total 51,160.4 52,226.6 54,481.8 56,506.3 59,044.5 61,742.3 | https://comptroller.texas.gov/transparency/reports/tax-exemptions-and-incidence/2025/96-463.pdf | 28444dc0b211017f3a4282fa0c3ed575ff66da1847c377f6a60abae6d843e421 | 2026-12-25 |
| 2025-2026 | Report before it, January 2025 | 2025 | 2026 | 1305100000 | 52226600000 | 151.359 Property used in certain data centers; temporary exemption 1,015.6 1,305.1 1,598.0 1,600.9 1,692.9 1,753.3 | Total 51,160.4 52,226.6 54,481.8 56,506.3 59,044.5 61,742.3 | https://comptroller.texas.gov/transparency/reports/tax-exemptions-and-incidence/2025/96-463.pdf | 28444dc0b211017f3a4282fa0c3ed575ff66da1847c377f6a60abae6d843e421 | 2026-12-25 |
| 2025-2027 | Report before it, January 2025 | 2025 | 2027 | 1598000000 | 54481800000 | 151.359 Property used in certain data centers; temporary exemption 1,015.6 1,305.1 1,598.0 1,600.9 1,692.9 1,753.3 | Total 51,160.4 52,226.6 54,481.8 56,506.3 59,044.5 61,742.3 | https://comptroller.texas.gov/transparency/reports/tax-exemptions-and-incidence/2025/96-463.pdf | 28444dc0b211017f3a4282fa0c3ed575ff66da1847c377f6a60abae6d843e421 | 2026-12-25 |
| 2025-2028 | Report before it, January 2025 | 2025 | 2028 | 1600900000 | 56506300000 | 151.359 Property used in certain data centers; temporary exemption 1,015.6 1,305.1 1,598.0 1,600.9 1,692.9 1,753.3 | Total 51,160.4 52,226.6 54,481.8 56,506.3 59,044.5 61,742.3 | https://comptroller.texas.gov/transparency/reports/tax-exemptions-and-incidence/2025/96-463.pdf | 28444dc0b211017f3a4282fa0c3ed575ff66da1847c377f6a60abae6d843e421 | 2026-12-25 |
| 2025-2029 | Report before it, January 2025 | 2025 | 2029 | 1692900000 | 59044500000 | 151.359 Property used in certain data centers; temporary exemption 1,015.6 1,305.1 1,598.0 1,600.9 1,692.9 1,753.3 | Total 51,160.4 52,226.6 54,481.8 56,506.3 59,044.5 61,742.3 | https://comptroller.texas.gov/transparency/reports/tax-exemptions-and-incidence/2025/96-463.pdf | 28444dc0b211017f3a4282fa0c3ed575ff66da1847c377f6a60abae6d843e421 | 2026-12-25 |
| 2025-2030 | Report before it, January 2025 | 2025 | 2030 | 1753300000 | 61742300000 | 151.359 Property used in certain data centers; temporary exemption 1,015.6 1,305.1 1,598.0 1,600.9 1,692.9 1,753.3 | Total 51,160.4 52,226.6 54,481.8 56,506.3 59,044.5 61,742.3 | https://comptroller.texas.gov/transparency/reports/tax-exemptions-and-incidence/2025/96-463.pdf | 28444dc0b211017f3a4282fa0c3ed575ff66da1847c377f6a60abae6d843e421 | 2026-12-25 |
