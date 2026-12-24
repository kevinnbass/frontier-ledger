# Federal awards to policy groups, by year

Table `policy-group-federal-years` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One group in one federal fiscal year.

Note: The same money as policy-group-federal-awards. Read from USAspending.gov on Dec. 23, 2026.

- Rows: 66
- CSV: [policy-group-federal-years.csv](policy-group-federal-years.csv)
- Key: `group_year`
- Shown on the site at: `#/analysis/rand-and-think-tanks-federal-money`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| organization_id | organizations | organization_id | 36 | 0 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| group_year | id | Key: recipient number and fiscal year. |
| group | string | Name of the group on this site. |
| organization_id | id | Key in the organizations table, where the group has one. |
| fiscal_year | year | Federal fiscal year, which ends on September 30. |
| obligated_usd | usd | Money all agencies committed in the year, less what they took back, as shown on Dec. 23, 2026. |
| contracts_usd | usd | The part in contracts. |
| grants_usd | usd | The part in grants and cooperative agreements. |
| other_usd | usd | The part in other awards. |
| defense_usd | usd | The part from the Department of Defense. |
| health_usd | usd | The part from the Department of Health and Human Services. |
| homeland_usd | usd | The part from the Department of Homeland Security. |
| elsewhere_usd | usd | The part from all other agencies. |
| recipient_url | url | Page of the recipient on USAspending.gov. |

## Rows

All 66 rows.

