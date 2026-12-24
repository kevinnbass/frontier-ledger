# How the Entity List committee votes

Table `entity-list-vote-rule` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One step in how U.S. agencies decide who is on the Entity List.

Note: The rules describe thresholds. They do not show how any agency voted on any entry.

- Rows: 9
- CSV: [entity-list-vote-rule.csv](entity-list-vote-rule.csv)
- Key: `step_id`
- Shown on the site at: `#/analysis/entity-list-vote-rule`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| step_id | id | Short key for the step. |
| step_no | integer | Order in this table. |
| step | string | Name of the step in the process. |
| rule | string | What the rule says, in this site’s words. |
| vote_needed | string | Vote needed at the committee, where the rule sets one. |
| quotation | string | Exact words of the rule. |
| source | string | Title of the official document behind the row. |
| source_date | date | Date of that document. Blank for the budget volumes and annual reports, which cover a fiscal year. |
| page | string | PDF page or pages of that document. Blank for a web text or data file. |
| source_url | url | Address of the official document. |
| source_sha256 | id | SHA-256 of the complete document as saved. |

## Rows

All 9 rows.

| step_id | step_no | step | rule | vote_needed | quotation | source | source_date | page | source_url | source_sha256 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| V1 | 1 | Who votes | Commerce chairs the committee. State, Defense and Energy also sit on it, and Treasury joins where appropriate. |  | The End-User Review Committee (ERC), composed of representatives of the Departments of Commerce (Chair), State, Defense, Energy and, where appropriate, the Treasury, makes all decisions regarding additions to, removals from, or other modifications to the Entity List. | Additions to the Entity List, 91 FR 76148 | 2026-11-25 | 1–3 | https://www.govinfo.gov/content/pkg/FR-2026-11-25/pdf/2026-23999.pdf | c7601db5e3db0fee2405af5ae4cf25cf3ba1effa374a7b69b923977fbcdd3af1 |
| V2 | 2 | Propose a change | Any agency on the committee can propose an addition, a change or a removal. | One agency | Any agency that participates in the ERC may make a proposal for an addition to, modification of, or removal of an entry from the Entity List or MEU List by submitting that proposal to the chairperson. | 15 CFR part 744, supplement no. 5 | 2026-11-13 |  | https://www.ecfr.gov/current/title-15/subtitle-B/chapter-VII/subchapter-C/part-744/appendix-Supplement%20No.%205%20to%20Part%20744 | d3decbc7c48ee8d48958a4f76152465f00d6bd57b976b80a69df1c62a449d24d |
| V3 | 3 | Hold the vote | The committee votes within 30 days after the chair first sends the proposal to all member agencies. Only a unanimous committee can postpone the vote. |  | The ERC will vote on each proposal no later than 30 days after the chairperson first circulates it to all member agencies unless the ERC unanimously agrees to postpone the vote. | 15 CFR part 744, supplement no. 5 | 2026-11-13 |  | https://www.ecfr.gov/current/title-15/subtitle-B/chapter-VII/subchapter-C/part-744/appendix-Supplement%20No.%205%20to%20Part%20744 | d3decbc7c48ee8d48958a4f76152465f00d6bd57b976b80a69df1c62a449d24d |
| V4 | 4 | Add an entry | A majority of the committee is enough to add an entry. | Majority | The ERC makes all decisions to add an entry to the Entity List by majority vote and makes all decisions to remove or modify an entry by unanimous vote. | Additions to the Entity List, 91 FR 76148 | 2026-11-25 | 1–3 | https://www.govinfo.gov/content/pkg/FR-2026-11-25/pdf/2026-23999.pdf | c7601db5e3db0fee2405af5ae4cf25cf3ba1effa374a7b69b923977fbcdd3af1 |
| V5 | 5 | Remove an entry | Every voting agency has to agree to take an entry off. | Unanimous | The ERC makes all decisions to add an entry to the Entity List by majority vote and makes all decisions to remove or modify an entry by unanimous vote. | Additions to the Entity List, 91 FR 76148 | 2026-11-25 | 1–3 | https://www.govinfo.gov/content/pkg/FR-2026-11-25/pdf/2026-23999.pdf | c7601db5e3db0fee2405af5ae4cf25cf3ba1effa374a7b69b923977fbcdd3af1 |
| V6 | 6 | Change an entry | Every voting agency has to agree to modify an entry. | Unanimous | The ERC makes all decisions to add an entry to the Entity List by majority vote and makes all decisions to remove or modify an entry by unanimous vote. | Additions to the Entity List, 91 FR 76148 | 2026-11-25 | 1–3 | https://www.govinfo.gov/content/pkg/FR-2026-11-25/pdf/2026-23999.pdf | c7601db5e3db0fee2405af5ae4cf25cf3ba1effa374a7b69b923977fbcdd3af1 |
| V9 | 7 | Ask to come off | A listed firm can ask for its own entry to be removed or changed. The same vote applies. |  | A listed entity may present a request to remove or modify its Entity List or the MEU List entry | 15 CFR part 744, supplement no. 5 | 2026-11-13 |  | https://www.ecfr.gov/current/title-15/subtitle-B/chapter-VII/subchapter-C/part-744/appendix-Supplement%20No.%205%20to%20Part%20744 | d3decbc7c48ee8d48958a4f76152465f00d6bd57b976b80a69df1c62a449d24d |
| V7 | 8 | Appeal the outcome | An agency that disagrees can take the matter to a higher committee, then to a review board and finally to the President. |  | If a member agency is not satisfied with the outcome of the vote of the ERC that agency may escalate the matter to the Advisory Committee on Export Policy (ACEP). | 15 CFR part 744, supplement no. 5 | 2026-11-13 |  | https://www.ecfr.gov/current/title-15/subtitle-B/chapter-VII/subchapter-C/part-744/appendix-Supplement%20No.%205%20to%20Part%20744 | d3decbc7c48ee8d48958a4f76152465f00d6bd57b976b80a69df1c62a449d24d |
| V8 | 9 | Publish the decision | A final decision clears the change for publication. At the higher levels it need not be unanimous. |  | shall operate as clearance by all member agencies to publish the addition, modification or removal as an amendment to the Entity List or MEU List even if, in the case of a decision by the ERC to add an entry or any decision by the ACEP or EARB, such decision is not unanimous. | 15 CFR part 744, supplement no. 5 | 2026-11-13 |  | https://www.ecfr.gov/current/title-15/subtitle-B/chapter-VII/subchapter-C/part-744/appendix-Supplement%20No.%205%20to%20Part%20744 | d3decbc7c48ee8d48958a4f76152465f00d6bd57b976b80a69df1c62a449d24d |
