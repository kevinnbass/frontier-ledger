# Contracts that mention AI

Table `ai-contract-awards` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One federal contract whose record holds the words artificial intelligence, with an action in fiscal 2023 to 2026.

Note: Obligations are amounts legally committed, for everything in the contract. bought is filled only for contracts read by hand. A fiscal year runs from October through September.

- Rows: 951
- CSV: [ai-contract-awards.csv](ai-contract-awards.csv)
- Key: `award_key`
- Shown on the site at: `#/analysis/who-sells-ai-to-the-government`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| seller | ai-contract-sellers | seller | 951 | 0 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| award_key | id | Identifier of the contract at USAspending.gov. |
| award_id | string | Number of the contract or order. |
| seller | string | Seller group linked by names and IDs across actions. Earlier commitments go to the latest recipient’s group. |
| recipient | string | Recipient as the record prints it. |
| recipient_uei | id | The recipient’s number in the government’s register. |
| parent | string | Parent retained for grouping. Blank where this site treated the parent as the recipient. |
| agency | string | Agency that awarded the contract. |
| office | string | Part of the agency. |
| description | string | Description in the agency’s words. On Dec. 24, 2026, the same search for machine learning finds 491 contracts. |
| fy2023_usd | usd | Net obligations of actions in fiscal 2023. |
| fy2024_usd | usd | Net obligations of actions in fiscal 2024. |
| fy2025_usd | usd | Net obligations of actions in fiscal 2025. |
| fy2026_usd | usd | Net obligations of actions in fiscal 2026. |
| four_years_usd | usd | Sum of the four fiscal years. Can be negative when money was taken back. |
| since_signed_usd | usd | Net obligations of all actions since the contract was signed. |
| first_action | date | Day of the first action. |
| last_action | date | Day of the newest action. |
| under_award | string | Number of the larger contract under which this is an order. Blank for a contract that stands alone. |
| small_business_research | string | yes for an SBIR or STTR code or an explicit SBIR or STTR description. |
| read_in | string | Which group read by hand the contract belongs to: ten largest sellers, random sample or both. |
| bought | string | What the contract buys, judged from its description. Blank where not read. |
| url | url | Page of the contract at USAspending.gov. |

## Rows

First 20 of 951 rows. The whole table is the CSV.

