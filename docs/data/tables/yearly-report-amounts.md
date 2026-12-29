# Amounts in yearly reports

Table `yearly-report-amounts` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One dollar amount that a yearly report prints in connection with Anthropic or OpenAI.

Note: Never add these: they are payments, promises, values and revenue, and some contain others. OpenAI amounts come only from reports filed in 2026.

- Rows: 20
- CSV: [yearly-report-amounts.csv](yearly-report-amounts.csv)
- Key: `amount_id`
- Shown on the site at: `#/analysis/yearly-reports-that-name-ai-labs`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| amount_id | id | Lab, company number, year of filing and a running number. |
| company | string | Company whose report prints the amount, in a short form of its name. |
| lab | string | The AI lab that the amount is connected with: Anthropic or OpenAI. |
| amount_usd | usd | Amount in dollars, as the report prints it. |
| amount | string | The same amount in short form. |
| kind_of_money | string | What sort of money it is: investment, value of a stake, sales to the lab, revenue from the lab, settlement, or a lease with a third company. |
| status | string | How far it has gone: for example paid, agreed, promised, estimated, on the balance sheet, or the value of a contract. |
| when | string | Day or time for which the report gives the amount. |
| what | string | What the amount is for, in this site’s words. |
| words | string | Words of the report that print the amount, exact. |
| year_filed | year | Year in which the report was filed, not the business year it covers. |
| filed | date | Day on which the report was filed. |
| filing_url | url | Address of the filing at the Securities and Exchange Commission. |

## Rows

All 20 rows.

