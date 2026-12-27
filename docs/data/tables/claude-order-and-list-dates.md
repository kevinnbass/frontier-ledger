# Order, court and AI lists, by date

Table `claude-order-and-list-dates` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One dated event: the order to stop using Anthropic’s technology, a court ruling, a deadline for the lists, or a saved list that names Claude.

Note: A date beside a date states no cause. A saved list says what the agency reported for 2025, not whether a tool was in use on that day. Numbers stand only on rows for saved lists.

- Rows: 18
- CSV: [claude-order-and-list-dates.csv](claude-order-and-list-dates.csv)
- Key: `event_key`
- Shown on the site at: `#/analysis/claude-in-later-lists`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| event_key | id | Key of the event: its kind or the agency, and its date. |
| date | date | Day of the event. For a list, the day the agency’s spreadsheet says it was last saved, or for a list seen, the day of the Internet Archive’s copy. |
| kind | string | Order, Agencies act, Court, Appeal, Deadline, List saved or List seen. |
| agency | string | Agency whose list was saved. Blank for other events. |
| event | string | What happened, in this site’s words. |
| quote | string | Exact words of the court file or the guidance. Blank for a saved list. |
| claude_mentions | integer | For a saved list: its lines that name Claude or Anthropic. Blank for other events. |
| taken_out | integer | For a saved list: entries of the agency in the consolidated 2025 file that this list does not have. Blank for other events. |
| added | integer | For a saved list: entries it has that the consolidated file does not. Blank for other events. |
| source | string | The document, with its docket number and page where it is a court file. |
| url | url | Address of the document or the list. |

## Rows

All 18 rows.

