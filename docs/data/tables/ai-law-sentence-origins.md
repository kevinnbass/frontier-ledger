# Where the sentences of AI laws stood

Table `ai-law-sentence-origins` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One answer to where the sentences on AI of the laws stood, or what became of those of the first versions.

Note: Without the large acts. The two groups count different sentences and must not be added.

- Rows: 8
- CSV: [ai-law-sentence-origins.csv](ai-law-sentence-origins.csv)
- Key: `row_key`
- Shown on the site at: `#/analysis/ai-laws-words-that-came-later`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| row_key | id | Group and answer. |
| group | string | Sentences in the laws, or Sentences in the first versions. |
| outcome | string | Where the sentence stood, or what became of it. |
| laws | integer | Number of laws compared. |
| sentences | integer | Sentences on AI. |
| note | string | The rule by which a sentence gets this answer. |

## Rows

All 8 rows.

| row_key | group | outcome | laws | sentences | note |
| --- | --- | --- | --- | --- | --- |
| law\|In the first version | Sentences in the laws | In the first version | 341 | 1316 | Word for word, apart from case, punctuation and section numbers. |
| law\|Changed from an earlier version | Sentences in the laws | Changed from an earlier version | 341 | 796 | At least half of its groups of three words stood in one sentence of an earlier version. |
| law\|New in a later version | Sentences in the laws | New in a later version | 341 | 1122 | Less than half of it stood in any earlier version. |
| law\|From an older law | Sentences in the laws | From an older law | 341 | 74 | An older law of the same place that this site holds already has it. |
| law\|Cannot be told | Sentences in the laws | Cannot be told | 341 | 96 | The section changes an old law, and the saved text does not show which words are struck. |
| first\|Still in the law | Sentences in the first versions | Still in the law | 285 | 1373 | Word for word, also inside a longer sentence. |
| first\|Still there with changes | Sentences in the first versions | Still there with changes | 285 | 531 | At least half alike to a sentence of the law. |
| first\|Gone | Sentences in the first versions | Gone | 285 | 868 | Less than half alike to any sentence of the law. |
