# Medical devices with AI on the FDA’s list

Table `medical-ai-devices` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One device decision on the FDA’s list of devices with AI: one submission number.

Note: Decided from September 1995 to Sept. 30, 2026. The FDA says the list is not complete. At least three approvals were later withdrawn. Allowed for sale does not mean better than a doctor.

- Rows: 1709
- CSV: [medical-ai-devices.csv](medical-ai-devices.csv)
- Key: `submission_number`
- Shown on the site at: `#/analysis/medical-devices-with-ai`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| company_group | medical-ai-device-companies | company | 1709 | 0 |
| year | medical-ai-devices-by-year | year | 1709 | 0 |
| path | medical-ai-device-paths | path | 1709 | 0 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| submission_number | id | The FDA’s number of the decision. K: clearance as a similar device. DEN: a new kind. P: full approval; a part after a slash is a change to an older approval. |
| decided | date | Day of the FDA’s final decision, from its list. |
| year | year | Year of that day. |
| device | string | Name of the device as the list prints it. |
| company | string | Company as the list prints it. |
| company_group | string | One name for the company’s printed spellings. |
| panel | string | The FDA’s medical group that led the review, from its list. |
| kind_of_use | string | Scanner or X-ray machine, Software for scans, or Radiation treatment: devices of the radiology group, sorted by product code. Software that stands under a scanner’s code was moved to Software for scans after its summary was read. Some that are left as machines may still be software. Other: all other groups. |
| product_code | string | The FDA’s three-letter code for the kind of device. |
| code_name | string | What the FDA’s file of codes says the code stands for. For P950009 the list prints the code NMN; its approval has MNM, and the name is that of MNM. |
| path | string | Similar to an earlier device (510(k) clearance), New kind, low to moderate risk (De Novo), Full approval (premarket approval), or Change to an older approval (a supplement). |
| approval_change | string | For a change to an older approval: its kind, its reason and its words in the FDA’s file. |
| received | date | Day the FDA received the papers, from openFDA. |
| days_to_decision | integer | Days from that day to the decision, both from openFDA. For P980025 openFDA has the decision on Sept. 25, 1998, the list on Sept. 2. Waiting for the company is included. |
| recalls | integer | Recalls on file that name this number, in the field for it or in the description of the product. Blank for changes to an older approval: recalls name only the older approval. |
| summary_words | string | Which of these words the device’s public summary holds: foundation model, language model, generative. Finding a word is not using the thing: a summary can say that it is not used. |
| summary_says_ai | string | Yes where the public summary holds a common word for AI, such as machine learning, in small or capital letters. A No can miss a word in a picture. Read by eye: the main pages are scanned pictures, and a reader looked only for words of the newest kind of AI. No text to search: no summary is posted, the file holds only a letter and a form, or its scanned pages were not read. |
| what_summary_says | string | What the passages with these words say, read one by one. |
| summary_url | url | The public summary, where one was found. |
| url | url | The FDA’s page on the decision. |

## Rows

First 20 of 1709 rows. The whole table is the CSV.

