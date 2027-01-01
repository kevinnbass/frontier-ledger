# What lobbying reports must say

Table `lobbying-side-rules` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One passage on what California’s lobbying reports must say about a bill.

Note: Passages marked not yet in force start later.

- Rows: 7
- CSV: [lobbying-side-rules.csv](lobbying-side-rules.csv)
- Key: `rule_id`
- Shown on the site at: `#/analysis/amazon-on-california-ai-bills`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| rule_id | id | Name of the row. |
| what | string | What the passage is about. |
| words | string | Exact words of the passage. |
| amount | number | Dollar limit in the passage. Blank where it has none. |
| day | date | Day that goes with the passage. Blank where none does. |
| state | string | Whether it is in force. |
| source_url | url | Address of the source. |
| source_sha256 | string | SHA-256 of the saved text. Blank where it was read in the state’s bulk file. |

## Rows

All 7 rows.

| rule_id | what | words | amount | day | state | source_url | source_sha256 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| law-now | What a company that lobbies must report, Government Code section 86116(d) | A description of the specific lobbying interests of the filer. |  |  | In force through the last quarter counted | https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=GOV&sectionNum=86116. | 93ee84dd6e893971cf8c86c68692c68c77801a5226244ec3c35e5c88a02e8982 |
| rule-now | How bills are named, Regulation 18616(j), as printed without change in a draft on other parts of the rule | either by reference to its legislative or administrative identification number or by brief textual description |  | 2026-10-05 | Text of the rule in the draft of that day | https://www.fppc.ca.gov/siteassets/documents/legal_div/regulations/03_proposed/2026/18110/amend-regulation-18616.pdf | 784629146c20388cdec8cb1183d1f381b4ee752e5f485234dae2a34d62134eea |
| law-later-bills | What a later version of section 86116(d) will ask on bills, by way of section 86114(a)(2)(B) | either by reference to its legislative or administrative identification number or, if none exists, by the official title, popular name, or description of the action |  |  | Not yet in force | https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=GOV&sectionNum=86114. | 68d55b1780c391cb776068b733b5e0fb2c5f60290f2803282e54bce59962ee8b |
| law-later-ads | What the later version will ask on advertisements about a bill, section 86116(h)(1) | “support,” “oppose,” “support if amended,” “oppose unless amended,” “neutral,” “neutral seeking amendment,” “neutral expressing concerns,” “no position,” or similar description | 2500 |  | Not yet in force | https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=GOV&sectionNum=86116. | 89daa2be6a6abb9d400fb054d7fa0782fa658fa51a19d51add3e5869e6125537 |
| law-later-start | When the later version starts, SB 1175 of 2026, section 6(b) | one year after the date the Secretary of State certifies an online filing and disclosure system |  | 2026-09-27 | Signed into law; the day of the certificate is open | https://leginfo.legislature.ca.gov/faces/billNavClient.xhtml?bill_id=202520260SB1175 |  |
| system | When the state plans to open the new filing system | Target Go-Live Date: February 16, 2027 |  | 2027-02-16 | Planned, as read on December 30, 2026 | https://www.sos.ca.gov/campaign-lobbying/helpful-resources/cal-access-replacement-system-project-cars-updates/cal-access-replacement-system-cars-go-live-updates | aefd3e9cb69ad8f320409b3d78001ebaf3d5051203104d7b6988d1aeaf6b94ea |
| filer-with-sides | A report that gives sides although the law does not ask: California Land Title Association, July to September 2026 | Oppose Unless Amended: AB 1018, AB 2005, AB 2235 |  | 2026-09-30 | Filed | https://cal-access.sos.ca.gov/PDFGen/pdfgen.prg?filingid=3219670&amendid=0 |  |
