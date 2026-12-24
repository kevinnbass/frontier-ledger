# FRONTIER Act company comparison

Table `frontier-companies` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One company in the FRONTIER Act comparison, with forum membership and Q3 disclosure counts.

- Rows: 10
- CSV: [frontier-companies.csv](frontier-companies.csv)
- Key: `name`
- Shown on the site at: no page of its own (a study table used inside analysis pages)
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| name | string | The company's name as the study gives it. |
| label | string | Short label for the company used on the site. |
| forum | boolean | Whether the company was on the Frontier Model Forum membership page on December 8. |
| named | string | Whether the company's third-quarter lobbying filings name H.R. 9925: yes, no, or no third-quarter filing found. |
| reports | integer | Number of the company's third-quarter lobbying reports. |
| similar | string | A similar bill named in the company's filings, where the study gives one. |

## Rows

All 10 rows.

| name | label | forum | named | reports | similar |
| --- | --- | --- | --- | --- | --- |
| Anthropic | Anthropic | true | yes | 10 |  |
| OpenAI | OpenAI | true | no | 4 | Secure Frontier AI Act |
| Google (and Alphabet) | Google | true | no | 20 |  |
| Microsoft | Microsoft | true | no | 21 |  |
| Meta | Meta | true | no | 23 |  |
| Amazon | Amazon | true | no | 23 |  |
| Apple | Apple | false | no | 14 |  |
| IBM | IBM | false | no | 6 |  |
| xAI | xAI | false | no third-quarter filing found | 0 |  |
| X Corp. | X Corp. | false | no | 2 |  |
