# Anthropic’s share classes

Table `anthropic-share-classes` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One class of common stock after the offering and concurrent private placement without the underwriters’ option.

Note: Voting percentages refer to matters submitted to stockholders generally. Class A is a cap, Class F is fixed, Class N has a legal exception. Blank votes_pct for T and E means no general percentage is given.

- Rows: 5
- CSV: [anthropic-share-classes.csv](anthropic-share-classes.csv)
- Key: `class`
- Shown on the site at: `#/analysis/anthropic-shares-and-votes`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| class | id | Class of common stock in the prospectus. |
| shares_after_offering | integer | Outstanding shares after the offering and private placement without the underwriters’ option. By the closing, announced on Nov. 20, 2026, the underwriters had bought all 147,000,000 optional shares. That makes 7,730,103,996 Class A shares and 13,366,642,276 shares in all, with 57.8% in Class A and 42.2% in Class N. |
| shares_as_printed | string | Same share count with thousands separators retained for the display. |
| votes_pct | number | Percentage of general voting power. A is a maximum and F is fixed. N has zero except as required by law. T and E have no general percentage stated. |
| voting_terms | string | Brief rule for the class, including separate or conditional voting rights. |
| prospectus_date | date | Date of the prospectus cited in the published ownership study. |
| share_fact | id | Record identifier for the share count in the source facts table. |
| vote_fact | id | Record identifier for the class voting rule in the source facts table. |
| record | url | Published facts table containing the share and vote records for this class. |

## Rows

All 5 rows.

| class | shares_after_offering | shares_as_printed | votes_pct | voting_terms | prospectus_date | share_fact | vote_fact | record |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Class A | 7583103996 | 7,583,103,996 | 49.9 | Up to 49.9% | 2026-11-18 | P-count-A | P-A-cap | https://github.com/kevinnbass/chip-rules-record/blob/42f3f7aca3ee031466617e366dd01f42802458bf/figures/who_holds_the_votes_at_anthropic_beside_the_shares/record/facts.tsv |
| Class F | 1 | 1 | 50.1 | Fixed at 50.1% | 2026-11-18 | P-count-F | P-fifty-whole | https://github.com/kevinnbass/chip-rules-record/blob/42f3f7aca3ee031466617e366dd01f42802458bf/figures/who_holds_the_votes_at_anthropic_beside_the_shares/record/facts.tsv |
| Class N | 5636538278 | 5,636,538,278 | 0 | No vote unless required by law | 2026-11-18 | P-count-N | P-N-novote | https://github.com/kevinnbass/chip-rules-record/blob/42f3f7aca3ee031466617e366dd01f42802458bf/figures/who_holds_the_votes_at_anthropic_beside_the_shares/record/facts.tsv |
| Class T | 1 | 1 |  | Separate vote on Class T directors | 2026-11-18 | P-count-T | P-T-elect | https://github.com/kevinnbass/chip-rules-record/blob/42f3f7aca3ee031466617e366dd01f42802458bf/figures/who_holds_the_votes_at_anthropic_beside_the_shares/record/facts.tsv |
| Class E | 0 | 0 |  | Limited matters only | 2026-11-18 | P-count-E | P-matters | https://github.com/kevinnbass/chip-rules-record/blob/42f3f7aca3ee031466617e366dd01f42802458bf/figures/who_holds_the_votes_at_anthropic_beside_the_shares/record/facts.tsv |
