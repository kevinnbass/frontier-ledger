# Hearing titles checked for AI and chips

Table `ai-hearing-titles-checked` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One title that names a listed word or comes close to one.

Note: A Senate hearing can appear under the title in the Congress.gov record, which differs from the committee’s own title. Business meetings, markups and nominations are out.

- Rows: 351
- CSV: [ai-hearing-titles-checked.csv](ai-hearing-titles-checked.csv)
- Key: `title_key`
- Shown on the site at: `#/analysis/ai-hearings-by-year`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| hearing_key | ai-hearings-all | hearing_key | 177 | 0 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| title_key | id | Date and a running number. |
| date | date | Date in the record. |
| chamber | string | House, Senate or Joint. |
| committee | string | Committee, when the record names it. |
| title | string | Title in the record named under title_from. Long titles are cut at 400 characters. |
| matched_words | list | Listed words found in the title. |
| near_words | list | Words close to the subject that do not count by themselves. |
| verdict | string | “in”, “out” or “not held”. |
| reason | string | Reason for the verdict. |
| hearing_key | id | Key of the hearing, for titles that are in or not held. |
| title_from | string | Record that supplies this title. |
| event_id | id | Event number in the Congress.gov and House records. |

## Rows

First 20 of 351 rows. The whole table is the CSV.

