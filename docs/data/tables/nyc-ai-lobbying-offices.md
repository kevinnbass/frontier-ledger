# New York City offices lobbied

Table `nyc-ai-lobbying-offices` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One city office or council member named in the reports of the listed companies.

Note: A report that names several offices counts once for each. Targets can include staff and decision makers.

- Rows: 145
- CSV: [nyc-ai-lobbying-offices.csv](nyc-ai-lobbying-offices.csv)
- Key: `office_key`
- Shown on the site at: `#/analysis/ai-lobbying-in-new-york-city`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| office_key | id | Kind and name of the office or council member. |
| kind | string | office or council member. |
| name | string | Name of the office or member. |
| reports | integer | Reports that name it, all years. |
| companies | integer | Companies in those reports. |
| reports_2026 | integer | Reports of 2026. |
| companies_2026 | integer | Companies in 2026. |
| company_names_2026 | string | Companies in reports naming this target in 2026. |
| first_year | year | First year it is named. |

## Rows

All 145 rows.

| office_key | kind | name | reports | companies | reports_2026 | companies_2026 | company_names_2026 | first_year |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| office: City Council | office | City Council | 183 | 11 | 44 | 8 | Amazon; Anthropic; Google; IBM; Microsoft; OpenAI; TikTok; Waymo | 2021 |
| office: Office of the Mayor | office | Office of the Mayor | 118 | 14 | 17 | 6 | Amazon; Google; IBM; OpenAI; Oracle; TikTok | 2021 |
| office: Office of Technology and Innovation | office | Office of Technology and Innovation | 127 | 10 | 18 | 5 | Amazon; Google; Oracle; Salesforce; TikTok | 2021 |
| office: Department of Transportation | office | Department of Transportation | 83 | 9 | 14 | 5 | Amazon; Google; Microsoft; Oracle; Waymo | 2021 |
| office: Department of Buildings | office | Department of Buildings | 29 | 7 | 12 | 4 | Google; Meta; Microsoft; Oracle | 2022 |
| office: Office of Comptroller | office | Office of Comptroller | 23 | 7 | 9 | 4 | Google; Oracle; Salesforce; TikTok | 2023 |
| office: Department of Education | office | Department of Education | 58 | 6 | 10 | 3 | Google; Microsoft; Salesforce | 2021 |
| office: Fire Department | office | Fire Department | 27 | 5 | 6 | 3 | Google; IBM; Oracle | 2021 |
| office: Department of Environmental Protection | office | Department of Environmental Protection | 18 | 6 | 6 | 3 | Google; Oracle; Salesforce | 2021 |
| office: Department of Design & Construction | office | Department of Design & Construction | 10 | 4 | 6 | 3 | IBM; Microsoft; Salesforce | 2025 |
| office: Housing Authority | office | Housing Authority | 15 | 5 | 5 | 3 | Amazon; Google; Salesforce | 2021 |
| office: Human Resources Administration/Department of Social Services | office | Human Resources Administration/Department of Social Services | 21 | 6 | 4 | 3 | Google; Microsoft; Salesforce | 2021 |
| office: Department of Health And Mental Hygiene | office | Department of Health And Mental Hygiene | 56 | 5 | 6 | 2 | Microsoft; Salesforce | 2021 |
| office: Department of Citywide Administrative Services | office | Department of Citywide Administrative Services | 22 | 4 | 6 | 2 | Microsoft; Oracle | 2022 |
| office: Office of Management & Budget | office | Office of Management & Budget | 46 | 5 | 5 | 2 | Google; Microsoft | 2021 |
| office: Department of Housing Preservation & Development | office | Department of Housing Preservation & Development | 18 | 3 | 5 | 2 | Google; Microsoft | 2021 |
| office: Department of Small Business Services | office | Department of Small Business Services | 10 | 3 | 5 | 2 | Google; TikTok | 2022 |
| office: Department of Parks and Recreation | office | Department of Parks and Recreation | 8 | 3 | 5 | 2 | Google; IBM | 2024 |
| office: Manhattan Borough President | office | Manhattan Borough President | 17 | 4 | 3 | 2 | Amazon; TikTok | 2022 |
| office: Queens Borough President | office | Queens Borough President | 12 | 5 | 2 | 2 | TikTok; Waymo | 2021 |
| office: Department of Finance | office | Department of Finance | 8 | 3 | 2 | 2 | IBM; Oracle | 2023 |
| office: Department of Investigation | office | Department of Investigation | 2 | 2 | 2 | 2 | Microsoft; Salesforce | 2026 |
| office: Employees' Retirement System | office | Employees' Retirement System | 31 | 1 | 5 | 1 | Salesforce | 2021 |
| office: Department of Sanitation | office | Department of Sanitation | 18 | 3 | 5 | 1 | IBM | 2023 |
| office: Mayor's Office of Intergovernmental Affairs | office | Mayor's Office of Intergovernmental Affairs | 12 | 3 | 3 | 1 | Google | 2021 |
| office: Special Commissioner of Investigation | office | Special Commissioner of Investigation | 3 | 1 | 3 | 1 | Salesforce | 2026 |
| office: Police Department | office | Police Department | 25 | 6 | 2 | 1 | Salesforce | 2021 |
| office: Taxi & Limousine Commission | office | Taxi & Limousine Commission | 16 | 3 | 2 | 1 | Waymo | 2021 |
| office: Administration for Children's Services | office | Administration for Children's Services | 7 | 3 | 2 | 1 | Microsoft | 2021 |
| office: Office of the Food Policy Director | office | Office of the Food Policy Director | 4 | 1 | 2 | 1 | Amazon | 2022 |
| office: Landmarks Preservation Commission | office | Landmarks Preservation Commission | 2 | 1 | 2 | 1 | Salesforce | 2026 |
| office: Department of Consumer Affairs | office | Department of Consumer Affairs | 12 | 4 | 1 | 1 | Amazon | 2022 |
| office: District Attorneys | office | District Attorneys | 5 | 3 | 1 | 1 | TikTok | 2023 |
| office: Financial Information Services Agency | office | Financial Information Services Agency | 3 | 2 | 1 | 1 | IBM | 2021 |
| office: Bronx Borough President | office | Bronx Borough President | 2 | 2 | 1 | 1 | TikTok | 2021 |
| office: Community Boards | office | Community Boards | 2 | 1 | 1 | 1 | Amazon | 2022 |
| office: Department for the Aging | office | Department for the Aging | 2 | 2 | 1 | 1 | Microsoft | 2024 |
| office: Business Integrity Commission | office | Business Integrity Commission | 1 | 1 | 1 | 1 | Salesforce | 2026 |
| office: Center for Economic Opportunity | office | Center for Economic Opportunity | 1 | 1 | 1 | 1 | Amazon | 2026 |
| office: Department of Correction | office | Department of Correction | 1 | 1 | 1 | 1 | IBM | 2026 |
| office: Teachers' Retirement System | office | Teachers' Retirement System | 1 | 1 | 1 | 1 | Google | 2026 |
| office: Department of City Planning | office | Department of City Planning | 19 | 2 | 0 | 0 |  | 2022 |
| office: Economic Development Corporation | office | Economic Development Corporation | 13 | 4 | 0 | 0 |  | 2021 |
| office: Mayor's Office of Operations | office | Mayor's Office of Operations | 10 | 4 | 0 | 0 |  | 2021 |
| office: Health & Hospitals Corporation | office | Health & Hospitals Corporation | 8 | 5 | 0 | 0 |  | 2021 |
| office: Brooklyn Borough President | office | Brooklyn Borough President | 6 | 3 | 0 | 0 |  | 2021 |
| office: Mayor's Office of Data Analytics | office | Mayor's Office of Data Analytics | 6 | 1 | 0 | 0 |  | 2021 |
| office: Department of Youth & Community Development | office | Department of Youth & Community Development | 4 | 2 | 0 | 0 |  | 2024 |
| office: Mayor's Office of Citywide Events Coordination & Management | office | Mayor's Office of Citywide Events Coordination & Management | 4 | 1 | 0 | 0 |  | 2024 |
| office: Mayor's Office of Sustainability | office | Mayor's Office of Sustainability | 4 | 2 | 0 | 0 |  | 2021 |
| office: Mayor's Community Affairs Unit | office | Mayor's Community Affairs Unit | 3 | 1 | 0 | 0 |  | 2025 |
| office: Mayor's Office of Criminal Justice | office | Mayor's Office of Criminal Justice | 3 | 1 | 0 | 0 |  | 2022 |
| office: Mayor's Office of Workforce Development | office | Mayor's Office of Workforce Development | 3 | 2 | 0 | 0 |  | 2022 |
| office: Staten Island Borough President | office | Staten Island Borough President | 3 | 1 | 0 | 0 |  | 2021 |
| office: Center for Innovation through Data Intelligence | office | Center for Innovation through Data Intelligence | 2 | 2 | 0 | 0 |  | 2022 |
| office: City Planning Commission | office | City Planning Commission | 2 | 1 | 0 | 0 |  | 2025 |
| office: Office of Safety & Health | office | Office of Safety & Health | 2 | 1 | 0 | 0 |  | 2022 |
| office: Office of the Chief Medical Examiner | office | Office of the Chief Medical Examiner | 2 | 1 | 0 | 0 |  | 2024 |
| office: Public Advocate | office | Public Advocate | 2 | 2 | 0 | 0 |  | 2022 |
| office: Department of Cultural Affairs | office | Department of Cultural Affairs | 1 | 1 | 0 | 0 |  | 2024 |
| office: Department of Probation | office | Department of Probation | 1 | 1 | 0 | 0 |  | 2024 |
| office: Mayor's Office of Capital Project Development | office | Mayor's Office of Capital Project Development | 1 | 1 | 0 | 0 |  | 2021 |
| office: Mayor's Office of City Legislative Affairs | office | Mayor's Office of City Legislative Affairs | 1 | 1 | 0 | 0 |  | 2025 |
| office: Mayor's Office of Climate & Environmental Justice | office | Mayor's Office of Climate & Environmental Justice | 1 | 1 | 0 | 0 |  | 2022 |
| office: Mayor's Office of Immigrant Affairs | office | Mayor's Office of Immigrant Affairs | 1 | 1 | 0 | 0 |  | 2024 |
| office: Mayor's Office of International Affairs | office | Mayor's Office of International Affairs | 1 | 1 | 0 | 0 |  | 2021 |
| office: Mayor's Office of Special Enforcement | office | Mayor's Office of Special Enforcement | 1 | 1 | 0 | 0 |  | 2022 |
| office: Office of Emergency Management | office | Office of Emergency Management | 1 | 1 | 0 | 0 |  | 2025 |
| office: Office of the Corporation Counsel Law Department | office | Office of the Corporation Counsel Law Department | 1 | 1 | 0 | 0 |  | 2024 |
| council member: Carmen De La Rosa | council member | Carmen De La Rosa | 19 | 7 | 12 | 7 | Amazon; Anthropic; Google; Microsoft; OpenAI; TikTok; Waymo | 2022 |
| council member: Virginia Maloney | council member | Virginia Maloney | 18 | 6 | 18 | 6 | Amazon; Anthropic; Google; OpenAI; TikTok; Waymo | 2026 |
| council member: Eric Dinowitz | council member | Eric Dinowitz | 16 | 8 | 8 | 5 | Amazon; Google; Microsoft; OpenAI; TikTok | 2021 |
| council member: Julie Menin | council member | Julie Menin | 31 | 6 | 16 | 4 | Amazon; Microsoft; OpenAI; TikTok | 2022 |
| council member: Kevin Riley | council member | Kevin Riley | 25 | 6 | 12 | 4 | Amazon; Microsoft; OpenAI; TikTok | 2021 |
| council member: Nantasha M. Williams | council member | Nantasha M. Williams | 22 | 5 | 10 | 4 | Amazon; Microsoft; OpenAI; TikTok | 2022 |
| council member: Gale Brewer | council member | Gale Brewer | 16 | 6 | 8 | 4 | Amazon; Google; OpenAI; TikTok | 2023 |
| council member: Julie Won | council member | Julie Won | 14 | 7 | 6 | 4 | Amazon; Google; OpenAI; TikTok | 2022 |
| council member: Kamillah Hanks | council member | Kamillah Hanks | 9 | 4 | 5 | 4 | Amazon; Google; IBM; Waymo | 2022 |
| council member: Crystal Hudson | council member | Crystal Hudson | 13 | 4 | 10 | 3 | Amazon; Google; TikTok | 2023 |
| council member: Chris Banks | council member | Chris Banks | 9 | 3 | 9 | 3 | Amazon; TikTok; Waymo | 2026 |
| council member: Shaun Abreu | council member | Shaun Abreu | 17 | 5 | 8 | 3 | Amazon; OpenAI; TikTok | 2022 |
| council member: Harvey D. Epstein | council member | Harvey D. Epstein | 7 | 3 | 7 | 3 | Amazon; OpenAI; Waymo | 2026 |
| council member: Shekar Krishnan | council member | Shekar Krishnan | 11 | 6 | 6 | 3 | Amazon; Google; OpenAI | 2023 |
| council member: Carl Wilson | council member | Carl Wilson | 5 | 3 | 5 | 3 | Amazon; Google; TikTok | 2026 |
| council member: Frank Morano | council member | Frank Morano | 4 | 3 | 4 | 3 | IBM; TikTok; Waymo | 2026 |
| council member: Shanel Thomas-Henry | council member | Shanel Thomas-Henry | 11 | 2 | 11 | 2 | Amazon; TikTok | 2026 |
| council member: Kayla Santosuosso | council member | Kayla Santosuosso | 8 | 2 | 8 | 2 | Amazon; TikTok | 2026 |
| council member: Elsie Encarnacion | council member | Elsie Encarnacion | 7 | 2 | 7 | 2 | Amazon; TikTok | 2026 |
| council member: Selvena Brooks-Powers | council member | Selvena Brooks-Powers | 13 | 4 | 6 | 2 | Amazon; TikTok | 2022 |
| council member: Amanda Farias | council member | Amanda Farias | 13 | 4 | 5 | 2 | Amazon; TikTok | 2022 |
| council member: Althea Stevens | council member | Althea Stevens | 10 | 5 | 4 | 2 | Microsoft; TikTok | 2022 |
| council member: Linda Lee | council member | Linda Lee | 9 | 4 | 4 | 2 | Amazon; TikTok | 2022 |
| council member: Farah Louis | council member | Farah Louis | 6 | 3 | 4 | 2 | Amazon; TikTok | 2021 |
| council member: Justin E. Sanchez | council member | Justin E. Sanchez | 4 | 2 | 4 | 2 | Amazon; Google | 2026 |
| council member: Lynn C. Schulman | council member | Lynn C. Schulman | 9 | 5 | 3 | 2 | Amazon; TikTok | 2022 |
| council member: Lincoln Restler | council member | Lincoln Restler | 7 | 3 | 3 | 2 | Amazon; TikTok | 2023 |
| council member: Tiffany Caban | council member | Tiffany Caban | 6 | 4 | 3 | 2 | Amazon; TikTok | 2022 |
| council member: Jennifer Gutierrez | council member | Jennifer Gutierrez | 52 | 6 | 2 | 2 | Amazon; TikTok | 2022 |
| council member: Sandra Ung | council member | Sandra Ung | 7 | 4 | 2 | 2 | Amazon; TikTok | 2022 |
| council member: Susan Zhuang | council member | Susan Zhuang | 6 | 1 | 5 | 1 | Amazon | 2024 |
| council member: David Carr | council member | David Carr | 6 | 2 | 4 | 1 | Amazon | 2022 |
| council member: Shahana K. Hanif | council member | Shahana K. Hanif | 5 | 3 | 3 | 1 | TikTok | 2022 |
| council member: Rita C. Joseph | council member | Rita C. Joseph | 19 | 5 | 2 | 1 | Amazon | 2022 |
| council member: Mercedes Narcisse | council member | Mercedes Narcisse | 4 | 2 | 2 | 1 | Amazon | 2023 |
| council member: Yusef Salaam | council member | Yusef Salaam | 3 | 2 | 2 | 1 | TikTok | 2024 |
| council member: Shirley Aldebol | council member | Shirley Aldebol | 2 | 1 | 2 | 1 | Amazon | 2026 |
| council member: Oswald Feliz | council member | Oswald Feliz | 5 | 3 | 1 | 1 | Waymo | 2022 |
| council member: Sandy Nurse | council member | Sandy Nurse | 5 | 4 | 1 | 1 | TikTok | 2022 |
| council member: Chi Osse | council member | Chi Osse | 3 | 3 | 1 | 1 | TikTok | 2022 |
| council member: Joann Ariola | council member | Joann Ariola | 3 | 3 | 1 | 1 | TikTok | 2022 |
| council member: Vickie Paladino | council member | Vickie Paladino | 3 | 3 | 1 | 1 | TikTok | 2023 |
| council member: Ty Hankerson | council member | Ty Hankerson | 1 | 1 | 1 | 1 | TikTok | 2026 |
| council member: Justin Brannan | council member | Justin Brannan | 26 | 5 | 0 | 0 |  | 2021 |
| council member: Keith Powers | council member | Keith Powers | 25 | 5 | 0 | 0 |  | 2021 |
| council member: Erik Bottcher | council member | Erik Bottcher | 23 | 5 | 0 | 0 |  | 2022 |
| council member: Robert Holden | council member | Robert Holden | 13 | 5 | 0 | 0 |  | 2021 |
| council member: Adrienne Adams | council member | Adrienne Adams | 10 | 5 | 0 | 0 |  | 2021 |
| council member: Corey Johnson | council member | Corey Johnson | 9 | 3 | 0 | 0 |  | 2021 |
| council member: Rafael Salamanca Jr. | council member | Rafael Salamanca Jr. | 9 | 3 | 0 | 0 |  | 2021 |
| council member: Carlina Rivera | council member | Carlina Rivera | 7 | 5 | 0 | 0 |  | 2021 |
| council member: Marjorie Velazquez | council member | Marjorie Velazquez | 7 | 4 | 0 | 0 |  | 2022 |
| council member: Mark Levine | council member | Mark Levine | 7 | 2 | 0 | 0 |  | 2021 |
| council member: Pierina Ana Sanchez | council member | Pierina Ana Sanchez | 6 | 4 | 0 | 0 |  | 2022 |
| council member: Christopher Marte | council member | Christopher Marte | 4 | 3 | 0 | 0 |  | 2022 |
| council member: James Gennaro | council member | James Gennaro | 4 | 4 | 0 | 0 |  | 2021 |
| council member: Francisco P. Moya | council member | Francisco P. Moya | 3 | 3 | 0 | 0 |  | 2021 |
| council member: Ydanis Rodriguez | council member | Ydanis Rodriguez | 3 | 1 | 0 | 0 |  | 2021 |
| council member: Ari Kagan | council member | Ari Kagan | 2 | 2 | 0 | 0 |  | 2023 |
| council member: Darlene Mealy | council member | Darlene Mealy | 2 | 2 | 0 | 0 |  | 2023 |
| council member: Diana Ayala | council member | Diana Ayala | 2 | 2 | 0 | 0 |  | 2023 |
| council member: Joe Borelli | council member | Joe Borelli | 2 | 2 | 0 | 0 |  | 2021 |
| council member: Kristin Richardson Jordan | council member | Kristin Richardson Jordan | 2 | 2 | 0 | 0 |  | 2022 |
| council member: Steven Matteo | council member | Steven Matteo | 2 | 1 | 0 | 0 |  | 2021 |
| council member: Alan Gerson | council member | Alan Gerson | 1 | 1 | 0 | 0 |  | 2023 |
| council member: Alexa Aviles | council member | Alexa Aviles | 1 | 1 | 0 | 0 |  | 2023 |
| council member: Alicka Ampry-Samuel | council member | Alicka Ampry-Samuel | 1 | 1 | 0 | 0 |  | 2021 |
| council member: Antonio Reynoso | council member | Antonio Reynoso | 1 | 1 | 0 | 0 |  | 2021 |
| council member: Charles Barron | council member | Charles Barron | 1 | 1 | 0 | 0 |  | 2023 |
| council member: Daneek Miller | council member | Daneek Miller | 1 | 1 | 0 | 0 |  | 2021 |
| council member: Inez Barron | council member | Inez Barron | 1 | 1 | 0 | 0 |  | 2021 |
| council member: Inna Vernikov | council member | Inna Vernikov | 1 | 1 | 0 | 0 |  | 2023 |
| council member: Kalman Yeger | council member | Kalman Yeger | 1 | 1 | 0 | 0 |  | 2023 |
| council member: Kristy Marmorato | council member | Kristy Marmorato | 1 | 1 | 0 | 0 |  | 2024 |
| council member: Margaret Chin | council member | Margaret Chin | 1 | 1 | 0 | 0 |  | 2023 |
| council member: Vanessa Gibson | council member | Vanessa Gibson | 1 | 1 | 0 | 0 |  | 2021 |
