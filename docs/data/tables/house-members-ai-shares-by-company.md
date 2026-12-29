# House members’ shares by company

Table `house-members-ai-shares-by-company` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One company on the fixed list of AI and chip companies, with the House members who listed it.

Note: Do not add the companies: many members list several.

- Rows: 33
- CSV: [house-members-ai-shares-by-company.csv](house-members-ai-shares-by-company.csv)
- Key: `company_key`
- Shown on the site at: `#/analysis/house-members-ai-shares`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| company_key | member-ai-trades-by-company | company_key | 33 | 0 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| company_key | id | Key of the company, as in member-ai-trades-by-company. |
| company | string | Company on the fixed list of member-ai-trades. |
| kind | string | Kind of company on that list. |
| members | integer | Minimum reports listing shares, options or restricted stock units, including family interests at year end. |
| members_electronic | integer | Minimum in the 395 electronic reports alone, in these reports Procter & Gamble is listed by 35 members and JPMorgan Chase by 31 counting common stock only. |
| lines | integer | Lines in the reports. |
| lines_spouse_or_child | integer | Lines with a spouse or dependent child as the owner. |
| lines_joint | integer | Rows counted as joint, including one Microsoft row classified from the account heading. |
| lines_not_stated | integer | Rows without an assigned owner. One more blank Microsoft row is classified from its joint account. |

## Rows

All 33 rows.

| company_key | company | kind | members | members_electronic | lines | lines_spouse_or_child | lines_joint | lines_not_stated |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| apple | Apple | AI and cloud | 63 | 57 | 112 | 47 | 7 | 58 |
| microsoft | Microsoft | AI and cloud | 60 | 55 | 113 | 44 | 15 | 54 |
| amazon | Amazon | AI and cloud | 49 | 44 | 93 | 43 | 7 | 43 |
| alphabet | Alphabet | AI and cloud | 47 | 42 | 104 | 47 | 10 | 47 |
| nvidia | Nvidia | chips | 39 | 33 | 71 | 34 | 6 | 31 |
| meta | Meta | AI and cloud | 29 | 24 | 52 | 27 | 4 | 21 |
| ibm | IBM | AI and cloud | 26 | 23 | 38 | 16 | 3 | 19 |
| broadcom | Broadcom | chips | 25 | 22 | 45 | 21 | 3 | 21 |
| oracle | Oracle | AI and cloud | 22 | 16 | 37 | 20 | 2 | 15 |
| intel | Intel | chips | 20 | 17 | 27 | 10 | 1 | 16 |
| qualcomm | Qualcomm | chips | 18 | 16 | 28 | 12 | 2 | 14 |
| tesla | Tesla | AI and cloud | 16 | 14 | 29 | 14 | 1 | 14 |
| amd | AMD | chips | 15 | 13 | 25 | 15 | 2 | 8 |
| salesforce | Salesforce | AI software | 12 | 11 | 27 | 15 | 2 | 10 |
| lam-research | Lam Research | chip equipment | 11 | 10 | 17 | 6 | 3 | 8 |
| arista | Arista | servers and data centers | 10 | 7 | 18 | 9 | 2 | 7 |
| tsmc | TSMC | chips | 10 | 8 | 16 | 8 | 1 | 7 |
| palantir | Palantir | AI software | 9 | 8 | 16 | 9 | 1 | 6 |
| dell | Dell | servers and data centers | 8 | 7 | 14 | 7 | 0 | 7 |
| applied-materials | Applied Materials | chip equipment | 8 | 7 | 10 | 6 | 1 | 3 |
| micron | Micron | chips | 7 | 6 | 17 | 10 | 1 | 6 |
| snowflake | Snowflake | AI software | 7 | 6 | 9 | 5 | 1 | 3 |
| asml | ASML | chip equipment | 7 | 5 | 7 | 3 | 2 | 2 |
| kla | KLA | chip equipment | 6 | 4 | 13 | 7 | 0 | 6 |
| vertiv | Vertiv | servers and data centers | 4 | 3 | 4 | 2 | 0 | 2 |
| arm | Arm | chips | 1 | 1 | 1 | 1 | 0 | 0 |
| coreweave | CoreWeave | AI and cloud | 1 | 0 | 1 | 1 | 0 | 0 |
| spacex | SpaceX | other named companies | 1 | 1 | 1 | 1 | 0 | 0 |
| super-micro | Super Micro | servers and data centers | 1 | 0 | 1 | 1 | 0 | 0 |
| anthropic | Anthropic | other named companies | 0 | 0 | 0 | 0 | 0 | 0 |
| openai | OpenAI | other named companies | 0 | 0 | 0 | 0 | 0 | 0 |
| scale-ai | Scale AI | other named companies | 0 | 0 | 0 | 0 | 0 | 0 |
| xai | xAI | other named companies | 0 | 0 | 0 | 0 | 0 | 0 |
