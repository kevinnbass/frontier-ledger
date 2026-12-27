# AI companies beside the lines of the two laws

Table `ai-safety-law-companies` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One of ten makers of large AI models.

Note: No official list of covered companies was found on Dec. 24, 2026. The computing figures are outside estimates.

- Rows: 10
- CSV: [ai-safety-law-companies.csv](ai-safety-law-companies.csv)
- Key: `company`
- Shown on the site at: `#/analysis/what-ai-safety-laws-make-companies-publish`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| company | id | Name of the maker of AI models. |
| names_california_law | string | Whether its current safety framework names the California law. |
| revenue | string | Latest yearly revenue, from the company’s own filing or post; for OpenAI, a yearly pace. |
| revenue_url | url | That filing or post. |
| largest_estimate | string | Largest number of computing steps that Epoch AI estimates for one of its models, in its table of notable models. An outside estimate, not a company’s figure. |
| estimated_model | string | That model, with its year. |
| estimate_rating | string | How sure Epoch AI says it is: Confident, Likely or Speculative. |
| estimate_against_line | string | Above or below the line of both laws, 10^26 computing steps, and whether Epoch AI gives no figure for the company’s newest models. |
| why_listed | string | Why this site lists the company. |
| own_words_on_the_line | string | What the company’s papers read here, or its people, say of the line of 10^26 computing steps. |

## Rows

All 10 rows.

| company | names_california_law | revenue | revenue_url | largest_estimate | estimated_model | estimate_rating | estimate_against_line | why_listed | own_words_on_the_line |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| OpenAI | Yes | A yearly pace of over $20 billion in 2025 | https://openai.com/index/a-business-that-scales-with-the-value-of-intelligence/ | 9.4 × 10^26 | GPT-6 Astra (2026) | Likely | Above 10^26; no figure for its newest models | Its own paper says it is the framework under the California law. | Its framework covers frontier models as the California law defines them. No paper read here says which of its models are above the line. |
| Anthropic | Yes | $4.6 billion in 2025 | https://www.sec.gov/Archives/edgar/data/2130357/000162828026074944/anthropicpbc-424b4.htm | 3.4 × 10^25 | Claude 3.7 Sonnet (2025) | Likely | Below 10^26; no figure for its newest models | Its own paper says it is the framework under the California law. | Its framework covers frontier models with a “catastrophic risk” as the California law defines it. A co-founder wrote on X on Dec. 4, 2026 that most of the Claude models of this year were below the line. No paper read here says which. |
| Google | No | $402.8 billion in 2025 (Alphabet) | https://www.sec.gov/Archives/edgar/data/1652044/000165204426000018/goog-20251231.htm | 5 × 10^25 | Gemini 1.0 Ultra (2023) | Speculative | Below 10^26; no figure for its newest models | It calls its most powerful models frontier models. Its yearly report tells investors about both laws. | Nothing on the line was found in the papers read here. |
| Meta | No | $201.0 billion in 2025 | https://www.sec.gov/Archives/edgar/data/1326801/000162828026003942/meta-20251231.htm | 5.2 × 10^25 | Llama 4 Behemoth (preview, 2025) | Likely | Below 10^26; no figure for its newest models | It calls its own models frontier AI. | Its framework counts a model as frontier from 10^26 computing steps on, or by what it can do. No paper read here says which of its models are above the line. |
| xAI | In the 2025 edition only | $3.2 billion in 2025 (AI segment of SpaceX, its owner) | https://www.sec.gov/Archives/edgar/data/1181412/000162828026036936/spaceexplorationtechnologi.htm | 5 × 10^26 | Grok 4 (2025) | Speculative | Above 10^26; no figure for its newest models | Its December 2025 paper said that it complies with the California law. | Nothing on the line was found in the papers read here. |
| Microsoft | Yes | $331.8 billion in the year to June 2026 | https://www.sec.gov/Archives/edgar/data/789019/000119312526323660/msft-20260630.htm | 2.4 × 10^25 | MAI-Base-2 (2026) | Confident | Below 10^26 | Its framework names both laws and does not say whether they cover Microsoft. | Its framework of 2025 used 10^26 computing steps as one trigger for a first test. The one of 2026 names the laws instead. No paper read here says which of its models are above the line. |
| Amazon | No | $716.9 billion in 2025 | https://www.sec.gov/Archives/edgar/data/1018724/000101872426000004/amzn-20251231.htm | 6 × 10^24 | Amazon Nova Pro (2024) | Speculative | Below 10^26; no figure for its newest models | It calls its own models frontier models. | Nothing on the line was found in the papers read here. |
| Nvidia | No | $215.9 billion in the year to January 2026 | https://www.sec.gov/Archives/edgar/data/1045810/000104581026000021/nvda-20260125.htm | 1.8 × 10^25 | Nemotron-4 340B (2024) | Confident | Below 10^26 | It trains large open models. Its paper of 2025 says that frontier models, by its own meaning, are not under development there. | Nothing on the line was found in the papers read here. |
| Mistral | No framework found | No official figure found |  | 1.2 × 10^25 | Mistral Large 4 (2026) | Confident | Below 10^26 | It trains large models. On this estimate they are below the line. | Nothing on the line was found in the papers read here. |
| DeepSeek | Paper not opened | No official figure found |  | 9.7 × 10^24 | DeepSeek-V4-Pro (2026) | Likely | Below 10^26 | It trains large models. On this estimate they are below the line. | Nothing on the line was found in the papers read here. |
