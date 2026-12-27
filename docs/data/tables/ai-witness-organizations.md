# Organizations of witnesses at AI and chip hearings

Table `ai-witness-organizations` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One organization listed for a witness at a hearing on AI or chips.

Note: Only counted hearings. This site assigned each kind on the ground given. A listing with several organizations counts for one of them.

- Rows: 382
- CSV: [ai-witness-organizations.csv](ai-witness-organizations.csv)
- Key: `organization`
- Shown on the site at: `#/analysis/who-testifies-on-ai`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| site_organization_id | organizations | organization_id | 25 | 0 |
| kind | ai-witness-kinds | kind | 382 | 0 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| organization | string | One spelling for each organization. |
| kind | string | Kind of the organization. |
| ground | string | What the kind rests on, in a few words. |
| witnesses_listed | integer | Witness listings at counted hearings. |
| hearings | integer | Counted hearings at which the organization was listed. |
| first_date | date | First counted hearing. |
| last_date | date | Latest counted hearing. |
| printed_as | list | Organization names as listed, separated by “; ”. Some include a unit or a second organization. |
| site_organization_id | id | Key in the organizations table, if the organization is there. |

## Rows

All 382 rows.

| organization | kind | ground | witnesses_listed | hearings | first_date | last_date | printed_as | site_organization_id |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Brookings Institution | think tank or nonprofit | research group | 11 | 11 | 2019-06-26 | 2026-12-09 | Brookings Institution; Brookings Institute; The Brookings Institution; Center for Technology Innovation, Brookings Institution |  |
| Stanford University | university | university | 9 | 9 | 2019-06-25 | 2025-11-18 | Program Director, Stanford Internet Observatory, Encina Hall; Associate Director, Stanford Institute for Human-Centered Artificial Intelligence (HAI); Stanford Law School; Stanford University; Senior Fellow, Stanford Institute for Human-Centered AI, Stanford Law School; Stanford Institute for Human-Centered AI and Professor, by courtesy, of Computer Science; Stanford Institute for Human-Centered Artificial Intelligence |  |
| Center for Security and Emerging Technology (CSET), Georgetown University | university | center at Georgetown University | 8 | 8 | 2020-09-10 | 2026-12-09 | Commissioner, National Security Commission on Artificial Intelligence; Center for Security and Emerging Technology Georgetown University; Center for Security and Emerging Technology; Georgetown University; Center for Security and Emerging Technology, Georgetown University; Georgetown University Center for Security and Emerging Technology | cset |
| Massachusetts Institute of Technology | university | university | 8 | 8 | 2019-09-24 | 2026-08-04 | Massachusetts Institute of Technology; MIT Sloan School of Management; MIT Center for Deployable Machine Learning / Massachusetts Institute of Technology; Former Chief Data Officer, Visa |  |
| AI Now Institute | think tank or nonprofit | research group on AI | 7 | 7 | 2019-06-26 | 2026-12-10 | AI Now Institute, New York University; AI Now Institute; AI Now |  |
| Scale AI | other company | sells data and AI services | 7 | 7 | 2023-07-18 | 2026-03-17 | Scale AI; Scale AI, 4th Chief Technology Officer of the United States | scale |
| Department of Defense | federal agency | federal department | 14 | 6 | 2019-03-12 | 2025-05-08 | Defense Advanced Research Projects Agency; Defense Innovation Unit; Joint Artificial Intelligence Center, Office of the Department of Defense Chief Information Officer; Office of the Secretary of Defense; Department of Defense; Defense Information Systems Agency; U.S. Department of Defense |  |
| Abundance Institute | think tank or nonprofit | nonprofit | 6 | 6 | 2024-03-21 | 2026-12-10 | The Abundance Institute; Abundance Institute |  |
| American Enterprise Institute | think tank or nonprofit | research group | 6 | 6 | 2023-07-18 | 2026-06-11 | American Enterprise Institute; The American Enterprise Institute |  |
| Carnegie Mellon University | university | university | 6 | 6 | 2020-02-12 | 2025-07-16 | Carnegie Mellon University |  |
| Google | AI developer | makes the Gemini models | 6 | 6 | 2022-05-03 | 2026-06-04 | Google Cloud Artificial Intelligence Google Corporation; Google; Google Cloud; Google LLC; Google, LLC; Google Threat Intelligence, Google LLC | google |
| Harvard University | university | university | 6 | 6 | 2021-04-27 | 2026-06-03 | Shorenstein Center on Media, Politics, and Public Policy and Lecturer in Public Policy at John F. Kennedy School of Government at Harvard University; Harvard University; Harvard Kennedy School; Center for Labor and a Just Economy at Harvard Law School; Harvard Graduate School of Education |  |
| IBM | AI developer | releases the Granite models | 6 | 6 | 2023-03-08 | 2025-09-18 | IBM Quantum / IBM Systems, Technical Strategy, and Transformation; IBM; IBM Consulting; IBM Research; IBM Director, MIT-IBM Watson AI Lab |  |
| Anthropic | AI developer | makes the Claude models | 5 | 5 | 2023-07-25 | 2025-12-17 | Anthropic; Head of National Security Policy, Anthropic; Anthropic PBC | anthropic |
| Center for Strategic and International Studies (CSIS) | think tank or nonprofit | research group | 5 | 5 | 2023-09-19 | 2026-04-15 | Marine Corps University School of Advanced Warfighting; Center for Strategic and International Studies; Center for Strategic and International Studies (CSIS); Renewing American Innovation Program, Center for Strategic and International Studies (CSIS) |  |
| Department of Commerce | federal agency | federal department | 5 | 5 | 2023-09-19 | 2026-07-14 | U.S. Department of Commerce; Department of Commerce |  |
| George Washington University | university | university | 5 | 5 | 2023-09-19 | 2025-07-16 | George Washington University; George Washington University School of Law; The George Washington University; Non-resident Fellow, Housing Finance Policy Center, Urban Institute |  |
| Government Accountability Office | federal agency | audit agency of Congress | 5 | 5 | 2023-05-16 | 2025-09-15 | U.S. Government Accountability Office; ; Government Accountability Office |  |
| Information Technology Industry Council (ITI) | trade association | group of technology companies | 5 | 5 | 2023-09-12 | 2026-06-11 | Information Technology Industry Council (ITI); The Information Technology Industry Council; Information Technology Industry Council |  |
| Johns Hopkins University | university | university | 5 | 5 | 2023-11-08 | 2025-12-17 | Johns Hopkins Center for Health Security; Johns Hopkins University School of Medicine; Johns Hopkins University; Johns Hopkins Bloomberg School of Public Health and Johns Hopkins Center for Health Security |  |
| Microsoft | AI developer | releases its own AI models | 5 | 5 | 2022-05-03 | 2026-02-24 | Microsoft Corporation; Microsoft | microsoft |
| New York University | university | university | 5 | 5 | 2019-09-12 | 2023-05-16 | NYU Steinhardt School; NYU Center for Data Science; New York University; Arthur L. Carter Journalism Institute of New York University |  |
| OpenAI | AI developer | makes the GPT models | 5 | 5 | 2019-06-13 | 2026-01-14 | Open AI; OpenAI | openai |
| R Street Institute | think tank or nonprofit | research group | 5 | 5 | 2024-03-21 | 2025-09-18 | R Street Institute |  |
| Department of Energy | federal agency | federal department | 5 | 4 | 2023-05-10 | 2025-12-18 | U.S. Department of Energy; Department of Energy, Office of Critical and Emerging Technology, on behalf of Office of the Undersecretary for Science |  |
| BSA, The Software Alliance | trade association | group of software companies | 4 | 4 | 2021-10-13 | 2023-12-06 | BSA – The Software Alliance; BSA \| The Software Alliance | client-110754 |
| Center for Democracy & Technology | think tank or nonprofit | advocacy group on technology | 4 | 4 | 2023-03-08 | 2026-01-14 | Center for Democracy and Technology; Center for Democracy & Technology; Security and Surveillance Project, The Center for Democracy and Technology |  |
| Foundation for American Innovation | think tank or nonprofit | research group | 4 | 4 | 2023-06-13 | 2025-11-20 | Foundation for American Innovation | fai |
| Nasdaq | other company | stock exchange company | 4 | 4 | 2019-12-06 | 2025-12-10 | Nasdaq Stock Market; NASDAQ; Nasdaq |  |
| National Science Foundation | federal agency | federal agency | 4 | 4 | 2019-09-24 | 2025-12-18 | National Science Foundation; U.S. National Science Foundation |  |
| Palo Alto Networks | other company | computer security company | 4 | 4 | 2023-11-14 | 2026-12-02 | Palo Alto Networks; Unit 42, Palo Alto Networks | client-199618 |
| RAND Corporation | think tank or nonprofit | research group | 4 | 4 | 2023-03-08 | 2025-03-25 | RAND Corporation; RAND Corporation and Commissioner, National Security Commission on Artificial Intelligence; RAND Global and Emerging Risks | rand |
| Special Competitive Studies Project | think tank or nonprofit | nonprofit founded by Eric Schmidt | 4 | 4 | 2023-03-08 | 2025-06-05 | Special Competitive Studies Project |  |
| University of California, Berkeley | university | university | 4 | 4 | 2023-07-25 | 2024-11-19 | The University of California, Berkeley; UC Berkeley School of Law; University of California – Berkeley; University of California Berkeley, Electrical Engineering and Computer Science, School of Information |  |
| University of Pennsylvania | university | university | 4 | 4 | 2020-02-12 | 2026-08-04 | The University of Pennsylvania; University of Pennsylvania; University of Pennsylvania Law School; The Wharton School at the University of Pennsylvania |  |
| Department of Veterans Affairs | federal agency | federal department | 9 | 3 | 2024-01-29 | 2025-09-15 | U.S. Department of Veterans Affairs, on behalf of Office of Information & Technology; U.S. Department of Veterans Affairs, on behalf of Veterans Health Administration; U.S. Department of Veterans Affairs, on behalf of Office of Information and Technology; Office of Information & Technology, U.S. Department of Veterans Affairs; Veteran Health Administration, U.S. Department of Veterans Affairs |  |
| Accenture | other company | consulting company | 3 | 3 | 2019-09-12 | 2026-03-04 | Accenture Security; Accenture | accenture |
| Advocates for Highway and Auto Safety | think tank or nonprofit | safety advocacy group | 3 | 3 | 2020-02-11 | 2023-09-13 | Advocates for Highway and Auto Safety; Advocates for Highways and Auto Safety |  |
| Alliance for Automotive Innovation | trade association | group of car makers | 3 | 3 | 2020-02-11 | 2023-07-26 | Alliance for Automotive Innovation; Alliance For Automotive Innovation |  |
| American Civil Liberties Union | think tank or nonprofit | civil liberties group | 3 | 3 | 2023-05-16 | 2026-09-23 | American Civil Liberties Union of Idaho Foundation; National Political Advocacy Division; ACLU | client-102662 |
| Autonomous Vehicle Industry Association | trade association | group of self-driving companies | 3 | 3 | 2022-02-02 | 2026-02-04 | Autonomous Vehicle Industry Association |  |
| Consumer Technology Association | trade association | group of electronics companies | 3 | 3 | 2020-02-11 | 2025-09-17 | Consumer Technology Association |  |
| Georgetown University | university | university | 3 | 3 | 2019-06-25 | 2026-09-30 | Senior Faculty Fellow, Center for Security and Emerging Technology, Mortara Center; Georgetown University Law Center |  |
| National Fair Housing Alliance | think tank or nonprofit | civil rights group | 3 | 3 | 2021-05-07 | 2024-07-23 | National Fair Housing Alliance |  |
| Nvidia | chip company | designs AI chips | 3 | 3 | 2023-09-12 | 2026-12-03 | NVIDIA Corporation; NVIDIA | nvidia |
| U.S. Chamber of Commerce | trade association | group of businesses | 3 | 3 | 2022-09-29 | 2026-07-14 | U.S. Chamber of Commerce | client-146969 |
| University of California, Los Angeles | university | university | 3 | 3 | 2023-06-07 | 2026-12-01 | Founder and Faculty Co-Director, UCLA Institute for Technology, Law, and Policy; University of California, Los Angeles; niversity of California at Los Angeles |  |
| Vanderbilt University | university | university | 3 | 3 | 2025-06-04 | 2026-07-30 | Vanderbilt Policy Accelerator, Vanderbilt University; Vanderbilt University |  |
| White House Office of Science and Technology Policy | federal agency | White House office | 3 | 3 | 2023-09-14 | 2026-01-14 | White House Office of Science and Technology Policy; Office of Science and Technology Policy, Assistant to the President for Science and Technology, The White House |  |
| National Security Commission on Artificial Intelligence | federal agency | temporary federal commission | 8 | 2 | 2020-09-17 | 2021-03-12 | National Security Commission on Artificial Intelligence |  |
| American Bankers Association | trade association | group of banks | 2 | 2 | 2019-10-18 | 2026-07-29 | American Bankers Association |  |
| American Psychological Association | think tank or nonprofit | professional body for psychologists | 2 | 2 | 2025-09-03 | 2025-09-16 | American Psychological Association; The American Psychological Association |  |
| Aurora Innovation | other company | self-driving truck company | 2 | 2 | 2022-02-02 | 2023-09-13 | Aurora; Aurora Innovation, Inc. |  |
| Better Identity Coalition | trade association | group of companies working on digital identity | 2 | 2 | 2019-09-12 | 2021-07-16 | Better Identity Coalition |  |
| Boston Dynamics | other company | robot maker | 2 | 2 | 2026-03-17 | 2026-12-09 | Boston Dynamics |  |
| Cato Institute | think tank or nonprofit | research group | 2 | 2 | 2019-06-25 | 2024-03-21 | Cato Institute |  |
| Columbia University | university | university | 2 | 2 | 2024-06-04 | 2025-04-09 | Climate School, Columbia University; Center on Global Energy Policy, Columbia University |  |
| Competitive Enterprise Institute | think tank or nonprofit | research group | 2 | 2 | 2025-04-02 | 2026-02-24 | Competitive Enterprise Institute |  |
| Consumer Reports | think tank or nonprofit | consumer nonprofit | 2 | 2 | 2024-11-19 | 2025-05-21 | Consumer Reports |  |
| Council on Foreign Relations | think tank or nonprofit | research group | 2 | 2 | 2025-11-20 | 2026-03-17 | Council on Foreign Relations | cfr |
| CrowdStrike | other company | computer security company | 2 | 2 | 2023-10-19 | 2026-12-10 | CrowdStrike; CrowdStrike Holdings, Inc. |  |
| Dragos | other company | industrial security company | 2 | 2 | 2026-09-30 | 2026-12-10 | Dragos; Dragos, Inc. |  |
| Electric Power Research Institute | think tank or nonprofit | nonprofit energy research group | 2 | 2 | 2023-10-19 | 2025-06-12 | Electric Power Research Institute; Electric Power Research Institute (EPRI) |  |
| FinRegLab | think tank or nonprofit | nonprofit research group | 2 | 2 | 2021-05-07 | 2023-09-20 | FinRegLab; FinRegLab, U.S. Department of the Treasury |  |
| Gattaca Horizons | other company | advisory firm | 2 | 2 | 2023-09-20 | 2025-09-18 | Gattaca Horizons, LLC, Georgetown University, Commodity Futures Trading Commission; Gattaca Horizons; Former Chief Innovation Officer & Director of LabCFTC |  |
| Georgia Institute of Technology | university | university | 2 | 2 | 2022-09-29 | 2024-02-06 | Georgia Institute of Technology |  |
| Ginkgo Bioworks | other company | biotechnology company | 2 | 2 | 2024-04-10 | 2025-12-17 | Ginkgo Bioworks, Inc.; Ginkgo Biosecurity, Ginkgo Bioworks |  |
| Government Publishing Office | federal agency | agency of Congress | 2 | 2 | 2024-01-24 | 2024-01-30 | U.S. Government Publishing Office |  |
| InnovateEDU | think tank or nonprofit | education nonprofit | 2 | 2 | 2025-04-01 | 2026-06-16 | InnovateEDU/EDSAFE AI Alliance; InnovateEDU and EDSAFE AI Alliance |  |
| Library of Congress | federal agency | agency of Congress | 2 | 2 | 2024-01-24 | 2024-01-30 | Library of Congress |  |
| Mercatus Center at George Mason University | university | center at George Mason University | 2 | 2 | 2026-02-03 | 2026-07-29 | Mercatus Center at George Mason University |  |
| Meta | AI developer | makes the Llama models; listed as Facebook in 2021 | 2 | 2 | 2021-04-27 | 2023-09-19 | Facebook; Meta Platforms and Silver Professor of Computer Science and Data Science, at New York University | meta |
| National Federation of the Blind | think tank or nonprofit | advocacy group for blind people | 2 | 2 | 2020-02-11 | 2023-07-26 | National Federation of the Blind |  |
| National Institute of Standards and Technology | federal agency | federal agency | 2 | 2 | 2022-09-29 | 2023-10-18 | National Institute of Standards and Technology |  |
| Oak Ridge National Laboratory | federal agency | Energy Department laboratory | 2 | 2 | 2019-06-26 | 2024-02-06 | Health Data Sciences Institute, Oak Ridge National Laboratory; Oak Ridge National Labratory |  |
| Public Citizen | think tank or nonprofit | consumer advocacy group | 2 | 2 | 2025-04-01 | 2025-12-10 | Public Citizen |  |
| Siemens | other company | industrial and software company | 2 | 2 | 2025-02-12 | 2026-03-03 | Siemens Corporation; Siemens Digital Industries Software |  |
| Siemens Healthineers | other company | medical equipment company | 2 | 2 | 2023-11-29 | 2024-02-08 | Siemens Healthineers |  |
| Software & Information Industry Association | trade association | group of software and information companies | 2 | 2 | 2024-02-02 | 2025-05-07 | Software and Information Industry Association | client-156026 |
| Truepic | other company | makes tools that verify images | 2 | 2 | 2023-11-08 | 2024-11-19 | Truepic |  |
| Tufts University | university | university | 2 | 2 | 2024-06-26 | 2025-12-02 | American Enterprise Institute; Non-Resident Senior Fellow, American Enterprise Institute, Washington, D.C. |  |
| University at Buffalo | university | university | 2 | 2 | 2019-06-13 | 2023-11-08 | SUNY Empire Innovation and Director, Artificial Intelligence Institute, University at Buffalo; State University of New York at Buffalo |  |
| University of Florida | university | university | 2 | 2 | 2025-04-01 | 2025-05-20 | University of Florida |  |
| University of Surrey | university | university | 2 | 2 | 2019-06-26 | 2023-06-07 | University of Surrey; Adjunct Assistant Professor of Medicine, UCLA |  |
| University of Texas | university | university | 2 | 2 | 2025-09-18 | 2026-01-14 | University of Texas School of Law; University of Texas Law School |  |
| University of Washington | university | university | 2 | 2 | 2023-10-18 | 2024-07-11 | University of Washington |  |
| WITNESS | think tank or nonprofit | human rights nonprofit | 2 | 2 | 2023-09-12 | 2023-11-08 | WITNESS |  |
| YouTube | other company | video platform owned by Google, listed under its own name | 2 | 2 | 2021-04-27 | 2025-05-21 | YouTube |  |
| Zillow | other company | online real estate company | 2 | 2 | 2024-07-23 | 2025-12-10 | Zillow |  |
| Department of State | federal agency | federal department | 2 | 1 | 2023-11-15 | 2023-11-15 | United States Department of State |  |
| U.S. Coast Guard | federal agency | federal service | 2 | 1 | 2023-09-19 | 2023-09-19 | United States Coast Guard |  |
| AARP | think tank or nonprofit | nonprofit for older people | 1 | 1 | 2026-12-02 | 2026-12-02 | AARP |  |
| ACT, The App Association | trade association | group of app developers | 1 | 1 | 2024-07-11 | 2024-07-11 | ACT \| The App Association |  |
| AI Futures Project | think tank or nonprofit | nonprofit that forecasts AI | 1 | 1 | 2026-09-30 | 2026-09-30 | AI Futures Project |  |
| AI Policy Network | think tank or nonprofit | AI policy advocacy group | 1 | 1 | 2025-06-25 | 2025-06-25 | The AI Policy Network | client-66471 |
| ASI Government | other company | consulting company | 1 | 1 | 2023-09-14 | 2023-09-14 | ASI Government |  |
| Adobe | other company | software company | 1 | 1 | 2023-07-12 | 2023-07-12 | Adobe Inc.; Adobe |  |
| Advanced Micro Devices (AMD) | chip company | designs processors and AI chips | 1 | 1 | 2025-05-08 | 2025-05-08 | Advanced Micro Devices (AMD) |  |
| Advancing American Freedom | think tank or nonprofit | advocacy group | 1 | 1 | 2026-04-15 | 2026-04-15 | Advancing American Freedom |  |
| Agility Robotics | other company | robot maker | 1 | 1 | 2026-03-03 | 2026-03-03 | Agility Robotics |  |
| Akin Gump Strauss Hauer & Feld | law firm | law firm | 1 | 1 | 2025-11-20 | 2025-11-20 | Akin Gump Strauss Hauer & Feld LLP |  |
| Algorithmic Justice League | think tank or nonprofit | advocacy group on AI | 1 | 1 | 2019-06-26 | 2019-06-26 | Algorithmic Justice League |  |
| Alliance for American Manufacturing | think tank or nonprofit | nonprofit of steel makers and the steelworkers union | 1 | 1 | 2024-06-26 | 2024-06-26 | Alliance for American Manufacturing |  |
| Alliance for Digital Innovation | trade association | group of technology companies | 1 | 1 | 2023-12-06 | 2023-12-06 | Alliance for Digital Innovation |  |
| AllyVets | not classified | the record does not say what it is | 1 | 1 | 2026-12-01 | 2026-12-01 | AllyVets |  |
| American Association for Justice | think tank or nonprofit | professional body for trial lawyers | 1 | 1 | 2020-02-11 | 2020-02-11 | American Association for Justice |  |
| American Association of Colleges for Teacher Education | think tank or nonprofit | professional body for teacher colleges | 1 | 1 | 2026-02-24 | 2026-02-24 | on behalf of the American Association of Colleges of Teacher Education - AACTE |  |
| American Compass | think tank or nonprofit | research group | 1 | 1 | 2026-01-14 | 2026-01-14 | American Compass |  |
| American Economic Liberties Project | think tank or nonprofit | advocacy group on competition | 1 | 1 | 2026-08-04 | 2026-08-04 | American Economic Liberties Project |  |
| American Institute for Behavioral Research and Technology | think tank or nonprofit | nonprofit research group | 1 | 1 | 2023-12-13 | 2023-12-13 | American Institute for Behavioral Research and Technology |  |
| American Maritime Officers | other | labor union | 1 | 1 | 2023-09-19 | 2023-09-19 | American Maritime Officers |  |
| American Trucking Associations | trade association | group of trucking companies | 1 | 1 | 2023-09-13 | 2023-09-13 | American Trucking Associations |  |
| Americans for Responsible Innovation | think tank or nonprofit | AI policy advocacy group | 1 | 1 | 2026-12-02 | 2026-12-02 | Americans for Responsible Innovation | ari |
| Aon | other company | insurance broker | 1 | 1 | 2025-07-30 | 2025-07-30 | Aon |  |
| Apollo Research | AI testing or safety group | tests AI models | 1 | 1 | 2026-09-30 | 2026-09-30 | Apollo Research | apollo |
| Argonne National Laboratory | federal agency | Energy Department laboratory | 1 | 1 | 2023-09-07 | 2023-09-07 | Argonne National Laboratory |  |
| Arizona Corporation Commission | state or local government | state utility regulator | 1 | 1 | 2026-04-29 | 2026-04-29 | Arizona Corporation Commission |  |
| Armadin | other company | computer security company | 1 | 1 | 2026-12-10 | 2026-12-10 | Armadin, Inc. |  |
| Association for Uncrewed Vehicle Systems International (AUVSI) | trade association | group for makers and users of uncrewed vehicles | 1 | 1 | 2026-03-17 | 2026-03-17 | Association for Uncrewed Vehicle Systems International (AUVSI) |  |
| Atlantic Council | think tank or nonprofit | research group | 1 | 1 | 2021-12-09 | 2021-12-09 | Digital Forensic Research Lab, Atlantic Council |  |
| Augusta University | university | university | 1 | 1 | 2026-07-24 | 2026-07-24 | Augusta University |  |
| Autodesk | other company | design software company | 1 | 1 | 2025-02-12 | 2025-02-12 | Autodesk |  |
| Axia Advisory | other company | advisory firm | 1 | 1 | 2025-10-09 | 2025-10-09 | Axia Advisory |  |
| BBB of Southern Colorado | think tank or nonprofit | Better Business Bureau nonprofit | 1 | 1 | 2026-07-29 | 2026-07-29 | BBB of Southern Colorado |  |
| Baker McKenzie | law firm | law firm | 1 | 1 | 2023-10-31 | 2023-10-31 | Co-Chairman of the AI Subcommittee for the American Bar Association |  |
| Bank for International Settlements | other | international bank for central banks | 1 | 1 | 2021-10-13 | 2021-10-13 | Bank for International Settlements |  |
| Bentley University | university | university | 1 | 1 | 2023-11-16 | 2023-11-16 | Bentley University |  |
| Beth Israel Deaconess Medical Center | think tank or nonprofit | nonprofit hospital | 1 | 1 | 2025-11-18 | 2025-11-18 | Beth Israel Deaconess Medical Center and Associate Professor of Psychiatry, Harvard Medical |  |
| Bipartisan Policy Center | think tank or nonprofit | research group | 1 | 1 | 2023-11-16 | 2023-11-16 | Bipartisan Policy Center |  |
| Black Forest Labs | AI developer | makes image models | 1 | 1 | 2026-12-10 | 2026-12-10 | Black Forest Labs, Inc. |  |
| Black Tech Street | think tank or nonprofit | nonprofit | 1 | 1 | 2023-10-31 | 2023-10-31 | Black Tech Street |  |
| Boies Schiller Flexner | law firm | law firm | 1 | 1 | 2025-07-16 | 2025-07-16 | Boies Schiller Flexner LLP |  |
| BoodleBox | other company | sells AI tools to schools | 1 | 1 | 2026-07-14 | 2026-07-14 | BoodleBox |  |
| Boston Children's Hospital | think tank or nonprofit | nonprofit hospital | 1 | 1 | 2023-11-08 | 2023-11-08 | Computational Health Informatics Program, Boston Children’s Hospital |  |
| Boston College | university | university | 1 | 1 | 2025-10-09 | 2025-10-09 | Boston College |  |
| Boston University | university | university | 1 | 1 | 2023-09-12 | 2023-09-12 | Fellow, Cordell Institute for Policy in Medicine & Law, Washington University in St. Louis |  |
| Brown University | university | university | 1 | 1 | 2023-03-08 | 2023-03-08 | Brown University |  |
| C3 AI | other company | business software company | 1 | 1 | 2023-10-19 | 2023-10-19 | C3 AI |  |
| CFA Institute | think tank or nonprofit | professional body for investment analysts | 1 | 1 | 2019-12-06 | 2019-12-06 | Chartered Financial Analyst Institute |  |
| CHRO Association | trade association | group of company personnel chiefs | 1 | 1 | 2026-04-15 | 2026-04-15 | CHRO Association |  |
| CVKey Project | think tank or nonprofit | nonprofit | 1 | 1 | 2020-07-08 | 2020-07-08 | CVKey Project |  |
| California Initiative for Technology and Democracy | think tank or nonprofit | project of California Common Cause | 1 | 1 | 2024-09-17 | 2024-09-17 | Chancellor’s Public Scholar, UC Berkeley |  |
| Campaign Legal Center | think tank or nonprofit | nonprofit on election law | 1 | 1 | 2023-09-27 | 2023-09-27 | Founder and President of Campaign Legal Center |  |
| CarePredict | other company | elder care technology company | 1 | 1 | 2026-12-02 | 2026-12-02 | CarePredict |  |
| CareYaya Health Technologies | other company | caregiving company | 1 | 1 | 2026-12-02 | 2026-12-02 | CareYaya Health Technologies |  |
| CareerWise | think tank or nonprofit | apprenticeship nonprofit | 1 | 1 | 2026-03-04 | 2026-03-04 | CareerWise |  |
| Center for AI and Digital Policy | think tank or nonprofit | research group on AI | 1 | 1 | 2023-03-08 | 2023-03-08 | Center for AI and Digital Policy |  |
| Center for Growth and Opportunity at Utah State University | university | center at Utah State University | 1 | 1 | 2023-09-27 | 2023-09-27 | Center for Growth and Opportunity at Utah State University |  |
| Center for Humane Technology | think tank or nonprofit | nonprofit | 1 | 1 | 2021-04-27 | 2021-04-27 | Center for Humane Technology |  |
| Center for Information Policy Leadership | think tank or nonprofit | policy group housed at a law firm | 1 | 1 | 2025-09-18 | 2025-09-18 | Center for Information Policy Leadership |  |
| Center for Strategic and Budgetary Assessments | think tank or nonprofit | research group | 1 | 1 | 2025-06-25 | 2025-06-25 | Center for Strategic and Budgetary Assessments |  |
| Cisco | other company | network equipment company | 1 | 1 | 2026-07-30 | 2026-07-30 | Cisco |  |
| City University of New York | university | university | 1 | 1 | 2024-01-10 | 2024-01-10 | CUNY Graduate School of Journalism |  |
| City of Houston | state or local government | city government | 1 | 1 | 2022-02-02 | 2022-02-02 | Houston, TX, on behalf of National League of Cities |  |
| Claremont Institute | think tank or nonprofit | research group | 1 | 1 | 2021-12-09 | 2021-12-09 | The Claremont Institute |  |
| Clover Health | other company | health insurance company | 1 | 1 | 2025-09-03 | 2025-09-03 | Clover Health |  |
| Cogitativo | other company | health data company | 1 | 1 | 2024-02-15 | 2024-02-15 | Cogitativo |  |
| Cohere | AI developer | makes language models | 1 | 1 | 2025-03-25 | 2025-03-25 | Cohere |  |
| Common Sense Media | think tank or nonprofit | nonprofit on children and media | 1 | 1 | 2025-09-16 | 2025-09-16 | Common Sense Media |  |
| Communications Workers of America Local 3204 | other | labor union | 1 | 1 | 2026-07-24 | 2026-07-24 | Communications Workers of America, Local 3204 |  |
| Computer & Communications Industry Association | trade association | group of technology companies | 1 | 1 | 2024-04-10 | 2024-04-10 | Computer and Communications Industry Association |  |
| Condé Nast | other company | magazine publisher | 1 | 1 | 2024-01-10 | 2024-01-10 | Condé Nast |  |
| Congressional Research Service | federal agency | agency of Congress | 1 | 1 | 2026-06-25 | 2026-06-25 | Congressional Research Service |  |
| Constellation Energy | other company | power company | 1 | 1 | 2025-06-12 | 2025-06-12 | Constellation Energy |  |
| Consumer Federation of America | think tank or nonprofit | consumer advocacy group | 1 | 1 | 2026-07-29 | 2026-07-29 | Consumer Federation of America |  |
| CoreWeave | other company | rents computing power for AI | 1 | 1 | 2025-05-08 | 2025-05-08 | CoreWeave |  |
| Cornell University | university | university | 1 | 1 | 2019-12-06 | 2019-12-06 | True Positive Technologies |  |
| Corridor Security | other company | software security company | 1 | 1 | 2026-06-04 | 2026-06-04 | Corridor Security Inc. |  |
| Corteva Agriscience | other company | seed and farm chemical company | 1 | 1 | 2025-05-20 | 2025-05-20 | Corteva Agriscience LLC |  |
| Council of the Inspectors General on Integrity and Efficiency | federal agency | federal council of inspectors general | 1 | 1 | 2025-04-09 | 2025-04-09 | Council of the Inspectors General on Integrity and Efficiency |  |
| Cranium AI | other company | sells security tools for AI | 1 | 1 | 2025-06-12 | 2025-06-12 | Cranium AI, Inc. |  |
| Credo AI | other company | sells AI governance software | 1 | 1 | 2022-09-29 | 2022-09-29 | Credo AI |  |
| Crowell & Moring | law firm | law firm | 1 | 1 | 2026-07-29 | 2026-07-29 | Crowell & Moring LLP |  |
| CuraPatient | other company | health software company | 1 | 1 | 2024-02-15 | 2024-02-15 | CuraPatient |  |
| Dakota State University | university | university | 1 | 1 | 2023-11-14 | 2023-11-14 | Dakota State University |  |
| Data Center Coalition | trade association | group of data center companies | 1 | 1 | 2025-04-01 | 2025-04-01 | Data Center Coalition |  |
| DeepMedia | other company | deepfake detection company | 1 | 1 | 2024-04-16 | 2024-04-16 | DeepMedia |  |
| DeepSig | other company | wireless software company | 1 | 1 | 2025-06-04 | 2025-06-04 | DeepSig, Inc. |  |
| Deere & Company | other company | farm machinery maker | 1 | 1 | 2023-11-14 | 2023-11-14 | Deere & Company |  |
| Delaware Department of Education | state or local government | state agency | 1 | 1 | 2026-06-16 | 2026-06-16 | Delaware Department of Education |  |
| Department of Health and Human Services | federal agency | federal department | 1 | 1 | 2023-12-13 | 2023-12-13 | Health and Human Services |  |
| Department of Homeland Security | federal agency | federal department | 1 | 1 | 2023-09-14 | 2023-09-14 | Department of Homeland Security |  |
| Department of Transportation | federal agency | federal department | 1 | 1 | 2019-11-20 | 2019-11-20 | Department of Transportation |  |
| Duke Energy | other company | power company | 1 | 1 | 2026-04-29 | 2026-04-29 | Duke Energy |  |
| Dynamo AI | other company | sells AI security and compliance tools | 1 | 1 | 2025-09-18 | 2025-09-18 | Dynamo AI |  |
| Edison Electric Institute | trade association | group of electric companies | 1 | 1 | 2024-06-04 | 2024-06-04 | Edison Electric Institute |  |
| Electricity Customer Alliance | trade association | group of electricity customers and companies | 1 | 1 | 2024-06-04 | 2024-06-04 | Electricity Customer Alliance |  |
| Electronic Frontier Foundation | think tank or nonprofit | digital rights group | 1 | 1 | 2026-06-04 | 2026-06-04 | Electronic Frontier Foundation |  |
| Emerson Collective | not classified | investment and giving organization | 1 | 1 | 2023-10-18 | 2023-10-18 | Emerson Collective |  |
| Emory University | university | university | 1 | 1 | 2023-07-12 | 2023-07-12 | Emory University School of Law |  |
| EmployIndy | think tank or nonprofit | workforce nonprofit | 1 | 1 | 2026-07-29 | 2026-07-29 | EmployIndy |  |
| EqualAI | think tank or nonprofit | nonprofit | 1 | 1 | 2021-10-13 | 2021-10-13 | EqualAI |  |
| FIS Global | other company | financial technology company | 1 | 1 | 2024-07-23 | 2024-07-23 | FIS Global |  |
| FairPlay AI | other company | lending software company | 1 | 1 | 2021-05-07 | 2021-05-07 | FairPlay AI |  |
| Financial Conduct Authority | other | financial regulator of the United Kingdom | 1 | 1 | 2022-05-13 | 2022-05-13 | Financial Conduct Authority (FCA) United Kingdom |  |
| Fisher Phillips | law firm | law firm | 1 | 1 | 2026-02-03 | 2026-02-03 | Fisher Phillips |  |
| Florida State University | university | university | 1 | 1 | 2026-06-03 | 2026-06-03 | Florida State University |  |
| Fordham University | university | university | 1 | 1 | 2026-12-10 | 2026-12-10 | Fordham School of Law |  |
| Foreign Policy Research Institute | think tank or nonprofit | research group | 1 | 1 | 2019-06-13 | 2019-06-13 | Foreign Policy Research Institute and Alliance for Securing Democracy, German Marshall Fund |  |
| Free Press | think tank or nonprofit | media advocacy group | 1 | 1 | 2021-12-09 | 2021-12-09 | Free Press |  |
| Frontier Model Forum | trade association | group founded by AI developers | 1 | 1 | 2026-06-04 | 2026-06-04 | Frontier Model Forum |  |
| GET Group North America | other company | identity document company | 1 | 1 | 2021-07-16 | 2021-07-16 | GET Group North America |  |
| Gecko Robotics | other company | inspection robot company | 1 | 1 | 2024-05-22 | 2024-05-22 | Gecko Robotics |  |
| General Catalyst | other company | investment firm | 1 | 1 | 2025-05-21 | 2025-05-21 | General Catalyst |  |
| General Medicine | other company | health care company | 1 | 1 | 2025-09-03 | 2025-09-03 | General Medicine |  |
| Generate: Biomedicines | other company | biotechnology company | 1 | 1 | 2026-12-01 | 2026-12-01 | Generate: Biomedicines |  |
| George Mason University | university | university | 1 | 1 | 2024-04-10 | 2024-04-10 | Antonin Scalia Law School, George Mason University |  |
| Great Lakes Credit Union | other company | member-owned lender | 1 | 1 | 2024-07-23 | 2024-07-23 | Great Lakes Credit Union |  |
| Greater Wisconsin Agency on Aging Resources | think tank or nonprofit | nonprofit agency on aging | 1 | 1 | 2023-11-08 | 2023-11-08 | Greater Wisconsin Agency on Aging Resources |  |
| Groundwork Collaborative | think tank or nonprofit | economic policy group | 1 | 1 | 2026-08-04 | 2026-08-04 | Groundwork Collaborative |  |
| HCA Healthcare | other company | hospital company | 1 | 1 | 2023-11-29 | 2023-11-29 | HCA Healthcare |  |
| Health AI Partnership | not classified | group of health systems, legal form not settled | 1 | 1 | 2024-02-08 | 2024-02-08 | Health AI Partnership |  |
| Hewlett Packard Enterprise | other company | computer maker | 1 | 1 | 2023-09-07 | 2023-09-07 | Hewlett Packard Enterprise |  |
| Hitachi Vantara | other company | data storage company | 1 | 1 | 2023-12-12 | 2023-12-12 | Hitachi Vantara |  |
| House Chief Administrative Officer | federal agency | office of the House | 1 | 1 | 2024-01-30 | 2024-01-30 | House of Representatives |  |
| Hudson Institute | think tank or nonprofit | research group | 1 | 1 | 2026-06-11 | 2026-06-11 | Hudson Institute | hudson |
| Hugging Face | AI developer | hosts and releases open AI models | 1 | 1 | 2023-06-22 | 2023-06-22 | Hugging Face | huggingface |
| ILO Group | other company | education consulting company | 1 | 1 | 2025-04-01 | 2025-04-01 | ILO Group |  |
| INCOMPAS | trade association | group of communications companies | 1 | 1 | 2025-06-04 | 2025-06-04 | INCOMPAS |  |
| Indiana Business Research Center | university | research center at Indiana University | 1 | 1 | 2026-07-29 | 2026-07-29 | Indiana Business Research Center |  |
| Information Technology & Innovation Foundation | think tank or nonprofit | research group | 1 | 1 | 2025-04-02 | 2025-04-02 | Information Technology & Innovation Foundation |  |
| Inpher | other company | data security company | 1 | 1 | 2019-10-18 | 2019-10-18 | Inpher |  |
| Institute for Justice | think tank or nonprofit | public interest law nonprofit | 1 | 1 | 2026-09-23 | 2026-09-23 | Institute for Justice |  |
| Institute for Progress | think tank or nonprofit | research group | 1 | 1 | 2023-10-18 | 2023-10-18 | Institute for Progress | ifp |
| Institute for Security and Technology | think tank or nonprofit | research group | 1 | 1 | 2026-12-02 | 2026-12-02 | Institute for Security and Technology |  |
| Intel | chip company | designs and makes processors | 1 | 1 | 2026-04-15 | 2026-04-15 | Intel |  |
| Internet Association | trade association | group of internet companies | 1 | 1 | 2019-10-18 | 2019-10-18 | Internet Association |  |
| Invictus International Consulting | other company | security consulting company | 1 | 1 | 2025-05-07 | 2025-05-07 | Invictus International Consulting, LLC |  |
| Iowa Department of Transportation | state or local government | state agency | 1 | 1 | 2022-02-02 | 2022-02-02 | Iowa Department of Transportation, on behalf of American Association of State Highway and Transportation Officials |  |
| Ivy Tech Community College | university | community college | 1 | 1 | 2019-09-24 | 2019-09-24 | Ivy Tech Community College |  |
| Janzen Schroeder Agricultural Law | law firm | law firm | 1 | 1 | 2023-11-14 | 2023-11-14 | Janzen Schroeder Agricultural Law LLC; Administrator, Ag Data Transparent Organization |  |
| KLA | chip company | makes equipment used in chip factories | 1 | 1 | 2022-03-28 | 2022-03-28 | KLA |  |
| Kapor Center | think tank or nonprofit | nonprofit | 1 | 1 | 2026-07-14 | 2026-07-14 | Kapor Center |  |
| Large Public Power Council | trade association | group of public power systems | 1 | 1 | 2026-04-29 | 2026-04-29 | Large Public Power Council |  |
| Latham & Watkins | law firm | law firm | 1 | 1 | 2023-05-17 | 2023-05-17 | Latham & Watkins LLP |  |
| Lawyers' Committee for Civil Rights Under Law | think tank or nonprofit | civil rights group | 1 | 1 | 2023-12-13 | 2023-12-13 | Lawyers’ Committee for Civil Rights Under Law |  |
| LinkedIn | other company | professional network owned by Microsoft, listed under its own name | 1 | 1 | 2024-09-25 | 2024-09-25 | Linked In |  |
| Littler Mendelson | law firm | law firm | 1 | 1 | 2026-02-03 | 2026-02-03 | Littler Mendelson P.C. |  |
| Lux Capital | other company | investment firm | 1 | 1 | 2023-06-22 | 2023-06-22 | Lux Capital |  |
| METR | AI testing or safety group | tests AI models | 1 | 1 | 2026-09-30 | 2026-09-30 | Model Evaluation and Threat Research (METR) | metr |
| MICHauto | trade association | Michigan car industry group | 1 | 1 | 2022-03-28 | 2022-03-28 | MICHauto |  |
| MagicSchool AI | other company | sells AI tools to schools | 1 | 1 | 2026-01-14 | 2026-01-14 | MagicSchool AI |  |
| ManpowerGroup | other company | staffing company | 1 | 1 | 2019-09-24 | 2019-09-24 | ManpowerGroup |  |
| Manus Bio | other company | biotechnology company | 1 | 1 | 2026-07-24 | 2026-07-24 | Manus Bio |  |
| Mason Contractors Association of America | trade association | group of masonry contractors | 1 | 1 | 2026-02-11 | 2026-02-11 | Mason Contractors Association of America |  |
| McAfee | other company | computer security company | 1 | 1 | 2019-10-18 | 2019-10-18 | McAfee |  |
| McGraw Hill | other company | education publisher | 1 | 1 | 2026-06-03 | 2026-06-03 | McGraw Hill |  |
| Merz Apothecary | other company | retail pharmacy | 1 | 1 | 2026-07-14 | 2026-07-14 | Merz Apothecary |  |
| Miami Police Department | state or local government | city police | 1 | 1 | 2024-01-24 | 2024-01-24 | Miami Police Department |  |
| Michigan State University | university | university | 1 | 1 | 2025-09-15 | 2025-09-15 | Michigan State University |  |
| Micron Technology | chip company | makes memory chips | 1 | 1 | 2025-04-09 | 2025-04-09 | Micron Technology |  |
| Mila, Quebec AI Institute | think tank or nonprofit | AI research institute | 1 | 1 | 2023-07-25 | 2023-07-25 | Mila – Québec AI Institute; Professor in the Department of Computer Science and Operations Research at Université de Montréal |  |
| Modern Markets Initiative | trade association | group of trading firms | 1 | 1 | 2019-12-06 | 2019-12-06 | Modern Markets Initiative |  |
| Montana Division of Banking and Financial Institutions | state or local government | state agency | 1 | 1 | 2022-05-13 | 2022-05-13 | Division of Banking and Financial Institutions, State of Montana; Conference of State Bank Supervisors (CSBS) |  |
| Moveworks | other company | workplace software company | 1 | 1 | 2025-06-05 | 2025-06-05 | Moveworks |  |
| Mozilla | other company | web browser company | 1 | 1 | 2024-07-11 | 2024-07-11 | Mozilla |  |
| Muse Energy | other company | energy company | 1 | 1 | 2026-04-29 | 2026-04-29 | Muse Energy |  |
| National Academies | think tank or nonprofit | science advisers to the government | 1 | 1 | 2023-09-19 | 2023-09-19 | National Academy of Sciences Report |  |
| National Aeronautics and Space Administration | federal agency | federal agency | 1 | 1 | 2025-12-18 | 2025-12-18 | National Aeronautics and Space Administration |  |
| National Artificial Intelligence Association | trade association | group of AI businesses | 1 | 1 | 2025-09-15 | 2025-09-15 | National Artificial Intelligence Association |  |
| National Association of Broadcasters | trade association | group of radio and television stations | 1 | 1 | 2024-01-10 | 2024-01-10 | National Association of Broadcasters |  |
| National Association of Wholesaler-Distributors | trade association | group of wholesale companies | 1 | 1 | 2026-02-11 | 2026-02-11 | National Association of Wholesaler-Distributors | client-134269 |
| National Center for Energy Analytics | think tank or nonprofit | research group | 1 | 1 | 2025-04-01 | 2025-04-01 | National Center for Energy Analytics |  |
| National Center for Missing & Exploited Children | think tank or nonprofit | child protection nonprofit | 1 | 1 | 2024-03-12 | 2024-03-12 | National Center for Missing & Exploited Children (NCMEC) |  |
| National Center on Sexual Exploitation | think tank or nonprofit | advocacy group | 1 | 1 | 2025-05-21 | 2025-05-21 | National Center on Sexual Exploitation (NCOSE) |  |
| National Council on Aging | think tank or nonprofit | nonprofit for older people | 1 | 1 | 2026-12-02 | 2026-12-02 | National Council on Aging |  |
| National Credit Union Administration | federal agency | federal credit union regulator | 1 | 1 | 2022-05-13 | 2022-05-13 | National Credit Union Administration (NCUA) |  |
| National Highway Traffic Safety Administration | federal agency | federal agency | 1 | 1 | 2019-11-20 | 2019-11-20 | National Highway Traffic Safety Administration |  |
| National Institutes of Health | federal agency | federal agency | 1 | 1 | 2025-12-18 | 2025-12-18 | U.S. National Institute of Health |  |
| National Transportation Safety Board | federal agency | federal agency | 1 | 1 | 2019-11-20 | 2019-11-20 | National Transportation Safety Board |  |
| Nebraska Public Service Commission | state or local government | state utility regulator | 1 | 1 | 2026-07-30 | 2026-07-30 | Nebraska Public Service Commission |  |
| NetChoice | trade association | group of internet companies | 1 | 1 | 2024-03-12 | 2024-03-12 | NetChoice |  |
| New England Law | university | law school | 1 | 1 | 2025-07-16 | 2025-07-16 | New England Law School |  |
| News Media Alliance | trade association | group of news publishers | 1 | 1 | 2024-01-10 | 2024-01-10 | News Media Alliance |  |
| Novartis | other company | drug maker | 1 | 1 | 2023-06-07 | 2023-06-07 | Novartis |  |
| Oakland University | university | university | 1 | 1 | 2024-02-06 | 2024-02-06 | Oakland University |  |
| Office of the Comptroller of the Currency | federal agency | federal bank regulator | 1 | 1 | 2022-05-13 | 2022-05-13 | Office of the Comptroller of the Currency (OCC) |  |
| Ogletree Deakins | law firm | law firm | 1 | 1 | 2026-04-15 | 2026-04-15 | Ogletree Deakins |  |
| Ohio State University | university | university | 1 | 1 | 2024-06-04 | 2024-06-04 | The Ohio State University |  |
| Oklo | other company | nuclear reactor company | 1 | 1 | 2025-06-12 | 2025-06-12 | Oklo |  |
| Operational Technology Cybersecurity Coalition | trade association | group of security companies | 1 | 1 | 2026-12-10 | 2026-12-10 | Operational Technology Cybersecurity Coalition |  |
| Opportunity@Work | think tank or nonprofit | workforce nonprofit | 1 | 1 | 2026-07-29 | 2026-07-29 | Opportunity@Work |  |
| Overwatch Data | other company | data and threat intelligence company | 1 | 1 | 2025-07-16 | 2025-07-16 | Overwatch Data |  |
| PLUS Coalition | think tank or nonprofit | nonprofit on image licensing | 1 | 1 | 2023-05-17 | 2023-05-17 | PLUS Coalition |  |
| Palantir | other company | data software company | 1 | 1 | 2023-04-19 | 2023-04-19 | Palantir |  |
| Pamir Consulting | other company | consulting company | 1 | 1 | 2025-12-02 | 2025-12-02 | Pamir Consulting, LLC |  |
| PathCheck Foundation | think tank or nonprofit | nonprofit | 1 | 1 | 2020-07-08 | 2020-07-08 | PathCheck Foundation |  |
| Pearl Public School District | state or local government | public school district | 1 | 1 | 2025-04-01 | 2025-04-01 | Pearl Public School District |  |
| Pinal County Sheriff's Office | state or local government | county sheriff | 1 | 1 | 2026-09-23 | 2026-09-23 | Pinal County Sheriff’s Office |  |
| Protect AI | other company | sells security tools for AI | 1 | 1 | 2023-12-12 | 2023-12-12 | Protect AI |  |
| Public | not classified | news publication, legal form not settled | 1 | 1 | 2023-09-14 | 2023-09-14 | Public |  |
| QuantHub | other company | training software company | 1 | 1 | 2026-06-16 | 2026-06-16 | QuantHub |  |
| Quantum Xchange | other company | encryption company | 1 | 1 | 2025-12-17 | 2025-12-17 | Quantum Xchange |  |
| RT Farms | other company | farm business | 1 | 1 | 2026-07-24 | 2026-07-24 | RT Farms, Inc. |  |
| Rad AI | other company | radiology software company | 1 | 1 | 2026-03-03 | 2026-03-03 | Rad AI |  |
| Reality Defender | other company | deepfake detection company | 1 | 1 | 2024-04-16 | 2024-04-16 | Reality Defender |  |
| Recording Academy | think tank or nonprofit | professional body for musicians | 1 | 1 | 2024-02-02 | 2024-02-02 | Recording Academy |  |
| Recording Industry Association of America | trade association | group of record companies | 1 | 1 | 2025-05-21 | 2025-05-21 | Recording Industry Association of America |  |
| Relman Colfax | law firm | law firm | 1 | 1 | 2021-05-07 | 2021-05-07 | Relman Colfax PLLC |  |
| Resemble AI | other company | voice generation and detection company | 1 | 1 | 2024-04-16 | 2024-04-16 | Resemble AI |  |
| Rhodium Scientific | other company | space biology company | 1 | 1 | 2026-12-01 | 2026-12-01 | Rhodium Scientific |  |
| Ryan Health | think tank or nonprofit | nonprofit health clinics | 1 | 1 | 2024-09-25 | 2024-09-25 | Ryan Health |  |
| S2G Ventures | other company | investment firm | 1 | 1 | 2023-11-14 | 2023-11-14 | S2G Ventures |  |
| SAG-AFTRA | other | labor union | 1 | 1 | 2023-10-18 | 2023-10-18 | SAG-AFTRA |  |
| Samsara | other company | fleet software company | 1 | 1 | 2026-02-11 | 2026-02-11 | Samsara |  |
| San Francisco Municipal Transportation Agency | state or local government | city agency | 1 | 1 | 2020-02-11 | 2020-02-11 | San Francisco Municipal Transportation Agency |  |
| Sandia National Laboratories | federal agency | Energy Department laboratory | 1 | 1 | 2024-06-04 | 2024-06-04 | Sandia National Laboratory |  |
| Santa Clara University | university | university | 1 | 1 | 2025-07-16 | 2025-07-16 | Santa Clara University School of Law |  |
| Schneider Electric | other company | energy equipment company | 1 | 1 | 2023-10-19 | 2023-10-19 | Schneider Electric |  |
| Sea Machines Robotics | other company | makes autonomous boat systems | 1 | 1 | 2023-09-19 | 2023-09-19 | Sea Machines Robotics Inc. |  |
| SecureKey Technologies | other company | digital identity company | 1 | 1 | 2019-09-12 | 2019-09-12 | SecureKey Technologies |  |
| Securin | other company | computer security company | 1 | 1 | 2025-06-12 | 2025-06-12 | Securin Inc. |  |
| Seed AI | think tank or nonprofit | nonprofit | 1 | 1 | 2024-09-25 | 2024-09-25 | Seed AI |  |
| SentinelOne | other company | computer security company | 1 | 1 | 2023-12-12 | 2023-12-12 | SentinelOne |  |
| Seven Hill Ventures | other company | investment firm | 1 | 1 | 2025-12-17 | 2025-12-17 | Seven Hill Ventures |  |
| Shift5 | other company | vehicle data and security company | 1 | 1 | 2023-04-19 | 2023-04-19 | Shift5 |  |
| Shufti Pro | other company | identity checking company | 1 | 1 | 2021-07-16 | 2021-07-16 | Shufti Pro |  |
| Skydio | other company | drone maker | 1 | 1 | 2024-06-26 | 2024-06-26 | Skydio |  |
| Smithsonian Institution | federal agency | federal museum and research body | 1 | 1 | 2024-01-24 | 2024-01-24 | Smithsonian Institution |  |
| Society of Composers and Lyricists | think tank or nonprofit | professional body for film composers | 1 | 1 | 2023-05-17 | 2023-05-17 | Society of Composers and Lyricists |  |
| SolasAI | other company | sells tools that test algorithms for bias | 1 | 1 | 2024-01-31 | 2024-01-31 | SolasAI |  |
| Stability AI | AI developer | makes image and language models | 1 | 1 | 2023-07-12 | 2023-07-12 | Stability AI |  |
| State of Minnesota | state or local government | state government | 1 | 1 | 2023-09-27 | 2023-09-27 | State of Minnesota |  |
| State of New Hampshire | state or local government | state government | 1 | 1 | 2024-04-16 | 2024-04-16 | State of New Hampshire |  |
| State of New Jersey | state or local government | state government | 1 | 1 | 2024-01-10 | 2024-01-10 | and Professor of Experiential AI, Northeastern University |  |
| Stimson Center | think tank or nonprofit | research group | 1 | 1 | 2025-09-18 | 2025-09-18 | Stimson Center |  |
| TRM Labs | other company | blockchain analysis company | 1 | 1 | 2025-07-16 | 2025-07-16 | TRM Labs |  |
| Teach for America | think tank or nonprofit | education nonprofit | 1 | 1 | 2026-02-24 | 2026-02-24 | Teach for America |  |
| Teamsters Joint Council 7 | other | labor union | 1 | 1 | 2022-02-02 | 2022-02-02 | Teamsters Joint Council 7 |  |
| TechFreedom | think tank or nonprofit | research group on technology | 1 | 1 | 2023-09-27 | 2023-09-27 | TechFreedom |  |
| Tesla | other company | car maker | 1 | 1 | 2026-02-04 | 2026-02-04 | Tesla |  |
| Texas State University | university | university | 1 | 1 | 2023-11-16 | 2023-11-16 | Texas State University |  |
| The Leadership Conference on Civil and Human Rights | think tank or nonprofit | civil rights group | 1 | 1 | 2023-09-27 | 2023-09-27 | The Leadership Conference on Civil and Human Rights |  |
| The Roxbury Institute | other company | medical practice | 1 | 1 | 2026-07-29 | 2026-07-29 | The Roxbury Institute |  |
| The University of Kansas Health System | university | health system tied to the University of Kansas | 1 | 1 | 2023-11-08 | 2023-11-08 | The University of Kansas Health System |  |
| TrackLight | other company | fraud detection company | 1 | 1 | 2025-06-05 | 2025-06-05 | TrackLight |  |
| Transcarent | other company | health care company | 1 | 1 | 2023-11-29 | 2023-11-29 | Transcarent |  |
| Transport Workers Union of America | other | labor union | 1 | 1 | 2022-02-02 | 2022-02-02 | Transport Workers Union of America |  |
| Trellix | other company | computer security company | 1 | 1 | 2025-06-12 | 2025-06-12 | Trellix |  |
| Triton Submarines | other company | makes submarines | 1 | 1 | 2023-09-19 | 2023-09-19 | Triton Submarines |  |
| Turnkey Risk Solutions | other company | fraud risk company | 1 | 1 | 2019-09-12 | 2019-09-12 | Turnkey Risk Solutions |  |
| Twist Bioscience | other company | synthetic DNA company | 1 | 1 | 2025-12-17 | 2025-12-17 | Twist Bioscience Corporation |  |
| Twitter | other company | social media company | 1 | 1 | 2021-04-27 | 2021-04-27 | Twitter |  |
| UC San Diego Health | university | health system of the University of California, San Diego | 1 | 1 | 2023-11-29 | 2023-11-29 | UC San Diego Health |  |
| UNITE HERE Local 26 | other | labor union | 1 | 1 | 2025-10-09 | 2025-10-09 | UNITE HERE Local 26 |  |
| USTelecom | trade association | group of broadband companies | 1 | 1 | 2026-07-30 | 2026-07-30 | USTelecom--The Broadband Association |  |
| United Auto Workers Region 1D | other | labor union | 1 | 1 | 2022-03-28 | 2022-03-28 | UAW Region 1D |  |
| United Food and Commercial Workers International Union | other | labor union | 1 | 1 | 2026-08-04 | 2026-08-04 | United Food and Commercial Workers International Union |  |
| Universal Music Group | other company | music company | 1 | 1 | 2023-07-12 | 2023-07-12 | Universal Music Group |  |
| University Innovation Alliance | think tank or nonprofit | nonprofit of universities | 1 | 1 | 2026-06-03 | 2026-06-03 | University Innovation Alliance |  |
| University of California, Davis | university | university | 1 | 1 | 2023-11-14 | 2023-11-14 | University of California, Davis |  |
| University of California, Irvine | university | university | 1 | 1 | 2024-03-12 | 2024-03-12 | University of California, Irvine School of Law |  |
| University of California, Santa Barbara | university | university | 1 | 1 | 2026-02-24 | 2026-02-24 | Bren School of Environmental Science & Management, UC Santa Barbara |  |
| University of Chicago | university | university | 1 | 1 | 2024-02-08 | 2024-02-08 | University of Chicago |  |
| University of Edinburgh | university | university | 1 | 1 | 2023-11-08 | 2023-11-08 | University of Edinburgh |  |
| University of Illinois Urbana-Champaign | university | university | 1 | 1 | 2025-05-20 | 2025-05-20 | University of Illinois Urbana-Champaign |  |
| University of Maryland | university | university | 1 | 1 | 2019-06-13 | 2019-06-13 | University of Maryland Francis King Carey School of Law |  |
| University of Massachusetts Amherst | university | university | 1 | 1 | 2020-02-12 | 2020-02-12 | College of Information and Computer Sciences, University of Massachusetts Amherst |  |
| University of Michigan | university | university | 1 | 1 | 2023-09-20 | 2023-09-20 | University of Michigan |  |
| University of Notre Dame | university | university | 1 | 1 | 2023-12-13 | 2023-12-13 | University of Notre Dame Law School |  |
| University of Oregon | university | university | 1 | 1 | 2022-02-02 | 2022-02-02 | University of Oregon |  |
| University of South Carolina | university | university | 1 | 1 | 2026-02-04 | 2026-02-04 | University of South Carolina |  |
| University of Tennessee | university | university | 1 | 1 | 2023-05-16 | 2023-05-16 | University of Tennessee |  |
| Upstart | other company | online lending company | 1 | 1 | 2021-05-07 | 2021-05-07 | Upstart |  |
| VIAVI Solutions | other company | network testing company | 1 | 1 | 2023-11-14 | 2023-11-14 | VIAVI Solutions |  |
| Viz.ai | other company | medical software company | 1 | 1 | 2025-09-03 | 2025-09-03 | Viz.ai |  |
| Wake Technical Community College | university | community college | 1 | 1 | 2026-03-04 | 2026-03-04 | Wake Technical Community College |  |
| Washington University in St. Louis | university | university | 1 | 1 | 2025-09-18 | 2025-09-18 | Washington University Law |  |
| Waymo | other company | self-driving car company owned by Alphabet, listed under its own name | 1 | 1 | 2026-02-04 | 2026-02-04 | Waymo |  |
| We Build Progress | think tank or nonprofit | nonprofit | 1 | 1 | 2026-04-15 | 2026-04-15 | We Build Progress |  |
| West Virginia Department of Education | state or local government | state agency | 1 | 1 | 2026-02-24 | 2026-02-24 | West Virginia Department of Education |  |
| Wilkinson Barker Knauer | law firm | law firm | 1 | 1 | 2024-06-04 | 2024-06-04 | Wilkinson Barker Knauer, LLP |  |
| William & Mary | university | university | 1 | 1 | 2023-11-08 | 2023-11-08 | William & Mary Law School |  |
| Wilson Center | think tank or nonprofit | research group chartered by Congress | 1 | 1 | 2021-10-13 | 2021-10-13 | The Wilson Center |  |
| Wireless Infrastructure Association | trade association | group of wireless infrastructure companies | 1 | 1 | 2026-03-04 | 2026-03-04 | Wireless Infrastructure Association |  |
| Women in Identity | think tank or nonprofit | nonprofit | 1 | 1 | 2021-07-16 | 2021-07-16 | Women in Identity |  |
| Workday | other company | workplace software company | 1 | 1 | 2023-10-31 | 2023-10-31 | Workday |  |
| Workshop | not classified | the record does not say what it is | 1 | 1 | 2026-02-03 | 2026-02-03 | Fellow, Workshop |  |
| World Economic Forum | think tank or nonprofit | nonprofit foundation | 1 | 1 | 2019-06-26 | 2019-06-26 | World Economic Forum |  |
| ZestFinance | other company | lending software company | 1 | 1 | 2019-06-26 | 2019-06-26 | ZestFinance |  |
| aiEDU | think tank or nonprofit | education nonprofit | 1 | 1 | 2024-09-25 | 2024-09-25 | aiEDU |  |
| iProov | other company | face verification company | 1 | 1 | 2024-05-22 | 2024-05-22 | iProov |  |
