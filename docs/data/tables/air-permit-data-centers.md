# Data centers in the federal air permit file

Table `air-permit-data-centers` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One line of EPA’s air permit file with the industry code for data processing or a data center name.

Note: File of Dec. 20, 2026. Includes data processors. Matching entries can overlap or omit facilities. Filter counted = Yes.

- Rows: 560
- CSV: [air-permit-data-centers.csv](air-permit-data-centers.csv)
- Key: `epa_id`
- Shown on the site at: `#/analysis/data-centers-with-air-permits`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| state | air-permit-data-centers-by-state | state | 551 | 9 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| epa_id | id | Number of the line in EPA’s air permit file. |
| name | string | Name as the file prints it. |
| city | string | Place as printed. |
| county | string | County as printed. |
| state | string | State where the site is. |
| status | string | Operating status in the file, or Not stated. |
| found_by | string | Industry code or name. Of 55 name matches, 54 spell out data center or centre. One ends in DATA CENT. |
| industry_codes | string | Industry codes (NAICS) in the file. |
| size | string | Major; held below major by its permit (EPA: synthetic minor); minor; or not stated. |
| company_in_name | string | Name match only. QTS includes Quality Technology Services. H5 is a literal match. |
| counted | string | Yes if the page counts the site. |
| why_not | string | Why it is not counted. |
| why_kind | string | Exclusion group. Not marked as operating includes blank status. |
| full_inspections | integer | Full evaluations Dec. 21, 2021 to Dec. 20, 2026, including operating repeats with the same EPA registry number, address and city for counted entries. |
| last_full_inspection | date | Day the newest of them ended. |
| on_site_visit | string | Yes if any inspection on site, full or partial, is listed in the five years. |
| orders | integer | Formal enforcement actions settled in the five years. |
| penalties_usd | usd | Penalties in these actions. |
| rules_named | string | Yes for a specific federal equipment rule. General provisions alone do not qualify. |
| engine_rule | string | Yes for engine rules IIII, JJJJ or ZZZZ. |
| diesel_rule | string | Yes if one is the rule for diesel engines (subpart IIII). |
| turbine_rule | string | Yes if one is a rule for gas turbines (subpart GG or KKKK). |
| url | url | EPA’s report on the site. |

## Rows

First 20 of 560 rows. The whole table is the CSV.

