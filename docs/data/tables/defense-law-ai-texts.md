# Defense laws and AI

Table `defense-law-ai-texts` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One yearly defense law or bill, with the number of its sections with AI in the heading.

Note: The bills for fiscal 2027 are not law. Read their status again before use.

- Rows: 9
- CSV: [defense-law-ai-texts.csv](defense-law-ai-texts.csv)
- Key: `text_id`
- Shown on the site at: `#/analysis/ai-in-the-defense-law`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| text_id | id | Fiscal year, with a letter for the bills. |
| text | string | Short name of the law or bill. |
| number | string | Number of the law or bill. |
| fiscal_year | integer | Fiscal year for which it was written. |
| status | string | What happened to it last. |
| status_day | date | Day on which that happened. |
| is_law | string | yes for the six enacted laws, no for bills. |
| sections | integer | Sections in the text. |
| ai_sections | integer | Sections with artificial intelligence or AI in the heading. |
| sections_naming_ai | integer | Sections with the words artificial intelligence anywhere. |
| with_a_date | integer | Sections with a deadline or time period, including recurring duties without a fixed day. |
| text_url | url | Address of the text. |
| ends_on | date | For the bills: the day this Congress ends. |
| read_on | date | Day the status was read. |

## Rows

All 9 rows.

| text_id | text | number | fiscal_year | status | status_day | is_law | sections | ai_sections | sections_naming_ai | with_a_date | text_url | ends_on | read_on |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 2021 | Law for fiscal 2021 | Public Law 116-283 | 2021 | Enacted | 2021-01-01 | yes | 1257 | 16 | 39 | 9 | https://www.govinfo.gov/content/pkg/PLAW-116publ283/html/PLAW-116publ283.htm |  | 2026-12-24 |
| 2022 | Law for fiscal 2022 | Public Law 117-81 | 2022 | Enacted | 2021-12-27 | yes | 886 | 3 | 12 | 3 | https://www.govinfo.gov/content/pkg/PLAW-117publ81/html/PLAW-117publ81.htm |  | 2026-12-24 |
| 2023 | Law for fiscal 2023 | Public Law 117-263 | 2023 | Enacted | 2022-12-23 | yes | 1693 | 12 | 37 | 11 | https://www.govinfo.gov/content/pkg/PLAW-117publ263/html/PLAW-117publ263.htm |  | 2026-12-24 |
| 2024 | Law for fiscal 2024 | Public Law 118-31 | 2024 | Enacted | 2023-12-22 | yes | 997 | 13 | 31 | 11 | https://www.govinfo.gov/content/pkg/PLAW-118publ31/html/PLAW-118publ31.htm |  | 2026-12-24 |
| 2025 | Law for fiscal 2025 | Public Law 118-159 | 2025 | Enacted | 2024-12-23 | yes | 927 | 13 | 28 | 9 | https://www.govinfo.gov/content/pkg/PLAW-118publ159/html/PLAW-118publ159.htm |  | 2026-12-24 |
| 2026 | Law for fiscal 2026 | Public Law 119-60 | 2026 | Enacted | 2025-12-18 | yes | 1133 | 16 | 40 | 11 | https://www.govinfo.gov/content/pkg/PLAW-119publ60/html/PLAW-119publ60.htm |  | 2026-12-24 |
| 2027H | First House bill for fiscal 2027 | H.R. 8800 | 2027 | Received in the Senate after House passage, 216 to 212 | 2026-09-14 | no | 1109 | 15 | 47 | 13 | https://www.govinfo.gov/content/pkg/BILLS-119hr8800eh/html/BILLS-119hr8800eh.htm | 2027-01-03 | 2026-12-24 |
| 2027S | Senate bill for fiscal 2027 | S. 4784 | 2027 | Vote to end debate on taking up the bill fell short, 56 to 42 | 2026-12-20 | no | 625 | 16 | 34 | 15 | https://www.govinfo.gov/content/pkg/BILLS-119s4784rs/html/BILLS-119s4784rs.htm | 2027-01-03 | 2026-12-24 |
| 2027C | Second House bill for fiscal 2027 | H.R. 11244 | 2027 | Failed in the House, 205 to 216 | 2026-12-16 | no | 1469 | 26 | 61 | 23 | https://www.govinfo.gov/content/pkg/BILLS-119hr11244ih/html/BILLS-119hr11244ih.htm | 2027-01-03 | 2026-12-24 |
