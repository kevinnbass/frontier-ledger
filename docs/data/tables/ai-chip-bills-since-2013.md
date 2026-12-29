# AI and export control bills since 2013

Table `ai-chip-bills-since-2013` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One bill or resolution in Congress since 2013 with a provision on AI or on export controls.

Note: Use on_ai for AI bills and names_chip to find export bills that name a chip. Large defense and spending bills are included. The same proposal in both chambers is two rows. The older table ai-bills goes by titles. Twenty late bills, S. 5950 of December 2026 among them, are not listed yet. Some of them are in ai-bills.

- Rows: 1188
- CSV: [ai-chip-bills-since-2013.csv](ai-chip-bills-since-2013.csv)
- Key: `measure_id`
- Shown on the site at: `#/analysis/ai-bills-since-2013`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| sponsor_id | ai-chip-bill-members | bioguide | 1188 | 0 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| measure_id | id | Congress and bill, such as us-119-HR3447. Twenty late bills and resolutions, whose text or status file was not published by Dec. 23, 2026, are not listed. |
| congress | integer | Number of the Congress. |
| bill | string | Number of the bill or resolution, such as H.R. 3447. |
| title | string | Title of the bill as the official status file displays it. |
| official_title | string | Official title at introduction, where it differs. |
| kind | string | What the provisions deal with: AI, export controls, or AI and export controls. |
| on_ai | string | yes where the bill has a provision on AI, automated decisions or deepfakes. |
| ai_in_title | string | yes where one of the bill’s titles holds the words artificial intelligence or AI. 495 of the AI bills are listed on the reading of a program alone. |
| names_chip | string | For a bill on export controls: yes where any printed version names a chip, semiconductor, integrated circuit, supercomputer or the like. Blank for other bills. |
| introduced | date | Day of introduction. Coverage is incomplete through Dec. 21, 2026. |
| sponsor_id | id | Bioguide identifier of the sponsor. |
| sponsor | string | Member who introduced the bill, which may have been on another subject then. |
| party | string | Party letter of the sponsor in the official file. |
| state | string | State or territory of the sponsor. |
| cosponsors | integer | Cosponsors, without those who withdrew. |
| both_parties | string | yes where at least one Democrat and one Republican signed the bill. |
| status | string | Furthest step reached by the bill, such as Introduced or Passed House. |
| status_date | date | Day the bill reached that step. |
| public_law | string | Public law number, where the bill became law. Number not yet published: signed, but no number was in print on the day of reading. |
| ai_in_law | string | For a law: yes where its final text has a provision on AI, no where not. The aviation law of 2018 (Public Law 115-254) is not listed: AI stands there in a sense of Congress and in one item of a review. |
| ai_sections | string | Sections of the final text with the provisions on AI; examples in large laws. |
| export_in_law | string | For a law: yes where its final text has a provision on export controls, no where not. |
| export_sections | string | Sections of the final text with the provisions on export controls. |
| subject_came | string | For a law: added later where the first printed version had nothing on AI or export controls. Otherwise the cell says which of the two that version had; the sections named here may still have come later. |
| in_ai_bills | string | yes where the bill is also in the older table ai-bills. Of the other 27 bills of that table, nine had no printed text by Dec. 23, 2026 and 18 were judged out. |
| congress_url | url | Address of the bill on congress.gov. |

## Rows

First 20 of 1188 rows. The whole table is the CSV.