| title_key | date | chamber | committee | title | matched_words | near_words | verdict | reason | hearing_key | title_from | event_id |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 2019-03-12-1 | 2019-03-12 | Senate | Senate Committee on Armed Services | Artificial Intelligence Initiatives within the Department of Defense | artificial intelligence |  | in | Title names artificial intelligence | 2019-03-12-senate-armed-services | committee page |  |
| 2019-04-30-1 | 2019-04-30 | House | House Science, Space, and Technology Subcommittee on Research and Technology | Closing the Loop: Emerging Technologies in Plastics Recycling |  | emerging or critical technology | out | Near match only. The title names emerging or critical technology, not AI or chips |  | Congress.gov record | 109359 |
| 2019-05-22-1 | 2019-05-22 | House |  | “Facial Recognition Technology (Part 1): Its Impact on our Civil Rights and Liberties” |  | facial recognition or biometric | out | Near match only. The title names facial recognition or biometric, not AI or chips |  | Congress.gov record | 109521 |
| 2019-05-22-2 | 2019-05-22 | House |  | Facial Recognition Technology (Part 1): Its Impact on our Civil Rights and Liberties |  | facial recognition or biometric | out | Near match only. The title names facial recognition or biometric, not AI or chips |  | Congress.gov record | 109522 |
| 2019-06-04-1 | 2019-06-04 | House |  | Facial Recognition Technology (Part II): Ensuring Transparency in Government Use |  | facial recognition or biometric | out | Near match only. The title names facial recognition or biometric, not AI or chips |  | Congress.gov record | 109578 |
| 2019-06-13-1 | 2019-06-13 | House | House Permanent Select Committee on Intelligence | National Security Challenges of Artificial Intelligence, Manipulated Media, and “Deepfakes” | artificial intelligence; deepfake | generative or synthetic | in | Title names artificial intelligence; deepfake | 2019-06-13-house-intelligence | Congress.gov record | 109620 |
| 2019-06-18-1 | 2019-06-18 | Senate |  | Hearings to examine drone security, focusing on enhancing innovation and mitigating supply chain risks. |  | drone or unmanned system | out | Near match only. The title names drone or unmanned system, not AI or chips |  | Congress.gov record | 326008 |
| 2019-06-19-1 | 2019-06-19 | Senate | Senate Homeland Security and Governmental Affairs | Business meeting to consider S.1867, to amend the Homeland Security Act of 2002 to establish in the Department of Homeland Security an Unmanned Aircraft Systems Coordinator, S.1877, to establish procedures and consequences in the event of a failure to complete regular appropriations, S.1869, to require the disclosure of ownership of high-security space leased to accommodate a Federal agency, S.153 … |  | drone or unmanned system | out | Business meeting or markup |  | Congress.gov record | 326010 |
| 2019-06-25-1 | 2019-06-25 | House | House Committee on Homeland Security | “Artificial Intelligence and Counterterrorism: Possibilities and Limitations” | artificial intelligence |  | in | Title names artificial intelligence | 2019-06-25-house-homeland-security | Congress.gov record | 109697 |
| 2019-06-25-2 | 2019-06-25 | Senate |  | Hearings to examine the use of persuasive technology on internet platforms, focusing on optimizing for engagement. |  | platform or persuasive technology | out | Near match only. The title names platform or persuasive technology, not AI or chips |  | Congress.gov record | 326044 |
| 2019-06-25-3 | 2019-06-25 | Senate | Senate Foreign Relations | Business meeting to consider S.727, to combat international extremism by addressing global fragility and violence and stabilizing conflict-affected areas, S.1102, to promote security and energy partnerships in the Eastern Mediterranean, S.1309, to identify and combat corruption in countries, to establish a tiered system of countries with respect to levels of corruption by their governments and the … |  | export control; named company | out | Business meeting or markup |  | Congress.gov record | 326051 |
| 2019-06-26-1 | 2019-06-26 | House | House Science, Space, and Technology | Artificial Intelligence: Societal and Ethical Implications | artificial intelligence |  | in | Title names artificial intelligence | 2019-06-26-house-science | Congress.gov record | 109688 |
| 2019-06-26-2 | 2019-06-26 | House | House Financial Services | Task Force on Artificial Intelligence: Perspectives on Artificial Intelligence: Where We Are and the Next Frontier in Financial Services | artificial intelligence |  | in | Title names artificial intelligence | 2019-06-26-house-financial-services | Congress.gov record | 109735 |
| 2019-07-10-1 | 2019-07-10 | House | House Homeland Security | About Face: Examining the Department of Homeland Security’s Use of Facial Recognition and Other Biometric Technologies |  | facial recognition or biometric | out | Near match only. The title names facial recognition or biometric, not AI or chips |  | Congress.gov record | 109753 |
| 2019-07-10-2 | 2019-07-10 | Senate | Senate Commerce, Science, and Transportation | Business meeting to consider S.149, to establish a Senior Scams Prevention Advisory Council, S.153, to promote veteran involvement in STEM education, computer science, and scientific research, S.384, to require the Secretary of Commerce, acting through the Director of the National Institute of Standards and Technology, to help facilitate the adoption of composite technology in infrastructure in th … |  | computing | out | Business meeting or markup |  | Congress.gov record | 326128 |
| 2019-07-10-3 | 2019-07-10 | Senate | Senate Foreign Relations | Hearings to examine defense cooperation, focusing on the use of emergency authorities under the Arms Export Control Act. |  | export control | out | Near match only. The title names export control, not AI or chips |  | Congress.gov record | 326130 |
| 2019-07-18-1 | 2019-07-18 | Senate | Senate Banking, Housing, and Urban Affairs | Hearings to examine export control reform implementation, focusing on outside perspectives. |  | export control | out | Near match only. The title names export control, not AI or chips |  | Congress.gov record | 326165 |
| 2019-07-24-1 | 2019-07-24 | Senate | Senate Homeland Security and Governmental Affairs | Business meeting to consider S.2162, to require the Commissioner of U.S. Customs and Border Protection to annually hire at least 600 new Border Patrol agents, to report quarterly to Congress on the status of the Border Patrol workforce, and to conduct a comprehensive staffing analysis, S.1976, to amend the FAST Act to improve the Federal permitting process, S.2065, to require the Secretary of Home … | deepfake |  | out | Business meeting or markup |  | Congress.gov record | 326200 |
| 2019-09-12-1 | 2019-09-12 | House | House Financial Services | Task Force on Artificial Intelligence: The Future of Identity in Financial Services: Threats, Challenges, and Opportunities | artificial intelligence |  | in | Title names artificial intelligence | 2019-09-12-house-financial-services | Congress.gov record | 109912 |
| 2019-09-24-1 | 2019-09-24 | House | House Science, Space, and Technology Subcommittee on Research and Technology | Artificial Intelligence and the Future of Work | artificial intelligence |  | in | Title names artificial intelligence | 2019-09-24-house-science | Congress.gov record | 109981 |
