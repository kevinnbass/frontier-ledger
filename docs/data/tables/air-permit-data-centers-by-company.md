# Data centers with air permits by company

Table `air-permit-data-centers-by-company` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One company and the sites marked as operating that print its name.

Note: Only names printed in the file. Zero does not mean the company has no site.

- Rows: 29
- CSV: [air-permit-data-centers-by-company.csv](air-permit-data-centers-by-company.csv)
- Key: `company`
- Shown on the site at: `#/analysis/data-centers-with-air-permits`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| company | id | Company whose name is searched. |
| kind | string | Group in this site’s words. |
| entries | integer | Sites marked as operating that the page counts. |
| major | integer | Of these, major sources. |
| held_below_major | integer | Of these, held below major by the permit. |
| minor | integer | Of these, minor sources. |
| size_not_stated | integer | Of these, without a size class in the file. |
| inspected_in_full | integer | Of these, with a full compliance evaluation in the five years. |
| orders | integer | Formal enforcement actions in the five years. |
| penalties_usd | usd | Penalties in these actions. |
| states | string | States of the sites, the one with the most first. |
| other_codes | integer | More sites marked as operating that print the name but have another industry code. They are not in the count. |

## Rows

All 29 rows.

| company | kind | entries | major | held_below_major | minor | size_not_stated | inspected_in_full | orders | penalties_usd | states | other_codes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Amazon | AI or big tech | 54 | 5 | 49 | 0 | 0 | 32 | 2 | 82887.80 | Virginia, Indiana, Maryland, Colorado, Georgia, Mississippi, North Carolina, Oregon, Pennsylvania | 1 |
| Microsoft | AI or big tech | 26 | 3 | 22 | 0 | 1 | 18 | 1 | 99000.00 | Virginia, North Carolina, Wyoming, Arizona, Illinois, Iowa, Maryland, Texas, Washington, Wisconsin | 7 |
| QTS | Data centers, technology or bank | 12 | 4 | 7 | 1 | 0 | 10 | 1 | 51939.25 | Virginia, Colorado, Georgia, Ohio, Arizona, Illinois | 6 |
| CyrusOne | Data centers, technology or bank | 11 | 0 | 10 | 1 | 0 | 7 | 4 | 35337.87 | Virginia, Arizona, Illinois, Iowa, Kentucky, Ohio | 0 |
| Equinix | Data centers, technology or bank | 7 | 1 | 3 | 3 | 0 | 5 | 2 | 16953.00 | Illinois, New Jersey, Texas, Virginia | 13 |
| NTT | Data centers, technology or bank | 6 | 2 | 4 | 0 | 0 | 6 | 2 | 18820.00 | Virginia, California, Illinois | 0 |
| TierPoint | Data centers, technology or bank | 6 | 0 | 3 | 3 | 0 | 3 | 1 | 1343.00 | Pennsylvania, Illinois, Nebraska, Oklahoma | 1 |
| Vantage | Data centers, technology or bank | 6 | 2 | 4 | 0 | 0 | 2 | 1 | 26160.00 | Virginia, Texas | 0 |
| Aligned | Data centers, technology or bank | 5 | 0 | 4 | 0 | 1 | 3 | 1 | 35695.92 | Virginia, Arizona, Georgia, Illinois | 0 |
| CoreSite | Data centers, technology or bank | 5 | 0 | 4 | 1 | 0 | 4 | 1 | 1749.25 | Colorado, Virginia, Florida | 3 |
| Compass | Data centers, technology or bank | 4 | 1 | 2 | 1 | 0 | 2 | 4 | 70440.00 | Arizona, Illinois, Mississippi, Virginia | 0 |
| DXC Technology | Data centers, technology or bank | 4 | 0 | 4 | 0 | 0 | 3 | 0 | 0.00 | Oklahoma, Delaware, Michigan | 2 |
| H5 Data Centers | Data centers, technology or bank | 4 | 0 | 2 | 2 | 0 | 2 | 2 | 3438.33 | Virginia, Pennsylvania, Tennessee | 1 |
| JPMorgan Chase | Data centers, technology or bank | 4 | 0 | 4 | 0 | 0 | 4 | 0 | 0.00 | Colorado, Delaware | 11 |
| Oracle | AI or big tech | 4 | 0 | 2 | 2 | 0 | 4 | 0 | 0.00 | Missouri, Colorado | 1 |
| Digital Realty | Data centers, technology or bank | 3 | 1 | 2 | 0 | 0 | 3 | 0 | 0.00 | Virginia, Arizona | 4 |
| Flexential | Data centers, technology or bank | 3 | 0 | 3 | 0 | 0 | 3 | 2 | 33500.00 | Colorado, Georgia, Tennessee | 2 |
| Apple | AI or big tech | 2 | 0 | 1 | 0 | 1 | 2 | 0 | 0.00 | Nevada, North Carolina | 0 |
| DataBank | Data centers, technology or bank | 2 | 0 | 0 | 0 | 2 | 0 | 0 | 0.00 | Minnesota | 3 |
| EdgeConneX | Data centers, technology or bank | 2 | 0 | 0 | 2 | 0 | 1 | 0 | 0.00 | Colorado, Tennessee | 1 |
| Iron Mountain | Data centers, technology or bank | 2 | 0 | 1 | 1 | 0 | 2 | 3 | 173860.00 | Colorado, Virginia | 4 |
| Novva | Data centers, technology or bank | 2 | 0 | 1 | 1 | 0 | 1 | 0 | 0.00 | Colorado, Nevada | 0 |
| Google | AI or big tech | 1 | 0 | 1 | 0 | 0 | 1 | 0 | 0.00 | Georgia | 3 |
| Anthropic | AI or big tech | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0.00 |  | 0 |
| CoreWeave | AI or big tech | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0.00 |  | 0 |
| Meta | AI or big tech | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0.00 |  | 0 |
| Nvidia | AI or big tech | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0.00 |  | 0 |
| OpenAI | AI or big tech | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0.00 |  | 0 |
| xAI | AI or big tech | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0.00 |  | 0 |
