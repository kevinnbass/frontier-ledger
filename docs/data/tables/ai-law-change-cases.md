# Changes to AI laws, eight cases

Table `ai-law-change-cases` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One change to an AI law that a public paper asked for, with the words before and after.

Note: Picked by one rule: the change stands in the law; two bodies from each of four sides; the plainest record first, then the oldest paper.

- Rows: 8
- CSV: [ai-law-change-cases.csv](ai-law-change-cases.csv)
- Key: `case_no`
- Shown on the site at: `#/analysis/who-asked-for-the-change`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| bill_key | state-ai-measures | measure_key | 8 | 0 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| case_no | integer | Order by the rule. |
| side | string | Kind of group or office that asked. |
| who | string | Group, company or office that asked. |
| bill_key | string | Key of the bill: place, session and number. |
| bill | string | State, number and session. |
| what_the_bill_is | string | What the bill is about. |
| asked | string | What it wanted, in this site’s words. |
| paper_words | string | Words of the paper. |
| paper | string | The paper that shows the request. |
| paper_day | date | Day of the paper. |
| words_before | string | Words of the version before, or what stood there. |
| version_before | date | Day of the version before. |
| words_after | string | Words of the version with the change. |
| version_after | date | Day of the version with the change. |
| proof | string | What the record shows. |
| note | string | What else to know. |
| paper_url | url | Address of that paper. |
| before_url | url | The version before. |
| after_url | url | The version with the change. |

## Rows

All 8 rows.

