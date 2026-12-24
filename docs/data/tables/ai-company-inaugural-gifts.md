# Inaugural gifts of AI companies

Table `ai-company-inaugural-gifts` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One AI company and one inauguration, 2025 or 2021, with the gift in the committee’s list or in the company’s lobbying-law report.

Note: For 2025, two records of the same gifts: never add committee_usd and reported_usd. For 2021 only the companies’ reports were read, so the committee’s columns are blank. Gifts made in 2020 stand on older reports that were not read, so the two inaugurations cannot be compared here.

- Rows: 12
- CSV: [ai-company-inaugural-gifts.csv](ai-company-inaugural-gifts.csv)
- Key: `company`, `year`
- Shown on the site at: `#/analysis/ai-company-library-gifts`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| listed_company | inaugural-gifts | company | 9 | 0 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| company | string | Company the row is counted for. A unit that files for itself, such as Waymo, counts for its owner. |
| year | year | Year of the inauguration. |
| given_by | string | Name of the giver: the company, or X Corp., which xAI bought on March 28, 2025, after the gift. |
| listed_company | string | The company’s name in the table inaugural-gifts, which covers 2025. Blank for 2021. |
| committee_usd | usd | Sum in the inaugural committee’s own list at the FEC. Blank for 2021, whose list was not read. Gifts people made in their own names are not counted: the list for 2025 has $1 million each from Timothy D. Cook and Samuel H. Altman. |
| committee_lines | integer | Lines in that list. |
| committee_dates | list | Dates in that list. |
| in_kind_usd | usd | Part the committee lists as goods or services. |
| reported_usd | usd | Sum on the company’s lobbying-law reports. |
| reported_lines | integer | Lines on those reports. |
| reported_dates | list | Dates on those reports. |
| difference_usd | usd | Committee’s sum less the reported sum. Blank for 2021. |
| agrees | string | yes when both sums are the same, no when they differ, blank for 2021, where one record was read. |
| kinds_as_filed | string | Kind the company filed the gift under. |
| half_reported | string | Half years of the reports, or of the committee’s dates where no report lists a gift. |
| report_state | string | payments listed, or no contributions. |
| report_url | url | Address of the company’s report, the latest where there are two. |
| committee_url | url | Address of the committee’s report. |

## Rows

All 12 rows.

