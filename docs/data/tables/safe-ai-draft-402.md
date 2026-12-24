# Examinations in the SAFE AI Act discussion draft

Table `safe-ai-draft-402` of Frontier Ledger. Roster as of 2026-11-26.

One row is: A provision of section 402 of the discussion draft or another provision on access, notice or civil penalties.

Note: The draft would assign an examination team to each covered developer. Its PDF is undated and has no bill number. The opening words are excerpts. Read each provision with its exceptions in the linked draft.

- Rows: 26
- CSV: [safe-ai-draft-402.csv](safe-ai-draft-402.csv)
- Key: `provision`
- Shown on the site at: `#/analysis/section-402-resident-examiners`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| document_id | safe-ai-draft-documents | document_id | 26 | 0 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| provision | id | Section, subsection and paragraph of the draft, as 402(d)(3); the key. |
| part | string | "section 402", or "cross-reference" for a provision elsewhere in the draft that section 402's examiners depend on. |
| subsection_heading | string | Heading of the subsection of section 402 the row belongs to; blank for a cross-reference. |
| heading | string | The provision's own heading, where it has one. |
| words | integer | Number of words of the provision after its heading. |
| text_opening | string | The provision's first 25 words, quoted from the saved text; "…" marks a cut. |
| numbers | string | Every amount, count or period the provision prints, other than section and paragraph numbers. |
| pdf_page | integer | Page of the saved PDF on which the provision starts, as printed at the foot of the page. |
| document_id | id | The draft in safe-ai-draft-documents that contains the provision. |

## Rows

All 26 rows.

| provision | part | subsection_heading | heading | words | text_opening | numbers | pdf_page | document_id |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 402(a) | section 402 | Evaluation program | Evaluation program | 67 | The evaluation unit shall test the frontier models of covered developers against the minimum Federal safety requirements and the capability thresholds in the framework of … |  | 50 | safe-ai-act-draft |
| 402(b) | section 402 | Examination program | Examination program | 96 | The examination unit shall examine the safety practices of each covered developer, including the implementation of its framework, internal governance, evaluation practices, security of model … | 12-month | 50 | safe-ai-act-draft |
| 402(c) | section 402 | Frequency and timing | Frequency and timing | 0 |  |  | 50 | safe-ai-act-draft |
| 402(c)(1) | section 402 | Frequency and timing | Annual full examinations | 48 | Except as provided in paragraph (2), each covered developer shall receive, with respect to each covered risk domain during each 12-month period, not fewer than … | 12-month; 2 separate full examinations | 50 | safe-ai-act-draft |
| 402(c)(2) | section 402 | Frequency and timing | Transitional period | 114 | During the 24-month period beginning on the date on which examinations begin under section 905, paragraph (1) requires, with respect to each covered risk domain … | 24-month; 12-month; 1 full examination; 12 months; 2 | 51 | safe-ai-act-draft |
| 402(c)(3) | section 402 | Frequency and timing | Risk-based scheduling | 36 | The Director shall determine the frequency and depth of additional evaluations and examinations on the basis of the scale of the covered developer, the capability … |  | 51 | safe-ai-act-draft |
| 402(c)(4) | section 402 | Frequency and timing | Lifecycle | 40 | Evaluations and examinations shall occur at the points in the development and deployment of a frontier model at which risks within a covered risk domain … |  | 51 | safe-ai-act-draft |
| 402(d) | section 402 | Resident examination teams | Resident examination teams | 0 |  |  | 51 | safe-ai-act-draft |
| 402(d)(1) | section 402 | Resident examination teams | Assignment | 33 | The Director shall assign to each covered developer a dedicated examination team responsible for its continuous supervision. A resident examination team may conduct both evaluations … |  | 51 | safe-ai-act-draft |
| 402(d)(2) | section 402 | Resident examination teams | Rotation | 28 | The Director shall rotate the members of each examination team, and the personnel of the evaluation unit assigned to any covered developer, at intervals not … | 3 years | 51 | safe-ai-act-draft |
| 402(d)(3) | section 402 | Resident examination teams | Residence | 63 | The Director shall station members of each team on the premises of the covered developer on a continuous basis, in such number as the Director … |  | 51 | safe-ai-act-draft |
| 402(d)(4) | section 402 | Resident examination teams | Developer duties | 32 | A covered developer shall provide team members stationed on its premises with dedicated workspace, notice of and access to meetings relevant to the implementation of … |  | 51 | safe-ai-act-draft |
| 402(e) | section 402 | For-cause examinations | For-cause examinations | 97 | The Director may conduct, or direct a verifier to conduct under the authority of CAISI, an examination or evaluation of a covered developer at any … |  | 52 | safe-ai-act-draft |
| 402(f) | section 402 | Reports | Reports | 87 | Upon completing an evaluation or examination, CAISI shall provide the covered developer with a written report of its findings. The report shall describe the scope … |  | 52 | safe-ai-act-draft |
| 402(g) | section 402 | Inconclusive evidence | Inconclusive evidence | 0 |  |  | 52 | safe-ai-act-draft |
| 402(g)(1) | section 402 | Inconclusive evidence | Notice | 67 | Where an examination or review under this title cannot establish whether a safeguard is effective, including because evaluators disagree, CAISI shall notify the covered developer … |  | 52 | safe-ai-act-draft |
| 402(g)(2) | section 402 | Inconclusive evidence | Response | 47 | The covered developer shall supply the requested evidence or test results not later than 30 days after notice. Available evidence, any interim results, a schedule … | 30 days; 30 | 52 | safe-ai-act-draft |
| 402(g)(3) | section 402 | Inconclusive evidence | Extension | 42 | The Director may extend the deadline for final test results only as necessary to complete the testing, stating the reasons and the new deadline in … |  | 52 | safe-ai-act-draft |
| 402(g)(4) | section 402 | Inconclusive evidence | Determination | 64 | Not later than 15 days after the deadline for the final test results expires, the Director shall determine in writing, stating the reasons, whether interim … | 15 days | 53 | safe-ai-act-draft |
| 402(g)(5) | section 402 | Inconclusive evidence | Limits | 53 | This subsection does not itself authorize a halt, require the covered developer to establish the absence of risk, or require research to develop a validation … |  | 53 | safe-ai-act-draft |
| 403(b)(1)(H) | cross-reference |  |  | 7 | interviews with personnel in specified roles; and |  | 55 | safe-ai-act-draft |
| 403(b)(1)(I) | cross-reference |  |  | 20 | records of safety objections raised under the governance practices required by section 205(b)(7), and of their escalation, resolution, and disposition. |  | 55 | safe-ai-act-draft |
| 406(1) | cross-reference |  |  | 24 | fail to provide access, or to host examination personnel, as required by section 403, subject to the exclusive means of enforcement in section 403(m); |  | 61 | safe-ai-act-draft |
| 603(a) | cross-reference |  | In general | 104 | Beginning on the date by which its initial framework is required to be filed under section 205(a), a covered developer shall notify the examination team … | 2 working days | 72 | safe-ai-act-draft |
| 702(d)(2) | cross-reference |  |  | 50 | $1,000,000 for each day of a violation consisting of a failure to adhere to its framework, to meet the minimum Federal safety requirements, to provide … | $1,000,000 | 81 | safe-ai-act-draft |
| 702(d)(3) | cross-reference |  |  | 49 | $10,000,000 for each day of a violation described in paragraph (2) that is committed knowingly or willfully, of a violation of section 701(c), of deliberate … | $10,000,000 | 81 | safe-ai-act-draft |
