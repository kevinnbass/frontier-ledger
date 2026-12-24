# Data center lobbying by subject

Table `data-center-lobbying-subjects` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One subject heading of lobbying reports under which clients named data centers.

Note: Quarterly reports for 2016 to September 2026, read Dec. 23, 2026. A client counts if a report’s description says data center in any spelling. The search of the register finds whole words, so the counts for 2026 are at least so high. New registrations are left out. A client can appear under several subjects, so subjects must not be added.

- Rows: 37
- CSV: [data-center-lobbying-subjects.csv](data-center-lobbying-subjects.csv)
- Key: `subject_key`
- Shown on the site at: `#/analysis/data-center-lobbying`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| subject_key | id | Short key made from the subject heading. |
| subject | string | Subject heading as printed in the reports. |
| clients_2024 | integer | Clients that named data centers under it in 2024. |
| clients_2025 | integer | Clients that named data centers under it in 2025. |
| clients_2026 | integer | Clients that named data centers under it from January to September 2026. |
| clients_all_years | integer | Different clients since 2016. |

## Rows

All 37 rows.

| subject_key | subject | clients_2024 | clients_2025 | clients_2026 | clients_all_years |
| --- | --- | --- | --- | --- | --- |
| energy-nuclear | Energy/Nuclear | 30 | 73 | 110 | 129 |
| science-technology | Science/Technology | 6 | 16 | 33 | 39 |
| computer-industry | Computer Industry | 9 | 16 | 26 | 32 |
| telecommunications | Telecommunications | 4 | 9 | 16 | 19 |
| utilities | Utilities | 0 | 5 | 16 | 18 |
| environment-superfund | Environment/Superfund | 2 | 7 | 15 | 22 |
| taxation-internal-revenue-code | Taxation/Internal Revenue Code | 0 | 1 | 13 | 14 |
| budget-appropriations | Budget/Appropriations | 1 | 2 | 8 | 12 |
| clean-air-and-water-quality | Clean Air and Water (quality) | 1 | 3 | 8 | 9 |
| manufacturing | Manufacturing | 1 | 3 | 6 | 8 |
| defense | Defense | 4 | 2 | 5 | 13 |
| economics-economic-development | Economics/Economic Development | 0 | 1 | 5 | 5 |
| labor-issues-antitrust-workplace | Labor Issues/Antitrust/Workplace | 0 | 2 | 5 | 5 |
| real-estate-land-use-conservation | Real Estate/Land Use/Conservation | 0 | 1 | 5 | 5 |
| government-issues | Government Issues | 3 | 3 | 3 | 14 |
| homeland-security | Homeland Security | 3 | 2 | 3 | 5 |
| trade-domestic-foreign | Trade (domestic/foreign) | 1 | 3 | 3 | 6 |
| consumer-issues-safety-products | Consumer Issues/Safety/Products | 1 | 0 | 2 | 4 |
| foreign-relations | Foreign Relations | 2 | 2 | 2 | 2 |
| intelligence | Intelligence | 1 | 1 | 2 | 2 |
| natural-resources | Natural Resources | 0 | 0 | 2 | 2 |
| accounting | Accounting | 0 | 0 | 1 | 1 |
| aerospace | Aerospace | 0 | 1 | 1 | 1 |
| agriculture | Agriculture | 0 | 0 | 1 | 1 |
| automotive-industry | Automotive Industry | 0 | 0 | 1 | 1 |
| education | Education | 0 | 0 | 1 | 1 |
| financial-institutions-investments-securities | Financial Institutions/Investments/Securities | 0 | 0 | 1 | 1 |
| health-issues | Health Issues | 0 | 0 | 1 | 1 |
| housing | Housing | 0 | 0 | 1 | 1 |
| indian-native-american-affairs | Indian/Native American Affairs | 0 | 0 | 1 | 1 |
| insurance | Insurance | 0 | 0 | 1 | 1 |
| law-enforcement-crime-criminal-justice | Law Enforcement/Crime/Criminal Justice | 0 | 0 | 1 | 1 |
| tariff-miscellaneous-tariff-bills | Tariff (miscellaneous tariff bills) | 0 | 2 | 1 | 2 |
| transportation | Transportation | 0 | 1 | 1 | 1 |
| urban-development-municipalities | Urban Development/Municipalities | 0 | 0 | 1 | 1 |
| fuel-gas-oil | Fuel/Gas/Oil | 0 | 1 | 0 | 1 |
| small-business | Small Business | 0 | 0 | 0 | 1 |
