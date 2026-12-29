# AI laws and their first versions

Table `ai-law-first-versions` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One law that mentions AI, with its last saved print compared with the first version of its bill.

Note: States, Puerto Rico and Congress. The search counts each distinct passage once per law and can miss abbreviations. Large acts on many subjects are marked: leave them out for the numbers of the page.

- Rows: 442
- CSV: [ai-law-first-versions.csv](ai-law-first-versions.csv)
- Key: `bill_key`
- Shown on the site at: `#/analysis/ai-laws-words-that-came-later`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| bill_key | state-ai-measures | measure_key | 412 | 30 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| bill_key | string | Key of the bill: place, session and number. |
| place | string | State, Puerto Rico or Congress. |
| bill | string | Number and session. |
| title | string | Title as printed. |
| large_act | string | yes for a budget, defense or like act on many subjects. 308 of the laws are also on this site’s list of state laws with a part on AI. |
| being_checked | string | yes if the page of this bill is still being checked by a person. The line then has no name and no address and serves the counts only. |
| how_it_began | string | AI bill from the start (three or more sentences on AI in the first version); One or two sentences on AI at first; AI not named at first; AI bill, text later replaced; First text given up (only a statement of intent, or a text later dropped for another; read by eye). |
| first_version_day | date | Day of the step that made the first version. Blank if not proven. |
| last_version_day | date | Day of the step that made the last version. Blank if not proven. |
| versions | integer | Versions of the bill held. |
| ai_sentences | integer | Distinct passages per law flagged for AI in the last saved print. Abbreviations such as GenAI may be missed. |
| in_first_version | integer | Of these, word for word in the first version. |
| changed | integer | Of these, with at least half of the wording of an earlier sentence. |
| new | integer | Of these, new in a later version. |
| older_law | integer | Matches to older laws here, ignoring dates and numbers. |
| cannot_be_told | integer | Passages flagged as uncertain, including possible strike marks. |
| share_in_first_version | number | Share of the sentences that stood in the first version, from zero to one. |
| first_version_ai_sentences | integer | Distinct first-print passages flagged for AI, after exclusions for struck or unrelated words. |
| first_still_there | integer | First-print passages matching the last print, including matches inside longer passages. |
| first_changed | integer | Other first-print passages at least half alike to a passage of the last print. |
| first_gone | integer | First-print passages without a match in the last print held here. |
| first_version_url | url | The first version. For California the bill’s page with all versions. |
| last_version_url | url | The last version. |

## Rows

First 20 of 442 rows. The whole table is the CSV.

