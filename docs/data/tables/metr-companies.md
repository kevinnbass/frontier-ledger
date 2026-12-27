# METR and AI companies

Table `metr-companies` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One piece of work, model access or free credits METR reports with an AI company.

- Rows: 14
- CSV: [metr-companies.csv](metr-companies.csv)
- Key: `company`, `document`
- Shown on the site at: `#/safety/metr`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| company | string | The AI company. |
| what | string | What METR reports doing with the company: work, model access or free credits. |
| date | date | The date in date_is. |
| date_is | string | Whether date is the date the page was read or the date of the document. |
| value_usd | usd | Value METR states for credits or work, where given. |
| document | string | Name of the document. |
| url | url | Address of the document. |

## Rows

All 14 rows.

| company | what | date | date_is | value_usd | document | url |
| --- | --- | --- | --- | --- | --- | --- |
| OpenAI | partnered to pilot frontier risk assessments; companies provided access and tokens | 2026-11-24 | date the page was read |  | METR About page | https://metr.org/about |
| Anthropic | partnered to pilot frontier risk assessments; companies provided access and tokens | 2026-11-24 | date the page was read |  | METR About page | https://metr.org/about |
| Google DeepMind | partnered to pilot frontier risk assessments; companies provided access and tokens | 2026-11-24 | date the page was read |  | METR About page | https://metr.org/about |
| Meta | partnered to pilot frontier risk assessments; companies provided access and tokens | 2026-11-24 | date the page was read |  | METR About page | https://metr.org/about |
| Amazon | partnered to pilot frontier risk assessments; companies provided access and tokens | 2026-11-24 | date the page was read |  | METR About page | https://metr.org/about |
| Anthropic | provided access and tokens; METR says it accepts no compensation for risk-assessment work | 2026-12-10 | date the page was read |  | METR Risk Assessment page | https://metr.org/risk-assessment/ |
| OpenAI | provided access and tokens; METR says it accepts no compensation for risk-assessment work | 2026-12-10 | date the page was read |  | METR Risk Assessment page | https://metr.org/risk-assessment/ |
| xAI | provided access and tokens; METR says it accepts no compensation for risk-assessment work | 2026-12-10 | date the page was read |  | METR Risk Assessment page | https://metr.org/risk-assessment/ |
| OpenAI | free API credits (METR estimates about $400,000 spent) and data for an investigation; no payment taken | 2026-08-26 | date of the document | 400000 | METR, OpenAI Hugging Face incident investigation | https://metr.org/blog/2026-08-26-openai-hugging-face-incident-investigation/ |
| not named (a model developer) | free API credits worth about $600,000, used up by attackers with a stolen key over three weeks in March 2026 | 2026-08-31 | date of the document | 600000 | METR, Update on Security at METR | https://metr.org/blog/2026-08-31-security-update/ |
| frontier AI companies (not named) | free tokens; no funding accepted | 2026-08-14 | date of the document |  | METR, Funding update | https://metr.org/blog/2026-08-14-funding-update/ |
| frontier AI companies (not named) | no payment received for company-identifying risk assessments to date | 2026-10-09 | date of the document |  | METR conflict of interest policy | https://metr.org/coi-policy.pdf |
| Anthropic | agreement for an independent investigation of incidents in its cyber evaluations; initial term eight weeks; payment terms not stated | 2026-09-09 | date of the document |  | Anthropic, alignment assessment of cybersecurity incidents | https://www.anthropic.com/news/alignment-assessment-cybersecurity-incidents |
| Anthropic | use of its models (METR estimates about $100,000,000 at public prices) for an assessment of its models from Sept. 28 to Dec. 11, 2026; no compensation taken | 2026-12-22 | date of the document | 100000000 | METR, assessment of misalignment in Anthropic models | https://metr.org/blog/2026-12-22-anthropic-alignment-assessment/#setup-and-access |
