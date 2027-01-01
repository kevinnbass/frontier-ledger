# AI names searched in spending records

Table `ai-names-in-spending-records` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One AI name searched in one set of spending records.

Note: Counts for the House and Senate reports, April 2023 to Sept. 2026, and the FEC file from Jan. 2025. In the House files every column was searched, the seller, description and program name among them. The Senate’s report often names only the bank for card purchases, or only a reseller for software licenses. other_meaning_lines are lines about something else, such as people named Claude. Never add the three records.

- Rows: 21
- CSV: [ai-names-in-spending-records.csv](ai-names-in-spending-records.csv)
- Key: `search_key`
- Shown on the site at: `#/analysis/house-offices-buy-ai`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| search_key | id | Record and name. |
| record_kind | id | house, senate or campaigns. |
| record | string | The record searched. |
| name | string | Names searched. |
| bought | string | yes if the record holds a line that counts, else no. |
| lines | integer | Lines whose seller, or for Copilot whose program, is the AI company or its product. |
| amount_usd | usd | Net sum of those lines. |
| other_meaning_lines | integer | Lines with the word in another meaning, left out. |
| purpose_only_lines | integer | Lines that name the tool only in the purpose, left out. Searched in committee reports only. |
| purpose_only_usd | usd | Net sum of those lines. |
| found | string | Where the line stands, for the Senate’s one line and the House’s Copilot. |
| covers_from | date | First day covered. |
| covers_to | date | Last day covered. |
| record_url | url | Official address of the record or its newest part. |

## Rows

All 21 rows.

