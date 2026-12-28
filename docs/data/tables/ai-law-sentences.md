# Sentences on AI in the laws

Table `ai-law-sentences` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One sentence on AI in the last version of a law that this site holds.

Note: State and federal laws. Large acts on many subjects, resolutions and the second copy of a bill carried over are left out. A match with an earlier text is a fact about two texts and does not say who wrote either.

- Rows: 4019
- CSV: [ai-law-sentences.csv](ai-law-sentences.csv)
- Key: `sentence_key`
- Shown on the site at: `#/bill-text`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| bill_key | state-ai-measures | measure_key | 3972 | 47 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| sentence_key | id | Bill and place of the sentence in the last version. |
| bill_key | string | Key of the bill: place, session and number. |
| sentence | string | The sentence or numbered part, as cut from the text. |
| stands_under | string | The line of the bill that opens the list the sentence stands in, such as “does not include any of the following”; several lines, outermost first, with > between them. Without it an exclusion reads as its opposite. Blank if the sentence is no item of a list or no line opens it. The words “not found” stand where the line was not found. |
| origin | string | Where the sentence comes from: it stood in the first version, came in later, changed later or stands in an older act; or why that cannot be told. |
| first_version_with_it_day | date | Day of the first version that holds this sentence. Blank if not proven. |
| step | string | Step of that version in plain words. |
| earlier_source | string | Name of the earliest other text with most or some of the same words: a bill key, a law or a published model text. |
| earlier_day | date | Day of that text, if proven. |
| earlier_url | url | Address of that text. |
| asked_by | string | Body on record asking for the change, or objecting to the words changed. |
| document_day | string | Day of the document that shows it; a committee paper can be younger than the request it quotes. |
| text_url | url | The last version. |

## Rows

First 20 of 4019 rows. The whole table is the CSV.

