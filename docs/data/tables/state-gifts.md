# State entries

Table `state-gifts` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One state-level entry: a company, individual or Texas PAC gift.

Note: State money, grant records, announcements and spending can overlap. Do not add across tables.

- Rows: 576
- CSV: [state-gifts.csv](state-gifts.csv)
- Key: `row`
- Shown on the site at: no page of its own (a study table used inside analysis pages)
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| organization_id | organizations | organization_id | 19 | 0 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| date | date | Date of the state-level entry as filed. |
| source | string | Who gave: Individuals, Company, or Texas PAC. Since Dec. 29, 2026 the table holds four gifts, $1,135,000 in all, that GOPAC reports in 2026 from a giver named Anthropic at an address in Tallahassee, Fla. The other national groups list the company in San Francisco. Not in it: $75,000 of Sept. 28, 2026, that ActBlue took in from Anthropic. Its report does not name the final receiver. |
| category | string | Kind of state money: state politics, ballot measures, or Section 527. |
| recipient | string | The recipient as filed. |
| amount_usd | usd | Amount of the entry as filed; the giver's money, by source. |
| organization_id | id | Organization key of the recipient, where the site has one. |
| giver_as_filed | string | The individual giver's name as filed. |
| employer_as_filed | string | The individual giver's employer as filed. |
| register | string | Two-letter code of the state register the entry is from. |
| governor_campaign | boolean | Whether the recipient is a governor's campaign. |
| company_to_own_pac | string | State of a transfer from the company to its own PAC, where the entry is one. |
| office | string | The office sought by the recipient, where given. |
| election | string | The election as filed. |
| detail | url | Address of the source detail for the entry. |
| row | url | Address of the entry's row in the study's state_lines table. For an added entry, the official register's address with the entry's number, or for Florida the payee and date, after the # sign. |
| added | string | Why this site added the entry on Dec. 23, 2026, from the official register. Blank for the study's own entries. |

## Rows

First 20 of 576 rows. The whole table is the CSV.

