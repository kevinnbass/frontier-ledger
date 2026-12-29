# How long printed records of hearings take

Table `ai-hearing-record-pace` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One group of hearings from 2023 through 2025, in all or in one chamber, with the time to the printed record.

Note: Days end when the Publishing Office took the record in, not when it was printed. Groups overlap: the first two rows hold the others. The Joint Economic Committee is in the first two only.

- Rows: 6
- CSV: [ai-hearing-record-pace.csv](ai-hearing-record-pace.csv)
- Key: `group`
- Shown on the site at: `#/analysis/what-is-missing-from-ai-hearing-records`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| group | id | ai or other, for all committees together, then for House and Senate committees apart. |
| label | string | The group in words. |
| hearings | integer | Hearings held from 2023 through 2025. |
| printed_within_year | integer | Of these, in the Publishing Office’s collection within 365 days. |
| percent_within_year | number | That share in percent. |
| printed_by_now | integer | In the collection by December 26, 2026. |
| half_printed_after_days | integer | Days after which half of all hearings in the group were in the collection. Hearings without a record count as still waiting. |
| at_committee_rates | string | AI hearings that would have been in within a year if each committee had handled them at the pace of its other hearings. Blank for the other rows. |
| first_day | date | Day of the first hearing. |
| last_day | date | Day of the last hearing. |

## Rows

All 6 rows.

| group | label | hearings | printed_within_year | percent_within_year | printed_by_now | half_printed_after_days | at_committee_rates | first_day | last_day |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| ai | Hearings on AI or chips | 107 | 63 | 58.9 | 93 | 309 | 56 | 2023-03-08 | 2025-12-18 |
| other | All other hearings of the same committees | 1963 | 1117 | 56.9 | 1751 | 304 |  | 2023-01-24 | 2025-12-18 |
| house-ai | House: on AI or chips | 62 | 38 | 61.3 | 51 | 274 |  | 2023-03-08 | 2025-12-18 |
| house-other | House: all others | 1299 | 857 | 66.0 | 1155 | 254 |  | 2023-01-31 | 2025-12-18 |
| senate-ai | Senate: on AI or chips | 43 | 23 | 53.5 | 40 | 342 |  | 2023-03-08 | 2025-12-02 |
| senate-other | Senate: all others | 651 | 250 | 38.4 | 583 | 533 |  | 2023-01-24 | 2025-12-17 |