| group_year | group | organization_id | fiscal_year | obligated_usd | contracts_usd | grants_usd | other_usd | defense_usd | health_usd | homeland_usd | elsewhere_usd | recipient_url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| YY46Q97AEZA8-2021 | RAND Corporation | rand | 2021 | 294163702.10 | 252400021.18 | 41763680.92 | 0.00 | 157548924.06 | 61963750.82 | 66846523.93 | 7804503.29 | https://www.usaspending.gov/recipient/c2e789dd-a647-f435-a418-0a918163d623-C/all |
| YY46Q97AEZA8-2022 | RAND Corporation | rand | 2022 | 300248037.31 | 257987701.02 | 42260336.29 | 0.00 | 169531239.94 | 47873328.98 | 71865881.84 | 10977586.55 | https://www.usaspending.gov/recipient/c2e789dd-a647-f435-a418-0a918163d623-C/all |
| YY46Q97AEZA8-2023 | RAND Corporation | rand | 2023 | 347917973.42 | 304321184.17 | 43596789.25 | 0.00 | 170600435.29 | 81856841.44 | 84489992.41 | 10970704.28 | https://www.usaspending.gov/recipient/c2e789dd-a647-f435-a418-0a918163d623-C/all |
| YY46Q97AEZA8-2024 | RAND Corporation | rand | 2024 | 323885184.59 | 266473926.56 | 56044393.03 | 1366865.00 | 181029578.25 | 61795269.76 | 71084869.90 | 9975466.68 | https://www.usaspending.gov/recipient/c2e789dd-a647-f435-a418-0a918163d623-C/all |
| YY46Q97AEZA8-2025 | RAND Corporation | rand | 2025 | 198972402.39 | 159279690.31 | 37570975.08 | 2121737.00 | 138350716.93 | 49545866.05 | 5377458.36 | 5698361.05 | https://www.usaspending.gov/recipient/c2e789dd-a647-f435-a418-0a918163d623-C/all |
| YY46Q97AEZA8-2026 | RAND Corporation | rand | 2026 | 211048000.63 | 176195576.94 | 33666212.69 | 1186211.00 | 134150668.67 | 59366065.97 | 13282561.17 | 4248704.82 | https://www.usaspending.gov/recipient/c2e789dd-a647-f435-a418-0a918163d623-C/all |
| RR8UQXKMLP31-2021 | Center for a New American Security | cnas | 2021 | 2531382.20 | 2531382.20 | 0.00 | 0.00 | 2531382.20 | 0.00 | 0.00 | 0.00 | https://www.usaspending.gov/recipient/369aff15-d1c8-8431-17c8-5d028a5aadd6-C/all |
| RR8UQXKMLP31-2022 | Center for a New American Security | cnas | 2022 | 370966.88 | 370966.88 | 0.00 | 0.00 | 370966.88 | 0.00 | 0.00 | 0.00 | https://www.usaspending.gov/recipient/369aff15-d1c8-8431-17c8-5d028a5aadd6-C/all |
| RR8UQXKMLP31-2023 | Center for a New American Security | cnas | 2023 | 947267.19 | 947267.19 | 0.00 | 0.00 | 947267.19 | 0.00 | 0.00 | 0.00 | https://www.usaspending.gov/recipient/369aff15-d1c8-8431-17c8-5d028a5aadd6-C/all |
| RR8UQXKMLP31-2024 | Center for a New American Security | cnas | 2024 | 323775.58 | 323775.58 | 0.00 | 0.00 | 323775.58 | 0.00 | 0.00 | 0.00 | https://www.usaspending.gov/recipient/369aff15-d1c8-8431-17c8-5d028a5aadd6-C/all |
| RR8UQXKMLP31-2025 | Center for a New American Security | cnas | 2025 | 215977.73 | 215977.73 | 0.00 | 0.00 | 215977.73 | 0.00 | 0.00 | 0.00 | https://www.usaspending.gov/recipient/369aff15-d1c8-8431-17c8-5d028a5aadd6-C/all |
| RR8UQXKMLP31-2026 | Center for a New American Security | cnas | 2026 | 84817.90 | -21339.10 | 106157.00 | 0.00 | 84817.90 | 0.00 | 0.00 | 0.00 | https://www.usaspending.gov/recipient/369aff15-d1c8-8431-17c8-5d028a5aadd6-C/all |
| C6E3PJFLXJW8-2021 | Hudson Institute | hudson | 2021 | 1370619.90 | 1370619.90 | 0.00 | 0.00 | 1370619.90 | 0.00 | 0.00 | 0.00 | https://www.usaspending.gov/recipient/4d3eb66c-6bdc-09e4-ec0f-c8d885e6cab6-C/all |
| C6E3PJFLXJW8-2022 | Hudson Institute | hudson | 2022 | 768252.40 | 768252.40 | 0.00 | 0.00 | 768252.40 | 0.00 | 0.00 | 0.00 | https://www.usaspending.gov/recipient/4d3eb66c-6bdc-09e4-ec0f-c8d885e6cab6-C/all |
| C6E3PJFLXJW8-2023 | Hudson Institute | hudson | 2023 | 116914.22 | 116914.22 | 0.00 | 0.00 | 116914.22 | 0.00 | 0.00 | 0.00 | https://www.usaspending.gov/recipient/4d3eb66c-6bdc-09e4-ec0f-c8d885e6cab6-C/all |
| C6E3PJFLXJW8-2024 | Hudson Institute | hudson | 2024 | 64349.00 | 64349.00 | 0.00 | 0.00 | 64349.00 | 0.00 | 0.00 | 0.00 | https://www.usaspending.gov/recipient/4d3eb66c-6bdc-09e4-ec0f-c8d885e6cab6-C/all |
| C6E3PJFLXJW8-2025 | Hudson Institute | hudson | 2025 | -175766.58 | -175766.58 | 0.00 | 0.00 | -175766.58 | 0.00 | 0.00 | 0.00 | https://www.usaspending.gov/recipient/4d3eb66c-6bdc-09e4-ec0f-c8d885e6cab6-C/all |
| C6E3PJFLXJW8-2026 | Hudson Institute | hudson | 2026 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | https://www.usaspending.gov/recipient/4d3eb66c-6bdc-09e4-ec0f-c8d885e6cab6-C/all |
| K487W9WBD9U1-2021 | Carnegie Endowment for International Peace | carnegie | 2021 | 41827.19 | 0.00 | 41827.19 | 0.00 | -8172.81 | 0.00 | 0.00 | 50000.00 | https://www.usaspending.gov/recipient/19ec9476-46c3-1d7d-9a43-97e33cfee23a-C/all |
| K487W9WBD9U1-2022 | Carnegie Endowment for International Peace | carnegie | 2022 | 75000.00 | 75000.00 | 0.00 | 0.00 | 75000.00 | 0.00 | 0.00 | 0.00 | https://www.usaspending.gov/recipient/19ec9476-46c3-1d7d-9a43-97e33cfee23a-C/all |
| K487W9WBD9U1-2023 | Carnegie Endowment for International Peace | carnegie | 2023 | 647460.04 | 155870.04 | 491590.00 | 0.00 | 155870.04 | 0.00 | 0.00 | 491590.00 | https://www.usaspending.gov/recipient/19ec9476-46c3-1d7d-9a43-97e33cfee23a-C/all |
| K487W9WBD9U1-2024 | Carnegie Endowment for International Peace | carnegie | 2024 | 247469.00 | 0.00 | 247469.00 | 0.00 | 0.00 | 0.00 | 0.00 | 247469.00 | https://www.usaspending.gov/recipient/19ec9476-46c3-1d7d-9a43-97e33cfee23a-C/all |
| K487W9WBD9U1-2025 | Carnegie Endowment for International Peace | carnegie | 2025 | 100000.00 | 0.00 | 100000.00 | 0.00 | 0.00 | 0.00 | 0.00 | 100000.00 | https://www.usaspending.gov/recipient/19ec9476-46c3-1d7d-9a43-97e33cfee23a-C/all |
| K487W9WBD9U1-2026 | Carnegie Endowment for International Peace | carnegie | 2026 | 228882.00 | 0.00 | 228882.00 | 0.00 | 228882.00 | 0.00 | 0.00 | 0.00 | https://www.usaspending.gov/recipient/19ec9476-46c3-1d7d-9a43-97e33cfee23a-C/all |
| KHMQUXDA2K33-2021 | Federation of American Scientists |  | 2021 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | https://www.usaspending.gov/recipient/e7b6a94f-ed58-9154-d50b-b9cb840a09cd-C/all |
| KHMQUXDA2K33-2022 | Federation of American Scientists |  | 2022 | 486827.70 | 486827.70 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 486827.70 | https://www.usaspending.gov/recipient/e7b6a94f-ed58-9154-d50b-b9cb840a09cd-C/all |
| KHMQUXDA2K33-2023 | Federation of American Scientists |  | 2023 | 201492.22 | 201492.22 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 201492.22 | https://www.usaspending.gov/recipient/e7b6a94f-ed58-9154-d50b-b9cb840a09cd-C/all |
| KHMQUXDA2K33-2024 | Federation of American Scientists |  | 2024 | 313175.80 | 100000.00 | 213175.80 | 0.00 | 0.00 | 0.00 | 0.00 | 313175.80 | https://www.usaspending.gov/recipient/e7b6a94f-ed58-9154-d50b-b9cb840a09cd-C/all |
| KHMQUXDA2K33-2025 | Federation of American Scientists |  | 2025 | -134981.29 | -134981.29 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | -134981.29 | https://www.usaspending.gov/recipient/e7b6a94f-ed58-9154-d50b-b9cb840a09cd-C/all |
| KHMQUXDA2K33-2026 | Federation of American Scientists |  | 2026 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | https://www.usaspending.gov/recipient/e7b6a94f-ed58-9154-d50b-b9cb840a09cd-C/all |
| WDKKWWMF1AK4-2021 | OpenMined | openmined | 2021 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | https://www.usaspending.gov/recipient/04359591-7e86-fa8e-af29-2dc10d9375ac-C/all |
| WDKKWWMF1AK4-2022 | OpenMined | openmined | 2022 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | https://www.usaspending.gov/recipient/04359591-7e86-fa8e-af29-2dc10d9375ac-C/all |
| WDKKWWMF1AK4-2023 | OpenMined | openmined | 2023 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | https://www.usaspending.gov/recipient/04359591-7e86-fa8e-af29-2dc10d9375ac-C/all |
| WDKKWWMF1AK4-2024 | OpenMined | openmined | 2024 | 499656.25 | 499656.25 | 0.00 | 0.00 | 0.00 | 0.00 | 499656.25 | 0.00 | https://www.usaspending.gov/recipient/04359591-7e86-fa8e-af29-2dc10d9375ac-C/all |
| WDKKWWMF1AK4-2025 | OpenMined | openmined | 2025 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | https://www.usaspending.gov/recipient/04359591-7e86-fa8e-af29-2dc10d9375ac-C/all |
| WDKKWWMF1AK4-2026 | OpenMined | openmined | 2026 | -147858.56 | -147858.56 | 0.00 | 0.00 | 0.00 | 0.00 | -147858.56 | 0.00 | https://www.usaspending.gov/recipient/04359591-7e86-fa8e-af29-2dc10d9375ac-C/all |
| PKQCBC6GGWF9-2021 | SecureBio | securebio | 2021 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | https://www.usaspending.gov/recipient/4a433f4a-7d8d-bbde-5657-ed8811bdad9c-C/all |
| PKQCBC6GGWF9-2022 | SecureBio | securebio | 2022 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | https://www.usaspending.gov/recipient/4a433f4a-7d8d-bbde-5657-ed8811bdad9c-C/all |
| PKQCBC6GGWF9-2023 | SecureBio | securebio | 2023 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | https://www.usaspending.gov/recipient/4a433f4a-7d8d-bbde-5657-ed8811bdad9c-C/all |
| PKQCBC6GGWF9-2024 | SecureBio | securebio | 2024 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | https://www.usaspending.gov/recipient/4a433f4a-7d8d-bbde-5657-ed8811bdad9c-C/all |
| PKQCBC6GGWF9-2025 | SecureBio | securebio | 2025 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | https://www.usaspending.gov/recipient/4a433f4a-7d8d-bbde-5657-ed8811bdad9c-C/all |
| PKQCBC6GGWF9-2026 | SecureBio | securebio | 2026 | 331800.00 | 331800.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 331800.00 | https://www.usaspending.gov/recipient/4a433f4a-7d8d-bbde-5657-ed8811bdad9c-C/all |
| MTDDMV62MQ35-2021 | SeedAI |  | 2021 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | https://www.usaspending.gov/recipient/0054b411-beb9-6a73-ef0b-f94c8739ce77-R/all |
| MTDDMV62MQ35-2022 | SeedAI |  | 2022 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | https://www.usaspending.gov/recipient/0054b411-beb9-6a73-ef0b-f94c8739ce77-R/all |
| MTDDMV62MQ35-2023 | SeedAI |  | 2023 | 148055.00 | 0.00 | 148055.00 | 0.00 | 0.00 | 0.00 | 0.00 | 148055.00 | https://www.usaspending.gov/recipient/0054b411-beb9-6a73-ef0b-f94c8739ce77-R/all |
| MTDDMV62MQ35-2024 | SeedAI |  | 2024 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | https://www.usaspending.gov/recipient/0054b411-beb9-6a73-ef0b-f94c8739ce77-R/all |
| MTDDMV62MQ35-2025 | SeedAI |  | 2025 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | https://www.usaspending.gov/recipient/0054b411-beb9-6a73-ef0b-f94c8739ce77-R/all |
| MTDDMV62MQ35-2026 | SeedAI |  | 2026 | 100000.00 | 0.00 | 100000.00 | 0.00 | 0.00 | 0.00 | 0.00 | 100000.00 | https://www.usaspending.gov/recipient/0054b411-beb9-6a73-ef0b-f94c8739ce77-R/all |
| C78XLXG36615-2021 | Speculative Technologies |  | 2021 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | https://www.usaspending.gov/recipient/7fadc667-dfb5-865c-5129-102e941ec480-C/all |
| C78XLXG36615-2022 | Speculative Technologies |  | 2022 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | https://www.usaspending.gov/recipient/7fadc667-dfb5-865c-5129-102e941ec480-C/all |
| C78XLXG36615-2023 | Speculative Technologies |  | 2023 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | https://www.usaspending.gov/recipient/7fadc667-dfb5-865c-5129-102e941ec480-C/all |
| C78XLXG36615-2024 | Speculative Technologies |  | 2024 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | https://www.usaspending.gov/recipient/7fadc667-dfb5-865c-5129-102e941ec480-C/all |
| C78XLXG36615-2025 | Speculative Technologies |  | 2025 | 100000.00 | 0.00 | 0.00 | 100000.00 | 100000.00 | 0.00 | 0.00 | 0.00 | https://www.usaspending.gov/recipient/7fadc667-dfb5-865c-5129-102e941ec480-C/all |
| C78XLXG36615-2026 | Speculative Technologies |  | 2026 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | https://www.usaspending.gov/recipient/7fadc667-dfb5-865c-5129-102e941ec480-C/all |
| UHPBCM47DDK5-2021 | Center for Strategic and International Studies |  | 2021 | 4017735.21 | 1830603.16 | 2187132.05 | 0.00 | 1469211.41 | 0.00 | 0.00 | 2548523.80 | https://www.usaspending.gov/recipient/e8b177ca-d037-7924-5e33-9111047a0d09-C/all |
| UHPBCM47DDK5-2022 | Center for Strategic and International Studies |  | 2022 | 5363088.32 | 3073963.95 | 2289124.37 | 0.00 | 2399445.95 | 0.00 | 0.00 | 2963642.37 | https://www.usaspending.gov/recipient/e8b177ca-d037-7924-5e33-9111047a0d09-C/all |
| UHPBCM47DDK5-2023 | Center for Strategic and International Studies |  | 2023 | 4732110.89 | 2564257.39 | 2167853.50 | 0.00 | 2008819.45 | 0.00 | 0.00 | 2723291.44 | https://www.usaspending.gov/recipient/e8b177ca-d037-7924-5e33-9111047a0d09-C/all |
| UHPBCM47DDK5-2024 | Center for Strategic and International Studies |  | 2024 | 4657640.60 | 2266262.90 | 2391377.70 | 0.00 | 2415357.19 | 0.00 | 0.00 | 2242283.41 | https://www.usaspending.gov/recipient/e8b177ca-d037-7924-5e33-9111047a0d09-C/all |
| UHPBCM47DDK5-2025 | Center for Strategic and International Studies |  | 2025 | 2998933.31 | 1389557.75 | 902375.56 | 707000.00 | 2374961.76 | 0.00 | 0.00 | 623971.55 | https://www.usaspending.gov/recipient/e8b177ca-d037-7924-5e33-9111047a0d09-C/all |
| UHPBCM47DDK5-2026 | Center for Strategic and International Studies |  | 2026 | 1294657.24 | 128749.12 | 349908.12 | 816000.00 | 834749.12 | 0.00 | 0.00 | 459908.12 | https://www.usaspending.gov/recipient/e8b177ca-d037-7924-5e33-9111047a0d09-C/all |
| DRF8L4LUMKK8-2021 | Brookings Institution |  | 2021 | 425000.00 | 0.00 | 425000.00 | 0.00 | 0.00 | 0.00 | 0.00 | 425000.00 | https://www.usaspending.gov/recipient/368ea1f8-b52f-4476-55de-a94f824fb0ce-C/all |
| DRF8L4LUMKK8-2022 | Brookings Institution |  | 2022 | 868000.00 | -4500.00 | 872500.00 | 0.00 | 0.00 | -4500.00 | 0.00 | 872500.00 | https://www.usaspending.gov/recipient/368ea1f8-b52f-4476-55de-a94f824fb0ce-C/all |
| DRF8L4LUMKK8-2023 | Brookings Institution |  | 2023 | 93962.00 | 0.00 | 93962.00 | 0.00 | 0.00 | 0.00 | 0.00 | 93962.00 | https://www.usaspending.gov/recipient/368ea1f8-b52f-4476-55de-a94f824fb0ce-C/all |
| DRF8L4LUMKK8-2024 | Brookings Institution |  | 2024 | 583940.71 | 0.00 | 583940.71 | 0.00 | 0.00 | 0.00 | 0.00 | 583940.71 | https://www.usaspending.gov/recipient/368ea1f8-b52f-4476-55de-a94f824fb0ce-C/all |
| DRF8L4LUMKK8-2025 | Brookings Institution |  | 2025 | 926769.56 | 0.00 | 926769.56 | 0.00 | 0.00 | 0.00 | 0.00 | 926769.56 | https://www.usaspending.gov/recipient/368ea1f8-b52f-4476-55de-a94f824fb0ce-C/all |
| DRF8L4LUMKK8-2026 | Brookings Institution |  | 2026 | 583239.44 | 0.00 | 583239.44 | 0.00 | 375006.00 | 0.00 | 0.00 | 208233.44 | https://www.usaspending.gov/recipient/368ea1f8-b52f-4476-55de-a94f824fb0ce-C/all |
