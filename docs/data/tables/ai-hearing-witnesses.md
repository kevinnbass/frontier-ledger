# Witnesses at AI and chip hearings

Table `ai-hearing-witnesses` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One witness at one hearing in the table ai-hearings-all, as the committee lists them.

Note: A person counts once at each hearing. Count only rows with hearing_status “listed”. An organization is the one the committee lists, not necessarily an employer. The kind describes the organization. It gives no view of the witness.

- Rows: 667
- CSV: [ai-hearing-witnesses.csv](ai-hearing-witnesses.csv)
- Key: `witness_key`
- Shown on the site at: `#/analysis/who-testifies-on-ai`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| hearing_key | ai-hearings-all | hearing_key | 667 | 0 |
| kind | ai-witness-kinds | kind | 667 | 0 |
| organization_normalized | ai-witness-organizations | organization | 632 | 0 |
| site_person_id | people | person_id | 15 | 0 |
| site_organization_id | organizations | organization_id | 78 | 0 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| witness_key | id | Key of the hearing and the place of the witness on the list. |
| hearing_key | id | Key of the hearing: its date, chamber and committee, with a number when one committee has two that day. |
| date | date | Date of the hearing. |
| chamber | string | House, Senate or Joint. |
| committee_short | string | Chamber and committee in a short form written for this site. |
| hearing_status | string | Status of the hearing. Only “listed” is counted. |
| witness | string | Name as the committee lists it. |
| witness_name | string | The same name without courtesy titles and degrees. Three names follow the spelling of the printed hearing, which differs from the committee's list. |
| title | string | Title or description as listed. Three family descriptions are shortened. |
| organization | string | Organization as listed. Blank when the list gives none. |
| organization_normalized | string | One spelling for each organization. When several are listed, the first one, but a current post comes before a visiting one. Blank for a former post only. |
| other_organizations | list | Other organizations in the same listing that this table recognizes, separated by “; ”. |
| kind | string | Kind of the organization, from a fixed list. It says nothing about a witness’s view. |
| site_person_id | id | Key in the people table, only when that table ties the same name to the same organization. |
| site_organization_id | id | Key in the organizations table, if the organization is there. |
| listed_as | string | The whole line under the name, without a home city. Semicolons mark line breaks. |
| official_url | url | Official page or printed record that holds the list. |

## Rows

First 20 of 667 rows. The whole table is the CSV.

