# Lobbying reports to New York City

Table `nyc-ai-lobbying-reports` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One report to New York City’s lobbying register by a lobbyist for one of the listed AI and tech companies.

Note: Pay is for all subjects, not only AI, and for the two months of the report alone. Expenses are apart from pay. Activity no means that the report names no subject and no official.

- Rows: 860
- CSV: [nyc-ai-lobbying-reports.csv](nyc-ai-lobbying-reports.csv)
- Key: `report_id`
- Shown on the site at: `#/analysis/ai-lobbying-in-new-york-city`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| report_id | id | The register’s number for the report. |
| company | string | Company, under one name in every row. |
| company_group | string | AI company, Chip maker, Robotaxi company or Big tech. The groups are this site’s own. |
| client_name | string | Client as the register prints it. |
| lobbyist | string | Lobbying firm, or the company where its own staff lobbied. |
| lobbyist_kind | string | outside firm or own staff. |
| year | year | Year of the report. |
| period | integer | Period of the year, 1 to 6, two months each. |
| months | string | The two months in words. |
| registered_from | date | First day of the registration for that year. |
| pay_usd | usd | Compensation for the period: the firm’s fee or own staff’s pay. |
| expenses_usd | usd | Lobbying expenses for the period, not part of pay_usd. |
| activity | string | yes where the report names a subject and an official. |
| subjects | string | Subjects as filed. Blank where the report says N/A. |
| offices | string | Offices contacted, without the names of their staff. |
| council_members | string | Council members contacted, in person or through their staff. |
| ai_bill | string | yes where a report of the newest year names one of the Council’s AI bills or the package. |
| source_url | url | The report’s row in the city’s open data. |

## Rows

First 20 of 860 rows. The whole table is the CSV.

