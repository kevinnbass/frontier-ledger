# Companies that got letters

Table `ai-letter-companies` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One company that got such a letter.

Note: Do not add up the letters column: a letter to several companies counts once for each.

- Rows: 110
- CSV: [ai-letter-companies.csv](ai-letter-companies.csv)
- Key: `company_id`
- Shown on the site at: `#/analysis/letters-to-ai-companies`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| company | string | Company addressed. Units count with their owner: YouTube with Google, Ring with Amazon. |
| company_id | id | Short name of the company. |
| letters | integer | Letters that ask about AI addressed to it. A letter to several companies counts once for each. |
| democrats | integer | Of these, signed only by Democrats and independents who sit with them. |
| republicans | integer | Of these, signed only by Republicans. |
| both_parties | integer | Of these, signed by members of both parties. |
| only_recipient | integer | Of these, addressed to no other company. |
| answers_public | integer | Of these, with a public answer by this company. |
| first_day | date | Day of its first letter in the list. |
| last_day | date | Day of its latest letter in the list. |
| most_common_subject | list | Subject or subjects that come up most often. Blank where none comes up twice. |
| on_card | string | yes for the companies shown on the page’s picture. |

## Rows

All 110 rows.

| company | company_id | letters | democrats | republicans | both_parties | only_recipient | answers_public | first_day | last_day | most_common_subject | on_card |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Meta | meta | 58 | 38 | 9 | 11 | 19 | 4 | 2023-03-21 | 2026-12-17 | Children and chatbots; Safety tests and security | yes |
| Google | google | 55 | 38 | 10 | 7 | 10 | 2 | 2023-03-21 | 2026-12-23 | Safety tests and security | yes |
| OpenAI | openai | 48 | 36 | 7 | 5 | 13 | 4 | 2023-03-21 | 2026-12-23 | Safety tests and security | yes |
| xAI and X | xai-and-x | 36 | 27 | 2 | 7 | 6 | 1 | 2023-06-20 | 2026-12-23 | Elections | yes |
| Anthropic | anthropic | 33 | 23 | 6 | 4 | 4 | 3 | 2023-04-26 | 2026-12-17 | Safety tests and security | yes |
| Microsoft | microsoft | 27 | 20 | 3 | 4 | 0 | 2 | 2023-03-21 | 2026-12-17 | Elections | yes |
| Amazon | amazon | 21 | 17 | 4 | 0 | 5 | 3 | 2023-08-16 | 2026-09-29 | Elections; Jobs and workers; Privacy and cameras; Sexual images and deepfakes | yes |
| Nvidia | nvidia | 12 | 6 | 3 | 3 | 10 | 1 | 2025-03-13 | 2026-12-22 | China and national security | yes |
| Snap | snap | 11 | 8 | 2 | 1 | 0 | 1 | 2023-03-21 | 2026-10-19 | Sexual images and deepfakes | no |
| TikTok and ByteDance | tiktok-and-bytedance | 9 | 6 | 1 | 2 | 1 | 1 | 2023-06-29 | 2026-10-19 | Elections; Sexual images and deepfakes | no |
| Apple | apple | 7 | 5 | 1 | 1 | 0 | 0 | 2023-04-26 | 2026-11-18 | Sexual images and deepfakes | no |
| Inflection AI | inflection-ai | 6 | 4 | 2 | 0 | 0 | 0 | 2023-08-16 | 2025-03-13 | Safety tests and security | no |
| Midjourney | midjourney | 6 | 6 | 0 | 0 | 0 | 0 | 2023-04-26 | 2026-10-19 | Elections | no |
| Stability AI | stability-ai | 6 | 5 | 1 | 0 | 0 | 1 | 2023-04-26 | 2026-10-19 | Elections | no |
| Adobe | adobe | 5 | 4 | 1 | 0 | 0 | 1 | 2023-11-08 | 2026-10-19 | Elections | no |
| Character.AI | character-ai | 5 | 2 | 2 | 1 | 0 | 0 | 2025-04-02 | 2026-07-29 | Children and chatbots | no |
| Scale AI | scale-ai | 5 | 3 | 2 | 0 | 0 | 0 | 2023-04-26 | 2026-12-17 | Safety tests and security | no |
| ElevenLabs | elevenlabs | 4 | 4 | 0 | 0 | 0 | 1 | 2024-05-14 | 2026-10-19 | Elections | no |
| IBM | ibm | 4 | 3 | 1 | 0 | 0 | 1 | 2023-09-13 | 2025-12-11 | Jobs and workers | no |
| Perplexity | perplexity | 4 | 2 | 0 | 2 | 0 | 0 | 2025-12-11 | 2026-10-19 | Elections | no |
| DeepSeek | deepseek | 3 | 2 | 1 | 0 | 1 | 0 | 2025-04-24 | 2026-09-28 | Safety tests and security | no |
| Discord | discord | 3 | 2 | 1 | 0 | 0 | 0 | 2024-09-17 | 2026-10-19 | Elections | no |
| Luka (Replika) | luka-replika | 3 | 2 | 0 | 1 | 0 | 0 | 2025-04-02 | 2026-07-29 |  | no |
| Reddit | reddit | 3 | 3 | 0 | 0 | 0 | 0 | 2026-01-13 | 2026-10-19 | Elections | no |
| AfterQuery | afterquery | 2 | 0 | 1 | 1 | 0 | 0 | 2026-12-13 | 2026-12-17 | China and national security | no |
| Alibaba | alibaba | 2 | 2 | 0 | 0 | 0 | 0 | 2026-09-16 | 2026-09-28 | Safety tests and security | no |
| Axon | axon | 2 | 1 | 1 | 0 | 0 | 0 | 2026-09-02 | 2026-11-24 |  | no |
| Bluesky | bluesky | 2 | 2 | 0 | 0 | 0 | 0 | 2026-03-16 | 2026-10-19 | Elections | no |
| Clearview AI | clearview-ai | 2 | 2 | 0 | 0 | 1 | 0 | 2023-11-20 | 2026-11-24 |  | no |
| Cohere | cohere | 2 | 1 | 1 | 0 | 0 | 0 | 2025-03-13 | 2026-03-16 |  | no |
| Curio | curio | 2 | 0 | 0 | 2 | 0 | 0 | 2025-12-16 | 2026-02-20 | Children and chatbots | no |
| Flock Safety | flock-safety | 2 | 1 | 1 | 0 | 1 | 1 | 2026-08-26 | 2026-11-24 |  | no |
| FoloToy | folotoy | 2 | 0 | 0 | 2 | 0 | 0 | 2025-12-16 | 2026-02-20 | Children and chatbots | no |
| Mercor | mercor | 2 | 0 | 1 | 1 | 0 | 0 | 2026-12-13 | 2026-12-17 | China and national security | no |
| Miko | miko | 2 | 0 | 0 | 2 | 0 | 0 | 2025-12-16 | 2026-02-20 | Children and chatbots | no |
| Mistral AI | mistral-ai | 2 | 2 | 0 | 0 | 0 | 0 | 2023-08-16 | 2026-10-19 |  | no |
| Moonshot AI | moonshot-ai | 2 | 2 | 0 | 0 | 0 | 0 | 2026-09-16 | 2026-09-28 | Safety tests and security | no |
| Oracle | oracle | 2 | 2 | 0 | 0 | 0 | 0 | 2026-07-06 | 2026-09-29 |  | no |
| Palantir | palantir | 2 | 1 | 1 | 0 | 0 | 0 | 2025-03-13 | 2026-11-24 |  | no |
| Pinterest | pinterest | 2 | 2 | 0 | 0 | 0 | 0 | 2026-03-16 | 2026-10-19 | Elections | no |
| Reflection AI | reflection-ai | 2 | 2 | 0 | 0 | 0 | 0 | 2026-07-06 | 2026-10-19 |  | no |
| Salesforce | salesforce | 2 | 1 | 1 | 0 | 0 | 0 | 2025-03-13 | 2025-12-11 |  | no |
| Surge AI | surge-ai | 2 | 0 | 1 | 1 | 0 | 0 | 2026-12-13 | 2026-12-17 | China and national security | no |
| Thinking Machines Lab | thinking-machines-lab | 2 | 1 | 1 | 0 | 0 | 0 | 2026-04-29 | 2026-10-19 |  | no |
| Turing | turing | 2 | 0 | 1 | 1 | 0 | 0 | 2026-12-13 | 2026-12-17 | China and national security | no |
| Accenture | accenture | 1 | 1 | 0 | 0 | 0 | 0 | 2025-12-11 | 2025-12-11 |  | no |
| American Intelligence & Power | american-intelligence-power | 1 | 1 | 0 | 0 | 0 | 0 | 2026-03-13 | 2026-03-13 |  | no |
| Anduril | anduril | 1 | 1 | 0 | 0 | 0 | 0 | 2026-11-24 | 2026-11-24 |  | no |
| Anysphere (Cursor) | anysphere-cursor | 1 | 0 | 1 | 0 | 1 | 0 | 2026-04-29 | 2026-04-29 |  | no |
| Applied Materials | applied-materials | 1 | 0 | 0 | 1 | 0 | 0 | 2024-11-08 | 2024-11-08 |  | no |
| Arm | arm | 1 | 1 | 0 | 0 | 0 | 1 | 2024-05-14 | 2024-05-14 |  | no |
| ASML | asml | 1 | 0 | 0 | 1 | 0 | 0 | 2024-11-08 | 2024-11-08 |  | no |
| Black Forest Labs | black-forest-labs | 1 | 1 | 0 | 0 | 0 | 0 | 2026-10-19 | 2026-10-19 |  | no |
| Canva | canva | 1 | 1 | 0 | 0 | 0 | 0 | 2026-03-16 | 2026-03-16 |  | no |
| Cellebrite | cellebrite | 1 | 1 | 0 | 0 | 0 | 0 | 2026-11-24 | 2026-11-24 |  | no |
| Chai | chai | 1 | 1 | 0 | 0 | 0 | 0 | 2025-04-02 | 2025-04-02 |  | no |
| CoreWeave | coreweave | 1 | 1 | 0 | 0 | 0 | 1 | 2025-12-15 | 2025-12-15 |  | no |
| Crusoe | crusoe | 1 | 1 | 0 | 0 | 0 | 0 | 2026-03-13 | 2026-03-13 |  | no |
| Databricks | databricks | 1 | 1 | 0 | 0 | 0 | 0 | 2023-08-16 | 2023-08-16 |  | no |
| Digital Realty | digital-realty | 1 | 1 | 0 | 0 | 0 | 1 | 2025-12-15 | 2025-12-15 |  | no |
| Equinix | equinix | 1 | 1 | 0 | 0 | 0 | 1 | 2025-12-15 | 2025-12-15 |  | no |
| Fermi America | fermi-america | 1 | 1 | 0 | 0 | 0 | 0 | 2026-03-13 | 2026-03-13 |  | no |
| Fundamental Data | fundamental-data | 1 | 1 | 0 | 0 | 0 | 0 | 2026-03-13 | 2026-03-13 |  | no |
| Gen Digital | gen-digital | 1 | 1 | 0 | 0 | 0 | 0 | 2024-05-14 | 2024-05-14 |  | no |
| Grindr | grindr | 1 | 0 | 1 | 0 | 0 | 0 | 2026-04-09 | 2026-04-09 |  | no |
| HP | hp | 1 | 1 | 0 | 0 | 0 | 0 | 2025-12-11 | 2025-12-11 |  | no |
| Intel | intel | 1 | 1 | 0 | 0 | 0 | 0 | 2025-12-11 | 2025-12-11 |  | no |
| Intuit | intuit | 1 | 1 | 0 | 0 | 0 | 1 | 2024-05-14 | 2024-05-14 |  | no |
| Joule | joule | 1 | 1 | 0 | 0 | 0 | 0 | 2026-03-13 | 2026-03-13 |  | no |
| Keyi | keyi | 1 | 0 | 0 | 1 | 0 | 0 | 2025-12-16 | 2025-12-16 |  | no |
| KLA | kla | 1 | 0 | 0 | 1 | 0 | 0 | 2024-11-08 | 2024-11-08 |  | no |
| Lam Research | lam-research | 1 | 0 | 0 | 1 | 0 | 0 | 2024-11-08 | 2024-11-08 |  | no |
| Lenovo | lenovo | 1 | 1 | 0 | 0 | 0 | 0 | 2025-12-11 | 2025-12-11 |  | no |
| LexisNexis | lexisnexis | 1 | 1 | 0 | 0 | 0 | 0 | 2026-11-24 | 2026-11-24 |  | no |
| LG AI Research | lg-ai-research | 1 | 1 | 0 | 0 | 0 | 1 | 2024-05-14 | 2024-05-14 |  | no |
| Little Learners | little-learners | 1 | 0 | 0 | 1 | 0 | 0 | 2025-12-16 | 2025-12-16 |  | no |
| LOVO | lovo | 1 | 1 | 0 | 0 | 0 | 0 | 2026-04-16 | 2026-04-16 |  | no |
| Magnet Forensics | magnet-forensics | 1 | 1 | 0 | 0 | 0 | 0 | 2026-11-24 | 2026-11-24 |  | no |
| Mattel | mattel | 1 | 0 | 0 | 1 | 0 | 0 | 2025-12-16 | 2025-12-16 |  | no |
| McAfee | mcafee | 1 | 1 | 0 | 0 | 0 | 1 | 2024-05-14 | 2024-05-14 |  | no |
| micro1 | micro | 1 | 0 | 1 | 0 | 0 | 0 | 2026-12-17 | 2026-12-17 |  | no |
| Motorola Solutions | motorola-solutions | 1 | 0 | 1 | 0 | 0 | 0 | 2026-09-02 | 2026-09-02 |  | no |
| NEC | nec | 1 | 1 | 0 | 0 | 0 | 0 | 2026-11-24 | 2026-11-24 |  | no |
| NetApp | netapp | 1 | 1 | 0 | 0 | 0 | 0 | 2024-05-14 | 2024-05-14 |  | no |
| Nota AI | nota-ai | 1 | 1 | 0 | 0 | 0 | 0 | 2024-05-14 | 2024-05-14 |  | no |
| Pen-Link | pen-link | 1 | 1 | 0 | 0 | 0 | 0 | 2026-11-24 | 2026-11-24 |  | no |
| Percipient.ai | percipient-ai | 1 | 1 | 0 | 0 | 0 | 0 | 2023-04-26 | 2023-04-26 |  | no |
| QTS | qts | 1 | 1 | 0 | 0 | 0 | 0 | 2026-12-07 | 2026-12-07 |  | no |
| Quantum Xchange | quantum-xchange | 1 | 0 | 1 | 0 | 0 | 0 | 2025-11-26 | 2025-11-26 |  | no |
| RealPage | realpage | 1 | 1 | 0 | 0 | 1 | 0 | 2025-05-27 | 2025-05-27 |  | no |
| Roblox | roblox | 1 | 0 | 1 | 0 | 0 | 0 | 2026-04-09 | 2026-04-09 |  | no |
| Rumble | rumble | 1 | 1 | 0 | 0 | 0 | 0 | 2026-10-19 | 2026-10-19 |  | no |
| Safe Superintelligence | safe-superintelligence | 1 | 0 | 1 | 0 | 0 | 0 | 2026-04-29 | 2026-04-29 |  | no |
| Skydio | skydio | 1 | 1 | 0 | 0 | 0 | 0 | 2026-11-24 | 2026-11-24 |  | no |
| Speechify | speechify | 1 | 1 | 0 | 0 | 0 | 0 | 2026-04-16 | 2026-04-16 |  | no |
| Spirit Airlines | spirit-airlines | 1 | 0 | 0 | 1 | 0 | 0 | 2026-10-08 | 2026-10-08 |  | no |
| Synopsys | synopsys | 1 | 1 | 0 | 0 | 0 | 0 | 2025-12-11 | 2025-12-11 |  | no |
| Synthesia | synthesia | 1 | 1 | 0 | 0 | 0 | 0 | 2026-03-16 | 2026-03-16 |  | no |
| Target | target | 1 | 1 | 0 | 0 | 0 | 0 | 2025-12-11 | 2025-12-11 |  | no |
| Telegram | telegram | 1 | 1 | 0 | 0 | 0 | 0 | 2026-10-19 | 2026-10-19 |  | no |
| Thomson Reuters | thomson-reuters | 1 | 1 | 0 | 0 | 0 | 0 | 2026-11-24 | 2026-11-24 |  | no |
| Tokyo Electron | tokyo-electron | 1 | 0 | 0 | 1 | 0 | 0 | 2024-11-08 | 2024-11-08 |  | no |
| Trend Micro | trend-micro | 1 | 1 | 0 | 0 | 0 | 1 | 2024-05-14 | 2024-05-14 |  | no |
| TrueMedia.org | truemedia-org | 1 | 1 | 0 | 0 | 0 | 1 | 2024-05-14 | 2024-05-14 |  | no |
| Truepic | truepic | 1 | 1 | 0 | 0 | 0 | 1 | 2024-05-14 | 2024-05-14 |  | no |
| Truth Social | truth-social | 1 | 1 | 0 | 0 | 0 | 0 | 2026-10-19 | 2026-10-19 |  | no |
| UPS | ups | 1 | 1 | 0 | 0 | 0 | 0 | 2025-12-11 | 2025-12-11 |  | no |
| VEED | veed | 1 | 1 | 0 | 0 | 0 | 0 | 2026-04-16 | 2026-04-16 |  | no |
| Verizon | verizon | 1 | 1 | 0 | 0 | 0 | 0 | 2025-12-11 | 2025-12-11 |  | no |
| Verkada | verkada | 1 | 0 | 1 | 0 | 0 | 0 | 2026-09-02 | 2026-09-02 |  | no |
