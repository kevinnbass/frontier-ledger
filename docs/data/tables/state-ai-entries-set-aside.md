# Entries withdrawn or set aside

Table `state-ai-entries-set-aside` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One entry that an agency withdrew or that this site read and did not count.

Note: Not every entry of the lists that was left out.

- Rows: 21
- CSV: [state-ai-entries-set-aside.csv](state-ai-entries-set-aside.csv)
- Key: `entry_id`
- Shown on the site at: `#/analysis/state-ai-that-decides-about-people`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| entry_id | id | Number given by this site. |
| state | string | Name of the state that keeps the list. |
| agency | string | Agency, in short words. |
| entry | string | Name of the entry, shortened. |
| why | string | Withdrawn by the agency, or why this site did not count it. |
| words | string | Words of the list. |
| list_url | url | Address of the state’s list with the entry. |

## Rows

All 21 rows.

| entry_id | state | agency | entry | why | words | list_url |
| --- | --- | --- | --- | --- | --- | --- |
| CA-W1 | California | Transportation | Traffic Mobility Insights | Withdrawn by the agency | there was no natural person being materially impacted by TMI’s output | https://www.cdt.ca.gov/wp-content/uploads/2026/06/High-Risk-ADS-Report-for-Program-Year-2025.pdf |
| CA-W2 | California | Transportation | Vulnerable Roadside Users | Withdrawn by the agency | there was no natural person being materially impacted by VRU’s output | https://www.cdt.ca.gov/wp-content/uploads/2026/06/High-Risk-ADS-Report-for-Program-Year-2025.pdf |
| CA-W3 | California | Institute for Regenerative Medicine | SentinelOne | Withdrawn by the agency | SentinelOne MDR is an automated cybersecurity tool | https://www.cdt.ca.gov/wp-content/uploads/2026/06/High-Risk-ADS-Report-for-Program-Year-2025.pdf |
| CA-W4 | California | Science Center | Avigilon Control Center | Withdrawn by the agency | ADS-based features are disabled and there are no plans to enable these in the future | https://www.cdt.ca.gov/wp-content/uploads/2026/06/High-Risk-ADS-Report-for-Program-Year-2025.pdf |
| CA-W5 | California | Finance | Legislative Bill Analysis | Withdrawn by the agency | DOF determined that no natural persons are materially impacted | https://www.cdt.ca.gov/wp-content/uploads/2026/06/High-Risk-ADS-Report-for-Program-Year-2025.pdf |
| CA-W6 | California | Rehabilitation | Case Services Data Analytics and Modeling | Withdrawn by the agency | The system’s processes employ only compilations of data | https://www.cdt.ca.gov/wp-content/uploads/2026/06/High-Risk-ADS-Report-for-Program-Year-2025.pdf |
| CA-W7 | California | Health Care Access and Information | Funding Portal | Withdrawn by the agency | This system does not leverage machine learning, statistical modeling, artificial intelligence or data analytics in determining eligibility | https://www.cdt.ca.gov/wp-content/uploads/2026/06/High-Risk-ADS-Report-for-Program-Year-2025.pdf |
| CT-B1 | Connecticut | Insurance | Quadient AR | Rates customers of an office; not said to be persons | predict timing and likelihood of repayment by customers | https://data.ct.gov/d/8kut-uzcx |
| CT-B2 | Connecticut | Secretary of the State | Pyrra | Reads posts, no person’s case | identify potential misinformation related to CT election laws and administration on social media sites | https://data.ct.gov/d/8kut-uzcx |
| CT-B3 | Connecticut | Workforce | CareerConnect CT | Helps to write, does not rate | build a description of their competencies and work history | https://data.ct.gov/d/8kut-uzcx |
| CT-B4 | Connecticut | Several agencies | CrowdStrike | Guards computers, though the list says it decides | real-time detection and response to a wide range of cyber threats | https://data.ct.gov/d/8kut-uzcx |
| NY-B1 | New York | Developmental disabilities | Lytx Machine Vision | Watches driving; no decision on a person is named | detect risky and distracted driving behavior | https://data.ny.gov/d/fgvt-qr4i |
| NY-B2 | New York | Health | EmarcLite | Sorts reports, no person’s case | determine reportability of cancer | https://data.ny.gov/d/fgvt-qr4i |
| VT-B1 | Vermont | Transportation | DriveWyze weigh station bypass | Sorts trucking companies | Which carriers get the bypass or pull-in notification | https://legislature.vermont.gov/Documents/2026/Workgroups/House%20Energy%20and%20Digital/Reports%20and%20Resources/W~Agency%20of%20Digital%20Services~2026%20Annual%20Report%20Final~1-21-2026.pdf |
| VT-B2 | Vermont | Transportation | DriveWyze roadside inspection | Sorts trucks and trucking companies | Determination for selection for inspection ultimately made by the site coordinator | https://legislature.vermont.gov/Documents/2026/Workgroups/House%20Energy%20and%20Digital/Reports%20and%20Resources/W~Agency%20of%20Digital%20Services~2026%20Annual%20Report%20Final~1-21-2026.pdf |
| VT-B3 | Vermont | Digital services | Okta login check | Login step only | Prompts for MFA less frequently if the user is following known patterns | https://legislature.vermont.gov/Documents/2026/Workgroups/House%20Energy%20and%20Digital/Reports%20and%20Resources/W~Agency%20of%20Digital%20Services~2026%20Annual%20Report%20Final~1-21-2026.pdf |
| NH-B1 | New Hampshire | Corrections | Public Records Search | Does not say who is searched or why | AI powered on-line investigation software | https://mm.nh.gov/files/uploads/doit/documents/annual-ai-systems-report-2026.pdf |
| NH-B2 | New Hampshire | Unemployment office | Claimant Chatbot | Answers questions, does not rate | Help claimants with filing for benefits | https://mm.nh.gov/files/uploads/doit/documents/annual-ai-systems-report-2026.pdf |
| NH-B3 | New Hampshire | Justice | Investigative Research | Sorts evidence, no person’s case named | Assist investigators and prosecutors to sort through large amounts of evidence | https://mm.nh.gov/files/uploads/doit/documents/annual-ai-systems-report-2026.pdf |
| MD-B1 | Maryland | Veterans | Hospice Dynamix | The agency names finances as the use | analyze financial and operational data to provide real-time insights | https://ai.maryland.gov/ai-inventory/maryland-ai-use-cases |
| MD-B2 | Maryland | Human services | Reading benefit papers | Reads documents, does not rate | ingest, classify, and analyze documents submitted by the public for benefits programs | https://ai.maryland.gov/ai-inventory/systems-and-software-use |
