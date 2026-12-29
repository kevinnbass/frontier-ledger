# Federal offers of AI chatbots, December 2026

Table `government-chatbot-offers` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One offer on the federal list of AI offers of December 15, 2026.

Note: Offers, not purchases. A fee per agency and a discount on use are not to be compared.

- Rows: 5
- CSV: [government-chatbot-offers.csv](government-chatbot-offers.csv)
- Key: `offer_id`
- Shown on the site at: `#/analysis/what-government-pays-for-chatbots`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| offer_id | id | Short name of the offer. |
| company | string | Company that makes the offer. |
| product | string | Product as the federal list names it. |
| kind | string | Flat fee for an agency, or discount on use. |
| price | string | Price as the federal list prints it. SI is the agency’s short form of super intelligence, its word for AI. |
| price_usd | usd | Fee per agency. Blank for a discount. |
| percent_off | number | Percent off the charge for use. Blank for a fee. |
| announced | date | Day of the agency’s release. |
| effective_from | date | First day, where a release or the company states one. |
| until | date | End date on the federal list. |
| buyers | string | Who may buy under the offer, as the list says. |
| earlier_offer | string | Words of the 2025 release on the earlier offer for ChatGPT or Claude. |
| earlier_day | date | Day of that release. |
| list_words | string | Exact words of the federal list. |
| portal_words | string | Exact words of the agency’s page of agreements. |
| release_words | string | Exact words of the release of the agency or, for OpenAI, of the company. |
| list_day | date | Day the federal list was last updated. |
| list_url | url | The federal list. |
| portal_url | url | The page of agreements. |
| release_url | url | Address of the announcement of the offer. |

## Rows

All 5 rows.

| offer_id | company | product | kind | price | price_usd | percent_off | announced | effective_from | until | buyers | earlier_offer | earlier_day | list_words | portal_words | release_words | list_day | list_url | portal_url | release_url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| openai | OpenAI | ChatGPT for Government | discount on use | 50% off SI tokens until Dec 31, 2028 |  | 50 | 2026-09-10 | 2026-10-01 | 2028-12-31 | Federal, state, local, and tribal government | Every participating U.S. federal agency will have access for a nominal fee of $1 to ChatGPT Enterprise for one year | 2025-08-06 | ChatGPT for Government 50% off SI tokens until Dec 31, 2028 Federal, state, local, and tribal government | Discount: 50% discount on tokens for consumption-based access to all ChatGPT models available to government Expires: December 31, 2028 | The standard $15-per-user monthly license fee is reduced to $0, with no minimum commitment and 50% off usage costs for eligible federal, state, local, and tribal organizations […] The agreement runs for 27 months, from October 1, 2026, through December 31, 2028 | 2026-12-15 | https://www.gsa.gov/super-intelligence/buy-si | https://itvmo.gsa.gov/onegov/ | https://openai.com/index/expanding-ai-access-us-government/ |
| anthropic | Anthropic | Claude for Government | discount on use | 40% off SI tokens until Jan 31, 2029 |  | 40 | 2026-10-27 |  | 2029-01-31 | Federal, state, local, and tribal government | Every eligible participating agency in the Executive, Legislative, and Judicial branch gains up to a full year of Claude for Enterprise and Claude for Government for a nominal fee […] for a nominal fee of $1 | 2025-08-12 | Claude for Government 40% off SI tokens until Jan 31, 2029 Federal, state, local, and tribal government | Discount: 40% discount on tokens for consumption-based access to all Claude models available to government Expires: January 31, 2029 | 40% discount on token-based usage across Claude models available to the government […] As offers expire, GSA will renew agreements where appropriate | 2026-12-15 | https://www.gsa.gov/super-intelligence/buy-si | https://itvmo.gsa.gov/onegov/ | https://www.gsa.gov/about-gsa/newsroom/news-releases/gsa-anthropic-reach-onegov-agreement-on-discounted-consumptionbased-pricing-10272026 |
| google | Google | Gemini for Government | flat fee per agency | $0.47 per agency until Feb 28, 2027 | 0.47 |  | 2025-08-21 |  | 2027-02-28 | Federal agencies |  |  | Gemini for Government $0.47 per agency until Feb 28, 2027 Federal agencies | Discount: $0.47 per agency for 12 months for Gemini for GOV | with agencies paying $0.47 per agency for Google’s AI tools | 2026-12-15 | https://www.gsa.gov/super-intelligence/buy-si | https://itvmo.gsa.gov/onegov/ | https://www.gsa.gov/about-gsa/newsroom/news-releases/gsa-google-announce-gemini-onegov-agreement-08212025 |
| xai | xAI | Grok for Government | flat fee per agency | $0.42 per agency until Mar 14, 2027 | 0.42 |  | 2025-09-25 | 2025-09-25 | 2027-03-14 | Federal agencies |  |  | Grok for Government $0.42 per agency until Mar 14, 2027 Federal agencies | Discount: $0.42 per participating department, agency, or bureau | at $0.42 per agency for 18 months | 2026-12-15 | https://www.gsa.gov/super-intelligence/buy-si | https://itvmo.gsa.gov/onegov/ | https://www.gsa.gov/about-gsa/newsroom/news-releases/gsa-xai-partner-to-accelerate-federal-ai-adoption-09252025 |
| perplexity | Perplexity | Perplexity Enterprise Pro for Government | flat fee per agency | $0.25 per agency until Mar 31, 2027 | 0.25 |  | 2025-11-19 |  | 2027-03-31 | Federal agencies |  |  | Perplexity Enterprise Pro for Government $0.25 per agency until Mar 31, 2027 Federal agencies | Discount: $0.25 per Agency Expires: March 31, 2027 | for $0.25 per agency over an 18-month term | 2026-12-15 | https://www.gsa.gov/super-intelligence/buy-si | https://itvmo.gsa.gov/onegov/ | https://www.gsa.gov/about-gsa/newsroom/news-releases/gsa-perplexity-sign-first-direct-to-gov-deal-11192025 |
