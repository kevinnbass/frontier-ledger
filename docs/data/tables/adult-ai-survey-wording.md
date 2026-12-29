# What the Census Bureau asked

Table `adult-ai-survey-wording` of Frontier Ledger. Roster as of 2026-11-26.

One row is: A survey question and its counting rules.

Note: The wording is from the November 2026 questionnaire.

- Rows: 1
- CSV: [adult-ai-survey-wording.csv](adult-ai-survey-wording.csv)
- Key: `question`
- Shown on the site at: `#/analysis/how-americans-use-ai`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| question | string | Exact activity question. |
| option | string | Emotional support response option. |
| months | integer | Recall period in months. |
| replicates | integer | Number of person replicate weights. |
| cv_cutoff | number | Standard error divided by estimate, above which Census advises caution. |
| income_year | year | Household income year. |
| n_activities | integer | Activity boxes including other. |
| answered_jobs_after_blank | integer | Estimated adults answering the concern about jobs after a missing activity list. |
| source_url | url | Questionnaire page. |

## Rows

All 1 rows.

| question | option | months | replicates | cv_cutoff | income_year | n_activities | answered_jobs_after_blank | source_url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| In the LAST 2 MONTHS, have YOU used these kinds of tools for any of the following activities? | Mental health or emotional support | 2 | 80 | 0.3 | 2025 | 12 | 5563787 | https://www2.census.gov/programs-surveys/demo/technical-documentation/hhp/HTOPS_2611_Questionnaire_ENGLISH.pdf#page=14 |
