# House spending on AI tools by quarter

Table `house-ai-by-quarter` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One quarter of the House’s spending report.

Note: House Statement of Disbursements, April 2023 to Sept. 2026. Only purchases that name OpenAI, ChatGPT, Anthropic, Claude or xAI as the seller, or Copilot as the program, are here. AI inside other contracts is not. Copilot was bought centrally, by the House’s computer office, and stands apart: paid_usd never includes it. An office counts once a quarter for each company it paid. Some offices pay a year at once.

- Rows: 14
- CSV: [house-ai-by-quarter.csv](house-ai-by-quarter.csv)
- Key: `quarter`
- Shown on the site at: `#/analysis/house-offices-buy-ai`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| quarter | id | Year and quarter. |
| period | string | The quarter in words. |
| payments | integer | Payment lines for ChatGPT, Claude and Grok, refunds included. |
| offices | integer | Offices with such a line. |
| paid_usd | usd | Net payments for ChatGPT, Claude and Grok together. Copilot is not in it. |
| openai_offices | integer | Offices with a line for OpenAI. |
| openai_usd | usd | Net payments to OpenAI. |
| anthropic_offices | integer | Offices with a line for Anthropic. |
| anthropic_usd | usd | Net payments to Anthropic. |
| other_usd | usd | Net payments to other AI toolmakers. |
| copilot_usd | usd | Paid for Microsoft’s Copilot by the House’s computer office. |
| file_lines | integer | Lines in the quarter’s file, all sellers. |
| file_url | url | The quarter’s file on house.gov. |

## Rows

All 14 rows.

| quarter | period | payments | offices | paid_usd | openai_offices | openai_usd | anthropic_offices | anthropic_usd | other_usd | copilot_usd | file_lines | file_url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 2023Q2 | April to June 2023 | 7 | 2 | 845.20 | 2 | 845.20 | 0 | 0.00 | 0.00 | 0.00 | 131583 | https://www.house.gov/sites/default/files/2023-08/APRIL-JUNE%202023%20SOD%20DETAIL%20GRID-FINAL.csv |
| 2023Q3 | July to Sept. 2023 | 44 | 11 | 3674.00 | 11 | 3674.00 | 0 | 0.00 | 0.00 | 0.00 | 134380 | https://www.house.gov/sites/default/files/2023-11/JULY-SEPTEMBER-2023-SOD-DETAIL-GRID-FINAL.csv |
| 2023Q4 | Oct. to Dec. 2023 | 57 | 15 | 2678.00 | 15 | 2678.00 | 0 | 0.00 | 0.00 | 0.00 | 125293 | https://www.house.gov/sites/default/files/2024-02/OCT-DEC-2023-SOD-DETAIL-GRID-FINAL.csv |
| 2024Q1 | Jan. to March 2024 | 79 | 17 | 4629.83 | 17 | 4629.83 | 0 | 0.00 | 0.00 | 0.00 | 150033 | https://www.house.gov/sites/default/files/2024-05/JAN-MAR-2024-SOD-DETAIL-GRID-FINAL.csv |
| 2024Q2 | April to June 2024 | 86 | 23 | 10803.21 | 23 | 10803.21 | 0 | 0.00 | 0.00 | 0.00 | 133557 | https://www.house.gov/sites/default/files/2024-08/APRIL-JUNE-2024-SOD-DETAIL-GRID-FINAL.csv |
| 2024Q3 | July to Sept. 2024 | 94 | 24 | 5371.12 | 24 | 5371.12 | 0 | 0.00 | 0.00 | 0.00 | 128823 | https://www.house.gov/sites/default/files/2024-11/JULY-SEPTEMBER_2024_SOD_DETAIL_GRID-FINAL.csv |
| 2024Q4 | Oct. to Dec. 2024 | 82 | 28 | 5383.22 | 28 | 5383.22 | 0 | 0.00 | 0.00 | 0.00 | 129843 | https://www.house.gov/sites/default/files/2025-02/OCTOBER-DECEMBER-2024-SOD-DETAIL-GRID-FINAL.csv |
| 2025Q1 | Jan. to March 2025 | 119 | 41 | 12097.00 | 40 | 11861.83 | 1 | 235.17 | 0.00 | 0.00 | 138793 | https://www.house.gov/sites/default/files/2025-05/JANUARY-MARCH-2025-SOD-DETAIL-GRID-FINAL.csv |
| 2025Q2 | April to June 2025 | 190 | 60 | 16883.92 | 58 | 14993.92 | 1 | 1590.00 | 300.00 | 0.00 | 136241 | https://www.house.gov/sites/default/files/2025-08/APRIL-JUNE%202025%20SOD%20DETAIL%20GRID-FINAL.csv |
| 2025Q3 | July to Sept. 2025 | 229 | 63 | 17589.33 | 60 | 15614.12 | 5 | 1975.21 | 0.00 | 1407120.00 | 133174 | https://www.house.gov/sites/default/files/2025-11/grids/JULY-SEPTEMBER%202025%20SOD%20DETAIL%20GRID-FINAL.csv |
| 2025Q4 | Oct. to Dec. 2025 | 147 | 65 | 18159.32 | 62 | 15499.90 | 4 | 2659.42 | 0.00 | 0.00 | 101864 | https://www.house.gov/sites/default/files/2026-02/OCT-DEC-2025-SOD-DETAIL-GRID-FINAL.csv |
| 2026Q1 | Jan. to March 2026 | 270 | 73 | 61408.28 | 66 | 54472.46 | 8 | 6935.82 | 0.00 | 0.00 | 146768 | https://www.house.gov/sites/default/files/2026-05/grids/JAN-MAR%202026%20SOD%20DETAIL%20GRID-FINAL.csv |
| 2026Q2 | April to June 2026 | 273 | 73 | 37548.89 | 59 | 28178.77 | 18 | 9070.12 | 300.00 | 0.00 | 133091 | https://www.house.gov/sites/default/files/2026-08/grids/APRIL-JUNE%202026%20SOD%20DETAIL%20GRID-FINAL.csv |
| 2026Q3 | July to Sept. 2026 | 371 | 87 | 37935.03 | 62 | 13825.97 | 35 | 24109.06 | 0.00 | 1535040.00 | 127163 | https://www.house.gov/sites/default/files/2026-11/grids/JULY-SEPT-2026-SOD-DETAIL-GRID-FINAL.csv |
