# Who answered which request

Table `ai-rule-commenters` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One commenter, with a column for each request.

Note: A dash means that no comment was found, not that none was sent. Some comments go in by email or under a trade association’s name.

- Rows: 48
- CSV: [ai-rule-commenters.csv](ai-rule-commenters.csv)
- Key: `commenter`
- Shown on the site at: `#/analysis/who-answers-ai-rules`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| commenter | string | Commenter, under one name in every row. A comment by a company it owned on that day counts for it. |
| commenter_kind | string | Company: one of the 16 this site looked for. Company, not on the list: another company. Else policy or research group, or trade association. The groups are this site’s own. |
| organization_id | id | Key of the organization on this site. Blank where the site has no page for it. |
| answered_of_searched | integer | Requests answered, among those searched one by one (fully_searched is Yes in the table of requests). Use this one to compare commenters. |
| answered_own_name | integer | The same, without comments in the name of a company it owns. |
| requests_answered | integer | Requests with at least one comment by this commenter in the table of comments. |
| comments | integer | Comments by this commenter in the table of comments. |
| first | date | Earliest date among them. |
| last | date | Latest date among them. |
| bis_chips_2022 | string | Export controls on advanced chips, October 2022 rule (BIS-2022-0025, closed 2023-01-31). Yes: a comment is listed. A dash: none was found. |
| pto_inventors | string | AI and inventorship (PTO-P-2022-0045, closed 2023-05-15). Yes: a comment is listed. A dash: none was found. |
| ntia_accountability | string | AI accountability policy (NTIA-2023-0005, closed 2023-06-12). Yes: a comment is listed. A dash: none was found. |
| ostp_priorities | string | National priorities for AI (OSTP-TECH-2023-0007, closed 2023-07-07). Yes: a comment is listed. A dash: none was found. |
| omb_agency_ai | string | Agency use of AI, draft memorandum (OMB-2023-0020, closed 2023-12-05). Yes: a comment is listed. A dash: none was found. |
| colc_copyright | string | AI and copyright (COLC-2023-0006, closed 2023-12-06). Yes: a comment is listed. A dash: none was found. |
| bis_chips_2023 | string | Export controls on advanced chips, October 2023 rule (BIS-2022-0025, closed 2024-01-17). Yes: a comment is listed. A dash: none was found. |
| bis_tools_2023 | string | Export controls on chip-making tools, October 2023 rule (BIS-2023-0016, closed 2024-01-17). Yes: a comment is listed. A dash: none was found. |
| nist_eo | string | NIST’s work under the 2023 AI order (NIST-2023-0009, closed 2024-02-02). Yes: a comment is listed. A dash: none was found. |
| ntia_open_weights | string | AI models with widely available weights (NTIA-2023-0009, closed 2024-03-27). Yes: a comment is listed. A dash: none was found. |
| doc_iaas | string | Rules for cloud providers on foreign customers and AI training (DOC-2021-0007, closed 2024-04-29). Yes: a comment is listed. A dash: none was found. |
| omb_procurement | string | Buying AI for the government (OMB-2024-0004, closed 2024-04-29). Yes: a comment is listed. A dash: none was found. |
| nist_drafts | string | Four draft documents on generative AI (NIST-2024-0001, closed 2024-06-02). Yes: a comment is listed. A dash: none was found. |
| pto_guidance | string | Patents on inventions made with AI, guidance (PTO-P-2023-0043, closed 2024-06-20). Yes: a comment is listed. A dash: none was found. |
| doc_open_data | string | AI and open government data (DOC-2024-0007, closed 2024-07-16). Yes: a comment is listed. A dash: none was found. |
| pto_prior_art | string | AI and what counts as a new invention (PTO-P-2023-0044, closed 2024-07-29). Yes: a comment is listed. A dash: none was found. |
| treasury_finance | string | AI in financial services (TREAS-DO-2024-0011, closed 2024-08-12). Yes: a comment is listed. A dash: none was found. |
| aisi_misuse | string | Misuse risk of foundation models, draft NIST AI 800-1 (NIST-2024-0002, closed 2024-09-09). Yes: a comment is listed. A dash: none was found. |
| bis_reporting | string | Reporting on advanced AI models and computing clusters (BIS-2024-0047, closed 2024-10-11). Yes: a comment is listed. A dash: none was found. |
| pto_eligibility | string | What can be patented, AI update (PTO-P-2024-0026, closed 2024-10-16). Yes: a comment is listed. A dash: none was found. |
| ntia_data_centers | string | Data center growth and security (NTIA-2024-0002, closed 2024-11-04). Yes: a comment is listed. A dash: none was found. |
| nist_bio | string | Safety of chemical and biological AI models (NIST-2024-0004, closed 2024-12-03). Yes: a comment is listed. A dash: none was found. |
| bis_due_diligence | string | Due diligence for makers of advanced chips (BIS-2024-0055, closed 2025-03-14). Yes: a comment is listed. A dash: none was found. |
| bis_foreign_chips | string | Foreign-made chips and chip tools, December 2024 rule (BIS-2024-0028, closed 2025-03-14). Yes: a comment is listed. A dash: none was found. |
| aisi_misuse_2 | string | Misuse risk of foundation models, second draft of NIST AI 800-1 (NIST-2025-0001, closed 2025-03-15). Yes: a comment is listed. A dash: none was found. |
| ostp_action_plan | string | AI Action Plan (NSF-2025-OGC-0002, closed 2025-03-15). Yes: a comment is listed. A dash: none was found. |
| bis_diffusion | string | AI diffusion rule (BIS-2025-0001, closed 2025-05-15). Yes: a comment is listed. A dash: none was found. |
| ostp_rules | string | Federal rules that hinder AI (OSTP-TECH-2025-0067, closed 2025-10-27). Yes: a comment is listed. A dash: none was found. |
| ita_exports | string | American AI Exports Program (ITA-2025-0070, closed 2025-12-13). Yes: a comment is listed. A dash: none was found. |
| nist_agents | string | Security of AI agents (NIST-2025-0035, closed 2026-03-09). Yes: a comment is listed. A dash: none was found. |
| bis_remote | string | Remote access to advanced chips (BIS-2026-0628, comments due 2027-01-19). Yes: a comment is listed. A dash: none was found. |

