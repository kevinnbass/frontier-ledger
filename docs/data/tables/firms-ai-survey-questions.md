# The words of the survey’s questions on AI

Table `firms-ai-survey-questions` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One question of the survey on AI, in one wording.

Note: The words are those of the bureau’s workbooks; the forms name the two weeks by their dates. The questions on staff were asked only of firms that said they use AI.

- Rows: 6
- CSV: [firms-ai-survey-questions.csv](firms-ai-survey-questions.csv)
- Key: `question_id`
- Shown on the site at: `#/analysis/how-many-us-firms-use-ai`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| question_id | id | Short key of the question. |
| kind | string | use (does the firm use AI) or staff (what AI did to its staff). |
| about | string | What is asked, in plain words. |
| asked_from | date | First day the question was asked in these words. |
| asked_to | date | Last day. Blank while it is still asked. |
| asked_label | string | Those days in words. |
| words | string | The words of the question as the bureau’s workbooks print them. The forms name the two weeks by their dates instead of “the last two weeks.” |
| asked_of | string | Which firms were asked. |
| rule_words | string | The bureau’s words that limit the question to firms that use AI, exact. In them, question 24 is whether the firm uses AI and 26 and 27 are headcount and new hires. |
| source_url | url | The Census Bureau workbook the figures were read from. |
| source_sha256 | string | Checksum of the saved copy. |
| rule_url | url | Where those words stand. |
| rule_sha256 | string | Checksum of the saved copy. |

## Rows

All 6 rows.

| question_id | kind | about | asked_from | asked_to | asked_label | words | asked_of | rule_words | source_url | source_sha256 | rule_url | rule_sha256 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| use-goods | use | Does the firm use AI? | 2023-09-11 | 2025-10-05 | Sept. 11, 2023 to Oct. 5, 2025 | In the last two weeks, did this business use Artificial Intelligence (AI) in producing goods or services? (Examples of AI: machine learning, natural language processing, virtual agents, voice recognition, etc.) | Every firm in the survey |  | https://www.census.gov/hfp/btos/downloads/AI%20Core%20Questions.xlsx | e058a098af64427b0cf0c1455435023aeb9a84142a55175d322687e61a3da3ce |  |  |
| use-function | use | Does the firm use AI? | 2025-11-17 | 2026-10-18 | Nov. 17, 2025 to Oct. 18, 2026 | In the last two weeks, did this business use Artificial Intelligence (AI) in any of its business functions? (Examples of AI: machine learning, natural language processing, virtual agents, voice recognition, etc.) | Every firm in the survey |  | https://www.census.gov/hfp/btos/downloads/AI_Supplement_Table_2026.xlsx | 1220d39f0c44b77d85aaeb1849aeec12e86a88219df9700436f41aec4103eca7 |  |  |
| use-super | use | Does the firm use AI? | 2026-10-19 |  | since Oct. 19, 2026 | In the last two weeks, did this business use Super Intelligence or SI (formerly referred to as Artificial Intelligence or AI) in any of its business functions? (Examples of SI use include: SI-powered data analysis; generative SI for marketing, product design, or coding; virtual SI agents for customer service; SI-powered forecasting or pricing; SI-driven computer vision for quality control, etc.) | Every firm in the survey |  | https://www.census.gov/hfp/btos/downloads/National.xlsx | eafea545e3438bc5773daefb5cee9d68f742188e36cb937528ef3ee26901859a |  |  |
| employment-winter | staff | What did AI do to total employment? | 2025-11-17 | 2026-02-08 | Nov. 17, 2025 to Feb. 8, 2026 | In the last six months, how did the use of Artificial Intelligence (AI) affect this business's total employment? | Only firms that said they used AI in the last six months | Statistics are representative of companies that reported using Artificial Intelligence in any business function. | https://www.census.gov/hfp/btos/downloads/AI_Supplement_Table_2026.xlsx | 1220d39f0c44b77d85aaeb1849aeec12e86a88219df9700436f41aec4103eca7 | https://www.census.gov/hfp/btos/downloads/AI_Supplement_Table_2026.xlsx | 1220d39f0c44b77d85aaeb1849aeec12e86a88219df9700436f41aec4103eca7 |
| headcount | staff | What did AI do to headcount? | 2026-10-19 |  | since Oct. 19, 2026 | In the last six months, how did this business’s use of Super Intelligence (formerly referred to as Artificial Intelligence or AI) affect the number of employees (total headcount) at this business? | Only firms that said they use AI | Show 26-27 if Yes to 24. Else skip to 28. | https://www.census.gov/hfp/btos/downloads/National.xlsx | eafea545e3438bc5773daefb5cee9d68f742188e36cb937528ef3ee26901859a | https://www.census.gov/hfp/btos/downloads/BTOS%20Content%20V5%20Core%20and%20SI%20Instrument%20-%20Cycle%202-Tagged.pdf | 52e5e94e0bc2260242e44efa981e09961e134dbee92dfd662164aa11e4530044 |
| hires | staff | What did AI do to new hires? | 2026-10-19 |  | since Oct. 19, 2026 | In the last six months, how did this business’s use of Super Intelligence (formerly referred to as Artificial Intelligence or AI) affect the number of new employees hired by this business? | Only firms that said they use AI | Show 26-27 if Yes to 24. Else skip to 28. | https://www.census.gov/hfp/btos/downloads/National.xlsx | eafea545e3438bc5773daefb5cee9d68f742188e36cb937528ef3ee26901859a | https://www.census.gov/hfp/btos/downloads/BTOS%20Content%20V5%20Core%20and%20SI%20Instrument%20-%20Cycle%202-Tagged.pdf | 52e5e94e0bc2260242e44efa981e09961e134dbee92dfd662164aa11e4530044 |