| submission_number | decided | year | device | company | company_group | panel | kind_of_use | product_code | code_name | path | approval_change | received | days_to_decision | recalls | summary_words | summary_says_ai | what_summary_says | summary_url | url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| K254302 | 2026-09-30 | 2026 | ECG Analysis Software (AiTiALVSD) | Medical AI Co., Ltd. | Medical AI | Cardiovascular | Other | QYE | Reduced Ejection Fraction Machine Learning-Based Notification Software | Similar to an earlier device |  | 2025-12-31 | 273 | 0 |  | Yes |  | https://www.accessdata.fda.gov/cdrh_docs/pdf25/K254302.pdf | https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfpmn/pmn.cfm?ID=K254302 |
| K262257 | 2026-09-30 | 2026 | Spine Planning (3.0); Spine & Trauma Navigation; Alignment System Spine | Brainlab SE | Brainlab | Neurology | Other | OLO | Orthopedic Stereotaxic Instrument | Similar to an earlier device |  | 2026-07-02 | 90 | 0 |  | Yes |  | https://www.accessdata.fda.gov/cdrh_docs/pdf26/K262257.pdf | https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfpmn/pmn.cfm?ID=K262257 |
| K262015 | 2026-09-29 | 2026 | Elucid FFR-IQ (B.1) | Elucid Bioimaging, Inc. | Elucid Bioimaging | Cardiovascular | Other | PJA | Coronary Vascular Physiologic Simulation Software | Similar to an earlier device |  | 2026-06-15 | 106 | 0 |  | Yes |  | https://www.accessdata.fda.gov/cdrh_docs/pdf26/K262015.pdf | https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfpmn/pmn.cfm?ID=K262015 |
| K261225 | 2026-09-29 | 2026 | CAS-One IR | Cascination AG | Cascination | Radiology | Scanner or X-ray machine | JAK | System, X-Ray, Tomography, Computed | Similar to an earlier device |  | 2026-04-15 | 167 | 0 |  | Yes |  | https://www.accessdata.fda.gov/cdrh_docs/pdf26/K261225.pdf | https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfpmn/pmn.cfm?ID=K261225 |
| K262196 | 2026-09-25 | 2026 | Invisalign System | Align Technology, Inc. | Align Technology | Dental | Other | PNN | Orthodontic Software | Similar to an earlier device |  | 2026-06-29 | 88 | 0 |  | Yes |  | https://www.accessdata.fda.gov/cdrh_docs/pdf26/K262196.pdf | https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfpmn/pmn.cfm?ID=K262196 |
| K260140 | 2026-09-25 | 2026 | Aevice Wheeze Detection Module | Aevice Health Pte. , Ltd. | Aevice Health | Anesthesiology | Other | PHZ | Abnormal Breath Sound Device | Similar to an earlier device |  | 2026-01-20 | 248 | 0 |  | Yes |  | https://www.accessdata.fda.gov/cdrh_docs/pdf26/K260140.pdf | https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfpmn/pmn.cfm?ID=K260140 |
| K254297 | 2026-09-25 | 2026 | Tempus ECG-MR | Tempus AI, Inc. | Tempus AI | Cardiovascular | Other | SBQ | Atrial Fibrillation Risk Prediction Machine Learning-Based Notification Software | Similar to an earlier device |  | 2025-12-31 | 268 | 0 |  | Yes |  | https://www.accessdata.fda.gov/cdrh_docs/pdf25/K254297.pdf | https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfpmn/pmn.cfm?ID=K254297 |
| K254255 | 2026-09-25 | 2026 | S-Patch CardioAI | Wellysis Corp. | Wellysis | Cardiovascular | Other | DPS | Electrocardiograph | Similar to an earlier device |  | 2025-12-29 | 270 | 0 |  | Yes |  | https://www.accessdata.fda.gov/cdrh_docs/pdf25/K254255.pdf | https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfpmn/pmn.cfm?ID=K254255 |
| K254230 | 2026-09-25 | 2026 | CapsoView (CVV); CapsoCloud (CLD) | CapsoVision, Inc. | CapsoVision | Gastroenterology-Urology | Other | QZF | Gastrointestinal Capsule Endoscopy Analysis Software Device | Similar to an earlier device |  | 2025-12-29 | 270 | 0 |  | Yes |  | https://www.accessdata.fda.gov/cdrh_docs/pdf25/K254230.pdf | https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfpmn/pmn.cfm?ID=K254230 |
| K260023 | 2026-09-25 | 2026 | TumorSight Risk | SimBioSys, Inc. | SimBioSys | Pathology | Other | SHW | Pathology Software Algorithm Device Analyzing Digital Images For Breast Cancer Prognosis | Similar to an earlier device |  | 2026-01-05 | 263 | 0 |  | Yes |  | https://www.accessdata.fda.gov/cdrh_docs/pdf26/K260023.pdf | https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfpmn/pmn.cfm?ID=K260023 |
| K260055 | 2026-09-25 | 2026 | syngo.CT Brain Quantification | Siemens Medical Solutions USA, Inc. | Siemens Healthineers | Radiology | Software for scans | QIH | Automated Radiological Image Processing Software | Similar to an earlier device |  | 2026-01-08 | 260 | 0 |  | Yes |  | https://www.accessdata.fda.gov/cdrh_docs/pdf26/K260055.pdf | https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfpmn/pmn.cfm?ID=K260055 |
| K262548 | 2026-09-25 | 2026 | EPIQ Inspira Series Diagnostic Ultrasound System; Affiniti Series Diagnostic Ultrasound System | Philips Ultrasound, LLC | Philips | Radiology | Scanner or X-ray machine | IYN | System, Imaging, Pulsed Doppler, Ultrasonic | Similar to an earlier device |  | 2026-07-23 | 64 | 0 |  | Yes |  | https://www.accessdata.fda.gov/cdrh_docs/pdf26/K262548.pdf | https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfpmn/pmn.cfm?ID=K262548 |
| K260597 | 2026-09-23 | 2026 | VIRTUE QA | ProNova Solutions | ProNova Solutions | Radiology | Radiation treatment | LHN | System, Radiation Therapy, Charged-Particle, Medical | Similar to an earlier device |  | 2026-02-24 | 211 | 0 |  | Yes |  | https://www.accessdata.fda.gov/cdrh_docs/pdf26/K260597.pdf | https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfpmn/pmn.cfm?ID=K260597 |
| K262390 | 2026-09-22 | 2026 | BoneXpert | Visiana | Visiana | Radiology | Software for scans | QIH | Automated Radiological Image Processing Software | Similar to an earlier device |  | 2026-07-13 | 71 | 0 |  | Yes |  | https://www.accessdata.fda.gov/cdrh_docs/pdf26/K262390.pdf | https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfpmn/pmn.cfm?ID=K262390 |
| K261725 | 2026-09-21 | 2026 | OtoCompanion (Version 1.0) | Ironsides Medical, Inc. | Ironsides Medical | Ear Nose & Throat | Other | SHL | Ear, Nose, And Throat Image Analyzer | Similar to an earlier device |  | 2026-05-26 | 118 | 0 |  | Yes |  | https://www.accessdata.fda.gov/cdrh_docs/pdf26/K261725.pdf | https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfpmn/pmn.cfm?ID=K261725 |
| K261368 | 2026-09-21 | 2026 | Rapid Platform (R6.7) | Ischemaview, Inc. | iSchemaView (RapidAI) | Radiology | Software for scans | QIH | Automated Radiological Image Processing Software | Similar to an earlier device |  | 2026-04-27 | 147 | 0 |  | No |  | https://www.accessdata.fda.gov/cdrh_docs/pdf26/K261368.pdf | https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfpmn/pmn.cfm?ID=K261368 |
| K260008 | 2026-09-18 | 2026 | Deterioration Index Version 2 | Epic Systems Corporation | Epic Systems | Cardiovascular | Other | QNL | Medium-Term Adjunctive Predictive Cardiovascular Indicator | Similar to an earlier device |  | 2026-01-02 | 259 | 0 |  | Yes |  | https://www.accessdata.fda.gov/cdrh_docs/pdf26/K260008.pdf | https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfpmn/pmn.cfm?ID=K260008 |
| K261229 | 2026-09-18 | 2026 | SCENARIA View Phase 6.0 | Fujifilm Corporation | Fujifilm | Radiology | Scanner or X-ray machine | JAK | System, X-Ray, Tomography, Computed | Similar to an earlier device |  | 2026-04-15 | 156 | 0 |  | Yes |  | https://www.accessdata.fda.gov/cdrh_docs/pdf26/K261229.pdf | https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfpmn/pmn.cfm?ID=K261229 |
| K261729 | 2026-09-17 | 2026 | EnSite™ X EP System | Abbott Medical | Abbott | Cardiovascular | Other | DQK | Computer, Diagnostic, Programmable | Similar to an earlier device |  | 2026-05-26 | 114 | 0 |  | Yes |  | https://www.accessdata.fda.gov/cdrh_docs/pdf26/K261729.pdf | https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfpmn/pmn.cfm?ID=K261729 |
| K260906 | 2026-09-16 | 2026 | a2z-Abdo-Triage | A2z Radiology Ai, Inc. | A2z Radiology Ai | Radiology | Software for scans | QAS | Radiological Computer-Assisted Triage And Notification Software | Similar to an earlier device |  | 2026-03-19 | 181 | 0 |  | Yes |  | https://www.accessdata.fda.gov/cdrh_docs/pdf26/K260906.pdf | https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfpmn/pmn.cfm?ID=K260906 |