| bill_key | place | bill | title | large_act | being_checked | how_it_began | first_version_day | last_version_day | versions | ai_sentences | in_first_version | changed | new | older_law | cannot_be_told | share_in_first_version | first_version_ai_sentences | first_still_there | first_changed | first_gone | first_version_url | last_version_url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| ak-20252026-HB53 | Alaska | H.B. 53 (2025–2026) | An Act making appropriations for the operating and loan program expenses of state government and for certain programs; capitalizing funds; amending appropriations; making supplemental appropriations; and providing for an effective date. | yes | no | AI not named at first | 2025-01-22 | 2025-05-20 | 8 | 1 | 0 | 1 | 0 | 0 | 0 | 0.0000 | 0 | 0 | 0 | 0 | https://www.akleg.gov/basis/Bill/Text/34?Hsid=HB0053A | https://www.akleg.gov/basis/Bill/Text/34?Hsid=HB0053Z |
| al-2024-HB168 | Alabama | H.B. 168 (2024) | Crimes & Offenses, raises max. age for offenses involving obscene materials with depictions of children, authorizes punitive damages for victims of those offenses, and directs Board of Ed. to require policies related to those offenses | no | no | One or two sentences on AI at first | 2024-02-14 | 2024-04-11 | 4 | 5 | 1 | 0 | 3 | 0 | 1 | 0.2000 | 2 | 1 | 1 | 0 | https://alison.legislature.state.al.us/files/pdf/SearchableInstruments/2024RS/HB168-int.pdf | https://alison.legislature.state.al.us/files/pdf/SearchableInstruments/2024RS/HB168-enr.pdf |
| al-2024-HB172 | Alabama | H.B. 172 (2024) | Crimes & offenses, provides criminal & civil penalties for distribution of materially deceptive media intended to influence an election | no | no | One or two sentences on AI at first | 2024-02-15 | 2024-05-09 | 4 | 6 | 2 | 1 | 3 | 0 | 0 | 0.3333 | 2 | 2 | 0 | 0 | https://alison.legislature.state.al.us/files/pdf/SearchableInstruments/2024RS/HB172-int.pdf | https://alison.legislature.state.al.us/files/pdf/SearchableInstruments/2024RS/HB172-enr.pdf |
| al-2025-HB365 | Alabama | H.B. 365 (2025) | Alabama STEM Council created in the Department of Workforce, membership and duties provided | no | no | One or two sentences on AI at first | 2025-02-27 | 2025-05-07 | 4 | 1 | 0 | 1 | 0 | 0 | 0 | 0.0000 | 1 | 0 | 1 | 0 | https://alison.legislature.state.al.us/files/pdf/SearchableInstruments/2025RS/HB365-int.pdf | https://alison.legislature.state.al.us/files/pdf/SearchableInstruments/2025RS/HB365-enr.pdf |
| al-2026-HB238 | Alabama | H.B. 238 (2026) | Appropriations from Education Trust Fund for the support, maintenance, and development of public education for fiscal year ending September 30, 2027 | yes | no | One or two sentences on AI at first | 2026-01-14 | 2026-04-08 | 5 | 3 | 1 | 2 | 0 | 0 | 0 | 0.3333 | 2 | 1 | 1 | 0 | https://alison.legislature.state.al.us/files/pdf/SearchableInstruments/2026RS/HB238-int.pdf | https://alison.legislature.state.al.us/files/pdf/SearchableInstruments/2026RS/HB238-enr.pdf |
| al-2026-SB63 | Alabama | S.B. 63 (2026) | Health care plans; to regulate the use of artificial intelligence in determinations of coverage | no | no | AI bill from the start | 2026-01-13 | 2026-04-09 | 5 | 10 | 1 | 7 | 2 | 0 | 0 | 0.1000 | 8 | 1 | 3 | 4 | https://alison.legislature.state.al.us/files/pdf/SearchableInstruments/2026RS/SB63-int.pdf | https://alison.legislature.state.al.us/files/pdf/SearchableInstruments/2026RS/SB63-enr.pdf |
| ar-2025-HB1071 | Arkansas | H.B. 1071 (2025) | To Amend The Frank Broyles Publicity Rights Protection Act Of 2016; And To Provide Protections For An Individual Whose Photograph, Voice, Or Likeness Is Reproduced Through Means Of Artificial Intelligence And Used Commercially. | no | no | AI bill from the start | 2025-02-11 | 2025-02-25 | 2 | 3 | 3 | 0 | 0 | 0 | 0 | 1.0000 | 3 | 3 | 0 | 0 | https://www.arkleg.state.ar.us/assembly/2025/2025R/Bills/HB1071.pdf | https://www.arkleg.state.ar.us/Acts/FTPDocument?path=%2FACTS%2F2025R%2FPublic%2F&file=159.pdf&ddBienniumSession=2025%2F2025R |
| ar-2025-HB1529 | Arkansas | H.B. 1529 (2025) | TO CREATE THE CRIMINAL OFFENSE OF UNLAWFUL CREATION OR DISTRIBUTION OF DEEPFAKE VISUAL MATERIAL; AND TO ESTABLISH A CAUSE OF ACTION FOR UNLAWFUL CREATION OF DEEPFAKE VISUAL MATERIAL. | no | no | AI bill from the start | 2025-04-07 | 2025-04-17 | 2 | 12 | 12 | 0 | 0 | 0 | 0 | 1.0000 | 12 | 12 | 0 | 0 | https://www.arkleg.state.ar.us/assembly/2025/2025R/Bills/HB1529.pdf | https://www.arkleg.state.ar.us/Acts/FTPDocument?path=%2FACTS%2F2025R%2FPublic%2F&file=827.pdf&ddBienniumSession=2025%2F2025R |
| ar-2025-HB1876 | Arkansas | H.B. 1876 (2025) | REGARDING THE OWNERSHIP OF MODEL TRAINING AND CONTENT GENERATED BY A GENERATIVE ARTIFICIAL INTELLIGENCE TOOL. | no | no | AI bill from the start | 2025-04-07 | 2025-04-21 | 2 | 7 | 7 | 0 | 0 | 0 | 0 | 1.0000 | 7 | 7 | 0 | 0 | https://www.arkleg.state.ar.us/assembly/2025/2025R/Bills/HB1876.pdf | https://www.arkleg.state.ar.us/Acts/FTPDocument?path=%2FACTS%2F2025R%2FPublic%2F&file=927.pdf&ddBienniumSession=2025%2F2025R |
| ar-2025-HB1877 | Arkansas | H.B. 1877 (2025) | CONCERNING CRIMINAL OFFENSES RELATED TO POSSESSION OF SEXUALLY EXPLICIT MATERIAL THAT DEPICTS A CHILD; AND TO INCLUDE A COMPUTER GENERATED IMAGE THAT IS INDISTINGUISHABLE FROM THE IMAGE OF A CHILD. | no | no | AI bill from the start | 2025-04-09 | 2025-04-22 | 2 | 14 | 14 | 0 | 0 | 0 | 0 | 1.0000 | 14 | 14 | 0 | 0 | https://www.arkleg.state.ar.us/assembly/2025/2025R/Bills/HB1877.pdf | https://www.arkleg.state.ar.us/Acts/FTPDocument?path=%2FACTS%2F2025R%2FPublic%2F&file=977.pdf&ddBienniumSession=2025%2F2025R |
| ar-2025-HB1958 | Arkansas | H.B. 1958 (2025) | TO REQUIRE PUBLIC ENTITIES TO CREATE A POLICY CONCERNING THE AUTHORIZED USE OF ARTIFICIAL INTELLIGENCE. | no | no | AI bill from the start | 2025-04-09 | 2025-04-17 | 2 | 10 | 10 | 0 | 0 | 0 | 0 | 1.0000 | 10 | 10 | 0 | 0 | https://www.arkleg.state.ar.us/assembly/2025/2025R/Bills/HB1958.pdf | https://www.arkleg.state.ar.us/Acts/FTPDocument?path=%2FACTS%2F2025R%2FPublic%2F&file=848.pdf&ddBienniumSession=2025%2F2025R |
| ar-2025-SB612 | Arkansas | S.B. 612 (2025) | TO CREATE A PRIVATE RIGHT OF ACTION AGAINST A SOCIAL MEDIA PLATFORM THAT CAUSES HARM; AND TO IMPOSE A CIVIL PENALTY ON A SOCIAL MEDIA PLATFORM THAT KNOWINGLY AND WILLFULLY CONTRIBUTES TO A MINOR'S SUICIDE OR SUICIDE ATTEMPT. | no | no | AI bill from the start | 2025-04-14 | 2025-04-21 | 2 | 3 | 3 | 0 | 0 | 0 | 0 | 1.0000 | 3 | 3 | 0 | 0 | https://www.arkleg.state.ar.us/assembly/2025/2025R/Bills/SB612.pdf | https://www.arkleg.state.ar.us/Acts/FTPDocument?path=%2FACTS%2F2025R%2FPublic%2F&file=901.pdf&ddBienniumSession=2025%2F2025R |
| az-2023-HB2482 | Arizona | H.B. 2482 (2023) | appropriations; crime victim notification fund. | no | no | AI not named at first | 2023-01-19 | 2023-05-19 | 4 | 1 | 0 | 1 | 0 | 0 | 0 | 0.0000 | 0 | 0 | 0 | 0 | https://www.azleg.gov/legtext/56leg/1R/bills/HB2482P.htm | https://www.azleg.gov/legtext/56leg/1R/laws/0154.htm |
| az-2024-HB2241 | Arizona | H.B. 2241 (2024) | bestiality; visual depiction; minors | no | no | AI not named at first | 2024-01-17 | 2024-06-21 | 4 | 1 | 0 | 0 | 1 | 0 | 0 | 0.0000 | 0 | 0 | 0 | 0 | https://www.azleg.gov/legtext/56leg/2R/bills/HB2241P.htm | https://www.azleg.gov/legtext/56leg/2R/laws/0251.htm |
| az-2024-HB2394 | Arizona | H.B. 2394 (2024) | candidates; digital impersonation; injunctive relief | no | no | One or two sentences on AI at first | 2024-01-22 | 2024-05-21 | 4 | 2 | 1 | 0 | 1 | 0 | 0 | 0.5000 | 2 | 1 | 0 | 1 | https://www.azleg.gov/legtext/56leg/2R/bills/HB2394P.htm | https://www.azleg.gov/legtext/56leg/2R/laws/0193.htm |
| az-2024-SB1359 | Arizona | S.B. 1359 (2024) | election communications; deep fakes; prohibition | no | no | AI bill from the start | 2024-01-30 | 2024-05-29 | 4 | 7 | 1 | 2 | 4 | 0 | 0 | 0.1429 | 8 | 0 | 3 | 5 | https://www.azleg.gov/legtext/56leg/2R/bills/SB1359P.htm | https://www.azleg.gov/legtext/56leg/2R/laws/0199.htm |
| az-2025-HB2342 | Arizona | H.B. 2342 (2025) | cell phone carrier; spam calls | no | no | First text given up | 2025-01-21 | 2025-04-18 | 3 | 1 | 0 | 0 | 1 | 0 | 0 | 0.0000 | 0 | 0 | 0 | 0 | https://www.azleg.gov/legtext/57leg/1R/bills/HB2342P.htm | https://www.azleg.gov/legtext/57leg/1R/laws/0081.htm |
| az-2025-HB2678 | Arizona | H.B. 2678 (2025) | indistinguishable; visual depiction; definition. | no | no | One or two sentences on AI at first | 2025-01-27 | 2025-05-12 | 4 | 1 | 1 | 0 | 0 | 0 | 0 | 1.0000 | 1 | 1 | 0 | 0 | https://www.azleg.gov/legtext/57leg/1R/bills/HB2678P.htm | https://www.azleg.gov/legtext/57leg/1R/laws/0174.htm |
| ca-20212022-SB1216 | California | S.B. 1216 (2021–2022) | Secretary of Government Operations: deepfakes. | no | no | AI bill from the start | 2022-02-17 | 2022-09-30 | 5 | 9 | 4 | 3 | 2 | 0 | 0 | 0.4444 | 12 | 5 | 4 | 3 | https://leginfo.legislature.ca.gov/faces/billNavClient.xhtml?bill_id=202120220SB1216 | https://leginfo.legislature.ca.gov/faces/billNavClient.xhtml?bill_id=202120220SB1216 |
| ca-20232024-AB1008 | California | A.B. 1008 (2023–2024) | California Consumer Privacy Act of 2018: personal information. | no | no | First text given up | 2023-02-15 | 2024-09-28 | 7 | 1 | 0 | 0 | 1 | 0 | 0 | 0.0000 | 0 | 0 | 0 | 0 | https://leginfo.legislature.ca.gov/faces/billNavClient.xhtml?bill_id=202320240AB1008 | https://leginfo.legislature.ca.gov/faces/billNavClient.xhtml?bill_id=202320240AB1008 |
