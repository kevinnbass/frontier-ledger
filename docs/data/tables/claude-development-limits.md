# Claude and model development

Table `claude-development-limits` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One description or estimate in the company’s system card on safeguards for advanced language model development.

Note: The company estimated the shares. Read each percentage with its qualifier and population.

- Rows: 4
- CSV: [claude-development-limits.csv](claude-development-limits.csv)
- Key: `key`
- Shown on the site at: `#/analysis/claude-sabotage-documents`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| key | id | Stable name for one aspect of the disclosure. |
| category | string | Description of the safeguard or estimate of its reach. |
| topic | string | What this part of the disclosure covers. |
| statement | string | Plain-language summary of what the company said. |
| qualifier | string | Approximation or strict upper limit for the estimate. Blank for descriptions. |
| percent | number | Value in percentage points as printed, interpreted with qualifier and topic. Blank for descriptions. |
| excerpt | string | Short quotation from the system card on the requests covered. Blank elsewhere. |
| publisher | string | Company that issued the system card. |
| product | string | Name of the AI assistant discussed in the passage. |
| model | string | Model the company named when describing what users would see. |
| title | string | Title of the system card. |
| date | date | Publication date on the title page. |
| page | integer | Page of the system card that describes these safeguards. |
| url | url | Address of the published document at the cited page. |
| sha256 | id | SHA-256 of the saved system card PDF. |

## Rows

All 4 rows.

| key | category | topic | statement | qualifier | percent | excerpt | publisher | product | model | title | date | page | url | sha256 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| requests | Description | Requests covered | Help with building advanced language models, including training them across many computers or designing chips for the work. |  |  | limit Claude’s effectiveness for requests targeting frontier LLM development | Anthropic | Claude | Claude Fable 5 | Claude Fable 5 & Claude Mythos 5 System Card | 2026-06-09 | 13 | https://assets.claude.com/d00db56fa754a1b115b6dd7cb2e3c342ee809620.pdf#page=13 | d23b49f41fa5f3c523089c75e6718f12b59674d74fa981fd81205daf80c9029a |
| notice | Description | What users would see | Claude Fable 5 would keep answering without showing the safeguard or switching models. |  |  |  | Anthropic | Claude | Claude Fable 5 | Claude Fable 5 & Claude Mythos 5 System Card | 2026-06-09 | 13 | https://assets.claude.com/d00db56fa754a1b115b6dd7cb2e3c342ee809620.pdf#page=13 | d23b49f41fa5f3c523089c75e6718f12b59674d74fa981fd81205daf80c9029a |
| traffic | Estimate | Traffic | About 0.03% of traffic would be affected. | about | 0.03 |  | Anthropic | Claude | Claude Fable 5 | Claude Fable 5 & Claude Mythos 5 System Card | 2026-06-09 | 13 | https://assets.claude.com/d00db56fa754a1b115b6dd7cb2e3c342ee809620.pdf#page=13 | d23b49f41fa5f3c523089c75e6718f12b59674d74fa981fd81205daf80c9029a |
| organizations | Estimate | Organizations | The company expected the effect to be concentrated among fewer than 0.1% of organizations. | fewer than | 0.1 |  | Anthropic | Claude | Claude Fable 5 | Claude Fable 5 & Claude Mythos 5 System Card | 2026-06-09 | 13 | https://assets.claude.com/d00db56fa754a1b115b6dd7cb2e3c342ee809620.pdf#page=13 | d23b49f41fa5f3c523089c75e6718f12b59674d74fa981fd81205daf80c9029a |
