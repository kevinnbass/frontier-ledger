# Anthropic’s ownership table

Table `anthropic-holders` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One row of the prospectus ownership table, including separate proxy, total and group rows.

Note: Use row_kind = holder for individual holders. The other rows overlap. The voting column covers Class A and F only. A dash is as printed, an asterisk means less than 1%, and blank share counts reproduce dashes.

- Rows: 17
- CSV: [anthropic-holders.csv](anthropic-holders.csv)
- Key: `row_no`
- Shown on the site at: `#/analysis/anthropic-shares-and-votes`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| row_no | id | Row number in the source table, left padded to two digits. |
| name | string | Name, group or total label as printed in the prospectus table. |
| row_kind | string | Holder, proxy shares, holder and proxies together, or the combined group of officers and directors. Only holder rows count as holders. |
| section | string | Section of the original table containing the row. |
| shares_by_class | string | Printed share counts after the offering followed by class letters. Multiple classes use a slash. A dash means no count printed. |
| class_a_shares_after | integer | Beneficial Class A shares after the offering. A blank means the prospectus printed a dash. |
| class_a_pct_after | string | Printed percent of Class A after the offering. An asterisk is less than 1%. A dash is a dash in the filing. |
| class_f_shares_after | integer | Class F share count after the offering. A blank means the prospectus printed a dash. |
| class_t_shares_after | integer | Class T share count after the offering. A blank means the prospectus printed a dash. |
| votes_pct_after | string | Printed share of general voting power after the offering, counting Class A and F. An asterisk is less than 1%. The Trust’s dash reflects exclusion of Class T. |
| class_a_offered | integer | Class A shares offered by the holder. A blank means a dash. Totals and groups repeat shares offered by holders. |
| class_a_shares_before | integer | Beneficial Class A shares before the offering. A blank means the prospectus printed a dash. |
| class_a_pct_before | string | Printed percent of Class A before the offering. An asterisk is less than 1%. A dash is as printed. |
| votes_pct_before | string | Printed percent of general voting power before the offering. An asterisk is less than 1%. A dash is as printed. |
| as_of | date | Beneficial ownership date used for the table adjusted for the offering. |
| note_marks | string | Footnote symbols as printed. A blank means no symbol on this row. |
| record | url | This row in the public transcription of the prospectus table at the cited revision. |
| notes | url | Published notes on beneficial ownership, proxies and voting rights, indexed by the original marks. |

## Rows

All 17 rows.

