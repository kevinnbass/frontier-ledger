# Two House votes in December 2026, by party

Table `chip-votes-of-the-house` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One party and one pair of votes: the defense bill on December 16 and the chip bill on December 21, 2026.

Note: Not voting is no position.

- Rows: 12
- CSV: [chip-votes-of-the-house.csv](chip-votes-of-the-house.csv)
- Key: `group_id`
- Shown on the site at: `#/analysis/chip-bill-words-and-votes`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| group_id | id | Party and the two votes. |
| party | string | Party in the House Clerk’s record. |
| vote_dec16 | string | Vote on H.R. 11244, the yearly defense bill, on Dec. 16, 2026: yes, no or not voting. |
| vote_dec21 | string | Vote on S. 6088, the chip export bill, on Dec. 21, 2026: yes, no or not voting. |
| members | integer | Members in this group. |
| signers | integer | Of these, members who had sponsored or cosponsored one of three earlier chip bills: H.R. 3447, H.R. 6875 or H.R. 8170. |

## Rows

All 12 rows.

| group_id | party | vote_dec16 | vote_dec21 | members | signers |
| --- | --- | --- | --- | --- | --- |
| democrat-no-yes | Democrat | no | yes | 159 | 23 |
| republican-yes-yes | Republican | yes | yes | 156 | 41 |
| republican-yes-not-voting | Republican | yes | not voting | 44 | 11 |
| democrat-no-not-voting | Democrat | no | not voting | 42 | 3 |
| republican-no-yes | Republican | no | yes | 10 | 2 |
| democrat-not-voting-not-voting | Democrat | not voting | not voting | 5 | 1 |
| republican-no-not-voting | Republican | no | not voting | 5 | 0 |
| democrat-not-voting-yes | Democrat | not voting | yes | 3 | 0 |
| democrat-yes-yes | Democrat | yes | yes | 3 | 0 |
| republican-not-voting-not-voting | Republican | not voting | not voting | 3 | 1 |
| democrat-yes-not-voting | Democrat | yes | not voting | 1 | 1 |
| independent-yes-not-voting | Independent | yes | not voting | 1 | 0 |
