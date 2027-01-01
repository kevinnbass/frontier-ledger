# Clients, AI bills and sides

Table `ai-bill-side-pairs` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One client and one California AI bill it lobbied on, with any side on record.

Note: A blank side means none found. Concerns and requests for changes are not a side.

- Rows: 483
- CSV: [ai-bill-side-pairs.csv](ai-bill-side-pairs.csv)
- Key: `pair_key`
- Shown on the site at: `#/analysis/amazon-on-california-ai-bills`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| pair_key | id | Client and bill. |
| client | string | Company, trade group or union. |
| bill_key | string | State, session and number. |
| bill | string | Number of the bill in California. |
| what | string | What the bill does, in short. |
| first_period | string | First quarter named. |
| last_period | string | Last quarter named. |
| side_in_reports | string | Latest side in a committee or floor report. |
| side_in_reports_day | date | Day of one report that gives this side. Later reports may repeat it. |
| side_anywhere | string | Latest side in any record this site found. |
| side_anywhere_day | date | Day of that record. |
| side_anywhere_record | string | Kind of record. |
| side_url | url | Address of that record. |
| lobbying_report_url | url | A lobbying report that names the bill. |

## Rows

First 20 of 483 rows. The whole table is the CSV.

| pair_key | client | bill_key | bill | what | first_period | last_period | side_in_reports | side_in_reports_day | side_anywhere | side_anywhere_day | side_anywhere_record | side_url | lobbying_report_url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| amazon\|ca-20192020-AB2269 | Amazon | ca-20192020-AB2269 | AB 2269 | Bias tests for automated decision systems sold by businesses | 2020 Q1 | 2020 Q1 |  |  |  |  |  |  | https://cal-access.sos.ca.gov/PDFGen/pdfgen.prg?filingid=2468958&amendid=0 |
| amazon\|ca-20192020-AB976 | Amazon | ca-20192020-AB976 | AB 976 | Artificial Intelligence in State Government Services Commission. | 2019 Q2 | 2019 Q3 |  |  |  |  |  |  | https://cal-access.sos.ca.gov/PDFGen/pdfgen.prg?filingid=2418119&amendid=0 |
| amazon\|ca-20212022-AB13 | Amazon | ca-20212022-AB13 | AB 13 | Buying rules for automated decision systems of state agencies | 2021 Q1 | 2021 Q3 |  |  |  |  |  |  | https://cal-access.sos.ca.gov/PDFGen/pdfgen.prg?filingid=2622769&amendid=0 |
| amazon\|ca-20212022-AB1651 | Amazon | ca-20212022-AB1651 | AB 1651 | Limits on monitoring and algorithms at work | 2022 Q2 | 2022 Q2 |  |  |  |  |  |  | https://cal-access.sos.ca.gov/PDFGen/pdfgen.prg?filingid=2705743&amendid=0 |
| amazon\|ca-20232024-AB2013 | Amazon | ca-20232024-AB2013 | AB 2013 | Generative artificial intelligence: training data transparency. | 2024 Q2 | 2024 Q4 |  |  |  |  |  |  | https://cal-access.sos.ca.gov/PDFGen/pdfgen.prg?filingid=3011609&amendid=0 |
| amazon\|ca-20232024-AB2602 | Amazon | ca-20232024-AB2602 | AB 2602 | Contracts against public policy: personal or professional services: digital replicas. | 2024 Q2 | 2024 Q3 |  |  |  |  |  |  | https://cal-access.sos.ca.gov/PDFGen/pdfgen.prg?filingid=2980001&amendid=0 |
| amazon\|ca-20232024-AB2655 | Amazon | ca-20232024-AB2655 | AB 2655 | Defending Democracy from Deepfake Deception Act of 2024. | 2024 Q3 | 2024 Q3 |  |  |  |  |  |  | https://cal-access.sos.ca.gov/PDFGen/pdfgen.prg?filingid=2980001&amendid=0 |
| amazon\|ca-20232024-AB2930 | Amazon | ca-20232024-AB2930 | AB 2930 | Impact assessments and notice when an automated system helps make important decisions about people | 2024 Q2 | 2024 Q4 |  |  |  |  |  |  | https://cal-access.sos.ca.gov/PDFGen/pdfgen.prg?filingid=3011609&amendid=0 |
| amazon\|ca-20232024-AB302 | Amazon | ca-20232024-AB302 | AB 302 | Department of Technology: high-risk automated decision systems: inventory. | 2023 Q2 | 2023 Q3 |  |  |  |  |  |  | https://cal-access.sos.ca.gov/PDFGen/pdfgen.prg?filingid=2854493&amendid=0 |
| amazon\|ca-20232024-AB3030 | Amazon | ca-20232024-AB3030 | AB 3030 | Health care services: artificial intelligence. | 2024 Q2 | 2024 Q3 |  |  |  |  |  |  | https://cal-access.sos.ca.gov/PDFGen/pdfgen.prg?filingid=2980001&amendid=0 |
| amazon\|ca-20232024-AB3204 | Amazon | ca-20232024-AB3204 | AB 3204 | Data Digesters Registration Act. | 2024 Q2 | 2024 Q2 |  |  |  |  |  |  | https://cal-access.sos.ca.gov/PDFGen/pdfgen.prg?filingid=2935727&amendid=0 |
| amazon\|ca-20232024-AB3211 | Amazon | ca-20232024-AB3211 | AB 3211 | California Digital Content Provenance Standards. | 2024 Q2 | 2024 Q3 |  |  |  |  |  |  | https://cal-access.sos.ca.gov/PDFGen/pdfgen.prg?filingid=2980001&amendid=0 |
| amazon\|ca-20232024-AB331 | Amazon | ca-20232024-AB331 | AB 331 | Impact assessments for automated tools used in important decisions | 2023 Q1 | 2023 Q3 |  |  |  |  |  |  | https://cal-access.sos.ca.gov/PDFGen/pdfgen.prg?filingid=2854493&amendid=0 |
| amazon\|ca-20232024-SB1047 | Amazon | ca-20232024-SB1047 | SB 1047 | Safety duties for developers of the largest AI models | 2024 Q1 | 2024 Q4 |  |  |  |  |  |  | https://cal-access.sos.ca.gov/PDFGen/pdfgen.prg?filingid=3011609&amendid=0 |
| amazon\|ca-20232024-SB1120 | Amazon | ca-20232024-SB1120 | SB 1120 | Health care coverage: utilization review. | 2024 Q2 | 2024 Q3 |  |  |  |  |  |  | https://cal-access.sos.ca.gov/PDFGen/pdfgen.prg?filingid=2980001&amendid=0 |
| amazon\|ca-20232024-SB1220 | Amazon | ca-20232024-SB1220 | SB 1220 | Public benefits contracts: phone operator jobs. | 2024 Q2 | 2024 Q3 |  |  |  |  |  |  | https://cal-access.sos.ca.gov/PDFGen/pdfgen.prg?filingid=2980001&amendid=0 |
| amazon\|ca-20232024-SB892 | Amazon | ca-20232024-SB892 | SB 892 | Public contracts: automated decision systems: procurement standards. | 2024 Q2 | 2024 Q3 |  |  |  |  |  |  | https://cal-access.sos.ca.gov/PDFGen/pdfgen.prg?filingid=2980001&amendid=0 |
| amazon\|ca-20232024-SB942 | Amazon | ca-20232024-SB942 | SB 942 | California AI Transparency Act. | 2024 Q2 | 2024 Q3 |  |  |  |  |  |  | https://cal-access.sos.ca.gov/PDFGen/pdfgen.prg?filingid=2980001&amendid=0 |
| amazon\|ca-20252026-AB1018 | Amazon | ca-20252026-AB1018 | AB 1018 | Automated decisions on jobs, housing, loans or care. Appeal of adverse decisions for deployers with over 25 employees | 2025 Q2 | 2026 Q3 |  |  |  |  |  |  | https://cal-access.sos.ca.gov/PDFGen/pdfgen.prg?filingid=3226042&amendid=0 |
| amazon\|ca-20252026-AB1064 | Amazon | ca-20252026-AB1064 | AB 1064 | Leading Ethical AI Development (LEAD) for Kids Act. | 2025 Q2 | 2025 Q3 |  |  |  |  |  |  | https://cal-access.sos.ca.gov/PDFGen/pdfgen.prg?filingid=3091574&amendid=0 |
