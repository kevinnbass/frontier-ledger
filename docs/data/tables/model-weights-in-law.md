# Model weights in law

Table `model-weights-in-law` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One law, rule or bill in which releasing a model’s weights changes what is asked.

Note: The list is not complete. Texts differ in what counts as open.

- Rows: 22
- CSV: [model-weights-in-law.csv](model-weights-in-law.csv)
- Key: `row_key`
- Shown on the site at: `#/analysis/open-weights-in-ai-laws`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| row_key | id | State or country, session and bill, such as ca-20252026-SB53. |
| text | string | Name or number of the law, rule or bill. |
| place | string | State, or United States for federal texts. |
| kind | string | law, rule or bill, at the time of reading. |
| effect | string | What the release of weights does: lifts, adds or moves a duty, brings support or study, or leaves only unreleased weights covered. |
| standing | string | in force or due, ended, proposed, or not enacted. |
| in_force_from | date | First day in force or due. Blank for bills. |
| in_force_to | date | Last day in force. Blank where it has not ended. |
| text_day | date | Day of the bill text read. Blank for laws. |
| says | string | What the text says about released weights, in plain words. |
| quote | string | Words of the official text. |
| source_url | url | Official page the row rests on. |
| period | string | The days in force, in words. Blank for bills. |

## Rows

All 22 rows.

