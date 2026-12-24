# Those lawsuits by subject

Table `ai-company-lawsuit-subjects` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One subject of these lawsuits.

Note: OpenAI plus Anthropic minus both gives suits.

- Rows: 20
- CSV: [ai-company-lawsuit-subjects.csv](ai-company-lawsuit-subjects.csv)
- Key: `subject_id`
- Shown on the site at: `#/analysis/lawsuits-against-openai-and-anthropic`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| subject_id | id | Short key of the subject. |
| subject | string | The subject in plain words. |
| codes | string | The court’s codes for the subject. |
| suits | integer | Suits with this subject. |
| against_openai | integer | Suits that name OpenAI. |
| against_anthropic | integer | Suits that name Anthropic. |
| against_both | integer | Suits that name both companies. |
| closed | integer | Suits with a closing day. |
| first_filed | date | Day of the first such suit. |
| last_filed | date | Day of the newest such suit. |

## Rows

All 20 rows.

| subject_id | subject | codes | suits | against_openai | against_anthropic | against_both | closed | first_filed | last_filed |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| copyright | Copyright | 820 | 41 | 28 | 17 | 4 | 7 | 2023-06-28 | 2026-06-24 |
| personal-injury | Personal injury | 360, 365 | 15 | 14 | 1 | 0 | 3 | 2024-08-02 | 2026-05-13 |
| civil-rights | Civil rights | 440 | 12 | 12 | 2 | 2 | 6 | 2024-12-26 | 2026-11-05 |
| other-laws | Other laws | 890 | 10 | 8 | 2 | 0 | 4 | 2023-09-05 | 2026-06-14 |
| racketeering | Racketeering | 470 | 9 | 8 | 3 | 2 | 4 | 2023-06-01 | 2026-06-18 |
| trade-secrets | Trade secrets | 880 | 6 | 6 | 1 | 1 | 1 | 2025-09-24 | 2026-07-10 |
| contracts | Contracts | 190 | 5 | 5 | 0 | 0 | 1 | 2022-11-03 | 2026-03-04 |
| disability-rights | Disability rights | 446 | 4 | 3 | 2 | 1 | 0 | 2025-09-18 | 2026-07-03 |
| patents | Patents | 830 | 4 | 4 | 1 | 1 | 2 | 2025-03-12 | 2026-01-22 |
| trademarks | Trademarks | 840 | 4 | 3 | 1 | 0 | 1 | 2023-02-21 | 2025-11-19 |
| fraud | Fraud | 370 | 3 | 3 | 0 | 0 | 3 | 2023-06-28 | 2025-05-27 |
| property-damage | Property damage | 380 | 2 | 2 | 0 | 0 | 1 | 2025-07-03 | 2026-10-13 |
| antitrust | Antitrust | 410 | 1 | 1 | 0 | 0 | 0 | 2025-08-25 | 2025-08-25 |
| commerce-rules | Commerce rules | 450 | 1 | 1 | 0 | 0 | 0 | 2025-11-20 | 2025-11-20 |
| libel-and-slander | Libel and slander | 320 | 1 | 1 | 0 | 0 | 1 | 2023-07-14 | 2023-07-14 |
| orders-to-officials | Orders to officials | 540 | 1 | 1 | 0 | 0 | 0 | 2026-06-01 | 2026-06-01 |
| prisoners-civil-rights | Prisoners’ civil rights | 550 | 1 | 1 | 0 | 0 | 1 | 2026-01-28 | 2026-01-28 |
| securities | Securities | 850 | 1 | 1 | 1 | 1 | 0 | 2026-06-08 | 2026-06-08 |
| telephone-consumer-rules | Telephone consumer rules | 485 | 1 | 1 | 0 | 0 | 0 | 2025-12-29 | 2025-12-29 |
| not-given | Not given |  | 4 | 3 | 1 | 0 | 0 | 2026-01-02 | 2026-06-17 |
