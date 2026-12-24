# Testing groups it has awarded grants to

Table `testing-groups-paid` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One of 16 testing groups with grants from the funder, on any subject, and what it did with Anthropic.

Note: Amounts in testing-groups-paid and groups-led-by-trustees cover grants on any subject. Do not add them to each other or to ai-safety-grants.

- Rows: 16
- CSV: [testing-groups-paid.csv](testing-groups-paid.csv)
- Key: `group`
- Shown on the site at: `#/safety`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| group | string | Name of the testing group. |
| grants_on_any_subject | integer | Number of the funder's grants to the group on any subject. |
| amount_usd | usd | The funder's grants to the group on any subject; not to be added to other safety tables. |
| grants_for_ai_work | integer | Number of those grants for work on advanced AI. |
| ai_amount_usd | usd | The funder's grants to the group for work on advanced AI. |
| first_award | date | Date of the first award. |
| latest_award | date | Date of the latest award. |
| note | string | A note on the grants, where given. |
| work_with_anthropic | string | What the group did with Anthropic. |
| source | url | Address of the source for that work. |
| also | string | Further work with Anthropic, where given. |
| also_source | url | Address of the source for the further work. |

## Rows

All 16 rows.

| group | grants_on_any_subject | amount_usd | grants_for_ai_work | ai_amount_usd | first_award | latest_award | note | work_with_anthropic | source | also | also_source |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Redwood Research | 5 | 99414603 | 5 | 99414603 | 2021-11-22 | 2025-11-18 |  | Joint study of how Claude behaved in training, 2024 | https://www.anthropic.com/research/alignment-faking |  |  |
| Epoch AI | 8 | 93309897 | 8 | 93309897 | 2022-06-15 | 2026-08-20 |  | Tested Claude Mythos Preview before its release, 2026 | https://www-cdn.anthropic.com/8b8380204f74670be75e81c820ca8dda846ab289.pdf |  |  |
| RAND Corporation | 17 | 86955751 | 11 | 56030751 | 2020-01-23 | 2025-11-05 |  | Its authors were consulted on security for Anthropic’s first safety policy, 2023 | https://www-cdn.anthropic.com/1adf000c8f675958c2ee23805d91aaade1cd4613/responsible-scaling-policy.pdf |  |  |
| FAR.AI | 18 | 59347676 | 18 | 59347676 | 2021-10-20 | 2025-09-14 |  | Anthropic gave it private models for a study | https://arxiv.org/pdf/2306.09479 |  |  |
| GovAI | 15 | 46705815 | 15 | 46705815 | 2020-05-29 | 2026-03-12 |  | A GovAI researcher is listed among the speakers and awardees of an Anthropic symposium, 2025 | https://www.anthropic.com/economic-futures/symposium-proposals |  |  |
| SecureBio | 13 | 25455291 | 2 | 95450 | 2022-11-28 | 2026-08-10 |  | Helped write biology tests for Claude, 2025 | https://www-cdn.anthropic.com/6be99a52cb68eb70eb9572b4cafad13df32ed995.pdf | Reviewed part of a risk report, 2026 | https://www-cdn.anthropic.com/f61d49fa5596956a5dec75fea0e973bf6a6a8378/Redacted%20Risk%20Report%20August%202026%20.pdf |
| OpenMined | 3 | 16971720 | 3 | 16971720 | 2022-04-28 | 2025-06-15 |  | Ran a trial of secure testing with Anthropic, 2024 | https://openmined.org/blog/secure-enclaves-for-ai-evaluation |  |  |
| Center for AI Safety | 4 | 12485288 | 4 | 12485288 | 2022-11-16 | 2023-10-04 |  |  |  | Helped write a virology test that Anthropic runs on Claude | https://www.anthropic.com/claude-fable-5-mythos-5-system-card |
| Stanford NLP | 9 | 10126544 | 9 | 10126544 | 2017-03-07 | 2025-08-08 | Grants for four professors in the group | Its language model center thanks Anthropic for API credits | https://crfm.stanford.edu/support.html |  |  |
| Irregular | 1 | 6799999 | 0 | 0 | 2024-02-28 | 2024-02-28 | Awarded to Pattern Labs, its earlier name | Tested Claude for hacking skills, 2025 | https://www.anthropic.com/research/claude-4-cyber | Anthropic calls it one of its evaluation partners, 2026 | https://www.anthropic.com/news/investigating-incidents-cybersecurity-evals |
| AVERI | 1 | 5000000 | 1 | 5000000 | 2025-08-12 | 2025-08-12 |  | Lists API credits from Anthropic and five other companies | https://www.averi.org/about |  |  |
| Apollo Research | 3 | 4410180 | 3 | 4410180 | 2023-06-01 | 2026-05-14 |  | Tested an early Claude Opus 4 for sabotage and deception, 2025 | https://www-cdn.anthropic.com/6be99a52cb68eb70eb9572b4cafad13df32ed995.pdf |  |  |
| Palisade Research | 2 | 3803463 | 2 | 3803463 | 2024-06-18 | 2025-05-18 |  |  |  |  |  |
| Princeton Holistic Agent Leaderboard | 2 | 1790887 | 2 | 1790887 | 2024-09-30 | 2026-04-03 | One to Princeton for Arvind Narayanan’s work, one to Rethink Priorities for the leaderboard |  |  |  |  |
| ARC | 2 | 1515000 | 2 | 1515000 | 2022-03-01 | 2022-11-18 |  | Safety audits of Claude, from autumn 2022 | https://www-cdn.anthropic.com/bd2a28d2535bfb0494cc8e2a3bf135d2e7523226/Model-Card-Claude-2.pdf |  |  |
| Faculty | 1 | 92597 | 1 | 92597 | 2024-05-10 | 2024-05-10 |  | Leads a testing partnership with Anthropic announced in September 2026 | https://www.anthropic.com/news/accenture-embedded-evaluation | Helped write biology tests for Claude, 2025 | https://www-cdn.anthropic.com/6be99a52cb68eb70eb9572b4cafad13df32ed995.pdf |
