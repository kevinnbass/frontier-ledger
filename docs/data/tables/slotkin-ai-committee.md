# Proposals for AI committees

Table `slotkin-ai-committee` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One public document from Senator Elissa Slotkin’s office or the separate resolution Senator Ruben Gallego submitted.

Note: The seat split appears in Slotkin’s proposed conference rule. It gives no vote tally. Her Dec. 10, 2026 statement describes an incoming Senate Democratic caucus vote. These records do not establish congressional action creating a joint committee. The Gallego resolution concerns a separate Senate committee.

- Rows: 5
- CSV: [slotkin-ai-committee.csv](slotkin-ai-committee.csv)
- Key: `source_id`
- Shown on the site at: `#/analysis/slotkin-ai-committee`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| bioguide | members | bioguide | 5 | 0 |
| congress,bill | ai-bills | congress,bill | 1 | 0 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| source_id | id | Short key for this public document. |
| date | date | Date of the record. |
| member_key | id | The site's short key for the member, used in the address of the member's page (#/member/<key>). |
| stage | string | Role of this record in the proposal, statement or separate Senate resolution. |
| document | string | Short title or resolution number for this record. |
| place | string | Pages, sections or release to read for the summary. |
| short | string | Condensed reading of this document. |
| summary | string | Summary of this document within the dated record. |
| date_label | string | Record date as printed in the comparison. |
| member | string | The member's name as the site shows it. |
| bioguide | id | The member's Bioguide ID, the identifier Congress assigns to each member. |
| congress | integer | Congress in which Gallego submitted the resolution. Blank for the other records. |
| bill | string | Senate resolution number, only for Gallego’s proposal. |
| panel_congress | integer | Congress proposed for establishing the panel, only where read from a draft or resolution. |
| draft_rule | string | Senate Democratic Conference rule Slotkin proposed changing. Blank outside the draft. |
| draft_paragraph | integer | Paragraph number in the proposed addition to that rule. Blank outside the draft. |
| seats | integer | Total seats in Slotkin’s proposed House and Senate panel. Blank outside the draft. |
| democrats | integer | Democratic seats in Slotkin’s draft. Blank outside the draft. |
| republicans | integer | Republican seats in Slotkin’s draft. Blank outside the draft. |
| max_senators | integer | Upper limit on senators in Gallego’s separate resolution. Blank elsewhere. |
| original_url | url | Direct link to the complete government document. |
| original_sha256 | id | SHA-256 of the complete saved government document. |
| saved_utc | string | UTC timestamp when this government document was saved. |

## Rows

All 5 rows.

| source_id | date | member_key | stage | document | place | short | summary | date_label | member | bioguide | congress | bill | panel_congress | draft_rule | draft_paragraph | seats | democrats | republicans | max_senators | original_url | original_sha256 | saved_utc |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| S17 | 2026-12-02 | slotkin | Rules proposal | Letter and draft rule | pp. 1–2 | Proposed a panel to draft legislation for both chambers. | The draft would direct Senate Democrats to work with Senate Republicans and House leaders on a joint panel. Slotkin said both chambers would need to act. | Dec. 2, 2026 | Elissa Slotkin | S001208 |  |  | 120 | Rule X | 12 | 18 | 10 | 8 |  | https://www.slotkin.senate.gov/wp-content/uploads/2026/12/Proposed-AI-Joint-Select-Committee-Rules-Change.pdf | f7923936c5039a7d61338678254fe5fc74c248a5030ce747afe1f746dfa7033a | 2026-12-10T19:37:49Z |
| S07 | 2026-12-07 | slotkin | Public plan | Plan announcement | Office release | Paired the panel with an AI Bill of Rights. | Her public plan paired the committee proposal with an AI Bill of Rights and duties for companies and government. | Dec. 7, 2026 | Elissa Slotkin | S001208 |  |  |  |  |  |  |  |  |  | https://www.slotkin.senate.gov/2026/12/07/slotkin-rolls-out-ai-plan-for-critical-ai-oversight-an-ai-bill-of-rights-and-corporate-accountability/ | 9027a57c4e65db17f168a1a926edfe4194efc43e8ca52368f538f24fc6739dbd | 2026-12-10T19:35:03Z |
| S08 | 2026-12-07 | slotkin | Plan details | Plan fact sheet | p. 1 | Called for legislative authority for a bipartisan committee. | The fact sheet first called for an immediate pause on frontier AI development, on building data centers until states set guardrails, and on selling the highest-capacity chips to China. It called for a bipartisan panel with legislative authority and separately proposed an independent AI safety agency. | Dec. 7, 2026 | Elissa Slotkin | S001208 |  |  |  |  |  |  |  |  |  | https://www.slotkin.senate.gov/wp-content/uploads/2026/12/2026.12.7-AI-Plan-Fact-Sheet.pdf | 3d562e6d25bc70dfa9b5a24589832e2a0a32694aa458420495df8a7756c9529f | 2026-12-10T19:35:16Z |
| S01 | 2026-12-10 | slotkin | Office statement | Caucus vote statement | Office release | Said the incoming Senate Democratic caucus voted for the panel. | Slotkin said the incoming Senate Democratic caucus voted to create the committee. She still sought support from Senate Republicans and the House. | Dec. 10, 2026 | Elissa Slotkin | S001208 |  |  |  |  |  |  |  |  |  | https://www.slotkin.senate.gov/2026/12/10/slotkin-statement-on-the-advancement-of-her-joint-select-committee-on-ai/ | a6050d43d328da1d375b4c09ab1e30a81d148209333601d5571123255a0630f4 | 2026-12-10T19:34:13Z |
| S27 | 2026-09-29 | gallego | Senate resolution | S.Res. 918 | §§ 2–3 | Proposed a Senate committee. | Gallego submitted a separate resolution for a Senate select committee. The Senate referred it to Rules and Administration. | Sept. 29, 2026 | Ruben Gallego | G000574 | 119 | S.Res. 918 | 120 |  |  |  |  |  | 13 | https://www.govinfo.gov/content/pkg/BILLS-119sres918is/html/BILLS-119sres918is.htm | f08e0cdcefa4c78c5f1a69531c6a635f3998a74193cd9224a6ae7e69a23d9254 | 2026-12-10T19:40:27Z |