| search_key | record_kind | record | name | bought | lines | amount_usd | other_meaning_lines | purpose_only_lines | purpose_only_usd | found | covers_from | covers_to | record_url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| house-openai | house | House Statement of Disbursements | OpenAI or ChatGPT | yes | 1806 | 187831.55 | 0 |  |  |  | 2023-04-01 | 2026-09-30 | https://www.house.gov/the-house-explained/open-government/statement-of-disbursements/archive |
| house-anthropic | house | House Statement of Disbursements | Anthropic or Claude | yes | 240 | 46574.80 | 48 |  |  |  | 2023-04-01 | 2026-09-30 | https://www.house.gov/the-house-explained/open-government/statement-of-disbursements/archive |
| house-xai | house | House Statement of Disbursements | xAI or Grok | yes | 2 | 600.00 | 0 |  |  |  | 2023-04-01 | 2026-09-30 | https://www.house.gov/the-house-explained/open-government/statement-of-disbursements/archive |
| house-perplexity | house | House Statement of Disbursements | Perplexity | no | 0 | 0.00 | 0 |  |  |  | 2023-04-01 | 2026-09-30 | https://www.house.gov/the-house-explained/open-government/statement-of-disbursements/archive |
| house-gemini | house | House Statement of Disbursements | Gemini | no | 0 | 0.00 | 10 |  |  |  | 2023-04-01 | 2026-09-30 | https://www.house.gov/the-house-explained/open-government/statement-of-disbursements/archive |
| house-copilot | house | House Statement of Disbursements | Copilot | yes | 2 | 2942160.00 | 0 |  |  | The program column names Copilot. The seller printed is a reseller, Insight Public Sector. Bought by the House’s computer office. | 2023-04-01 | 2026-09-30 | https://www.house.gov/the-house-explained/open-government/statement-of-disbursements/archive |
| house-midjourney | house | House Statement of Disbursements | Midjourney | no | 0 | 0.00 | 0 |  |  |  | 2023-04-01 | 2026-09-30 | https://www.house.gov/the-house-explained/open-government/statement-of-disbursements/archive |
| senate-openai | senate | Report of the Secretary of the Senate | OpenAI or ChatGPT | yes | 1 | 140000.00 | 0 |  |  | Sergeant at Arms and Doorkeeper of the Senate. Software license from 2026-03-27 to 2027-01-27. Posted 2026-05-05. Part I, page B-471. | 2023-04-01 | 2026-09-30 | https://www.govinfo.gov/content/pkg/GPO-CDOC-119sdoc8/pdf/GPO-CDOC-119sdoc8-1.pdf |
| senate-anthropic | senate | Report of the Secretary of the Senate | Anthropic or Claude | no | 0 | 0.00 | 531 |  |  |  | 2023-04-01 | 2026-09-30 | https://www.govinfo.gov/content/pkg/GPO-CDOC-119sdoc8/pdf/GPO-CDOC-119sdoc8-1.pdf |
| senate-xai | senate | Report of the Secretary of the Senate | xAI or Grok | no | 0 | 0.00 | 0 |  |  |  | 2023-04-01 | 2026-09-30 | https://www.govinfo.gov/content/pkg/GPO-CDOC-119sdoc8/pdf/GPO-CDOC-119sdoc8-1.pdf |
| senate-perplexity | senate | Report of the Secretary of the Senate | Perplexity | no | 0 | 0.00 | 0 |  |  |  | 2023-04-01 | 2026-09-30 | https://www.govinfo.gov/content/pkg/GPO-CDOC-119sdoc8/pdf/GPO-CDOC-119sdoc8-1.pdf |
| senate-gemini | senate | Report of the Secretary of the Senate | Gemini | no | 0 | 0.00 | 0 |  |  |  | 2023-04-01 | 2026-09-30 | https://www.govinfo.gov/content/pkg/GPO-CDOC-119sdoc8/pdf/GPO-CDOC-119sdoc8-1.pdf |
| senate-copilot | senate | Report of the Secretary of the Senate | Copilot | no | 0 | 0.00 | 0 |  |  |  | 2023-04-01 | 2026-09-30 | https://www.govinfo.gov/content/pkg/GPO-CDOC-119sdoc8/pdf/GPO-CDOC-119sdoc8-1.pdf |
| senate-midjourney | senate | Report of the Secretary of the Senate | Midjourney | no | 0 | 0.00 | 0 |  |  |  | 2023-04-01 | 2026-09-30 | https://www.govinfo.gov/content/pkg/GPO-CDOC-119sdoc8/pdf/GPO-CDOC-119sdoc8-1.pdf |
| campaigns-openai | campaigns | FEC operating expenditures | OpenAI or ChatGPT | yes | 705 | 72941.83 | 0 | 22 | 517.19 |  | 2025-01-01 | 2026-11-23 | https://www.fec.gov/files/bulk-downloads/2026/oppexp26.zip |
| campaigns-anthropic | campaigns | FEC operating expenditures | Anthropic or Claude | yes | 940 | 144582.29 | 123 | 14 | 839.05 |  | 2025-01-01 | 2026-11-23 | https://www.fec.gov/files/bulk-downloads/2026/oppexp26.zip |
| campaigns-xai | campaigns | FEC operating expenditures | xAI or Grok | yes | 30 | 3416.20 | 18 | 3 | 110.00 |  | 2025-01-01 | 2026-11-23 | https://www.fec.gov/files/bulk-downloads/2026/oppexp26.zip |
| campaigns-perplexity | campaigns | FEC operating expenditures | Perplexity | yes | 52 | 3884.33 | 0 | 0 | 0.00 |  | 2025-01-01 | 2026-11-23 | https://www.fec.gov/files/bulk-downloads/2026/oppexp26.zip |
| campaigns-gemini | campaigns | FEC operating expenditures | Gemini | no | 0 | 0.00 | 42 | 0 | 0.00 |  | 2025-01-01 | 2026-11-23 | https://www.fec.gov/files/bulk-downloads/2026/oppexp26.zip |
| campaigns-copilot | campaigns | FEC operating expenditures | Copilot | no | 0 | 0.00 | 3 | 0 | 0.00 |  | 2025-01-01 | 2026-11-23 | https://www.fec.gov/files/bulk-downloads/2026/oppexp26.zip |
| campaigns-midjourney | campaigns | FEC operating expenditures | Midjourney | yes | 26 | 2028.28 | 0 | 0 | 0.00 |  | 2025-01-01 | 2026-11-23 | https://www.fec.gov/files/bulk-downloads/2026/oppexp26.zip |
