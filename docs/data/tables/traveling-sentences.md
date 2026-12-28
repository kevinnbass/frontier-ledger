# Sentences that travel between states

Table `traveling-sentences` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One sentence on AI that stands, the same or nearly the same, in bills of three states or more.

Note: Among the texts this site holds. Nearly the same: at least 60 percent of the groups of three words are shared. It does not say who wrote the sentence.

- Rows: 647
- CSV: [traveling-sentences.csv](traveling-sentences.csv)
- Key: `family_key`
- Shown on the site at: `#/bill-text`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| family_key | id | Short key of the sentence. |
| sentence | string | The sentence as its earliest dated text has it. |
| stands_under | string | The line that opens the list the sentence stands in, in that earliest text, such as “does not include any of the following”; several lines, outermost first, with > between them. Without it an exclusion reads as its opposite. Blank if the sentence is no item of a list or no line opens it. The words “not found” stand where the line was not found. |
| states | integer | States with a bill that holds it. |
| bills | integer | Bills that hold it, copies in the other chamber included. |
| laws | integer | Laws that hold it in the last version. |
| first_day | date | Day of the earliest dated text. Blank if the first place is not proven. |
| first_in | string | All texts of that first day. |
| first_kind | string | bill, law or model text. |
| last_day | date | Latest day of a version that holds it. |
| first_url | url | Address of the earliest text. |

## Rows

First 20 of 647 rows. The whole table is the CSV.

