# AI references in complaints to the FBI

Table `fbi-ai-age` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One total or age group in the Internet Crime Complaint Center annual report.

Note: Age is optional. The two groups are the ones with an AI count in the report and do not make up the total.

- Rows: 3
- CSV: [fbi-ai-age.csv](fbi-ai-age.csv)
- Key: `reports`
- Shown on the site at: `#/analysis/losses-to-ai-scams-reported-to-the-fbi`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| reports | string | Overall or reported age group. |
| year | year | Calendar year covered by the report. |
| ai_count | integer | Complaints with an AI reference. |
| ai_usd | usd | Adjusted losses reported in complaints with an AI reference. |
| all_count | integer | All complaints on this basis, including AI. |
| all_usd | usd | Reported losses for all complaints on this basis, including AI. See the note for rounding. |
| pages | string | Annual report pages. |
| note | string | Rounding and scope of the reported figure. |
| report_url | url | Beginning of the relevant section. |

## Rows

All 3 rows.

| reports | year | ai_count | ai_usd | all_count | all_usd | pages | note | report_url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Overall | 2025 | 22364 | 893346472 | 1008597 | 20877000000 | 6, 7, 8, 39 | Overall losses rounded to billions with three decimal places. | https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf#page=39 |
| Age 17 or younger | 2025 | 355 | 126391 | 13168 | 12988892 | 34–36 | Reports for this age group. Separate from the under-20 rows. | https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf#page=35 |
| Age 60 or older | 2025 | 3143 | 352496231 | 201266 | 7748000000 | 44–48 | All losses here rounded as on page 44. Age is optional. | https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf#page=45 |
