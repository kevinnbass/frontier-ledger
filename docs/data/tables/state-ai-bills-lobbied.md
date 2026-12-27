# State AI bills lobbied

Table `state-ai-bills-lobbied` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One state bill on AI, with the number of clients that named it.

Note: Use rows whose about_ai is yes. States print different things and cannot be ranked.

- Rows: 565
- CSV: [state-ai-bills-lobbied.csv](state-ai-bills-lobbied.csv)
- Key: `bill_key`
- Shown on the site at: `#/analysis/lobbying-on-state-ai-bills`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| bill_key | id | Place, session and number of the bill. |
| state | string | State or District of Columbia. |
| session | string | Years of the legislature or session. |
| bill | string | Number of the bill. |
| card_label | string | State and number, short. |
| title | string | Latest title, cut at 150 characters. A bill can change its subject. |
| what | string | What the bill does, in plain words, for the bills with the most clients. Else the title. |
| clients | integer | Clients named on it, each once. In California a client counts when its own report or its lobbying firm’s report names the bill, attachments included. The site’s list of state bills has the same number for California. It counts each chamber’s copy alone. |
| about_ai | string | Yes when AI, an algorithm or automated decisions are its main matter. The texts of the bills with the most clients were read; for the others at least a tenth of the text must be near such a word. Bills on prices or wages set from personal data count in every state. 25 budgets and other broad acts are not in this table. The largest, Ohio’s HB 96, was named under 1,641 names. |
| ai_share | integer | Percent of the text near a word on AI or algorithms. |
| status | string | Latest action in plain words. A law whose AI part was taken out before it passed says so. The last saved text of each law was read for this. |
| status_day | date | Day of that action. For a veto, the day the governor vetoed. For a law, the day it was signed or became law without a signature. For a bill that did not pass, the last action on it. |
| status_day_words | string | The day in words. |
| left_out | string | Why a bill is not counted as about AI. |
| official_url | url | The legislature’s page for the bill. |

## Rows

First 20 of 565 rows. The whole table is the CSV.

