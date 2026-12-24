# AI company contribution reports

Table `ai-company-contribution-reports` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One twice-yearly contribution report in force, by an AI company or a lobbyist it employs.

Note: A report with no contributions is a zero, not a gap. The latest amendment replaces the earlier report. The second half of 2026 is not due until Jan. 30, 2027.

- Rows: 1835
- CSV: [ai-company-contribution-reports.csv](ai-company-contribution-reports.csv)
- Key: `report_uuid`
- Shown on the site at: `#/analysis/ai-company-event-payments`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| company | ai-company-event-totals | company | 1835 | 0 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| report_uuid | id | Report identifier in the register. |
| company | string | Company the row is counted for. A unit that files for itself, such as Waymo, counts for its owner. |
| company_kind | string | Kind of organization: lab, big technology, chips and computing, enterprise software, defense and space, or investor. This site’s grouping. |
| unit | string | Name of the company or unit that filed. |
| filer_kind | string | company, or in-house lobbyist (a lobbyist the company itself employs). |
| filer | string | Company, by its name in the register, or lobbyist. |
| year | year | Year of the report. |
| half | string | Half year the report covers, such as 2025 H1. |
| state | string | payments listed, no contributions, or no lines, box not marked. |
| lines | integer | Payment lines on the report. |
| campaign_usd | usd | Sum of the lines filed as campaign gifts (FECA), the PAC’s included. |
| honorary_usd | usd | Sum of the lines filed as honorary expenses. |
| meeting_usd | usd | Sum of the lines filed as meeting expenses. |
| library_usd | usd | Sum of the lines filed as presidential library expenses. |
| inaugural_usd | usd | Sum of the lines filed as presidential inaugural committee. |
| pacs_named | list | Political committees the filer names as its own. |
| comments_as_filed | string | Comment on the report, as filed. |
| report_type | string | report or amended report. |
| posted | date | Date the report was posted. |
| replaced | integer | Number of earlier versions this report replaced. |
| replaced_uuids | list | Identifiers of the replaced versions, separated by a semicolon. |
| report_url | url | Address of the printed report. |

## Rows

First 20 of 1835 rows. The whole table is the CSV.

