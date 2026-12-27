# Other clients on Anthropic’s bills

Table `anthropic-bills-other-clients` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One bill named by number in Anthropic’s federal lobbying reports, with the other clients that named it.

Note: Naming the same bill shows no contact and no shared view.

- Rows: 41
- CSV: [anthropic-bills-other-clients.csv](anthropic-bills-other-clients.csv)
- Key: `measure_id`
- Shown on the site at: `#/analysis/anthropic-bills-other-clients`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| measure_id | ai-chip-bill-lobbying | measure_id | 35 | 6 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| measure_id | id | Congress and bill, such as us-119-HR3447. |
| bill | string | Number of the bill or resolution, such as H.R. 3447. |
| name | string | Name used on this site: for a few bills the name the reports print, otherwise the title in the official status file. For S. 4707 and S. 4728 it is the short title in the text. |
| introduced | date | Day of introduction. |
| package | string | Why the bill is set apart as a large package: defense, spending or budget bill by its title, or more than 200 pages. Blank for other bills. |
| listed | string | yes where the bill has a provision on AI or chip exports and is in ai-chip-bill-lobbying. |
| anthropic_quarters | list | Quarters in which Anthropic’s reports print the number. |
| anthropic_last | string | Last of those quarters. |
| other_clients | integer | Other clients whose reports print the number, in any quarter. |
| same_quarter | integer | Of these, clients that did so in a quarter when Anthropic did. |
| shared | string | yes where there is at least one other client. |
| congress_url | url | Address of the bill on congress.gov. |
| anthropic_report_url | url | Address of Anthropic’s latest report that prints the number. |

## Rows

All 41 rows.