| bill_key | state | session | bill | card_label | title | what | clients | about_ai | ai_share | status | status_day | status_day_words | left_out | official_url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| ca-20252026-AB1018 | California | 2025–2026 | AB 1018 | Calif. AB 1018 | Automated decision systems. | Rules for automated systems that decide on jobs, housing, loans or care: notice, a way to appeal | 293 | yes | 18 | Did not pass | 2026-08-30 | Aug. 30, 2026 |  | https://leginfo.legislature.ca.gov/faces/billNavClient.xhtml?bill_id=202520260AB1018 |
| ca-20232024-AB2930 | California | 2023–2024 | AB 2930 | Calif. AB 2930 | Automated decision systems. | Impact assessments and notice when an automated system helps make important decisions about people | 176 | yes | 73 | Did not pass | 2024-08-31 | Aug. 31, 2024 |  | https://leginfo.legislature.ca.gov/faces/billNavClient.xhtml?bill_id=202320240AB2930 |
| co-2025s1-SB4 | Colorado | 2025 special | SB25B-004 | Colo. SB25B-004 | Increase Transparency for Algorithmic Systems | Moved the start of Colorado’s 2024 AI act to June 30, 2026 | 148 | yes | 47 | Became law | 2025-08-28 | Aug. 28, 2025 |  | https://leg.colorado.gov/bills/SB25B-004 |
| ca-20252026-SB947 | California | 2025–2026 | SB 947 | Calif. SB 947 | Employment: automated decision systems. | Limits on using automated systems to discipline or fire workers | 147 | yes | 28 | Became law | 2026-09-30 | Sept. 30, 2026 |  | https://leginfo.legislature.ca.gov/faces/billNavClient.xhtml?bill_id=202520260SB947 |
| ca-20252026-AB1883 | California | 2025–2026 | AB 1883 | Calif. AB 1883 | Workplace surveillance tools. | Bans workplace AI that reads workers’ emotions or collects brain data | 145 | yes | 40 | Became law | 2026-09-30 | Sept. 30, 2026 |  | https://leginfo.legislature.ca.gov/faces/billNavClient.xhtml?bill_id=202520260AB1883 |
| ca-20252026-SB295 | California | 2025–2026 | SB 295 | Calif. SB 295 | California Preventing Algorithmic Collusion Act of 2025. | Bans pricing algorithms fed with competitors’ data | 129 | yes | 77 | Did not pass | 2025-09-13 | Sept. 13, 2025 |  | https://leginfo.legislature.ca.gov/faces/billNavClient.xhtml?bill_id=202520260SB295 |
| ca-20252026-SB7 | California | 2025–2026 | SB 7 | Calif. SB 7 | Employment: automated decision systems. | Notice to workers, and limits, when automated systems make decisions at work | 129 | yes | 22 | Vetoed | 2025-10-13 | Oct. 13, 2025 |  | https://leginfo.legislature.ca.gov/faces/billNavClient.xhtml?bill_id=202520260SB7 |
| co-2026-SB189 | Colorado | 2026 | SB 189 | Colo. SB 189 | Automated Decision-Making Technology | New rules for automated technology in important decisions about people, in place of the 2024 act since May 2026. Duties for companies start on Jan. 1, 2027 | 126 | yes | 12 | Became law | 2026-05-14 | May 14, 2026 |  | https://leg.colorado.gov/bills/SB26-189 |
| ca-20252026-AB1898 | California | 2025–2026 | AB 1898 | Calif. AB 1898 | Workplace artificial intelligence tools. | Written notice to workers when AI is used to decide about or watch them | 125 | yes | 65 | Did not pass | 2026-05-14 | May 14, 2026 |  | https://leginfo.legislature.ca.gov/faces/billNavClient.xhtml?bill_id=202520260AB1898 |
| ca-20252026-AB2575 | California | 2025–2026 | AB 2575 | Calif. AB 2575 | Health care services: artificial intelligence. | Lets health workers use their own judgment over an AI system’s output | 115 | yes | 35 | Vetoed | 2026-09-30 | Sept. 30, 2026 |  | https://leginfo.legislature.ca.gov/faces/billNavClient.xhtml?bill_id=202520260AB2575 |
| co-2025s1-HB1008 | Colorado | 2025 special | HB25B-1008 | Colo. HB25B-1008 | Consumer Protections for Artificial Intelligence Interactions | Disclosure when people deal with an AI system, and use of existing consumer law | 115 | yes | 78 | Did not pass | 2025-08-25 | Aug. 25, 2025 |  | https://leg.colorado.gov/bills/HB25B-1008 |
| ca-20252026-AB2564 | California | 2025–2026 | AB 2564 | Calif. AB 2564 | Surveillance pricing. | Limits on prices set for one customer from personal data | 108 | yes | 10 | Did not pass | 2026-08-31 | Aug. 31, 2026 |  | https://leginfo.legislature.ca.gov/faces/billNavClient.xhtml?bill_id=202520260AB2564 |
| ca-20252026-SB951 | California | 2025–2026 | SB 951 | Calif. SB 951 | Employment: technological displacement: notice. | Layoff notices must say when AI replaced the jobs | 102 | yes | 36 | Became law | 2026-09-30 | Sept. 30, 2026 |  | https://leginfo.legislature.ca.gov/faces/billNavClient.xhtml?bill_id=202520260SB951 |
| ca-20232024-AB331 | California | 2023–2024 | AB 331 | Calif. AB 331 | Automated decision tools. | Impact assessments for automated tools used in important decisions | 101 | yes | 73 | Did not pass | 2024-02-01 | Feb. 1, 2024 |  | https://leginfo.legislature.ca.gov/faces/billNavClient.xhtml?bill_id=202320240AB331 |
| ca-20232024-SB1047 | California | 2023–2024 | SB 1047 | Calif. SB 1047 | Safe and Secure Innovation for Frontier Artificial Intelligence Models Act. | Safety duties for developers of the largest AI models | 101 | yes | 35 | Vetoed | 2024-09-29 | Sept. 29, 2024 |  | https://leginfo.legislature.ca.gov/faces/billNavClient.xhtml?bill_id=202320240SB1047 |
| ca-20252026-AB1609 | California | 2025–2026 | AB 1609 | Calif. AB 1609 | Customer service chatbots. | Customer service chatbots may not pose as people; a way to reach a person | 100 | yes | 44 | Became law | 2026-09-28 | Sept. 28, 2026 |  | https://leginfo.legislature.ca.gov/faces/billNavClient.xhtml?bill_id=202520260AB1609 |
| ca-20212022-AB13 | California | 2021–2022 | AB 13 | Calif. AB 13 | California Victim Compensation Board: payment of claims. | Buying rules for automated decision systems of state agencies | 99 | yes | 85 | Became law without its AI part | 2022-09-02 | Sept. 2, 2022 |  | https://leginfo.legislature.ca.gov/faces/billNavClient.xhtml?bill_id=202120220AB13 |
| ca-20252026-SB1159 | California | 2025–2026 | SB 1159 | Calif. SB 1159 | Artificial intelligence: transparency and governance. | AI may not take part in public comment as if it were a person | 99 | yes | 72 | Became law | 2026-09-30 | Sept. 30, 2026 |  | https://leginfo.legislature.ca.gov/faces/billNavClient.xhtml?bill_id=202520260SB1159 |
| co-2025-SB318 | Colorado | 2025 | SB 318 | Colo. SB 318 | Artificial Intelligence Consumer Protections | Changes to Colorado’s 2024 AI act | 97 | yes | 63 | Did not pass | 2025-05-05 | May 5, 2025 |  | https://leg.colorado.gov/bills/sb25-318 |
| co-2026-HB1210 | Colorado | 2026 | HB 1210 | Colo. HB 1210 | Prohibit Surveillance Price & Wage Setting | Limits on algorithms that set prices or wages from personal data | 93 | yes | 29 | Vetoed | 2026-06-02 | June 2, 2026 |  | https://leg.colorado.gov/bills/HB26-1210 |
