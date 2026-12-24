# Employers named by givers to the Bores campaign

Table `bores-gifts-by-employer` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One employer named on the campaign’s first report, for late 2025, with $20,000 or more in gifts.

Note: Sums are before refunds. The company did not give; the people did. Not Employed and Self Employed are answers on the form, not employers.

- Rows: 15
- CSV: [bores-gifts-by-employer.csv](bores-gifts-by-employer.csv)
- Key: `employer`
- Shown on the site at: `#/analysis/bores-race-money`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| employer | string | Employer the givers named. Different spellings of one name are joined. |
| kind | string | Whether the entry is an employer. |
| usd | usd | Gifts on this report, before refunds. |
| gifts | integer | Number of gifts on the report. |
| people | integer | Number of people who gave. |
| refunded_after_primary_usd | usd | Part returned after the primary. The study read refunds for Anthropic only, so it is blank for the others. |
| report | id | FEC number of the report, as amended April 6, 2026. |
| report_url | url | Address of the report. |
| all_reports_people | integer | Givers on all the campaign’s reports. The study read the later reports for Anthropic only, so this and the next columns are blank for the others. |
| all_reports_usd | usd | Gifts on all those reports, before refunds. |
| all_reports_refunded_usd | usd | Refunds of them on all those reports. |
| all_reports_through | date | Last day of the newest of those reports. |

## Rows

All 15 rows.

| employer | kind | usd | gifts | people | refunded_after_primary_usd | report | report_url | all_reports_people | all_reports_usd | all_reports_refunded_usd | all_reports_through |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Not Employed | Not an employer | 272053.42 | 163 | 113 |  | 1958064 | https://docquery.fec.gov/dcdev/posted/1958064.fec |  |  |  |  |
| Anthropic | Employer | 168500.00 | 51 | 28 | 80500.00 | 1958064 | https://docquery.fec.gov/dcdev/posted/1958064.fec | 47 | 263000.00 | 108500.00 | 2026-09-30 |
| Self Employed | Not an employer | 96600.00 | 55 | 44 |  | 1958064 | https://docquery.fec.gov/dcdev/posted/1958064.fec |  |  |  |  |
| Open Philanthropy | Employer | 94940.00 | 32 | 16 |  | 1958064 | https://docquery.fec.gov/dcdev/posted/1958064.fec |  |  |  |  |
| OpenAI | Employer | 57000.00 | 20 | 9 |  | 1958064 | https://docquery.fec.gov/dcdev/posted/1958064.fec |  |  |  |  |
| Google | Employer | 50000.00 | 18 | 12 |  | 1958064 | https://docquery.fec.gov/dcdev/posted/1958064.fec |  |  |  |  |
| Redwood Research | Employer | 44900.00 | 13 | 7 |  | 1958064 | https://docquery.fec.gov/dcdev/posted/1958064.fec |  |  |  |  |
| Palantir | Employer | 32150.00 | 23 | 19 |  | 1958064 | https://docquery.fec.gov/dcdev/posted/1958064.fec |  |  |  |  |
| 80,000 Hours | Employer | 28000.00 | 8 | 4 |  | 1958064 | https://docquery.fec.gov/dcdev/posted/1958064.fec |  |  |  |  |
| MATS | Employer | 28000.00 | 8 | 4 |  | 1958064 | https://docquery.fec.gov/dcdev/posted/1958064.fec |  |  |  |  |
| Jane Street | Employer | 27250.00 | 10 | 7 |  | 1958064 | https://docquery.fec.gov/dcdev/posted/1958064.fec |  |  |  |  |
| METR | Employer | 24500.00 | 7 | 4 |  | 1958064 | https://docquery.fec.gov/dcdev/posted/1958064.fec |  |  |  |  |
| Microsoft | Employer | 23000.00 | 8 | 4 |  | 1958064 | https://docquery.fec.gov/dcdev/posted/1958064.fec |  |  |  |  |
| Epoch AI | Employer | 21000.00 | 6 | 3 |  | 1958064 | https://docquery.fec.gov/dcdev/posted/1958064.fec |  |  |  |  |
| Machine Intelligence Research Institute | Employer | 21000.00 | 6 | 3 |  | 1958064 | https://docquery.fec.gov/dcdev/posted/1958064.fec |  |  |  |  |
