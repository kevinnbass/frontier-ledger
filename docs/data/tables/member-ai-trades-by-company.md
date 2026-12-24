# Reported trades by company

Table `member-ai-trades-by-company` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One company on the fixed list of AI and chip companies, with its reported trades.

Note: A company with zero had no trade in the reports read. Funds that hold these shares are left out.

- Rows: 33
- CSV: [member-ai-trades-by-company.csv](member-ai-trades-by-company.csv)
- Key: `company_key`
- Shown on the site at: `#/analysis/member-ai-trades`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| company_key | id | Key of the company in member-ai-trades. |
| company | string | Company on the fixed list. Some large companies are not on it. Members who reported a trade in them in electronic House reports: Cisco 18, Palo Alto Networks 17, Texas Instruments 17, Adobe 16, ServiceNow 16, Analog Devices 15, NXP 10, Marvell 9, Synopsys 9, Alibaba 8. |
| kind | string | Group used to describe the list. |
| tickers | list | Stock tickers searched, separated by semicolons. Blank where only the name was searched. A line that prints another company’s ticker is not counted. |
| reason | string | Why the company is on the list. |
| members | integer | Members who reported at least one trade in it. |
| trades | integer | Reported trades. |
| purchases | integer | Trades reported as purchases. |
| sales | integer | Trades reported as full or partial sales. |
| exchanges | integer | Trades reported as exchanges. |
| spouse_or_child | integer | Trades whose report gives a spouse or dependent child as owner. |
| options | integer | Trades in options. |
| kind_not_legible | integer | Trades whose page shows no mark for purchase, sale or exchange. |

## Rows

All 33 rows.

| company_key | company | kind | tickers | reason | members | trades | purchases | sales | exchanges | spouse_or_child | options | kind_not_legible |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| microsoft | Microsoft | AI and cloud | MSFT | Sells AI products and cloud computing. | 63 | 546 | 231 | 314 | 1 | 243 | 101 | 0 |
| alphabet | Alphabet | AI and cloud | GOOGL; GOOG | Owns Google, which makes the Gemini models. | 58 | 470 | 187 | 281 | 2 | 294 | 10 | 0 |
| nvidia | Nvidia | chips | NVDA | Designs the processors most used to train AI models. | 52 | 392 | 208 | 184 | 0 | 208 | 25 | 0 |
| apple | Apple | AI and cloud | AAPL | Designs its own chips and AI features. | 62 | 329 | 153 | 176 | 0 | 176 | 14 | 0 |
| amazon | Amazon | AI and cloud | AMZN | Sells cloud computing and its own AI chips. | 56 | 323 | 172 | 150 | 1 | 210 | 5 | 0 |
| meta | Meta | AI and cloud | META; FB | Makes the Llama models. | 40 | 266 | 139 | 126 | 1 | 164 | 3 | 0 |
| broadcom | Broadcom | chips | AVGO | Designs custom AI chips and network chips. | 34 | 218 | 113 | 105 | 0 | 134 | 8 | 0 |
| micron | Micron | chips | MU | Makes memory used with AI processors. | 22 | 176 | 63 | 113 | 0 | 146 | 1 | 0 |
| salesforce | Salesforce | AI software | CRM | Sells business software with AI agents. | 28 | 168 | 93 | 75 | 0 | 101 | 1 | 0 |
| tesla | Tesla | AI and cloud | TSLA | Develops self-driving software and robots. | 23 | 168 | 91 | 77 | 0 | 85 | 6 | 0 |
| ibm | IBM | AI and cloud | IBM | Sells AI software and cloud computing. | 21 | 147 | 78 | 68 | 0 | 79 | 0 | 1 |
| intel | Intel | chips | INTC | Designs and makes processors. | 27 | 138 | 65 | 73 | 0 | 89 | 4 | 0 |
| amd | AMD | chips | AMD | Designs AI processors. | 21 | 134 | 75 | 59 | 0 | 76 | 7 | 0 |
| oracle | Oracle | AI and cloud | ORCL | Sells cloud computing for AI. | 24 | 125 | 63 | 62 | 0 | 73 | 0 | 0 |
| tsmc | TSMC | chips | TSM | Makes chips for other companies. | 17 | 120 | 73 | 46 | 1 | 75 | 9 | 0 |
| arista | Arista | servers and data centers | ANET | Makes network equipment for data centers. | 20 | 113 | 57 | 56 | 0 | 79 | 0 | 0 |
| asml | ASML | chip equipment | ASML | Makes the lithography machines used for advanced chips. | 18 | 112 | 43 | 69 | 0 | 80 | 1 | 0 |
| lam-research | Lam Research | chip equipment | LRCX | Makes machines for chip factories. | 20 | 93 | 38 | 55 | 0 | 41 | 0 | 0 |
| qualcomm | Qualcomm | chips | QCOM | Designs phone, PC and AI processors. | 17 | 92 | 44 | 48 | 0 | 58 | 6 | 0 |
| applied-materials | Applied Materials | chip equipment | AMAT | Makes machines for chip factories. | 18 | 85 | 45 | 40 | 0 | 51 | 7 | 0 |
| palantir | Palantir | AI software | PLTR | Sells data and AI software. | 15 | 83 | 51 | 32 | 0 | 47 | 6 | 0 |
| kla | KLA | chip equipment | KLAC | Makes inspection machines for chip factories. | 14 | 46 | 24 | 22 | 0 | 33 | 0 | 0 |
| dell | Dell | servers and data centers | DELL | Builds servers for AI processors. | 12 | 45 | 24 | 21 | 0 | 39 | 1 | 0 |
| super-micro | Super Micro | servers and data centers | SMCI | Builds servers for AI processors. | 7 | 41 | 17 | 24 | 0 | 22 | 5 | 0 |
| vertiv | Vertiv | servers and data centers | VRT | Makes power and cooling equipment for data centers. | 8 | 40 | 25 | 15 | 0 | 29 | 0 | 0 |
| snowflake | Snowflake | AI software | SNOW | Sells a data platform used for AI. | 10 | 26 | 16 | 10 | 0 | 10 | 0 | 0 |
| spacex | SpaceX | other named companies | SPCX | On the list as a private holding. Later reports show listed shares. | 8 | 14 | 12 | 2 | 0 | 6 | 0 | 0 |
| arm | Arm | chips | ARM | Licenses processor designs. | 3 | 6 | 4 | 2 | 0 | 4 | 0 | 0 |
| coreweave | CoreWeave | AI and cloud | CRWV | Rents out computing for AI. | 3 | 6 | 4 | 2 | 0 | 3 | 0 | 0 |
| anthropic | Anthropic | other named companies | ANT | Makes the Claude models. | 3 | 5 | 5 | 0 | 0 | 4 | 0 | 0 |
| xai | xAI | other named companies |  | Makes the Grok models. | 1 | 1 | 1 | 0 | 0 | 1 | 0 | 0 |
| openai | OpenAI | other named companies |  | Makes ChatGPT. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| scale-ai | Scale AI | other named companies |  | Labels data for AI models. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
