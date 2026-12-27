# What the export office says on China and chips

Table `export-license-statements` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One statement of the export office on China, advanced chips or blacklisted names, word for word.

Note: The numbers cover different years and groups. Do not add or compare them.

- Rows: 18
- CSV: [export-license-statements.csv](export-license-statements.csv)
- Key: `statement_id`
- Shown on the site at: `#/analysis/export-license-requests-and-waits`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| statement_id | id | Short name of the statement. |
| subject | string | China, Advanced chips or Blacklisted names. |
| period | string | Years or months the statement is about. |
| what | string | What it is about. |
| number | integer | The number in it, if it has one that counts requests, licenses or average days. |
| number_shown | string | The same as the page shows it. |
| exact_words | string | Words of the paper. Three dots between two sentences stand for words left out. |
| document | string | Title of the paper the words come from. |
| url | url | Address of the paper the words come from. |
| page | integer | Page of the PDF file, counted from its first. |
| read_day | date | Day on which this site read it. |

## Rows

All 18 rows.

| statement_id | subject | period | what | number | number_shown | exact_words | document | url | page | read_day |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| china-2020 | China | 2020 | Requests to send goods, software and technology to China, not counting technology shared inside the United States | 3754 | 3,754 | In 2020, BIS reviewed 3,754 export/re-export license applications (not including deemed export applications) for tangible items, software and technology valued at $112.6 billion for China. License application for China counted 9.8% of the World total by license count. BIS has approved 2,652 (70.6% of the total applications) for $35.7 billion, RWA totaled 925 for $76.5 billion. There were 177 denials valued at $0.5 billion. | U.S. Trade with China, 2020 | https://media.bis.gov/media/documents/2020-statistical-analysis-u.s.-trade-china.pdf | 1 | 2026-12-26 |
| china-2021 | China | 2021 | Requests to send goods, software and technology to China, not counting technology shared inside the United States | 5923 | 5,923 | In 2021, BIS reviewed 5,923 export/re-export license applications (not including deemed export applications) for tangible items, software and technology valued at $544.9 billion for China. BIS approved 3,990 applications (67.4% of the total applications) for $229.4 billion, RWA totaled 1,407 for $24.4 billion. There were 526 denials valued at $291.1 billion. | U.S. Trade with China, 2021 | https://media.bis.gov/media/documents/2021-statistical-analysis-u.s.-trade-china.pdf | 1 | 2026-12-26 |
| china-2022 | China | 2022 | Requests to send goods, software and technology to China, not counting technology shared inside the United States | 4553 | 4,553 | In 2022, for tangible items, software, and technology, excluding deemed exports, BIS reviewed 4,553 export/re-export license applications valued at $204.8 billion for China. BIS approved 3,249 applications (71.4% of the total applications) for $113.6 billion, RWA totaled 980 for $25.4 billion. There were 324 denials valued at $65.8 billion. | U.S. Trade with China, 2022 | https://media.bis.gov/media/documents/2022-statistical-analysis-u.s.-trade-china.pdf | 1 | 2026-12-26 |
| china-days-2021 | China | 2021 | Average days for requests to China | 81 | 81 days | In 2021, the average processing time for China was 81 calendar days. | U.S. Trade with China, 2021 | https://media.bis.gov/media/documents/2021-statistical-analysis-u.s.-trade-china.pdf | 1 | 2026-12-26 |
| china-days-2021-later | China | 2021 | Average days for requests to China in 2021, as printed a year later | 59 | 59 days | 2018 2019 2020 2021 2022 RWA 576 613 925 1407 980 Denied 77 130 177 526 324 Approved 2,879 2,666 2,640 3,984 3,249 Average Processing Time 43 77 52 59 79 (Calendar Days) | U.S. Trade with China, 2022 | https://media.bis.gov/media/documents/2022-statistical-analysis-u.s.-trade-china.pdf | 11 | 2026-12-26 |
| china-days-2022 | China | 2022 | Average days for requests to China | 79 | 79 days | In 2022, the average processing time for China was 79 calendar days. | U.S. Trade with China, 2022 | https://media.bis.gov/media/documents/2022-statistical-analysis-u.s.-trade-china.pdf | 1 | 2026-12-26 |
| china-days-2022-told | China | 2022 | Average days for requests to China, as told to Congress | 90 | About 90 days | In calendar year (CY) 2022, license applications for the PRC had an average processing time (APT) of approximately 90 days. This APT is significantly longer than the CY 2022 APT for non-PRC cases of 43 days. ... In CY 2022, licenses reviewed for the PRC comprised approximately 13 percent of all applications reviewed by BIS. | Testimony of Thea D. Rozman Kendler, Commerce Department, Dec. 12, 2023 | https://docs.house.gov/meetings/FA/FA17/20231212/116669/HMTG-118-FA17-Wstate-KendlerT-20231212.pdf | 3 | 2026-12-26 |
| china-days-2023-told | China | 2023 | Average days for requests to China, as told to Congress | 92 | About 92 days | In calendar year (CY) 2023, license applications for the PRC had an average processing time (APT) of approximately 92 days. This APT is significantly longer than the CY 2023 APT for non-PRC cases of approximately 31 days. Compared to CY 2021 APT for PRC cases of approximately 76 days, we see a 21% increase in just two years. ... In CY 2023, licenses reviewed for the PRC comprised approximately 11 percent of all applications reviewed by BIS. | Testimony of Thea D. Rozman Kendler, Commerce Department, July 25, 2024 | https://www.banking.senate.gov/wp-content/uploads/media/doc/kendler_testimony_7-25-24.pdf | 3 | 2026-12-27 |
| china-listed-2024 | China | 2018 to 2023 | Requests whose final version named a blacklisted party in China | 3934 | 3,934 | BIS and its interagency partners reviewed 3,934 license applications that involved a PRC-based Entity Listed party. Of this total, 2,641 licenses totaling approximately $335 billion were approved, and 1,293 licenses valued at $545 billion were either denied, revoked, or RWA. | Paper on China licensing, July 2024 | https://www.bis.gov/media/documents/7.2.2024-bis-summary-document-final | 6 | 2026-12-25 |
| china-peak-2021 | China | 2021 | Requests whose final version named a blacklisted party in China, in the peak year | 1751 | 1,751 | The number of applications involving Entity List parties in the PRC increased from 5 in 2018 to a high of 1,751 in 2021, accounting for approximately 28 percent of all license applications to the PRC. | Paper on China licensing, July 2024 | https://www.bis.gov/media/documents/7.2.2024-bis-summary-document-final | 6 | 2026-12-25 |
| china-police-2022 | China | “To date,” in the report for fiscal 2022 | Police and surveillance gear named in the report, for Chinese security agencies |  | No number | To date, BIS has received very few license applications for exports of such items to PRC security agencies and has denied all applications received, consistent with U.S. policy. | Annual Report, fiscal 2022 | https://www.bis.gov/media/documents/2022-annual-report.pdf | 36 | 2026-12-25 |
| chips-rule-2023 | Advanced chips | Fiscal 2023 | The chip rules of October 2022 |  | No number | The first rule (87 FR 62186) on advanced computing and semiconductor manufacturing imposes restrictive export controls on certain advanced computing semiconductor chips, transactions for supercomputer end-uses, and transactions involving certain entities on the Entity List. | Annual Report, fiscal 2023 | https://www.bis.gov/media/documents/bis-fiscal-year-2023-annual-report.pdf | 36 | 2026-12-25 |
| chips-h20-2025 | Advanced chips | 2025 | The office says it restricted Nvidia’s H20 and equal chips |  | No number | BIS restricted the export of the Nvidia H20 and equivalent chips, which the Biden Administration had allowed to be exported unlicensed and uncontrolled. | Annual Report to Congress, fiscal 2025 | https://www.bis.gov/media/documents/fy2025-bis-annual-report.pdf | 3 | 2026-12-25 |
| chips-fabs-2025 | Advanced chips | 2025 | The office says it began to require licenses to send chipmaking equipment and supplies to Korean- and Taiwanese-owned chip plants in China |  | No number | BIS closed a Biden-era loophole, which had allowed semiconductor manufacturing equipment and consumables to flow to Korean- and Taiwanese- owned fabs in China unlicensed. Now export licenses are required, and the capacity and technology level of the fabs are controlled. | Annual Report to Congress, fiscal 2025 | https://www.bis.gov/media/documents/fy2025-bis-annual-report.pdf | 3 | 2026-12-25 |
| listed-2022 | Blacklisted names | Fiscal 2022 | Licenses approved with a party on the blacklist | 916 | 916 | In FY 2022, 916 licenses were approved that contained parties verified as matches to this updated definition of proscribed persons. | Annual Report, fiscal 2022 | https://www.bis.gov/media/documents/2022-annual-report.pdf | 44 | 2026-12-25 |
| listed-2023 | Blacklisted names | Fiscal 2023 | Approved licenses flagged for names on a wider list | 353 | 353 | Of those approved licenses, 353 applications were flagged for potential matches to entities on the Consolidated Screening List, which includes restricted persons on a variety of lists maintained by the Departments of Commerce, State, and the Treasury. | Annual Report, fiscal 2023 | https://www.bis.gov/media/documents/bis-fiscal-year-2023-annual-report.pdf | 45 | 2026-12-25 |
| listed-biden | Blacklisted names | The Biden administration | Licenses for companies on the blacklist | 2100 | Over 2,100 | The Biden Administration granted over 2100 licenses for companies on the Entity List. The majority of these were for SMIC and Huawei. | Annual Report to Congress, fiscal 2025 | https://www.bis.gov/media/documents/fy2025-bis-annual-report.pdf | 3 | 2026-12-25 |
| listed-2025 | Blacklisted names | April to December 2025 | New licenses for companies on the blacklist | 16 | 16 | By contrast, in Q2 through Q4 2025, BIS granted only 16 new licenses to companies on the Entity List, and only for unique situations such as winding down operations in sanctioned countries. | Annual Report to Congress, fiscal 2025 | https://www.bis.gov/media/documents/fy2025-bis-annual-report.pdf | 3 | 2026-12-25 |
