# Safety frameworks changed since the California law took force

Table `ai-safety-framework-changes` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One new version of a company’s safety framework since January 2026.

Note: The changes are the main ones, in short words. The papers hold more.

- Rows: 11
- CSV: [ai-safety-framework-changes.csv](ai-safety-framework-changes.csv)
- Key: `change_id`
- Shown on the site at: `#/analysis/what-ai-safety-laws-make-companies-publish`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| company | ai-safety-law-companies | company | 11 | 0 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| change_id | id | Company and day. |
| company | string | Name of the maker of AI models that changed its framework. |
| paper | string | Name of the framework in the new version. |
| day | string | Day of the new version; a month where the paper gives no day. |
| day_in_words | string | The same in words. |
| what_changed | string | The main changes in this site’s words. |
| old_words | string | A sentence of the version before, where this site read it and one sentence shows the change. For Amazon, from its own test report of January 2026, which describes that version. |
| new_words | string | A sentence of the new version or of its change log. |
| reason_given | string | Whether the paper says why it changed. |
| url | url | The framework today. |

## Rows

All 11 rows.

| change_id | company | paper | day | day_in_words | what_changed | old_words | new_words | reason_given | url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| microsoft-2026-02 | Microsoft | Frontier Governance Framework | 2026-02 | February 2026 | Two more risks: harmful manipulation and loss of control. Microsoft now discusses the framework at least every 12 months, not every six. Its own trigger of 10^26 computing steps for a first test is gone; the paper names the laws instead. | “Every six months, we will have an explicit discussion on how this framework may need to be improved.” | “At least every twelve months, we will have an explicit discussion on how this framework may need to be improved.” | Yes: a change log that names both laws | https://cdn-dynmedia-1.microsoft.com/is/content/microsoftcorp/microsoft/msc/documents/presentations/CSR/Frontier-Governance-Framework-Feb-2026.pdf |
| anthropic-2026-03-02 | Anthropic | Frontier Compliance Framework v1.1 | 2026-03-02 | March 2, 2026 | New risk levels for all four kinds of risk; first levels for harmful manipulation. |  | “Revised risk tiers in Section 2.4 across all four systemic risk categories to better align with our evolving threat models and capability assessments. Introduced nascent risk tiers for Harmful Manipulation.” | Yes: a change log | https://trust.anthropic.com/resources?s=eorilovp4wxk38nxbi7k3&name=anthropic-frontier-compliance-framework |
| meta-2026-04-07 | Meta | Advanced AI Scaling Framework v2.0 | 2026-04-07 | April 7, 2026 | New name. The high and the critical level now go by whether a model adds substantially to a threat. Before, critical meant that it alone makes the threat possible, high that it gives significant help. Loss of control is a new field. The top step is called ‘Develop with Mitigations’, no longer ‘Stop’; the next one ‘Deploy with mitigations’, no longer ‘Do not release’. The sentence that Meta will stop development if the worst risk cannot be lowered is gone; work goes on only if safeguards bring the risk down. | “If a frontier AI is assessed to have reached the critical risk threshold and cannot be mitigated, we will stop development and implement the measures outlined in Table 1.” | “If a Frontier AI is assessed to have reached the critical risk threshold and cannot be mitigated, we will implement the measures outlined in Table 1. … Replaced ‘uniquely enable’ with ‘substantially contribute to’ as the primary standard … Critical threshold changed from ‘Stop’ to ‘Develop with Mitigations.’ High threshold measure changed from ‘Do not release’ to ‘Deploy with mitigations.’” | Yes: a change log | https://research.meta.ai/static/meta-superintelligence-scaling-framework |
| google-2026-04-17 | Google | Frontier Safety Framework 3.1 | 2026-04-17 | April 17, 2026 | A second, lower set of warning levels. A later version of a model needs the full test if it is clearly stronger and Google believes this could undo its reasons for calling the risk acceptable. | “a further risk assessment if the model has meaningful new capabilities or a material increase in performance” | “(1) the model has meaningful new capabilities or material increases in performance; and (2) we believe such material capability increase could materially undermine the justification for why the risks stemming from the model are acceptable.” | In part: the text says what the new levels are for | https://storage.googleapis.com/deepmind-media/DeepMind.com/Blog/strengthening-our-frontier-safety-framework/frontier-safety-framework_3-1.pdf |
| openai-2026-05-28 | OpenAI | Frontier Governance Framework | 2026-05-28 | May 28, 2026 | A new paper made for California’s law and the European Union’s code of practice for AI models. The older Preparedness Framework stays beside it. |  | “Our FGF is designed to meet the baseline legal requirements of various frontier AI laws” | New paper | https://cdn.openai.com/pdf/e37d949b-8c9f-4d76-b99e-4272f4631a7e/openai-frontier-governance-framework.pdf |
| anthropic-2026-06-08 | Anthropic | Frontier Compliance Framework v1.2 | 2026-06-08 | June 8, 2026 | New wording for two levels: research done by AI, and new chemical or biological weapons. | “AI systems with the ability to significantly help threat actors (for example, moderately resourced expert-backed teams) create/obtain and deploy chemical and/or biological weapons with potential for catastrophic damages far beyond those of past catastrophes in this category such as COVID-19.” | “AI systems that can functionally substitute for the scarce human expertise that is currently the primary barrier to novel development of chemical and biological weapons with potential for catastrophic harm.” | Yes: a change log | https://trust.anthropic.com/resources?s=eorilovp4wxk38nxbi7k3&name=anthropic-frontier-compliance-framework |
| xai-2026-06-30 | xAI | Frontier Artificial Intelligence Framework | 2026-06-30 | June 30, 2026 | Rewritten and shorter. The sentence on the California law is gone, and so are the two number limits for release. Harmful manipulation is new. The lines that protect employees who report a danger are gone. | “This FAIF complies with California's Transparency in Frontier Artificial Intelligence Act … Our risk acceptance criteria for system deployment is maintaining an answer rate of less than 1 out of 20 on restricted queries.” | “xAI maintains internal governance structures and practices designed to meet the requirements of applicable laws” | None found in the paper | https://media.x.ai/v1/website/xai-frontier-artificial-intelligence-framework-30-june-2026-f1f0c916.pdf |
| anthropic-2026-07-24 | Anthropic | Frontier Compliance Framework v2 | 2026-07-24 | July 24, 2026 | New wording again for the level on research done by AI: one of the two ways to reach it, faster progress, now asks for twice the fastest pace seen without much help from AI, too. Writing large amounts of critical code is no longer named in the first level for loss of control. |  | “(i) Revised the Sabotage and Loss of Control Tier 2 (Automated R&D) threshold in Section 2.4 to align with updates to Anthropic's Responsible Scaling Policy (v3.4)” | Yes: a change log | https://trust.anthropic.com/resources?s=eorilovp4wxk38nxbi7k3&name=anthropic-frontier-compliance-framework |
| amazon-2026-09-17 | Amazon | Frontier Model Safety Framework | 2026-09-17 | Sept. 17, 2026 | Harmful manipulation and loss of control are new fields. The field of AI doing its own research is no longer one of its own. | “The FMSF concentrates on three high-consequence domains: Chemical, Biological, Radiological and Nuclear (CBRN) weapons proliferation, Offensive Cyber Operations, and Automated AI R&D” | “The Harmful Manipulation domain focuses on risks arising from models capable of enabling persistent, deceptive, or exploitative influence … The Loss of Control domain focuses on risks that could arise from a model’s ability to autonomously execute” | In general words: current practices, laws and regulations | https://cdn.amazon.science/a0/4f/bca5cb32495280835d9370a466b7/amazon-fmsf-9-2026.pdf |
| meta-2026-10-02 | Meta | Meta Superintelligence Scaling Framework v2.1 | 2026-10-02 | Oct. 2, 2026 | New name. New demands for the case that a model breaks out while it is trained or tested. New text on open models. A number limit in the hacking tests is gone. |  | “Added requirements for mitigating model containment failures in training and evaluation, in a new catastrophic outcome category (Loss of Control 3)” | Yes: a change log | https://research.meta.ai/static/meta-superintelligence-scaling-framework |
| anthropic-2026-12-21 | Anthropic | Frontier Compliance Framework v2.1 | 2026-12-21 | Dec. 21, 2026 | A third, higher level for chemical and biological weapons. The level on research done by AI is split in two and no longer lists energy, robotics and weapons. | “large, top-tier teams of human researchers in domains where fast progress could cause threats to international security and/or rapid disruptions to the global balance of power—for example, energy, robotics, weapons development, and AI itself” | “Tier 2 now refers to AI R&D only, which its evaluations have focused on, and no longer lists energy, robotics and weapons development as examples.” | Yes: a change log | https://trust.anthropic.com/resources?s=eorilovp4wxk38nxbi7k3&name=anthropic-frontier-compliance-framework |