| row_no | name | row_kind | section | shares_by_class | class_a_shares_after | class_a_pct_after | class_f_shares_after | class_t_shares_after | votes_pct_after | class_a_offered | class_a_shares_before | class_a_pct_before | votes_pct_before | as_of | note_marks | record | notes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 01 | Dario Amodei | holder | named executive officers and directors | 237,259,602 A | 237259602 | 3.1% |  |  | 1.6% | 3378378 | 240637980 | 3.6% | 3.6% | 2026-09-30 | (1) †† | https://github.com/kevinnbass/chip-rules-record/blob/42f3f7aca3ee031466617e366dd01f42802458bf/figures/anthropic_holders_votes_beside_shares/record/ownership_rows.tsv#L2 | https://github.com/kevinnbass/chip-rules-record/blob/42f3f7aca3ee031466617e366dd01f42802458bf/figures/anthropic_holders_votes_beside_shares/record/ownership_notes.tsv |
| 02 | Shares subject to voting proxies | proxy shares | named executive officers and directors | 4,621,120 A | 4621120 | * |  |  | * |  | 4621120 | * | * | 2026-09-30 | (2) | https://github.com/kevinnbass/chip-rules-record/blob/42f3f7aca3ee031466617e366dd01f42802458bf/figures/anthropic_holders_votes_beside_shares/record/ownership_rows.tsv#L3 | https://github.com/kevinnbass/chip-rules-record/blob/42f3f7aca3ee031466617e366dd01f42802458bf/figures/anthropic_holders_votes_beside_shares/record/ownership_notes.tsv |
| 03 | Total | holder and proxies | named executive officers and directors | 241,880,722 A | 241880722 | 3.2% |  |  | 1.6% | 3378378 | 245259100 | 3.7% | 3.7% | 2026-09-30 |  | https://github.com/kevinnbass/chip-rules-record/blob/42f3f7aca3ee031466617e366dd01f42802458bf/figures/anthropic_holders_votes_beside_shares/record/ownership_rows.tsv#L4 | https://github.com/kevinnbass/chip-rules-record/blob/42f3f7aca3ee031466617e366dd01f42802458bf/figures/anthropic_holders_votes_beside_shares/record/ownership_notes.tsv |
| 04 | Daniela Amodei | holder | named executive officers and directors | 238,030,562 A | 238030562 | 3.1% |  |  | 1.6% | 3378378 | 241408940 | 3.6% | 3.6% | 2026-09-30 | (3) †† | https://github.com/kevinnbass/chip-rules-record/blob/42f3f7aca3ee031466617e366dd01f42802458bf/figures/anthropic_holders_votes_beside_shares/record/ownership_rows.tsv#L5 | https://github.com/kevinnbass/chip-rules-record/blob/42f3f7aca3ee031466617e366dd01f42802458bf/figures/anthropic_holders_votes_beside_shares/record/ownership_notes.tsv |
| 05 | Krishna Rao | holder | named executive officers and directors | 9,497,900 A | 9497900 | * |  |  | * |  | 9497900 | * | * | 2026-09-30 | (4) | https://github.com/kevinnbass/chip-rules-record/blob/42f3f7aca3ee031466617e366dd01f42802458bf/figures/anthropic_holders_votes_beside_shares/record/ownership_rows.tsv#L6 | https://github.com/kevinnbass/chip-rules-record/blob/42f3f7aca3ee031466617e366dd01f42802458bf/figures/anthropic_holders_votes_beside_shares/record/ownership_notes.tsv |
| 06 | Reed Hastings | holder | named executive officers and directors | 9,410 A | 9410 | * |  |  | * |  | 9410 | * | * | 2026-09-30 | (5) | https://github.com/kevinnbass/chip-rules-record/blob/42f3f7aca3ee031466617e366dd01f42802458bf/figures/anthropic_holders_votes_beside_shares/record/ownership_rows.tsv#L7 | https://github.com/kevinnbass/chip-rules-record/blob/42f3f7aca3ee031466617e366dd01f42802458bf/figures/anthropic_holders_votes_beside_shares/record/ownership_notes.tsv |
| 07 | Christopher Liddell | holder | named executive officers and directors | 9,410 A | 9410 | * |  |  | * |  | 9410 | * | * | 2026-09-30 | (6) | https://github.com/kevinnbass/chip-rules-record/blob/42f3f7aca3ee031466617e366dd01f42802458bf/figures/anthropic_holders_votes_beside_shares/record/ownership_rows.tsv#L8 | https://github.com/kevinnbass/chip-rules-record/blob/42f3f7aca3ee031466617e366dd01f42802458bf/figures/anthropic_holders_votes_beside_shares/record/ownership_notes.tsv |
| 08 | Vas Narasimhan | holder | named executive officers and directors | 176,050 A | 176050 | * |  |  | * |  | 176050 | * | * | 2026-09-30 | (7) | https://github.com/kevinnbass/chip-rules-record/blob/42f3f7aca3ee031466617e366dd01f42802458bf/figures/anthropic_holders_votes_beside_shares/record/ownership_rows.tsv#L9 | https://github.com/kevinnbass/chip-rules-record/blob/42f3f7aca3ee031466617e366dd01f42802458bf/figures/anthropic_holders_votes_beside_shares/record/ownership_notes.tsv |
| 09 | Yasmin Razavi | holder | named executive officers and directors | — |  | — |  |  | — |  |  | — | — | 2026-09-30 | (8) | https://github.com/kevinnbass/chip-rules-record/blob/42f3f7aca3ee031466617e366dd01f42802458bf/figures/anthropic_holders_votes_beside_shares/record/ownership_rows.tsv#L10 | https://github.com/kevinnbass/chip-rules-record/blob/42f3f7aca3ee031466617e366dd01f42802458bf/figures/anthropic_holders_votes_beside_shares/record/ownership_notes.tsv |
| 10 | All executive officers and directors as a group (7 persons) | group | named executive officers and directors | 489,604,054 A | 489604054 | 6.4% |  |  | 3.2% | 6756756 | 496360810 | 7.5% | 7.5% | 2026-09-30 | (9) | https://github.com/kevinnbass/chip-rules-record/blob/42f3f7aca3ee031466617e366dd01f42802458bf/figures/anthropic_holders_votes_beside_shares/record/ownership_rows.tsv#L11 | https://github.com/kevinnbass/chip-rules-record/blob/42f3f7aca3ee031466617e366dd01f42802458bf/figures/anthropic_holders_votes_beside_shares/record/ownership_notes.tsv |
| 11 | Long-Term Benefit Trust | holder | greater than 5% stockholders | 1 T |  | — |  | 1 | — |  |  | — | — | 2026-09-30 | (10) | https://github.com/kevinnbass/chip-rules-record/blob/42f3f7aca3ee031466617e366dd01f42802458bf/figures/anthropic_holders_votes_beside_shares/record/ownership_rows.tsv#L12 | https://github.com/kevinnbass/chip-rules-record/blob/42f3f7aca3ee031466617e366dd01f42802458bf/figures/anthropic_holders_votes_beside_shares/record/ownership_notes.tsv |
| 12 | Founder LLC | holder | greater than 5% stockholders | 1 F |  | — | 1 |  | 50.1% |  |  | — | — | 2026-09-30 | (11)†† | https://github.com/kevinnbass/chip-rules-record/blob/42f3f7aca3ee031466617e366dd01f42802458bf/figures/anthropic_holders_votes_beside_shares/record/ownership_rows.tsv#L13 | https://github.com/kevinnbass/chip-rules-record/blob/42f3f7aca3ee031466617e366dd01f42802458bf/figures/anthropic_holders_votes_beside_shares/record/ownership_notes.tsv |
| 13 | Tom Brown | holder | other selling stockholders | 240,794,662 A | 240794662 | 3.2% |  |  | 1.6% | 3378378 | 244173040 | 3.7% | 3.7% | 2026-09-30 | (12)†† | https://github.com/kevinnbass/chip-rules-record/blob/42f3f7aca3ee031466617e366dd01f42802458bf/figures/anthropic_holders_votes_beside_shares/record/ownership_rows.tsv#L14 | https://github.com/kevinnbass/chip-rules-record/blob/42f3f7aca3ee031466617e366dd01f42802458bf/figures/anthropic_holders_votes_beside_shares/record/ownership_notes.tsv |
| 14 | Jack Clark | holder | other selling stockholders | 238,893,462 A | 238893462 | 3.1% |  |  | 1.6% | 3378378 | 242271840 | 3.7% | 3.7% | 2026-09-30 | (13)†† | https://github.com/kevinnbass/chip-rules-record/blob/42f3f7aca3ee031466617e366dd01f42802458bf/figures/anthropic_holders_votes_beside_shares/record/ownership_rows.tsv#L15 | https://github.com/kevinnbass/chip-rules-record/blob/42f3f7aca3ee031466617e366dd01f42802458bf/figures/anthropic_holders_votes_beside_shares/record/ownership_notes.tsv |
| 15 | Jared Kaplan | holder | other selling stockholders | 238,972,792 A | 238972792 | 3.2% |  |  | 1.6% | 3378378 | 242351170 | 3.7% | 3.7% | 2026-09-30 | (14)†† | https://github.com/kevinnbass/chip-rules-record/blob/42f3f7aca3ee031466617e366dd01f42802458bf/figures/anthropic_holders_votes_beside_shares/record/ownership_rows.tsv#L16 | https://github.com/kevinnbass/chip-rules-record/blob/42f3f7aca3ee031466617e366dd01f42802458bf/figures/anthropic_holders_votes_beside_shares/record/ownership_notes.tsv |
| 16 | Sam McCandlish | holder | other selling stockholders | 240,005,472 A | 240005472 | 3.2% |  |  | 1.6% | 3378378 | 243383850 | 3.7% | 3.7% | 2026-09-30 | (15)†† | https://github.com/kevinnbass/chip-rules-record/blob/42f3f7aca3ee031466617e366dd01f42802458bf/figures/anthropic_holders_votes_beside_shares/record/ownership_rows.tsv#L17 | https://github.com/kevinnbass/chip-rules-record/blob/42f3f7aca3ee031466617e366dd01f42802458bf/figures/anthropic_holders_votes_beside_shares/record/ownership_notes.tsv |
| 17 | Christopher Olah | holder | other selling stockholders | 239,504,042 A | 239504042 | 3.2% |  |  | 1.6% | 3378378 | 242882420 | 3.7% | 3.7% | 2026-09-30 | (16)†† | https://github.com/kevinnbass/chip-rules-record/blob/42f3f7aca3ee031466617e366dd01f42802458bf/figures/anthropic_holders_votes_beside_shares/record/ownership_rows.tsv#L18 | https://github.com/kevinnbass/chip-rules-record/blob/42f3f7aca3ee031466617e366dd01f42802458bf/figures/anthropic_holders_votes_beside_shares/record/ownership_notes.tsv |