## Rows

All 48 rows.

| commenter | commenter_kind | organization_id | answered_of_searched | answered_own_name | requests_answered | comments | first | last | bis_chips_2022 | pto_inventors | ntia_accountability | ostp_priorities | omb_agency_ai | colc_copyright | bis_chips_2023 | bis_tools_2023 | nist_eo | ntia_open_weights | doc_iaas | omb_procurement | nist_drafts | pto_guidance | doc_open_data | pto_prior_art | treasury_finance | aisi_misuse | bis_reporting | pto_eligibility | ntia_data_centers | nist_bio | bis_due_diligence | bis_foreign_chips | aisi_misuse_2 | ostp_action_plan | bis_diffusion | ostp_rules | ita_exports | nist_agents | bis_remote |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| IBM | Company |  | 18 | 17 | 19 | 23 | 2023-05-15 | 2025-12-13 | – | Yes | Yes | Yes | Yes | – | – | – | Yes | Yes | Yes | Yes | Yes | Yes | Yes | Yes | Yes | Yes | Yes | Yes | – | – | – | – | – | Yes | – | – | Yes | Yes | – |
| Google | Company | google | 16 | 16 | 18 | 19 | 2023-05-15 | 2026-03-09 | – | Yes | Yes | Yes | Yes | Yes | – | – | Yes | Yes | Yes | Yes | Yes | Yes | – | Yes | Yes | Yes | – | – | – | – | – | – | – | Yes | – | Yes | Yes | Yes | – |
| Microsoft | Company | microsoft | 16 | 15 | 17 | 22 | 2023-05-15 | 2026-03-09 | – | Yes | Yes | Yes | Yes | – | Yes | – | Yes | Yes | Yes | Yes | Yes | – | Yes | Yes | Yes | – | – | – | – | – | – | – | – | Yes | – | Yes | Yes | Yes | – |
| OpenAI | Company | openai | 11 | 11 | 13 | 14 | 2023-06-12 | 2026-03-09 | – | – | Yes | – | Yes | Yes | – | – | Yes | Yes | – | – | Yes | – | Yes | – | – | – | Yes | – | Yes | – | – | – | – | Yes | – | Yes | Yes | Yes | – |
| Amazon | Company | amazon | 10 | 6 | 11 | 11 | 2023-10-30 | 2025-04-16 | – | – | – | Yes | – | – | – | – | Yes | – | Yes | Yes | Yes | Yes | – | – | – | Yes | – | Yes | – | – | – | – | – | Yes | – | – | Yes | Yes | – |
| Intel | Company |  | 10 | 10 | 11 | 11 | 2023-01-31 | 2026-03-09 | Yes | – | Yes | Yes | – | – | Yes | – | Yes | Yes | – | – | Yes | – | – | – | – | – | Yes | – | – | – | – | – | – | Yes | – | – | Yes | Yes | – |
| Anthropic | Company | anthropic | 9 | 9 | 11 | 11 | 2023-06-15 | 2026-03-09 | – | – | Yes | Yes | – | Yes | – | – | Yes | Yes | – | – | Yes | – | – | – | – | – | Yes | – | – | – | – | – | – | Yes | – | Yes | Yes | Yes | – |
| Hugging Face | Company |  | 8 | 8 | 9 | 9 | 2023-06-15 | 2025-04-16 | – | – | Yes | – | Yes | – | – | – | Yes | Yes | – | – | Yes | – | – | – | – | Yes | Yes | – | – | – | – | – | – | Yes | – | – | – | Yes | – |
| Palantir | Company |  | 8 | 8 | 9 | 9 | 2023-06-15 | 2025-12-11 | – | – | Yes | Yes | Yes | – | – | – | Yes | – | – | Yes | – | – | – | – | – | – | – | – | – | – | – | – | – | Yes | – | Yes | Yes | Yes | – |
| Scale AI | Company | scale | 7 | 7 | 8 | 8 | 2023-06-15 | 2025-03-15 | – | – | Yes | Yes | Yes | – | – | – | Yes | – | – | Yes | – | – | Yes | – | – | – | – | – | – | – | – | – | – | Yes | – | – | Yes | – | – |
| Meta | Company | meta | 5 | 5 | 6 | 6 | 2024-02-02 | 2025-10-27 | – | – | – | – | – | – | – | – | Yes | Yes | – | – | Yes | – | – | – | – | Yes | – | – | – | – | – | – | – | Yes | – | Yes | – | – | – |
| Cohere | Company |  | 3 | 3 | 4 | 4 | 2023-06-14 | 2025-03-15 | – | – | – | Yes | – | – | – | – | – | Yes | – | – | – | – | – | – | – | Yes | – | – | – | – | – | – | – | Yes | – | – | – | – | – |
| Andreessen Horowitz (a16z) | Company |  | 2 | 2 | 3 | 3 | 2024-03-27 | 2025-03-14 | – | – | – | – | – | – | – | – | – | Yes | – | – | – | – | – | – | Yes | – | – | – | – | – | – | – | – | Yes | – | – | – | – | – |
| AMD | Company |  | 2 | 2 | 2 | 2 | 2024-01-17 | 2025-12-13 | – | – | – | – | – | – | Yes | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | Yes | – | – |
| Nvidia | Company | nvidia | 1 | 1 | 1 | 1 | 2024-02-02 | 2024-02-02 | – | – | – | – | – | – | – | – | Yes | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – |
| xAI | Company | xai | 0 | 0 | 0 | 0 |  |  | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – |
| Booz Allen Hamilton | Company, not on the list |  | 9 | 9 | 10 | 10 | 2023-06-15 | 2026-03-09 | – | – | Yes | Yes | Yes | – | – | – | – | – | – | Yes | Yes | – | – | – | Yes | – | – | – | – | – | – | – | – | Yes | – | Yes | Yes | Yes | – |
| CSET | Policy or research group | cset | 11 | 11 | 12 | 12 | 2023-06-12 | 2026-03-09 | – | – | Yes | Yes | Yes | – | Yes | – | Yes | Yes | Yes | – | – | – | Yes | – | – | Yes | – | – | – | Yes | – | – | – | Yes | – | – | – | Yes | – |
| Center for AI Policy | Policy or research group | caip | 9 | 9 | 10 | 10 | 2023-10-30 | 2025-04-16 | – | – | – | Yes | – | – | – | – | Yes | Yes | Yes | – | Yes | – | – | – | – | Yes | Yes | – | – | Yes | – | – | Yes | Yes | – | – | – | – | – |
| Future of Life Institute | Policy or research group | fli | 9 | 9 | 10 | 10 | 2023-12-06 | 2026-03-07 | – | – | – | – | Yes | – | Yes | – | Yes | Yes | – | Yes | Yes | – | – | – | – | – | Yes | – | – | Yes | – | – | – | Yes | – | – | – | Yes | – |
| GovAI | Policy or research group | govai | 7 | 7 | 7 | 9 | 2023-06-12 | 2024-10-22 | – | – | Yes | Yes | – | – | Yes | – | Yes | – | – | – | Yes | – | – | – | – | Yes | Yes | – | – | – | – | – | – | – | – | – | – | – | – |
| Center for a New American Security | Policy or research group | cnas | 6 | 6 | 7 | 7 | 2023-10-30 | 2026-03-09 | – | – | – | Yes | – | – | – | – | – | Yes | – | – | – | – | – | – | – | Yes | – | – | Yes | – | – | – | – | Yes | – | – | Yes | Yes | – |
| Institute for AI Policy and Strategy | Policy or research group | iaps | 6 | 6 | 7 | 7 | 2024-01-17 | 2025-12-13 | – | – | – | – | – | – | Yes | – | Yes | – | Yes | – | – | – | – | – | – | Yes | Yes | – | – | – | – | – | – | Yes | – | – | Yes | – | – |
| Control AI | Policy or research group | client-67891 | 5 | 5 | 6 | 8 | 2024-02-01 | 2026-03-09 | – | – | – | – | – | – | – | – | Yes | – | – | – | Yes | – | – | – | – | – | Yes | – | – | Yes | – | – | – | Yes | – | – | – | Yes | – |
| MLCommons | Policy or research group | mlcommons | 5 | 5 | 6 | 6 | 2023-07-07 | 2025-04-16 | – | – | – | Yes | – | – | – | – | Yes | Yes | – | – | – | – | Yes | – | – | Yes | – | – | – | – | – | – | – | Yes | – | – | – | – | – |
| RAND | Policy or research group | rand | 4 | 4 | 5 | 6 | 2024-01-17 | 2025-04-16 | – | – | – | – | – | – | Yes | – | – | Yes | – | – | Yes | – | – | – | Yes | – | – | – | – | – | – | – | – | Yes | – | – | – | – | – |
| Foundation for American Innovation | Policy or research group | fai | 4 | 4 | 4 | 4 | 2023-07-07 | 2026-03-09 | – | – | – | Yes | Yes | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | Yes | – | Yes | – |
| SaferAI | Policy or research group | saferai | 4 | 4 | 4 | 4 | 2023-06-15 | 2025-03-19 | – | – | Yes | Yes | – | – | – | – | Yes | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | Yes | – | – | – | – | – | – |
| METR | Policy or research group | metr | 3 | 3 | 4 | 4 | 2024-06-02 | 2025-03-15 | – | – | – | – | – | – | – | – | – | – | – | – | Yes | – | – | – | – | Yes | Yes | – | – | – | – | – | – | Yes | – | – | – | – | – |
| Apollo Research | Policy or research group | apollo | 3 | 3 | 3 | 3 | 2024-02-02 | 2024-06-27 | – | – | – | – | – | – | – | – | Yes | – | – | – | Yes | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | Yes | – |
| Center for AI Safety | Policy or research group | cais | 3 | 3 | 3 | 3 | 2023-06-15 | 2024-02-02 | – | – | Yes | Yes | – | – | – | – | Yes | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – |
| Institute for Progress | Policy or research group | ifp | 2 | 2 | 3 | 3 | 2023-10-30 | 2025-12-12 | – | – | – | Yes | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | Yes | – | – | Yes | – | – |
| OpenMined | Policy or research group | openmined | 2 | 2 | 3 | 3 | 2023-06-15 | 2025-03-15 | – | – | Yes | Yes | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | Yes | – | – | – | – | – |
| Foundation for Defense of Democracies | Policy or research group | fdd | 2 | 2 | 2 | 2 | 2026-03-09 | 2026-03-09 | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | Yes | Yes | – |
| Palisade Research | Policy or research group | palisade | 2 | 2 | 2 | 2 | 2024-10-22 | 2026-03-09 | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | Yes | – | – | – | – | – | – | – | – | – | – | Yes | – |
| Americans for Responsible Innovation | Policy or research group | ari | 1 | 1 | 2 | 2 | 2025-03-14 | 2025-12-10 | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | Yes | – | – | Yes | – | – |
| Encode | Policy or research group | encode | 1 | 1 | 2 | 2 | 2024-10-22 | 2025-03-15 | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | Yes | – | – | – | – | – | – | Yes | – | – | – | – | – |
| SecureBio | Policy or research group | securebio | 1 | 1 | 2 | 2 | 2024-02-03 | 2025-03-15 | – | – | – | – | – | – | – | – | Yes | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | Yes | – | – | – | – | – |
| Alignment Research Center | Policy or research group | arc | 1 | 1 | 1 | 1 | 2023-06-15 | 2023-06-15 | – | – | Yes | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – |
| American Civil Liberties Union | Policy or research group | client-102662 | 1 | 1 | 1 | 1 | 2023-12-05 | 2023-12-05 | – | – | – | – | Yes | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – |
| FAR.AI | Policy or research group | farai | 1 | 1 | 1 | 1 | 2024-05-31 | 2024-05-31 | – | – | – | – | – | – | – | – | – | – | – | – | Yes | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – |
| Hudson Institute | Policy or research group | hudson | 1 | 1 | 1 | 1 | 2024-06-20 | 2024-06-20 | – | – | – | – | – | – | – | – | – | – | – | – | – | Yes | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – |
| Center for AI Safety Action Fund | Policy or research group | caisaf | 0 | 0 | 1 | 1 | 2025-05-21 | 2025-05-21 | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | Yes | – | – | – | – | – |
| The AI Policy Network | Policy or research group | client-66471 | 0 | 0 | 1 | 1 | 2025-04-16 | 2025-04-16 | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | Yes | – | – | – | – | – |
| Transluce | Policy or research group | transluce | 0 | 0 | 1 | 1 | 2025-04-16 | 2025-04-16 | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | – | Yes | – | – | – | – | – |
| BSA \| The Software Alliance | Trade association | client-110754 | 14 | 14 | 15 | 15 | 2023-06-15 | 2026-03-09 | – | – | Yes | Yes | Yes | – | Yes | – | Yes | Yes | Yes | Yes | Yes | – | – | Yes | – | Yes | – | – | – | – | – | – | – | Yes | – | Yes | Yes | Yes | – |
| Software & Information Industry Association | Trade association | client-156026 | 13 | 13 | 14 | 14 | 2023-06-12 | 2026-03-09 | – | – | Yes | Yes | Yes | – | Yes | – | Yes | Yes | Yes | Yes | Yes | – | – | – | – | Yes | – | – | – | – | – | – | – | Yes | – | Yes | Yes | Yes | – |
| U.S. Chamber of Commerce | Trade association | client-146969 | 8 | 8 | 9 | 9 | 2024-03-27 | 2025-12-11 | – | – | – | – | – | – | – | – | – | Yes | Yes | – | – | Yes | – | – | Yes | Yes | Yes | – | – | – | – | – | – | Yes | – | Yes | Yes | – | – |
