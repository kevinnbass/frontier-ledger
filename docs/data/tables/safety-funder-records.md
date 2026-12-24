# Additional funders

Table `safety-funder-records` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One public funding record in an additional source list.

Note: The page links to each contributing list. Use the named source and its coverage notes. Keep currencies, kinds, publication dates and payment statuses separate. A listed amount alone does not establish receipt.

- Rows: 3538
- CSV: [safety-funder-records.csv](safety-funder-records.csv)
- Key: `id`
- Shown on the site at: `#/safety/funders?source=additional`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| id | id | Unique record identifier including a source prefix. |
| funder | string | Funding source or publisher identified on the list. |
| program | string | Program or round label. For Tallinn, the channel used to disburse funds. |
| kind | string | Kind of record in the source, including its stated terms. |
| date | string | Date as provided, retaining partial dates and unknowns. For the CLR Fund, use the date of the first payment. A grant can cover payments in more than one year. |
| recipient | string | Listed recipient, destination or profile name. On a Tallinn return this is the party returning funds. A CLR Fund listing can name a student whose university received the grant. |
| project | string | Project or purpose where available. The FTX and ACX entries summarize the original descriptions. |
| amount | string | Exact decimal text in the original unit. Tallinn returns are negative. Missing amounts and unresolved conflicts stay blank. Read the note for conflicting figures. |
| currency | string | Currency code, symbol or cryptocurrency unit. The ARIA entries use GBP for £. ACX retains the dollar sign as printed. Keep units separate. |
| note | string | Source terms and qualifications for this record. |
| url | url | Address of the record or its original list. |
| locator | string | Location or identifier within the public source. |

## Rows

First 20 of 3538 rows. The whole table is the CSV.

