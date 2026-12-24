# Witnesses at the rogue AI hearing

Table `rogue-ai-witnesses` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One witness at the Senate Homeland Security subcommittee hearing on rogue AI of Sept. 30, 2026, as the committee page lists them.

Note: Compiled for this site from the saved official page (sources/edition-hearings-20261219). A witness list shows who testified, not what was said; no official transcript with page numbers is saved, so no words are quoted.

- Rows: 5
- CSV: [rogue-ai-witnesses.csv](rogue-ai-witnesses.csv)
- Key: `key`
- Shown on the site at: `#/analysis/rogue-ai-hearing`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| organization_key | organizations | organization_id | 2 | 0 |
| official_url | hearings | official_url | 5 | 0 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| key | id | Row key, RW1 to RW5 in the order the committee page lists the witnesses. |
| date | date | The hearing's date as the official page prints it, written YYYY-MM-DD. |
| chamber | string | Senate or House. |
| committee | string | The full committee as the official page prints it. |
| subcommittee | string | The subcommittee as printed; empty for a full-committee hearing. |
| hearing_title | string | The hearing's title as the official page prints it. |
| witness | string | The witness's name as printed, without the honorific (Mr., Dr., The Honorable). |
| witness_title | string | The witness's title as the official page prints it. |
| organization | string | The organization printed with the witness; empty when the page prints none beside a former office. |
| organization_key | id | The organization's organization_id in the site's table organizations; empty when the site has none. |
| testimony_url | url | Address of the written testimony as the official page links it; for the printed hearing, the printed hearing itself. |
| official_url | url | Address of the official hearing page the row was read from. |

## Rows

All 5 rows.

| key | date | chamber | committee | subcommittee | hearing_title | witness | witness_title | organization | organization_key | testimony_url | official_url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| RW1 | 2026-09-30 | Senate | U.S. Senate Committee on Homeland Security & Governmental Affairs | Subcommittee on Disaster Management, District of Columbia, and Census | Rogue AI: Securing the Homeland Against AI Agent Attacks | Chris Painter | President | Model Evaluation and Threat Research (METR) | metr | https://www.hsgac.senate.gov/subcommittees/dmdcc/hearings/rogue-ai-securing-the-homeland-against-ai-agent-attacks/chris-painter-testimony/ | https://www.hsgac.senate.gov/subcommittees/dmdcc/hearings/rogue-ai-securing-the-homeland-against-ai-agent-attacks/ |
| RW2 | 2026-09-30 | Senate | U.S. Senate Committee on Homeland Security & Governmental Affairs | Subcommittee on Disaster Management, District of Columbia, and Census | Rogue AI: Securing the Homeland Against AI Agent Attacks | Marius Hobbhahn | Chief Executive Officer | Apollo Research | apollo | https://www.hsgac.senate.gov/subcommittees/dmdcc/hearings/rogue-ai-securing-the-homeland-against-ai-agent-attacks/marius-hobbhahn-testimony/ | https://www.hsgac.senate.gov/subcommittees/dmdcc/hearings/rogue-ai-securing-the-homeland-against-ai-agent-attacks/ |
| RW3 | 2026-09-30 | Senate | U.S. Senate Committee on Homeland Security & Governmental Affairs | Subcommittee on Disaster Management, District of Columbia, and Census | Rogue AI: Securing the Homeland Against AI Agent Attacks | Paul Ohm | Professor of Law | Georgetown University Law Center |  | https://www.hsgac.senate.gov/subcommittees/dmdcc/hearings/rogue-ai-securing-the-homeland-against-ai-agent-attacks/paul-ohm-testimony/ | https://www.hsgac.senate.gov/subcommittees/dmdcc/hearings/rogue-ai-securing-the-homeland-against-ai-agent-attacks/ |
| RW4 | 2026-09-30 | Senate | U.S. Senate Committee on Homeland Security & Governmental Affairs | Subcommittee on Disaster Management, District of Columbia, and Census | Rogue AI: Securing the Homeland Against AI Agent Attacks | Kurt Gaudette | Senior Vice President | Dragos |  | https://www.hsgac.senate.gov/subcommittees/dmdcc/hearings/rogue-ai-securing-the-homeland-against-ai-agent-attacks/kurt-gaudette-testimony-2/ | https://www.hsgac.senate.gov/subcommittees/dmdcc/hearings/rogue-ai-securing-the-homeland-against-ai-agent-attacks/ |
| RW5 | 2026-09-30 | Senate | U.S. Senate Committee on Homeland Security & Governmental Affairs | Subcommittee on Disaster Management, District of Columbia, and Census | Rogue AI: Securing the Homeland Against AI Agent Attacks | Daniel Kokotajlo | Executive Director | AI Futures Project |  | https://www.hsgac.senate.gov/subcommittees/dmdcc/hearings/rogue-ai-securing-the-homeland-against-ai-agent-attacks/daniel-kokotajlo-testimony/ | https://www.hsgac.senate.gov/subcommittees/dmdcc/hearings/rogue-ai-securing-the-homeland-against-ai-agent-attacks/ |
