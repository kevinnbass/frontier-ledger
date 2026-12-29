# Which FBI reports show an AI section

Table `fbi-ai-reports` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One annual report checked for a separate AI section.

Note: A mention in a public alert is different from a complaint total. Page numbers refer to the text layer, with a blank for no match.

- Rows: 4
- CSV: [fbi-ai-reports.csv](fbi-ai-reports.csv)
- Key: `year`
- Shown on the site at: `#/analysis/losses-to-ai-scams-reported-to-the-fbi`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| year | year | Calendar year covered by the report. |
| ai_section | string | Does the report have a section on AI? |
| mentions | string | PDF pages with AI as a word or artificial intelligence as a phrase. |
| annual_url | url | IC3 annual report. |

## Rows

All 4 rows.

| year | ai_section | mentions | annual_url |
| --- | --- | --- | --- |
| 2022 | no |  | https://www.ic3.gov/AnnualReport/Reports/2022_IC3Report.pdf |
| 2023 | no |  | https://www.ic3.gov/AnnualReport/Reports/2023_IC3Report.pdf |
| 2024 | no | 45, 46 | https://www.ic3.gov/AnnualReport/Reports/2024_IC3Report.pdf |
| 2025 | yes | 2, 3, 7, 8, 35, 36, 39, 40, 41, 42, 45, 46, 47, 48, 54, 55, 61, 65, 66 | https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf |
