# Reports by Congress’s researchers on AI, chips and data centers

Table `crs-ai-reports` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One report of the Congressional Research Service whose title was read.

Note: group=Counted marks the reports on the subject whose oldest saved version dates from 2021 onward. The others stand here with the reason they are left out. Days are those of the versions in a public copy, read to Dec. 23, 2026.

- Rows: 97
- CSV: [crs-ai-reports.csv](crs-ai-reports.csv)
- Key: `report_id`
- Shown on the site at: `#/analysis/what-congress-experts-write-on-ai`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| report_id | id | Number the Congressional Research Service gives the report. It stays the same when the report is updated. |
| title | string | Title of the newest version. |
| first_day | date | Day of the oldest version in the public copy. |
| newest_day | date | Day of the newest version. |
| versions_in_copy | integer | Versions the public copy holds. The office may have published more. |
| group | string | Counted, or why not: Near the subject, Another subject, Began before 2021. |
| reason | string | Reason for a report that is not counted. Blank for counted ones. |
| names_ai | string | yes where the title names AI, a kind of AI or an AI company. |
| names_chips | string | yes where the title names chips or semiconductors. |
| names_data_centers | string | yes where the title names data centers. |
| oldest_is_first_version | string | yes where the oldest version in the copy carries version number 1; no where it carries a higher one; not said where the file has no number. |
| first_title | string | Title of the oldest version where it differs. |
| official_url | url | Report link at congress.gov. The API response was rate limited on Dec. 25, 2026. |
| copy_url | url | The report in the public copy. |

## Rows

All 97 rows.

| report_id | title | first_day | newest_day | versions_in_copy | group | reason | names_ai | names_chips | names_data_centers | oldest_is_first_version | first_title | official_url | copy_url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| IF11150 | Defense Primer: U.S. Policy on Lethal Autonomous Weapon Systems | 2019-03-27 | 2026-03-26 | 11 | Began before 2021 | First version of 2019; newer versions are updates | no | no | no | yes |  | https://www.congress.gov/crs-product/IF11150 | https://www.everycrsreport.com/reports/IF11150.html |
| IF11294 | International Discussions Concerning Lethal Autonomous Weapon Systems | 2019-08-16 | 2025-02-25 | 6 | Began before 2021 | First version of 2019; newer versions are updates | no | no | no | yes |  | https://www.congress.gov/crs-product/IF11294 | https://www.everycrsreport.com/reports/IF11294.html |
| IF11333 | Deep Fakes and National Security | 2019-10-14 | 2023-04-17 | 6 | Began before 2021 | First version of 2019; newer versions are updates | yes | no | no | yes |  | https://www.congress.gov/crs-product/IF11333 | https://www.everycrsreport.com/reports/IF11333.html |
| R45985 | Issues in Autonomous Vehicle Testing and Deployment | 2019-10-25 | 2021-04-23 | 4 | Began before 2021 | First version of 2019; newer versions are updates | no | no | no | not said |  | https://www.congress.gov/crs-product/R45985 | https://www.everycrsreport.com/reports/R45985.html |
| IN11614 | U.S. Capitol Attack and Law Enforcement Use of Facial Recognition Technology | 2021-02-24 | 2021-02-24 | 1 | Near the subject | Facial recognition | no | no | no | not said |  | https://www.congress.gov/crs-product/IN11614 | https://www.everycrsreport.com/reports/IN11614.html |
| R46767 | China’s New Semiconductor Policies: Issues for Congress | 2021-04-20 | 2021-04-20 | 1 | Counted |  | no | yes | no | yes |  | https://www.congress.gov/crs-product/R46767 | https://www.everycrsreport.com/reports/R46767.html |
| R46777 | American Rescue Plan Act of 2021 (P.L. 117-2): Private Health Insurance, Medicaid, CHIP, and Medicare Provisions | 2021-04-27 | 2021-04-27 | 1 | Another subject | CHIP is health insurance for children | no | no | no | yes |  | https://www.congress.gov/crs-product/R46777 | https://www.everycrsreport.com/reports/R46777.html |
| R46795 | Artificial Intelligence: Background, Selected Issues, and Policy Considerations | 2021-05-19 | 2021-05-19 | 1 | Counted |  | yes | no | no | yes |  | https://www.congress.gov/crs-product/R46795 | https://www.everycrsreport.com/reports/R46795.html |
| IN11695 | Facial Recognition Technology for Certain Traveler and Noncitizen Identity Verification | 2021-06-29 | 2021-06-29 | 1 | Near the subject | Facial recognition | no | no | no | yes |  | https://www.congress.gov/crs-product/IN11695 | https://www.everycrsreport.com/reports/IN11695.html |
| IF11876 | The Army’s Robotic Combat Vehicle (RCV) Program | 2021-07-14 | 2025-05-20 | 11 | Near the subject | Vehicles and machines that steer themselves | no | no | no | yes |  | https://www.congress.gov/crs-product/IF11876 | https://www.everycrsreport.com/reports/IF11876.html |
| IF11912 | Noncitizen Eligibility for Medicaid and CHIP | 2021-08-25 | 2025-03-10 | 2 | Another subject | CHIP is health insurance for children | no | no | no | yes |  | https://www.congress.gov/crs-product/IF11912 | https://www.everycrsreport.com/reports/IF11912.html |
| IN11749 | Automated Vehicles: Safety Implications of Computers on Wheels | 2021-09-14 | 2021-09-14 | 1 | Near the subject | Vehicles and machines that steer themselves | no | no | no | yes |  | https://www.congress.gov/crs-product/IN11749 | https://www.everycrsreport.com/reports/IN11749.html |
| IF12000 | Semiconductor Shortage Constrains Vehicle Production | 2021-12-13 | 2021-12-13 | 1 | Counted |  | no | yes | no | yes |  | https://www.congress.gov/crs-product/IF12000 | https://www.everycrsreport.com/reports/IF12000.html |
| IF12016 | Semiconductors, CHIPS for America, and Appropriations in the U.S. Innovation and Competition Act (S. 1260) | 2022-01-13 | 2022-01-13 | 1 | Counted |  | no | yes | no | yes |  | https://www.congress.gov/crs-product/IF12016 | https://www.everycrsreport.com/reports/IF12016.html |
| IN11923 | Supporting Semiconductor Fabrication with an Investment Tax Credit (ITC) | 2022-05-11 | 2022-05-11 | 1 | Counted |  | no | yes | no | yes |  | https://www.congress.gov/crs-product/IN11923 | https://www.everycrsreport.com/reports/IN11923.html |
| IN11928 | Algorithmic Stablecoins and the TerraUSD Crash | 2022-05-16 | 2022-05-16 | 1 | Another subject | Digital money | no | no | no | yes |  | https://www.congress.gov/crs-product/IN11928 | https://www.everycrsreport.com/reports/IN11928.html |
| LSB10922 | Generative Artificial Intelligence and Copyright Law | 2023-02-24 | 2026-12-17 | 8 | Counted |  | yes | no | no | yes |  | https://www.congress.gov/crs-product/LSB10922 | https://www.everycrsreport.com/reports/LSB10922.html |
| R47508 | Semiconductors and the Semiconductor Industry | 2023-04-19 | 2023-04-19 | 1 | Counted |  | no | yes | no | yes |  | https://www.congress.gov/crs-product/R47508 | https://www.everycrsreport.com/reports/R47508.html |
| R47523 | Frequently Asked Questions: CHIPS Act of 2022 Provisions and Implementation | 2023-04-25 | 2023-04-25 | 1 | Counted |  | no | yes | no | no |  | https://www.congress.gov/crs-product/R47523 | https://www.everycrsreport.com/reports/R47523.html |
| IF12399 | Automation, Artificial Intelligence, and Machine Learning in Consumer Lending | 2023-05-10 | 2023-05-10 | 1 | Counted |  | yes | no | no | yes |  | https://www.congress.gov/crs-product/IF12399 | https://www.everycrsreport.com/reports/IF12399.html |
| R47558 | Semiconductors and the CHIPS Act: The Global Context | 2023-05-18 | 2023-09-28 | 2 | Counted |  | no | yes | no | yes |  | https://www.congress.gov/crs-product/R47558 | https://www.everycrsreport.com/reports/R47558.html |
| R47569 | Generative Artificial Intelligence and Data Privacy: A Primer | 2023-05-23 | 2023-05-23 | 1 | Counted |  | yes | no | no | yes |  | https://www.congress.gov/crs-product/R47569 | https://www.everycrsreport.com/reports/R47569.html |
| IF12426 | Generative Artificial Intelligence: Overview, Issues, and Considerations for Congress | 2023-06-09 | 2026-12-04 | 3 | Counted |  | yes | no | no | yes | Generative Artificial Intelligence: Overview, Issues, and Questions for Congress | https://www.congress.gov/crs-product/IF12426 | https://www.everycrsreport.com/reports/IF12426.html |
| IF12462 | Social Media Algorithms: Content Recommendation, Moderation, and Congressional Considerations | 2023-07-27 | 2023-07-27 | 1 | Near the subject | Algorithms | no | no | no | yes |  | https://www.congress.gov/crs-product/IF12462 | https://www.everycrsreport.com/reports/IF12462.html |
| IF12468 | Artificial Intelligence (AI) in Federal Election Campaigns: Legal Background and Constitutional Considerations for Legislation | 2023-08-04 | 2023-08-17 | 2 | Counted |  | yes | no | no | yes |  | https://www.congress.gov/crs-product/IF12468 | https://www.everycrsreport.com/reports/IF12468.html |
| R47644 | Artificial Intelligence: Overview, Recent Advances, and Considerations for the 118th Congress | 2023-08-04 | 2023-08-04 | 1 | Counted |  | yes | no | no | yes |  | https://www.congress.gov/crs-product/R47644 | https://www.everycrsreport.com/reports/R47644.html |
| IN12222 | Artificial Intelligence (AI) and Campaign Finance Policy: Recent Developments | 2023-08-15 | 2024-09-25 | 5 | Counted |  | yes | no | no | yes |  | https://www.congress.gov/crs-product/IN12222 | https://www.everycrsreport.com/reports/IN12222.html |
| IF12497 | Semiconductors and Artificial Intelligence | 2023-09-18 | 2023-09-18 | 1 | Counted |  | yes | yes | no | yes |  | https://www.congress.gov/crs-product/IF12497 | https://www.everycrsreport.com/reports/IF12497.html |
| LSB11052 | Artificial Intelligence Prompts Renewed Consideration of a Federal Right of Publicity | 2023-09-29 | 2024-01-29 | 2 | Counted |  | yes | no | no | yes |  | https://www.congress.gov/crs-product/LSB11052 | https://www.everycrsreport.com/reports/LSB11052.html |
| R47753 | Liability for Algorithmic Recommendations | 2023-10-12 | 2023-10-12 | 1 | Near the subject | Algorithms | no | no | no | yes |  | https://www.congress.gov/crs-product/R47753 | https://www.everycrsreport.com/reports/R47753.html |
| R47821 | Consolidated Appropriations Act, 2023 (P.L. 117-328): Medicaid and CHIP Provisions | 2023-10-24 | 2023-10-24 | 1 | Another subject | CHIP is health insurance for children | no | no | no | yes |  | https://www.congress.gov/crs-product/R47821 | https://www.everycrsreport.com/reports/R47821.html |
| R47843 | Highlights of the 2023 Executive Order on Artificial Intelligence for Congress | 2023-11-17 | 2024-04-03 | 2 | Counted |  | yes | no | no | yes |  | https://www.congress.gov/crs-product/R47843 | https://www.everycrsreport.com/reports/R47843.html |
| R47849 | Artificial Intelligence in the Biological Sciences: Uses, Safety, Security, and Oversight | 2023-11-22 | 2023-11-22 | 1 | Counted |  | yes | no | no | yes |  | https://www.congress.gov/crs-product/R47849 | https://www.everycrsreport.com/reports/R47849.html |
| IN12286 | The AI Executive Order and Its Potential Implications for DOD | 2023-12-12 | 2023-12-12 | 1 | Counted |  | yes | no | no | no |  | https://www.congress.gov/crs-product/IN12286 | https://www.everycrsreport.com/reports/IN12286.html |
| IN12289 | Law Enforcement Use of Artificial Intelligence and Directives in the 2023 Executive Order | 2023-12-15 | 2023-12-15 | 1 | Counted |  | yes | no | no | yes |  | https://www.congress.gov/crs-product/IN12289 | https://www.everycrsreport.com/reports/IN12289.html |
| LSB11097 | Section 230 Immunity and Generative Artificial Intelligence | 2023-12-28 | 2023-12-28 | 1 | Counted |  | yes | no | no | yes |  | https://www.congress.gov/crs-product/LSB11097 | https://www.everycrsreport.com/reports/LSB11097.html |
| IN12308 | The AI Executive Order and Considerations for Federal Privacy Policy | 2024-01-25 | 2024-01-25 | 1 | Counted |  | yes | no | no | yes |  | https://www.congress.gov/crs-product/IN12308 | https://www.everycrsreport.com/reports/IN12308.html |
| R47997 | Artificial Intelligence and Machine Learning in Financial Services | 2024-04-03 | 2024-04-03 | 1 | Counted |  | yes | no | no | yes |  | https://www.congress.gov/crs-product/R47997 | https://www.everycrsreport.com/reports/R47997.html |
| IF12762 | The Macroeconomic Effects of Artificial Intelligence | 2024-09-12 | 2025-04-01 | 3 | Counted |  | yes | no | no | yes |  | https://www.congress.gov/crs-product/IF12762 | https://www.everycrsreport.com/reports/IF12762.html |
| IN12458 | Artificial Intelligence: CRS Products | 2024-11-13 | 2025-02-12 | 2 | Counted |  | yes | no | no | yes |  | https://www.congress.gov/crs-product/IN12458 | https://www.everycrsreport.com/reports/IN12458.html |
| LSB11251 | Artificial Intelligence and Patent Law | 2024-12-12 | 2026-12-18 | 3 | Counted |  | yes | no | no | no |  | https://www.congress.gov/crs-product/LSB11251 | https://www.everycrsreport.com/reports/LSB11251.html |
| R48319 | Artificial Intelligence (AI) in Health Care | 2024-12-30 | 2024-12-30 | 1 | Counted |  | yes | no | no | no |  | https://www.congress.gov/crs-product/R48319 | https://www.everycrsreport.com/reports/R48319.html |
| IF12899 | Data Centers and Cloud Computing: Information Technology Infrastructure for Artificial Intelligence | 2025-02-05 | 2026-11-16 | 2 | Counted |  | yes | no | yes | yes |  | https://www.congress.gov/crs-product/IF12899 | https://www.everycrsreport.com/reports/IF12899.html |
| IG10073 | Taiwan’s Role in Global Semiconductor Supply Chains | 2025-03-11 | 2025-03-11 | 1 | Counted |  | no | yes | no | yes |  | https://www.congress.gov/crs-product/IG10073 | https://www.everycrsreport.com/reports/IG10073.html |
| IN12537 | Case Studies of How Generative Artificial Intelligence is Changing Work | 2025-03-27 | 2025-05-16 | 2 | Counted |  | yes | no | no | yes |  | https://www.congress.gov/crs-product/IN12537 | https://www.everycrsreport.com/reports/IN12537.html |
| IF12958 | Section 301 and China: Mature-Node Semiconductors | 2025-04-08 | 2026-08-20 | 2 | Counted |  | no | yes | no | no |  | https://www.congress.gov/crs-product/IF12958 | https://www.everycrsreport.com/reports/IF12958.html |
| IF12968 | Competition and Antitrust Concerns Related to Generative AI | 2025-04-16 | 2026-11-17 | 2 | Counted |  | yes | no | no | yes |  | https://www.congress.gov/crs-product/IF12968 | https://www.everycrsreport.com/reports/IF12968.html |
| IG10077 | Artificial Intelligence (AI) Taxonomy | 2025-04-25 | 2025-04-25 | 1 | Counted |  | yes | no | no | yes |  | https://www.congress.gov/crs-product/IG10077 | https://www.everycrsreport.com/reports/IG10077.html |
| R48555 | Regulating Artificial Intelligence: U.S. and International Approaches and Considerations for Congress | 2025-06-04 | 2025-06-04 | 1 | Counted |  | yes | no | no | no |  | https://www.congress.gov/crs-product/R48555 | https://www.everycrsreport.com/reports/R48555.html |
| R48583 | Energy Tax Benefits for Data Centers: In Brief | 2025-06-25 | 2025-06-25 | 1 | Counted |  | no | no | yes | no |  | https://www.congress.gov/crs-product/R48583 | https://www.everycrsreport.com/reports/R48583.html |
| IF13051 | DeepSeek and the Race to Develop Artificial Intelligence | 2025-07-01 | 2025-07-01 | 1 | Counted |  | yes | no | no | yes |  | https://www.congress.gov/crs-product/IF13051 | https://www.everycrsreport.com/reports/IF13051.html |
| R48605 | Safety Considerations for Automated Passenger Vehicles | 2025-07-22 | 2026-07-15 | 3 | Near the subject | Vehicles and machines that steer themselves | no | no | no | yes |  | https://www.congress.gov/crs-product/R48605 | https://www.everycrsreport.com/reports/R48605.html |
| IF13072 | Artificial Intelligence and Derivatives Markets: Policy Issues | 2025-07-25 | 2025-07-25 | 1 | Counted |  | yes | no | no | yes |  | https://www.congress.gov/crs-product/IF13072 | https://www.everycrsreport.com/reports/IF13072.html |
| R48610 | Regenerative Agriculture and Related Food Product Labeling and Marketing Claims | 2025-07-29 | 2025-07-29 | 1 | Another subject | Farming | no | no | no | no |  | https://www.congress.gov/crs-product/R48610 | https://www.everycrsreport.com/reports/R48610.html |
| R48642 | U.S. Export Controls and China: Advanced Semiconductors | 2025-08-22 | 2026-12-11 | 4 | Counted |  | no | yes | no | yes |  | https://www.congress.gov/crs-product/R48642 | https://www.everycrsreport.com/reports/R48642.html |
| R48646 | Data Centers and Their Energy Consumption: Frequently Asked Questions | 2025-08-26 | 2026-05-12 | 3 | Counted |  | no | no | yes | yes |  | https://www.congress.gov/crs-product/R48646 | https://www.everycrsreport.com/reports/R48646.html |
| IF13103 | Artificial Intelligence in Capital Markets: Policy Issues | 2025-09-15 | 2026-11-19 | 2 | Counted |  | yes | no | no | yes |  | https://www.congress.gov/crs-product/IF13103 | https://www.everycrsreport.com/reports/IF13103.html |
| IN12615 | Realignment of DOD’s AI Management Structure | 2025-09-30 | 2026-12-23 | 3 | Counted |  | yes | no | no | yes | Realignment of DOD’s Chief Digital and AI Officer (CDAO) | https://www.congress.gov/crs-product/IN12615 | https://www.everycrsreport.com/reports/IN12615.html |
| R48762 | Data Center Energy Infrastructure: Federal Permit Requirements | 2025-12-12 | 2025-12-12 | 1 | Counted |  | no | no | yes | no |  | https://www.congress.gov/crs-product/R48762 | https://www.everycrsreport.com/reports/R48762.html |
| IF13135 | Artificial Intelligence (AI) in Health Care: Recent Federal Activity | 2025-12-17 | 2025-12-17 | 1 | Counted |  | yes | no | no | yes |  | https://www.congress.gov/crs-product/IF13135 | https://www.everycrsreport.com/reports/IF13135.html |
| IF13151 | Agentic Artificial Intelligence and Cyberattacks | 2026-01-14 | 2026-11-18 | 4 | Counted |  | yes | no | no | yes |  | https://www.congress.gov/crs-product/IF13151 | https://www.everycrsreport.com/reports/IF13151.html |
| IF13182 | The Impact of Generative AI on Labor Markets: Frameworks | 2026-03-10 | 2026-03-10 | 1 | Counted |  | yes | no | no | yes |  | https://www.congress.gov/crs-product/IF13182 | https://www.everycrsreport.com/reports/IF13182.html |
| IN12669 | Pentagon-Anthropic Dispute over Autonomous Weapon Systems: Potential Issues for Congress | 2026-03-13 | 2026-10-05 | 3 | Counted |  | yes | no | no | yes |  | https://www.congress.gov/crs-product/IN12669 | https://www.everycrsreport.com/reports/IN12669.html |
| LSB11409 | Legal Authority for Export Controls and Tariffs on Semiconductor Chips Sold to China | 2026-03-23 | 2026-03-23 | 1 | Counted |  | no | yes | no | yes |  | https://www.congress.gov/crs-product/LSB11409 | https://www.everycrsreport.com/reports/LSB11409.html |
| IF13197 | Cyber and Artificial Intelligence Provisions in the FY2026 National Defense Authorization Act (NDAA) | 2026-04-07 | 2026-07-06 | 2 | Counted |  | yes | no | no | yes |  | https://www.congress.gov/crs-product/IF13197 | https://www.everycrsreport.com/reports/IF13197.html |
| R48909 | Artificial Intelligence: CRS Products | 2026-04-14 | 2026-11-20 | 2 | Counted |  | yes | no | no | yes |  | https://www.congress.gov/crs-product/R48909 | https://www.everycrsreport.com/reports/R48909.html |
| R48935 | Facial Recognition Technology: Definitions, Applications, and Policy Considerations for Congress | 2026-05-04 | 2026-05-04 | 1 | Near the subject | Facial recognition | no | no | no | yes |  | https://www.congress.gov/crs-product/R48935 | https://www.everycrsreport.com/reports/R48935.html |
| IF13217 | Federal Government and Anthropic: Considerations for AI Innovation and Competition | 2026-05-05 | 2026-10-14 | 3 | Counted |  | yes | no | no | yes |  | https://www.congress.gov/crs-product/IF13217 | https://www.everycrsreport.com/reports/IF13217.html |
| LSB11429 | Artificial Intelligence and the Fourth Amendment: Two Emerging Legal Issues | 2026-05-05 | 2026-05-05 | 1 | Counted |  | yes | no | no | yes |  | https://www.congress.gov/crs-product/LSB11429 | https://www.everycrsreport.com/reports/LSB11429.html |
| IF13241 | Artificial Intelligence (AI): Implications for Size and Composition of the U.S. Armed Forces | 2026-06-04 | 2026-06-04 | 1 | Counted |  | yes | no | no | yes |  | https://www.congress.gov/crs-product/IF13241 | https://www.everycrsreport.com/reports/IF13241.html |
| IF13245 | FDA Regulation of AI-Enabled Devices | 2026-06-10 | 2026-06-10 | 1 | Counted |  | yes | no | no | yes |  | https://www.congress.gov/crs-product/IF13245 | https://www.everycrsreport.com/reports/IF13245.html |
| IN12699 | Artificial Intelligence (AI) Skills Training in EDA Programs | 2026-06-29 | 2026-06-29 | 1 | Counted |  | yes | no | no | yes |  | https://www.congress.gov/crs-product/IN12699 | https://www.everycrsreport.com/reports/IN12699.html |
| IF13268 | Controlling Advanced Artificial Intelligence: Executive Order 14409 Explained | 2026-07-09 | 2026-07-09 | 1 | Counted |  | yes | no | no | no |  | https://www.congress.gov/crs-product/IF13268 | https://www.everycrsreport.com/reports/IF13268.html |
| R49031 | Semiconductor Fabrication Facilities Funded by the CHIPS Act: Project Status and Considerations for Congress | 2026-07-14 | 2026-07-14 | 1 | Counted |  | no | yes | no | yes |  | https://www.congress.gov/crs-product/R49031 | https://www.everycrsreport.com/reports/R49031.html |
| IF13269 | Artificial Intelligence and Biosecurity Issues | 2026-07-16 | 2026-11-16 | 4 | Counted |  | yes | no | no | yes |  | https://www.congress.gov/crs-product/IF13269 | https://www.everycrsreport.com/reports/IF13269.html |
| IN12715 | Artificial Intelligence (AI) in Workforce Development Programs at the Department of Labor | 2026-07-20 | 2026-07-20 | 1 | Counted |  | yes | no | no | yes |  | https://www.congress.gov/crs-product/IN12715 | https://www.everycrsreport.com/reports/IN12715.html |
| R49057 | Data Centers and Water: Frequently Asked Questions | 2026-07-31 | 2026-07-31 | 1 | Counted |  | no | no | yes | no |  | https://www.congress.gov/crs-product/R49057 | https://www.everycrsreport.com/reports/R49057.html |
| IF13282 | Freight Rail Automation: Driverless Trains, Automated Inspections, and Other Technologies | 2026-08-05 | 2026-11-17 | 2 | Near the subject | Vehicles and machines that steer themselves | no | no | no | yes |  | https://www.congress.gov/crs-product/IF13282 | https://www.everycrsreport.com/reports/IF13282.html |
| LSB11467 | Artificial Intelligence in Health: Overview of Selected State Liability Frameworks | 2026-08-10 | 2026-08-10 | 1 | Counted |  | yes | no | no | yes |  | https://www.congress.gov/crs-product/LSB11467 | https://www.everycrsreport.com/reports/LSB11467.html |
| R49189 | AI Chatbots as Companions: Overview, Uses, and Considerations for Congress | 2026-08-14 | 2026-08-14 | 1 | Counted |  | yes | no | no | yes |  | https://www.congress.gov/crs-product/R49189 | https://www.everycrsreport.com/reports/R49189.html |
| IF13301 | AI Investments and Potential Government Stakes in Private AI Firms | 2026-08-28 | 2026-08-28 | 1 | Counted |  | yes | no | no | no |  | https://www.congress.gov/crs-product/IF13301 | https://www.everycrsreport.com/reports/IF13301.html |
| R49326 | Data Centers and the Electricity Grid: Frequently Asked Questions | 2026-09-01 | 2026-09-01 | 1 | Counted |  | no | no | yes | yes |  | https://www.congress.gov/crs-product/R49326 | https://www.everycrsreport.com/reports/R49326.html |
| IF13306 | Congressional Authority to Regulate Data Centers | 2026-09-03 | 2026-09-03 | 1 | Counted |  | no | no | yes | yes |  | https://www.congress.gov/crs-product/IF13306 | https://www.everycrsreport.com/reports/IF13306.html |
| LSB11485 | Artificial Intelligence Safety Collaboration and Antitrust Law | 2026-09-28 | 2026-09-28 | 1 | Counted |  | yes | no | no | yes |  | https://www.congress.gov/crs-product/LSB11485 | https://www.everycrsreport.com/reports/LSB11485.html |
| LSB11487 | Artificial Intelligence and Federal Criminal Law: Considerations for Congress | 2026-10-08 | 2026-10-08 | 1 | Counted |  | yes | no | no | yes |  | https://www.congress.gov/crs-product/LSB11487 | https://www.everycrsreport.com/reports/LSB11487.html |
| R49490 | Algorithmic Discrimination: Legal Principles | 2026-10-20 | 2026-10-20 | 1 | Near the subject | Algorithms | no | no | no | yes |  | https://www.congress.gov/crs-product/R49490 | https://www.everycrsreport.com/reports/R49490.html |
| IF13336 | Removing PRC Artificial Intelligence Models from Federal Agencies | 2026-10-23 | 2026-10-27 | 2 | Counted |  | yes | no | no | yes |  | https://www.congress.gov/crs-product/IF13336 | https://www.everycrsreport.com/reports/IF13336.html |
| R49507 | Federal Statistical Research Data Centers: An Overview | 2026-11-05 | 2026-11-05 | 1 | Another subject | Rooms where researchers use federal statistics | no | no | no | yes |  | https://www.congress.gov/crs-product/R49507 | https://www.everycrsreport.com/reports/R49507.html |
| IF13346 | AI Investment and the U.S. Economy | 2026-11-12 | 2026-11-12 | 1 | Counted |  | yes | no | no | yes |  | https://www.congress.gov/crs-product/IF13346 | https://www.everycrsreport.com/reports/IF13346.html |
| IF13349 | The Role of Circular Finance in Funding AI Investment | 2026-11-16 | 2026-11-16 | 1 | Counted |  | yes | no | no | yes |  | https://www.congress.gov/crs-product/IF13349 | https://www.everycrsreport.com/reports/IF13349.html |
| IN12757 | Autonomous Warfare Command: Background and Considerations for Congress | 2026-11-18 | 2026-11-18 | 1 | Near the subject | Vehicles and machines that steer themselves | no | no | no | yes |  | https://www.congress.gov/crs-product/IN12757 | https://www.everycrsreport.com/reports/IN12757.html |
| R49520 | Taxing AI: Alternative Approaches | 2026-11-18 | 2026-12-23 | 2 | Counted |  | yes | no | no | yes |  | https://www.congress.gov/crs-product/R49520 | https://www.everycrsreport.com/reports/R49520.html |
| R49528 | Measuring the Labor Market Impacts of Artificial Intelligence | 2026-12-03 | 2026-12-03 | 1 | Counted |  | yes | no | no | yes |  | https://www.congress.gov/crs-product/R49528 | https://www.everycrsreport.com/reports/R49528.html |
| IF13373 | Implications of AI Math Research for Encryption: Considerations for Policymakers | 2026-12-07 | 2026-12-07 | 1 | Counted |  | yes | no | no | yes |  | https://www.congress.gov/crs-product/IF13373 | https://www.everycrsreport.com/reports/IF13373.html |
| IF13372 | Current Issues in Artificial Intelligence (AI) and AI Regulation | 2026-12-10 | 2026-12-10 | 1 | Counted |  | yes | no | no | yes |  | https://www.congress.gov/crs-product/IF13372 | https://www.everycrsreport.com/reports/IF13372.html |
| IF13379 | Federal Consumer Protection Law and Artificial Intelligence | 2026-12-16 | 2026-12-16 | 1 | Counted |  | yes | no | no | yes |  | https://www.congress.gov/crs-product/IF13379 | https://www.everycrsreport.com/reports/IF13379.html |
| IN12768 | Data Center Provisions in the Bipartisan American Affordability and Jobs Act of 2026 | 2026-12-23 | 2026-12-23 | 1 | Counted |  | no | no | yes | yes |  | https://www.congress.gov/crs-product/IN12768 | https://www.everycrsreport.com/reports/IN12768.html |