| award_key | award_id | seller | recipient | recipient_uei | parent | agency | office | description | fy2023_usd | fy2024_usd | fy2025_usd | fy2026_usd | four_years_usd | since_signed_usd | first_action | last_action | under_award | small_business_research | read_in | bought | url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| CONT_AWD_W911QX25C0002_9700_-NONE-_-NONE- | W911QX25C0002 | ECS Federal | ECS FEDERAL, LLC | XYB4JU4PA6T4 | ASGN INCORPORATED | Department of Defense | Department of the Army | CONTRACT TO RESEARCH, DEVELOP, MODIFY, DEPLOY, OPERATE, AND MAINTAIN ARTIFICIAL INTELLIGENCE/MACHINE LEARNING (AI/ML) ALGORITHMS AND MODELS. | 0.00 | 0.00 | 46636622.67 | 43769347.00 | 90405969.67 | 90405969.67 | 2025-01-30 | 2026-09-24 |  | no | ten largest sellers | AI itself | https://www.usaspending.gov/award/CONT_AWD_W911QX25C0002_9700_-NONE-_-NONE- |
| CONT_AWD_140D0421C0002_1406_-NONE-_-NONE- | 140D0421C0002 | Tuknik | TUKNIK GOVERNMENT SERVICES LLC | GN2VKJH7LBC3 | KONIAG, INC. | Department of the Interior | Departmental Offices | INFORMATION TECHNOLOGY (IT), ARTIFICIAL INTELLIGENCE (AI), AND MACHINE LEARNING (ML) PROGRAMMATIC SUPPORT SERVICES FOR THE DEPARTMENT OF DEFENSE CHIEF INFORMATION OFFICER (DOD CIO) JOINT ARTIFICIAL INTELLIGENCE CENTER (JAIC) | 21013595.03 | 28829369.01 | 4810350.89 | 0.00 | 54653314.93 | 106725460.68 | 2020-12-21 | 2025-10-20 |  | no | ten largest sellers | Support, training, data or equipment for AI | https://www.usaspending.gov/award/CONT_AWD_140D0421C0002_1406_-NONE-_-NONE- |
| CONT_AWD_W909MY26F0009_9700_W909MY26D0002_9700 | W909MY26F0009 | Huntington Ingalls | ENLIGHTEN, LLC | R1V7DQ3VKQP5 | HUNTINGTON INGALLS INDUSTRIES, INC | Department of Defense | Department of the Army | CYBER ANALYTICS AND DETECTION (CAD) OMNIBUS PROCUREMENT FOR MAINTENANCE, DEVELOPMENT, AND ARTIFICIAL INTELLIGENCE/MACHINE LEARNING (AI/ML) INTEGRATION. | 0.00 | 0.00 | 0.00 | 42570240.44 | 42570240.44 | 42570240.44 | 2026-02-27 | 2026-07-15 | W909MY26D0002 | no | ten largest sellers | AI together with other work | https://www.usaspending.gov/award/CONT_AWD_W909MY26F0009_9700_W909MY26D0002_9700 |
| CONT_AWD_W911QX22C0029_9700_-NONE-_-NONE- | W911QX22C0029 | MORSECORP | MORSECORP, INC | UVRXZ4EASJ93 |  | Department of Defense | Department of the Army | ADVANCED TEST AND EVALUATION (T&E) FOR THE EXPONENTIAL PACE OF ARTIFICIAL INTELLIGENCE / MACHINE LEARNING (AI/ML) PROGRESS. | 12846685.22 | 19688774.31 | 5702922.76 | 0.00 | 38238382.29 | 41434075.13 | 2022-08-26 | 2026-04-30 |  | no | ten largest sellers | Support, training, data or equipment for AI | https://www.usaspending.gov/award/CONT_AWD_W911QX22C0029_9700_-NONE-_-NONE- |
| CONT_AWD_47QFCA26F0023_4732_47QTCK18D0036_4732 | 47QFCA26F0023 | Accenture | ACCENTURE FEDERAL SERVICES LLC | C47BNA8GM833 | ACCENTURE PLC | General Services Administration | Federal Acquisition Service | THIS AWARD IS IN SUPPORT OF THE CHIEF DATA ARTIFICIAL INTELLIGENCE OFFICE CDAO WAR DATA PLATFORM WDP CORE INTEGRATION CI | 0.00 | 0.00 | 0.00 | 36709970.00 | 36709970.00 | 59694523.00 | 2026-06-25 | 2026-11-06 | 47QTCK18D0036 | no | ten largest sellers | AI only as a name or a target | https://www.usaspending.gov/award/CONT_AWD_47QFCA26F0023_4732_47QTCK18D0036_4732 |
| CONT_AWD_W56KGU25C0004_9700_-NONE-_-NONE- | W56KGU25C0004 | Camgian | CAMGIAN CORPORATION | HVLBJJBVSUP7 |  | Department of Defense | Department of the Army | DEVELOPMENT OF ADVANCED DATA-DRIVEN COGNITIVE DECISION AIDS AND THE ASSOCIATED TOOLS/INFRASTRUCTURE TO DEMONSTRATE THESE AIDS. ARTIFICIAL INTELLIGENCE BASED SYSTEM FRAMEWORK AND ENABLING TOOLS TO SUPPORT THE IMPLEMENTATION OF MACHINE LEARNING (ML). | 0.00 | 0.00 | 10312575.00 | 26100000.00 | 36412575.00 | 36412575.00 | 2025-02-14 | 2026-09-21 |  | no | ten largest sellers | AI itself | https://www.usaspending.gov/award/CONT_AWD_W56KGU25C0004_9700_-NONE-_-NONE- |
| CONT_AWD_W519TC25F0241_9700_W52P1J22G0174_9700 | W519TC25F0241 | ByteCubed | BYTECUBED, LLC | TFHAW6MVF553 |  | Department of Defense | Department of the Army | 12MONTH BASE PERIOD 12MONTH OP. EST ACCELERATING DATA AND ARTIFICIAL INTELLIGENCE(ADA)INCIDENT RESPONSE(IR)TEAMS SUPPORT DATA DRIVEN DECISION MAKING TO SCALE DATA, ANALYTICS, AND AI AT THE CHIEF DIGITAL AND ARTIFICIAL INTELLIGENCE (AI) OFFICE (CDAO) | 0.00 | 0.00 | 12680126.00 | 21583749.28 | 34263875.28 | 34263875.28 | 2025-06-02 | 2026-09-24 | W52P1J22G0174 | no | ten largest sellers | AI together with other work | https://www.usaspending.gov/award/CONT_AWD_W519TC25F0241_9700_W52P1J22G0174_9700 |
| CONT_AWD_47QFHA26F0005_4732_47QFHA24D0005_4732 | 47QFHA26F0005 | Booz Allen Hamilton | BOOZ ALLEN HAMILTON INC | JCBMLGPE6Z71 | BOOZ ALLEN HAMILTON HOLDING CORPORATION | General Services Administration | Federal Acquisition Service | OFFICE OF UNDERSECRETARY OF WAR - DATA ANALYTICS AND ARTIFICIAL INTELLIGENCE 2.0 | 0.00 | 0.00 | 0.00 | 30723225.38 | 30723225.38 | 30723225.38 | 2026-08-24 | 2026-10-30 | 47QFHA24D0005 | no | ten largest sellers | AI together with other work | https://www.usaspending.gov/award/CONT_AWD_47QFHA26F0005_4732_47QFHA24D0005_4732 |
| CONT_AWD_1333BJ24C00280005_1344_-NONE-_-NONE- | 1333BJ24C00280005 | Accenture | ACCENTURE FEDERAL SERVICES LLC | C47BNA8GM833 | ACCENTURE PLC | Department of Commerce | U.S. Patent and Trademark Office | PATENT SEARCH ARTIFICIAL INTELLIGENCE MODELS AND LABOR. THIS ACTION IS AWARDED PURSUANT TO THE USPTO EFFICIENCY ACT. | 0.00 | 8460604.59 | 10067663.24 | 9225498.93 | 27753766.76 | 27753766.76 | 2024-06-26 | 2026-08-20 |  | no | ten largest sellers | AI itself | https://www.usaspending.gov/award/CONT_AWD_1333BJ24C00280005_1344_-NONE-_-NONE- |
| CONT_AWD_36C10B20F0417_3600_NNG15SC91B_8000 | 36C10B20F0417 | Swish Data | SWISH DATA CORPORATION | DMERLBE3JR53 |  | Department of Veterans Affairs | Department of Veterans Affairs | SCIENCE LOGIC ARTIFICIAL INTELLIGENCE OPERATIONS (AIOPS) SOLUTION | 12777204.00 | 11408139.64 | 0.00 | 0.00 | 24185343.64 | 47795668.04 | 2020-09-24 | 2024-09-12 | NNG15SC91B | no | ten largest sellers | AI together with other work | https://www.usaspending.gov/award/CONT_AWD_36C10B20F0417_3600_NNG15SC91B_8000 |
| CONT_AWD_W911QX20C0023_9700_-NONE-_-NONE- | W911QX20C0023 | ECS Federal | ECS FEDERAL, LLC | XYB4JU4PA6T4 | ASGN INCORPORATED | Department of Defense | Department of the Army | RESEARCH AND DEVELOPMENT EFFORT TO DESIGN AND DEVELOP PROTOTYPES TO ARTIFICIAL INTELLIGENCE/MACHINE LEARNING ALGORITHMS. | 4020126.20 | 13037890.58 | 1491000.00 | 4934806.00 | 23483822.78 | 123513865.35 | 2020-04-23 | 2026-09-23 |  | no | ten largest sellers | AI itself | https://www.usaspending.gov/award/CONT_AWD_W911QX20C0023_9700_-NONE-_-NONE- |
| CONT_AWD_75FCMC23F0001_7530_75FCMC22A0018_7530 | 75FCMC23F0001 | Index Analytics | INDEX ANALYTICS LLC | QYFPCDC4JMC5 |  | Department of Health and Human Services | Centers for Medicare and Medicaid Services | ARTIFICIAL INTELLIGENCE THROUGH MACHINE LEARNED MODELING (AIMM) | 3418273.32 | 6172354.86 | 6341416.50 | 7005681.95 | 22937726.63 | 22937726.63 | 2023-09-26 | 2026-09-28 | 75FCMC22A0018 | no | ten largest sellers | AI itself | https://www.usaspending.gov/award/CONT_AWD_75FCMC23F0001_7530_75FCMC22A0018_7530 |
| CONT_AWD_W911QX25F0024_9700_W911QX25D0007_9700 | W911QX25F0024 | MORSECORP | MORSECORP, INC | UVRXZ4EASJ93 |  | Department of Defense | Department of the Army | COMMERCIAL SOLUTIONS OPENING FOR RESEARCH AND DEVELOPMENT FOR SYSTEM-WIDE TEST AND EVALUATION (T&E) AND APPLIED ARTIFICIAL INTELLIGENCE (AI) AND MACHINE LEARNING (ML), TASK ORDER #1. | 0.00 | 0.00 | 5256747.70 | 16693125.37 | 21949873.07 | 21949873.07 | 2025-03-07 | 2026-09-11 | W911QX25D0007 | no | ten largest sellers | AI itself | https://www.usaspending.gov/award/CONT_AWD_W911QX25F0024_9700_W911QX25D0007_9700 |
| CONT_AWD_W911QX24C0009_9700_-NONE-_-NONE- | W911QX24C0009 | Expedition Technology | EXPEDITION TECHNOLOGY, LLC | HQEEBV8CDJV3 |  | Department of Defense | Department of the Army | ARTIFICIAL INTELLIGENCE AND MACHINE LEARNING-ENABLING TECHNOLOGIES FOR EXPEDITIONARY MANEUVER AND AIR/GROUND RECONNAISSANCE TITLED SPOONMAN UNDER BAA TOPIC ID: ARL-BAA-0037 | 0.00 | 1324712.76 | 6943431.88 | 12566215.00 | 20834359.64 | 20834359.64 | 2024-04-04 | 2026-08-19 |  | no |  |  | https://www.usaspending.gov/award/CONT_AWD_W911QX24C0009_9700_-NONE-_-NONE- |
| CONT_AWD_HR001124C0310_9700_-NONE-_-NONE- | HR001124C0310 | Northrop Grumman | NORTHROP GRUMMAN SYSTEMS CORPORATION | GUVUU89P78Q3 | NORTHROP GRUMMAN CORPORATION | Department of Defense | Defense Advanced Research Projects Agency | ARTIFICIAL INTELLIGENCE REINFORCEMENTS (AIR) | 0.00 | 6935318.00 | 6917393.00 | 6077347.00 | 19930058.00 | 19930058.00 | 2024-02-07 | 2026-09-08 |  | no |  |  | https://www.usaspending.gov/award/CONT_AWD_HR001124C0310_9700_-NONE-_-NONE- |
| CONT_AWD_HQ003425CE092_9700_-NONE-_-NONE- | HQ003425CE092 | Leisnoi Professional Services | LEISNOI PROFESSIONAL SERVICES, LLC | N14DPDAU18H4 |  | Department of Defense | Washington Headquarters Services | THIS IS A NON-PERSONAL SERVICES CONTRACT TO PROVIDE INFORMATION TECHNOLOGY, ARTIFICIAL INTELLIGENCE, AND MACHINE LEARNING PROGRAM SUPPORT SERVICES. | 0.00 | 0.00 | 8728231.32 | 11190417.41 | 19918648.73 | 19918648.73 | 2025-09-11 | 2026-07-22 |  | no |  |  | https://www.usaspending.gov/award/CONT_AWD_HQ003425CE092_9700_-NONE-_-NONE- |
| CONT_AWD_W911QX25C0005_9700_-NONE-_-NONE- | W911QX25C0005 | Metron | METRON INCORPORATED | EN78W198KUG7 |  | Department of Defense | Department of the Army | BROAD AGENCY ANNOUNCEMENT CONTRACT FOR RESEARCH, DEVELOPMENT, TEST, AND EVALUATION OF ARTIFICIAL INTELLIGENCE AND MACHINE LEARNING-ENABLING TECHNOLOGIES FOR EXPEDITIONARY MANEUVER AND AIR/GROUND RECONNAISSANCE. | 0.00 | 0.00 | 3733609.68 | 15250000.00 | 18983609.68 | 18983609.68 | 2025-08-18 | 2026-07-08 |  | no |  |  | https://www.usaspending.gov/award/CONT_AWD_W911QX25C0005_9700_-NONE-_-NONE- |
| CONT_AWD_FA239125CB010_9700_-NONE-_-NONE- | FA239125CB010 | University of Dayton | UNIVERSITY OF DAYTON | V62NC51F7YV1 |  | Department of Defense | Department of the Air Force | HYBRID ARTIFICIAL INTELLIGENCE AND AUTONOMY RESEARCH AND DEVELOPMENT CONSIDERED OPERATIONALLY RELEVANT AND EXPLAINABLE (HAARDCORE) | 0.00 | 0.00 | 8552215.40 | 8096675.73 | 16648891.13 | 16648891.13 | 2025-08-13 | 2026-09-22 |  | no |  |  | https://www.usaspending.gov/award/CONT_AWD_FA239125CB010_9700_-NONE-_-NONE- |
| CONT_AWD_HQ086026FE001_9700_HQ086024D0001_9700 | HQ086026FE001 | Modern Technology Solutions, Inc. | MODERN TECHNOLOGY SOLUTIONS, INC. | R8KMUKAJRKJ6 |  | Department of Defense | Missile Defense Agency | DIGITAL ENGINEERING DRIVING ARTIFICIAL INTELLIGENCE-ENHANCED MODELING AND SIMULATION (DEDAIM) | 0.00 | 0.00 | 0.00 | 14643319.95 | 14643319.95 | 14643319.95 | 2026-01-22 | 2026-09-08 | HQ086024D0001 | no | random sample | AI itself | https://www.usaspending.gov/award/CONT_AWD_HQ086026FE001_9700_HQ086024D0001_9700 |
| CONT_AWD_SP470125C0100_9700_-NONE-_-NONE- | SP470125C0100 | Credence Management Solutions Limited Liability Company | CREDENCE MANAGEMENT SOLUTIONS LIMITED LIABILITY COMPANY | FZNCSKF4X6D9 |  | Department of Defense | Defense Logistics Agency | PROCUREMENT INTEGRATED ENTERPRISE ENVIRONMENT ARTIFICIAL INTELLIGENCE MACHINE LEARNING TRANSFORMATION | 0.00 | 0.00 | 7309272.69 | 7132366.51 | 14441639.20 | 14441639.20 | 2025-09-25 | 2026-09-22 |  | no |  |  | https://www.usaspending.gov/award/CONT_AWD_SP470125C0100_9700_-NONE-_-NONE- |
