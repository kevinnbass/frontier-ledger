# Entries on faces and photos that were read and not counted

Table `face-words-not-counted` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One entry with words on faces, photos or identity checks that was read and not counted as matching faces.

Note: Not every entry that a word search finds.

- Rows: 35
- CSV: [face-words-not-counted.csv](face-words-not-counted.csv)
- Key: `entry_id`
- Shown on the site at: `#/analysis/government-ai-that-matches-faces`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| entry_id | id | Year and row number in the budget office’s joined file, without the heading. |
| year | string | Year of the list. |
| agency | string | Agency as printed. |
| tool | string | Name of the entry as printed. |
| reason | string | Why it is not counted. |
| words | string | Words of the entry. |
| list_url | url | The joined file. |

## Rows

All 35 rows.

| entry_id | year | agency | tool | reason | words | list_url |
| --- | --- | --- | --- | --- | --- | --- |
| 2025-1203 | 2025 | Department of Justice | Conduit AI | Unclear | object and facial recognition in media files | https://github.com/ombegov/2025-Federal-Agency-AI-Use-Case-Inventory/blob/06c7ebeef5b376524211042bd9673b2a7fefd3e3/Data/2025_individually_reported_AI_use_cases.csv |
| 2025-1204 | 2025 | Department of Justice | Cocounsel AI | Unclear | object and facial recognition in media files | https://github.com/ombegov/2025-Federal-Agency-AI-Use-Case-Inventory/blob/06c7ebeef5b376524211042bd9673b2a7fefd3e3/Data/2025_individually_reported_AI_use_cases.csv |
| 2025-2822 | 2025 | Social Security Administration | Digital Identity Verification Services | Does not say that faces are compared | securely verifying and authenticating individuals’ identities online | https://github.com/ombegov/2025-Federal-Agency-AI-Use-Case-Inventory/blob/06c7ebeef5b376524211042bd9673b2a7fefd3e3/Data/2025_individually_reported_AI_use_cases.csv |
| 2025-1768 | 2025 | Department of Health and Human Services | Unaccompanied Child Sponsor Identity Verification | Does not say that faces are compared | Confirmation that person A is person A at all touchpoints of the sponsor vetting process. | https://github.com/ombegov/2025-Federal-Agency-AI-Use-Case-Inventory/blob/06c7ebeef5b376524211042bd9673b2a7fefd3e3/Data/2025_individually_reported_AI_use_cases.csv |
| 2025-2965 | 2025 | Department of the Treasury | Identity Verification | Does not say that faces are compared | detect submissions of forged identity documents | https://github.com/ombegov/2025-Federal-Agency-AI-Use-Case-Inventory/blob/06c7ebeef5b376524211042bd9673b2a7fefd3e3/Data/2025_individually_reported_AI_use_cases.csv |
| 2025-60 | 2025 | Department of Homeland Security | Customs Broker License Exam - Proctor Support | Does not say that faces are compared | Detect potential cheating during the Customs Broker License Exam. | https://github.com/ombegov/2025-Federal-Agency-AI-Use-Case-Inventory/blob/06c7ebeef5b376524211042bd9673b2a7fefd3e3/Data/2025_individually_reported_AI_use_cases.csv |
| 2025-3320 | 2025 | Department of Veterans Affairs | Verkada Camera - OSLE | Does not say that faces are compared | searching for persons of interest (i.e. Missing Persons/Patients) | https://github.com/ombegov/2025-Federal-Agency-AI-Use-Case-Inventory/blob/06c7ebeef5b376524211042bd9673b2a7fefd3e3/Data/2025_individually_reported_AI_use_cases.csv |
| 2025-3323 | 2025 | Department of Veterans Affairs | Avigilon Camera/Search Function - OSSO | Does not say that faces are compared | searches for points of interest in the video | https://github.com/ombegov/2025-Federal-Agency-AI-Use-Case-Inventory/blob/06c7ebeef5b376524211042bd9673b2a7fefd3e3/Data/2025_individually_reported_AI_use_cases.csv |
| 2025-1362 | 2025 | Department of Justice | Aware | Does not say that faces are compared | ingest and process biometric information shared by domestic and international partners | https://github.com/ombegov/2025-Federal-Agency-AI-Use-Case-Inventory/blob/06c7ebeef5b376524211042bd9673b2a7fefd3e3/Data/2025_individually_reported_AI_use_cases.csv |
| 2025-1547 | 2025 | Environmental Protection Agency | Briefcam | Does not say that faces are compared | Speed the review and improve the accuracy of captured surveillance footage. | https://github.com/ombegov/2025-Federal-Agency-AI-Use-Case-Inventory/blob/06c7ebeef5b376524211042bd9673b2a7fefd3e3/Data/2025_individually_reported_AI_use_cases.csv |
| 2025-227 | 2025 | Department of Homeland Security | ELIS Card Photo Validation Service | Only checks or takes a photo | determines whether a user-uploaded ID photo is suitable for use on an EAD card | https://github.com/ombegov/2025-Federal-Agency-AI-Use-Case-Inventory/blob/06c7ebeef5b376524211042bd9673b2a7fefd3e3/Data/2025_individually_reported_AI_use_cases.csv |
| 2025-2838 | 2025 | Department of State | Consular Affairs FaceVACS | Only checks or takes a photo | automatically check passport photo quality | https://github.com/ombegov/2025-Federal-Agency-AI-Use-Case-Inventory/blob/06c7ebeef5b376524211042bd9673b2a7fefd3e3/Data/2025_individually_reported_AI_use_cases.csv |
| 2025-1242 | 2025 | Department of Justice | Object Detection Tool 1 | Only checks or takes a photo | Identifying if there is a barrier to biometric matching | https://github.com/ombegov/2025-Federal-Agency-AI-Use-Case-Inventory/blob/06c7ebeef5b376524211042bd9673b2a7fefd3e3/Data/2025_individually_reported_AI_use_cases.csv |
| 2025-151 | 2025 | Department of Homeland Security | AI-Assisted Audio/Video Redaction | Says that it does not match faces | the tool does not perform 1:1 facial matching or identification | https://github.com/ombegov/2025-Federal-Agency-AI-Use-Case-Inventory/blob/06c7ebeef5b376524211042bd9673b2a7fefd3e3/Data/2025_individually_reported_AI_use_cases.csv |
| 2025-163 | 2025 | Department of Homeland Security | Open-Source Intelligence for Investigations | Says that it does not match faces | These platforms do not perform biometric identification, facial recognition for identity verification | https://github.com/ombegov/2025-Federal-Agency-AI-Use-Case-Inventory/blob/06c7ebeef5b376524211042bd9673b2a7fefd3e3/Data/2025_individually_reported_AI_use_cases.csv |
| 2025-61 | 2025 | Department of Homeland Security | Autonomous Surveillance Tower | Says that it does not match faces | This is not a biometric system and does not identify or track specific individuals. | https://github.com/ombegov/2025-Federal-Agency-AI-Use-Case-Inventory/blob/06c7ebeef5b376524211042bd9673b2a7fefd3e3/Data/2025_individually_reported_AI_use_cases.csv |
| 2025-1086 | 2025 | Department of Justice | Veritone Illuminate | Says that it does not match faces | face detection (not used) | https://github.com/ombegov/2025-Federal-Agency-AI-Use-Case-Inventory/blob/06c7ebeef5b376524211042bd9673b2a7fefd3e3/Data/2025_individually_reported_AI_use_cases.csv |
| 2025-1343 | 2025 | Department of Justice | Axon Video Retention Solution (VRS) - object recognition and redaction | Hides faces, does not match them | potential desired redactions of individual's faces | https://github.com/ombegov/2025-Federal-Agency-AI-Use-Case-Inventory/blob/06c7ebeef5b376524211042bd9673b2a7fefd3e3/Data/2025_individually_reported_AI_use_cases.csv |
| 2025-2476 | 2025 | National Aeronautics and Space Administration | GLOBE Program - Image processing | Hides faces, does not match them | automated blurring of detected faces and text for privacy protection | https://github.com/ombegov/2025-Federal-Agency-AI-Use-Case-Inventory/blob/06c7ebeef5b376524211042bd9673b2a7fefd3e3/Data/2025_individually_reported_AI_use_cases.csv |
| 2025-2639 | 2025 | National Aeronautics and Space Administration | Intelligent Camera Analytics for Security and Operations | Finds people or objects, not who they are | identifying people, vehicles, or objects of interest | https://github.com/ombegov/2025-Federal-Agency-AI-Use-Case-Inventory/blob/06c7ebeef5b376524211042bd9673b2a7fefd3e3/Data/2025_individually_reported_AI_use_cases.csv |
| 2025-62 | 2025 | Department of Homeland Security | Automated Item of Interest Detection | Finds people or objects, not who they are | identify whether they contain human subjects, animals, or vehicles | https://github.com/ombegov/2025-Federal-Agency-AI-Use-Case-Inventory/blob/06c7ebeef5b376524211042bd9673b2a7fefd3e3/Data/2025_individually_reported_AI_use_cases.csv |
| 2025-2586 | 2025 | National Aeronautics and Space Administration | Autonomous WAiting Room Evaluation (AWARE) | Finds people or objects, not who they are | detect and count number of people waiting for service | https://github.com/ombegov/2025-Federal-Agency-AI-Use-Case-Inventory/blob/06c7ebeef5b376524211042bd9673b2a7fefd3e3/Data/2025_individually_reported_AI_use_cases.csv |
| 2024-157 | 2024 | Department of Homeland Security | I-765 - USCIS Face Capture Mobile App | Only checks or takes a photo | Face detection locates human faces in visual media such as digital images or video. | https://github.com/ombegov/2024-Federal-AI-Use-Case-Inventory/blob/4a29d132291261d4829b187acd8af618e7295294/data/2024_consolidated_ai_inventory_raw_v2.csv |
| 2024-178 | 2024 | Department of Homeland Security | ELIS Card Photo Validation via myUSCIS | Only checks or takes a photo | check if ID photos meet requirements | https://github.com/ombegov/2024-Federal-AI-Use-Case-Inventory/blob/4a29d132291261d4829b187acd8af618e7295294/data/2024_consolidated_ai_inventory_raw_v2.csv |
| 2024-955 | 2024 | Department of State | Consular Affairs Photo Quality Service (PQS) / FaceVACS | Only checks or takes a photo | automatically check passport photo quality | https://github.com/ombegov/2024-Federal-AI-Use-Case-Inventory/blob/4a29d132291261d4829b187acd8af618e7295294/data/2024_consolidated_ai_inventory_raw_v2.csv |
| 2024-1031 | 2024 | Department of the Treasury | Redaction Studio - Redaction Assistant | Hides faces, does not match them | automatically identify and mask (i.e. redact) items like faces | https://github.com/ombegov/2024-Federal-AI-Use-Case-Inventory/blob/4a29d132291261d4829b187acd8af618e7295294/data/2024_consolidated_ai_inventory_raw_v2.csv |
| 2024-1927 | 2024 | Department of Justice | Veritone | Hides faces, does not match them | The software uses AI to redact facial images and other potentially sensitive information. | https://github.com/ombegov/2024-Federal-AI-Use-Case-Inventory/blob/4a29d132291261d4829b187acd8af618e7295294/data/2024_consolidated_ai_inventory_raw_v2.csv |
| 2024-1991 | 2024 | Department of Justice | Aware | Says that it does not match faces | This tool is not used for biometric identification/authentication. | https://github.com/ombegov/2024-Federal-AI-Use-Case-Inventory/blob/4a29d132291261d4829b187acd8af618e7295294/data/2024_consolidated_ai_inventory_raw_v2.csv |
| 2024-987 | 2024 | Department of State | Deepfake Detector | Does not say that faces are compared | classifies the image as either being real | https://github.com/ombegov/2024-Federal-AI-Use-Case-Inventory/blob/4a29d132291261d4829b187acd8af618e7295294/data/2024_consolidated_ai_inventory_raw_v2.csv |
| 2024-754 | 2024 | Department of Health and Human Services | Facial Recognition Unlock | Unlocks a phone or tablet | unlock the phone | https://github.com/ombegov/2024-Federal-AI-Use-Case-Inventory/blob/4a29d132291261d4829b187acd8af618e7295294/data/2024_consolidated_ai_inventory_raw_v2.csv |
| 2024-1025 | 2024 | Department of the Treasury | Enable Face ID to unlock M365 apps on Government iPhone and iPad | Unlocks a phone or tablet | unlocks government iPhones or iPads | https://github.com/ombegov/2024-Federal-AI-Use-Case-Inventory/blob/4a29d132291261d4829b187acd8af618e7295294/data/2024_consolidated_ai_inventory_raw_v2.csv |
| 2024-2120 | 2024 | National Credit Union Administration | iPhone Facial Recognition Technology | Unlocks a phone or tablet | accessing information on their agency-issued phones | https://github.com/ombegov/2024-Federal-AI-Use-Case-Inventory/blob/4a29d132291261d4829b187acd8af618e7295294/data/2024_consolidated_ai_inventory_raw_v2.csv |
| 2024-41 | 2024 | Department of Homeland Security | Traveler Verification Service (TVS) | Ended earlier | This use case is inactive. | https://github.com/ombegov/2024-Federal-AI-Use-Case-Inventory/blob/4a29d132291261d4829b187acd8af618e7295294/data/2024_consolidated_ai_inventory_raw_v2.csv |
| 2024-105 | 2024 | Department of Homeland Security | Facial Recognition Service | Ended earlier | This use case is inactive. | https://github.com/ombegov/2024-Federal-AI-Use-Case-Inventory/blob/4a29d132291261d4829b187acd8af618e7295294/data/2024_consolidated_ai_inventory_raw_v2.csv |
| 2024-1806 | 2024 | Department of Justice | Clearview AI | Ended earlier | CEOS no longer has a Clearview license, is not using it, and does not plan to use it again. | https://github.com/ombegov/2024-Federal-AI-Use-Case-Inventory/blob/4a29d132291261d4829b187acd8af618e7295294/data/2024_consolidated_ai_inventory_raw_v2.csv |
