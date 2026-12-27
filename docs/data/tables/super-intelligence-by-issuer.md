# The word for AI by issuer

Table `super-intelligence-by-issuer` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One department or body, with the papers in which it uses each word for AI.

Note: Papers of stock exchanges stand under the Securities and Exchange Commission, which prints them. A paper of several bodies counts for the first one named.

- Rows: 30
- CSV: [super-intelligence-by-issuer.csv](super-intelligence-by-issuer.csv)
- Key: `issuer`
- Shown on the site at: `#/analysis/super-intelligence-in-federal-papers`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| issuer | string | Department or body the Register names first. |
| issuer_kind | string | the president, department or other body. |
| papers | integer | Papers that name the technology with the new word, the old word or both. |
| with_new_word | integer | Those that say super intelligence or SI, alone or beside the old word. |
| only_new | integer | Those that say only super intelligence or SI. |
| both | integer | Those that say both. |
| only_old | integer | Those that say only artificial intelligence or AI. |
| only_old_in_own_words | integer | Papers with only the old word where it stands in the issuer’s own words. |

## Rows

All 30 rows.

| issuer | issuer_kind | papers | with_new_word | only_new | both | only_old | only_old_in_own_words |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Health and Human Services Department | department | 15 | 9 | 5 | 4 | 6 | 5 |
| Securities and Exchange Commission | other body | 14 | 4 | 0 | 4 | 10 | 3 |
| Treasury Department | department | 8 | 2 | 1 | 1 | 6 | 4 |
| Commerce Department | department | 6 | 4 | 1 | 3 | 2 | 1 |
| Education Department | department | 6 | 5 | 0 | 5 | 1 | 0 |
| Energy Department | department | 6 | 5 | 3 | 2 | 1 | 1 |
| Labor Department | department | 6 | 3 | 1 | 2 | 3 | 0 |
| President | the president | 4 | 4 | 4 | 0 | 0 | 0 |
| Civil Rights Commission | other body | 3 | 0 | 0 | 0 | 3 | 3 |
| Commodity Futures Trading Commission | other body | 3 | 1 | 0 | 1 | 2 | 0 |
| Federal Communications Commission | other body | 3 | 1 | 1 | 0 | 2 | 2 |
| Homeland Security Department | department | 3 | 1 | 0 | 1 | 2 | 1 |
| Nuclear Regulatory Commission | other body | 3 | 0 | 0 | 0 | 3 | 3 |
| Agriculture Department | department | 2 | 0 | 0 | 0 | 2 | 2 |
| Federal Deposit Insurance Corporation | other body | 2 | 2 | 1 | 1 | 0 | 0 |
| Housing and Urban Development Department | department | 2 | 2 | 2 | 0 | 0 | 0 |
| International Trade Commission | other body | 2 | 0 | 0 | 0 | 2 | 1 |
| Justice Department | department | 2 | 1 | 1 | 0 | 1 | 0 |
| Library of Congress | other body | 2 | 0 | 0 | 0 | 2 | 2 |
| National Credit Union Administration | other body | 2 | 2 | 1 | 1 | 0 | 0 |
| Transportation Department | department | 2 | 2 | 2 | 0 | 0 | 0 |
| Administrative Conference of the United States | other body | 1 | 1 | 0 | 1 | 0 | 0 |
| Environmental Protection Agency | other body | 1 | 1 | 0 | 1 | 0 | 0 |
| Federal Financial Institutions Examination Council | other body | 1 | 0 | 0 | 0 | 1 | 0 |
| Legal Services Corporation | other body | 1 | 0 | 0 | 0 | 1 | 1 |
| Postal Service | other body | 1 | 0 | 0 | 0 | 1 | 1 |
| State Department | department | 1 | 1 | 1 | 0 | 0 | 0 |
| State Justice Institute | other body | 1 | 0 | 0 | 0 | 1 | 1 |
| Trade Representative, Office of United States | other body | 1 | 0 | 0 | 0 | 1 | 1 |
| U.S.-China Economic and Security Review Commission | other body | 1 | 0 | 0 | 0 | 1 | 1 |
