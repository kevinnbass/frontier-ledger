# Model tests that the government’s AI center has published

Table `government-ai-model-tests` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One report that the center at NIST has published on tests of a named AI model, or of several by one maker.

Note: Published tests only. The center can test models without a public report. Models used only for comparison have no row.

- Rows: 8
- CSV: [government-ai-model-tests.csv](government-ai-model-tests.csv)
- Key: `test_id`
- Shown on the site at: `#/analysis/government-ai-model-tests`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| test_id | id | Day of publication and name of the model. |
| published | date | Day the center published it. |
| model | string | Model that was tested. |
| maker | string | Company that made the model. |
| country | string | Country of the maker. |
| tested_with | string | Partner in the test. |
| center_name | string | Name of the center on that day. Another NIST program tests face recognition software: 1,523 algorithms since 2017 for matching two photos, by its page of Dec. 16, 2026. |
| model_released | date | Day the maker released the model, where the report gives it. |
| access | string | Before release, where the report says so. Blank for the others. |
| what_was_tested | string | Subjects of the test, in this site’s words. |
| main_result | string | One main result in the report’s words. The report has more. |
| report_url | url | The center’s page on the test, read on Dec. 24, 2026. |

## Rows

All 8 rows.

| test_id | published | model | maker | country | tested_with | center_name | model_released | access | what_was_tested | main_result | report_url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 2026-09-17-glm-5-3 | 2026-09-17 | GLM-5.3 | Z.ai | China |  | Center for AI Standards and Innovation | 2026-08-14 |  | Finding and using flaws in software | GLM-5.3 lags the capability level of the U.S. frontier by about four months in an aggregate measure of performance across CAISI cyber benchmarks | https://www.nist.gov/news-events/news/2026/09/caisis-assessment-zais-glm-53-cyber-capabilities |
| 2026-07-23-kimi-k3 | 2026-07-23 | Kimi K3 | Moonshot AI | China | UK AI Security Institute | Center for AI Standards and Innovation | 2026-07-16 |  | Turning known software flaws into attacks, and breaking into a simulated company network | Kimi K3 performs significantly below the most recent frontier cyber-capable models on preliminary cyber evaluations run by UK AISI / CAISI | https://www.nist.gov/news-events/news/2026/07/uk-aisi-caisi-preliminary-assessment-kimi-k3s-cyber-capabilities |
| 2026-07-17-glm-5-2 | 2026-07-17 | GLM-5.2 | Z.ai | China |  | Center for AI Standards and Innovation | 2026-06-16 |  | Overall skill, cyber skill, safeguards and security | GLM-5.2 was probably the most capable open-weight AI model when it was released | https://www.nist.gov/news-events/news/2026/07/caisi-assessment-zais-glm-52 |
| 2026-05-01-deepseek-v4-pro | 2026-05-01 | DeepSeek V4 Pro | DeepSeek | China |  | Center for AI Standards and Innovation |  |  | Cyber skill, software, science, reasoning, mathematics and cost | DeepSeek V4’s capabilities lag behind the frontier by about 8 months | https://www.nist.gov/news-events/news/2026/05/caisi-evaluation-deepseek-v4-pro |
| 2025-12-12-kimi-k2-thinking | 2025-12-12 | Kimi K2 Thinking | Moonshot AI | China |  | Center for AI Standards and Innovation | 2025-11-06 |  | Cyber skill, software, science, mathematics and censorship | at the time of its release, Kimi K2 Thinking was the most capable AI model from a People’s Republic of China (PRC)-based developer, though it still lags behind leading U.S. models | https://www.nist.gov/news-events/news/2025/12/caisi-evaluation-kimi-k2-thinking |
| 2025-09-30-deepseek-r1-r1-0528-and-v3-1 | 2025-09-30 | DeepSeek R1, R1-0528 and V3.1 | DeepSeek | China |  | Center for AI Standards and Innovation |  |  | Skill, cost, security, censorship and use | they lag behind U.S. models in performance, cost, security and adoption | https://www.nist.gov/news-events/news/2025/09/caisi-evaluation-deepseek-ai-models-finds-shortcomings-and-risks |
| 2024-12-18-o1 | 2024-12-18 | o1 | OpenAI | United States | UK AI Safety Institute | U.S. AI Safety Institute | 2024-12-05 | Before release | Cyber skill, biology, and software and AI development | o1 largely demonstrated performance on par with the reference models tested – with the exception of additional capabilities noted in cybersecurity challenges related to cryptography | https://www.nist.gov/news-events/news/2024/12/pre-deployment-evaluation-openais-o1-model |
| 2024-11-19-claude-3-5-sonnet-upgraded | 2024-11-19 | Claude 3.5 Sonnet (upgraded) | Anthropic | United States | UK AI Safety Institute | U.S. AI Safety Institute | 2024-10-22 | Before release | Biology, cyber skill, software and AI development, and safeguards | US AISI evaluated the upgraded Sonnet 3.5 on a set of multiple-choice research task questions, and performance was comparable to reference models and significantly below measured human expert baselines in most instances | https://www.nist.gov/news-events/news/2024/11/pre-deployment-evaluation-anthropics-upgraded-claude-35-sonnet |