| family_key | sentence | stands_under | states | bills | laws | first_day | first_in | first_kind | last_day | first_url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| w0001 | (1) “Artificial intelligence” means an engineered or machine-based system that varies in its level of autonomy and that can, for explicit or implicit objectives, infer from the input it receives how to generate outputs that can influence physical or virtual environments. |  | 27 | 155 | 32 | 2024-04-18 | ca-20232024-AB2355; ca-20232024-AB2652; ca-20232024-AB2885; ca-20232024-AB3204; ca-20232024-AB3211 | bill | 2026-12-03 | https://leginfo.legislature.ca.gov/faces/billNavClient.xhtml?bill_id=202320240AB2355 |
| w0002 | The term artificial intelligence means a machine-based system that can, for a given set of human-defined objectives, make predictions, recommendations or decisions influencing real or virtual environments. |  | 23 | 104 | 9 | 2020-03-12 | us-116-HR6216 | bill | 2026-06-15 | https://www.govinfo.gov/content/pkg/BILLS-116hr6216ih/xml/BILLS-116hr6216ih.xml |
| w0003 | (51) "Synthetic media" means an image, an audio recording, or a video recording of an individual's appearance, speech, or conduct that has been intentionally manipulated with the use of generative adversarial network techniques or other digital technology in a manner to create a realistic but false image, audio, or video that produces: |  | 19 | 39 | 4 | 2020-02-07 | wa-20192020-SB6513 | bill | 2025-06-18 | http://lawfilesext.leg.wa.gov/Biennium/2019-20/Htm/Bills/Senate%20Bills/6513-S.htm |
| w0004 | (1) the acceptance of a general or broad terms of use agreement or a similar document that contains descriptions of artificial intelligence along with other unrelated information; | "Consent" does not include an agreement that is obtained by the following: | 13 | 16 | 5 | 2025-04-07 | il-20252026-HB1806 | bill | 2026-06-08 | https://www.ilga.gov/ftp/legislation/104/HB/10400HB1806eng.htm |
| w0005 | (E) any metrics used to evaluate the performance and known limitations of the high-risk artificial intelligence system; | (2) Each impact assessment completed pursuant to this subsection shall include, at a minimum: | 12 | 21 | 1 | 2024-01-09 | vt-20232024-H710 | bill | 2026-02-26 | https://legislature.vermont.gov/Documents/2024/Docs/BILLS/H-0710/H-0710%20As%20Introduced.pdf |
| w0006 | (i) retaining information on prior interactions or user sessions and user preferences to personalize the interaction and facilitate ongoing engagement with the AI companion; | 4. (a) "AI companion" means a system using artificial intelligence, generative artificial intelligence, and/or emotional recognition algorithms designed to simulate a sustained human or human-like relationship with a user by: | 12 | 19 | 5 | 2025-05-06 | ny-20252026-A3008; ny-20252026-S3008 | bill | 2026-06-08 | http://legislation.nysenate.gov/pdf/bills/2025/A3008C |
| w0007 | (2) the patient or the patient's legally authorized representative provides consent to the use of artificial intelligence. | (b) No licensed professional shall be permitted to use artificial intelligence to assist in providing supplementary support in therapy or psychotherapy where the client's therapeutic session is recorded or transcribed unless: | 12 | 15 | 3 | 2025-04-07 | il-20252026-HB1806 | bill | 2026-06-04 | https://www.ilga.gov/ftp/legislation/104/HB/10400HB1806eng.htm |
| w0008 | (3) "Artificial intelligence system" means any machine-based system that, for any explicit or implicit objective, infers from the inputs such system receives how to generate outputs, including, but not limited to, content, decisions, predictions or recommendations, that can influence physical or virtual environments; | Section 1. (NEW) (Effective October 1, 2024) For the purposes of this section and sections 2 to 7, inclusive, of this act, unless the context otherwise requires: | 11 | 38 | 4 | 2024-02-21 | ct-2024-SB2 | bill | 2026-11-09 | https://www.cga.ct.gov/2024/TOB/S/PDF/2024SB-00002-R01-SB.PDF |
| w0009 | (iii) Profiling in furtherance of solely automated decisions that produce legal or similarly significant effects concerning the consumer. | (a) A consumer shall have the right to: > (5) Opt out of the processing of the personal data for purposes of: | 11 | 23 | 2 | 2023-02-21 | ri-2023-HB5745 | bill | 2026-06-04 | http://webserver.rilegislature.gov/BillText/BillText23/HouseText23/H5745.pdf |
| w0010 | A single impact assessment may address a comparable set of high-risk artificial intelligence systems deployed or used by a deployer. |  | 11 | 19 | 1 | 2024-01-09 | va-2024-HB747; va-2025-HB747; vt-20232024-H710 | bill | 2026-02-26 | https://lis.virginia.gov/cgi-bin/legp604.exe?241+ful+HB747+pdf |
| w0011 | 4. If the deployer used data to customize the high-risk artificial intelligence system, an overview of the categories of data the deployer used to customize such high-risk artificial intelligence system; | Each impact assessment completed pursuant to this subsection shall include, at a minimum: | 11 | 18 | 1 | 2024-02-05 | va-2024-HB747; va-2025-HB747 | bill | 2026-02-26 | https://lis.virginia.gov/cgi-bin/legp604.exe?241+ful+HB747H1 |
| w0012 | (b) (1) “Companion chatbot” means an artificial intelligence system with a natural language interface that provides adaptive, human-like responses to user inputs and is capable of meeting a user’s social needs, including by exhibiting anthropomorphic features and being able to sustain a relationship across multiple interactions. |  | 11 | 17 | 2 | 2025-03-28 | ca-20252026-SB243 | bill | 2026-04-30 | https://leginfo.legislature.ca.gov/faces/billNavClient.xhtml?bill_id=202520260SB243 |
| w0013 | (a) An individual, corporation, or entity may not provide, advertise, or otherwise offer therapy or psychotherapy services, including through the use of Internet-based artificial intelligence, to the public in this State unless the therapy or psychotherapy services are conducted by an individual who is a licensed professional. |  | 11 | 14 | 3 | 2025-04-07 | il-20252026-HB1806 | bill | 2026-06-04 | https://www.ilga.gov/ftp/legislation/104/HB/10400HB1806eng.htm |
| w0014 | (B) the specific purpose of the artificial intelligence tool or system that will be used; and | (b) No licensed professional shall be permitted to use artificial intelligence to assist in providing supplementary support in therapy or psychotherapy where the client's therapeutic session is recorded or transcribed unless: > (1) the patient or the patient's legally authorized representative is informed in writing of the following: | 11 | 14 | 4 | 2025-04-07 | il-20252026-HB1806 | bill | 2026-06-04 | https://www.ilga.gov/ftp/legislation/104/HB/10400HB1806eng.htm |
| w0015 | (A) Information that a frontier model outputs if the information is otherwise publicly accessible in a substantially similar form from a source other than a foundation model. | (2) “Catastrophic risk” does not include a foreseeable and material risk from any of the following: | 10 | 24 | 3 | 2025-09-05 | ca-20252026-SB53 | bill | 2026-12-03 | https://leginfo.legislature.ca.gov/faces/billNavClient.xhtml?bill_id=202520260SB53 |
| w0016 | (C) Harm caused by a frontier model in combination with other software if the frontier model did not materially contribute to the harm. | (2) “Catastrophic risk” does not include a foreseeable and material risk from any of the following: | 10 | 22 | 3 | 2025-09-05 | ca-20252026-SB53 | bill | 2026-12-03 | https://leginfo.legislature.ca.gov/faces/billNavClient.xhtml?bill_id=202520260SB53 |
| w0017 | (4) A frontier model that uses deceptive techniques against the frontier developer to subvert the controls or monitoring of its frontier developer outside of the context of an evaluation designed to elicit this behavior and in a manner that demonstrates materially increased catastrophic risk. | (d) “Critical safety incident” means any of the following: | 10 | 20 | 3 | 2025-09-05 | ca-20252026-SB53 | bill | 2026-10-05 | https://leginfo.legislature.ca.gov/faces/billNavClient.xhtml?bill_id=202520260SB53 |
| w0018 | "This media has been manipulated or generated by artificial intelligence.". | (b) A person may not disseminate fabricated media through a communication described in subsection (a) if: > (4) the fabricated media does not include a disclaimer that meets the following requirements: > (A) The disclaimer must state: | 10 | 17 | 1 | 2024-01-09 | in-2024-HB1283 | bill | 2026-09-02 | https://iga.in.gov/pdf-documents/123/2024/house/bills/HB1283/HB1283.01.INTR.pdf |
| w0019 | “Deceptive or fraudulent deepfake”, synthetic media that depicts a candidate or political party with the intent to injure the reputation of the candidate or party or otherwise deceive a voter and that: |  | 10 | 15 | 2 | 2024-01-04 | ma-20232024-S2730 | bill | 2025-04-17 | https://malegislature.gov/Bills/193/S2730.pdf |
| w0020 | (m) “Model weight” means a numerical parameter in an artificial intelligence model that is adjusted through training and that helps determine how inputs are transformed into outputs. |  | 9 | 23 | 4 | 2024-06-20 | ca-20232024-SB1047 | bill | 2026-12-03 | https://leginfo.legislature.ca.gov/faces/billNavClient.xhtml?bill_id=202320240SB1047 |
