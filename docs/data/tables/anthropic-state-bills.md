# State bills that registers tie to Anthropic

Table `anthropic-state-bills` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One bill that a state lobbying register or report ties to Anthropic.

Note: California and New York print bill numbers without a position. A number is no sign of support or opposition.

- Rows: 32
- CSV: [anthropic-state-bills.csv](anthropic-state-bills.csv)
- Key: `row_key`
- Shown on the site at: `#/analysis/anthropic-in-state-capitols`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| state | anthropic-state-lobbying | state | 32 | 0 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| row_key | id | State or country, session and bill, such as ca-20252026-SB53. |
| state | string | Name of the state. |
| bill | string | Number of the bill as the state writes it. |
| title | string | Title of the bill, shortened where it is long. |
| register_says | string | Word the register prints: support, neutral or Monitoring, or bill number only. |
| when | string | Period of the report that names the bill. |
| bill_url | url | Official page of the bill. |
| analyses_say | string | support where the California legislature’s own bill analysis lists the company in support. Blank otherwise. |

## Rows

All 32 rows.

| row_key | state | bill | title | register_says | when | bill_url | analyses_say |
| --- | --- | --- | --- | --- | --- | --- | --- |
| ca-20232024-AB2013 | California | AB 2013 | Generative artificial intelligence: training data transparency | bill number only | 2024 Q3 | https://leginfo.legislature.ca.gov/faces/billNavClient.xhtml?bill_id=202320240AB2013 |  |
| ca-20232024-SB1047 | California | SB 1047 | Safe and Secure Innovation for Frontier Artificial Intelligence Models Act | bill number only | 2024 Q3 to 2025 Q1 | https://leginfo.legislature.ca.gov/faces/billNavClient.xhtml?bill_id=202320240SB1047 |  |
| ca-20252026-SB53 | California | SB 53 | Artificial intelligence models: large developers | bill number only | 2025 Q1 to 2026 Q3 | https://leginfo.legislature.ca.gov/faces/billNavClient.xhtml?bill_id=202520260SB53 | support |
| ca-20252026-SB420 | California | SB 420 | Automated decision systems (the bill’s text until June 2026) | bill number only | 2025 Q1 | https://leginfo.legislature.ca.gov/faces/billNavClient.xhtml?bill_id=202520260SB420 |  |
| ca-20252026-AB2023 | California | AB 2023 | Companion chatbots: children's safety | bill number only | 2026 Q1 to 2026 Q3 | https://leginfo.legislature.ca.gov/faces/billNavClient.xhtml?bill_id=202520260AB2023 |  |
| ca-20252026-SB1119 | California | SB 1119 | Companion chatbots: children's safety | bill number only | 2026 Q1 to 2026 Q3 | https://leginfo.legislature.ca.gov/faces/billNavClient.xhtml?bill_id=202520260SB1119 |  |
| ca-20252026-AB1405 | California | AB 1405 | Artificial intelligence: auditors: registration | bill number only | 2026 Q2 to 2026 Q3 | https://leginfo.legislature.ca.gov/faces/billNavClient.xhtml?bill_id=202520260AB1405 | support |
| ca-20252026-AB1864 | California | AB 1864 | Gene synthesis equipment manufacturers and providers | bill number only | 2026 Q2 to 2026 Q3 | https://leginfo.legislature.ca.gov/faces/billNavClient.xhtml?bill_id=202520260AB1864 | support |
| ca-20252026-SB813 | California | SB 813 | Independent verification organizations | bill number only | 2026 Q2 to 2026 Q3 | https://leginfo.legislature.ca.gov/faces/billNavClient.xhtml?bill_id=202520260SB813 | support |
| ca-20252026-SB503 | California | SB 503 | Health care services: artificial intelligence | bill number only | 2026 Q3 | https://leginfo.legislature.ca.gov/faces/billNavClient.xhtml?bill_id=202520260SB503 |  |
| ca-20252026-SB1106 | California | SB 1106 | Agentic artificial intelligence | bill number only | 2026 Q3 | https://leginfo.legislature.ca.gov/faces/billNavClient.xhtml?bill_id=202520260SB1106 |  |
| ny-20252026-A10141 | New York | A 10141 | Imposes a moratorium on data center permit issuance; and relates to data center rate impacts | bill number only | 2026 | https://www.nysenate.gov/legislation/bills/2025/A10141 |  |
| ny-20252026-A10379 | New York | A 10379 | Prohibits artificial intelligence companions from using features which are considered unsafe for minors | bill number only | 2026 | https://www.nysenate.gov/legislation/bills/2025/A10379 |  |
| ny-20252026-A6453 | New York | A 6453 | Relates to the training and use of artificial intelligence frontier models | bill number only | 2025 | https://www.nysenate.gov/legislation/bills/2025/A6453 |  |
| ny-20252026-A6540 | New York | A 6540 | Requires synthetic content creations system providers to include provenance data on certain content made available by the provider | bill number only | 2025 | https://www.nysenate.gov/legislation/bills/2025/A6540 |  |
| ny-20252026-A9039 | New York | A 9039 | Establishes the accountability of costs for data centers act | bill number only | 2026 | https://www.nysenate.gov/legislation/bills/2025/A9039 |  |
| ny-20252026-A9449 | New York | A 9449 | Relates to transparency and safety requirements for developers of artificial intelligence models | bill number only | 2026 | https://www.nysenate.gov/legislation/bills/2025/A9449 |  |
| ny-20252026-S1169 | New York | S 1169 | Relates to the development and use of certain artificial intelligence systems | bill number only | 2025 | https://www.nysenate.gov/legislation/bills/2025/S1169 |  |
| ny-20252026-S6953 | New York | S 6953 | Relates to the training and use of artificial intelligence frontier models | bill number only | 2025 | https://www.nysenate.gov/legislation/bills/2025/S6953 |  |
| ny-20252026-S7263 | New York | S 7263 | Imposes liability for damages caused by a chatbot impersonating certain licensed professionals | bill number only | 2026 | https://www.nysenate.gov/legislation/bills/2025/S7263 |  |
| ny-20252026-S8540 | New York | S 8540 | Establishes the accountability of costs for data centers act | bill number only | 2026 | https://www.nysenate.gov/legislation/bills/2025/S8540 |  |
| ny-20252026-S905 | New York | S 905 | Relates to the removal of incarcerated individuals diagnosed with mental illness to a residential mental health treatment unit | bill number only | 2026 | https://www.nysenate.gov/legislation/bills/2025/S905 |  |
| ny-20252026-S9051 | New York | S 9051 | Prohibits artificial intelligence companions from using features which are considered unsafe for minors | bill number only | 2026 | https://www.nysenate.gov/legislation/bills/2025/S9051 |  |
| ny-20252026-S9141 | New York | S 9141 | Relates to the establishment of a wage data clearinghouse | bill number only | 2026 | https://www.nysenate.gov/legislation/bills/2025/S9141 |  |
| ny-20252026-S9144 | New York | S 9144 | Imposes a moratorium on data center permit issuance; and relates to data center rate impacts | bill number only | 2026 | https://www.nysenate.gov/legislation/bills/2025/S9144 |  |
| ne-20252026-LB525 | Nebraska | LB 525 | Agricultural Data Privacy Act | neutral | 2026 | https://nebraskalegislature.gov/FloorDocs/109/PDF/Intro/LB525.pdf |  |
| ne-20252026-LB642 | Nebraska | LB 642 | Artificial Intelligence Consumer Protection Act | neutral | 2026 | https://nebraskalegislature.gov/FloorDocs/109/PDF/Intro/LB642.pdf |  |
| ne-20252026-LB939 | Nebraska | LB 939 | Saving Human Connection Act | neutral | 2026 | https://nebraskalegislature.gov/FloorDocs/109/PDF/Intro/LB939.pdf |  |
| ne-20252026-LB1006 | Nebraska | LB 1006 | Protecting Consumers and Jobs from Predatory Pricing Act | neutral | 2026 | https://nebraskalegislature.gov/FloorDocs/109/PDF/Intro/LB1006.pdf |  |
| ne-20252026-LB1083 | Nebraska | LB 1083 | Transparency in Artificial Intelligence Risk Management Act | support | 2026 | https://nebraskalegislature.gov/FloorDocs/109/PDF/Intro/LB1083.pdf |  |
| ne-20252026-LB1185 | Nebraska | LB 1185 | Conversational Artificial Intelligence Safety Act | support | 2026 | https://nebraskalegislature.gov/FloorDocs/109/PDF/Intro/LB1185.pdf |  |
| co-2026-HB1263 | Colorado | HB26-1263 | Conversational Artificial Intelligence Service Operator Requirements | monitoring | April 2026 | https://leg.colorado.gov/bills/hb26-1263 |  |
