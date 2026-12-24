# GSA’s AI offers for the government

Table `ai-onegov-offers` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One AI offer for the whole government, announced by the General Services Administration.

Note: These are the offers this site found, and there may be others. They are announced prices, not purchases. The terms are those of each release on its date. Later changes appear only where GSA issued another release.

- Rows: 10
- CSV: [ai-onegov-offers.csv](ai-onegov-offers.csv)
- Key: `offer_id`
- Shown on the site at: `#/analysis/ai-tools-bought-by-name`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| offer_id | id | Release date and company. |
| announced | date | Date of the release from the General Services Administration (GSA). |
| company | string | Company that makes the product. |
| product | string | Product offered. |
| offer | string | Price or discount in short. |
| price_usd | number | Price for an agency in dollars, where the release gives one. |
| passage | string | Words of the release the price rests on. |
| term | string | How long the offer runs, as the release gives it. |
| release_title | string | Title of the GSA release. |
| release_url | url | Address of the GSA release. |
| saved_utc | string | Time the release was saved. |
| release_sha256 | id | SHA-256 of the saved release. |

## Rows

All 10 rows.

| offer_id | announced | company | product | offer | price_usd | passage | term | release_title | release_url | saved_utc | release_sha256 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 20250806-openai | 2025-08-06 | OpenAI | ChatGPT Enterprise | $1 per agency | 1 | Every participating U.S. federal agency will have access for a nominal fee of $1 to ChatGPT Enterprise for one year | One year | GSA Announces New Partnership with OpenAI, Delivering Deep Discount to ChatGPT Gov-Wide Through MAS | https://www.gsa.gov/about-gsa/newsroom/news-releases/gsa-announces-new-partnership-with-openai-delivering-deep-discount-to-chatgpt-08062025 | 2026-12-23T08:14:12Z | def887f48c2ea1e197c308974ed913d3d9c36e6ebe8cb1ffba71fd1e87c287e8 |
| 20250807-amazon-web-services | 2025-08-07 | Amazon Web Services | AWS cloud services, including AI | Up to $1 billion in credits |  | up to a total of $1 billion in direct incentive credits aggregated across Federal civilian agencies | Through Dec. 31, 2028 | GSA Announces OneGov Agreement with Amazon Web Services; Provides up to $1 Billion in Savings to Accelerate IT Transformation and Catalyze American AI Leadership | https://www.gsa.gov/about-gsa/newsroom/news-releases/gsa-announces-onegov-agreement-with-aws-08072025 | 2026-12-23T08:13:36Z | 1680ad8fc8006ec441bab1544cd9122b5cbd11273675b363a2d0f189e58f9773 |
| 20250812-anthropic | 2025-08-12 | Anthropic | Claude for Enterprise and Claude for Government | $1 per agency | 1 | for a nominal fee of $1 | Up to one year | GSA Strikes Another OneGov Deal with Anthropic to Offer Claude AI to all Branches of Gov for Just $1 | https://www.gsa.gov/about-gsa/newsroom/news-releases/gsa-strikes-onegov-deal-with-anthropic-08122025 | 2026-12-23T08:14:14Z | 47c2552e53147cc9ec549a099c253f202bf5ab71c0c4368eaefafdb952829530 |
| 20250821-google | 2025-08-21 | Google | Gemini for Government | $0.47 per agency | 0.47 | with agencies paying $0.47 per agency for Google’s AI tools | Through 2026 | GSA, Google Announce Transformative ‘Gemini for Government’ OneGov Agreement | https://www.gsa.gov/about-gsa/newsroom/news-releases/gsa-google-announce-gemini-onegov-agreement-08212025 | 2026-12-23T08:13:30Z | bb7f06f751101f7a4dfc67df2fb3d27a4b6f6961ab85d711250963276c5ba2d1 |
| 20250902-microsoft | 2025-09-02 | Microsoft | Microsoft 365 Copilot | No cost for Microsoft G5 customers | 0 | makes Microsoft 365 Copilot available at no cost for up to 12 months for Microsoft G5 customers | Up to 12 months | Multi-Billion Dollar GSA OneGov Agreement with Microsoft Brings Steep Discounts for Microsoft 365, Copilot, and Azure Cloud Services | https://www.gsa.gov/about-gsa/newsroom/news-releases/multibillion-dollar-gsa-onegov-agreement-with-microsoft-brings-steep-discounts-09022025 | 2026-12-23T08:13:34Z | 0c8873bdf4126d3842c69a1f1e4706d42fb49c39ece705f4be96c30d3b2678f7 |
| 20250922-meta | 2025-09-22 | Meta | Llama | Freely available models |  | Meta makes its Llama models freely available | Not stated | GSA, Meta Collaborate to Accelerate AI Adoption Across the Government | https://www.gsa.gov/about-gsa/newsroom/news-releases/gsa-meta-collaborate-on-ai-adoption-09222025 | 2026-12-23T08:14:16Z | 97ba9948e518d8f16e9c20bfee80a47b5b7a70aa6ca741740da4e9cd56c61f20 |
| 20250925-xai | 2025-09-25 | xAI | Grok 4 and Grok 4 Fast | $0.42 per agency | 0.42 | at $0.42 per agency for 18 months | 18 months | GSA and xAI Partner on $0.42 per Agency Agreement to Accelerate Federal AI Adoption | https://www.gsa.gov/about-gsa/newsroom/news-releases/gsa-xai-partner-to-accelerate-federal-ai-adoption-09252025 | 2026-12-23T08:13:32Z | 134c40c0a5a47a5280e598756b5e7ffbe5a32ea948dd2aad257b8fd01d5c60c2 |
| 20251119-perplexity | 2025-11-19 | Perplexity | Perplexity Enterprise Pro for Government | $0.25 per agency | 0.25 | for $0.25 per agency over an 18-month term | 18 months | GSA and Perplexity Sign First Direct to Government Deal to Accelerate AI Adoption | https://www.gsa.gov/about-gsa/newsroom/news-releases/gsa-perplexity-sign-first-direct-to-gov-deal-11192025 | 2026-12-23T08:13:33Z | 9c2421d4d2af1ffd66703690e99e7b3b91cee61b1a029176f2ea3873438db428 |
| 20260910-openai | 2026-09-10 | OpenAI | ChatGPT models | 50% off, paid by use |  | a 50% discount on token-based usage across ChatGPT models | 27 months, expected from Oct. 1, 2026 | GSA Expands OneGov AI Offerings with Discounted, Consumption-Based Access to OpenAI’s ChatGPT | https://www.gsa.gov/about-gsa/newsroom/news-releases/gsa-expands-onegov-ai-offerings-with-discounted-openais-chatgpt-09102026 | 2026-12-23T08:13:29Z | 7ecdbeb60cd80115abdfdc0d9857713d535c7d1327714490072a2acce80fedc6 |
| 20261027-anthropic | 2026-10-27 | Anthropic | Claude models | 40% off, paid by use |  | 40% discount on token-based usage across Claude models | Not stated in the release | GSA, Anthropic Reach OneGov Agreement on Discounted, Consumption-Based Pricing for Claude | https://www.gsa.gov/about-gsa/newsroom/news-releases/gsa-anthropic-reach-onegov-agreement-on-discounted-consumptionbased-pricing-10272026 | 2026-12-23T08:13:27Z | 7116b6aceb134e1f208120497c3ea31f702c25580b215bd6b0821caff2f76a5a |
