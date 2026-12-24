# Federal contracts and AI companies

Table `ai-federal-contracts` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One federal award: a contract with an AI company, or an order from another seller that names an AI product.

Note: Group a holds awards to the company itself. Group b holds awards to other sellers whose text names the product. Never add the two together, and never add obligations, potential value and outlays. In group b an award often covers more than the AI product. Defense awards reach USAspending.gov about three months late.

- Rows: 840
- CSV: [ai-federal-contracts.csv](ai-federal-contracts.csv)
- Key: `award_key`
- Shown on the site at: `#/analysis/ai-federal-contracts`
- All tables: [llms.txt](../../llms.txt). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| award_key | id | USAspending.gov’s own key for the award. It ends the award’s address there. |
| award_id | id | Contract or order number as the agency filed it. |
| award_group | id | a: the recipient is the AI company itself. b: another seller, and the text of the award names an AI product. |
| company | string | Company the row is about. In group b, the maker of the product named. |
| tool | string | AI product named, in group b only. |
| named_in | string | Group b only: whether the award’s own description names the product, or only the text of a later change to it. |
| vehicle | boolean | true for an agreement that later orders are placed under. false for a contract or an order. |
| recipient | string | Recipient as USAspending.gov prints it. Two contracts first held by Numerica are counted under Anduril, because their award pages now name Anduril. |
| recipient_uei | id | The recipient’s Unique Entity ID, the government’s number for a contractor. |
| parent | string | Parent company on the award’s page. |
| parent_uei | id | Unique Entity ID of that parent. |
| agency | string | Agency that made the award. |
| sub_agency | string | Part of the agency that made the award. |
| award_type | string | Type of contract, as USAspending.gov prints it. |
| description | string | Description of the award as the agency filed it. |
| start | date | Start of the period of performance. |
| end | date | Current end of the period of performance. Blank for agreements without one on the page. |
| signed | date | Date the award was signed. |
| obligated_usd | usd | Money the agency has legally committed to the whole award so far, including commitments before Oct. 1, 2020. Negative where more was taken back than committed. |
| potential_usd | usd | Value if every option is used. This is a ceiling, not money committed. Never add it to obligated_usd. The same ceiling can stand in several rows, because one program can give many companies agreements under a shared limit. Never add this column up. |
| outlay_usd | usd | Money paid out, where USAspending.gov gives it. Blank means not given. Never add it to obligated_usd. |
| last_action | date | Last date the award’s record was modified. This can be later than the latest contract action. |
| page_on_file | boolean | false where USAspending.gov listed the award in its search but had no page for it on the day it was read. |
| url | url | The award’s page at USAspending.gov. |
| naming_action_date | date | Where only a later change names the product: date of the first such change. |
| naming_action | string | Text of that change as filed. |

## Rows

First 20 of 840 rows. The whole table is the CSV.

