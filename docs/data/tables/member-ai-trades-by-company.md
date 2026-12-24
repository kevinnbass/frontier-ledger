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
| company | string | Company on the fixed list. Some large companies are not on it. Members who reported a trade in them in electronic House reports: Cisco 19, Palo Alto Networks 18, Texas Instruments 18, Adobe 17, ServiceNow 17, Analog Devices 16, NXP 11, Marvell 10, Synopsys 10, Alibaba 8. |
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
| microsoft | Microsoft | AI and cloud | MSFT | Sells AI products and cloud computing. | 64 | 584 | 256 | 327 | 1 | 273 | 101 | 0 |
| alphabet | Alphabet | AI and cloud | GOOGL; GOOG | Owns Google, which makes the Gemini models. | 59 | 542 | 225 | 315 | 2 | 349 | 10 | 0 |
| nvidia | Nvidia | chips | NVDA | Designs the processors most used to train AI models. | 53 | 440 | 228 | 212 | 0 | 250 | 25 | 0 |
| amazon | Amazon | AI and cloud | AMZN | Sells cloud computing and its own AI chips. | 57 | 371 | 204 | 166 | 1 | 247 | 5 | 0 |
| apple | Apple | AI and cloud | AAPL | Designs its own chips and AI features. | 63 | 368 | 178 | 190 | 0 | 204 | 14 | 0 |
| meta | Meta | AI and cloud | META; FB | Makes the Llama models. | 41 | 305 | 161 | 143 | 1 | 195 | 3 | 0 |
| broadcom | Broadcom | chips | AVGO | Designs custom AI chips and network chips. | 35 | 243 | 128 | 115 | 0 | 155 | 8 | 0 |
| micron | Micron | chips | MU | Makes memory used with AI processors. | 23 | 204 | 74 | 130 | 0 | 170 | 1 | 0 |
| tesla | Tesla | AI and cloud | TSLA | Develops self-driving software and robots. | 24 | 182 | 103 | 79 | 0 | 96 | 6 | 0 |
| salesforce | Salesforce | AI software | CRM | Sells business software with AI agents. | 29 | 179 | 102 | 77 | 0 | 110 | 1 | 0 |
| intel | Intel | chips | INTC | Designs and makes processors. | 28 | 156 | 73 | 83 | 0 | 105 | 4 | 0 |
| amd | AMD | chips | AMD | Designs AI processors. | 22 | 151 | 89 | 62 | 0 | 90 | 7 | 0 |
| ibm | IBM | AI and cloud | IBM | Sells AI software and cloud computing. | 22 | 151 | 81 | 69 | 0 | 83 | 0 | 1 |
| oracle | Oracle | AI and cloud | ORCL | Sells cloud computing for AI. | 25 | 140 | 72 | 68 | 0 | 86 | 0 | 0 |
| tsmc | TSMC | chips | TSM | Makes chips for other companies. | 18 | 136 | 83 | 52 | 1 | 89 | 9 | 0 |
| arista | Arista | servers and data centers | ANET | Makes network equipment for data centers. | 21 | 127 | 66 | 61 | 0 | 90 | 0 | 0 |
| asml | ASML | chip equipment | ASML | Makes the lithography machines used for advanced chips. | 19 | 121 | 46 | 75 | 0 | 86 | 1 | 0 |
| lam-research | Lam Research | chip equipment | LRCX | Makes machines for chip factories. | 21 | 116 | 50 | 66 | 0 | 62 | 0 | 0 |
| applied-materials | Applied Materials | chip equipment | AMAT | Makes machines for chip factories. | 19 | 103 | 55 | 48 | 0 | 66 | 7 | 0 |
| qualcomm | Qualcomm | chips | QCOM | Designs phone, PC and AI processors. | 18 | 99 | 49 | 50 | 0 | 64 | 6 | 0 |
| palantir | Palantir | AI software | PLTR | Sells data and AI software. | 16 | 89 | 56 | 33 | 0 | 53 | 6 | 0 |
| kla | KLA | chip equipment | KLAC | Makes inspection machines for chip factories. | 15 | 60 | 31 | 29 | 0 | 46 | 0 | 0 |
| dell | Dell | servers and data centers | DELL | Builds servers for AI processors. | 13 | 52 | 28 | 24 | 0 | 46 | 1 | 0 |
| vertiv | Vertiv | servers and data centers | VRT | Makes power and cooling equipment for data centers. | 9 | 45 | 25 | 20 | 0 | 34 | 0 | 0 |
| super-micro | Super Micro | servers and data centers | SMCI | Builds servers for AI processors. | 7 | 41 | 17 | 24 | 0 | 22 | 5 | 0 |
| snowflake | Snowflake | AI software | SNOW | Sells a data platform used for AI. | 11 | 27 | 16 | 11 | 0 | 11 | 0 | 0 |
| spacex | SpaceX | other named companies | SPCX | On the list as a private holding. Later reports show listed shares. | 9 | 20 | 16 | 4 | 0 | 12 | 0 | 0 |
| coreweave | CoreWeave | AI and cloud | CRWV | Rents out computing for AI. | 4 | 8 | 5 | 3 | 0 | 5 | 0 | 0 |
| anthropic | Anthropic | other named companies | ANT | Makes the Claude models. | 4 | 6 | 6 | 0 | 0 | 4 | 0 | 0 |
| arm | Arm | chips | ARM | Licenses processor designs. | 3 | 6 | 4 | 2 | 0 | 4 | 0 | 0 |
| xai | xAI | other named companies |  | Makes the Grok models. | 1 | 1 | 1 | 0 | 0 | 1 | 0 | 0 |
| openai | OpenAI | other named companies |  | Makes ChatGPT. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| scale-ai | Scale AI | other named companies |  | Labels data for AI models. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
