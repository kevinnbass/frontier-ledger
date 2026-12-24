# Federal awards to policy groups, six years

Table `policy-group-federal-totals` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One group with its federal awards of six fiscal years.

Note: The same money as policy-group-federal-years. A list of groups named on this site, not of all think tanks. Georgetown University, the host of CSET, is left out: the record shows the whole university. Money that reaches a group through another recipient is not in it.

- Rows: 11
- CSV: [policy-group-federal-totals.csv](policy-group-federal-totals.csv)
- Key: `recipient_uei`
- Shown on the site at: `#/analysis/rand-and-think-tanks-federal-money`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| organization_id | organizations | organization_id | 6 | 0 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| recipient_uei | id | The government’s number for the recipient. |
| group | string | Name of the group on this site. |
| organization_id | id | Key in the organizations table, where the group has one. |
| name_on_record | string | Name of the recipient on USAspending.gov. |
| part | string | RAND, or Other group for the rest. |
| six_years_usd | usd | Money committed in fiscal years 2021 through 2026, less what was taken back. |
| fiscal_2025_usd | usd | The part of fiscal year 2025. |
| fiscal_2026_usd | usd | The part of fiscal year 2026, which ended on September 30, 2026. |
| contracts_usd | usd | The part of the six years in contracts. |
| grants_usd | usd | The part of the six years in grants and cooperative agreements. |
| other_usd | usd | The part of the six years in other awards. |
| largest_agency | string | Agency with the largest sum over the six years. |
| largest_agency_usd | usd | Sum of that agency. |
| coefficient_awards_usd | usd | Awards to the group dated 2021 to 2026 on Coefficient Giving’s list as saved on Dec. 17, 2026, all subjects. Private money in calendar years, never to be added to the federal sums. |
| coefficient_awards | integer | Number of those awards. |
| coefficient_shown | string | The two figures in one line, or None found. |
| recipient_url | url | Page of the recipient on USAspending.gov. |
| read_utc | string | When the record was read. |

## Rows

All 11 rows.

| recipient_uei | group | organization_id | name_on_record | part | six_years_usd | fiscal_2025_usd | fiscal_2026_usd | contracts_usd | grants_usd | other_usd | largest_agency | largest_agency_usd | coefficient_awards_usd | coefficient_awards | coefficient_shown | recipient_url | read_utc |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| YY46Q97AEZA8 | RAND Corporation | rand | THE RAND CORPORATION | RAND | 1676235300.44 | 198972402.39 | 211048000.63 | 1416658100.18 | 254902387.26 | 4674813.00 | Department of Defense | 951211563.14 | 86925000 | 16 | $86,925,000 in 16 awards | https://www.usaspending.gov/recipient/c2e789dd-a647-f435-a418-0a918163d623-C/all | 2026-12-23T20:53:53Z |
| UHPBCM47DDK5 | Center for Strategic and International Studies |  | CENTER FOR STRATEGIC & INTERNATIONAL STUDIES INC | Other group | 23064165.57 | 2998933.31 | 1294657.24 | 11253394.27 | 10287771.30 | 1523000.00 | Department of Defense | 11502544.88 | 0 | 0 | None found | https://www.usaspending.gov/recipient/e8b177ca-d037-7924-5e33-9111047a0d09-C/all | 2026-12-24T03:09:31Z |
| RR8UQXKMLP31 | Center for a New American Security | cnas | CENTER FOR A NEW AMERICAN SECURITY, INC | Other group | 4474187.48 | 215977.73 | 84817.90 | 4368030.48 | 106157.00 | 0.00 | Department of Defense | 4474187.48 | 13824910 | 4 | $13,824,910 in 4 awards | https://www.usaspending.gov/recipient/369aff15-d1c8-8431-17c8-5d028a5aadd6-C/all | 2026-12-23T20:54:17Z |
| DRF8L4LUMKK8 | Brookings Institution |  | THE BROOKINGS INSTITUTION | Other group | 3480911.71 | 926769.56 | 583239.44 | -4500.00 | 3485411.71 | 0.00 | National Science Foundation | 1844715.00 | 200000 | 1 | $200,000 in 1 award | https://www.usaspending.gov/recipient/368ea1f8-b52f-4476-55de-a94f824fb0ce-C/all | 2026-12-24T03:09:52Z |
| C6E3PJFLXJW8 | Hudson Institute | hudson | HUDSON INSTITUTE, INC. | Other group | 2144368.94 | -175766.58 | 0.00 | 2144368.94 | 0.00 | 0.00 | Department of Defense | 2144368.94 | 0 | 0 | None found | https://www.usaspending.gov/recipient/4d3eb66c-6bdc-09e4-ec0f-c8d885e6cab6-C/all | 2026-12-23T20:54:47Z |
| K487W9WBD9U1 | Carnegie Endowment for International Peace | carnegie | CARNEGIE ENDOWMENT FOR INTERNATIONAL PEACE | Other group | 1340638.23 | 100000.00 | 228882.00 | 230870.04 | 1109768.19 | 0.00 | Department of Energy | 839059.00 | 7653124 | 6 | $7,653,124 in 6 awards | https://www.usaspending.gov/recipient/19ec9476-46c3-1d7d-9a43-97e33cfee23a-C/all | 2026-12-23T20:55:07Z |
| KHMQUXDA2K33 | Federation of American Scientists |  | FEDERATION OF AMERICAN SCIENTISTS | Other group | 866514.43 | -134981.29 | 0.00 | 653338.63 | 213175.80 | 0.00 | Department of Transportation | 653338.63 | 977288 | 3 | $977,288 in 3 awards | https://www.usaspending.gov/recipient/e7b6a94f-ed58-9154-d50b-b9cb840a09cd-C/all | 2026-12-23T20:54:31Z |
| WDKKWWMF1AK4 | OpenMined | openmined | OPENMINED FOUNDATION | Other group | 351797.69 | 0.00 | -147858.56 | 351797.69 | 0.00 | 0.00 | Department of Homeland Security | 351797.69 | 16971720 | 3 | $16,971,720 in 3 awards | https://www.usaspending.gov/recipient/04359591-7e86-fa8e-af29-2dc10d9375ac-C/all | 2026-12-23T20:55:29Z |
| PKQCBC6GGWF9 | SecureBio | securebio | SECUREBIO INC | Other group | 331800.00 | 0.00 | 331800.00 | 331800.00 | 0.00 | 0.00 | Department of Commerce | 331800.00 | 25455291 | 13 | $25,455,291 in 13 awards | https://www.usaspending.gov/recipient/4a433f4a-7d8d-bbde-5657-ed8811bdad9c-C/all | 2026-12-23T20:55:36Z |
| MTDDMV62MQ35 | SeedAI |  | SEEDAI INC | Other group | 248055.00 | 0.00 | 100000.00 | 0.00 | 248055.00 | 0.00 | National Science Foundation | 248055.00 | 4994460 | 3 | $4,994,460 in 3 awards | https://www.usaspending.gov/recipient/0054b411-beb9-6a73-ef0b-f94c8739ce77-R/all | 2026-12-23T20:55:52Z |
| C78XLXG36615 | Speculative Technologies |  | SPECULATIVE TECHNOLOGIES INC. | Other group | 100000.00 | 100000.00 | 0.00 | 0.00 | 0.00 | 100000.00 | Department of Defense | 100000.00 | 2533000 | 5 | $2,533,000 in 5 awards | https://www.usaspending.gov/recipient/7fadc667-dfb5-865c-5129-102e941ec480-C/all | 2026-12-23T20:56:08Z |
