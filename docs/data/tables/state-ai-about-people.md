# Systems about people on state lists

Table `state-ai-about-people` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One system on a state’s list whose words tie it to a step in a person’s case.

Note: Chosen by this site from the words of the lists. Not all are AI.

- Rows: 22
- CSV: [state-ai-about-people.csv](state-ai-about-people.csv)
- Key: `system_id`
- Shown on the site at: `#/analysis/state-ai-that-decides-about-people`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| system_id | id | Number given by this site. |
| state | string | Name of the state that keeps the list. |
| agency | string | Agency, in short words. |
| system | string | Name of the system, shortened. |
| card_name | string | Shorter name for the summary card, California only. |
| about | string | What the person’s case is about, in groups made by this site. |
| card_line | string | What it does in this site’s words, California only. |
| what_the_list_says | string | What it does, in the words of the list. |
| stage | string | Stage. Listed: the list does not give one. |
| list_on_deciding | string | What the list says on who decides, on checks or on effects. |
| list_url | url | Address of the state’s list with the system. |

## Rows

All 22 rows.

| system_id | state | agency | system | card_name | about | card_line | what_the_list_says | stage | list_on_deciding | list_url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| CA-1 | California | Prisons | COMPAS | COMPAS | Prison and parole | Rates what help a prisoner needs | to identify a needs value that demonstrates the level of need from high to low | In use | Staff are trained never to use the score as the sole factor | https://www.cdt.ca.gov/wp-content/uploads/2026/06/High-Risk-ADS-Report-for-Program-Year-2025.pdf |
| CA-2 | California | Prisons | California Static Risk Assessment | Static Risk Assessment | Prison and parole | Predicts arrests after release | will predict the likelihood that an offender will incur a felony arrest within a three-year period after release to parole | In use | Individuals with CSRA score 5 are excluded from participation in the Male Community Reentry Program and the Female Community Reentry Program … the appeal must be sent to the county that reported the criminal history | https://www.cdt.ca.gov/wp-content/uploads/2026/06/High-Risk-ADS-Report-for-Program-Year-2025.pdf |
| CA-3 | California | Prisons | Parole Violation and Disposition Tracking System | Parole tracking system | Prison and parole | Suggests sanctions and discharge | The tool is used to provide DAPO with a “Retain on Parole” or “Discharge” recommendation | In use | Parole Agents can override the recommendation as necessary | https://www.cdt.ca.gov/wp-content/uploads/2026/06/High-Risk-ADS-Report-for-Program-Year-2025.pdf |
| CA-4 | California | California State University | Proctorio | Proctorio | Schools and tests | Flags possible cheating in exams | Helps determine whether a student is cheating using a rating of behaviors during testing | In use | Students have the right to appeal grades and reported cheating behavior | https://www.cdt.ca.gov/wp-content/uploads/2026/06/High-Risk-ADS-Report-for-Program-Year-2025.pdf |
| CA-5 | California | California State University | Turnitin AI writing detection | Turnitin | Schools and tests | Flags essays that AI may have written | Helps determine whether a student’s essay or assignment was generated using AI writing systems | In use | University practices require human review of all flagged submissions before disciplinary action | https://www.cdt.ca.gov/wp-content/uploads/2026/06/High-Risk-ADS-Report-for-Program-Year-2025.pdf |
| CA-6 | California | Unemployment office | Thomson Reuters Fraud Detect | Fraud Detect | Benefits | Sorts jobless claims by fraud risk | triages claims by risk (high/medium/low) | In use | All ADS output is human reviewed | https://www.cdt.ca.gov/wp-content/uploads/2026/06/High-Risk-ADS-Report-for-Program-Year-2025.pdf |
| CA-7 | California | Cannabis regulator | Cannabis Product Image Analyzer | Cannabis image check | Licenses | Checks packages for appeal to children | Can indicate potential violations of CCR sections pertaining to attractive to children packaging of cannabis products | In development | they can reach the DCC at the email address provided on the webpage to request a review by DCC staff | https://www.cdt.ca.gov/wp-content/uploads/2026/06/High-Risk-ADS-Report-for-Program-Year-2025.pdf |
| CA-8 | California | California State University | Custom chatbot for job applications | Job application chatbot | Jobs | Looked for applicants who qualify | Assists in identifying candidates who meet minimum qualifications to help determine which candidates advance to the next stage of selection | Stopped | Human review | https://www.cdt.ca.gov/wp-content/uploads/2026/06/High-Risk-ADS-Report-for-Program-Year-2025.pdf |
| CT-1 | Connecticut | Education | Smarter Balanced automated scoring |  | Schools and tests |  | Teachers can accept the score provided by the automated scoring engine or override it | Listed | No: “No” in the column on decisions | https://data.ct.gov/d/8kut-uzcx |
| CT-2 | Connecticut | Labor | Azure AI Search |  | Benefits |  | The tool analyzes the data in Integrity data warehouse to identify possible UI Claims | Listed | No: “No” in the column on decisions | https://data.ct.gov/d/8kut-uzcx |
| CT-3 | Connecticut | State treasurer | Kelmar Fraud Index |  | Claims and taxes |  | KFI correlates data from claim submissions to look for fraud | Listed | No: “No” in the column on decisions | https://data.ct.gov/d/8kut-uzcx |
| CT-4 | Connecticut | Several agencies | LexisNexis BehavioSec and ThreatMetrix |  | Identity checks |  | transparently evaluate risk throughout the user journey | Listed | No: “No” in the column on decisions | https://data.ct.gov/d/8kut-uzcx |
| NY-1 | New York | Labor | Eightfold job matching |  | Jobs |  | Help Job seekers be given more tailored or suggested job opportunities based on their experience and interests | Listed | The list has no column on this | https://data.ny.gov/d/fgvt-qr4i |
| NY-2 | New York | Civil service | LinkedIn |  | Jobs |  | It also shows which skills from an applicant's LinkedIn profile and resume match the job posting | Listed | The list has no column on this | https://data.ny.gov/d/fgvt-qr4i |
| NY-3 | New York | Environmental conservation | Everblue pesticide exam |  | Licenses |  | flag potential instances of cheating or misconduct | Listed | The list has no column on this | https://data.ny.gov/d/fgvt-qr4i |
| NY-4 | New York | Medicaid inspector general | Maestro Automated Valuation System |  | Claims and taxes |  | Valuations are performed on claims to determine the likelihood of a claim being related to an accident | Listed | MAVS does not make autonomous medical decisions about an individual or their eligibility | https://data.ny.gov/d/fgvt-qr4i |
| NY-5 | New York | Motor vehicles | Document AI |  | Licenses |  | provide feedback on whether a document appears to be expired and/or matches a user’s entry | Listed | The list has no column on this | https://data.ny.gov/d/fgvt-qr4i |
| VT-1 | Vermont | Administration (taxes) | Gen TAX |  | Claims and taxes |  | Flags returns as potentially fraudulent, holds for later processing | Listed | Support decisions for Fraud determinations | https://legislature.vermont.gov/Documents/2026/Workgroups/House%20Energy%20and%20Digital/Reports%20and%20Resources/W~Agency%20of%20Digital%20Services~2026%20Annual%20Report%20Final~1-21-2026.pdf |
| NH-1 | New Hampshire | Unemployment office | Adjudication Assistant |  | Benefits |  | Prompts claimants through answering questions related to adjudication process | Testing | The list has no column on this | https://mm.nh.gov/files/uploads/doit/documents/annual-ai-systems-report-2026.pdf |
| NH-2 | New Hampshire | Unemployment office | Collection Agent |  | Benefits |  | Aid with collecting overpayments | Testing | The list has no column on this | https://mm.nh.gov/files/uploads/doit/documents/annual-ai-systems-report-2026.pdf |
| NH-3 | New Hampshire | Health and human services | New Heights Caseworker Policy Engine |  | Benefits |  | Assist case workers in navigating TANF-related policies and child welfare rules. | Planned | The list has no column on this | https://mm.nh.gov/files/uploads/doit/documents/annual-ai-systems-report-2026.pdf |
| MD-1 | Maryland | Commission on civil rights | Complaint intake tool |  | Complaints |  | Uses AI to streamline the intake, classification, and processing of civil rights complaints | Planned | The list has no column on this | https://ai.maryland.gov/ai-inventory/systems-and-software-use |