| epa_id | name | city | county | state | status | found_by | industry_codes | size | company_in_name | counted | why_not | why_kind | full_inspections | last_full_inspection | on_site_visit | orders | penalties_usd | rules_named | engine_rule | diesel_rule | turbine_rule | url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| AL0000000110100108 | DOTIER, LLC | MONTGOMERY | Montgomery | Alabama | Operating | Industry code | 518210 | Held below major by its permit |  | Yes |  |  | 1 | 2026-09-30 | Yes | 0 | 0.00 | Yes | Yes | Yes | No | https://echo.epa.gov/detailed-facility-report?fid=AL0000000110100108 |
| ALHUN000010890P385 | STARBELT, LLC | CITY OF HUNTSVILLE | Madison | Alabama | Operating | Industry code | 518210 | Major |  | Yes |  |  | 5 | 2026-04-28 | Yes | 0 | 0.00 | Yes | Yes | Yes | No | https://echo.epa.gov/detailed-facility-report?fid=ALHUN000010890P385 |
| AL0000000107100057 | WIESSNER ENTERPRISES, LLC | BRIDGEPORT | Jackson | Alabama | Operating | Industry code | 518210 | Major |  | Yes |  |  | 5 | 2026-09-30 | Yes | 0 | 0.00 | Yes | Yes | Yes | No | https://echo.epa.gov/detailed-facility-report?fid=AL0000000107100057 |
| AZMCA004013X135352 | APS - ALIGNED ENERGY DATA CENTER | PHOENIX | Maricopa | Arizona | Operating | Industry code | 518210 | Not stated | Aligned | Yes |  |  | 0 |  | No | 0 | 0.00 | Yes | Yes | Yes | No | https://echo.epa.gov/detailed-facility-report?fid=AZMCA004013X135352 |
| AZMCA004013X138847 | COMPASS DATACENTERS PHX I | MARICOPA COUNTY | Maricopa | Arizona | Operating | Industry code | 518210 | Held below major by its permit | Compass | Yes |  |  | 2 | 2025-01-22 | Yes | 2 | 0.00 | Yes | Yes | Yes | No | https://echo.epa.gov/detailed-facility-report?fid=AZMCA004013X138847 |
| AZMCA000000F047638 | COMPASS DATACENTERS PHX II | MARICOPA COUNTY | Maricopa | Arizona | Not stated | Industry code | 518210 | Held below major by its permit | Compass | No | Not marked as operating | Not marked as operating | 0 |  | No | 0 | 0.00 | No | No | No | No | https://echo.epa.gov/detailed-facility-report?fid=AZMCA000000F047638 |
| AZMCA004013X031585 | CPUS WEST FRYE ROAD, LP | CHANDLER | Maricopa | Arizona | Operating | Industry code | 518210 | Held below major by its permit |  | Yes |  |  | 0 |  | No | 0 | 0.00 | No | No | No | No | https://echo.epa.gov/detailed-facility-report?fid=AZMCA004013X031585 |
| AZMCA004013X132941 | CYRUSONE - CHANDLER | MARICOPA COUNTY | Maricopa | Arizona | Operating | Industry code | 518210 | Held below major by its permit | CyrusOne | Yes |  |  | 2 | 2025-09-25 | Yes | 0 | 0.00 | Yes | Yes | Yes | No | https://echo.epa.gov/detailed-facility-report?fid=AZMCA004013X132941 |
| AZMCA000000F052221 | CYRUSONE - MESA | MARICOPA COUNTY | Maricopa | Arizona | Not stated | Industry code | 518210 | Held below major by its permit | CyrusOne | No | Not marked as operating | Not marked as operating | 0 |  | No | 0 | 0.00 | No | No | No | No | https://echo.epa.gov/detailed-facility-report?fid=AZMCA000000F052221 |
| AZMCA004013X051073 | DIGITAL REALTY TRUST CHANDLER | MARICOPA COUNTY | Maricopa | Arizona | Operating | Industry code | 518210 | Held below major by its permit | Digital Realty | Yes |  |  | 1 | 2022-06-30 | Yes | 0 | 0.00 | Yes | Yes | Yes | No | https://echo.epa.gov/detailed-facility-report?fid=AZMCA004013X051073 |
| AZMCA004013X109938 | LMK_PHX | MARICOPA COUNTY | Maricopa | Arizona | Operating | Industry code | 518210 | Held below major by its permit |  | Yes |  |  | 3 | 2026-07-27 | Yes | 0 | 0.00 | Yes | Yes | Yes | No | https://echo.epa.gov/detailed-facility-report?fid=AZMCA004013X109938 |
| AZMCA000000F004157 | MECP1 MESA INTERMEDIATE 1 | MARICOPA COUNTY | Maricopa | Arizona | Operating | Industry code | 518210 | Held below major by its permit |  | Yes |  |  | 2 | 2026-02-09 | Yes | 0 | 0.00 | Yes | Yes | Yes | No | https://echo.epa.gov/detailed-facility-report?fid=AZMCA000000F004157 |
| AZMCA000000F050335 | MERIT 2 | MARICOPA COUNTY | Maricopa | Arizona | Operating | Industry code | 518210 | Minor |  | Yes |  |  | 1 | 2026-07-15 | Yes | 0 | 0.00 | Yes | Yes | Yes | No | https://echo.epa.gov/detailed-facility-report?fid=AZMCA000000F050335 |
| AZMCA000000F006434 | MICROSOFT CORP - CITRUS RD | MARICOPA COUNTY | Maricopa | Arizona | Operating | Industry code | 518210 | Held below major by its permit | Microsoft | Yes |  |  | 1 | 2026-03-12 | Yes | 0 | 0.00 | Yes | Yes | Yes | No | https://echo.epa.gov/detailed-facility-report?fid=AZMCA000000F006434 |
| AZMCA000000F006370 | MICROSOFT CORP - OLIVE AVE | MARICOPA COUNTY | Maricopa | Arizona | Operating | Industry code | 518210 | Held below major by its permit | Microsoft | Yes |  |  | 2 | 2025-06-26 | Yes | 0 | 0.00 | Yes | Yes | Yes | No | https://echo.epa.gov/detailed-facility-report?fid=AZMCA000000F006370 |
| AZMCA004013X130265 | PHOENIX DATA CENTER | PHOENIX | Maricopa | Arizona | Operating | Industry code | 518210 | Held below major by its permit |  | Yes |  |  | 0 |  | No | 0 | 0.00 | Yes | Yes | Yes | No | https://echo.epa.gov/detailed-facility-report?fid=AZMCA004013X130265 |
| AZMCA004013X138045 | PHX01 / PHX02 / PHX03 / PHX05 | MARICOPA COUNTY | Maricopa | Arizona | Operating | Industry code | 518210 | Held below major by its permit |  | Yes |  |  | 2 | 2026-03-11 | Yes | 0 | 0.00 | Yes | Yes | Yes | No | https://echo.epa.gov/detailed-facility-report?fid=AZMCA004013X138045 |
| AZMCA000000F003392 | PLATYPUS DEVELOPMENT | MARICOPA COUNTY | Maricopa | Arizona | Operating | Industry code | 518210 | Held below major by its permit |  | Yes |  |  | 1 | 2025-12-08 | Yes | 0 | 0.00 | Yes | Yes | Yes | No | https://echo.epa.gov/detailed-facility-report?fid=AZMCA000000F003392 |
| AZMCA000000F050976 | QTS GLENDALE I | MARICOPA COUNTY | Maricopa | Arizona | Operating | Industry code | 518210 | Held below major by its permit | QTS | Yes |  |  | 0 |  | No | 0 | 0.00 | Yes | Yes | Yes | No | https://echo.epa.gov/detailed-facility-report?fid=AZMCA000000F050976 |
| AZMCA000000F048975 | STONE APPLICATIONS | MARICOPA COUNTY | Maricopa | Arizona | Operating | Industry code | 518210 | Held below major by its permit |  | Yes |  |  | 2 | 2026-09-30 | Yes | 0 | 0.00 | Yes | Yes | Yes | No | https://echo.epa.gov/detailed-facility-report?fid=AZMCA000000F048975 |