| sentence_key | bill_key | sentence | stands_under | origin | first_version_with_it_day | step | earlier_source | earlier_day | earlier_url | asked_by | document_day | text_url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| al-2021-SB78\|1 | al-2021-SB78 | Section 1. (a) There is established the Alabama Council on Advanced Technology and Artificial Intelligence. |  | only one version | 2021-02-02 |  |  |  |  |  |  | http://alisondb.legislature.state.al.us/ALISON/SearchableInstruments/2021rs/PrintFiles/SB78-int.pdf |
| al-2021-SB78\|2 | al-2021-SB78 | (b) The council shall review and advise the Governor and the Legislature on all aspects of the use and development of advanced technology and artificial intelligence in this state. |  | only one version | 2021-02-02 |  |  |  |  |  |  | http://alisondb.legislature.state.al.us/ALISON/SearchableInstruments/2021rs/PrintFiles/SB78-int.pdf |
| al-2021-SB78\|3 | al-2021-SB78 | (d) All persons appointed to the council other than legislators shall have one or more of the following qualifications: Expertise in matters relating to artificial intelligence, workforce development, technology, ethics, privacy, or computer science. |  | only one version | 2021-02-02 |  |  |  |  |  |  | http://alisondb.legislature.state.al.us/ALISON/SearchableInstruments/2021rs/PrintFiles/SB78-int.pdf |
| al-2021-SB78\|4 | al-2021-SB78 | (i) The council shall submit to the Governor and Legislature an annual report each year on any recommendations the council may have for administrative or policy action relating to advanced technology and artificial intelligence. |  | only one version | 2021-02-02 |  |  |  |  |  |  | http://alisondb.legislature.state.al.us/ALISON/SearchableInstruments/2021rs/PrintFiles/SB78-int.pdf |
| al-2022-SB56\|1 | al-2022-SB56 | (1) ARTIFICIAL INTELLIGENCE. |  | only one version | 2022-01-11 |  |  |  |  |  |  | http://alisondb.legislature.state.al.us/ALISON/SearchableInstruments/2022rs/PrintFiles/SB56-int.pdf |
| al-2022-SB56\|2 | al-2022-SB56 | (2) FACIAL RECOGNITION SERVICE. |  | only one version | 2022-01-11 |  |  |  |  |  |  | http://alisondb.legislature.state.al.us/ALISON/SearchableInstruments/2022rs/PrintFiles/SB56-int.pdf |
| al-2022-SB56\|3 | al-2022-SB56 | Any computer software, algorithm, product, or application that collects or electronically analyzes information for the purpose of identifying an individual by using technology capable of uniquely identifying or verifying a person by comparing and analyzing patterns based on that individual's facial contours. |  | only one version | 2022-01-11 |  |  |  |  |  |  | http://alisondb.legislature.state.al.us/ALISON/SearchableInstruments/2022rs/PrintFiles/SB56-int.pdf |
| al-2022-SB56\|4 | al-2022-SB56 | Section 2. (a) A state or local law enforcement agency may not use artificial intelligence or a facial recognition service to engage in ongoing surveillance, conduct real-time or near real-time identification, or start persistent tracking, except under any of the following circumstances: |  | only one version | 2022-01-11 |  |  |  |  |  |  | http://alisondb.legislature.state.al.us/ALISON/SearchableInstruments/2022rs/PrintFiles/SB56-int.pdf |
| al-2022-SB56\|5 | al-2022-SB56 | (b) A state or local law enforcement agency may not use the results of artificial intelligence or a facial recognition service as the sole basis to establish probable cause in a criminal investigation or to make an arrest. |  | only one version | 2022-01-11 |  |  |  |  |  |  | http://alisondb.legislature.state.al.us/ALISON/SearchableInstruments/2022rs/PrintFiles/SB56-int.pdf |
| al-2022-SB56\|6 | al-2022-SB56 | The results of a facial recognition service may be used only in conjunction with other information and evidence lawfully obtained by a law enforcement officer to establish probable cause in a criminal investigation or to make an arrest. |  | only one version | 2022-01-11 |  |  |  |  |  |  | http://alisondb.legislature.state.al.us/ALISON/SearchableInstruments/2022rs/PrintFiles/SB56-int.pdf |
| al-2022-SB56\|7 | al-2022-SB56 | (c) A state or local law enforcement agency may not use artificial intelligence or a facial recognition service to identify an individual based on a sketch or other manually produced image. |  | only one version | 2022-01-11 |  |  |  |  |  |  | http://alisondb.legislature.state.al.us/ALISON/SearchableInstruments/2022rs/PrintFiles/SB56-int.pdf |
| al-2024-HB168\|1 | al-2024-HB168 | (6) With artificial technology, perpetrators can now computer-generate depictions of children that are indistinguishable from depictions of real children; use parts of images of real children to create a composite image that is unidentifiable as a particular child and in a way that prevents even an expert from concluding that parts of images of real children were used; and disguise pictures of real children being abused by making the image look computer-generated. | Section 2. The Legislature finds and declares the following: | came in later | 2024-02-22 | amended |  |  |  |  |  | https://alison.legislature.state.al.us/files/pdf/SearchableInstruments/2024RS/HB168-enr.pdf |
| al-2024-HB168\|2 | al-2024-HB168 | (8) Artificially-generated child sexual abuse material re-victimizes actual child victims, as their images are collected from the Internet and studied by artificial intelligence tools to create new images. | Section 2. The Legislature finds and declares the following: | came in later | 2024-02-22 | amended |  |  |  |  |  | https://alison.legislature.state.al.us/files/pdf/SearchableInstruments/2024RS/HB168-enr.pdf |
| al-2024-HB168\|3 | al-2024-HB168 | A visual depiction created, altered, or produced by digital, computer generated, or other means that a reasonable person would conclude is of an actual individual under 18 years of age engaged in sexually explicit conduct." |  | not told: older law may stand in it | 2024-02-22 | amended |  |  |  |  |  | https://alison.legislature.state.al.us/files/pdf/SearchableInstruments/2024RS/HB168-enr.pdf |
| al-2024-HB168\|4 | al-2024-HB168 | (b) No civil action may be brought pursuant to this section for actions taken to prevent, detect, protect against, report, or respond to the production, generation, incorporation, or synthesization through artificial intelligence of child sexual abuse material. |  | came in later | 2024-02-22 | amended |  |  |  |  |  | https://alison.legislature.state.al.us/files/pdf/SearchableInstruments/2024RS/HB168-enr.pdf |
| al-2024-HB168\|5 | al-2024-HB168 | (2) Include within the written policy a prohibition of private, explicit, or pornographic images generated with artificial intelligence. | Section 7. The State Board of Education shall require each local board of education to do all of the following before the start of the 2024-2025 school year: | stood in the first version | 2024-02-14 | introduced |  |  |  |  |  | https://alison.legislature.state.al.us/files/pdf/SearchableInstruments/2024RS/HB168-enr.pdf |
| al-2024-HB172\|1 | al-2024-HB172 | (1) ARTIFICIAL INTELLIGENCE. |  | stood in the first version | 2024-02-15 | introduced |  |  |  |  |  | https://alison.legislature.state.al.us/files/pdf/SearchableInstruments/2024RS/HB172-enr.pdf |
| al-2024-HB172\|2 | al-2024-HB172 | Any artificial system or generative artificial intelligence system that performs tasks under varying and unpredictable circumstances without significant human oversight or that can learn from experience and improve performance when exposed to data sets. |  | changed later | 2024-03-21 | amended | us-115-HR5356 | 2018-03-20 | https://www.govinfo.gov/content/pkg/BILLS-115hr5356ih/xml/BILLS-115hr5356ih.xml |  |  | https://alison.legislature.state.al.us/files/pdf/SearchableInstruments/2024RS/HB172-enr.pdf |
| al-2024-HB172\|3 | al-2024-HB172 | Any candidate, candidate campaign committee, political party, political action committee, other political committee or entity, any employee, representative, or agent of the foregoing, or any other person who prepares, creates, or causes the preparation or creation and the dissemination of any political advertising, material, or media produced by generative artificial intelligence. |  | came in later | 2024-05-09 | passed |  |  |  |  |  | https://alison.legislature.state.al.us/files/pdf/SearchableInstruments/2024RS/HB172-enr.pdf |
| al-2024-HB172\|4 | al-2024-HB172 | The term does not include a broadcaster, cable provider, digital newspaper, online service, Internet service provider, streaming platform, provider, or developer of any technology in the generation of media by artificial intelligence, or any employee, representative, or agent thereof, solely for the distribution of a creator, sponsor, or purchaser's political advertising, material, or media (3) DEPICTED INDIVIDUAL. |  | came in later | 2024-05-09 | passed |  |  |  |  |  | https://alison.legislature.state.al.us/files/pdf/SearchableInstruments/2024RS/HB172-enr.pdf |