| id | funder | program | kind | date | recipient | project | amount | currency | note | url | locator |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| bluedot-rapid-c8e139e847a9d1439c8d3d7e | BlueDot Impact | Rapid Grants | Listed grant | 2026-12 | Safwan Elhaj-Houssen | To book flight + rent (before it gets really expensive) for the Iliad intensive (since their grant is only paid a few days before program start) | 2150 | USD | BlueDot lists a month and amount. It gives no payment date. | https://bluedot.org/grants/rapid | Projects we've funded, Newest, entry 1 (Dec 2026) |
| bluedot-rapid-2ffd0ccb4100245208cba060 | BlueDot Impact | Rapid Grants | Listed grant | 2026-12 | James Zhang | Travel costs to London for private meetings, networking, and projects on West-China AI technical governance cooperation | 2100 | USD | BlueDot lists a month and amount. It gives no payment date. | https://bluedot.org/grants/rapid | Projects we've funded, Newest, entry 2 (Dec 2026) |
| bluedot-rapid-0d0e8a039e5d3e9c8dcf9757 | BlueDot Impact | Rapid Grants | Listed grant | 2026-12 | Yelarys Yertaiuly | Travel costs to attend ARBOx5, OAISI's alignment research bootcamp in Oxford (4–15 Jan 2027) | 1300 | USD | BlueDot lists a month and amount. It gives no payment date. | https://bluedot.org/grants/rapid | Projects we've funded, Newest, entry 3 (Dec 2026) |
| bluedot-rapid-2503500b56879e0d76572bb8 | BlueDot Impact | Rapid Grants | Listed grant | 2026-12 | Pieter Barkema | I’m requesting $200 in compute and $2000 in stipend to test whether asking a language model if it is being evaluated changes the signal that safety researchers try to measure, and how to solve it. | 2200 | USD | BlueDot lists a month and amount. It gives no payment date. | https://bluedot.org/grants/rapid | Projects we've funded, Newest, entry 4 (Dec 2026) |
| bluedot-rapid-1ba6b4b154fb63964eae3781 | BlueDot Impact | Rapid Grants | Listed grant | 2026-12 | Catherine Xu | Resources to learn more about safety. | 4300 | USD | BlueDot lists a month and amount. It gives no payment date. | https://bluedot.org/grants/rapid | Projects we've funded, Newest, entry 5 (Dec 2026) |
| bluedot-rapid-6795fad4769df928f202e80f | BlueDot Impact | Rapid Grants | Listed grant | 2026-12 | Vainateya Rangaraju | We're integrating our tool, Orbit, with Redwood's Control Tower, which would become the first open-source multi-agent control setting. | 1500 | USD | BlueDot lists a month and amount. It gives no payment date. | https://bluedot.org/grants/rapid | Projects we've funded, Newest, entry 6 (Dec 2026) |
| bluedot-rapid-ab011a921359826a3b20ecc4 | BlueDot Impact | Rapid Grants | Listed grant | 2026-12 | Daphne Charles | Compute and API credits for an AI Safety Camp project on serve-time secret loyalties | 2000 | USD | BlueDot lists a month and amount. It gives no payment date. | https://bluedot.org/grants/rapid | Projects we've funded, Newest, entry 7 (Dec 2026) |
| bluedot-rapid-09862348edf485fbef45ecbe | BlueDot Impact | Rapid Grants | Listed grant | 2026-12 | David Bravo Comas | Travel support to the AI Horizons Forum and a week of in-person meetings in the Bay Area | 1100 | USD | BlueDot lists a month and amount. It gives no payment date. | https://bluedot.org/grants/rapid | Projects we've funded, Newest, entry 8 (Dec 2026) |
| bluedot-rapid-2489a2935793fdc7a516603a | BlueDot Impact | Rapid Grants | Listed grant | 2026-12 | Elizabeth Tan | Funding to travel to Apollo Research Reinforcement Learning Dynamics workshop in Constellation, Berkeley | 2350 | USD | BlueDot lists a month and amount. It gives no payment date. | https://bluedot.org/grants/rapid | Projects we've funded, Newest, entry 9 (Dec 2026) |
| bluedot-rapid-a5060bd1900fbdacd8cee941 | BlueDot Impact | Rapid Grants | Listed grant | 2026-12 | Yuxiao Li | GPU compute to finish four AI safety interpretability papers from 16 researchers across four active teams, after our SPAR compute ran out mid-experiment. | 5000 | USD | BlueDot lists a month and amount. It gives no payment date. | https://bluedot.org/grants/rapid | Projects we've funded, Newest, entry 10 (Dec 2026) |
| bluedot-rapid-dbaf44ae33f85690dba16efd | BlueDot Impact | Rapid Grants | Listed grant | 2026-12 | Niranjan Deshpande | Compute for applying a technique from neuroimaging to build better steering vectors. | 9000 | USD | BlueDot lists a month and amount. It gives no payment date. | https://bluedot.org/grants/rapid | Projects we've funded, Newest, entry 11 (Dec 2026) |
| bluedot-rapid-6b2ed412d622ead2c4ac05dc | BlueDot Impact | Rapid Grants | Listed grant | 2026-12 | Aniruddh Pramod | 1 month of living costs (Dec 14- Jan 14) to continue secret loyalties research with Formation Research and decide my next step while my CTG is pending; returned if approved. | 7500 | USD | BlueDot lists a month and amount. It gives no payment date. | https://bluedot.org/grants/rapid | Projects we've funded, Newest, entry 12 (Dec 2026) |
| bluedot-rapid-609e960037a522d42139b3ea | BlueDot Impact | Rapid Grants | Listed grant | 2026-12 | Doug Strub | An expert panel on how Indo-Pacific countries can reduce catastrophic AI risks at the National Bureau of Asian Research’s annual Pacific Technology Policy Conference in Seattle in March 2027. | 15850 | USD | BlueDot lists a month and amount. It gives no payment date. | https://bluedot.org/grants/rapid | Projects we've funded, Newest, entry 13 (Dec 2026) |
| bluedot-rapid-eff7ac8b4549ee2cc2adb10e | BlueDot Impact | Rapid Grants | Listed grant | 2026-12 | Tim Farrelly and Daniel Gerlei | Three months of bridge funding to complete and release our pilot AI crisis simulation film and establish AI Global Initiative’s ongoing operations | 40000 | USD | BlueDot lists a month and amount. It gives no payment date. | https://bluedot.org/grants/rapid | Projects we've funded, Newest, entry 14 (Dec 2026) |
| bluedot-rapid-8d4ad5603cee7bad2085516a | BlueDot Impact | Rapid Grants | Listed grant | 2026-12 | Lydia Nottingham | Forward Pass Institute - Event Support | 20000 | USD | BlueDot lists a month and amount. It gives no payment date. | https://bluedot.org/grants/rapid | Projects we've funded, Newest, entry 15 (Dec 2026) |
| bluedot-rapid-07394e0cbdf126b1b9a7ee61 | BlueDot Impact | Rapid Grants | Listed grant | 2026-11 | Diego Müller | 3 months of full-time funding to build the Munich AI Safety Student Initiative and run compute verification research, plus GPU compute and API credits for experiments | 5550 | USD | BlueDot lists a month and amount. It gives no payment date. | https://bluedot.org/grants/rapid | Projects we've funded, Newest, entry 16 (Nov 2026) |
| bluedot-rapid-9c734943bc4e86137b071b41 | BlueDot Impact | Rapid Grants | Listed grant | 2026-11 | Deniz Bas | Travel and 3 nights' lodging (London-SF, Dec 11-14) to attend AI Horizons Forum | 2500 | USD | BlueDot lists a month and amount. It gives no payment date. | https://bluedot.org/grants/rapid | Projects we've funded, Newest, entry 17 (Nov 2026) |
| bluedot-rapid-0410e5f80e8e775c1d5f96ca | BlueDot Impact | Rapid Grants | Listed grant | 2026-11 | Calum Kessler | Travelling to SF for networking and projects in AI safety | 2000 | USD | BlueDot lists a month and amount. It gives no payment date. | https://bluedot.org/grants/rapid | Projects we've funded, Newest, entry 18 (Nov 2026) |
| bluedot-rapid-ee81b15c6a55e4804ed4efd8 | BlueDot Impact | Rapid Grants | Listed grant | 2026-11 | Anshuman Singh | Travel assitance for AI Horizons Forum in San Francisco: https://www.aihorizonsforum.org/ | 3750 | USD | BlueDot lists a month and amount. It gives no payment date. | https://bluedot.org/grants/rapid | Projects we've funded, Newest, entry 19 (Nov 2026) |
| bluedot-rapid-5a03b8a76192b61c09c7bc9d | BlueDot Impact | Rapid Grants | Listed grant | 2026-11 | Taras Kutsyk | Cloud GPU time to test inference- and training-time measures that keep AI agents from taking harmful shortcuts. | 3000 | USD | BlueDot lists a month and amount. It gives no payment date. | https://bluedot.org/grants/rapid | Projects we've funded, Newest, entry 20 (Nov 2026) |
