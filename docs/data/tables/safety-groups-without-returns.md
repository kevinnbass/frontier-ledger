# Groups without a return

Table `safety-groups-without-returns` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One group, project or fund named on this site with no US tax return of its own in safety-group-returns.

Note: Reasons are from pages read on Dec. 23, 2026. No return on file yet means that none was in the IRS lists for 2025 and 2026.

- Rows: 26
- CSV: [safety-groups-without-returns.csv](safety-groups-without-returns.csv)
- Key: `group`
- Shown on the site at: `#/analysis/safety-group-income`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| organization_id | organizations | organization_id | 14 | 0 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| group | string | Name of the group. |
| organization_id | id | Key in the organizations table, where the group has one. |
| reason | string | Why no return of its own is in safety-group-returns. |
| why | string | The reason in a sentence. |
| return_filed_by | string | Organization whose own return or accounts cover it, where one is known. |
| words_on_page | string | Words of the group’s or the host’s page that show it. |
| source_url | url | Address of that page. |
| read_on | date | Day the page was read. |

## Rows

All 26 rows.

| group | organization_id | reason | why | return_filed_by | words_on_page | source_url | read_on |
| --- | --- | --- | --- | --- | --- | --- | --- |
| CSET | cset | Part of another nonprofit | It is a research organization inside Georgetown University. Its money is inside the university’s return. | Georgetown University | A policy research organization within Georgetown University’s Walsh School of Foreign Service | https://cset.georgetown.edu/about-us/ | 2026-12-23 |
| Institute for AI Policy and Strategy (IAPS) | iaps | No return on file yet | It gives its own number, but no return under it is in the IRS lists read. |  | IAPS is a U.S. 501(c)(3) nonprofit with EIN 32-0839313 | https://www.iaps.ai/about | 2026-12-23 |
| Meridian Labs | meridianlabs | No return on file yet | It says it is a US charity. No return under its name is in the IRS lists read. |  | Meridian Labs is a 501(c)(3) non-profit | https://meridianlabs.ai/ | 2026-12-23 |
| AI Policy Network | client-66471 | No return on file yet | It says it is a US social welfare group. No return under its name is in the IRS lists read. |  | AIPN is a 501(c)(4) social-welfare organization | https://theaipn.org/about/ | 2026-12-23 |
| Guardrails Action | client-74573 | No return on file yet | It says it is a US social welfare group. No return under its name is in the IRS lists read. |  | Guardrails Action is a 501(c)(4) social welfare organization | https://guardrailsaction.org/ | 2026-12-23 |
| Apollo Research | apollo | Company | It became a public benefit corporation, which files no public return. |  | We became a Public Benefit Corporation | https://www.apolloresearch.ai/about | 2026-12-23 |
| EquiStamp | equistamp | Company | It is a company, which files no public return. |  | EquiStamp is in the process of becoming a Public Benefit Corporation | https://www.equistamp.com/ | 2026-12-23 |
| 80,000 Hours | k80 | Foreign organization | It is a not-for-profit company in England and Wales. Until April 2025 it was a project of Effective Ventures. | Effective Ventures | 80,000 Hours Limited is a not-for-profit company limited by guarantee registered in England and Wales | https://80000hours.org/about/credibility/ | 2026-12-23 |
| CeSIA | cesia | Foreign organization | It is a French association. |  | CeSIA is a French nonprofit (association loi 1901) | https://cesia.org/en/a-propos/ | 2026-12-23 |
| SaferAI | saferai | Foreign organization | It is a French nonprofit. |  | SaferAI is a registered French nonprofit | https://www.safer-ai.org/about | 2026-12-23 |
| Forethought |  | Foreign organization | It is a nonprofit company in Oxford, UK. |  | We are a non-profit company based in Oxford, UK | https://www.forethought.org/about | 2026-12-23 |
| London Initiative for Safe AI |  | Foreign organization | It is a charity in England and Wales. |  | London Initiative for Safe AI (LISA) is the trading name of Safe AI London Ltd, a charity registered with the Charity Commission for England and Wales | https://www.safeai.org.uk/ | 2026-12-23 |
| Arcadia Impact |  | Foreign organization | It is a charity in England and Wales. |  | Registered charity in England and Wales (Charity Number: 1212323) | https://www.arcadiaimpact.org/ | 2026-12-23 |
| Meridian (Cambridge, UK) |  | Foreign organization | It is a UK community interest company. |  | Meridian is a Community Interest Company registered as Meridian Impact CIC at Companies House | https://www.meridiancambridge.org/ | 2026-12-23 |
| Simon Institute for Longterm Governance |  | Foreign organization | It is a Swiss nonprofit. |  | SI is a registered Swiss non-profit | https://simoninstitute.ch/about | 2026-12-23 |
| BlueDot Impact (UK company) |  | Foreign organization | The UK company files no US return. Its US charity is in the table of returns. | BlueDot Impact US | BlueDot Impact operates as BlueDot Impact Ltd, a UK CLG | https://bluedot.org/about | 2026-12-23 |
| Geodesic Research |  | Part of another nonprofit | It is a project of a UK community interest company. | Meridian (Cambridge, UK) | Geodesic Research is a project of Meridian Impact CIC | http://geodesicresearch.ai/ | 2026-12-23 |
| The Vista Institute for AI Policy |  | Part of another nonprofit | It is a project that Rethink Priorities sponsors. | Rethink Priorities | The Vista Institute for AI Policy is a fiscally sponsored project of Rethink Priorities, EIN 84-3896318 | https://vistainstituteai.org/ | 2026-12-23 |
| Transformer |  | Part of another nonprofit | It is a publication of the Tarbell Center. | Tarbell Center for AI Journalism | Transformer is a project of the Tarbell Center for AI Journalism | https://www.transformernews.ai/about | 2026-12-23 |
| AI Digest |  | Part of another nonprofit | It is a project of Sage, the charity that also runs AI Village. | Sage Future (AI Village) | AI Digest is a project of Sage, a US charity | https://theaidigest.org/about | 2026-12-23 |
| Center for Human-Compatible AI |  | Part of another nonprofit | It is a research group based at the University of California, Berkeley. | University of California, Berkeley | CHAI is a multi-institution research group based at UC Berkeley | https://humancompatible.ai/about/ | 2026-12-23 |
| Canary | canary | Joint project | It is a joint project of RAND and METR. Both file returns. | RAND Corporation; METR | Canary is a collaboration between RAND and METR | https://www.rand.org/global-and-emerging-risks/centers/ai-security-and-technology/projects/canary.html | 2026-12-23 |
| FMF AI Safety Fund | fmf_aisf | Fund run by another nonprofit | The Frontier Model Forum runs it. The Meridian Institute ran it before. | Frontier Model Forum | the FMF has managed the fund directly since Meridian announced in June of 2025 | https://www.frontiermodelforum.org/ai-safety-fund/ | 2026-12-23 |
| Survival and Flourishing Fund | sff | Fund that holds no money | It calls itself a virtual fund that helps donors decide. It is not a payer. |  | Survival and Flourishing Fund is a “virtual fund” | https://survivalandflourishing.fund/about | 2026-12-23 |
| The Audacious Project | audacious | Fund run by another nonprofit | It is housed at TED. | TED | Housed at TED, the nonprofit | https://www.audaciousproject.org/about | 2026-12-23 |
| EA Funds |  | Fund run by another nonprofit | It is run by the Centre for Effective Altruism, whose US charity is in the table of returns. | Centre for Effective Altruism Inc | Centre for Effective Altruism, Inc. is a registered Section 501(c)(3) public charity in the United States (EIN 33-3737390) | https://funds.effectivealtruism.org/ | 2026-12-23 |
