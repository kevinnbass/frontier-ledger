# Anthropic in California

Table `posted-california` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One California filing or state gift: registration, quarterly report, payment to the lobbying firm or gift.

Note: The payments to the lobbying firm cover every California issue the firm worked on, not only the bills named.

- Rows: 15
- CSV: [posted-california.csv](posted-california.csv)
- Key: `row`
- Shown on the site at: no page of its own (a study table used inside analysis pages)
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| set | id | Key of the set of cards posted on X that this row belongs to (one person per set); several keys are joined by a comma and a space. |
| row | id | Identifier of the row in the state research table. |
| kind | string | Kind of row: registration, report, payment to firm (Anthropic's payment to its California lobbying firm, covering every issue the firm worked on) or state gift. |
| date | date | Date of the filing or gift. |
| period | string | Period the filing covers. |
| amount_usd | usd | Amount on the filing or gift as filed. |
| payee | string | Who was paid or received the gift, as filed. |
| filing | id | California filing number. |
| form | string | California form, such as F602 or F635. |
| covers | string | Dates the filing covers, as printed. |
| origin | string | The research file, and line where given, from which the site read this row (a path in the research record, not an address on this site). |

## Rows

All 15 rows.

| set | row | kind | date | period | amount_usd | payee | filing | form | covers | origin |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| wiener | SG106 | registration | 2025-01-07 | 2025-2026 |  |  | 3003751 | F602 |  | research/state_government.csv:113 (SG106) |
| wiener | SG361 | state gift | 2023-10-05 |  | 1000.00 | Re-Elect Scott Wiener for State Senate 2024 |  |  |  | research/state_government.csv:387 (SG361) |
| wiener | SG386 | report | 2024-10-30 | 2024-Q3 |  |  | 2977335 | F645 | 7/1/2024 to 9/30/2024 | research/state_government.csv:412 (SG386) |
| wiener | SG387 | report | 2025-07-29 | 2025-Q2 |  |  | 3065514 | F635 | 4/1/2025 to 6/30/2025 | research/state_government.csv:424 (SG387) |
| wiener | SG388 | report | 2025-04-28 | 2025-Q1 |  |  | 3038933 | F635 | 1/1/2025 to 3/31/2025 | research/state_government.csv:436 (SG388) |
| wiener | SG389 | report | 2026-04-30 | 2026-Q1 |  |  | 3145971 | F635 | 1/1/2026 to 3/31/2026 | research/state_government.csv:448 (SG389) |
| wiener | SG390 | report | 2025-10-30 | 2025-Q3 |  |  | 3090417 | F635 | 7/1/2025 to 9/30/2025 | research/state_government.csv:460 (SG390) |
| wiener | SG391 | report | 2026-01-30 | 2025-Q4 |  |  | 3110194 | F635 | 10/1/2025 to 12/31/2025 | research/state_government.csv:472 (SG391) |
| wiener | SG392 | report | 2026-07-30 | 2026-Q2 |  |  | 3177089 | F635 | 4/1/2026 to 6/30/2026 | research/state_government.csv:484 (SG392) |
| wiener | SG794 | payment to firm | 2025-07-29 |  | 37500.00 | Niemela, Pappas and Associates | 3065514 | F635P3B |  | research/state_government.csv:908 (SG794) |
| wiener | SG795 | payment to firm | 2025-10-30 |  | 37500.00 | Niemela, Pappas and Associates | 3090417 | F635P3B |  | research/state_government.csv:920 (SG795) |
| wiener | SG797 | payment to firm | 2025-04-28 |  | 25000.00 | Niemela, Pappas and Associates | 3038933 | F635P3B |  | research/state_government.csv:944 (SG797) |
| wiener | SG799 | payment to firm | 2026-04-30 |  | 37500.00 | Niemela, Pappas and Associates | 3145971 | F635P3B |  | research/state_government.csv:968 (SG799) |
| wiener | SG801 | payment to firm | 2026-07-30 |  | 42500.00 | Niemela, Pappas and Associates | 3177089 | F635P3B |  | research/state_government.csv:992 (SG801) |
| wiener | SG802 | payment to firm | 2026-01-30 |  | 37500.00 | Niemela, Pappas and Associates | 3110194 | F635P3B |  | research/state_government.csv:1004 (SG802) |