| measure_id | congress | bill | title | official_title | kind | on_ai | ai_in_title | names_chip | introduced | sponsor_id | sponsor | party | state | cosponsors | both_parties | status | status_date | public_law | ai_in_law | ai_sections | export_in_law | export_sections | subject_came | in_ai_bills | congress_url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| us-119-S6088 | 119 | S. 6088 | Export Controls Modernization Act of 2026 | A bill to require the Under Secretary of Commerce for Industry and Security to require a license for the export, reexport, or in-country transfer of certain integrated circuits, and for other purposes. | AI and export controls | yes | no | yes | 2026-12-20 | C001095 | Tom Cotton | R | AR | 7 | yes | Passed both chambers | 2026-12-21 |  |  |  |  |  |  | no | https://www.congress.gov/bill/119th-congress/senate-bill/6088 |
| us-119-HR11568 | 119 | H.R. 11568 | Data Center Tax Accountability and Disclosure Act of 2026 | To exempt AI data centers from bonus depreciation and require data center operators to submit certain information relating to electricity and water use by data centers, and for other purposes. | AI | yes | yes |  | 2026-12-17 | S001190 | Bradley Scott Schneider | D | IL | 0 | no | Introduced | 2026-12-17 |  |  |  |  |  |  | no | https://www.congress.gov/bill/119th-congress/house-bill/11568 |
| us-119-HR11554 | 119 | H.R. 11554 | Artificial Intelligence Data Center Energy and Water Transparency Act of 2026 | To require reporting to the Energy Information Administration of energy and water consumption by artificial intelligence data centers, and for other purposes. | AI | yes | yes |  | 2026-12-17 | L000600 | Nicholas A. Langworthy | R | NY | 0 | no | Introduced | 2026-12-17 |  |  |  |  |  |  | no | https://www.congress.gov/bill/119th-congress/house-bill/11554 |
| us-119-HR11537 | 119 | H.R. 11537 | Preventing AI Weapons in Policing Act of 2026 | To prohibit heads of Federal law enforcement agencies from acquiring or operating certain autonomous weapons, and for other purposes. | AI | yes | yes |  | 2026-12-17 | B001328 | Everton Blair Jr. | D | GA | 0 | no | Introduced | 2026-12-17 |  |  |  |  |  |  | no | https://www.congress.gov/bill/119th-congress/house-bill/11537 |
| us-119-HR11497 | 119 | H.R. 11497 | To establish the Federal Artificial Intelligence Commission, to require general purpose AI models with systemic risk be reviewed before public access, and for other purposes. |  | AI | yes | yes |  | 2026-12-16 | L000601 | Greg Landsman | D | OH | 0 | no | Introduced | 2026-12-16 |  |  |  |  |  |  | yes | https://www.congress.gov/bill/119th-congress/house-bill/11497 |
| us-119-S5970 | 119 | S. 5970 | Entity List Transparency Act of 2026 | A bill to improve transparency with respect to adding entities to the Entity List. | export controls | no | no | no | 2026-12-15 | R000618 | Pete Ricketts | R | NE | 1 | yes | Introduced | 2026-12-15 |  |  |  |  |  |  | no | https://www.congress.gov/bill/119th-congress/senate-bill/5970 |
| us-119-S5962 | 119 | S. 5962 | Tax AI Data Centers Act | A bill to amend the Internal Revenue Code of 1986 to establish an excise tax on energy usage by artificial intelligence data centers. | AI | yes | yes |  | 2026-12-15 | W000817 | Elizabeth Warren | D | MA | 1 | no | Introduced | 2026-12-15 |  |  |  |  |  |  | yes | https://www.congress.gov/bill/119th-congress/senate-bill/5962 |
| us-119-HR11466 | 119 | H.R. 11466 | To amend the Internal Revenue Code of 1986 to impose an excise tax on the sale of certain computer chips and to allow a credit for the purchase of products. |  | AI | yes | no |  | 2026-12-15 | W000830 | George Whitesides | D | CA | 0 | no | Introduced | 2026-12-15 |  |  |  |  |  |  | no | https://www.congress.gov/bill/119th-congress/house-bill/11466 |
| us-119-HR11462 | 119 | H.R. 11462 | Tax AI Data Centers Act | To amend the Internal Revenue Code of 1986 to establish an excise tax on energy usage by artificial intelligence data centers. | AI | yes | yes |  | 2026-12-15 | S001190 | Bradley Scott Schneider | D | IL | 0 | no | Introduced | 2026-12-15 |  |  |  |  |  |  | yes | https://www.congress.gov/bill/119th-congress/house-bill/11462 |
| us-119-HR11453 | 119 | H.R. 11453 | AI Safety Commission Act | To establish independent oversight of artificial intelligence, duties for developers and deployers, protections for individuals affected by consequential decisions, and remedies for violations, and for other purposes. | AI | yes | yes |  | 2026-12-15 | M001226 | Robert Menendez (House) | D | NJ | 0 | no | Introduced | 2026-12-15 |  |  |  |  |  |  | yes | https://www.congress.gov/bill/119th-congress/house-bill/11453 |
| us-119-S5953 | 119 | S. 5953 | Frontier Model Visibility Act | A bill to require frontier model developers to provide information to the Secretary of Commerce about national security capabilities and emerging threats, and for other purposes. | AI | yes | no |  | 2026-12-14 | B001299 | Jim Banks | R | IN | 1 | yes | Introduced | 2026-12-14 |  |  |  |  |  |  | yes | https://www.congress.gov/bill/119th-congress/senate-bill/5953 |
| us-119-HR11406 | 119 | H.R. 11406 | To advance artificial intelligence safety and mitigate catastrophic risk through development of common standards for artificial intelligence model testing, evaluation, and verification, establish artificial intelligence diplomacy with the People's Republic of China, and for other purposes. |  | AI | yes | yes |  | 2026-12-14 | L000607 | Sam T. Liccardo | D | CA | 3 | yes | Introduced | 2026-12-14 |  |  |  |  |  |  | yes | https://www.congress.gov/bill/119th-congress/house-bill/11406 |
| us-119-S5933 | 119 | S. 5933 | Coordinating Responses for Overcoming Semiconductor Security Threats through Agreements, Liaison, and Knowledge-sharing (CROSSTALK) Act | A bill to promote international cooperation to prevent the diversion of advanced semiconductors, and for other purposes. | export controls | no | no | yes | 2026-12-11 | R000618 | Pete Ricketts | R | NE | 1 | yes | Introduced | 2026-12-11 |  |  |  |  |  |  | yes | https://www.congress.gov/bill/119th-congress/senate-bill/5933 |
| us-119-S5932 | 119 | S. 5932 | NIST Nest of AI Expertise Act | A bill to authorize the Director of the National Institute of Standards and Technology to arrange for the temporary assignment to the Institute of employees from private entities, institutions of higher education, and nonprofit organizations with expertise relating to artificial intelligence, and for other purposes. | AI | yes | yes |  | 2026-12-11 | R000605 | Mike Rounds | R | SD | 1 | yes | Introduced | 2026-12-11 |  |  |  |  |  |  | yes | https://www.congress.gov/bill/119th-congress/senate-bill/5932 |
| us-119-S5928 | 119 | S. 5928 | Preventing Deepfakes of Intimate Images Act | A bill to prohibit the disclosure of intimate digital depictions, and for other purposes. | AI | yes | no |  | 2026-12-11 | H001076 | Margaret Wood Hassan | D | NH | 1 | yes | Introduced | 2026-12-11 |  |  |  |  |  |  | no | https://www.congress.gov/bill/119th-congress/senate-bill/5928 |
| us-119-SRES995 | 119 | S.Res. 995 | A resolution expressing the sense of the Senate that the taxpayers of the United States must not be responsible for the bailout of artificial intelligence companies, their executives, or their investors, and that Congress must address the warning signs of systemic financial risk. |  | AI | yes | yes |  | 2026-12-10 | S001150 | Adam B. Schiff | D | CA | 0 | no | Introduced | 2026-12-10 |  |  |  |  |  |  | yes | https://www.congress.gov/bill/119th-congress/senate-resolution/995 |
| us-119-S5927 | 119 | S. 5927 | AI Fair Use Clarification Act | A bill to amend title 17, United States Code, to clarify fair use exceptions relating to artificial intelligence training, and for other purposes. | AI | yes | yes |  | 2026-12-10 | B001243 | Marsha Blackburn | R | TN | 1 | yes | Introduced | 2026-12-10 |  |  |  |  |  |  | yes | https://www.congress.gov/bill/119th-congress/senate-bill/5927 |
| us-119-S5918 | 119 | S. 5918 | Pets Over Profits Act | A bill to prohibit vulture firms from acquiring veterinary entities, and for other purposes. | AI | yes | no |  | 2026-12-10 | W000817 | Elizabeth Warren | D | MA | 0 | no | Introduced | 2026-12-10 |  |  |  |  |  |  | no | https://www.congress.gov/bill/119th-congress/senate-bill/5918 |
| us-119-S5896 | 119 | S. 5896 | A bill to direct the Secretary of Commerce to support the adoption and use of open artificial intelligence models developed by the United States persons, and for other purposes. |  | AI | yes | yes |  | 2026-12-10 | C001095 | Tom Cotton | R | AR | 1 | no | Introduced | 2026-12-10 |  |  |  |  |  |  | yes | https://www.congress.gov/bill/119th-congress/senate-bill/5896 |
| us-119-S5894 | 119 | S. 5894 | A bill to require the Director of National Intelligence to establish a pilot program to assess the feasibility and advisability of facilitating the secure sharing or exchange of threat information with certain United States developers, deployers, and operators of artificial intelligence models and critical enabling infrastructure, and for other purposes. |  | AI | yes | yes |  | 2026-12-10 | R000605 | Mike Rounds | R | SD | 1 | yes | Introduced | 2026-12-10 |  |  |  |  |  |  | yes | https://www.congress.gov/bill/119th-congress/senate-bill/5894 |
