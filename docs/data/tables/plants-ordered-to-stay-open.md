# Power plants ordered to stay open

Table `plants-ordered-to-stay-open` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One power plant that was due to close and was ordered to stay open.

Note: Orders through Dec. 18, 2026.

- Rows: 8
- CSV: [plants-ordered-to-stay-open.csv](plants-ordered-to-stay-open.csv)
- Key: `plant`
- Shown on the site at: `#/analysis/power-plants-ordered-to-stay-open`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| plant | id | Plant and units. |
| state | string | Two-letter code of the plant’s state. |
| owner | string | Company on the federal list of units. |
| fuel | string | Main fuel on that list. |
| grid | string | Grid or region. |
| units | integer | Units under the orders. |
| summer_mw | number | Their summer capacity in megawatts, list of November 2026. |
| planned_closing | string | Planned closing in the first order: a day, a month or a year. |
| closing_shown | string | The same in words. |
| closing_label | string | The same as a label. |
| closing_words | string | Words of the first order. |
| first_order | string | Number of the first order. |
| first_issued | date | Day of the first order. |
| orders | integer | Orders, renewals included. |
| renewals | integer | Orders after the first. |
| last_order | string | Number of the newest order. |
| ends | date | Last day of the newest order. |
| orders_naming_ai | integer | Orders that name AI. |
| first_url | url | The first order. |
| last_url | url | The newest order. |

## Rows

All 8 rows.

| plant | state | owner | fuel | grid | units | summer_mw | planned_closing | closing_shown | closing_label | closing_words | first_order | first_issued | orders | renewals | last_order | ends | orders_naming_ai | first_url | last_url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| J.H. Campbell | MI | Consumers Energy Co - (MI) | Coal | MISO (Midwest) | 3 | 1330.5 | 2025-05-31 | May 31, 2025 | Due to close May 31, 2025 | Campbell coal-fired power plant in West Olive, MI, is scheduled to cease operations on May 31, 2025. | 202-25-03 | 2025-05-23 | 7 | 6 | 202-26-51 | 2027-02-12 | 6 | https://www.energy.gov/sites/default/files/2025-05/Midcontinent%20Independent%20System%20Operator%20%28MISO%29%20202%28c%29%20Order_1.pdf | https://www.energy.gov/documents/doe-order-no-202-26-51 |
| Eddystone Units 3 and 4 | PA | Constellation Power, Inc | Gas | PJM (Mid-Atlantic to Illinois) | 2 | 760.0 | 2025-05-31 | May 31, 2025 | Due to close May 31, 2025 | Units 3 and 4 have a planned retirement date of May 31, 2025. | 202-25-04 | 2025-05-30 | 7 | 6 | 202-26-52 | 2027-02-18 | 6 | https://www.energy.gov/sites/default/files/2025-05/Federal%20Power%20Act%20Section%20202%28c%29%20PJM%20Interconnection.pdf | https://www.energy.gov/documents/202-26-52-eddystone-order |
| Centralia Unit 2 | WA | TransAlta Centralia Gen LLC | Coal | Northwest | 1 | 670.0 | 2025-12 | December 2025 | Due to close December 2025 | Unit 2 began operations in 1973 and is slated to cease operations in December 2025. | 202-25-11 | 2025-12-16 | 5 | 4 | 202-26-54 | 2027-03-11 | 5 | https://www.energy.gov/documents/order-number-202-25-11 | https://www.energy.gov/documents/202-26-54-202c-centralia-order |
| R.M. Schahfer Units 17 and 18 | IN | Northern Indiana Pub Serv Co | Coal | MISO (Midwest) | 2 | 722.0 | 2025-12 | December 2025 | Due to close December 2025 | Unit 17 and Unit 18 are both slated to cease operations in December 2025. | 202-25-12 | 2025-12-23 | 5 | 4 | 202-26-56 | 2027-03-18 | 5 | https://www.energy.gov/documents/order-number-202-25-12-schahfer | https://www.energy.gov/documents/202-26-56-order-schahfer-5 |
| F.B. Culley Unit 2 | IN | Southern Indiana Gas & Elec Co | Coal | MISO (Midwest) | 1 | 90.0 | 2025-12 | December 2025 | Due to close December 2025 | Unit 2 is slated to cease operations in December 2025. | 202-25-13 | 2025-12-23 | 5 | 4 | 202-26-57 | 2027-03-18 | 5 | https://www.energy.gov/documents/order-number-202-25-13-culley | https://www.energy.gov/documents/202-26-57-order-culley-5 |
| Craig Unit 1 | CO | Tri-State G & T Assn, Inc | Coal | Rocky Mountains | 1 | 427.0 | 2025-12 | December 2025 | Due to close December 2025 | Unit 1 is slated to cease operations in December 2025. | 202-25-14 | 2025-12-30 | 5 | 4 | 202-26-58 | 2027-03-24 | 5 | https://www.energy.gov/documents/federal-power-act-section-202c-craig-order-no-202-25-14 | https://www.energy.gov/documents/202-26-58-order-craig-5 |
| Stanton Unit 1 | FL | Orlando Utilities Comm | Coal | Florida | 1 | 453.4 | 2025 | By 2025 | Due to close by 2025 | The OUC Board of Commissioners had approved the retirement of Unit 1 by 2025, and OUC anticipates placing Stanton Unit 1 in an “extended cold shutdown.” | 202-26-26 | 2026-06-04 | 3 | 2 | 202-26-53 | 2027-02-28 | 3 | https://www.energy.gov/documents/doe-emergency-order-no-202-26-26 | https://www.energy.gov/documents/doe-order-no-202-26-53-stanton-3 |
| Sherburne County Unit 1 | MN | Northern States Power Co - Minnesota | Coal | MISO (Midwest) | 1 | 680.0 | 2026-12-31 | Dec. 31, 2026 | Due to close Dec. 31, 2026 | Sherco Unit 1 began operation in April 1976 and its planned retirement date is December 31, 2026. | 202-26-59 | 2026-12-18 | 1 | 0 | 202-26-59 | 2027-03-31 | 1 | https://www.energy.gov/documents/202-26-59-order-sherco-1 | https://www.energy.gov/documents/202-26-59-order-sherco-1 |
