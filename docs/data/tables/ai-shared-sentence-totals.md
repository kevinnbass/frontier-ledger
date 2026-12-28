# Shared sentences on AI, totals

Table `ai-shared-sentence-totals` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One count of sentences on AI that several texts share.

Note: Each row has its own base.

- Rows: 7
- CSV: [ai-shared-sentence-totals.csv](ai-shared-sentence-totals.csv)
- Key: `measure`
- Shown on the site at: `#/analysis/ai-sentences-that-travel`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| measure | string | What is counted. |
| count | integer | Number of sentences. |
| of | integer | Out of these. Blank where the row counts no part of a whole. |
| note | string | The rule for this count. |

## Rows

All 7 rows.

| measure | count | of | note |
| --- | --- | --- | --- |
| Sentences found in three states or more | 647 |  | Same or nearly the same words. A sentence counts once however many bills hold it. |
| Sentences found in five states or more | 181 |  |  |
| Sentences found in ten states or more | 19 |  |  |
| Of those in five states or more, first dated text: a bill that is being checked | 41 | 181 | Only sentences with one single first bill and a proven day are given to a bill. |
| Of those in five states or more, first dated text: Colorado S.B. 205 (2024) | 36 | 181 | Only sentences with one single first bill and a proven day are given to a bill. |
| State bill sentences on AI of twelve words or more with an earlier text from another place | 9648 | 36859 | All state bills, passed or not. About one match in ten is a legal formula or older law. |
| Sentences with an earlier text whose earliest text is a published model text | 394 | 16427 | Sentences on AI of twelve words or more in all bills and resolutions, state and federal, for which this site holds an earlier text. The rest go back to another bill, a rule or an older law. |
