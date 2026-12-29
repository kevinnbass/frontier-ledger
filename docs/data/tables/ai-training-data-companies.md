# Papers on training data by 13 AI companies

Table `ai-training-data-companies` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One of 13 AI companies.

Note: As found on Dec. 25, 2026. Not found does not mean that nothing exists.

- Rows: 13
- CSV: [ai-training-data-companies.csv](ai-training-data-companies.csv)
- Key: `company`
- Shown on the site at: `#/analysis/what-ai-companies-say-they-trained-on`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| company | id | Name of the company. |
| paper_kind | string | California disclosure read, reported in a brief or suggested by URL, general company page or European summary. |
| state | string | Read, or found but not readable by this site’s program. |
| names_the_law | string | Yes for a read paper identified with the law by its text or listing. Unread papers are uncertain. |
| paper | string | Title of the paper. |
| paper_day | string | Date printed or attributed in metadata where specified. |
| known_since | string | Documented date or upper bound for the paper or a report about it. |
| known_since_basis | string | What that day rests on. |
| url | url | Address of the paper, or of the page that was read. |
| note | string | What a reader should know about the row. |
| search_words | string | Words searched with the company’s name, on the web and on its own site. |
| searched_day | date | Day of the search. |

## Rows

All 13 rows.

| company | paper_kind | state | names_the_law | paper | paper_day | known_since | known_since_basis | url | note | search_words | searched_day |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| OpenAI | Paper for the California law | Read | Yes | Training Data Summary Pursuant to California Civil Code Section 3111 | No date; “Updated: 24 days ago” on Dec. 25, 2026 | By Jan. 16, 2026 | A law firm’s note of that day describes it. | https://help.openai.com/en/articles/20001044-training-data-summary-pursuant-to-california-civil-code-section-3111 | Covers public generative AI systems offered in California. | AB 2013; Civil Code 3111; training data | 2026-12-25 |
| Anthropic | Paper for the California law | Read | Yes | Training Data Documentation | December 2026 | By Jan. 16, 2026 | A law firm’s note of that day describes an earlier version. | https://trust.anthropic.com/resources?s=km4kixlo1o4zwqj0ybiaw&name=ab-2013-training-data-summary | Twelve headings, one for each item. This version names New York’s law too. Taken from the bundle of files that its page offers to everyone. It also posts summaries for single models. | AB 2013; Civil Code 3111; training data | 2026-12-25 |
| Google | Paper for the California law | Read | Yes | AI Training Data Transparency Summary | June 1, 2026 in the catalog | By Jan. 26, 2026 | A study quoted the disclosure that day. | https://transparencyreport.google.com/report-downloads?lu=report-244 | The law is named in Google’s list, not in the file. One text for 23 products. | AB 2013; Civil Code 3111; training data | 2026-12-25 |
| xAI | Paper for the California law | Read | Yes | xAI Data Disclosure, pages 10 and 11 of the December safety framework | Dec. 30, 2025 | Dec. 30, 2025 | The federal court’s order of March 4, 2026 gives the day. | https://data.x.ai/2025-12-31-xai-frontier-artificial-intelligence-framework.pdf | The surrounding framework names test sets. This disclosure covers models through Grok 4.1. | AB 2013; Civil Code 3111; training data | 2026-12-25 |
| Midjourney | Possible California paper by URL | Found, could not be read | Not known | Address names AB2013 | Not read | Not known | Only the URL is available. | https://docs.midjourney.com/hc/en-us/articles/42829949256205-AB2013-Documentation | The returned title was “Just a moment...”. | AB 2013; Civil Code 3111; training data | 2026-12-25 |
| Character.AI | Reported California paper | Found, could not be read | Not known | Disclosure reported in a court brief | Not read | By July 22, 2026 | Minderoo brief, not a posting date. | https://support.character.ai/hc/en-us/articles/47703013822875-Training-Data-Documentation | The text was not read. | AB 2013; Civil Code 3111; training data | 2026-12-25 |
| Amazon | The company’s general page | Read | No | Generative AI Development Disclosure | No date | Not known | The page gives no date. | https://aws.amazon.com/legal/generative-ai-development-disclosure/ | Speaks to all 12 items without naming the law. Amazon’s store has almost the same text. | AB 2013; Civil Code 3111; training data | 2026-12-25 |
| Microsoft | The company’s general page | Read | No | Data for AI model development | No date | Not known | The page gives no date. | https://www.microsoft.com/en-us/trust-center/data-for-ai-training | It also posts European-style summaries for single models, such as MAI Code 2, with sizes. | AB 2013; Civil Code 3111; training data | 2026-12-25 |
| Meta | The company’s general page | Found, could not be read | Not known | AI at Meta: Transparency about our training data | Not read | Not known | The page opens without its text. | https://transparency.meta.com/features/ai-at-meta-training-data/ | The text loads only in a browser. A search engine shows parts of it, on size, licenses and personal data. This table does not rest on them. | AB 2013; Civil Code 3111; training data | 2026-12-25 |
| DeepSeek | The company’s general page | Read | No | Model Mechanism and Training Methods of DeepSeek | No date | Not known | The page gives no date. | https://cdn.deepseek.com/policies/en-US/model-algorithm-disclosure.html | It links European summaries for single models. The one for V4.1 gives a size and years. | AB 2013; Civil Code 3111; training data | 2026-12-25 |
| Stability AI | The company’s general page | Read | No | Annual Integrity Transparency Report | Sept. 17, 2025 | Sept. 17, 2025 | Publication date in the page markup. | https://stability.ai/news-updates/stability-ais-annual-integrity-transparency-report | A report on child safety with a part on training data. A page on its music models gives the number of recordings. | AB 2013; Civil Code 3111; training data | 2026-12-25 |
| Mistral | European summary of a model or model family | Read | No | Public Summary of Training Content, Mistral Large 4 | Oct. 6, 2026 | Oct. 6, 2026 | The day printed on the summary. | https://legal.mistral.ai/documents/Mistral%20Large%204%20-%20Public%20Summary%20of%20Training%20Content.pdf | Written for the European Union’s AI law. A help page of Aug. 12, 2026 says: “We do not disclose the datasets used to train our models.” | AB 2013; Civil Code 3111; training data | 2026-12-25 |
| Nvidia | European summary of a model or model family | Read | No | Public Summary of Training Content, Nemotron 3 and 3.5 family | “Last update: 10/08/2026”; the order of day and month is not stated | Not known | The summary gives its last update, not its first day. | https://developer.download.nvidia.com/assets/nemo/docs/public-summary-of-training-content-for-nvidia-nemotron.pdf | The older Nano v2 summary answers No on transactional commercial licensing agreements with rightsholders or their representatives. | AB 2013; Civil Code 3111; training data | 2026-12-25 |