| amount_id | company | lab | amount_usd | amount | kind_of_money | status | when | what | words | year_filed | filed | filing_url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| anthropic-1018724-2024-01 | Amazon | Anthropic | 1250000000 | $1.25 billion | Investment | Paid | 2023 | Convertible note | we invested $1.25 billion in a note from Anthropic | 2024 | 2024-02-02 | https://www.sec.gov/Archives/edgar/data/1018724/000101872424000008/amzn-20231231.htm |
| anthropic-1018724-2024-02 | Amazon | Anthropic | 2750000000 | $2.75 billion | Investment | Agreed, up to | By the first quarter of 2024 | Second convertible note | invest up to an additional $2.75 billion in a second convertible note | 2024 | 2024-02-02 | https://www.sec.gov/Archives/edgar/data/1018724/000101872424000008/amzn-20231231.htm |
| anthropic-1018724-2025-03 | Amazon | Anthropic | 2750000000 | $2.75 billion | Investment | Paid | First quarter of 2024 | Second convertible note | In Q1 2024, we invested $2.75 billion | 2025 | 2025-02-07 | https://www.sec.gov/Archives/edgar/data/1018724/000101872425000004/amzn-20241231.htm |
| anthropic-1018724-2025-04 | Amazon | Anthropic | 1300000000 | $1.3 billion | Investment | Paid | Fourth quarter of 2024 | Third convertible note | invested $1.3 billion in a third convertible note | 2025 | 2025-02-07 | https://www.sec.gov/Archives/edgar/data/1018724/000101872425000004/amzn-20241231.htm |
| anthropic-1018724-2025-05 | Amazon | Anthropic | 2700000000 | $2.7 billion | Investment | Agreed | By the fourth quarter of 2025 | Further commitment for 2025 | will invest an additional $2.7 billion by Q4 2025 | 2025 | 2025-02-07 | https://www.sec.gov/Archives/edgar/data/1018724/000101872425000004/amzn-20241231.htm |
| anthropic-1018724-2026-20 | Amazon | Anthropic | 5300000000 | $5.3 billion | Investment | Paid | Third quarter of 2023 to fourth quarter of 2024 | Convertible notes, all payments of that time | we invested $5.3 billion in convertible notes from Anthropic | 2026 | 2026-02-06 | https://www.sec.gov/Archives/edgar/data/1018724/000101872426000004/amzn-20251231.htm |
| anthropic-1018724-2026-06 | Amazon | Anthropic | 2700000000 | $2.7 billion | Investment | Paid | 2025 | Convertible notes | including $2.7 billion we invested in 2025 | 2026 | 2026-02-06 | https://www.sec.gov/Archives/edgar/data/1018724/000101872426000004/amzn-20251231.htm |
| anthropic-1018724-2026-07 | Amazon | Anthropic | 14800000000 | $14.8 billion | Value of the stake | On the balance sheet | Dec. 31, 2025 | Nonvoting preferred stock; the value, not what was paid | nonvoting preferred stock was approximately $14.8 billion | 2026 | 2026-02-06 | https://www.sec.gov/Archives/edgar/data/1018724/000101872426000004/amzn-20251231.htm |
| anthropic-1018724-2026-08 | Amazon | Anthropic | 45800000000 | $45.8 billion | Value of the stake | Estimated | Dec. 31, 2025 | Convertible notes; the value, not what was paid | approximately $45.8 billion | 2026 | 2026-02-06 | https://www.sec.gov/Archives/edgar/data/1018724/000101872426000004/amzn-20251231.htm |
| anthropic-1015650-2026-09 | SK Telecom | Anthropic | 100000000 | $100 million | Investment | Paid | August 2023 | Shares | equity investment of US$100 million in Anthropic | 2026 | 2026-04-29 | https://www.sec.gov/Archives/edgar/data/1015650/000119312526188763/d78252d20f.htm |
| anthropic-1964789-2026-10 | Hut 8 | Anthropic | 7000000000 | $7.0 billion | Lease with a third company | Contract value | 15 years, first delivery planned for the second quarter of 2027 | Lease with Fluidstack, not with Anthropic, in a partnership of the three | base contract value of approximately $7.0 billion | 2026 | 2026-02-25 | https://www.sec.gov/Archives/edgar/data/1964789/000110465926019392/hut-20251231x10k.htm |
| anthropic-107140-2026-11 | John Wiley & Sons | Anthropic | 1500000000 | $1.5 billion | Settlement | Agreed | August 2025 | For class payments and case costs. Wiley’s part is unknown. | Anthropic will pay $1.5 billion into a settlement fund | 2026 | 2026-06-24 | https://www.sec.gov/Archives/edgar/data/107140/000162828026045111/jwa-20260430.htm |
| openai-789019-2026-12 | Microsoft | OpenAI | 13000000000 | $13.0 billion | Investment | Agreed in all | June 30, 2026 | Stake of about 25% on an as-converted basis | total funding commitments of $13.0 billion | 2026 | 2026-07-29 | https://www.sec.gov/Archives/edgar/data/789019/000119312526323660/msft-20260630.htm |
| openai-789019-2026-13 | Microsoft | OpenAI | 11900000000 | $11.9 billion | Investment | Paid | June 30, 2026 | Part of the 13 billion dollars | of which $11.9 billion has been funded | 2026 | 2026-07-29 | https://www.sec.gov/Archives/edgar/data/789019/000119312526323660/msft-20260630.htm |
| openai-789019-2026-14 | Microsoft | OpenAI | 24100000000 | $24.1 billion | Revenue from the lab | Received or due | Year to June 30, 2026 | Commercial arrangements, including payments under their revenue-sharing deal | inclusive of revenue-sharing payments, of $24.1 billion | 2026 | 2026-07-29 | https://www.sec.gov/Archives/edgar/data/789019/000119312526323660/msft-20260630.htm |
| openai-789019-2026-15 | Microsoft | OpenAI | 6000000000 | $6.0 billion | Revenue from the lab | Not yet paid by OpenAI | June 30, 2026 | Bills open on that day | accounts receivable from OpenAI as of June 30, 2026 was $6.0 billion | 2026 | 2026-07-29 | https://www.sec.gov/Archives/edgar/data/789019/000119312526323660/msft-20260630.htm |
| openai-1769628-2026-16 | CoreWeave | OpenAI | 11900000000 | $11.9 billion | Sales to the lab | Promised, up to | Through October 2030 | Computing service, agreement of March 2025 | committed to pay us up to approximately $11.9 billion through October 2030 | 2026 | 2026-03-02 | https://www.sec.gov/Archives/edgar/data/1769628/000176962826000104/crwv-20251231.htm |
| openai-1769628-2026-17 | CoreWeave | OpenAI | 6500000000 | $6.5 billion | Sales to the lab | Promised, up to | Through May 31, 2031 | Computing service, order of September 2025 | committed to pay us up to approximately $6.5 billion through May 31, 2031 | 2026 | 2026-03-02 | https://www.sec.gov/Archives/edgar/data/1769628/000176962826000104/crwv-20251231.htm |
| openai-1892492-2026-18 | Eightco Holdings | OpenAI | 90000000 | $90 million | Investment | Paid | March 2026 | Indirect interests in preferred stock | bringing its total commitment to $90,000,000 in OpenAI | 2026 | 2026-04-15 | https://www.sec.gov/Archives/edgar/data/1892492/000149315226016664/form10-k.htm |
| openai-1509470-2026-19 | SuRo Capital | OpenAI | 42212173 | $42.2 million | Value of the stake | Estimated | Dec. 31, 2025 | Through ARK’s Class A interest invested solely in OpenAI | ARK Type One Deep Ventures Fund LLC(1) $ 17,696,568 $ 42,212,173 20.6 % | 2026 | 2026-03-11 | https://www.sec.gov/Archives/edgar/data/1509470/000149315226009641/form10-k.htm |
