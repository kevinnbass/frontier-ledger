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
| Sentences found in three states or more | 646 |  | Groups from the original sentence index, counting only introduced bill prints, excluding draft files and resolutions. Groups can miss close matches found by testing a quotation directly. |
| Sentences found in five states or more | 180 |  |  |
| Sentences found in ten states or more | 19 |  | Count from group membership only. The direct matches to individual quotations in the separate table can cover more states. |
| Of those in five states or more, first dated text: a bill that is being checked | 41 | 180 | Only sentences with one single first bill and a proven day are given to a bill. |
| Of those in five states or more, first dated text: Colorado S.B. 205 (2024) | 36 | 180 | Only sentences with one single first bill and a proven day are given to a bill. |
| State bill sentences on AI of twelve words or more with an earlier text from another place | 9651 | 34868 | Dated state bill prints through Dec. 3, 2026. One hit per distinct passage per bill. Carried bills counted once. Includes matches to model texts. |
| Sentences with an earlier text whose earliest text is a published model text | 391 | 16002 | Dated bill and resolution prints through Dec. 3, 2026, including Congress. Earliest dated match per passage. Other matches can include resolutions, rules and older law. |
