# Donor list entries of AI and tech companies

Table `think-tank-donor-listings` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One entry of an AI, chip or software company on a policy institute’s donor list, or among the partners of the governors’ association, as printed.

Note: Copied as printed and read on December 25, 2026. Never add ranges, never compare them across institutes: years and ranges differ. The rows of the National Governors Association hold a tier, not an amount.

- Rows: 95
- CSV: [think-tank-donor-listings.csv](think-tank-donor-listings.csv)
- Key: `entry_id`
- Shown on the site at: `#/analysis/ai-companies-on-think-tank-donor-lists`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| list_id | think-tank-donor-lists | list_id | 83 | 12 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| entry_id | id | List and running number. |
| list_id | id | Institute, or nga for the governors’ association. |
| kind | string | Policy institute or Governors’ association. |
| listed_by | string | Who prints the list. |
| company | string | Company the entry counts for. |
| printed_name | string | Name as printed. At Resources for the Future a star marks a Business Leadership Council member. |
| printed_range | string | Range or amount as printed, or the tier at the governors’ association. |
| list_period | string | Time the list covers. |
| list_url | url | Page or report that prints the entry. |
| partners_in_tier | integer | Partners printed in that tier. Blank for institutes. |
| read_on | date | Day the list was read. |

## Rows

All 95 rows.

