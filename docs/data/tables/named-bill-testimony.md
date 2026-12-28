# Witnesses who asked for a named AI bill

Table `named-bill-testimony` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One request by a hearing witness that Congress pass a named AI bill.

Note: Only rows marked yes in in_printed_count belong to the count over printed hearings. Requests for bills on other subjects are in other-bill-testimony.

- Rows: 10
- CSV: [named-bill-testimony.csv](named-bill-testimony.csv)
- Key: `request_id`
- Shown on the site at: `#/analysis/witnesses-who-asked-for-a-bill`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| request_id | id | Key of the hearing and the witness in ai-hearing-witnesses; for the hearing outside that list, day, committee and name. |
| witness | string | Name of the witness. |
| organization | string | Organization the witness spoke for. |
| policy_group | string | yes where the organization is a policy group with a grant in this site’s tables policy-funding or ai-safety-grants. |
| date | date | Day of the hearing. |
| committee | string | Committee that held the hearing, in short form. |
| hearing | string | Title of the hearing. |
| bills | string | The named bill or bills, with their numbers. |
| measure_ids | list | Congress and bill of each, separated by “; ”. |
| form | string | aloud or in writing. |
| words | string | The words, exactly as the record prints them. |
| in_printed_count | string | yes where the hearing is one of the printed hearings searched. |
| source_url | url | Address of the record that holds the words. |

## Rows

All 10 rows.

| request_id | witness | organization | policy_group | date | committee | hearing | bills | measure_ids | form | words | in_printed_count | source_url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 2022-05-03-senate-armed-services#2 | Eric Horvitz | Microsoft | no | 2022-05-03 | Senate Armed Services | To receive testimony on artificial intelligence applications to operations in cyberspace | Deepfake Task Force Act (S. 2559) | us-117-S2559 | in writing | Enact the Deepfake Task Force Act. | yes | https://www.govinfo.gov/content/pkg/CHRG-117shrg59763/html/CHRG-117shrg59763.htm |
| 2023-12-06-house-oversight#4 | Daniel Ho | Stanford University | no | 2023-12-06 | House Oversight | White House Policy on AI | CREATE AI Act (H.R. 5077, S. 2714) | us-118-HR5077; us-118-S2714 | aloud | government must appropriate funds to agencies and pass the bipartisan CREATE AI Act | yes | https://www.govinfo.gov/content/pkg/CHRG-118hhrg54392/html/CHRG-118hhrg54392.htm |
| 2024-02-02-house-judiciary#2 | Harvey Mason Jr. | Recording Academy | no | 2024-02-02 | House Judiciary | Artificial Intelligence and Intellectual Property: Part II – Identity in the Age of AI | No AI FRAUD Act (H.R. 6943) | us-118-HR6943 | aloud | asking Congress to support the No AI FRAUD Act. On behalf of the Academy and our over 20,000 members, I, too, respectfully but strongly, ask for your support. | yes | https://www.govinfo.gov/content/pkg/CHRG-118hhrg54845/html/CHRG-118hhrg54845.htm |
| 2024-09-25-senate-help#4 | Denzel Wilson | SeedAI | yes | 2024-09-25 | Senate HELP | Reading the Room: Preparing Workers for AI | CREATE AI Act (S. 2714, H.R. 5077), Expanding AI Voices Act (H.R. 9403) and Workforce for AI Trust Act (H.R. 9215) | us-118-S2714; us-118-HR5077; us-118-HR9403; us-118-HR9215 | in writing | we strongly support passage of the CREATE AI Act to authorize the NAIRR, and support its full funding of $2.6 billion a year for 6 years. We also support passage of the bipartisan Expanding AI Voices Act and the Workforce for AI Trust Act. | yes | https://www.govinfo.gov/content/pkg/CHRG-118shrg57256/html/CHRG-118shrg57256.htm |
| 2024-11-19-senate-commerce#2 | Justin Brookman | Consumer Reports | no | 2024-11-19 | Senate Commerce | Protecting Consumers from Artificial Intelligence Enabled Fraud and Scams | AI Civil Rights Act (S. 5152) | us-118-S5152 | aloud | yes, the Federal Government should do it and we have endorsed your bill on this issue specifically | yes | https://www.govinfo.gov/content/pkg/CHRG-118shrg61951/html/CHRG-118shrg61951.htm |
| 2024-11-19-senate-commerce#4 | Dorota Mani | A parent | no | 2024-11-19 | Senate Commerce | Protecting Consumers from Artificial Intelligence Enabled Fraud and Scams | TAKE IT DOWN Act (S. 4569) | us-118-S4569 | aloud | I thank the members of this committee for unanimously passing this legislation in July and I call for members of the Senate to pass it urgently | yes | https://www.govinfo.gov/content/pkg/CHRG-118shrg61951/html/CHRG-118shrg61951.htm |
| 2025-06-05-house-oversight#5 | Adam Thierer | R Street Institute | no | 2025-06-05 | House Oversight | The Federal Government in the Age of Artificial Intelligence | AI Training Extension Act (H.R. 3775) | us-119-HR3775 | aloud | we need the AI Training Extension Act to be moved | yes | https://www.govinfo.gov/content/pkg/CHRG-119hhrg60818/html/CHRG-119hhrg60818.htm |
| 2026-07-14-house-small-business#1 | Jordan Crenshaw | U.S. Chamber of Commerce | no | 2026-07-14 | House Small Business | AI on Main Street: How AI is Shaping the Future of Small Business | AI for Main Street Act (H.R. 5764) and AI-WISE Act (H.R. 5784) | us-119-HR5764; us-119-HR5784 | aloud | we think it is incredibly important that this bill pass in the Senate along with the AI-WISE Act | yes | https://www.govinfo.gov/content/pkg/CHRG-119hhrg64242/html/CHRG-119hhrg64242.htm |
| 2026-07-14-house-small-business#3 | France Hoang | BoodleBox | no | 2026-07-14 | House Small Business | AI on Main Street: How AI is Shaping the Future of Small Business | AI-WISE Act (H.R. 5784) and AI for Main Street Act (H.R. 5764) | us-119-HR5784; us-119-HR5764 | aloud | obviously, pass the two acts that came up from this committee, right, the AI-WISE Act and the AI Main Street Act | yes | https://www.govinfo.gov/content/pkg/CHRG-119hhrg64242/html/CHRG-119hhrg64242.htm |
| 2026-04-22-senate-judiciary#toner | Helen Toner | Center for Security and Emerging Technology (CSET), Georgetown University | yes | 2026-04-22 | Senate Judiciary | Stealth Stealing: China’s Ongoing Theft of U.S. Innovation | AI Whistleblower Protection Act (S. 1792) | us-119-S1792 | in writing | Pass the AI Whistleblower Protection Act | no | https://www.judiciary.senate.gov/imo/media/doc/bd86374a-060c-a5e4-b533-d54311487456/2026-04-22_Testimony_Toner.pdf |
