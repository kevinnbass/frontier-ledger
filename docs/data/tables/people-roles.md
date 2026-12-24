# Roles of people

Table `people-roles` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One role, office, lobbying entry or staff post of one person, as the source table prints it.

Note: people-roles joins people on person_id. Roles are copied from the other tables. Do not count them as separate facts.

- Rows: 469
- CSV: [people-roles.csv](people-roles.csv)
- Key: `person_id`, `where`, `role_as_printed`
- Shown on the site at: `#/people`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| person_id | people | person_id | 469 | 0 |
| organization_id | organizations | organization_id | 338 | 0 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| person_id | id | The site's key for the person; joins people.person_id. |
| person | string | The person's name. |
| where | string | Organization, firm or member the role is with. |
| organization_id | id | Key of the organization, where known. |
| kind | string | Kind of role: role, lobbyist or congress staff. |
| role_as_printed | string | The role as the source table prints it; copied, not a separate fact. |
| sources | list | Source addresses, separated by semicolons. |

## Rows

First 20 of 469 rows. The whole table is the CSV.

| person_id | person | where | organization_id | kind | role_as_printed | sources |
| --- | --- | --- | --- | --- | --- | --- |
| adam-hechavarria | Adam Hechavarria | Kountoupes Denham Carr & Reid, LLC | firm-kountoupes-denham-carr-reid-llc | lobbyist | Lobbyist for Anthropic, named on the registration of Jan 16, 2026 only | https://lda.gov/filings/public/filing/3dba673f-65d4-48b5-abdd-b2ab11c0fd82/print/ |
| adam-hechavarria | Adam Hechavarria | Todd Young | anthropic | congress staff | Legislative Director - Sen.Todd Young,R-IN | https://lda.gov/filings/public/filing/3dba673f-65d4-48b5-abdd-b2ab11c0fd82/print/ |
| adam-russell | Adam Russell | U.S. government |  | role | Chief vision officer, AI Safety Institute, named Apr. 16, 2024 under the Biden administration | https://www.nist.gov/node/1845811 |
| adam-russell | Adam Russell | Applied Research Laboratory for Intelligence and Security |  | role | Chief scientist earlier | https://umdrightnow.umd.edu/news-releases/umd-research-scientist-tapped-to-lead-new-federal-biomedical-agency |
| adam-russell | Adam Russell | University of Southern California |  | role | Distinguished Principal Scientist | https://www.isi.edu/directory/adam-russell/ |
| adam-russell | Adam Russell | National Science Foundation |  | role | On assignment, to lead X-Labs | https://www.isi.edu/directory/adam-russell/ |
| adrian-smith-jewett | Adrian Smith Jewett | Thorn Run Partners | firm-thorn-run-partners | lobbyist | Lobbyist for Anthropic, 2025 Q4, 2026 Q1, 2026 Q2, 2026 Q3 | https://lda.gov/filings/public/filing/d27fb382-5dd0-4b1c-9039-3a3b2c7ab9f7/print/ |
| ajeya-cotra | Ajeya Cotra | Coefficient Giving | coefficient | role | Open Philanthropy listed her as a research analyst by June 2017. She led its technical AI safety program in 2024 | https://web.archive.org/web/20170615161811/http://www.openphilanthropy.org/about/team; https://metr.org/team/ajeya-cotra/ |
| ajeya-cotra | Ajeya Cotra | Epoch AI | epoch | role | Board of directors | https://epoch.ai/about/team |
| ajeya-cotra | Ajeya Cotra | GovAI | govai | role | Advisory board, on a 2023 page | https://web.archive.org/web/20230225063243/https://www.governance.ai/people |
| ajeya-cotra | Ajeya Cotra | METR | metr | role | Technical staff | https://metr.org/team/ajeya-cotra/ |
| ajeya-cotra | Ajeya Cotra | Redwood Research | redwood | role | Adviser on Redwood’s March 2022 page. Director on the 2023 return and through August 2024 on the 2024 return | https://web.archive.org/web/20220301173344/https://www.redwoodresearch.org/; https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202413209349327491_public.xml; https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202503199349302920_public.xml |
| alberto-enrique-martinez | Alberto Enrique Martinez | Continental Strategy, LLC | firm-continental-strategy-llc | lobbyist | Lobbyist for Anthropic, 2025 Q2, 2025 Q3, 2025 Q4, 2026 Q1, 2026 Q2, 2026 Q3 | https://lda.gov/filings/public/filing/abc974e3-a2b3-41a8-aa82-08e2fae4756c/print/ |
| alex-tamkin | Alex Tamkin | Anthropic | anthropic | role | Research scientist | https://www.far.ai/author/alex-tamkin; https://web.archive.org/web/20230129162342/https://far.ai/ |
| alex-tamkin | Alex Tamkin | FAR.AI | farai | role | Research adviser, on a 2023 page | https://www.far.ai/author/alex-tamkin; https://web.archive.org/web/20230129162342/https://far.ai/ |
| ali-zaidi | Ali Zaidi | U.S. government |  | role | Assistant to the President and National Climate Advisor, under the Biden administration (White House page of Sept. 12, 2024) | https://bidenwhitehouse.archives.gov/briefing-room/statements-releases/2024/09/12/readout-of-white-house-roundtable-on-u-s-leadership-in-ai-infrastructure/ |
| ali-zaidi | Ali Zaidi | University of Pennsylvania |  | role | Practice professor | https://kleinmanenergy.upenn.edu/people/ali-zaidi/ |
| amaryllis-fox-kennedy | Amaryllis Fox Kennedy | U.S. government |  | role | Clandestine Service Officer, CIA 2003-2009 \| Deputy Director, National Intelligence 2025-2026 \| OMB Program Associate Director, Intelligence & International Affairs 2025-2026 \| President's Intelligence Advisory Board 2025-2026 | https://lda.gov/filings/public/filing/62079cf1-23ea-4988-918e-c690b0f61217/print/ |
| amaryllis-fox-kennedy | Amaryllis Fox Kennedy | Ballard Partners | firm-ballard-partners | lobbyist | Lobbyist for Anthropic, 2026 Q3 | https://lda.gov/filings/public/filing/62079cf1-23ea-4988-918e-c690b0f61217/print/ |
| amy-tejral | Amy Tejral | Avenue Solutions | firm-avenue-solutions | lobbyist | Lobbyist for Anthropic, 2026 Q1, 2026 Q2, 2026 Q3 | https://lda.gov/filings/public/filing/c252e4d1-6aa3-42e5-b21d-b4e6caf9c393/print/ |
