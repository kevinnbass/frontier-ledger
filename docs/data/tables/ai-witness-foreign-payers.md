# Foreign payers named by witnesses at House AI hearings

Table `ai-witness-foreign-payers` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One payer that a witness names in the answer on foreign governments.

Note: Amounts are in several currencies and are not to be added.

- Rows: 23
- CSV: [ai-witness-foreign-payers.csv](ai-witness-foreign-payers.csv)
- Key: `line_key`
- Shown on the site at: `#/analysis/foreign-money-in-ai-witness-forms`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| line_key | id | Witness and place of the line in the answer. |
| date | date | Day of the hearing. |
| witness | string | Name as the committee lists it. |
| on_behalf_of | string | Organization the witness spoke for, or Self. |
| payer | string | Payer as the form names it. Not checked whether it is a government body. |
| for_what | string | Purpose as written. Blank where the form gives none. |
| amount_as_written | string | Amount as written, with its currency. Blank where the form gives none. |
| url | url | Address of the witness form that names the payer. |

## Rows

All 23 rows.

| line_key | date | witness | on_behalf_of | payer | for_what | amount_as_written | url |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 2025-06-04-house-energy-and-commerce#3-1 | 2025-06-04 | Jim Shea | DeepSig | Australian Ministry of Defence | OmniSIG Software, 11/29/2023 | $35,200 | https://docs.house.gov/meetings/IF/IF16/20250604/118333/HHRG-119-IF16-TTF-SheaJ-20250604.pdf |
| 2025-06-04-house-energy-and-commerce#3-2 | 2025-06-04 | Jim Shea | DeepSig | Switzerland Armsuise | OmniSIG Software, 10/19/2020 | $48,973 | https://docs.house.gov/meetings/IF/IF16/20250604/118333/HHRG-119-IF16-TTF-SheaJ-20250604.pdf |
| 2025-06-04-house-energy-and-commerce#3-3 | 2025-06-04 | Jim Shea | DeepSig | Switzerland Armsuise | OmniSIG Software, 5/26/2021 | $74,970 | https://docs.house.gov/meetings/IF/IF16/20250604/118333/HHRG-119-IF16-TTF-SheaJ-20250604.pdf |
| 2025-06-04-house-energy-and-commerce#3-4 | 2025-06-04 | Jim Shea | DeepSig | Switzerland Armsuise | OmniSIG Software, 5/12/2022 | $29,975 | https://docs.house.gov/meetings/IF/IF16/20250604/118333/HHRG-119-IF16-TTF-SheaJ-20250604.pdf |
| 2025-06-05-house-oversight#4-1 | 2025-06-05 | Mr. Bhavin Shah | Moveworks | The Crown Estate |  |  | https://docs.house.gov/meetings/GO/GO00/20250605/118339/HHRG-119-GO00-TTF-ShahB-20250605.pdf |
| 2025-06-12-house-science#3-1 | 2025-06-12 | Dr. Jeremy Renshaw | Electric Power Research Institute | Horizon Europe | AI-EFFECT | 900,000 Euros | https://docs.house.gov/meetings/SY/SY20/20250612/118386/HMTG-119-SY20-TTF-RenshawJ-20250612.pdf |
| 2025-06-25-house-china-select#3-1 | 2025-06-25 | Dr. Thomas Mahnken | Center for Strategic and Budgetary Assessments | U.K. Ministry of Defense | to teach a course on net assessment methods | $25,000 | https://docs.house.gov/meetings/ZS/ZS00/20250625/118428/HHRG-119-ZS00-TTF-MahnkenT-20250625.pdf |
| 2025-09-18-house-judiciary#4-1 | 2025-09-18 | Mr. Neil Richards | Self | London School of Economics | stipend | approximately $4200 | https://docs.house.gov/meetings/JU/JU03/20250918/118623/HHRG-119-JU03-TTF-RichardsN-20250918.pdf |
| 2025-12-17-house-energy-and-commerce#1-1 | 2025-12-17 | Matthew F. McKnight MPP, MBA | Ginkgo Bioworks | BHP (Australia) | Biometals Cohort Experiment - Microbial Lixiviants & Metabolic functionality for bioleaching | $80,000 | https://docs.house.gov/meetings/IF/IF02/20251217/118773/HHRG-119-IF02-TTF-McKnightM-20251217.pdf |
| 2025-12-17-house-energy-and-commerce#1-2 | 2025-12-17 | Matthew F. McKnight MPP, MBA | Ginkgo Bioworks | EU HaDEA | RANGER | $24,833,601 | https://docs.house.gov/meetings/IF/IF02/20251217/118773/HHRG-119-IF02-TTF-McKnightM-20251217.pdf |
| 2025-12-17-house-energy-and-commerce#1-3 | 2025-12-17 | Matthew F. McKnight MPP, MBA | Ginkgo Bioworks | European Union - Innovation Horizon Europe (Swiss Federation) | Contribution to the project-related participation of the Grantee(s) in the project "HYDROCOW" of the Framework Program of the European Union for Research and Innovation Horizon Europe | $1,800,000 | https://docs.house.gov/meetings/IF/IF02/20251217/118773/HHRG-119-IF02-TTF-McKnightM-20251217.pdf |
| 2025-12-17-house-energy-and-commerce#1-4 | 2025-12-17 | Matthew F. McKnight MPP, MBA | Ginkgo Bioworks | Qatar Airways Group Q.C.S.C. | Biosurveillance Program | $24,000,000 | https://docs.house.gov/meetings/IF/IF02/20251217/118773/HHRG-119-IF02-TTF-McKnightM-20251217.pdf |
| 2025-12-17-house-energy-and-commerce#1-5 | 2025-12-17 | Matthew F. McKnight MPP, MBA | Ginkgo Bioworks | Qatar Biomedical Research Institute | Biosurveillance Program |  | https://docs.house.gov/meetings/IF/IF02/20251217/118773/HHRG-119-IF02-TTF-McKnightM-20251217.pdf |
| 2025-12-17-house-energy-and-commerce#1-6 | 2025-12-17 | Matthew F. McKnight MPP, MBA | Ginkgo Bioworks | Qatar Aviation Services W.L.L. | Biosurveillance Program | $537,000 | https://docs.house.gov/meetings/IF/IF02/20251217/118773/HHRG-119-IF02-TTF-McKnightM-20251217.pdf |
| 2025-12-17-house-energy-and-commerce#1-7 | 2025-12-17 | Matthew F. McKnight MPP, MBA | Ginkgo Bioworks | Republic of Botswana Ministry of Health | Biosurveillance Program | $2,000,000 | https://docs.house.gov/meetings/IF/IF02/20251217/118773/HHRG-119-IF02-TTF-McKnightM-20251217.pdf |
| 2025-12-17-house-energy-and-commerce#1-8 | 2025-12-17 | Matthew F. McKnight MPP, MBA | Ginkgo Bioworks | Rwanda Biomedical Centre | Biosurveillance Program | $2,000,000 | https://docs.house.gov/meetings/IF/IF02/20251217/118773/HHRG-119-IF02-TTF-McKnightM-20251217.pdf |
| 2025-12-17-house-energy-and-commerce#1-9 | 2025-12-17 | Matthew F. McKnight MPP, MBA | Ginkgo Bioworks | The National Center for Disease Control and Public Health, under the Ministry of Internally Displaced Persons from the Occupied Territories, Labour and Social Affairs of Georgia, LEP | Biosurveillance Program |  | https://docs.house.gov/meetings/IF/IF02/20251217/118773/HHRG-119-IF02-TTF-McKnightM-20251217.pdf |
| 2025-12-17-house-energy-and-commerce#1-10 | 2025-12-17 | Matthew F. McKnight MPP, MBA | Ginkgo Bioworks | Public Health Center of the Ministry of Health of Ukraine | Biosurveillance Program |  | https://docs.house.gov/meetings/IF/IF02/20251217/118773/HHRG-119-IF02-TTF-McKnightM-20251217.pdf |
| 2026-02-03-house-education-and-workforce#2-1 | 2026-02-03 | Ms. Revana Sharfuddin | Self | Friedrich-Alexander-Universität Erlangen-Nürnberg (FAU) | Final Semester Scholarship | €1,000 | https://docs.house.gov/meetings/ED/ED02/20260203/118908/HHRG-119-ED02-TTF-SharfuddinR-20260203.pdf |
| 2026-12-02-house-oversight#4-1 | 2026-12-02 | Mr. Nick Leiserson | Institute for Security and Technology | Global Forum for Cyber Expertise | funded jointly by the U.S. Department of State and the Government of the Kingdom of Spain | $47,695 | https://docs.house.gov/meetings/GO/GO05/20261202/119619/HHRG-119-GO05-TTF-LeisersonN-20261202.pdf |
| 2026-12-02-house-oversight#4-2 | 2026-12-02 | Mr. Nick Leiserson | Institute for Security and Technology | Government of Canada |  | $55,000 Canadian Dollars | https://docs.house.gov/meetings/GO/GO05/20261202/119619/HHRG-119-GO05-TTF-LeisersonN-20261202.pdf |
| 2026-12-02-house-oversight#4-3 | 2026-12-02 | Mr. Nick Leiserson | Institute for Security and Technology | Government of Germany |  | 12,065 EUR | https://docs.house.gov/meetings/GO/GO05/20261202/119619/HHRG-119-GO05-TTF-LeisersonN-20261202.pdf |
| 2026-12-02-house-oversight#4-4 | 2026-12-02 | Mr. Nick Leiserson | Institute for Security and Technology | Government of the United Kingdom |  | 28,000 pounds sterling | https://docs.house.gov/meetings/GO/GO05/20261202/119619/HHRG-119-GO05-TTF-LeisersonN-20261202.pdf |