| witness_key | hearing_key | date | chamber | committee_short | hearing_status | witness | witness_name | title | organization | organization_normalized | other_organizations | kind | site_person_id | site_organization_id | listed_as | official_url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 2019-03-12-senate-armed-services#1 | 2019-03-12-senate-armed-services | 2019-03-12 | Senate | Senate Armed Services | listed | Dr. Peter T. Highnam | Peter T. Highnam | Deputy Director | Defense Advanced Research Projects Agency | Department of Defense |  | federal agency |  |  | Deputy Director, Defense Advanced Research Projects Agency | https://www.armed-services.senate.gov/hearings/19-03-12-artificial-intelligence-initiatives-within-the-department-of-defense |
| 2019-03-12-senate-armed-services#2 | 2019-03-12-senate-armed-services | 2019-03-12 | Senate | Senate Armed Services | listed | Mr. Michael A. Brown | Michael A. Brown | Director | Defense Innovation Unit | Department of Defense |  | federal agency |  |  | Director, Defense Innovation Unit | https://www.armed-services.senate.gov/hearings/19-03-12-artificial-intelligence-initiatives-within-the-department-of-defense |
| 2019-03-12-senate-armed-services#3 | 2019-03-12-senate-armed-services | 2019-03-12 | Senate | Senate Armed Services | listed | Lieutenant General John N.T. Shanahan, USAF | John N.T. Shanahan | Director | Joint Artificial Intelligence Center, Office of the Department of Defense Chief Information Officer | Department of Defense |  | federal agency |  |  | Director, Joint Artificial Intelligence Center, Office of the Department of Defense Chief Information Officer | https://www.armed-services.senate.gov/hearings/19-03-12-artificial-intelligence-initiatives-within-the-department-of-defense |
| 2019-06-13-house-intelligence#1 | 2019-06-13-house-intelligence | 2019-06-13 | House | House Intelligence | listed | Mrs. Danielle Citron | Danielle Citron | Professor of Law | University of Maryland Francis King Carey School of Law | University of Maryland |  | university |  |  | Professor of Law, University of Maryland Francis King Carey School of Law | https://docs.house.gov/Committee/Calendar/ByEvent.aspx?EventID=109620 |
| 2019-06-13-house-intelligence#2 | 2019-06-13-house-intelligence | 2019-06-13 | House | House Intelligence | listed | Mr. Jack Clark | Jack Clark | Policy Director | Open AI | OpenAI |  | AI developer |  | openai | Policy Director, Open AI | https://docs.house.gov/Committee/Calendar/ByEvent.aspx?EventID=109620 |
| 2019-06-13-house-intelligence#3 | 2019-06-13-house-intelligence | 2019-06-13 | House | House Intelligence | listed | Dr. David Doermann | David Doermann | Professor | SUNY Empire Innovation and Director, Artificial Intelligence Institute, University at Buffalo | University at Buffalo |  | university |  |  | Professor, SUNY Empire Innovation and Director, Artificial Intelligence Institute, University at Buffalo | https://docs.house.gov/Committee/Calendar/ByEvent.aspx?EventID=109620 |
| 2019-06-13-house-intelligence#4 | 2019-06-13-house-intelligence | 2019-06-13 | House | House Intelligence | listed | Mr. Clint Watts | Clint Watts | Distinguished Research Fellow and Senior Fellow | Foreign Policy Research Institute and Alliance for Securing Democracy, German Marshall Fund | Foreign Policy Research Institute |  | think tank or nonprofit |  |  | Distinguished Research Fellow and Senior Fellow, Foreign Policy Research Institute and Alliance for Securing Democracy, German Marshall Fund | https://docs.house.gov/Committee/Calendar/ByEvent.aspx?EventID=109620 |
| 2019-06-25-house-homeland-security#1 | 2019-06-25-house-homeland-security | 2019-06-25 | House | House Homeland Security | listed | Dr. Ben Buchanan | Ben Buchanan | Assistant Teaching Professor, Georgetown University | Senior Faculty Fellow, Center for Security and Emerging Technology, Mortara Center | Georgetown University | Center for Security and Emerging Technology (CSET), Georgetown University | university | ben-buchanan |  | Assistant Teaching Professor, Georgetown University, Senior Faculty Fellow, Center for Security and Emerging Technology, Mortara Center | https://docs.house.gov/Committee/Calendar/ByEvent.aspx?EventID=109697 |
| 2019-06-25-house-homeland-security#2 | 2019-06-25-house-homeland-security | 2019-06-25 | House | House Homeland Security | listed | Mr. Alex Stamos | Alex Stamos | Adjunct Professor, Freeman Spogli Institute | Program Director, Stanford Internet Observatory, Encina Hall | Stanford University |  | university |  |  | Adjunct Professor, Freeman Spogli Institute, Program Director, Stanford Internet Observatory, Encina Hall | https://docs.house.gov/Committee/Calendar/ByEvent.aspx?EventID=109697 |
| 2019-06-25-house-homeland-security#3 | 2019-06-25-house-homeland-security | 2019-06-25 | House | House Homeland Security | listed | Mr. Julian Sanchez | Julian Sanchez | Senior Fellow | Cato Institute | Cato Institute |  | think tank or nonprofit |  |  | Senior Fellow, Cato Institute | https://docs.house.gov/Committee/Calendar/ByEvent.aspx?EventID=109697 |
| 2019-06-26-house-science#1 | 2019-06-26-house-science | 2019-06-26 | House | House Science | listed | Ms. Meredith Whittaker | Meredith Whittaker | Co-Founder | AI Now Institute, New York University | AI Now Institute | New York University | think tank or nonprofit |  |  | Co-Founder, AI Now Institute, New York University | https://docs.house.gov/Committee/Calendar/ByEvent.aspx?EventID=109688 |
| 2019-06-26-house-science#2 | 2019-06-26-house-science | 2019-06-26 | House | House Science | listed | Mr. Jack Clark | Jack Clark | Policy Director | OpenAI | OpenAI |  | AI developer |  | openai | Policy Director, OpenAI | https://docs.house.gov/Committee/Calendar/ByEvent.aspx?EventID=109688 |
| 2019-06-26-house-science#3 | 2019-06-26-house-science | 2019-06-26 | House | House Science | listed | Ms. Joy Buolamwini | Joy Buolamwini | Founder | Algorithmic Justice League | Algorithmic Justice League |  | think tank or nonprofit |  |  | Founder, Algorithmic Justice League | https://docs.house.gov/Committee/Calendar/ByEvent.aspx?EventID=109688 |
| 2019-06-26-house-science#4 | 2019-06-26-house-science | 2019-06-26 | House | House Science | listed | Dr. Georgia Tourassi | Georgia Tourassi | Director | Health Data Sciences Institute, Oak Ridge National Laboratory | Oak Ridge National Laboratory |  | federal agency |  |  | Director, Health Data Sciences Institute, Oak Ridge National Laboratory | https://docs.house.gov/Committee/Calendar/ByEvent.aspx?EventID=109688 |
| 2019-06-26-house-financial-services#1 | 2019-06-26-house-financial-services | 2019-06-26 | House | House Financial Services | listed | Nicol Turner-Lee, Ph.D. | Nicol Turner-Lee | Fellow, Governance Studies, Center for Technology Innovation | Brookings Institution | Brookings Institution |  | think tank or nonprofit |  |  | Fellow, Governance Studies, Center for Technology Innovation, Brookings Institution | https://docs.house.gov/Committee/Calendar/ByEvent.aspx?EventID=109735 |
| 2019-06-26-house-financial-services#2 | 2019-06-26-house-financial-services | 2019-06-26 | House | House Financial Services | listed | Bonnie Buchanan, Ph.D. | Bonnie Buchanan | Head of School of Finance and Accounting and Professor of Finance, Surrey Business School | University of Surrey | University of Surrey |  | university |  |  | Head of School of Finance and Accounting and Professor of Finance, Surrey Business School, University of Surrey | https://docs.house.gov/Committee/Calendar/ByEvent.aspx?EventID=109735 |
| 2019-06-26-house-financial-services#3 | 2019-06-26-house-financial-services | 2019-06-26 | House | House Financial Services | listed | Douglas Merrill, Ph.D. | Douglas Merrill | Founder and Chief Executive Officer | ZestFinance | ZestFinance |  | other company |  |  | Founder and Chief Executive Officer, ZestFinance | https://docs.house.gov/Committee/Calendar/ByEvent.aspx?EventID=109735 |
| 2019-06-26-house-financial-services#4 | 2019-06-26-house-financial-services | 2019-06-26 | House | House Financial Services | listed | R. Jesse McWaters | R. Jesse McWaters | Financial Innovation Lead | World Economic Forum | World Economic Forum |  | think tank or nonprofit |  |  | Financial Innovation Lead, World Economic Forum | https://docs.house.gov/Committee/Calendar/ByEvent.aspx?EventID=109735 |
| 2019-09-12-house-financial-services#1 | 2019-09-12-house-financial-services | 2019-09-12 | House | House Financial Services | listed | Ms. Anne Washington | Anne Washington | Assistant Professor of Data Policy | NYU Steinhardt School | New York University |  | university |  |  | Assistant Professor of Data Policy, NYU Steinhardt School | https://docs.house.gov/Committee/Calendar/ByEvent.aspx?EventID=109912 |
| 2019-09-12-house-financial-services#2 | 2019-09-12-house-financial-services | 2019-09-12 | House | House Financial Services | listed | Ms. Valerie Abend | Valerie Abend | Managing Director | Accenture Security | Accenture |  | other company |  | accenture | Managing Director, Accenture Security | https://docs.house.gov/Committee/Calendar/ByEvent.aspx?EventID=109912 |