| report_uuid | company | company_kind | unit | filer_kind | filer | year | half | state | lines | campaign_usd | honorary_usd | meeting_usd | library_usd | inaugural_usd | pacs_named | comments_as_filed | report_type | posted | replaced | replaced_uuids | report_url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 0ff872ee-9b04-4037-867c-e7829c2c152f | Anthropic | lab | Anthropic | company | ANTHROPIC | 2024 | 2024 H1 | no contributions | 0 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |  |  | report | 2024-07-26 | 0 |  | https://lda.gov/filings/public/contribution/0ff872ee-9b04-4037-867c-e7829c2c152f/print/ |
| ff4a5ce2-46a2-4377-9747-ae1b440b676f | Anthropic | lab | Anthropic | in-house lobbyist | RACHEL APPLETON | 2024 | 2024 H1 | no contributions | 0 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |  |  | report | 2024-07-26 | 0 |  | https://lda.gov/filings/public/contribution/ff4a5ce2-46a2-4377-9747-ae1b440b676f/print/ |
| 82ef4bc6-6d78-48c8-a9c5-544679c1b29d | Anthropic | lab | Anthropic | company | ANTHROPIC | 2024 | 2024 H2 | no contributions | 0 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |  |  | report | 2025-01-30 | 0 |  | https://lda.gov/filings/public/contribution/82ef4bc6-6d78-48c8-a9c5-544679c1b29d/print/ |
| 284b3925-14d0-42fd-bcd1-156f27ba7e23 | Anthropic | lab | Anthropic | in-house lobbyist | RACHEL APPLETON | 2024 | 2024 H2 | no contributions | 0 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |  |  | report | 2025-01-30 | 0 |  | https://lda.gov/filings/public/contribution/284b3925-14d0-42fd-bcd1-156f27ba7e23/print/ |
| e75b2cf0-9ad9-460e-b7b0-4d9d4a00fa06 | Anthropic | lab | Anthropic | company | ANTHROPIC | 2025 | 2025 H1 | payments listed | 1 | 50000.00 | 0.00 | 0.00 | 0.00 | 0.00 |  |  | report | 2025-07-30 | 0 |  | https://lda.gov/filings/public/contribution/e75b2cf0-9ad9-460e-b7b0-4d9d4a00fa06/print/ |
| 262e32ab-9ffa-4012-8547-131e16a70313 | Anthropic | lab | Anthropic | in-house lobbyist | JARED KERSEY POWELL | 2025 | 2025 H1 | no contributions | 0 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |  |  | report | 2025-07-29 | 0 |  | https://lda.gov/filings/public/contribution/262e32ab-9ffa-4012-8547-131e16a70313/print/ |
| edfcc388-7a33-4244-a9b0-05cba708c9b2 | Anthropic | lab | Anthropic | in-house lobbyist | LEAH HARRELSON GRAHAM | 2025 | 2025 H1 | no contributions | 0 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |  |  | report | 2025-07-29 | 0 |  | https://lda.gov/filings/public/contribution/edfcc388-7a33-4244-a9b0-05cba708c9b2/print/ |
| 18adf40c-c172-452e-8a8b-148b0cb7181f | Anthropic | lab | Anthropic | in-house lobbyist | MARY CROGHAN | 2025 | 2025 H1 | no contributions | 0 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |  |  | report | 2025-07-29 | 0 |  | https://lda.gov/filings/public/contribution/18adf40c-c172-452e-8a8b-148b0cb7181f/print/ |
| badfc061-6f9f-4a21-a1d7-9cb243968940 | Anthropic | lab | Anthropic | in-house lobbyist | RACHEL APPLETON | 2025 | 2025 H1 | no contributions | 0 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |  |  | report | 2025-07-29 | 0 |  | https://lda.gov/filings/public/contribution/badfc061-6f9f-4a21-a1d7-9cb243968940/print/ |
| 45d9304f-0ec6-475a-92f5-39f55825460f | Anthropic | lab | Anthropic | company | ANTHROPIC | 2025 | 2025 H2 | no contributions | 0 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |  |  | report | 2026-01-30 | 0 |  | https://lda.gov/filings/public/contribution/45d9304f-0ec6-475a-92f5-39f55825460f/print/ |
| 6afdebeb-bb68-4a2b-b39a-25a64731df07 | Anthropic | lab | Anthropic | in-house lobbyist | JARED KERSEY POWELL | 2025 | 2025 H2 | payments listed | 4 | 3250.00 | 0.00 | 0.00 | 0.00 | 0.00 |  |  | report | 2026-01-30 | 0 |  | https://lda.gov/filings/public/contribution/6afdebeb-bb68-4a2b-b39a-25a64731df07/print/ |
| 80bd4e18-574e-45e0-8a07-68e02f9e86e7 | Anthropic | lab | Anthropic | in-house lobbyist | LEAH HARRELSON GRAHAM | 2025 | 2025 H2 | no contributions | 0 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |  |  | report | 2026-01-30 | 0 |  | https://lda.gov/filings/public/contribution/80bd4e18-574e-45e0-8a07-68e02f9e86e7/print/ |
| 693149cd-0396-45a0-92ca-c95b1cee0aa9 | Anthropic | lab | Anthropic | in-house lobbyist | MARY CROGHAN | 2025 | 2025 H2 | no contributions | 0 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |  |  | report | 2026-01-30 | 0 |  | https://lda.gov/filings/public/contribution/693149cd-0396-45a0-92ca-c95b1cee0aa9/print/ |
| 4aa38005-946b-4ff0-b5a3-6b053cfe7ef9 | Anthropic | lab | Anthropic | in-house lobbyist | RACHEL APPLETON | 2025 | 2025 H2 | no contributions | 0 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |  |  | report | 2026-01-30 | 0 |  | https://lda.gov/filings/public/contribution/4aa38005-946b-4ff0-b5a3-6b053cfe7ef9/print/ |
| 377e1f48-d989-43f0-9b9d-61c72a75d90d | Anthropic | lab | Anthropic | company | ANTHROPIC | 2026 | 2026 H1 | payments listed | 13 | 58000.00 | 0.00 | 0.00 | 0.00 | 0.00 | Anthropic PBC Political Action Committee (AnthroPAC) |  | report | 2026-07-30 | 0 |  | https://lda.gov/filings/public/contribution/377e1f48-d989-43f0-9b9d-61c72a75d90d/print/ |
| ebd75285-99aa-4c92-af7b-d48e2260bac3 | Anthropic | lab | Anthropic | in-house lobbyist | ANTHONY CIMINO | 2026 | 2026 H1 | no contributions | 0 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |  |  | report | 2026-07-30 | 0 |  | https://lda.gov/filings/public/contribution/ebd75285-99aa-4c92-af7b-d48e2260bac3/print/ |
| cf64b037-39e4-4486-9e14-c3ed29d54e8a | Anthropic | lab | Anthropic | in-house lobbyist | BENJAMIN MERKEL | 2026 | 2026 H1 | no contributions | 0 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |  |  | report | 2026-07-30 | 0 |  | https://lda.gov/filings/public/contribution/cf64b037-39e4-4486-9e14-c3ed29d54e8a/print/ |
| d76c79be-b24e-4c07-a5f8-d7b6a817f661 | Anthropic | lab | Anthropic | in-house lobbyist | BRIAN PETERS | 2026 | 2026 H1 | no contributions | 0 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | AnthroPAC | Filer serves as Board Member for Anthropic PBC Political Action Committee (AnthroPAC). Applicable contributions appear on Anthropic PBC 's LD-203 report. | report | 2026-08-03 | 0 |  | https://lda.gov/filings/public/contribution/d76c79be-b24e-4c07-a5f8-d7b6a817f661/print/ |
| 4929fffa-404d-4e30-bb36-da3e6ae73834 | Anthropic | lab | Anthropic | in-house lobbyist | JARED KERSEY POWELL | 2026 | 2026 H1 | payments listed | 3 | 2500.00 | 0.00 | 0.00 | 0.00 | 0.00 |  | Filer serves as Board Member for Anthropic PBC Political Action Committee (AnthroPAC). Applicable contributions appear on Anthropic PBC 's LD-203 report. | report | 2026-07-30 | 0 |  | https://lda.gov/filings/public/contribution/4929fffa-404d-4e30-bb36-da3e6ae73834/print/ |
| 9352c9d1-c98b-4bf5-8b90-9b60f6f7b5e5 | Anthropic | lab | Anthropic | in-house lobbyist | JUSTIN MATURO | 2026 | 2026 H1 | no contributions | 0 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |  |  | report | 2026-07-30 | 0 |  | https://lda.gov/filings/public/contribution/9352c9d1-c98b-4bf5-8b90-9b60f6f7b5e5/print/ |
