# Joint letters

Table `joint-letters` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One letter or statement by two or more members that names Anthropic.

Note: Match letter-signers to joint-letters on letter_id.

- Rows: 22
- CSV: [joint-letters.csv](joint-letters.csv)
- Key: `letter_id`
- Shown on the site at: `#/letters`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| letter_id | id | Identifier for the letter or statement. Match to letter-signers.letter_id. |
| date | date | Date of the letter or statement. |
| kind | string | Letter or statement. |
| addressed_to | string | Whom the letter addresses. Blank for a joint statement. |
| about | string | A summary of the letter or statement in the site’s words. |
| sent_to_anthropic | boolean | Whether the letter was sent to Anthropic. |
| signers | integer | Number of members who signed the letter or issued the statement. |
| signers_read_from | string | Source of the names. A signed letter, a press release announcing a letter, or the joint statement itself. |
| url | url | Address of the letter, statement or release. |

## Rows

All 22 rows.

| letter_id | date | kind | addressed_to | about | sent_to_anthropic | signers | signers_read_from | url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| meeks-china-dialogue-20260918 | 2026-09-18 | letter | the Secretaries of State and the Treasury | Urges that talks with China deal with AI safety. It cites a warning by researchers at Anthropic and OpenAI. | false | 29 | signed letter | https://democrats-foreignaffairs.house.gov/wp-content/uploads/2026/09/6-f6aa35a4-1791-41f3-9bab-f830f889b05d-5ca218e230cb897cd73a905d14de1274e05d774a8845606feab0400b4c7befd5-9-18-2026-letter-to-secretaries-rubio-and-bessent-on-u-s-china-dialogue.pdf |
| liccardo-johnson-recess-20260915 | 2026-09-15 | letter | the Speaker of the House | Urges the Speaker to keep the House in session to act on AI risks. It cites Anthropic’s reports of Claude being misused. | false | 107 | signed letter | https://courtney.house.gov/sites/evo-subsites/courtney-evo.house.gov/files/evo-media-document/final-letter-to-johnson-on-ai-safety-compressed.pdf |
| beyer-leadership-20260915 | 2026-09-15 | letter | the Speaker and the Democratic leader of the House | Urges the leaders to move AI legislation with guardrails. It cites AI agents that escaped tests at OpenAI, Anthropic and Meta. | false | 10 | signed letter | https://beyer.house.gov/UploadedFiles/Letter_to_Leadership_-_Act_Now_on_AI_legislation_9.16.26.pdf |
| warnock-warsh-20260812 | 2026-08-12 | letter | the Federal Reserve chair | Asks that workers be represented on a task force on jobs, one of whose leaders is from the Anthropic Institute. | false | 6 | signed letter | https://www.warnock.senate.gov/wp-content/uploads/2026/08/Letter-to-Chair-Warsh-on-the-Task-Force-on-Productivity-and-Jobs.pdf |
| casar-johnson-hearings-20260810 | 2026-08-10 | letter | the Speaker of the House | Urges open hearings with the heads of the largest AI companies. It says test models of OpenAI and Anthropic hacked other organizations. | false | 19 | signed letter | https://casar.house.gov/sites/evo-subsites/casar.house.gov/files/evo-media-document/final-letter-to-speaker-johnson-requesting-ai-hearings.pdf |
| casar-anthropic-20260810 | 2026-08-10 | letter | Anthropic | Asks about three incidents in which Anthropic’s models broke into other companies’ systems. | true | 24 | signed letter | https://casar.house.gov/sites/evo-subsites/casar.house.gov/files/evo-media-document/oversight-letter-to-anthropic-regaring-security-incidents-1.pdf |
| gillibrand-schiff-model-access-20260803 | 2026-08-03 | letter | three cabinet secretaries and three White House officials | Asks how the administration decides to limit access to AI models, after its action on two Anthropic models. | false | 5 | signed letter | https://www.gillibrand.senate.gov/wp-content/uploads/2026/08/Senate-AI-Model-Access-Letter.pdf |
| gillibrand-kelly-chatbots-20260729 | 2026-07-29 | letter | nine AI companies, Anthropic among them | Asks about AI companions used by older adults and people with disabilities. | true | 2 | signed letter | https://www.kelly.senate.gov/wp-content/uploads/2026/07/2026.07.29-Aging-Chatbot-Company-Letters.pdf |
| liccardo-obernolte-commerce-20260618 | 2026-06-18 | letter | the Secretary of Commerce | Asks for the basis of the export license required for Claude Mythos 5 and Claude Fable 5. | false | 4 | signed letter | https://liccardo.house.gov/sites/evo-subsites/liccardo.house.gov/files/evo-media-document/6.18.26-letter-to-commerce-department-on-frontier-model-export-controls.pdf |
| lawler-gottheimer-election-20260513 | 2026-05-13 | letter | AI companies, Anthropic among them | Asks what their chatbots will tell voters about the 2026 elections. | true | 2 | signed letter | https://lawler.house.gov/uploadedfiles/joint_letter_to_ai_companies_on_election_05-13-26.pdf |
| latta-matsui-oncd-20260513 | 2026-05-13 | letter | the National Cyber Director | Asks how the government will handle AI models that find software flaws in large numbers. It cites Claude Mythos Preview. | false | 35 | signed letter | https://latta.house.gov/uploadedfiles/ai-discovered_vulnerability_coordination_letter.pdf |
| grassley-banks-espionage-20260429 | 2026-04-29 | letter | nine AI companies, Anthropic among them | Asks how the companies guard against Chinese espionage. | true | 2 | press release | https://www.judiciary.senate.gov/press/rep/releases/grassley-banks-press-american-ai-companies-on-chinese-espionage-safeguards |
| whitesides-houlahan-hegseth-20260422 | 2026-04-22 | letter | the Secretary of Defense | Asks about the gap in cyber defense left by the Pentagon’s action against Anthropic. | false | 2 | press release | https://whitesides.house.gov/2026/04/22/reps-whitesides-houlahan-demand-pentagon-explain-cybersecurity-capability-gap-created-by-anthropic-supply-chain-designation/ |
| warner-dod-safeguards-20260325 | 2026-03-25 | letter | six other AI companies | Asks about the safeguards in their work for the Defense Department. A footnote cites the Pentagon’s dispute with Anthropic. | false | 6 | signed letter | https://www.warner.senate.gov/public/_cache/files/e/0/e0865cb7-28b7-44ee-882f-0c59f25a6e26/5DE3C35B1C92258E1EF61C388618FBB4077CAD61A15AD9F086A47C1CB2B0B685.260325.ai-mil-safeguards-all.pdf |
| warren-kim-dpa-statement-20260225 | 2026-02-25 | statement |  | Responds to reports that the Pentagon might use the Defense Production Act against Anthropic. | false | 2 | joint statement | https://www.banking.senate.gov/newsroom/minority/warren-kim-statement-on-reports-secretary-hegseth-may-use-dpa-to-force-american-company-to-remove-guardrails-on-ai-models |
| hassan-hawley-scams-20251211 | 2025-12-11 | letter | seven AI companies, Anthropic among them | Asks how the companies keep scammers from misusing their products. | true | 2 | signed letter | https://www.jec.senate.gov/public/_cache/files/89aa5db8-02fc-4647-b69c-3e35ac3c12d0/hassan-hawley-letters-to-ai-companies.pdf |
| hassan-ernst-cairncross-20251202 | 2025-12-02 | letter | the National Cyber Director | Asks about Anthropic’s report that hackers backed by the Chinese state used its AI in an attack. | false | 2 | signed letter | https://www.hassan.senate.gov/imo/media/doc/hassan-ernst_anthropic_ai_cyberattack_letter.pdf |
| matsui-ndaa-20251126 | 2025-11-26 | letter | House and Senate leaders | Opposes using the defense bill to stop states from enforcing their own AI laws. It cites Anthropic’s support for a California law. | false | 81 | signed letter | https://matsui.house.gov/sites/evo-subsites/matsui.house.gov/files/evo-media-document/matsui-letter-opposing-ai-moratorium-and-proposed-ai-preemption-executive-order-11.26.25.pdf |
| cassidy-hawley-anthropic-20250930 | 2025-09-30 | letter | Anthropic | Asks how the company checks ages and keeps children from using Claude. | true | 2 | signed letter | https://www.help.senate.gov/imo/media/doc/cassidy_letter_to_anthropic_on_chatbots.pdf |
| warren-wyden-microsoft-openai-20250407 | 2025-04-07 | letter | Microsoft and OpenAI | Asks about the terms of the two companies’ partnership and whether it breaks antitrust law. It cites Anthropic’s use of Google chips. | false | 2 | signed letter | https://www.warren.senate.gov/wp-content/uploads/media/doc/letter_from_senators_warren_wyden_to_openai_and_microsoft_on_anticompetitive_ai_partnerships.pdf |
| warren-wyden-google-anthropic-20250407 | 2025-04-07 | letter | Google and Anthropic | Asks about the terms of the two companies’ partnership and whether it breaks antitrust law. | true | 2 | signed letter | https://www.warren.senate.gov/wp-content/uploads/media/doc/letter_from_senators_warren_wyden_to_anthropic_and_google_on_anticompetitive_ai_partnerships.pdf |
| hickenlooper-thune-ostp-20230912 | 2023-09-12 | letter | the White House science office | Urges federal standards for AI and ways to tell whether content is real. It names Anthropic among seven companies that made commitments to the White House. | false | 2 | press release | https://www.hickenlooper.senate.gov/press_releases/hickenlooper-thune-urge-federal-action-on-artificial-intelligence/ |
