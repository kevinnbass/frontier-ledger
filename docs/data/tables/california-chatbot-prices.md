# What California’s offices are asked to pay for chatbots

Table `california-chatbot-prices` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One price or discount for a chatbot in a paper of California’s Department of Technology.

Note: Contract prices, a rate for the state’s own chatbot and one estimate. The column kind keeps them apart.

- Rows: 8
- CSV: [california-chatbot-prices.csv](california-chatbot-prices.csv)
- Key: `line_id`
- Shown on the site at: `#/analysis/what-government-pays-for-chatbots`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| line_id | id | Short name of the price. |
| product | string | Name of the product or plan in the paper. |
| seller | string | Company or office that charges the price. |
| kind | string | Contract price, rate the state charges its departments, or planning estimate. |
| paid_for | string | A license per person, or use. |
| list_usd_month | usd | List price per person and month, where the contract gives one. |
| price_usd_month | usd | Price per person and month for the state. |
| year_usd | usd | Twelve times the monthly price. |
| discount | string | Discount as the contract states it. |
| condition | string | Conditions, in short. |
| effective_from | date | First day, or the day of the state’s approval if that was later. |
| until | date | Last day before any extension. |
| agreement | string | Number of the state agreement. |
| source_words | string | Exact words of the paper. |
| source_day | date | Day of the paper. Blank where it has none. |
| source_url | url | Address of the paper that gives the price. |

## Rows

All 8 rows.

| line_id | product | seller | kind | paid_for | list_usd_month | price_usd_month | year_usd | discount | condition | effective_from | until | agreement | source_words | source_day | source_url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| claude-license | Claude Enterprise | Anthropic | contract price | license per person | 20 | 10 | 120 | 50% | Paid up front. Use is billed on top. The fee is waived for a yearly commitment of more than $50,000. | 2026-06-26 | 2029-06-25 | STP-GENAI-26-ANTHROPIC | $20/user/month […] $10/user/month […] Seat fee can also be waived to $0 with >$50K up front annual commitment | 2026-06-26 | https://ostp.cdt.ca.gov/api/x_cdot_ostp_pub/contract_docs/file/cb37706bc37f87105c4137ec050131d0 |
| claude-use | Claude Enterprise | Anthropic | contract price | use |  |  |  | 0% to 15% | List price below a yearly commitment of $100,000. From there 3% off, rising to 15% off at $15 million. | 2026-06-26 | 2029-06-25 | STP-GENAI-26-ANTHROPIC | Entry <$100K List rates […] 1 $100K-$500K 3% […] 5 (Statewide) $15M+ 15% | 2026-06-26 | https://ostp.cdt.ca.gov/api/x_cdot_ostp_pub/contract_docs/file/cb37706bc37f87105c4137ec050131d0 |
| claude-government-license | Claude for Government | Anthropic | contract price | license per person | 60 | 50 | 600 | 16.67% | At least 20 licenses, paid up front. Version for sensitive data. | 2026-06-26 | 2029-06-25 | STP-GENAI-26-ANTHROPIC | $60/user/month […] $50/user/month […] 20-seat minimum | 2026-06-26 | https://ostp.cdt.ca.gov/api/x_cdot_ostp_pub/contract_docs/file/cb37706bc37f87105c4137ec050131d0 |
| claude-government-license-200 | Claude for Government, 200 people or more | Anthropic | contract price | license per person | 60 | 45 | 540 | 25% | Paid up front. Version for sensitive data. | 2026-06-26 | 2029-06-25 | STP-GENAI-26-ANTHROPIC | $45/user/month at […] 200+ users | 2026-06-26 | https://ostp.cdt.ca.gov/api/x_cdot_ostp_pub/contract_docs/file/cb37706bc37f87105c4137ec050131d0 |
| chatgpt-license | ChatGPT Enterprise | OpenAI | contract price | license per person |  | 0 | 0 | fee waived | Use is billed on top. No minimum. | 2026-08-12 | 2029-08-11 | STP-GENAI-26-OPENAI | Platform access is provided at $0 per eligible user per month […] Metered usage is billed separately | 2026-10-02 | https://ostp.cdt.ca.gov/api/x_cdot_ostp_pub/contract_docs/file/4bc734abc37f87105c4137ec050131b7 |
| chatgpt-use | ChatGPT Enterprise | OpenAI | contract price | use |  |  |  | 50% | No minimum. | 2026-08-12 | 2029-08-11 | STP-GENAI-26-OPENAI | Eligible consumption receives a 50% discount with no minimum spend or usage commitment | 2026-10-02 | https://ostp.cdt.ca.gov/api/x_cdot_ostp_pub/contract_docs/file/4bc734abc37f87105c4137ec050131b7 |
| chatgpt-budget | ChatGPT Enterprise, basic user | OpenAI | planning estimate | use |  | 15 | 180 |  | A budget figure from the state’s guide to the contract, not a price. |  |  | STP-GENAI-26-OPENAI | These amounts are budgeting assumptions, not license tiers or fixed prices […] $15 estimate |  | https://ostp.cdt.ca.gov/api/x_cdot_ostp_pub/contract_docs/file/a630ba1ac3a0d3105c4137ec0501315c |
| poppy | Poppy, the state’s own chatbot | California Department of Technology | state rate | license per person |  | 8 | 96 |  | Use above the set amount costs extra. | 2026-07-01 |  |  | offers a fixed monthly price of $8 per user […] integrates seamlessly with multiple Large Language Model (LLM) AI solutions (e.g., ChatGPT, Gemini) | 2026-07-01 | https://www.cdt.ca.gov/services/wp-content/uploads/sites/2/2026/07/Poppy-July-1-2026.pdf |
