# Four Anthropic routes

Table `anthropic-routes` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One organization with the four broader routes of links to Anthropic marked.

Note: The Anthropic routes study also follows shared investors and funders. It cannot establish the independence of an evaluation.

- Rows: 43
- CSV: [anthropic-routes.csv](anthropic-routes.csv)
- Key: `organization_id`
- Shown on the site at: no page of its own (a study table used inside analysis pages)
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| organization_id | organizations | organization_id | 43 | 0 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| organization_id | id | Organization key. |
| name | string | Name of the organization. |
| Money | boolean | Whether the organization has a linked funding source with Anthropic. |
| Investor | boolean | Whether the organization shares an investor with Anthropic. |
| Engaged | boolean | Whether the organization did direct work with Anthropic. |
| Person | boolean | Whether the organization shares personnel with Anthropic. |
| routes | integer | Number of the four routes found. |

## Rows

All 43 rows.

| organization_id | name | Money | Investor | Engaged | Person | routes |
| --- | --- | --- | --- | --- | --- | --- |
| epoch | Epoch AI | true | false | true | true | 3 |
| lmarena | LMArena | false | true | true | true | 3 |
| mlcommons | MLCommons | false | false | false | true | 1 |
| princetonhal | Princeton Holistic Agent Leaderboard | true | false | false | true | 2 |
| rand | RAND Corporation | true | false | true | true | 3 |
| scale | Scale AI / SEAL | false | true | true | true | 3 |
| stanfordnlp | Stanford NLP | true | false | true | true | 3 |
| caisi | US CAISI | false | false | true | true | 2 |
| accenture | Accenture | false | true | true | false | 2 |
| cais | Center for AI Safety | true | false | false | true | 2 |
| cip | Collective Intelligence Project | true | false | true | true | 3 |
| deloitte | Deloitte | false | false | true | false | 1 |
| farai | FAR.AI | true | false | true | true | 3 |
| grayswan | Gray Swan AI | true | true | true | true | 4 |
| haizelabs | Haize Labs | false | true | true | true | 3 |
| huggingface | Hugging Face Open Alignment | false | true | true | true | 3 |
| irregular | Irregular | true | true | true | false | 3 |
| metr | METR | true | false | true | true | 3 |
| securebio | SecureBio | true | false | true | true | 3 |
| transluce | Transluce | true | false | true | true | 3 |
| aiuc | AIUC | false | false | false | true | 1 |
| apollo | Apollo Research | true | true | true | true | 4 |
| euaio | EU AI Office | false | false | false | true | 1 |
| faculty | Faculty | true | true | true | false | 3 |
| govai | GovAI | true | false | true | true | 3 |
| palisade | Palisade Research | true | false | false | true | 2 |
| ukaisi | UK AI Security Institute | false | false | true | true | 2 |
| arc | ARC | true | false | true | true | 3 |
| averi | AVERI | true | false | true | true | 3 |
| openmined | OpenMined | true | false | true | false | 2 |
| redwood | Redwood Research | true | false | true | true | 3 |
| saferai | SaferAI | true | false | false | true | 2 |
| cesia | CeSIA | true | false | false | true | 2 |
| meridianlabs | Meridian Labs | false | false | true | true | 2 |
| signaturescience | Signature Science | false | false | true | false | 1 |
| wik | WIK-Consult | false | false | false | false | 0 |
| wavestone | Wavestone | false | false | true | false | 1 |
| equistamp | EquiStamp | false | false | false | false | 0 |
| lne | LNE | false | false | false | false | 0 |
| capgemini | Capgemini Consulting | false | true | false | false | 1 |
| nemesys | Nemesys Insights | true | false | false | false | 1 |
| tno | TNO | false | false | false | false | 0 |
| technopolis | Technopolis | false | false | false | false | 0 |