| measure_id | bill | name | introduced | package | listed | anthropic_quarters | anthropic_last | other_clients | same_quarter | shared | congress_url | anthropic_report_url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| us-119-HR1 | H.R. 1 | One Big Beautiful Bill Act | 2025-05-20 | defense, spending or budget bill | yes | 2025 Q2 | 2025 Q2 | 2528 | 2331 | yes | https://www.congress.gov/bill/119th-congress/house-bill/1 | https://lda.gov/filings/public/filing/df03939f-9d1d-4d6f-8798-54d9204993d7/print/ |
| us-119-HR8800 | H.R. 8800 | National Defense Authorization Act for Fiscal Year 2027 | 2026-05-13 | defense, spending or budget bill | yes | 2026 Q3 | 2026 Q3 | 804 | 747 | yes | https://www.congress.gov/bill/119th-congress/house-bill/8800 | https://lda.gov/filings/public/filing/7b077098-cf19-45e1-a46c-f609c31f41de/print/ |
| us-118-HR2670 | H.R. 2670 | National Defense Authorization Act for Fiscal Year 2024 | 2023-04-18 | defense, spending or budget bill | yes | 2023 Q2; 2023 Q3; 2023 Q4 | 2023 Q4 | 757 | 730 | yes | https://www.congress.gov/bill/118th-congress/house-bill/2670 | https://lda.gov/filings/public/filing/f1b3cf6b-21d4-4f8b-a0e1-675ecb15ca9c/print/ |
| us-119-S2296 | S. 2296 | National Defense Authorization Act for Fiscal Year 2026 | 2025-07-15 | defense, spending or budget bill | yes | 2025 Q3 | 2025 Q3 | 722 | 635 | yes | https://www.congress.gov/bill/119th-congress/senate-bill/2296 | https://lda.gov/filings/public/filing/ba2fc44f-6b7a-42c0-abc8-a833ef824d69/print/ |
| us-119-S4784 | S. 4784 | National Defense Authorization Act for Fiscal Year 2027 | 2026-06-15 | defense, spending or budget bill | yes | 2026 Q3 | 2026 Q3 | 698 | 653 | yes | https://www.congress.gov/bill/119th-congress/senate-bill/4784 | https://lda.gov/filings/public/filing/7b077098-cf19-45e1-a46c-f609c31f41de/print/ |
| us-118-S2226 | S. 2226 | National Defense Authorization Act for Fiscal Year 2024 | 2023-07-11 | defense, spending or budget bill | yes | 2023 Q2; 2023 Q3; 2023 Q4 | 2023 Q4 | 608 | 588 | yes | https://www.congress.gov/bill/118th-congress/senate-bill/2226 | https://lda.gov/filings/public/filing/f1b3cf6b-21d4-4f8b-a0e1-675ecb15ca9c/print/ |
| us-118-S2321 | S. 2321 | Commerce, Justice, Science, and Related Agencies Appropriations Act, 2024 | 2023-07-13 | defense, spending or budget bill | no | 2023 Q2; 2023 Q3; 2023 Q4 | 2023 Q4 | 268 | 256 | yes | https://www.congress.gov/bill/118th-congress/senate-bill/2321 | https://lda.gov/filings/public/filing/f1b3cf6b-21d4-4f8b-a0e1-675ecb15ca9c/print/ |
| us-119-HR4776 | H.R. 4776 | SPEED Act | 2025-07-25 |  | no | 2025 Q4 | 2025 Q4 | 230 | 193 | yes | https://www.congress.gov/bill/119th-congress/house-bill/4776 | https://lda.gov/filings/public/filing/f1f12efe-e53f-4396-886b-2fb674e4e22e/print/ |
| us-119-S1071 | S. 1071 | National Defense Authorization Act for Fiscal Year 2026 | 2025-03-14 | defense, spending or budget bill | yes | 2025 Q4 | 2025 Q4 | 151 | 141 | yes | https://www.congress.gov/bill/119th-congress/senate-bill/1071 | https://lda.gov/filings/public/filing/b0e6f976-3cb6-499d-885e-9ae42150c81e/print/ |
| us-119-HR9340 | H.R. 9340 | Ratepayer Protection Act | 2026-06-18 |  | no | 2026 Q3 | 2026 Q3 | 81 | 77 | yes | https://www.congress.gov/bill/119th-congress/house-bill/9340 | https://lda.gov/filings/public/filing/d0b9f104-2212-4fcc-8304-5c978c366768/print/ |
| us-119-HR7757 | H.R. 7757 | KIDS Act | 2026-03-03 |  | yes | 2026 Q1; 2026 Q2 | 2026 Q2 | 73 | 65 | yes | https://www.congress.gov/bill/119th-congress/house-bill/7757 | https://lda.gov/filings/public/filing/812e5787-90df-48ef-a801-500468d63047/print/ |
| us-119-S1748 | S. 1748 | Kids Online Safety Act | 2025-05-14 |  | yes | 2026 Q3 | 2026 Q3 | 66 | 59 | yes | https://www.congress.gov/bill/119th-congress/senate-bill/1748 | https://lda.gov/filings/public/filing/d0b9f104-2212-4fcc-8304-5c978c366768/print/ |
| us-118-S2714 | S. 2714 | CREATE AI Act of 2024 | 2023-07-27 |  | yes | 2023 Q3; 2023 Q4; 2024 Q3; 2024 Q4 | 2024 Q4 | 39 | 39 | yes | https://www.congress.gov/bill/118th-congress/senate-bill/2714 | https://lda.gov/filings/public/filing/1c17fdd1-10f1-465f-8368-06fa84557e1d/print/ |
| us-119-HR8170 | H.R. 8170 | MATCH Act | 2026-04-02 |  | yes | 2026 Q2; 2026 Q3 | 2026 Q3 | 35 | 35 | yes | https://www.congress.gov/bill/119th-congress/house-bill/8170 | https://lda.gov/filings/public/filing/d0b9f104-2212-4fcc-8304-5c978c366768/print/ |
| us-119-HR3447 | H.R. 3447 | Chip Security Act | 2025-05-15 |  | yes | 2026 Q2; 2026 Q3 | 2026 Q3 | 34 | 31 | yes | https://www.congress.gov/bill/119th-congress/house-bill/3447 | https://lda.gov/filings/public/filing/2cc797fa-e091-4272-96a3-bc0f11dc1c3e/print/ |
| us-119-S4615 | S. 4615 | Intelligence Authorization Act for Fiscal Year 2027 | 2026-05-20 |  | yes | 2026 Q2 | 2026 Q2 | 34 | 27 | yes | https://www.congress.gov/bill/119th-congress/senate-bill/4615 | https://lda.gov/filings/public/filing/812e5787-90df-48ef-a801-500468d63047/print/ |
| us-118-HR5077 | H.R. 5077 | CREATE AI Act of 2023 | 2023-07-28 |  | yes | 2023 Q3; 2023 Q4; 2024 Q3; 2024 Q4 | 2024 Q4 | 33 | 33 | yes | https://www.congress.gov/bill/118th-congress/house-bill/5077 | https://lda.gov/filings/public/filing/1c17fdd1-10f1-465f-8368-06fa84557e1d/print/ |
| us-119-S1705 | S. 1705 | Chip Security Act | 2025-05-08 |  | yes | 2026 Q2; 2026 Q3 | 2026 Q3 | 32 | 29 | yes | https://www.congress.gov/bill/119th-congress/senate-bill/1705 | https://lda.gov/filings/public/filing/d0b9f104-2212-4fcc-8304-5c978c366768/print/ |
| us-119-S5028 | S. 5028 | Ratepayer Protection Act | 2026-07-16 |  | no | 2026 Q3 | 2026 Q3 | 30 | 30 | yes | https://www.congress.gov/bill/119th-congress/senate-bill/5028 | https://lda.gov/filings/public/filing/d0b9f104-2212-4fcc-8304-5c978c366768/print/ |
| us-119-S3062 | S. 3062 | GUARD Act | 2025-10-28 |  | yes | 2026 Q2; 2026 Q3 | 2026 Q3 | 29 | 26 | yes | https://www.congress.gov/bill/119th-congress/senate-bill/3062 | https://lda.gov/filings/public/filing/d0b9f104-2212-4fcc-8304-5c978c366768/print/ |
| us-119-HR6875 | H.R. 6875 | AI OVERWATCH Act | 2025-12-18 |  | yes | 2026 Q1; 2026 Q2; 2026 Q3 | 2026 Q3 | 28 | 28 | yes | https://www.congress.gov/bill/119th-congress/house-bill/6875 | https://lda.gov/filings/public/filing/d0b9f104-2212-4fcc-8304-5c978c366768/print/ |
| us-118-S4178 | S. 4178 | Future of Artificial Intelligence Innovation Act of 2024 | 2024-04-18 |  | yes | 2024 Q3; 2024 Q4 | 2024 Q4 | 24 | 23 | yes | https://www.congress.gov/bill/118th-congress/senate-bill/4178 | https://lda.gov/filings/public/filing/1c17fdd1-10f1-465f-8368-06fa84557e1d/print/ |
| us-119-HR9925 | H.R. 9925 | FRONTIER Act | 2026-07-23 |  | yes | 2026 Q3 | 2026 Q3 | 24 | 24 | yes | https://www.congress.gov/bill/119th-congress/house-bill/9925 | https://lda.gov/filings/public/filing/d0b9f104-2212-4fcc-8304-5c978c366768/print/ |
| us-119-HR5885 | H.R. 5885 | GAIN AI Act of 2025 | 2025-10-31 |  | yes | 2025 Q4 | 2025 Q4 | 18 | 17 | yes | https://www.congress.gov/bill/119th-congress/house-bill/5885 | https://lda.gov/filings/public/filing/f1f12efe-e53f-4396-886b-2fb674e4e22e/print/ |
| us-119-S4281 | S. 4281 | Multilateral Alignment of Technology Controls on Hardware (MATCH) Act | 2026-04-13 |  | yes | 2026 Q2; 2026 Q3 | 2026 Q3 | 17 | 17 | yes | https://www.congress.gov/bill/119th-congress/senate-bill/4281 | https://lda.gov/filings/public/filing/d0b9f104-2212-4fcc-8304-5c978c366768/print/ |
| us-118-HR9497 | H.R. 9497 | AI Advancement and Reliability Act of 2024 | 2024-09-09 |  | yes | 2024 Q3; 2024 Q4 | 2024 Q4 | 14 | 14 | yes | https://www.congress.gov/bill/118th-congress/house-bill/9497 | https://lda.gov/filings/public/filing/1c17fdd1-10f1-465f-8368-06fa84557e1d/print/ |
| us-119-S3150 | S. 3150 | GAIN AI Act of 2025 | 2025-11-06 |  | yes | 2025 Q4 | 2025 Q4 | 14 | 12 | yes | https://www.congress.gov/bill/119th-congress/senate-bill/3150 | https://lda.gov/filings/public/filing/b0e6f976-3cb6-499d-885e-9ae42150c81e/print/ |
| us-119-S4456 | S. 4456 | AI OVERWATCH Act | 2026-04-30 |  | yes | 2026 Q2; 2026 Q3 | 2026 Q3 | 12 | 12 | yes | https://www.congress.gov/bill/119th-congress/senate-bill/4456 | https://lda.gov/filings/public/filing/2cc797fa-e091-4272-96a3-bc0f11dc1c3e/print/ |
| us-119-HR5360 | H.R. 5360 | AWARE Act | 2025-09-15 |  | yes | 2026 Q3 | 2026 Q3 | 10 | 7 | yes | https://www.congress.gov/bill/119th-congress/house-bill/5360 | https://lda.gov/filings/public/filing/d0b9f104-2212-4fcc-8304-5c978c366768/print/ |
| us-119-S4046 | S. 4046 | Economy of the Future Commission Act of 2026 | 2026-03-11 |  | yes | 2026 Q1; 2026 Q2 | 2026 Q2 | 10 | 8 | yes | https://www.congress.gov/bill/119th-congress/senate-bill/4046 | https://lda.gov/filings/public/filing/812e5787-90df-48ef-a801-500468d63047/print/ |
| us-119-HR7688 | H.R. 7688 | DPA Modernization Act of 2026 | 2026-02-25 |  | no | 2026 Q3 | 2026 Q3 | 6 | 5 | yes | https://www.congress.gov/bill/119th-congress/house-bill/7688 | https://lda.gov/filings/public/filing/d0b9f104-2212-4fcc-8304-5c978c366768/print/ |
| us-119-S4728 | S. 4728 | Combat Emerging Threats to Critical Infrastructure Act of 2026 | 2026-06-10 |  | yes | 2026 Q2 | 2026 Q2 | 5 | 5 | yes | https://www.congress.gov/bill/119th-congress/senate-bill/4728 | https://lda.gov/filings/public/filing/812e5787-90df-48ef-a801-500468d63047/print/ |
| us-119-S3108 | S. 3108 | AI-Related Job Impacts Clarity Act | 2025-11-05 |  | yes | 2026 Q2 | 2026 Q2 | 4 | 4 | yes | https://www.congress.gov/bill/119th-congress/senate-bill/3108 | https://lda.gov/filings/public/filing/812e5787-90df-48ef-a801-500468d63047/print/ |
| us-119-S4476 | S. 4476 | Workforce Transparency Act of 2026 | 2026-04-30 |  | yes | 2026 Q2 | 2026 Q2 | 4 | 3 | yes | https://www.congress.gov/bill/119th-congress/senate-bill/4476 | https://lda.gov/filings/public/filing/812e5787-90df-48ef-a801-500468d63047/print/ |
| us-119-S5051 | S. 5051 | AI AGENT Act of 2026 | 2026-07-21 |  | yes | 2026 Q3 | 2026 Q3 | 4 | 4 | yes | https://www.congress.gov/bill/119th-congress/senate-bill/5051 | https://lda.gov/filings/public/filing/d0b9f104-2212-4fcc-8304-5c978c366768/print/ |
| us-119-S5252 | S. 5252 | BLADE Act | 2026-08-05 |  | yes | 2026 Q3 | 2026 Q3 | 4 | 4 | yes | https://www.congress.gov/bill/119th-congress/senate-bill/5252 | https://lda.gov/filings/public/filing/d0b9f104-2212-4fcc-8304-5c978c366768/print/ |
| us-119-S3741 | S. 3741 | Biosecurity Modernization and Innovation Act of 2026 | 2026-01-29 |  | no | 2026 Q3 | 2026 Q3 | 3 | 3 | yes | https://www.congress.gov/bill/119th-congress/senate-bill/3741 | https://lda.gov/filings/public/filing/d0b9f104-2212-4fcc-8304-5c978c366768/print/ |
| us-119-S5105 | S. 5105 | Collaboration on Adversarial Threats and Security Risks Act | 2026-07-23 |  | yes | 2026 Q3 | 2026 Q3 | 3 | 3 | yes | https://www.congress.gov/bill/119th-congress/senate-bill/5105 | https://lda.gov/filings/public/filing/d0b9f104-2212-4fcc-8304-5c978c366768/print/ |
| us-119-S5061 | S. 5061 | Secure A.I. Development Act of 2026 | 2026-07-21 |  | yes | 2026 Q3 | 2026 Q3 | 1 | 1 | yes | https://www.congress.gov/bill/119th-congress/senate-bill/5061 | https://lda.gov/filings/public/filing/d0b9f104-2212-4fcc-8304-5c978c366768/print/ |
| us-119-S4656 | S. 4656 | Secure and Accountable Military AI Act of 2026 | 2026-06-02 |  | yes | 2026 Q2 | 2026 Q2 | 0 | 0 | no | https://www.congress.gov/bill/119th-congress/senate-bill/4656 | https://lda.gov/filings/public/filing/812e5787-90df-48ef-a801-500468d63047/print/ |
| us-119-S4707 | S. 4707 | Responsible Artificial Intelligence Defense Act of 2026 | 2026-06-08 |  | yes | 2026 Q2 | 2026 Q2 | 0 | 0 | no | https://www.congress.gov/bill/119th-congress/senate-bill/4707 | https://lda.gov/filings/public/filing/812e5787-90df-48ef-a801-500468d63047/print/ |