| row_key | text | place | kind | effect | standing | in_force_from | in_force_to | text_day | says | quote | source_url | period |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| us-rule-4E091 | Federal export rule on AI model weights | United States | rule | lifts a duty | ended | 2025-01-13 | 2026-11-19 |  | A license was required to send abroad the weights of the largest models, but only where the weights were not published. The government says the rule was never enforced. Companies had until May 15, 2025 to comply. Its withdrawal was announced on May 13, 2025. | the model weights of any closed-weight AI model--i.e., a model with weights that are not published | https://www.federalregister.gov/documents/2025/01/15/2025-00636/framework-for-artificial-intelligence-diffusion | from Jan. 13, 2025 to Nov. 19, 2026 |
| ca-20252026-SB53 | SB 53 | California | law | covers only unreleased weights | in force or due | 2026-01-01 |  |  | Large developers must say how they keep unreleased weights from being stolen or changed. Weights already released are outside that item. The rest of the law still applies. | Cybersecurity practices to secure unreleased model weights from unauthorized modification or transfer by internal or external parties | https://leginfo.legislature.ca.gov/faces/billNavClient.xhtml?bill_id=202520260SB53 | from Jan. 1, 2026 |
| ny-20252026-S8828 | S 8828, the RAISE Act as rewritten | New York | law | covers only unreleased weights | in force or due | 2027-01-01 |  |  | Same item as in California’s law: large developers must secure weights they have not released. | cybersecurity practices to secure unreleased model weights from unauthorized modification or transfer by internal or external parties | https://www.nysenate.gov/legislation/bills/2025/S8828 | from Jan. 1, 2027 |
| il-20252026-SB315 | SB 315 | Illinois | law | covers only unreleased weights | in force or due | 2028-01-01 |  |  | Same item again. The law starts in 2027, and the duty to publish and follow a safety plan, which holds this item, starts a year later. | cybersecurity practices to secure unreleased model weights from unauthorized modification or transfer by internal or external parties | https://ilga.gov/Legislation/BillStatus?DocNum=315&GAID=18&DocTypeID=SB&LegId=157797&SessionID=114 | from Jan. 1, 2028 |
| ca-20252026-AB853 | AB 853 | California | law | adds a duty | in force or due | 2027-01-01 |  |  | A website or app that offers model weights or source code for download may not knowingly offer a content-making AI system that leaves out the required AI labels. SB 1000 of Sept. 2026 changed the labels, not this duty. | “GenAI hosting platform” means an internet website or application that makes available for download the source code or model weights | https://leginfo.legislature.ca.gov/faces/billNavClient.xhtml?bill_id=202520260AB853 | from Jan. 1, 2027 |
| ny-20252026-S10731 | S 10731 | New York | bill | lifts a duty | proposed |  |  | 2026-10-28 | No duty to contain a dangerous copy that was released under an open license and is no longer in the developer’s hands. | a copy of a frontier model that has been distributed in an open source release and that is not in the possession of its frontier developer | https://www.nysenate.gov/legislation/bills/2025/S10731 |  |
| nj-20262027-A5864 | A 5864 | New Jersey | bill | lifts a duty | proposed |  |  | 2026-12-03 | The same exception as in New York’s S 10731. The state could not forbid an open release. | a copy of a frontier model that has been distributed in an open source release and that is not in the possession of its frontier developer | https://pub.njleg.state.nj.us/Bills/2026/A6000/5864_I1.PDF |  |
| ny-20252026-A768 | A 768 and S 1962 | New York | bill | lifts a duty | proposed |  |  | 2025-01-08 | No duty to write technical documentation for a general model whose weights are public under a free license. | the developer releases such general-purpose artificial intelligence model under a free and open-source license | https://www.nysenate.gov/legislation/bills/2025/A768 |  |
| ri-2025-S627 | S 627 | Rhode Island | bill | lifts a duty | not enacted |  |  | 2025-03-07 | The same exception as in New York’s A 768, from October 2026. | The developer releases such general-purpose artificial intelligence model under a free and open-source license | http://webserver.rilegislature.gov/BillText/BillText25/SenateText25/S0627.pdf |  |
| ct-2025-SB2 | SB 2 of 2025, as it left committee | Connecticut | bill | lifts a duty | not enacted |  |  | 2025-04-09 | No duty to give firms that use the model its documentation, if the weights are public under a free license. | The developer releases such general-purpose artificial intelligence model under a free and open-source license | https://www.cga.ct.gov/asp/cgabillstatus/cgabillstatus.asp?selBillType=Bill&bill_num=SB2&which_year=2025 |  |
| ct-2024-SB2 | SB 2 of 2024, as it left committee | Connecticut | bill | lifts a duty | not enacted |  |  | 2024-04-02 | No duties on documentation, copyright or training data for a model released with public weights under a free license. | The developer releases such general-purpose artificial intelligence model under a free and open-source license | https://www.cga.ct.gov/asp/cgabillstatus/cgabillstatus.asp?selBillType=Bill&bill_num=SB2&which_year=2024 |  |
| tx-2025-HB1709 | HB 1709 | Texas | bill | lifts a duty | not enacted |  |  | 2024-12-23 | The developer of an open system is outside the whole chapter if weights and design are public and high-risk use is guarded against. | the weights and technical architecture of the system are made publicly available | https://capitol.texas.gov/BillLookup/History.aspx?LegSess=89R&Bill=HB1709 |  |
| co-2025-SB318 | SB 25-318 | Colorado | bill | lifts a duty | not enacted |  |  | 2025-04-28 | No developer duties, save one, for a person who offers an AI system with open weights. | THE PERSON OFFERS THE ARTIFICIAL INTELLIGENCE SYSTEM WITH OPEN MODEL WEIGHTS | https://leg.colorado.gov/bills/sb25-318 |  |
| us-119-HR8094 | H.R. 8094 | United States | bill | lifts a duty | proposed |  |  | 2026-03-26 | A “fully open-source model” is exempt from the disclosure rules the bill orders. The bill does not define the phrase. | A fully open-source model is exempt from the regulations promulgated by the Commission | https://www.congress.gov/bill/119th-congress/house-bill/8094 |  |
| us-119-S5886 | S. 5886 and H.R. 11312 | United States | bill | moves a duty to someone else | proposed |  |  | 2026-12-09 | Whoever changes public weights so that the model behaves very differently becomes its developer for the injuries that follow. | that person, and not the developer of the open-weight model, is the developer of the modified model | https://www.congress.gov/bill/119th-congress/senate-bill/5886 |  |
| us-119-HR10044 | H.R. 10044 | United States | bill | moves a duty to someone else | proposed |  |  | 2026-08-06 | A person who modifies a model with public weights can owe the bill’s tax, as its first developer can. | modifies an existing open-weight foundation model | https://www.congress.gov/bill/119th-congress/house-bill/10044 |  |
| us-119-S5471 | S. 5471 | United States | bill | adds a duty | proposed |  |  | 2026-09-23 | Makers of models with public weights must also describe how they protect training data from attack. | with respect to open weight models, an overview of the measures taken to protect training data from attack | https://www.congress.gov/bill/119th-congress/senate-bill/5471 |  |
| pa-20252026-SB1349 | SB 1349 | Pennsylvania | bill | adds a duty | not enacted |  |  | 2026-06-04 | A maker that licenses its system to others must bind them by contract to keep the AI label. | licenses its generative system to a third party, the covered AI tool provider shall require by contract | https://www.palegis.us/legislation/bills/2025/sb1349 |  |
| pa-20252026-HB2800 | HB 2800 | Pennsylvania | bill | covers only unreleased weights | not enacted |  |  | 2026-09-22 | Same item as in California’s law. | Use cybersecurity practices to secure unreleased model weights from unauthorized modification or transfer by internal or external parties | https://www.palegis.us/legislation/bills/2025/hb2800 |  |
| la-2026-SB474 | SB 474 | Louisiana | bill | covers only unreleased weights | not enacted |  |  | 2026-03-31 | Same item as in California’s law. | Cybersecurity practices to secure unreleased model weights from unauthorized modification or transfer | https://www.legis.la.gov/Legis/BillInfo.aspx?i=251408 |  |
| us-119-S5896 | S. 5896 | United States | bill | brings support or study | proposed |  |  | 2026-12-10 | The Commerce Department would support the use of open models made by US persons. It would gain no power to ban any. | ban, restrict, or otherwise make unavailable an open artificial intelligence model | https://www.congress.gov/bill/119th-congress/senate-bill/5896 |  |
| us-119-HR11046 | H.R. 11046 | United States | bill | brings support or study | proposed |  |  | 2026-11-17 | A federal review of an AI incident would trace how public weights were spread. | the means by which such model weights were distributed | https://www.congress.gov/bill/119th-congress/house-bill/11046 |  |
