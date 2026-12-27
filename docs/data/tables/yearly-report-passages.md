# What the yearly reports say

Table `yearly-report-passages` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One passage of a yearly report that names Anthropic, or OpenAI in a report filed in 2026.

Note: Words are quoted, at most 40. kind is this site’s sorting by reading. second_look is a script’s sorting, and agrees says whether it was the same.

- Rows: 312
- CSV: [yearly-report-passages.csv](yearly-report-passages.csv)
- Key: `passage_id`
- Shown on the site at: `#/analysis/yearly-reports-that-name-ai-labs`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| row_id | yearly-reports-naming-labs | row_id | 312 | 0 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| passage_id | id | Lab, company number, year of filing and a running number. |
| row_id | id | Lab, company number and year of filing, as in the table of companies. |
| company | string | Company, in a short form of its name. |
| lab | string | The AI lab that the report names: Anthropic or OpenAI. |
| year_filed | year | Year in which the report was filed, not the business year it covers. |
| form | string | Form of the yearly report: 10-K, which most companies in the United States use, or 20-F, which is only for foreign companies. |
| report | string | Form of the report and type of company, together. |
| company_type | string | Operating company, fund or trust, or shell company (a company with no business of its own). |
| kind | string | Main thing that the passage says of the lab, sorted by reading. |
| also | string | Further kinds that the passage says, separated by semicolons. Blank if none. |
| words | string | Words of the report, exact, at most 40. Dots mark where a sentence was cut. |
| item | string | Numbered part of the report in which the passage stands. Blank where not known. |
| stands_in | string | Where the passage stands: main report, annual report exhibit or other exhibit. |
| year_end | date | Last day of the business year that the report covers. |
| filed | date | Day on which the report was filed. |
| second_look | string | Main kind that a script with fixed word patterns gave. |
| agrees | string | yes where the script gave the same main kind as the reading, no where it did not. |
| times_printed | integer | How many times the same paragraph stands in the company’s reports of that year. |
| filing_url | url | Address of the filing at the Securities and Exchange Commission. |
| shown_for_company | string | yes for the one passage chosen to stand for the company, year and lab. The page shows those of operating companies on form 10-K in 2026. Blank otherwise. |

## Rows

First 20 of 312 rows. The whole table is the CSV.