| case_no | side | who | bill_key | bill | what_the_bill_is | asked | paper_words | paper | paper_day | words_before | version_before | words_after | version_after | proof | note | paper_url | before_url | after_url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Business | Motion Picture Association | ca-20232024-AB2602 | California A.B. 2602 (2023–2024) | contracts for digital copies of a performer | Several clarifications. The report lists some, including a request to use the definition of “digital replica” from AB 1836. | They request a number of clarifications, most of which are reflected in the amendments below. | Report of the Assembly privacy committee | 2024-04-21 | No such words. | 2024-04-15 | The provision does not include a reasonably specific description of the intended uses of the digital replica. | 2024-04-25 | The record names who asked | Under the law, a contract clause without such a description cannot be enforced if other conditions are met as well. | https://leginfo.legislature.ca.gov/faces/billAnalysisClient.xhtml?bill_id=202320240AB2602 | https://leginfo.legislature.ca.gov/faces/billNavClient.xhtml?bill_id=202320240AB2602 | https://leginfo.legislature.ca.gov/faces/billNavClient.xhtml?bill_id=202320240AB2602 |
| 2 | Business | NV Energy | nv-2025-AB325 | Nevada A.B. 325 (2025) | AI in emergencies | Forbid only decisions made by AI alone. | proposed an amendment, requested by NV Energy, to clarify that a public utility shall not make a final decision on whether to reduce or shut down utility service in response to a disaster or emergency based solely on AI. | Minutes of the Assembly Government Affairs committee, page 13 | 2025-04-08 | prohibiting a public utility from using artificial intelligence to make a final decision regarding whether to reduce or shut down utility service | 2025-03-03 | prohibiting a public utility from making a final decision regarding whether to reduce or shut down utility service in response to a disaster or emergency based solely on the use of artificial intelligence | 2025-04-15 | The record names who asked | NV Energy is a power company. | https://www.leg.state.nv.us/Session/83rd2025/Minutes/Assembly/GA/Final/765.pdf#page=13 | https://www.leg.state.nv.us/Session/83rd2025/Bills/AB/AB325.pdf | https://www.leg.state.nv.us/Session/83rd2025/Bills/AB/AB325_R1.pdf |
| 3 | Rights and consumer groups | Electronic Frontier Foundation | ca-20232024-AB2355 | California A.B. 2355 (2023–2024) | campaign ads made with AI | Do not make news outlets that repeat an ad add a warning that it may be made with AI. | Since the submission of this letter, the bill has been amended to seemingly address this concern. | Letter quoted in a report of the Assembly Judiciary committee | 2024-04-04 | if the publication clearly states that the qualified political advertisement may have been generated, in whole or substantially, using artificial intelligence | 2024-04-11 | This condition is gone. | 2024-04-18 | The record says the change answers this body’s concern | The report quotes a letter of April 4 from “opponents”; the foundation is the only one it lists. It opposed the whole bill. “Seemingly” is the report’s word. | https://leginfo.legislature.ca.gov/faces/billAnalysisClient.xhtml?bill_id=202320240AB2355 | https://leginfo.legislature.ca.gov/faces/billNavClient.xhtml?bill_id=202320240AB2355 | https://leginfo.legislature.ca.gov/faces/billNavClient.xhtml?bill_id=202320240AB2355 |
| 4 | Rights and consumer groups | ACLU California Action | ca-20232024-AB1831 | California A.B. 1831 (2023–2024) | sexual images of children made with AI | Do not punish images of real adults who only look young. | With respect to ACLU’s second point, a proposed committee amendment modifies the bill’s language to specifically target “computer-generated or artificial intelligence-generated” depictions of individuals appearing to be under 18 years of age. | Report of the Assembly privacy committee | 2024-04-21 | or what appears to be a person under 18 years of age | 2024-03-21 | or contains computer-generated or artificial-intelligence-generated data depicting what appears to be a person under 18 years of age | 2024-04-25 | The record says the change answers this body’s concern | The author said the first point was already addressed. Images depicting no real child had to be obscene for the ban to apply. | https://leginfo.legislature.ca.gov/faces/billAnalysisClient.xhtml?bill_id=202320240AB1831 | https://leginfo.legislature.ca.gov/faces/billNavClient.xhtml?bill_id=202320240AB1831 | https://leginfo.legislature.ca.gov/faces/billNavClient.xhtml?bill_id=202320240AB1831 |
| 5 | Unions and professions | Consumer Attorneys of California | ca-20252026-SB813 | California S.B. 813 (2025–2026) | private bodies that certify AI as safe | Drop the defense based on AI certification for injury or property claims. It excluded intentional misconduct. | harmed California consumers should not be stripped of their rights through an unjustified affirmative defense. | Report of the Senate Judiciary committee | 2025-04-28 | For personal injury or property damage, excluding intentional misconduct, the bill said “it shall be an affirmative defense to liability that the artificial intelligence model or artificial intelligence application in question was certified by an MRO at the time of the plaintiff’s injuries.” | 2025-03-26 | there shall be a rebuttable presumption that the developer exercised reasonable care | 2025-05-01 | The record says the change answers this body’s concern | The report lists this among amendments made “in response to the concerns outlined above.” Other groups raised concerns too. An MRO is a private body that would have certified AI. The law has neither rule. | https://leginfo.legislature.ca.gov/faces/billAnalysisClient.xhtml?bill_id=202520260SB813 | https://leginfo.legislature.ca.gov/faces/billNavClient.xhtml?bill_id=202520260SB813 | https://leginfo.legislature.ca.gov/faces/billNavClient.xhtml?bill_id=202520260SB813 |
| 6 | Public offices | State Bar of California | ca-20252026-AB1651 | California A.B. 1651 (2025–2026) | AI in the exam for lawyers | Limit disclosure to exam and study content the State Bar developed or expressly commissioned. | The author has agreed to amend the bill to address this concern by making the disclosure apply only to content developed by or at the explicit direction of the State Bar. | Report of the Senate Judiciary committee | 2026-06-12 | The State Bar shall disclose the use of artificial intelligence-generated content | 2026-03-26 | For any content developed by or at the explicit direction of the State Bar, the State Bar shall disclose the use of artificial intelligence-generated content | 2026-06-18 | The record says the change answers this body’s concern | The State Bar is the public body that licenses lawyers. | https://leginfo.legislature.ca.gov/faces/billAnalysisClient.xhtml?bill_id=202520260AB1651 | https://leginfo.legislature.ca.gov/faces/billNavClient.xhtml?bill_id=202520260AB1651 | https://leginfo.legislature.ca.gov/faces/billNavClient.xhtml?bill_id=202520260AB1651 |
| 7 | Public offices | Vermont Artificial Intelligence Task Force | vt-20192020-H16 | Vermont H. 16 (2019–2020) | state boards, among them the task force on AI | Let the task force meet 15 times, not ten, and work until September 2019. | authorize the Task Force to meet up to 15 times and to provide that its existence be terminated on September 30, 2019 | The task force’s own report, page 5 | 2019-02-15 | No word on the task force. The older law allowed ten meetings. | 2019-02-01 | The Task Force shall meet not more than […] 15 times | 2019-06-17 | Asked before it came in | Public hearings for testimony on AI were outside the cap. The law continued the group until January 2020. | https://legislature.vermont.gov/Documents/2020/WorkGroups/Senate%20Government%20Operations/Artificial%20Intelligence%20Task%20Force/W~Brian%20Breslend~Vermont%20Artificial%20Intelligence%20Task%20Force%20Feb%202019%20Update%20Report-1~2-8-2019.pdf#page=5 | https://legislature.vermont.gov/Documents/2020/Docs/BILLS/H-0016/H-0016%20As%20Passed%20by%20the%20House%20Unofficial.pdf | https://legislature.vermont.gov/Documents/2020/Docs/ACTS/ACT061/ACT061%20As%20Enacted.pdf |
| 8 | Unions and professions | California Medical Association | ca-20232024-AB3030 | California A.B. 3030 (2023–2024) | messages to patients written by AI | No notice is needed when a human has read the message. | requesting amendments so that the required disclosure would not apply in those instances where the communication was reviewed by a human. | Report of the Senate Health committee | 2024-06-24 | No such exception. | 2024-06-18 | If a communication is generated by generative artificial intelligence and read and reviewed by a human licensed or certified health care provider, the requirements of subdivision (a) do not apply. | 2024-06-27 | Asked before it came in | The state’s society of radiologists and its hospital association asked for the same. The report does not tie the change to any of them. | https://leginfo.legislature.ca.gov/faces/billAnalysisClient.xhtml?bill_id=202320240AB3030 | https://leginfo.legislature.ca.gov/faces/billNavClient.xhtml?bill_id=202320240AB3030 | https://leginfo.legislature.ca.gov/faces/billNavClient.xhtml?bill_id=202320240AB3030 |
