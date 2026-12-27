# Letters of state lawmakers

Table `state-lawmaker-letters-on-ai` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One letter to Congress on AI signed by lawmakers of many states.

Note: Do not add the signers: many signed more than one letter.

- Rows: 3
- CSV: [state-lawmaker-letters-on-ai.csv](state-lawmaker-letters-on-ai.csv)
- Key: `letter_id`
- Shown on the site at: `#/analysis/states-that-ask-congress-on-ai`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| letter_id | id | Short key of the letter. |
| date | date | Day of the letter or of its release. |
| signers | integer | State lawmakers who signed. |
| states | integer | States the signers come from. |
| count_from | string | Where the two counts come from. |
| what | string | The request in a few words of this site. |
| quote | string | Words of the letter or release the row rests on. |
| organizer | string | Group that published the letter. |
| source_url | url | Address of the letter or release. |
| source_sha256 | string | Checksum of the saved copy. |

## Rows

All 3 rows.

| letter_id | date | signers | states | count_from | what | quote | organizer | source_url | source_sha256 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| lawmakers-2026 | 2026-06-16 | 203 | 42 | names on the letter | Asks Congress to reject a three-year halt to some state AI laws in a draft bill, the Great American AI Act. | we respectfully urge you to reject GAAIA’s preemption proposal overriding state AI legislation | Americans for Responsible Innovation | https://ari.us/wp-content/uploads/2026/06/State-Lawmakers-Letter_-GAAIA-State-AI-Law-Preemption-6-16-26.pdf | cb731e6edd81d07d7916d88c2a356c13857c58a7a41097ed7c5df32e1d672b5d |
| lawmakers-2025-defense | 2025-11-24 | 300 | 44 | names on the letter | Asks Congress to keep any halt to state AI laws out of the yearly defense bill. | We respectfully urge you to reject any provision that overrides state and local AI legislation in this year’s NDAA | Americans for Responsible Innovation | https://ari.us/wp-content/uploads/2025/11/NDAA-State-Policymaker-Coalition-Letter-11-23-25-Oppose-AI-Preemption.pdf | 80320effa52bb9c9eed55aa6ca95165714af65f16c82df0111a827262f8d4abe |
| lawmakers-2025-budget | 2025-06-03 | 260 | 50 | the organizer’s release | Asks Congress to drop a ten-year halt to state AI laws from the budget bill. | a bipartisan coalition of 260 state lawmakers urged Congress to oppose a ten-year moratorium on state AI laws | Americans for Responsible Innovation | https://ari.us/state-lawmakers-urge-congress-to-drop-ai-law-preemption/ | 6684d7b99f7c597e3bf59b193a91b67d6a865a67010aef777b0ad35800beda8b |