| passage_id | row_id | company | lab | year_filed | form | report | company_type | kind | also | words | item | stands_in | year_end | filed | second_look | agrees | times_printed | filing_url | shown_for_company |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| anthropic-1018724-2024-01 | anthropic-1018724-2024 | Amazon | Anthropic | 2024 | 10-K | 10-K, operating company | Operating company | Owns a stake, lent money or plans to |  | In 2023, we invested $1.25 billion in a note from Anthropic, PBC, which is convertible into equity. | Item 7 | Main report | 2023-12-31 | 2024-02-02 | Owns a stake, lent money or plans to | yes | 1 | https://www.sec.gov/Archives/edgar/data/1018724/000101872424000008/amzn-20231231.htm | yes |
| anthropic-1018724-2024-02 | anthropic-1018724-2024 | Amazon | Anthropic | 2024 | 10-K | 10-K, operating company | Operating company | Owns a stake, lent money or plans to | Sells to it or builds for it | In Q3 2023, we invested in a $1.25 billion note from Anthropic, PBC, which is convertible to equity. | Item 8 | Main report | 2023-12-31 | 2024-02-02 | Owns a stake, lent money or plans to | yes | 1 | https://www.sec.gov/Archives/edgar/data/1018724/000101872424000008/amzn-20231231.htm |  |
| anthropic-1838163-2024-01 | anthropic-1838163-2024 | Brand Engagement Network | Anthropic | 2024 | 10-K | 10-K, operating company | Operating company | Uses its models or works with it |  | Our AI assistants are designed to work with several existing large language models (“LLMs”), including Anthropic LLM and Llama 2 LLM to configure and personalize our AI assistants’ responses to consumer inquiries to create client-specific solutions. | Item 1 | Main report | 2023-12-31 | 2024-04-01 | Uses its models or works with it | yes | 1 | https://www.sec.gov/Archives/edgar/data/1838163/000119312524083577/d786732d10k.htm | yes |
| anthropic-1873722-2024-01 | anthropic-1873722-2024 | Bubblr | Anthropic | 2024 | 10-K | 10-K, operating company | Operating company | Names it as a rival |  | … in their suite of product offerings – companies such as Amazon, AI Brain, C3.ai, Data Robot, Inc., Google, IBM, Open AI and Anthropic. | Item 1 | Main report | 2023-12-31 | 2024-03-20 | Names it as a rival | yes | 1 | https://www.sec.gov/Archives/edgar/data/1873722/000149315224010665/form10-k.htm | yes |
| anthropic-1577526-2024-01 | anthropic-1577526-2024 | C3.ai | Anthropic | 2024 | 10-K | 10-K, operating company | Operating company | Only an example or other mention |  | Generative AI models have attracted significant attention in the last year due to capability improvements published by OpenAI, Google, Anthropic, Meta, Mistral, and others. | Item 1 | Main report | 2024-04-30 | 2024-06-18 | Only an example or other mention | yes | 1 | https://www.sec.gov/Archives/edgar/data/1577526/000162828024028786/ai-20240430.htm | yes |
| anthropic-1364954-2024-01 | anthropic-1364954-2024 | Chegg | Anthropic | 2024 | 10-K | 10-K, operating company | Operating company | Names it as a rival |  | Our competitors that are not specifically focused on education and learning services but whose AI offerings may impact education and learning include companies such as Google, OpenAI, Microsoft, Meta, and Anthropic. | Item 1 | Main report | 2023-12-31 | 2024-02-20 | Names it as a rival | yes | 1 | https://www.sec.gov/Archives/edgar/data/1364954/000136495424000009/chgg-20231231.htm | yes |
| anthropic-1364954-2024-02 | anthropic-1364954-2024 | Chegg | Anthropic | 2024 | 10-K | 10-K, operating company | Operating company | Names it as a rival |  | Our competitors that are not specifically focused on education and learning services but whose AI offerings may impact education and learning include companies such as Google, OpenAI, Microsoft, Meta, and Anthropic. | Item 1A | Main report | 2023-12-31 | 2024-02-20 | Names it as a rival | yes | 1 | https://www.sec.gov/Archives/edgar/data/1364954/000136495424000009/chgg-20231231.htm |  |
| anthropic-1364954-2024-03 | anthropic-1364954-2024 | Chegg | Anthropic | 2024 | 10-K | 10-K, operating company | Operating company | Names it as a rival |  | •increased competition as a result of advances in AI technology from companies that have not historically competed with us in education services, such as Alphabet, OpenAI, Microsoft, Meta, and Anthropic; | Item 1A | Main report | 2023-12-31 | 2024-02-20 | Names it as a rival | yes | 1 | https://www.sec.gov/Archives/edgar/data/1364954/000136495424000009/chgg-20231231.htm |  |
| anthropic-789019-2024-01 | anthropic-789019-2024 | Microsoft | Anthropic | 2024 | 10-K | 10-K, operating company | Operating company | Names it as a rival |  | Our AI offerings compete with AI products from hyperscalers such as Amazon and Google, as well as products from other emerging competitors, including Anthropic, OpenAI, Meta, and other open source offerings, many of which are also current or potential partners. | Item 1 | Main report | 2024-06-30 | 2024-07-30 | Names it as a rival | yes | 1 | https://www.sec.gov/Archives/edgar/data/789019/000095017024087843/msft-20240630.htm | yes |
| anthropic-1338940-2024-01 | anthropic-1338940-2024 | Perion Network | Anthropic | 2024 | 20-F | 20-F, operating company | Operating company | Names it as a rival |  | … with the launch of other AI platforms such as Gemini (formerly known as Bard) by Alphabet Inc., Google's parent company, Claude by Anthropic, and Grok by X, are anticipated to result in the development of tools that could enhance competition … | Item 3 | Main report | 2023-12-31 | 2024-04-08 | Names it as a rival | yes | 1 | https://www.sec.gov/Archives/edgar/data/1338940/000117891324001251/zk2431117.htm | yes |
| anthropic-1338940-2024-02 | anthropic-1338940-2024 | Perion Network | Anthropic | 2024 | 20-F | 20-F, operating company | Operating company | Names it as a rival |  | In addition, the launch of ChatGPT in November of 2022, along with the launch of other AI platforms such as Copilot, Gemini (formerly known as Bard) by Google, Claude by Anthropic, and Grok by X, are likely to result in … | Item 4 | Main report | 2023-12-31 | 2024-04-08 | Names it as a rival | yes | 1 | https://www.sec.gov/Archives/edgar/data/1338940/000117891324001251/zk2431117.htm |  |
| anthropic-1338940-2024-03 | anthropic-1338940-2024 | Perion Network | Anthropic | 2024 | 20-F | 20-F, operating company | Operating company | Names it as a rival |  | Since the launch of Microsoft’s ChatGPT, other companies were quick to introduce their own Generative AI platforms such as Gemini (formerly known as Bard) by Google, Claude by Anthropic and Grok by X. This is likely to result in the … | Item 5 | Main report | 2023-12-31 | 2024-04-08 | Names it as a rival | yes | 1 | https://www.sec.gov/Archives/edgar/data/1338940/000117891324001251/zk2431117.htm |  |
| anthropic-1015650-2024-01 | anthropic-1015650-2024 | SK Telecom | Anthropic | 2024 | 20-F | 20-F, operating company | Operating company | Owns a stake, lent money or plans to | Uses its models or works with it | In addition, we made a minority equity investment of US$100 million in Anthropic, a generative AI technology company based in San Francisco, in August 2023. | Item 3 | Main report | 2023-12-31 | 2024-04-29 | Owns a stake, lent money or plans to | yes | 1 | https://www.sec.gov/Archives/edgar/data/1015650/000119312524119709/d610408d20f.htm | yes |
| anthropic-1015650-2024-02 | anthropic-1015650-2024 | SK Telecom | Anthropic | 2024 | 20-F | 20-F, operating company | Operating company | Owns a stake, lent money or plans to | Uses its models or works with it | In August 2023, we acquired a minority equity interest in Anthropic, a generative AI technology company based in San Francisco, for US$100 million in order to jointly develop a multilanguage large-language model customized for telecommunications companies. | Item 5 | Main report | 2023-12-31 | 2024-04-29 | Owns a stake, lent money or plans to | yes | 1 | https://www.sec.gov/Archives/edgar/data/1015650/000119312524119709/d610408d20f.htm |  |
| anthropic-1935172-2024-01 | anthropic-1935172-2024 | Xiao-I | Anthropic | 2024 | 20-F | 20-F, operating company | Operating company | Names it as a rival |  | Our products’ main competitors include OpenAI, Cohere, Anthropic, Baidu, Google, and Microsoft. | Item 5 | Main report | 2023-12-31 | 2024-04-30 | Names it as a rival | yes | 1 | https://www.sec.gov/Archives/edgar/data/1935172/000121390024037684/ea0204016-20f_xiaoicorp.htm | yes |
| anthropic-1018724-2025-01 | anthropic-1018724-2025 | Amazon | Anthropic | 2025 | 10-K | 10-K, operating company | Operating company | Owns a stake, lent money or plans to |  | In Q3 2023, we invested $1.25 billion in a convertible note from Anthropic, PBC. | Item 7 | Main report | 2024-12-31 | 2025-02-07 | Owns a stake, lent money or plans to | yes | 1 | https://www.sec.gov/Archives/edgar/data/1018724/000101872425000004/amzn-20241231.htm | yes |
| anthropic-1018724-2025-02 | anthropic-1018724-2025 | Amazon | Anthropic | 2025 | 10-K | 10-K, operating company | Operating company | Owns a stake, lent money or plans to |  | We record our available-for-sale convertible debt investments in private companies at fair value, which primarily relate to Anthropic, PBC. | Item 7A | Main report | 2024-12-31 | 2025-02-07 | Owns a stake, lent money or plans to | yes | 1 | https://www.sec.gov/Archives/edgar/data/1018724/000101872425000004/amzn-20241231.htm |  |
| anthropic-1018724-2025-03 | anthropic-1018724-2025 | Amazon | Anthropic | 2025 | 10-K | 10-K, operating company | Operating company | Owns a stake, lent money or plans to | Sells to it or builds for it | In Q3 2023, we invested in a $1.25 billion note from Anthropic, PBC, which is convertible to equity. | Item 8 | Main report | 2024-12-31 | 2025-02-07 | Owns a stake, lent money or plans to | yes | 1 | https://www.sec.gov/Archives/edgar/data/1018724/000101872425000004/amzn-20241231.htm |  |
| anthropic-1372612-2025-01 | anthropic-1372612-2025 | Box | Anthropic | 2025 | 10-K | 10-K, operating company | Operating company | Uses its models or works with it |  | For example, Box has announced partnerships with Microsoft’s Azure OpenAI, Google Cloud’s Vertex AI, and Anthropic’s Claude and Amazon Titan via Amazon Bedrock. | Item 1 | Main report | 2025-01-31 | 2025-03-10 | Uses its models or works with it | yes | 1 | https://www.sec.gov/Archives/edgar/data/1372612/000095017025036261/box-20250131.htm | yes |
| anthropic-1838163-2025-01 | anthropic-1838163-2025 | Brand Engagement Network | Anthropic | 2025 | 10-K | 10-K, operating company | Operating company | Uses its models or works with it |  | Our AI Agents are designed to work with several existing large language models (“LLMs”), including Anthropic LLM and Llama 2 LLM to configure and personalize our AI Agents' responses to consumer inquiries to create client-specific solutions. | Item 1 | Main report | 2024-12-31 | 2025-03-31 | Uses its models or works with it | yes | 1 | https://www.sec.gov/Archives/edgar/data/1838163/000183816325000005/bnai-20241231.htm | yes |