| report_id | company | company_group | client_name | lobbyist | lobbyist_kind | year | period | months | registered_from | pay_usd | expenses_usd | activity | subjects | offices | council_members | ai_bill | source_url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 660468 | Amazon | Big tech | Amazon.com Services LLC | Amazon.com Services LLC | own staff | 2026 | 5 | September and October 2026 | 2026-01-01 | 2163.46 | 0.00 | yes | Local Legislation (including introduction) - Intro 518, Local Legislation (including introduction) - Intro 891, Local Legislation (including introduction) - Intro 1116, Local Legislation (including introduction) - Discussions on Micro-mobility | City Council; Manhattan Borough President; Office of the Mayor | Crystal Hudson; Virginia Maloney | yes | https://data.cityofnewyork.us/resource/fmf3-knd8.json?periodic_id=660468 |
| 660402 | Amazon | Big tech | Amazon.com Services LLC | B2GNY GROUP LLC | outside firm | 2026 | 5 | September and October 2026 | 2026-06-01 | 24000.00 | 0.00 | yes | Procurement - Text to OTI Executive Director, Strategic Sourcing regarding VMWare meeting. , Procurement - Email to VP-Infrastructure & Operations regarding VMWare introduction. | Housing Authority; Office of Technology and Innovation |  | no | https://data.cityofnewyork.us/resource/fmf3-knd8.json?periodic_id=660402 |
| 659726 | Amazon | Big tech | Amazon.com Services LLC | ERG Advisors LLC | outside firm | 2026 | 5 | September and October 2026 | 2026-09-11 | 40000.00 | 0.00 | yes | Local Legislation (including introduction) - Int. 518; Int. 891, Rule - Local Law 34 | City Council; Department of Consumer Affairs | Julie Menin | no | https://data.cityofnewyork.us/resource/fmf3-knd8.json?periodic_id=659726 |
| 662163 | Amazon | Big tech | Amazon.com Services LLC | Mirram Group LLC | outside firm | 2026 | 5 | September and October 2026 | 2026-04-01 | 40000.00 | 429.00 | yes | Local Legislation (including introduction) - Intro 518, Determination of Board or Commission - Amazon on foot program | City Council; Community Boards; Manhattan Borough President | Carmen De La Rosa; Shaun Abreu | no | https://data.cityofnewyork.us/resource/fmf3-knd8.json?periodic_id=662163 |
| 661104 | Amazon | Big tech | Amazon.com Services LLC | Yoswein New York, Inc. | outside firm | 2026 | 5 | September and October 2026 | 2026-01-01 | 54000.00 | 2246.00 | yes | Local Legislation (including introduction) - Intro 518, Local Legislation (including introduction) - Updates on micromobility programs and delivery operations in NYC; Intro 518, Determination regarding real property - Delivery operations/locations in Brooklyn | City Council; Office of the Mayor | Julie Menin; Kayla Santosuosso | no | https://data.cityofnewyork.us/resource/fmf3-knd8.json?periodic_id=661104 |
| 660409 | Anthropic | AI company | Anthropic, PBC | Anthropic, PBC | own staff | 2026 | 5 | September and October 2026 | 2026-09-23 | 1824.06 | 0.00 | yes | State Issue - Discussing council hearing on AI, Local Legislation (including introduction) - NYC AI Safety Bill package | City Council | Carmen De La Rosa; Virginia Maloney | yes | https://data.cityofnewyork.us/resource/fmf3-knd8.json?periodic_id=660409 |
| 660027 | Anthropic | AI company | Anthropic, PBC | CMW Strategies LLC | outside firm | 2026 | 5 | September and October 2026 | 2026-08-01 | 25000.00 | 0.00 | yes | State Issue - S10731 | City Council | Virginia Maloney | no | https://data.cityofnewyork.us/resource/fmf3-knd8.json?periodic_id=660027 |
| 660738 | Anthropic | AI company | Anthropic, PBC | London House LLC | outside firm | 2026 | 5 | September and October 2026 | 2026-07-20 | 25000.00 | 0.00 | no |  |  |  | no | https://data.cityofnewyork.us/resource/fmf3-knd8.json?periodic_id=660738 |
| 660423 | Apple | Big tech | Apple Inc. | Apple Inc. | own staff | 2026 | 5 | September and October 2026 | 2026-01-01 | 0.00 | 0.00 | no |  |  |  | no | https://data.cityofnewyork.us/resource/fmf3-knd8.json?periodic_id=660423 |
| 661902 | Apple | Big tech | Apple Inc. | The Roffe Group of Robinson+Cole | outside firm | 2026 | 5 | September and October 2026 | 2026-01-01 | 0.00 | 0.00 | no |  |  |  | no | https://data.cityofnewyork.us/resource/fmf3-knd8.json?periodic_id=661902 |
| 660571 | Databricks | AI company | Databricks, Inc. | Brown & Weinraub Advisors, LLC | outside firm | 2026 | 5 | September and October 2026 | 2026-03-23 | 10000.00 | 135.00 | no |  |  |  | no | https://data.cityofnewyork.us/resource/fmf3-knd8.json?periodic_id=660571 |
| 658633 | Google | Big tech | Google Client Services LLC | Bolton-St. Johns, LLC | outside firm | 2026 | 5 | September and October 2026 | 2026-01-01 | 20000.00 | 246.00 | no |  |  |  | no | https://data.cityofnewyork.us/resource/fmf3-knd8.json?periodic_id=658633 |
| 661236 | Google | Big tech | Google Client Services LLC | Cozen O'Connor Public Strategies, LLC | outside firm | 2026 | 5 | September and October 2026 | 2026-10-01 | 15000.00 | 0.00 | yes | Local Legislation (including introduction) - Intros. 161, 504, 1100, 1101, 1109, 1116, 1118, 1119, 1123, 1130 | City Council | Carl Wilson; Carmen De La Rosa; Crystal Hudson; Eric Dinowitz; Gale Brewer; Julie Won; Justin E. Sanchez; Kamillah Hanks; Shekar Krishnan; Virginia Maloney | yes | https://data.cityofnewyork.us/resource/fmf3-knd8.json?periodic_id=661236 |
| 661502 | Google | Big tech | Google Client Services LLC | Google Client Services LLC | own staff | 2026 | 5 | September and October 2026 | 2026-01-01 | 0.00 | 6622.12 | no |  |  |  | no | https://data.cityofnewyork.us/resource/fmf3-knd8.json?periodic_id=661502 |
| 660841 | Google | Big tech | Google Public Sector LLC | Kasirer LLC | outside firm | 2026 | 5 | September and October 2026 | 2026-01-01 | 50000.00 | 0.00 | yes | Determination of Board or Commission - Procurement and contracting opportunities | Department of Education; Department of Environmental Protection; Department of Housing Preservation & Development; Department of Parks and Recreation; Office of Management & Budget; Office of Technology and Innovation; Office of the Mayor |  | no | https://data.cityofnewyork.us/resource/fmf3-knd8.json?periodic_id=660841 |
| 660590 | IBM | Big tech | International Business Machines Corporation | Brown & Weinraub Advisors, LLC | outside firm | 2026 | 5 | September and October 2026 | 2026-01-01 | 8000.00 | 135.00 | no |  |  |  | no | https://data.cityofnewyork.us/resource/fmf3-knd8.json?periodic_id=660590 |
| 660120 | IBM | Big tech | International Business Machines Corporation | Hollis Public Affairs, Inc. | outside firm | 2026 | 5 | September and October 2026 | 2026-01-01 | 20000.00 | 0.00 | yes | Procurement - Potential procurement of IBM solutions | Department of Finance; Department of Sanitation; Fire Department |  | no | https://data.cityofnewyork.us/resource/fmf3-knd8.json?periodic_id=660120 |
| 661385 | IBM | Big tech | IBM Corporation | Statewide Public Affairs, Inc. | outside firm | 2026 | 5 | September and October 2026 | 2026-01-01 | 10000.00 | 0.00 | yes | Local Legislation (including introduction) - AI Legislation Int 0161-2026; Int 0504-2026; Int 1100-2026; Int 1101-2026; Int 1109-2026; Int 1116-2026; Int 1118-2026; Int 1119-2026; Int 1123-2026; Int 1130-2026 | City Council | Frank Morano; Kamillah Hanks | yes | https://data.cityofnewyork.us/resource/fmf3-knd8.json?periodic_id=661385 |
| 661349 | Meta | Big tech | Meta Platforms, Inc. | Brown & Weinraub Advisors, LLC | outside firm | 2026 | 5 | September and October 2026 | 2026-10-23 | 5806.00 | 135.00 | yes | Determination regarding real property - Permit for temporary illumination at 355 West 16th Street - The Dream Hotel | Department of Buildings |  | no | https://data.cityofnewyork.us/resource/fmf3-knd8.json?periodic_id=661349 |
| 661529 | Meta | Big tech | Meta Platforms, Inc. | Meta Platforms, Inc. | own staff | 2026 | 5 | September and October 2026 | 2026-10-01 | 0.00 | 5726.43 | no |  |  |  | no | https://data.cityofnewyork.us/resource/fmf3-knd8.json?periodic_id=661529 |
