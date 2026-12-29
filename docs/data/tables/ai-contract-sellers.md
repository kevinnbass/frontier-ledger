# Sellers of these contracts

Table `ai-contract-sellers` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One group linked by recipient names and identifiers, including parent records.

Note: Sums of ai-contract-awards. Not a total of what the seller earns from AI.

- Rows: 617
- CSV: [ai-contract-sellers.csv](ai-contract-sellers.csv)
- Key: `seller`
- Shown on the site at: `#/analysis/who-sells-ai-to-the-government`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| seller | string | Seller group linked by names and IDs across actions. Earlier commitments go to the latest recipient’s group. |
| awards | integer | Contracts of this seller in ai-contract-awards. |
| four_years_usd | usd | Net obligations in fiscal 2023 to 2026. |
| fy2026_usd | usd | Of these, in fiscal 2026. |
| agencies | integer | Agencies that awarded the contracts. |
| main_agency | string | Agency with the most money among them. |
| largest_award | string | Description of the largest contract, in the agency’s words, cut at 200 characters. |
| largest_award_url | url | Page of that contract at USAspending.gov. |
| names_in_record | string | Recipients as the records print them. |

## Rows

First 20 of 617 rows. The whole table is the CSV.

| seller | awards | four_years_usd | fy2026_usd | agencies | main_agency | largest_award | largest_award_url | names_in_record |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| ECS Federal | 3 | 123370792.45 | 58185153.00 | 1 | Department of Defense | CONTRACT TO RESEARCH, DEVELOP, MODIFY, DEPLOY, OPERATE, AND MAINTAIN ARTIFICIAL INTELLIGENCE/MACHINE LEARNING (AI/ML) ALGORITHMS AND MODELS. | https://www.usaspending.gov/award/CONT_AWD_W911QX25C0002_9700_-NONE-_-NONE- | ECS FEDERAL, LLC |
| Accenture | 7 | 92254655.98 | 46674361.56 | 4 | Department of Commerce | THIS AWARD IS IN SUPPORT OF THE CHIEF DATA ARTIFICIAL INTELLIGENCE OFFICE CDAO WAR DATA PLATFORM WDP CORE INTEGRATION CI | https://www.usaspending.gov/award/CONT_AWD_47QFCA26F0023_4732_47QTCK18D0036_4732 | ACCENTURE FEDERAL SERVICES LLC |
| MORSECORP | 2 | 60188255.36 | 16693125.37 | 1 | Department of Defense | ADVANCED TEST AND EVALUATION (T&E) FOR THE EXPONENTIAL PACE OF ARTIFICIAL INTELLIGENCE / MACHINE LEARNING (AI/ML) PROGRESS. | https://www.usaspending.gov/award/CONT_AWD_W911QX22C0029_9700_-NONE-_-NONE- | MORSECORP, INC |
| Tuknik | 2 | 54653314.93 | 0.00 | 1 | Department of the Interior | INFORMATION TECHNOLOGY (IT), ARTIFICIAL INTELLIGENCE (AI), AND MACHINE LEARNING (ML) PROGRAMMATIC SUPPORT SERVICES FOR THE DEPARTMENT OF DEFENSE CHIEF INFORMATION OFFICER (DOD CIO) JOINT ARTIFICIAL IN | https://www.usaspending.gov/award/CONT_AWD_140D0421C0002_1406_-NONE-_-NONE- | TUKNIK GOVERNMENT SERVICES LLC |
| Booz Allen Hamilton | 7 | 46812141.72 | 45438585.43 | 7 | General Services Administration | OFFICE OF UNDERSECRETARY OF WAR - DATA ANALYTICS AND ARTIFICIAL INTELLIGENCE 2.0 | https://www.usaspending.gov/award/CONT_AWD_47QFHA26F0005_4732_47QFHA24D0005_4732 | BOOZ ALLEN HAMILTON INC; THUNDERYARD LIBERTY JV LLC |
| Huntington Ingalls | 4 | 42429761.79 | 42540740.44 | 2 | Department of Defense | CYBER ANALYTICS AND DETECTION (CAD) OMNIBUS PROCUREMENT FOR MAINTENANCE, DEVELOPMENT, AND ARTIFICIAL INTELLIGENCE/MACHINE LEARNING (AI/ML) INTEGRATION. | https://www.usaspending.gov/award/CONT_AWD_W909MY26F0009_9700_W909MY26D0002_9700 | ENLIGHTEN, LLC; HII MISSION TECHNOLOGIES CORP |
| Camgian | 2 | 36521975.00 | 26209400.00 | 1 | Department of Defense | DEVELOPMENT OF ADVANCED DATA-DRIVEN COGNITIVE DECISION AIDS AND THE ASSOCIATED TOOLS/INFRASTRUCTURE TO DEMONSTRATE THESE AIDS. ARTIFICIAL INTELLIGENCE BASED SYSTEM FRAMEWORK AND ENABLING TOOLS TO SUPP | https://www.usaspending.gov/award/CONT_AWD_W56KGU25C0004_9700_-NONE-_-NONE- | CAMGIAN CORPORATION |
| ByteCubed | 1 | 34263875.28 | 21583749.28 | 1 | Department of Defense | 12MONTH BASE PERIOD 12MONTH OP. EST ACCELERATING DATA AND ARTIFICIAL INTELLIGENCE(ADA)INCIDENT RESPONSE(IR)TEAMS SUPPORT DATA DRIVEN DECISION MAKING TO SCALE DATA, ANALYTICS, AND AI AT THE CHIEF DIGIT | https://www.usaspending.gov/award/CONT_AWD_W519TC25F0241_9700_W52P1J22G0174_9700 | BYTECUBED, LLC |
| Swish Data | 2 | 25585940.64 | 0.00 | 2 | Department of Veterans Affairs | SCIENCE LOGIC ARTIFICIAL INTELLIGENCE OPERATIONS (AIOPS) SOLUTION | https://www.usaspending.gov/award/CONT_AWD_36C10B20F0417_3600_NNG15SC91B_8000 | SWISH DATA CORPORATION |
| Index Analytics | 1 | 22937726.63 | 7005681.95 | 1 | Department of Health and Human Services | ARTIFICIAL INTELLIGENCE THROUGH MACHINE LEARNED MODELING (AIMM) | https://www.usaspending.gov/award/CONT_AWD_75FCMC23F0001_7530_75FCMC22A0018_7530 | INDEX ANALYTICS LLC |
| CACI | 6 | 22358717.95 | 5221746.00 | 2 | Department of Defense | FRAMEWORK FOR ARTIFICIAL INTELLIGENCE TRUSTWORTHINESS IN HUMAN-MACHINE DELEGATION (FAITH-MD) | https://www.usaspending.gov/award/CONT_AWD_FA865023C7318_9700_-NONE-_-NONE- | CACI NSS, LLC; CACI, INC. - FEDERAL; NEXT CENTURY CORPORATION |
| Expedition Technology | 2 | 22021378.64 | 13521215.00 | 1 | Department of Defense | ARTIFICIAL INTELLIGENCE AND MACHINE LEARNING-ENABLING TECHNOLOGIES FOR EXPEDITIONARY MANEUVER AND AIR/GROUND RECONNAISSANCE TITLED SPOONMAN UNDER BAA TOPIC ID: ARL-BAA-0037 | https://www.usaspending.gov/award/CONT_AWD_W911QX24C0009_9700_-NONE-_-NONE- | EXPEDITION TECHNOLOGY, LLC |
| Carahsoft | 9 | 21171044.19 | 19540741.77 | 4 | Department of Homeland Security | THIS AWARD PROVIDES SERVICENOW LICENSES FOR THE ICE CORE ENGINE, SERVICE AND OPERATIONS MANAGEMENT, CUSTOMER SERVICE, PORTFOLIO STRATEGY, WORKFLOW DATA, INTERFACE MANAGEMENT, ARTIFICIAL INTELLIGENCE,  | https://www.usaspending.gov/award/CONT_AWD_70CTD026FC0000032_7012_70RTAC26A00000011_7001 | CARAHSOFT TECHNOLOGY CORP |
| Koniag IT Systems | 3 | 21162780.55 | 9140390.17 | 1 | Department of Defense | INFORMATION TECHNOLOGY, ARTIFICIAL INTELLIGENCE, AND MACHINE LEARNING PROGRAMMATIC SUPPORT SERVICES | https://www.usaspending.gov/award/CONT_AWD_HQ003425CE012_9700_-NONE-_-NONE- | KONIAG IT SYSTEMS, LLC |
| Northrop Grumman | 1 | 19930058.00 | 6077347.00 | 1 | Department of Defense | ARTIFICIAL INTELLIGENCE REINFORCEMENTS (AIR) | https://www.usaspending.gov/award/CONT_AWD_HR001124C0310_9700_-NONE-_-NONE- | NORTHROP GRUMMAN SYSTEMS CORPORATION |
| Leisnoi Professional Services | 1 | 19918648.73 | 11190417.41 | 1 | Department of Defense | THIS IS A NON-PERSONAL SERVICES CONTRACT TO PROVIDE INFORMATION TECHNOLOGY, ARTIFICIAL INTELLIGENCE, AND MACHINE LEARNING PROGRAM SUPPORT SERVICES. | https://www.usaspending.gov/award/CONT_AWD_HQ003425CE092_9700_-NONE-_-NONE- | LEISNOI PROFESSIONAL SERVICES, LLC |
| Scale AI | 4 | 19080714.00 | 16764430.00 | 1 | Department of Defense | ARTIFICIAL INTELLIGENCE SUPPORT FOR BASIC AND APPLIED RESEARCH OF THE ARMY RESEARCH LABORATORY | https://www.usaspending.gov/award/CONT_AWD_W911QX25FA054_9700_W911QX25DA011_9700 | SCALE AI, INC. |
| Metron | 1 | 18983609.68 | 15250000.00 | 1 | Department of Defense | BROAD AGENCY ANNOUNCEMENT CONTRACT FOR RESEARCH, DEVELOPMENT, TEST, AND EVALUATION OF ARTIFICIAL INTELLIGENCE AND MACHINE LEARNING-ENABLING TECHNOLOGIES FOR EXPEDITIONARY MANEUVER AND AIR/GROUND RECON | https://www.usaspending.gov/award/CONT_AWD_W911QX25C0005_9700_-NONE-_-NONE- | METRON INCORPORATED |
| Deloitte | 7 | 17218213.23 | 16823779.11 | 5 | Department of Health and Human Services | CMS OPERATES IN AN INCREASINGLY COMPLEX HEALTHCARE LANDSCAPE WHERE ARTIFICIAL INTELLIGENCE REPRESENTS BOTH TREMENDOUS OPPORTUNITY AND SIGNIFICANT RESPONSIBILITY. THE AGENCY REQUIRES A DEDICATED RESEAR | https://www.usaspending.gov/award/CONT_AWD_75FCMC26F0061_7530_47QRAA18D001P_4732 | DELOITTE & TOUCHE LLP; DELOITTE CONSULTING LLP |
| University of Dayton | 1 | 16648891.13 | 8096675.73 | 1 | Department of Defense | HYBRID ARTIFICIAL INTELLIGENCE AND AUTONOMY RESEARCH AND DEVELOPMENT CONSIDERED OPERATIONALLY RELEVANT AND EXPLAINABLE (HAARDCORE) | https://www.usaspending.gov/award/CONT_AWD_FA239125CB010_9700_-NONE-_-NONE- | UNIVERSITY OF DAYTON |
