# Power use and home price by state since 2010

Table `power-use-by-state-and-year` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One place and twelve months to October.

Note: Twelve months from November to October, not calendar years. The rows of the states add up to the row of the country; never add both.

- Rows: 884
- CSV: [power-use-by-state-and-year.csv](power-use-by-state-and-year.csv)
- Key: `row_id`
- Shown on the site at: `#/analysis/home-power-prices-and-data-centers`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| row_id | id | Place and year. |
| place | string | State, Washington, D.C., or the country. |
| year_end | date | Last day of the twelve months. |
| home_price_cents | number | What homes paid per kilowatt-hour in cents of the day. |
| homes_mwh | integer | Megawatt-hours sold to homes. |
| commercial_mwh | integer | Megawatt-hours sold to the commercial group. |
| homes_billion_kwh | string | Homes in billion kilowatt-hours. |
| commercial_billion_kwh | string | Commercial group in billion kilowatt-hours. |
| months_counted | integer | Months in the row. |
| larger_user | string | Homes or Commercial group, whichever used more. |
| status | string | Final, or Some preliminary where months can still change. |

## Rows

First 20 of 884 rows. The whole table is the CSV.

| row_id | place | year_end | home_price_cents | homes_mwh | commercial_mwh | homes_billion_kwh | commercial_billion_kwh | months_counted | larger_user | status |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| US-2010 | United States | 2010-10-31 | 11.50 | 1439569582 | 1328033014 | 1,439.6 | 1,328.0 | 12 | Homes | Final |
| US-2011 | United States | 2011-10-31 | 11.67 | 1436419601 | 1332184190 | 1,436.4 | 1,332.2 | 12 | Homes | Final |
| US-2012 | United States | 2012-10-31 | 11.86 | 1372733389 | 1326756618 | 1,372.7 | 1,326.8 | 12 | Homes | Final |
| US-2013 | United States | 2013-10-31 | 12.10 | 1379284888 | 1330694984 | 1,379.3 | 1,330.7 | 12 | Homes | Final |
| US-2014 | United States | 2014-10-31 | 12.45 | 1413791997 | 1351989434 | 1,413.8 | 1,352.0 | 12 | Homes | Final |
| US-2015 | United States | 2015-10-31 | 12.62 | 1420034707 | 1362097576 | 1,420.0 | 1,362.1 | 12 | Homes | Final |
| US-2016 | United States | 2016-10-31 | 12.56 | 1400881396 | 1362929108 | 1,400.9 | 1,362.9 | 12 | Homes | Final |
| US-2017 | United States | 2017-10-31 | 12.85 | 1372847509 | 1353841024 | 1,372.8 | 1,353.8 | 12 | Homes | Final |
| US-2018 | United States | 2018-10-31 | 12.87 | 1462450664 | 1383057133 | 1,462.5 | 1,383.1 | 12 | Homes | Final |
| US-2019 | United States | 2019-10-31 | 12.98 | 1443728887 | 1363017220 | 1,443.7 | 1,363.0 | 12 | Homes | Final |
| US-2020 | United States | 2020-10-31 | 13.13 | 1458714353 | 1294928250 | 1,458.7 | 1,294.9 | 12 | Homes | Final |
| US-2021 | United States | 2021-10-31 | 13.52 | 1481622107 | 1321770678 | 1,481.6 | 1,321.8 | 12 | Homes | Final |
| US-2022 | United States | 2022-10-31 | 14.84 | 1492965857 | 1380107045 | 1,493.0 | 1,380.1 | 12 | Homes | Final |
| US-2023 | United States | 2023-10-31 | 15.88 | 1463755418 | 1407627863 | 1,463.8 | 1,407.6 | 12 | Homes | Final |
| US-2024 | United States | 2024-10-31 | 16.39 | 1479411521 | 1442966792 | 1,479.4 | 1,443.0 | 12 | Homes | Final |
| US-2025 | United States | 2025-10-31 | 17.10 | 1511336811 | 1493159191 | 1,511.3 | 1,493.2 | 12 | Homes | Final |
| US-2026 | United States | 2026-10-31 | 18.10 | 1547882749 | 1556029108 | 1,547.9 | 1,556.0 | 12 | Commercial group | Some preliminary |
| AK-2010 | Alaska | 2010-10-31 | 16.30 | 2083258 | 2829571 | 2.1 | 2.8 | 12 | Commercial group | Final |
| AK-2011 | Alaska | 2011-10-31 | 17.29 | 2127877 | 2848725 | 2.1 | 2.8 | 12 | Commercial group | Final |
| AK-2012 | Alaska | 2012-10-31 | 18.05 | 2150867 | 2874171 | 2.2 | 2.9 | 12 | Commercial group | Final |
