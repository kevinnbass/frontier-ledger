# AI companies in EU and British disclosures

Table `ai-europe-companies` of Frontier Ledger. Roster as of 2026-11-26.

One row is: A company or name group followed across the files

Note: January to June 2026. The counts cover named appearances, including group entries. A zero means that the rule found no matching entry.

- Rows: 29
- CSV: [ai-europe-companies.csv](ai-europe-companies.csv)
- Key: `firm`
- Shown on the site at: `#/analysis/ai-companies-in-brussels-and-london`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| firm | id | Name used across the files. |
| display | string | Names counted together. |
| chart_label | string | Short name in the figure. The British return says TikTok. |
| base | string | Where this name entered the list. |
| uk | integer | British technology department ministerial entries in the date window. |
| sole | integer | Of those entries, those listing this name alone. |
| grouped | integer | Of those entries, those listing other names as well. |
| uk_days | integer | Days with a British match. |
| files | integer | Alternative count using the British file labels regardless of dates, including a possible AMD spelling. |
| commission | integer | Entries in the Commission members and cabinets file. |
| commission_sole | integer | Commission entries with a single outside organisation. |
| commission_days | integer | Days with a Commission match. |
| entries | string | EU registration numbers matched, separated by vertical bars. Blank if unmatched. |
| code | string | Whole code means listed without a chapter limit. A chapter alone means partial. Not listed describes this public list on the day checked. |
| checked | date | Read in U.S. Central time. |

## Rows

All 29 rows.

| firm | display | chart_label | base | uk | sole | grouped | uk_days | files | commission | commission_sole | commission_days | entries | code | checked |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Google | Google / DeepMind | Google / DeepMind | U.S. lobbying | 17 | 12 | 5 | 15 | 17 | 15 | 13 | 13 | 03181945560-59 | Whole code | 2026-12-28 |
| Apple | Apple | Apple | U.S. lobbying | 7 | 6 | 1 | 6 | 7 | 17 | 17 | 14 | 588327811384-96 | Not listed | 2026-12-28 |
| Meta | Meta | Meta | U.S. lobbying | 7 | 2 | 5 | 5 | 7 | 12 | 12 | 12 | 28666427835-74 | Not listed | 2026-12-28 |
| Anthropic | Anthropic | Anthropic | U.S. lobbying | 6 | 6 | 0 | 6 | 6 | 3 | 3 | 2 | 511227350325-42 | Whole code | 2026-12-28 |
| Microsoft | Microsoft | Microsoft | U.S. lobbying | 6 | 1 | 5 | 6 | 6 | 8 | 5 | 8 | 0801162959-21 | Whole code | 2026-12-28 |
| TikTok | TikTok / ByteDance | TikTok | Technology returns | 6 | 2 | 4 | 5 | 6 | 4 | 4 | 4 | 165202837974-32 | Not listed | 2026-12-28 |
| Amazon | Amazon | Amazon | U.S. lobbying | 4 | 3 | 1 | 4 | 5 | 7 | 6 | 7 | 366117914426-10 | Whole code | 2026-12-28 |
| OpenAI | OpenAI | OpenAI | U.S. lobbying | 3 | 1 | 2 | 3 | 3 | 12 | 11 | 10 | 672219746759-76 | Whole code | 2026-12-28 |
| IBM | IBM | IBM | U.S. lobbying | 2 | 1 | 1 | 2 | 2 | 2 | 1 | 2 | 7721359944-96 \| 590598523223-68 | Whole code | 2026-12-28 |
| Nvidia | Nvidia | Nvidia | U.S. lobbying | 2 | 1 | 1 | 2 | 4 | 2 | 2 | 2 | 866541247974-60 | Not listed | 2026-12-28 |
| AMD | AMD | AMD | U.S. lobbying | 1 | 1 | 0 | 1 | 2 | 0 | 0 | 0 | 422174324438-87 | Not listed | 2026-12-28 |
| Cohere | Cohere | Cohere | U.S. lobbying | 1 | 1 | 0 | 1 | 1 | 1 | 1 | 1 | 844809893656-56 | Whole code | 2026-12-28 |
| CoreWeave | CoreWeave | CoreWeave | U.S. lobbying | 1 | 1 | 0 | 1 | 1 | 0 | 0 | 0 | 318182496664-07 | Not listed | 2026-12-28 |
| Oracle | Oracle | Oracle | U.S. lobbying | 1 | 0 | 1 | 1 | 1 | 0 | 0 | 0 | 25955391451-88 | Not listed | 2026-12-28 |
| xAI | xAI | xAI | U.S. lobbying | 1 | 0 | 1 | 1 | 1 | 0 | 0 | 0 |  | Safety and Security | 2026-12-28 |
| Alibaba | Alibaba | Alibaba | EU register | 0 | 0 | 0 | 0 | 0 | 1 | 1 | 1 | 288124335633-28 | Not listed | 2026-12-28 |
| Andreessen Horowitz | Andreessen Horowitz | Andreessen Horowitz | U.S. lobbying | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1825629106507-04 | Not listed | 2026-12-28 |
| Anduril | Anduril | Anduril | U.S. lobbying | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  | Not listed | 2026-12-28 |
| Databricks | Databricks | Databricks | U.S. lobbying | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 5312913103548-54 | Not listed | 2026-12-28 |
| DeepSeek | DeepSeek | DeepSeek | Hearing records | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  | Not listed | 2026-12-28 |
| Huawei | Huawei | Huawei | Hearing records | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  | Not listed | 2026-12-28 |
| Hugging Face | Hugging Face | Hugging Face | U.S. lobbying | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 940271492684-16 | Not listed | 2026-12-28 |
| Intel | Intel | Intel | U.S. lobbying | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 7459401905-60 | Not listed | 2026-12-28 |
| Mistral AI | Mistral AI | Mistral AI | U.S. lobbying | 0 | 0 | 0 | 0 | 0 | 8 | 5 | 7 | 539437350687-42 | Whole code | 2026-12-28 |
| Palantir | Palantir | Palantir | U.S. lobbying | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 758249296966-23 | Not listed | 2026-12-28 |
| Perplexity | Perplexity | Perplexity | U.S. lobbying | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 |  | Not listed | 2026-12-28 |
| Salesforce | Salesforce | Salesforce | U.S. lobbying | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 991195317279-06 | Not listed | 2026-12-28 |
| Scale AI | Scale AI | Scale AI | U.S. lobbying | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  | Not listed | 2026-12-28 |
| SpaceX | SpaceX | SpaceX | U.S. lobbying | 0 | 0 | 0 | 0 | 0 | 1 | 1 | 1 | 892739146790-61 | Not listed | 2026-12-28 |