| entry_id | list_id | kind | listed_by | company | printed_name | printed_range | list_period | list_url | partners_in_tier | read_on |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| aspen-1 | aspen | Policy institute | Aspen Institute | Amazon | Amazon.com, Inc. | $500,000 to $999,999 | Calendar 2025 | https://www.aspeninstitute.org/wp-content/uploads/2026/10/2025-Transparency-Report-for-Website.pdf |  | 2026-12-25 |
| aspen-2 | aspen | Policy institute | Aspen Institute | Google | Google, LLC | $500,000 to $999,999 | Calendar 2025 | https://www.aspeninstitute.org/wp-content/uploads/2026/10/2025-Transparency-Report-for-Website.pdf |  | 2026-12-25 |
| aspen-3 | aspen | Policy institute | Aspen Institute | Google | Google Asia Pacific | $100,000 to $499,999 | Calendar 2025 | https://www.aspeninstitute.org/wp-content/uploads/2026/10/2025-Transparency-Report-for-Website.pdf |  | 2026-12-25 |
| aspen-4 | aspen | Policy institute | Aspen Institute | Google | Google Client Services | $100,000 to $499,999 | Calendar 2025 | https://www.aspeninstitute.org/wp-content/uploads/2026/10/2025-Transparency-Report-for-Website.pdf |  | 2026-12-25 |
| aspen-5 | aspen | Policy institute | Aspen Institute | Intel | Intel Corporation | $100,000 to $499,999 | Calendar 2025 | https://www.aspeninstitute.org/wp-content/uploads/2026/10/2025-Transparency-Report-for-Website.pdf |  | 2026-12-25 |
| aspen-6 | aspen | Policy institute | Aspen Institute | Meta | Meta Platforms | $100,000 to $499,999 | Calendar 2025 | https://www.aspeninstitute.org/wp-content/uploads/2026/10/2025-Transparency-Report-for-Website.pdf |  | 2026-12-25 |
| aspen-7 | aspen | Policy institute | Aspen Institute | Microsoft | Microsoft Corporation | $100,000 to $499,999 | Calendar 2025 | https://www.aspeninstitute.org/wp-content/uploads/2026/10/2025-Transparency-Report-for-Website.pdf |  | 2026-12-25 |
| aspen-8 | aspen | Policy institute | Aspen Institute | OpenAI | Open AI | $100,000 to $499,999 | Calendar 2025 | https://www.aspeninstitute.org/wp-content/uploads/2026/10/2025-Transparency-Report-for-Website.pdf |  | 2026-12-25 |
| aspen-9 | aspen | Policy institute | Aspen Institute | Apple | Apple, Inc. | $50,000 to $99,999 | Calendar 2025 | https://www.aspeninstitute.org/wp-content/uploads/2026/10/2025-Transparency-Report-for-Website.pdf |  | 2026-12-25 |
| aspen-10 | aspen | Policy institute | Aspen Institute | Amazon | Audible, Inc. | $25,000 to $49,999 | Calendar 2025 | https://www.aspeninstitute.org/wp-content/uploads/2026/10/2025-Transparency-Report-for-Website.pdf |  | 2026-12-25 |
| aspen-11 | aspen | Policy institute | Aspen Institute | IBM | IBM Corporation | $25,000 to $49,999 | Calendar 2025 | https://www.aspeninstitute.org/wp-content/uploads/2026/10/2025-Transparency-Report-for-Website.pdf |  | 2026-12-25 |
| aspen-12 | aspen | Policy institute | Aspen Institute | Microsoft | LinkedIn Corporation | $25,000 to $49,999 | Calendar 2025 | https://www.aspeninstitute.org/wp-content/uploads/2026/10/2025-Transparency-Report-for-Website.pdf |  | 2026-12-25 |
| urban-1 | urban | Policy institute | Urban Institute | Microsoft | Microsoft Corporation | $500,000 TO $999,999 | 2024 | https://www.urban.org/sites/default/files/2025-11/Urban-Institute-2024-Financials.pdf |  | 2026-12-25 |
| urban-2 | urban | Policy institute | Urban Institute | Amazon | Amazon | $250,000 TO $499,999 | 2024 | https://www.urban.org/sites/default/files/2025-11/Urban-Institute-2024-Financials.pdf |  | 2026-12-25 |
| urban-3 | urban | Policy institute | Urban Institute | Google | Google | $50,000 TO $99,999 | 2024 | https://www.urban.org/sites/default/files/2025-11/Urban-Institute-2024-Financials.pdf |  | 2026-12-25 |
| brookings-1 | brookings | Policy institute | Brookings Institution | Google | google.org | $1,000,000 - $1,999,999 | July 2025 to June 2026 | https://www.brookings.edu/wp-content/uploads/2026/11/2026-AR-Honor-Roll.pdf |  | 2026-12-25 |
| brookings-2 | brookings | Policy institute | Brookings Institution | Amazon | Amazon.com | $500,000 - $999,999 | July 2025 to June 2026 | https://www.brookings.edu/wp-content/uploads/2026/11/2026-AR-Honor-Roll.pdf |  | 2026-12-25 |
| brookings-3 | brookings | Policy institute | Brookings Institution | Google | Google, Inc. | $250,000 - $499,999 | July 2025 to June 2026 | https://www.brookings.edu/wp-content/uploads/2026/11/2026-AR-Honor-Roll.pdf |  | 2026-12-25 |
| brookings-4 | brookings | Policy institute | Brookings Institution | Meta | Meta | $100,000 - $249,999 | July 2025 to June 2026 | https://www.brookings.edu/wp-content/uploads/2026/11/2026-AR-Honor-Roll.pdf |  | 2026-12-25 |
| brookings-5 | brookings | Policy institute | Brookings Institution | Microsoft | Microsoft Corporation | $100,000 - $249,999 | July 2025 to June 2026 | https://www.brookings.edu/wp-content/uploads/2026/11/2026-AR-Honor-Roll.pdf |  | 2026-12-25 |
| atlantic-1 | atlantic | Policy institute | Atlantic Council | Amazon | Amazon Web Services | $500,000—$999,999 | Calendar 2025 | https://www.atlanticcouncil.org/in-depth-research-reports/report/2025-honor-roll-of-contributors/ |  | 2026-12-25 |
| atlantic-2 | atlantic | Policy institute | Atlantic Council | Google | Google | $250,000—$499,999 | Calendar 2025 | https://www.atlanticcouncil.org/in-depth-research-reports/report/2025-honor-roll-of-contributors/ |  | 2026-12-25 |
| atlantic-3 | atlantic | Policy institute | Atlantic Council | Amazon | Amazon.com, Inc. | $100,000—$249,999 | Calendar 2025 | https://www.atlanticcouncil.org/in-depth-research-reports/report/2025-honor-roll-of-contributors/ |  | 2026-12-25 |
| atlantic-4 | atlantic | Policy institute | Atlantic Council | Meta | Meta | $100,000—$249,999 | Calendar 2025 | https://www.atlanticcouncil.org/in-depth-research-reports/report/2025-honor-roll-of-contributors/ |  | 2026-12-25 |
| atlantic-5 | atlantic | Policy institute | Atlantic Council | Microsoft | Microsoft Corporation | $100,000—$249,999 | Calendar 2025 | https://www.atlanticcouncil.org/in-depth-research-reports/report/2025-honor-roll-of-contributors/ |  | 2026-12-25 |
| atlantic-6 | atlantic | Policy institute | Atlantic Council | Nvidia | NVIDIA | $50,000—$99,999 | Calendar 2025 | https://www.atlanticcouncil.org/in-depth-research-reports/report/2025-honor-roll-of-contributors/ |  | 2026-12-25 |
| atlantic-7 | atlantic | Policy institute | Atlantic Council | Palantir | Palantir Technologies | $50,000—$99,999 | Calendar 2025 | https://www.atlanticcouncil.org/in-depth-research-reports/report/2025-honor-roll-of-contributors/ |  | 2026-12-25 |
| csis-1 | csis | Policy institute | Center for Strategic and International Studies | Amazon | Amazon.com, Inc. | $250,000 and up | October 2024 to September 2025 | https://www.csis.org/about/financial-information/donors/corporations |  | 2026-12-25 |
| csis-2 | csis | Policy institute | Center for Strategic and International Studies | Nvidia | NVIDIA Corporation | $250,000 and up | October 2024 to September 2025 | https://www.csis.org/about/financial-information/donors/corporations |  | 2026-12-25 |
| csis-3 | csis | Policy institute | Center for Strategic and International Studies | IBM | IBM | $100,000 - $249,999 | October 2024 to September 2025 | https://www.csis.org/about/financial-information/donors/corporations |  | 2026-12-25 |
| csis-4 | csis | Policy institute | Center for Strategic and International Studies | Meta | Meta | $100,000 - $249,999 | October 2024 to September 2025 | https://www.csis.org/about/financial-information/donors/corporations |  | 2026-12-25 |
| csis-5 | csis | Policy institute | Center for Strategic and International Studies | OpenAI | OpenAI | $100,000 - $249,999 | October 2024 to September 2025 | https://www.csis.org/about/financial-information/donors/corporations |  | 2026-12-25 |
| csis-6 | csis | Policy institute | Center for Strategic and International Studies | Google | Google LLC | $50,000 - $99,999 | October 2024 to September 2025 | https://www.csis.org/about/financial-information/donors/corporations |  | 2026-12-25 |
| csis-7 | csis | Policy institute | Center for Strategic and International Studies | Microsoft | Microsoft | $50,000 - $99,999 | October 2024 to September 2025 | https://www.csis.org/about/financial-information/donors/corporations |  | 2026-12-25 |
| csis-8 | csis | Policy institute | Center for Strategic and International Studies | Amazon | Amazon Web Services | $5,000 - $49,999 | October 2024 to September 2025 | https://www.csis.org/about/financial-information/donors/corporations |  | 2026-12-25 |
| csis-9 | csis | Policy institute | Center for Strategic and International Studies | Apple | Apple, Inc. | $5,000 - $49,999 | October 2024 to September 2025 | https://www.csis.org/about/financial-information/donors/corporations |  | 2026-12-25 |
| csis-10 | csis | Policy institute | Center for Strategic and International Studies | Oracle | Oracle | $5,000 - $49,999 | October 2024 to September 2025 | https://www.csis.org/about/financial-information/donors/corporations |  | 2026-12-25 |
| csis-11 | csis | Policy institute | Center for Strategic and International Studies | Palantir | Palantir Foundation for Defense Policy and International Affairs | $50,000 - $99,999 | October 2024 to September 2025 | https://www.csis.org/about/financial-information/donors/foundation-and-nonprofit |  | 2026-12-25 |
| carnegie-1 | carnegie | Policy institute | Carnegie Endowment for International Peace | Google | Google | $100,000 to $249,999 | July 2024 to June 2025 | https://assets.production.carnegie.fusionary.io/files/2025_AnnualReport_final-1.pdf |  | 2026-12-25 |
| carnegie-2 | carnegie | Policy institute | Carnegie Endowment for International Peace | Amazon | Amazon Web Services, Japan | $25,000 to $99,999 | July 2024 to June 2025 | https://assets.production.carnegie.fusionary.io/files/2025_AnnualReport_final-1.pdf |  | 2026-12-25 |
| carnegie-3 | carnegie | Policy institute | Carnegie Endowment for International Peace | Google | Google India Private Ltd. | $25,000 to $99,999 | July 2024 to June 2025 | https://assets.production.carnegie.fusionary.io/files/2025_AnnualReport_final-1.pdf |  | 2026-12-25 |
| carnegie-4 | carnegie | Policy institute | Carnegie Endowment for International Peace | Meta | Facebook India Online Services Pvt. Ltd. | $25,000 to $99,999 | July 2024 to June 2025 | https://assets.production.carnegie.fusionary.io/files/2025_AnnualReport_final-1.pdf |  | 2026-12-25 |
| carnegie-5 | carnegie | Policy institute | Carnegie Endowment for International Peace | Meta | Meta Platform Inc. | $25,000 to $99,999 | July 2024 to June 2025 | https://assets.production.carnegie.fusionary.io/files/2025_AnnualReport_final-1.pdf |  | 2026-12-25 |
| carnegie-6 | carnegie | Policy institute | Carnegie Endowment for International Peace | Microsoft | Microsoft Corporation (India) Private Limited | $25,000 to $99,999 | July 2024 to June 2025 | https://assets.production.carnegie.fusionary.io/files/2025_AnnualReport_final-1.pdf |  | 2026-12-25 |
| carnegie-7 | carnegie | Policy institute | Carnegie Endowment for International Peace | Microsoft | LinkedIn Technologies Information Private Limited | $25,000 to $99,999 | July 2024 to June 2025 | https://assets.production.carnegie.fusionary.io/files/2025_AnnualReport_final-1.pdf |  | 2026-12-25 |
| carnegie-8 | carnegie | Policy institute | Carnegie Endowment for International Peace | Amazon | Amazon Internet Services Private Limited | $5,000 to $24,999 | July 2024 to June 2025 | https://assets.production.carnegie.fusionary.io/files/2025_AnnualReport_final-1.pdf |  | 2026-12-25 |
| carnegie-9 | carnegie | Policy institute | Carnegie Endowment for International Peace | IBM | IBM India | $5,000 to $24,999 | July 2024 to June 2025 | https://assets.production.carnegie.fusionary.io/files/2025_AnnualReport_final-1.pdf |  | 2026-12-25 |
| gmf-1 | gmf | Policy institute | German Marshall Fund | Google | Google | $100,000 - $999,999 | Calendar 2024 | https://www.gmfus.org/about/our-donors |  | 2026-12-25 |
| gmf-2 | gmf | Policy institute | German Marshall Fund | Google | Google | $10,000 - $99,999 | Calendar 2024 | https://www.gmfus.org/about/our-donors |  | 2026-12-25 |
| gmf-3 | gmf | Policy institute | German Marshall Fund | Amazon | Amazon | $10,000 - $99,999 | Calendar 2024 | https://www.gmfus.org/about/our-donors |  | 2026-12-25 |
| gmf-4 | gmf | Policy institute | German Marshall Fund | Intel | Intel | $10,000 - $99,999 | Calendar 2024 | https://www.gmfus.org/about/our-donors |  | 2026-12-25 |
| gmf-5 | gmf | Policy institute | German Marshall Fund | Microsoft | Microsoft Corporation | $10,000 - $99,999 | Calendar 2024 | https://www.gmfus.org/about/our-donors |  | 2026-12-25 |
| gmf-6 | gmf | Policy institute | German Marshall Fund | Oracle | Oracle | $10,000 - $99,999 | Calendar 2024 | https://www.gmfus.org/about/our-donors |  | 2026-12-25 |
| bpc-1 | bpc | Policy institute | Bipartisan Policy Center | Google | Google | $1,000,000+ | Calendar 2025 | https://bipartisanpolicy.org/support-bpc/honor-roll/ |  | 2026-12-25 |
| bpc-2 | bpc | Policy institute | Bipartisan Policy Center | Amazon | Amazon.com | $500,000–$999,999 | Calendar 2025 | https://bipartisanpolicy.org/support-bpc/honor-roll/ |  | 2026-12-25 |
| bpc-3 | bpc | Policy institute | Bipartisan Policy Center | Meta | Meta Platforms | $100,000–$249,999 | Calendar 2025 | https://bipartisanpolicy.org/support-bpc/honor-roll/ |  | 2026-12-25 |
| bpc-4 | bpc | Policy institute | Bipartisan Policy Center | Microsoft | Microsoft | $100,000–$249,999 | Calendar 2025 | https://bipartisanpolicy.org/support-bpc/honor-roll/ |  | 2026-12-25 |
| bpc-5 | bpc | Policy institute | Bipartisan Policy Center | Nvidia | NVIDIA | $100,000–$249,999 | Calendar 2025 | https://bipartisanpolicy.org/support-bpc/honor-roll/ |  | 2026-12-25 |
| bpc-6 | bpc | Policy institute | Bipartisan Policy Center | Apple | Apple | $50,000–$99,999 | Calendar 2025 | https://bipartisanpolicy.org/support-bpc/honor-roll/ |  | 2026-12-25 |
| bpc-7 | bpc | Policy institute | Bipartisan Policy Center | Anthropic | Anthropic | $10,000–$24,999 | Calendar 2025 | https://bipartisanpolicy.org/support-bpc/honor-roll/ |  | 2026-12-25 |
| newamerica-1 | newamerica | Policy institute | New America | Google | Google | $1,000,000+ | 2026 | https://www.newamerica.org/our-funding/our-funders/ |  | 2026-12-25 |
| newamerica-2 | newamerica | Policy institute | New America | Amazon | Amazon | $250,000-$999,999 | 2026 | https://www.newamerica.org/our-funding/our-funders/ |  | 2026-12-25 |
| newamerica-3 | newamerica | Policy institute | New America | Apple | Apple | $50,000-$99,999 | 2026 | https://www.newamerica.org/our-funding/our-funders/ |  | 2026-12-25 |
| newamerica-4 | newamerica | Policy institute | New America | Meta | Meta Platforms Technologies, LLC | $50,000-$99,999 | 2026 | https://www.newamerica.org/our-funding/our-funders/ |  | 2026-12-25 |
| newamerica-5 | newamerica | Policy institute | New America | Anthropic | Anthropic | $10,000-$24,999 | 2026 | https://www.newamerica.org/our-funding/our-funders/ |  | 2026-12-25 |
| hudson-1 | hudson | Policy institute | Hudson Institute | Amazon | Amazon.com Inc. | $100,000+ | 2025 | https://s3.us-east-1.amazonaws.com/media.hudson.org/050426_2025_Hudson_AR_Final_Web_Singles.pdf |  | 2026-12-25 |
| hudson-2 | hudson | Policy institute | Hudson Institute | Google | Google LLC | $100,000+ | 2025 | https://s3.us-east-1.amazonaws.com/media.hudson.org/050426_2025_Hudson_AR_Final_Web_Singles.pdf |  | 2026-12-25 |
| hudson-3 | hudson | Policy institute | Hudson Institute | Palantir | Palantir Technologies Inc. | $100,000+ | 2025 | https://s3.us-east-1.amazonaws.com/media.hudson.org/050426_2025_Hudson_AR_Final_Web_Singles.pdf |  | 2026-12-25 |
| hudson-4 | hudson | Policy institute | Hudson Institute | Meta | META Platforms Inc. | $50,000 –$100,000 | 2025 | https://s3.us-east-1.amazonaws.com/media.hudson.org/050426_2025_Hudson_AR_Final_Web_Singles.pdf |  | 2026-12-25 |
| rff-1 | rff | Policy institute | Resources for the Future | Amazon | Amazon* | Listed, no amount printed | No year printed | https://www.rff.org/donate/our-supporters/ |  | 2026-12-25 |
| rff-2 | rff | Policy institute | Resources for the Future | Microsoft | Microsoft Corporation* | Listed, no amount printed | No year printed | https://www.rff.org/donate/our-supporters/ |  | 2026-12-25 |
| stimson-1 | stimson | Policy institute | Stimson Center | Microsoft | Microsoft Corporation | $330,000.00 | 2025 | https://www.stimson.org/about/transparency/funding-sources/ |  | 2026-12-25 |
| stimson-2 | stimson | Policy institute | Stimson Center | Amazon | Amazon | $200,000.00 | 2025 | https://www.stimson.org/about/transparency/funding-sources/ |  | 2026-12-25 |
| stimson-3 | stimson | Policy institute | Stimson Center | Nvidia | NVIDIA | $50,000.00 | 2025 | https://www.stimson.org/about/transparency/funding-sources/ |  | 2026-12-25 |
| stimson-4 | stimson | Policy institute | Stimson Center | Meta | Meta Platforms | $25,000.00 | 2025 | https://www.stimson.org/about/transparency/funding-sources/ |  | 2026-12-25 |
| piie-1 | piie | Policy institute | Peterson Institute for International Economics | Google | Google | $100,000 to $249,999 | 2025 | https://www.piie.com/sites/default/files/supporters.pdf |  | 2026-12-25 |
| cnas-1 | cnas | Policy institute | Center for a New American Security | Amazon | Amazon.com, Inc. | $500,000 and above | October 2024 to September 2025 | https://www.cnas.org/support-cnas/cnas-supporters |  | 2026-12-25 |
| cnas-2 | cnas | Policy institute | Center for a New American Security | Amazon | Amazon Web Services (AWS), Inc. | $100,000 to $249,999 | October 2024 to September 2025 | https://www.cnas.org/support-cnas/cnas-supporters |  | 2026-12-25 |
| cnas-3 | cnas | Policy institute | Center for a New American Security | Google | Google LLC | $100,000 to $249,999 | October 2024 to September 2025 | https://www.cnas.org/support-cnas/cnas-supporters |  | 2026-12-25 |
| cnas-4 | cnas | Policy institute | Center for a New American Security | Intel | Intel Corporation | $100,000 to $249,999 | October 2024 to September 2025 | https://www.cnas.org/support-cnas/cnas-supporters |  | 2026-12-25 |
| cnas-5 | cnas | Policy institute | Center for a New American Security | Meta | Meta Platforms, Inc. | $100,000 to $249,999 | October 2024 to September 2025 | https://www.cnas.org/support-cnas/cnas-supporters |  | 2026-12-25 |
| cnas-6 | cnas | Policy institute | Center for a New American Security | Microsoft | Microsoft Corporation | $50,000 to $99,999 | October 2024 to September 2025 | https://www.cnas.org/support-cnas/cnas-supporters |  | 2026-12-25 |
| cnas-7 | cnas | Policy institute | Center for a New American Security | Nvidia | NVIDIA Corporation | $50,000 to $99,999 | October 2024 to September 2025 | https://www.cnas.org/support-cnas/cnas-supporters |  | 2026-12-25 |
| nga-1 | nga | Governors’ association | National Governors Association | OpenAI | OpenAI | Diamond | No year printed | https://www.nga.org/partners/ | 3 | 2026-12-25 |
| nga-2 | nga | Governors’ association | National Governors Association | Google | Intersect | Diamond | No year printed | https://www.nga.org/partners/ | 3 | 2026-12-25 |
| nga-3 | nga | Governors’ association | National Governors Association | Amazon | Amazon | Platinum | No year printed | https://www.nga.org/partners/ | 40 | 2026-12-25 |
| nga-4 | nga | Governors’ association | National Governors Association | Google | Google | Platinum | No year printed | https://www.nga.org/partners/ | 40 | 2026-12-25 |
| nga-5 | nga | Governors’ association | National Governors Association | Microsoft | LinkedIn | Platinum | No year printed | https://www.nga.org/partners/ | 40 | 2026-12-25 |
| nga-6 | nga | Governors’ association | National Governors Association | Microsoft | Microsoft Corporation | Platinum | No year printed | https://www.nga.org/partners/ | 40 | 2026-12-25 |
| nga-7 | nga | Governors’ association | National Governors Association | Anthropic | Anthropic | Silver | No year printed | https://www.nga.org/partners/ | 108 | 2026-12-25 |
| nga-8 | nga | Governors’ association | National Governors Association | IBM | IBM Corporation | Silver | No year printed | https://www.nga.org/partners/ | 108 | 2026-12-25 |
| nga-9 | nga | Governors’ association | National Governors Association | Intel | Intel Corporation | Silver | No year printed | https://www.nga.org/partners/ | 108 | 2026-12-25 |
| nga-10 | nga | Governors’ association | National Governors Association | Google | Waymo | Silver | No year printed | https://www.nga.org/partners/ | 108 | 2026-12-25 |
| nga-11 | nga | Governors’ association | National Governors Association | Meta | Meta | Silver | No year printed | https://www.nga.org/partners/ | 108 | 2026-12-25 |
| nga-12 | nga | Governors’ association | National Governors Association | Nvidia | NVIDIA | Silver | No year printed | https://www.nga.org/partners/ | 108 | 2026-12-25 |
