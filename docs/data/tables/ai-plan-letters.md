# Letters on the AI Action Plan

Table `ai-plan-letters` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One letter by a company or group on the AI Action Plan, with the results of its asks counted.

Note: Eight companies and four groups. Letters with wide headings have fewer asks.

- Rows: 12
- CSV: [ai-plan-letters.csv](ai-plan-letters.csv)
- Key: `letter`
- Shown on the site at: `#/analysis/what-ai-companies-asked-the-white-house`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| letter | string | Company or group that wrote. The government’s page gives 10,068 responses in all. |
| side | string | company or group. |
| who | string | What the writer is. |
| letter_day | date | Day printed on the letter. Blank where none is printed. |
| asks | integer | Number of asks counted in this letter. |
| in_plan | integer | Asks in the plan. |
| in_order | integer | Asks not in the plan, or only partly, but in an order. |
| in_part | integer | Asks in the plan or an order in part. |
| against | integer | Asks against which the plan or an order says the opposite, or wants less of the act asked for. |
| nothing_found | integer | Asks for which nothing was found. |
| letter_url | url | The letter at the government’s site. |

## Rows

All 12 rows.

| letter | side | who | letter_day | asks | in_plan | in_order | in_part | against | nothing_found | letter_url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| OpenAI | company | AI company | 2025-03-13 | 5 | 0 | 0 | 4 | 0 | 1 | https://files.nitrd.gov/90-fr-9088/OpenAI-RFI-2025.pdf |
| Anthropic | company | AI company | 2025-03-06 | 6 | 2 | 0 | 4 | 0 | 0 | https://files.nitrd.gov/90-fr-9088/Anthropic-AI-RFI-2025.pdf |
| Google | company | AI company | 2025-03-13 | 12 | 3 | 1 | 4 | 0 | 4 | https://files.nitrd.gov/90-fr-9088/Google-RFI-2025.pdf |
| Meta | company | AI company | 2025-03-14 | 10 | 3 | 1 | 5 | 0 | 1 | https://files.nitrd.gov/90-fr-9088/Meta-AI-RFI-2025.pdf |
| Microsoft | company | AI company |  | 12 | 3 | 0 | 8 | 0 | 1 | https://files.nitrd.gov/90-fr-9088/Microsoft-AI-RFI-2025.pdf |
| Amazon | company | AI company |  | 8 | 5 | 0 | 3 | 0 | 0 | https://files.nitrd.gov/90-fr-9088/Amazon-AI-RFI-2025.pdf |
| IBM | company | AI company | 2025-02-28 | 4 | 1 | 0 | 2 | 0 | 1 | https://files.nitrd.gov/90-fr-9088/Ryan-Hagemann-IBM-AI-RFI-2025.pdf |
| Andreessen Horowitz | company | Investor in AI companies | 2025-03-14 | 7 | 2 | 1 | 3 | 0 | 1 | https://files.nitrd.gov/90-fr-9088/AHCapitalManagement-AI-RFI-2025.pdf |
| National Education Association | group | Union of teachers and school staff | 2025-03-14 | 7 | 0 | 0 | 1 | 0 | 6 | https://files.nitrd.gov/90-fr-9088/NEA-AI-RFI-2025.pdf |
| Leadership Conference on Civil and Human Rights | group | Coalition of civil rights groups | 2025-03-14 | 5 | 1 | 0 | 1 | 1 | 2 | https://files.nitrd.gov/90-fr-9088/AI-RFI-2025-1351.pdf |
| News/Media Alliance | group | Association of news publishers | 2025-03-14 | 3 | 0 | 0 | 1 | 0 | 2 | https://files.nitrd.gov/90-fr-9088/NewsMediaAlliance-AI-RFI-2025.pdf |
| Future of Life Institute | group | Group on the dangers of AI | 2025-03-14 | 11 | 1 | 0 | 2 | 2 | 6 | https://files.nitrd.gov/90-fr-9088/FLI-AI-RFI-2025.pdf |