| company | year | given_by | listed_company | committee_usd | committee_lines | committee_dates | in_kind_usd | reported_usd | reported_lines | reported_dates | difference_usd | agrees | kinds_as_filed | half_reported | report_state | report_url | committee_url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Amazon | 2025 | Amazon | Amazon | 1888893.52 | 2 | 2024-12-23; 2025-01-20 | 888893.52 | 1888893.52 | 2 | 2024-12-21; 2025-01-20 | 0.00 | yes | Presidential Inaugural Committee | 2024 H2; 2025 H1 | payments listed | https://lda.gov/filings/public/contribution/4aeb0fb5-80e0-445f-b9c6-77da72d2840a/print/ | https://docquery.fec.gov/cgi-bin/forms/C00894162/1910509/ |
| Google | 2025 | Google | Google (Alphabet) | 1000000.00 | 1 | 2025-01-06 | 0.00 | 1000000.00 | 1 | 2025-01-03 | 0.00 | yes | Presidential Inaugural Committee | 2025 H1 | payments listed | https://lda.gov/filings/public/contribution/bd034571-ccfd-4eaf-a175-f5d1a1e37d1e/print/ | https://docquery.fec.gov/cgi-bin/forms/C00894162/1910509/ |
| Meta | 2025 | Meta | Meta | 1000000.00 | 1 | 2024-12-30 | 0.00 | 1000000.00 | 1 | 2024-12-28 | 0.00 | yes | Presidential Inaugural Committee | 2024 H2 | payments listed | https://lda.gov/filings/public/contribution/a186e2de-13b9-4a68-aa9c-5b3fb5058823/print/ | https://docquery.fec.gov/cgi-bin/forms/C00894162/1910509/ |
| Nvidia | 2025 | Nvidia | Nvidia | 1000000.00 | 1 | 2025-01-13 | 0.00 | 1000000.00 | 1 | 2025-01-13 | 0.00 | yes | Presidential Inaugural Committee | 2025 H1 | payments listed | https://lda.gov/filings/public/contribution/00b99182-92df-40e2-a195-e5e7e9a8c341/print/ | https://docquery.fec.gov/cgi-bin/forms/C00894162/1910509/ |
| xAI | 2025 | X Corp. | X Corp. | 1000000.00 | 1 | 2025-01-15 | 1000000.00 | 1000000.00 | 1 | 2025-01-15 | 0.00 | yes | Presidential Inaugural Committee | 2025 H1 | payments listed | https://lda.gov/filings/public/contribution/a240c808-0624-4bea-86e8-d334a53e5d19/print/ | https://docquery.fec.gov/cgi-bin/forms/C00894162/1910509/ |
| IBM | 2025 | IBM | IBM | 750000.00 | 1 | 2025-01-15 | 0.00 | 750000.00 | 1 | 2025-01-15 | 0.00 | yes | Presidential Inaugural Committee | 2025 H1 | payments listed | https://lda.gov/filings/public/contribution/55702a4b-954e-43be-bd64-3c18d282b515/print/ | https://docquery.fec.gov/cgi-bin/forms/C00894162/1910509/ |
| Microsoft | 2025 | Microsoft | Microsoft | 750000.00 | 2 | 2025-01-13; 2025-01-28 | 0.00 | 1000000.00 | 2 | 2025-01-13; 2025-01-13 | -250000.00 | no | Presidential Inaugural Committee | 2025 H1 | payments listed | https://lda.gov/filings/public/contribution/2b9a30d6-b087-4bb6-b45f-4cde199697dd/print/ | https://docquery.fec.gov/cgi-bin/forms/C00894162/1910509/ |
| Scale AI | 2025 | Scale AI | Scale AI / SEAL | 125000.00 | 1 | 2025-01-10 | 0.00 | 0.00 | 0 |  | 125000.00 | no |  | 2025 H1 | no contributions | https://lda.gov/filings/public/contribution/f29eed7c-e499-4c9a-8b4b-d8eb219f5629/print/ | https://docquery.fec.gov/cgi-bin/forms/C00894162/1910509/ |
| Anthropic | 2025 | Anthropic | Anthropic | 50000.00 | 1 | 2025-01-08 | 0.00 | 50000.00 | 1 | 2025-01-08 | 0.00 | yes | FECA | 2025 H1 | payments listed | https://lda.gov/filings/public/contribution/e75b2cf0-9ad9-460e-b7b0-4d9d4a00fa06/print/ | https://docquery.fec.gov/cgi-bin/forms/C00894162/1910509/ |
| Google | 2021 | Google |  |  |  |  |  | 335000.00 | 2 | 2021-01-06; 2021-03-03 |  |  | Presidential Inaugural Committee | 2021 H1 | payments listed | https://lda.gov/filings/public/contribution/72ff6e2f-1216-4fdf-871d-11dc192dd04b/print/ |  |
| Amazon | 2021 | Amazon |  |  |  |  |  | 276509.85 | 1 | 2021-01-20 |  |  | Presidential Inaugural Committee | 2021 H1 | payments listed | https://lda.gov/filings/public/contribution/dc67706c-ba8e-478b-8ca0-7afdaa2bc54a/print/ |  |
| Apple | 2021 | Apple |  |  |  |  |  | 43260.00 | 1 | 2021-01-12 |  |  | Presidential Inaugural Committee | 2021 H1 | payments listed | https://lda.gov/filings/public/contribution/2d269a5a-c251-4f4f-866f-177a75615e2e/print/ |  |
