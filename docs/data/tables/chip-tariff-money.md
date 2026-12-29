# Duties due under national security tariffs

Table `chip-tariff-money` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One group of goods under a national security tariff, with the duties due since October 2025.

Note: Duties due, not money kept.

- Rows: 10
- CSV: [chip-tariff-money.csv](chip-tariff-money.csv)
- Key: `goods`
- Shown on the site at: `#/analysis/the-ai-chip-tariff`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| goods | id | Goods, in this site’s words. |
| customs_lines | string | Lines of customs’ table added here. |
| start_day | date | First day of the tariff, as customs prints it. Blank where lines began on several days. |
| fiscal_2026_usd | integer | Duties due in dollars, October 2025 to September 2026. |
| fiscal_2027_usd | integer | Duties due in dollars since October 2026. |
| total_usd | integer | The two together. |
| through | date | Last day of customs’ figures. |
| url | url | Address of the customs page with the duties. |

## Rows

All 10 rows.

| goods | customs_lines | start_day | fiscal_2026_usd | fiscal_2027_usd | total_usd | through | url |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Metals | Aluminum, Steel and Copper; Steel and Aluminum; Derivatives of Steel and Aluminum; Copper |  | 62801328561 | 12830600877 | 75631929438 | 2026-12-06 | https://www.cbp.gov/newsroom/stats/trade |
| Cars | Automobiles | 2025-04-03 | 25713000713 | 4875177319 | 30588178032 | 2026-12-06 | https://www.cbp.gov/newsroom/stats/trade |
| Car parts | Automobile Parts | 2025-05-03 | 8291922608 | 1593611239 | 9885533847 | 2026-12-06 | https://www.cbp.gov/newsroom/stats/trade |
| Lumber | Timber and Lumber | 2025-10-14 | 2337585211 | 453541686 | 2791126897 | 2026-12-06 | https://www.cbp.gov/newsroom/stats/trade |
| Trucks | Medium and Heavy Duty Vehicles | 2025-11-01 | 2281356250 | 501235689 | 2782591939 | 2026-12-06 | https://www.cbp.gov/newsroom/stats/trade |
| Truck parts | Medium and Heavy Duty Vehicle Parts | 2025-11-01 | 1877183023 | 388011932 | 2265194955 | 2026-12-06 | https://www.cbp.gov/newsroom/stats/trade |
| AI chips | Semiconductors and Derivatives | 2026-01-15 | 881707225 | 92844472 | 974551697 | 2026-12-06 | https://www.cbp.gov/newsroom/stats/trade |
| Drugs | Pharmaceuticals | 2026-07-31 | 10142641 | 67805596 | 77948237 | 2026-12-06 | https://www.cbp.gov/newsroom/stats/trade |
| Drones | Unmanned Aircraft Systems | 2026-09-03 | 45520287 | 73886903 | 119407190 | 2026-12-06 | https://www.cbp.gov/newsroom/stats/trade |
| Polysilicon | Polysilicon and Derivatives | 2026-12-04 | 0 | 9472614 | 9472614 | 2026-12-06 | https://www.cbp.gov/newsroom/stats/trade |