| date | source | category | recipient | amount_usd | organization_id | giver_as_filed | employer_as_filed | register | governor_campaign | company_to_own_pac | office | election | detail | row | added |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 2026-02-03 | Individuals | State politics | Jonathan Kreiss-Tomkins | 32000.00 |  | Lin, Tao  | Anthropic | AK | true |  |  | 2026 - State Primary | https://github.com/kevinnbass/anthropic-political-money-and-network/blob/d0b0a88362048bfe745facd6e3ddde09b616a275/data/inputs/congress/research/money-trace-20261126/donor_state.tsv#L2 | https://github.com/kevinnbass/anthropic-political-money-and-network/blob/d0b0a88362048bfe745facd6e3ddde09b616a275/tables/state_lines.tsv#L2 |  |
| 2026-02-04 | Individuals | State politics | Jonathan Kreiss-Tomkins | 70000.00 |  | Ziegler, Daniel | Anthropic PBC | AK | true |  |  | 2026 - State Primary | https://github.com/kevinnbass/anthropic-political-money-and-network/blob/d0b0a88362048bfe745facd6e3ddde09b616a275/data/inputs/congress/research/money-trace-20261126/donor_state.tsv#L3 | https://github.com/kevinnbass/anthropic-political-money-and-network/blob/d0b0a88362048bfe745facd6e3ddde09b616a275/tables/state_lines.tsv#L3 |  |
| 2026-02-04 | Individuals | State politics | Jonathan Kreiss-Tomkins | 50000.00 |  | Bills, Steven | Anthropic | AK | true |  |  | 2026 - State Primary | https://github.com/kevinnbass/anthropic-political-money-and-network/blob/d0b0a88362048bfe745facd6e3ddde09b616a275/data/inputs/congress/research/money-trace-20261126/donor_state.tsv#L4 | https://github.com/kevinnbass/anthropic-political-money-and-network/blob/d0b0a88362048bfe745facd6e3ddde09b616a275/tables/state_lines.tsv#L4 |  |
| 2026-02-04 | Individuals | State politics | Jonathan Kreiss-Tomkins | 50000.00 |  | Hubinger, Evan | Anthropic | AK | true |  |  | 2026 - State Primary | https://github.com/kevinnbass/anthropic-political-money-and-network/blob/d0b0a88362048bfe745facd6e3ddde09b616a275/data/inputs/congress/research/money-trace-20261126/donor_state.tsv#L5 | https://github.com/kevinnbass/anthropic-political-money-and-network/blob/d0b0a88362048bfe745facd6e3ddde09b616a275/tables/state_lines.tsv#L5 |  |
| 2026-03-27 | Individuals | State politics | Jonathan Kreiss-Tomkins | 70000.00 |  | Leike, Jan | Anthropic | AK | true |  |  | 2026 - State Primary | https://github.com/kevinnbass/anthropic-political-money-and-network/blob/d0b0a88362048bfe745facd6e3ddde09b616a275/data/inputs/congress/research/money-trace-20261126/donor_state.tsv#L6 | https://github.com/kevinnbass/anthropic-political-money-and-network/blob/d0b0a88362048bfe745facd6e3ddde09b616a275/tables/state_lines.tsv#L6 |  |
| 2026-05-07 | Individuals | State politics | Jonathan Kreiss-Tomkins | 100000.00 |  | Thomas, Drake | Anthropic | AK | true |  |  | 2026 - State Primary | https://github.com/kevinnbass/anthropic-political-money-and-network/blob/d0b0a88362048bfe745facd6e3ddde09b616a275/data/inputs/congress/research/money-trace-20261126/donor_state.tsv#L7 | https://github.com/kevinnbass/anthropic-political-money-and-network/blob/d0b0a88362048bfe745facd6e3ddde09b616a275/tables/state_lines.tsv#L7 |  |
| 2025-06-03 | Individuals | Ballot measures | CALIFORNIANS FOR RESPONSIBLE ARTIFICIAL INTELLIGENCE, SPONSORED BY ENCODE AI CORPORATION | 9800.00 |  | HUBINGER, EVAN | ANTHROPIC | CA | false |  |  |  | https://github.com/kevinnbass/anthropic-political-money-and-network/blob/d0b0a88362048bfe745facd6e3ddde09b616a275/data/inputs/congress/research/money-trace-20261126/donor_state.tsv#L8 | https://github.com/kevinnbass/anthropic-political-money-and-network/blob/d0b0a88362048bfe745facd6e3ddde09b616a275/tables/state_lines.tsv#L8 |  |
| 2025-05-11 | Individuals | State politics | Michael Tubbs for Lieutenant Governor 2026 | 500.00 |  | Lewenstein, Joel | Anthropic | CA | false |  |  |  | https://github.com/kevinnbass/anthropic-political-money-and-network/blob/d0b0a88362048bfe745facd6e3ddde09b616a275/data/inputs/congress/research/money-trace-20261126/donor_state.tsv#L9 | https://github.com/kevinnbass/anthropic-political-money-and-network/blob/d0b0a88362048bfe745facd6e3ddde09b616a275/tables/state_lines.tsv#L9 |  |
| 2025-09-30 | Individuals | Ballot measures | Yes on 50, The Election Rigging Response Act, Governor Newsom?s Ballot Measure Committee | 100.00 |  | Harley, Sarah | Anthropic | CA | false |  |  |  | https://github.com/kevinnbass/anthropic-political-money-and-network/blob/d0b0a88362048bfe745facd6e3ddde09b616a275/data/inputs/congress/research/money-trace-20261126/donor_state.tsv#L14 | https://github.com/kevinnbass/anthropic-political-money-and-network/blob/d0b0a88362048bfe745facd6e3ddde09b616a275/tables/state_lines.tsv#L10 |  |
| 2025-04-17 | Individuals | State politics | ActBlue California | 500.00 |  | KRIEGER, MICHEL | ANTHROPIC | CA | false |  |  |  | https://github.com/kevinnbass/anthropic-political-money-and-network/blob/d0b0a88362048bfe745facd6e3ddde09b616a275/data/inputs/congress/research/money-trace-20261126/donor_state.tsv#L15 | https://github.com/kevinnbass/anthropic-political-money-and-network/blob/d0b0a88362048bfe745facd6e3ddde09b616a275/tables/state_lines.tsv#L11 |  |
| 2025-09-19 | Individuals | Ballot measures | Yes on 50, The Election Rigging Response Act, Governor Newsom?s Ballot Measure Committee | 1000.00 |  | Chen, Brian | Anthropic | CA | false |  |  |  | https://github.com/kevinnbass/anthropic-political-money-and-network/blob/d0b0a88362048bfe745facd6e3ddde09b616a275/data/inputs/congress/research/money-trace-20261126/donor_state.tsv#L16 | https://github.com/kevinnbass/anthropic-political-money-and-network/blob/d0b0a88362048bfe745facd6e3ddde09b616a275/tables/state_lines.tsv#L12 |  |
| 2025-07-10 | Individuals | State politics | California YIMBY Victory Fund | 79.00 |  | Lewenstein, Joel | Anthropic | CA | false |  |  |  | https://github.com/kevinnbass/anthropic-political-money-and-network/blob/d0b0a88362048bfe745facd6e3ddde09b616a275/data/inputs/congress/research/money-trace-20261126/donor_state.tsv#L18 | https://github.com/kevinnbass/anthropic-political-money-and-network/blob/d0b0a88362048bfe745facd6e3ddde09b616a275/tables/state_lines.tsv#L13 |  |
| 2025-08-10 | Individuals | State politics | California YIMBY Victory Fund | 79.00 |  | Lewenstein, Joel | Anthropic | CA | false |  |  |  | https://github.com/kevinnbass/anthropic-political-money-and-network/blob/d0b0a88362048bfe745facd6e3ddde09b616a275/data/inputs/congress/research/money-trace-20261126/donor_state.tsv#L19 | https://github.com/kevinnbass/anthropic-political-money-and-network/blob/d0b0a88362048bfe745facd6e3ddde09b616a275/tables/state_lines.tsv#L14 |  |
| 2025-09-10 | Individuals | State politics | California YIMBY Victory Fund | 79.00 |  | Lewenstein, Joel | Anthropic | CA | false |  |  |  | https://github.com/kevinnbass/anthropic-political-money-and-network/blob/d0b0a88362048bfe745facd6e3ddde09b616a275/data/inputs/congress/research/money-trace-20261126/donor_state.tsv#L20 | https://github.com/kevinnbass/anthropic-political-money-and-network/blob/d0b0a88362048bfe745facd6e3ddde09b616a275/tables/state_lines.tsv#L15 |  |
| 2025-10-10 | Individuals | State politics | California YIMBY Victory Fund | 79.00 |  | Lewenstein, Joel | Anthropic | CA | false |  |  |  | https://github.com/kevinnbass/anthropic-political-money-and-network/blob/d0b0a88362048bfe745facd6e3ddde09b616a275/data/inputs/congress/research/money-trace-20261126/donor_state.tsv#L21 | https://github.com/kevinnbass/anthropic-political-money-and-network/blob/d0b0a88362048bfe745facd6e3ddde09b616a275/tables/state_lines.tsv#L16 |  |
| 2025-11-10 | Individuals | State politics | California YIMBY Victory Fund | 79.00 |  | Lewenstein, Joel | Anthropic | CA | false |  |  |  | https://github.com/kevinnbass/anthropic-political-money-and-network/blob/d0b0a88362048bfe745facd6e3ddde09b616a275/data/inputs/congress/research/money-trace-20261126/donor_state.tsv#L22 | https://github.com/kevinnbass/anthropic-political-money-and-network/blob/d0b0a88362048bfe745facd6e3ddde09b616a275/tables/state_lines.tsv#L17 |  |
| 2025-12-10 | Individuals | State politics | California YIMBY Victory Fund | 79.00 |  | Lewenstein, Joel | Anthropic | CA | false |  |  |  | https://github.com/kevinnbass/anthropic-political-money-and-network/blob/d0b0a88362048bfe745facd6e3ddde09b616a275/data/inputs/congress/research/money-trace-20261126/donor_state.tsv#L23 | https://github.com/kevinnbass/anthropic-political-money-and-network/blob/d0b0a88362048bfe745facd6e3ddde09b616a275/tables/state_lines.tsv#L18 |  |
| 2025-07-18 | Individuals | Ballot measures | CALIFORNIANS FOR RESPONSIBLE ARTIFICIAL INTELLIGENCE, SPONSORED BY ENCODE AI CORPORATION | 4000.00 |  | MARKOV, TODOR | ANTHROPIC PBC | CA | false |  |  |  | https://github.com/kevinnbass/anthropic-political-money-and-network/blob/d0b0a88362048bfe745facd6e3ddde09b616a275/data/inputs/congress/research/money-trace-20261126/donor_state.tsv#L24 | https://github.com/kevinnbass/anthropic-political-money-and-network/blob/d0b0a88362048bfe745facd6e3ddde09b616a275/tables/state_lines.tsv#L19 |  |
| 2025-12-28 | Individuals | Ballot measures | CALIFORNIANS FOR RESPONSIBLE ARTIFICIAL INTELLIGENCE, SPONSORED BY ENCODE AI CORPORATION | 9800.00 |  | ZIEGLER, DANIEL | ANTHROPIC PBC | CA | false |  |  |  | https://github.com/kevinnbass/anthropic-political-money-and-network/blob/d0b0a88362048bfe745facd6e3ddde09b616a275/data/inputs/congress/research/money-trace-20261126/donor_state.tsv#L25 | https://github.com/kevinnbass/anthropic-political-money-and-network/blob/d0b0a88362048bfe745facd6e3ddde09b616a275/tables/state_lines.tsv#L20 |  |
| 2025-11-24 | Individuals | State politics | ActBlue California | 500.00 |  | BILLS, STEVEN | ANTHROPIC | CA | false |  |  |  | https://github.com/kevinnbass/anthropic-political-money-and-network/blob/d0b0a88362048bfe745facd6e3ddde09b616a275/data/inputs/congress/research/money-trace-20261126/donor_state.tsv#L30 | https://github.com/kevinnbass/anthropic-political-money-and-network/blob/d0b0a88362048bfe745facd6e3ddde09b616a275/tables/state_lines.tsv#L21 |  |