| award_key | award_id | award_group | company | tool | named_in | vehicle | recipient | recipient_uei | parent | parent_uei | agency | sub_agency | award_type | description | start | end | signed | obligated_usd | potential_usd | outlay_usd | last_action | page_on_file | url | naming_action_date | naming_action |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| CONT_AWD_273FCC26F0024_2700_47QSWA18D008F_4732 | 273FCC26F0024 | b | Anthropic | Claude or Anthropic | award description | false | CARAHSOFT TECHNOLOGY CORP | DT8KJHZXVJH5 | CARAHSOFT TECHNOLOGY CORP | DT8KJHZXVJH5 | Federal Communications Commission | Federal Communications Commission | DELIVERY ORDER | ANTHROPIC CLAUDE ENTERPRISE AI CLOUD SERVICE SUBSCRIPTION FOR FY26-PILOT. | 2026-02-23 | 2026-08-10 | 2026-02-23 | 0.00 | 0.00 |  | 2026-03-11 | true | https://www.usaspending.gov/award/CONT_AWD_273FCC26F0024_2700_47QSWA18D008F_4732 |  |  |
| CONT_AWD_273FCC26F0051_2700_47QSWA18D008F_4732 | 273FCC26F0051 | b | Anthropic | Claude or Anthropic | award description | false | CARAHSOFT TECHNOLOGY CORP | DT8KJHZXVJH5 | CARAHSOFT TECHNOLOGY CORP | DT8KJHZXVJH5 | Federal Communications Commission | Federal Communications Commission | DELIVERY ORDER | CLAUDE FOR ENTERPRISE FEDERAL | 2026-05-05 | 2026-08-10 | 2026-05-05 | 1.00 | 1.00 |  | 2026-05-05 | true | https://www.usaspending.gov/award/CONT_AWD_273FCC26F0051_2700_47QSWA18D008F_4732 |  |  |
| CONT_AWD_273FCC26F0081_2700_47QSWA18D008F_4732 | 273FCC26F0081 | b | Anthropic | Claude or Anthropic | award description | false | CARAHSOFT TECHNOLOGY CORP | DT8KJHZXVJH5 | CARAHSOFT TECHNOLOGY CORP | DT8KJHZXVJH5 | Federal Communications Commission | Federal Communications Commission | DELIVERY ORDER | ANTHROPIC CLAUDE FOR GOVERNMENT FEDERAL - FEDRAMP HIGH COMPLIANT AI CLOUD SERVICE SUBSCRIPTION FOR FY26-PILOT. | 2026-07-06 | 2026-11-14 | 2026-07-08 | 1.00 | 1.00 |  | 2026-10-28 | true | https://www.usaspending.gov/award/CONT_AWD_273FCC26F0081_2700_47QSWA18D008F_4732 |  |  |
| CONT_AWD_1605TB26F00112_1605_NNG15SD26B_8000 | 1605TB26F00112 | b | Anthropic | Claude or Anthropic | award description | false | THUNDERCAT TECHNOLOGY, LLC | UER4AJLUB8D5 | THUNDERCAT TECHNOLOGY  LLC | S2SKMY4U8KH5 | Department of Labor | Office of the Assistant Secretary for Administration and Management | DELIVERY ORDER | ANTHROPIC CLAUDE FOR GOVERNMENT (C4G) | 2026-09-30 | 2027-09-29 | 2026-09-09 | 898539.46 | 898539.46 |  | 2026-09-25 | true | https://www.usaspending.gov/award/CONT_AWD_1605TB26F00112_1605_NNG15SD26B_8000 |  |  |
| CONT_AWD_59310527F00001_5920_47QSWA18D008F_4732 | 59310527F00001 | b | Anthropic | Claude or Anthropic | award description | false | CARAHSOFT TECHNOLOGY CORP | DT8KJHZXVJH5 | CARAHSOFT TECHNOLOGY CORP | DT8KJHZXVJH5 | National Endowment for the Arts | National Endowment for the Arts | DELIVERY ORDER | THIS IS A SINGLE-PHASE LICENSE ACQUISITION, NOT A SERVICES ENGAGEMENT. THE CONTRACTOR SHALL PROVIDE POOLED, UNLIMITED-SEAT ACCESS TO CLAUDE FOR GOVERNMENT (C4G) FOR USE BY APPROXIMATELY 50-150 NEA STAFF, UNDER A PER-UNIT "C4G - UNLIMITED SEATS - | 2026-10-15 | 2027-10-14 | 2026-10-15 | 29760.00 | 29760.00 |  | 2026-10-15 | true | https://www.usaspending.gov/award/CONT_AWD_59310527F00001_5920_47QSWA18D008F_4732 |  |  |
| CONT_AWD_89303327PEM000280_8900_-NONE-_-NONE- | 89303327PEM000280 | b | Anthropic | Claude or Anthropic | award description | false | CARAHSOFT TECHNOLOGY CORP | DT8KJHZXVJH5 | CARAHSOFT TECHNOLOGY CORP | DT8KJHZXVJH5 | Department of Energy | Department of Energy | PURCHASE ORDER | CLAUDE FOR GOVERNMENT FOR THE DOE EMCBC | 2026-10-21 | 2026-10-22 | 2026-10-21 | 59244.36 | 59244.36 |  | 2026-10-21 | true | https://www.usaspending.gov/award/CONT_AWD_89303327PEM000280_8900_-NONE-_-NONE- |  |  |
| CONT_AWD_273FCC27F0012_2700_47QSWA18D008F_4732 | 273FCC27F0012 | b | Anthropic | Claude or Anthropic | award description | false | CARAHSOFT TECHNOLOGY CORP | DT8KJHZXVJH5 | CARAHSOFT TECHNOLOGY CORP | DT8KJHZXVJH5 | Federal Communications Commission | Federal Communications Commission | DELIVERY ORDER | CLAUDE FOR GOVERNMENT USAGE BASED ONE GOV 2.0 FEDRAMP HIGH | 2026-11-15 | 2027-11-14 | 2026-11-13 | 121000.00 | 121000.00 |  | 2026-11-13 | true | https://www.usaspending.gov/award/CONT_AWD_273FCC27F0012_2700_47QSWA18D008F_4732 |  |  |
| CONT_AWD_47QACA27F0019_4732_47QSWA18D008F_4732 | 47QACA27F0019 | b | Anthropic | Claude or Anthropic | award description | false | CARAHSOFT TECHNOLOGY CORP | DT8KJHZXVJH5 | CARAHSOFT TECHNOLOGY CORP | DT8KJHZXVJH5 | General Services Administration | Federal Acquisition Service | DELIVERY ORDER | ANTHROPIC | 2026-11-16 | 2027-11-15 | 2026-11-16 | 1000000.00 | 1000000.00 |  | 2026-11-16 | true | https://www.usaspending.gov/award/CONT_AWD_47QACA27F0019_4732_47QSWA18D008F_4732 |  |  |
| CONT_AWD_1333ND27F0006_1341_47QSWA18D008F_4732 | 1333ND27F0006 | b | Anthropic | Claude or Anthropic | award description | false | CARAHSOFT TECHNOLOGY CORP | DT8KJHZXVJH5 | CARAHSOFT TECHNOLOGY CORP | DT8KJHZXVJH5 | Department of Commerce | National Institute of Standards and Technology | DELIVERY ORDER | PROCUREMENT OF 700 SEATS OF CLAUDE FOR GOVERNMENT LICENSES, POOLED USAGE OF CLAUDE ENTERPRISE, AND TOKENS. REQUIREMENTS-27-0489 | 2026-12-01 | 2027-11-30 | 2026-12-01 | 238800.00 | 238800.00 |  | 2026-12-03 | true | https://www.usaspending.gov/award/CONT_AWD_1333ND27F0006_1341_47QSWA18D008F_4732 |  |  |
| CONT_AWD_9523ZY27F0005_9507_47QSWA18D008F_4732 | 9523ZY27F0005 | b | Anthropic | Claude or Anthropic | award description | false | CARAHSOFT TECHNOLOGY CORP | DT8KJHZXVJH5 | CARAHSOFT TECHNOLOGY CORP | DT8KJHZXVJH5 | Commodity Futures Trading Commission | Commodity Futures Trading Commission | DELIVERY ORDER | ANTHROPIC CLAUDE FOR GOVERNMENT | 2026-11-25 | 2027-11-24 | 2026-12-04 | 150000.00 | 9450000.00 |  | 2026-12-04 | true | https://www.usaspending.gov/award/CONT_AWD_9523ZY27F0005_9507_47QSWA18D008F_4732 |  |  |
| CONT_AWD_28321327FDX030028_2800_47QSWA18D008F_4732 | 28321327FDX030028 | b | Anthropic | Claude or Anthropic | award description | false | CARAHSOFT TECHNOLOGY CORP | DT8KJHZXVJH5 | CARAHSOFT TECHNOLOGY CORP | DT8KJHZXVJH5 | Social Security Administration | Social Security Administration | DELIVERY ORDER | ANTHROPIC CLAUDE FOR ENTERPRISE | 2026-12-11 | 2027-12-10 | 2026-12-11 | 300000.00 | 300000.00 |  | 2026-12-11 | true | https://www.usaspending.gov/award/CONT_AWD_28321327FDX030028_2800_47QSWA18D008F_4732 |  |  |
| CONT_AWD_72MC1024M00004_7200_47QTCA20D00CK_4732 | 72MC1024M00004 | b | Google | Gemini | award description | false | THE DASTON CORPORATION | U33WN6KKTTW4 | DASTON CORP | FXR3K6946V41 | Agency for International Development | Agency for International Development | DELIVERY ORDER | THIS IS A NEW PROCUREMENT ACTION TO ACQUIRE 500 GEMINI ENTERPRISE LICENSES FOR GOOGLE WORKSPACE WITH AN APPROXIMATE COST OF $43,200.00. | 2024-03-25 | 2024-10-03 | 2024-03-19 | 43200.00 | 43200.00 | 43200.00 | 2024-04-10 | true | https://www.usaspending.gov/award/CONT_AWD_72MC1024M00004_7200_47QTCA20D00CK_4732 |  |  |
| CONT_AWD_72MC1024P00033_7200_-NONE-_-NONE- | 72MC1024P00033 | b | Google | Gemini | award description | false | THE DASTON CORPORATION | U33WN6KKTTW4 | DASTON CORP | FXR3K6946V41 | Agency for International Development | Agency for International Development | PURCHASE ORDER | GEMINI ENTERPRISE FOR GOOGLE WORKSPACE | 2024-10-04 | 2025-02-26 | 2024-09-16 | 86400.00 | 86400.00 | 86400.00 | 2025-05-29 | true | https://www.usaspending.gov/award/CONT_AWD_72MC1024P00033_7200_-NONE-_-NONE- |  |  |
| CONT_AWD_HU000125F0013_9700_NNG15SD39B_8000 | HU000125F0013 | b | Google | Gemini | award description | false | REGAN TECHNOLOGIES CORP | PJ2BS3KYWKS5 | REGAN TECHNOLOGIES CORP | F1BEJXY67QU4 | Department of Defense | Uniformed Services University of the Health Sciences | DELIVERY ORDER | GOOGLE CORE SERVICES TO INCLUDE GOOGLE WORKSPACE, CISCO CLOUDLOCK, ASSURED CONTROL PLUS, CHROME ENTERPRISE AND GOOGLE GEMINI ENT | 2024-12-16 | 2026-09-29 | 2024-12-12 | 907072.00 | 907072.00 |  | 2025-12-09 | true | https://www.usaspending.gov/award/CONT_AWD_HU000125F0013_9700_NNG15SD39B_8000 |  |  |
| CONT_AWD_273FCC26F0038_2700_47QSWA18D008F_4732 | 273FCC26F0038 | b | Google | Gemini | award description | false | CARAHSOFT TECHNOLOGY CORP | DT8KJHZXVJH5 | CARAHSOFT TECHNOLOGY CORP | DT8KJHZXVJH5 | Federal Communications Commission | Federal Communications Commission | DELIVERY ORDER | GOOGLE GEMINI AI BUNDLE FOR GOVERNMENT FY26-PILOT. | 2026-04-01 | 2027-03-31 | 2026-03-26 | 0.45 | 0.45 | 0.45 | 2026-06-25 | true | https://www.usaspending.gov/award/CONT_AWD_273FCC26F0038_2700_47QSWA18D008F_4732 |  |  |
| CONT_AWD_15F06726F0001216_1549_47QSWA18D008F_4732 | 15F06726F0001216 | b | Google | Gemini | award description | false | CARAHSOFT TECHNOLOGY CORP | DT8KJHZXVJH5 | CARAHSOFT TECHNOLOGY CORP | DT8KJHZXVJH5 | Department of Justice | Federal Bureau of Investigation | DELIVERY ORDER | GEMINI FOR GOVERNMENT ONEGOV GSA OFFERING OF GOOGLE GEMINI THROUGH CARAHSOFT FOR LICENSING, ENHANCED SUPPORT, AND SERVICES. | 2026-09-14 | 2027-09-13 | 2026-09-14 | 465300.00 | 8384772.00 |  | 2026-09-25 | true | https://www.usaspending.gov/award/CONT_AWD_15F06726F0001216_1549_47QSWA18D008F_4732 |  |  |
| CONT_AWD_33301124CFC0023_3355_-NONE-_-NONE- | 33301124CFC0023 | b | Microsoft | Copilot | award description | false | PLANET TECHNOLOGIES, INC. | K7U4K35DBUM4 | PLANET TECHNOLOGIES, INC. | K7U4K35DBUM4 | National Gallery of Art | National Gallery of Art | DEFINITIVE CONTRACT | MICROSOFT COPILOT READINESS REVIEW. | 2024-07-05 | 2025-07-31 | 2024-07-08 | 94700.60 | 94700.60 |  | 2025-04-23 | true | https://www.usaspending.gov/award/CONT_AWD_33301124CFC0023_3355_-NONE-_-NONE- |  |  |
| CONT_AWD_89303025FIM000174_8900_89303024AIM000021_8900 | 89303025FIM000174 | b | Microsoft | Copilot | award description | false | MINBURN TECHNOLOGY GROUP, LLC | WN8JFVZTBCA5 | MINBURN TECHNOLOGY GROUP, LLC | WN8JFVZTBCA5 | Department of Energy | Department of Energy | BPA CALL | MS CO-PILOT VIA SM 89303024AIM000021. | 2025-03-04 | 2029-04-28 | 2025-03-04 | 43875.00 | 165375.00 | 43875.00 | 2026-02-17 | true | https://www.usaspending.gov/award/CONT_AWD_89303025FIM000174_8900_89303024AIM000021_8900 |  |  |
| CONT_AWD_140D0425F0388_1406_140D0425A0001_1406 | 140D0425F0388 | b | Microsoft | Copilot | award description | false | DELL FEDERAL SYSTEMS L.P | N1C5QLNPJLS4 | FRANCISCO PARTNERS MANAGEMENT, L.P. | JGSNSER23GR6 | Department of the Interior | Departmental Offices | BPA CALL | MS365 COPILOT LICENSES | 2025-04-01 | 2026-02-28 | 2025-03-26 | 3473.80 | 3473.80 | 3473.80 | 2026-12-11 | true | https://www.usaspending.gov/award/CONT_AWD_140D0425F0388_1406_140D0425A0001_1406 |  |  |
| CONT_AWD_91990025F0042_9100_91990022A0008_9100 | 91990025F0042 | b | Microsoft | Copilot | award description | false | INSIGHT PUBLIC SECTOR, INC. | FLZ4SYA9U2D1 | INSIGHT PUBLIC SECTOR, INC. | FLZ4SYA9U2D1 | Department of Education | Department of Education | BPA CALL | MICROSOFT ENTERPRISE AGREEMENT BPA CALL ORDER FOR COPILOT | 2025-05-07 | 2025-05-30 | 2025-05-07 | 1532.50 | 1532.50 | 1532.50 | 2025-05-07 | true | https://www.usaspending.gov/award/CONT_AWD_91990025F0042_9100_91990022A0008_9100 |  |  |