| event_key | date | kind | agency | event | quote | claude_mentions | taken_out | added | source | url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| deadline-2026-01-28 | 2026-01-28 | Deadline |  | The lists for 2025 are due on the agencies’ own sites. | by January 28, 2026, each agency |  |  |  | Budget office, guidance on 2025 lists, page 3 | https://raw.githubusercontent.com/ombegov/2025-Federal-Agency-AI-Use-Case-Inventory/06c7ebeef5b376524211042bd9673b2a7fefd3e3/Reporting%20Instructions/Guidance%20on%202025%20Agency%20Artificial%20Intelligence%20Reporting%20(FINAL).pdf |
| list-dhs-2026-02-06 | 2026-02-06 | List saved | Department of Homeland Security | Homeland Security saves its second list for 2025. |  | 2 | 2 | 0 | The agency’s own file | https://www.dhs.gov/sites/default/files/2026-02/26_0128_mgmt_2025-DHS-AI-Use-Case-Inventory.xlsx |
| order-2026-02-27 | 2026-02-27 | Order |  | President Trump, in a social media post, directs every federal agency to stop using Anthropic’s technology at once. | I am directing EVERY Federal Agency in the United States Government to IMMEDIATELY CEASE all use of Anthropic’s technology. |  |  |  | Court file 3:26-cv-01996, docket 250, page 10 | https://storage.courtlistener.com/recap/gov.uscourts.cand.465515/gov.uscourts.cand.465515.250.0.pdf |
| agencies-2026-02-27 | 2026-02-27 | Agencies act |  | Agencies begin to comply, the court later finds. It names State, NASA, Health and Human Services, Homeland Security, Veterans Affairs and Energy’s nuclear security agency among them. | Immediately on Friday, February 27, federal agencies began taking steps to comply with the Presidential Directive. |  |  |  | Court file 3:26-cv-01996, docket 250, page 19 | https://storage.courtlistener.com/recap/gov.uscourts.cand.465515/gov.uscourts.cand.465515.250.0.pdf |
| agencies-2026-03-03 | 2026-03-03 | Agencies act |  | Veterans Affairs suspends access to Claude for Government, the court later finds. | On March 3, the Department of Veterans Affairs (“VA”) suspended access to “Claud[e] for Government until further guidance is received.” |  |  |  | Court file 3:26-cv-01996, docket 250, page 20 | https://storage.courtlistener.com/recap/gov.uscourts.cand.465515/gov.uscourts.cand.465515.250.0.pdf |
| list-sba-2026-03-12 | 2026-03-12 | List saved | Small Business Administration | The Small Business Administration saves its list. |  | 1 | 0 | 0 | The agency’s own file | https://cdn.www.sba.gov/app/uploads/2026/03/23231940/SBA%202025%20AI%20Use%20Case%20Inventory_0.xlsx?download=1 |
| court-2026-03-26 | 2026-03-26 | Court |  | A federal judge in California bars the agencies sued in the case from carrying out the order until the case is decided. The ruling waits seven days. | This Order is stayed for seven days from its issuance. |  |  |  | Court file 3:26-cv-01996, docket 135, page 3 | https://storage.courtlistener.com/recap/gov.uscourts.cand.465515/gov.uscourts.cand.465515.135.0.pdf |
| court-2026-04-02 | 2026-04-02 | Court |  | The seven days end and the block takes effect. | This Order is stayed for seven days from its issuance. |  |  |  | Court file 3:26-cv-01996, docket 135, page 3 | https://storage.courtlistener.com/recap/gov.uscourts.cand.465515/gov.uscourts.cand.465515.135.0.pdf |
| deadline-2026-04-03 | 2026-04-03 | Deadline |  | New risk rules for high-impact uses of AI apply. Agencies had been told to update their lists, as appropriate, to show it. | agencies must update their inventory, as appropriate, after December 2, 2025 to reflect necessary compliance with the April 3, 2026 deadline to implement risk management practices |  |  |  | Budget office, guidance on 2025 lists, page 3 | https://raw.githubusercontent.com/ombegov/2025-Federal-Agency-AI-Use-Case-Inventory/06c7ebeef5b376524211042bd9673b2a7fefd3e3/Reporting%20Instructions/Guidance%20on%202025%20Agency%20Artificial%20Intelligence%20Reporting%20(FINAL).pdf |
| list-doe-2026-04-03 | 2026-04-03 | List saved | Department of Energy | Energy saves an updated list. |  | 3 | 0 | 0 | The agency’s own file | https://www.energy.gov/sites/default/files/2026-04/DOE%202025%20AI%20Use%20Case%20Inventory_PublicReportingV2.xlsx |
| list-va-2026-04-03 | 2026-04-03 | List saved | Department of Veterans Affairs | Veterans Affairs saves an updated list, with more on risks. |  | 1 | 0 | 0 | The agency’s own file | https://department.va.gov/ai/wp-content/uploads/sites/26/2026/04/VA-AI-Use-Case-Inventory-2025-Web-Compliance-Updates.xlsx |
| list-state-2026-04-14 | 2026-04-14 | List saved | Department of State | State saves its January list of office tools again, in another file format. |  | 6 | 0 | 0 | The agency’s own file | https://www.state.gov/wp-content/uploads/2026/04/Tab-2-2025-Consolidated-AI-Use-Case-Reporting-DOS_Apr-2026.csv.xlsx |
| list-nasa-2026-05-14 | 2026-05-14 | List saved | National Aeronautics and Space Administration | NASA saves an updated list. |  | 2 | 17 | 4 | The agency’s own file | https://www.nasa.gov/wp-content/uploads/2023/09/omb-individual-use-case-report-publishable-20260513.xlsx?emrc=6b2bbeba9a7be |
| list-dhs-2026-07-15 | 2026-07-15 | List saved | Department of Homeland Security | Homeland Security saves an updated list. |  | 2 | 3 | 0 | The agency’s own file | https://www.dhs.gov/sites/default/files/2026-07/26_0612_mgmt_cx_2025-june-update-dhs-ai-use-case-inventory.xlsx |
| court-2026-08-27 | 2026-08-27 | Court |  | The same judge makes the block permanent. | are permanently ENJOINED from implementing, enforcing, or giving effect to the Challenged Actions. |  |  |  | Court file 3:26-cv-01996, docket 251, page 2 | https://storage.courtlistener.com/recap/gov.uscourts.cand.465515/gov.uscourts.cand.465515.251.0.pdf |
| list-hhs-2026-09-03 | 2026-09-03 | List seen | Department of Health and Human Services | The Internet Archive copies an updated list of Health and Human Services, which has no date of its own. On May 11, 2026 it still copied the first list. |  | 1 | 1 | 0 | The agency’s own file, in the Internet Archive | https://web.archive.org/web/20260903135523id_/https://www.hhs.gov/sites/default/files/hhs-ai-use-case-inventory-fy25.csv |
| court-2026-09-25 | 2026-09-25 | Court |  | In a separate case, a federal appeals court in Washington upholds the Defense Department’s own exclusion of Claude, 2 to 1. The ruling does not cover the order to all agencies. | The Department had ample support for its conclusion that the continued integration of Claude into the Department’s information systems, by the Department or its contractors, presented a statutorily covered national-security risk. |  |  |  | Court file 26-1049, District of Columbia Circuit, page 4 | https://storage.courtlistener.com/recap/gov.uscourts.cadc.42923/gov.uscourts.cadc.42923.1208891909.0_1.pdf |
| appeal-2026-10-26 | 2026-10-26 | Appeal |  | The government appeals. | Defendants hereby appeal to the United States Court of Appeals |  |  |  | Court file 3:26-cv-01996, docket 253, page 1 | https://storage.courtlistener.com/recap/gov.uscourts.cand.465515/gov.uscourts.cand.465515.253.0.pdf |
