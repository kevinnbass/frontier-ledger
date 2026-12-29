# Uses spared the AI chip tariff

Table `chip-tariff-uses` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One use of AI chips that does not pay the tariff.

Note: The importer has to claim it.

- Rows: 7
- CSV: [chip-tariff-uses.csv](chip-tariff-uses.csv)
- Key: `heading`
- Shown on the site at: `#/analysis/the-ai-chip-tariff`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| heading | id | Tariff line the importer has to use. |
| use | string | The use, in this site’s words. |
| words | string | Exact words of the order. |
| definition | string | Exact words that define the use, or their first part. Blank if there are none. |
| customs_day | date | Day of customs’ guidance that lists the line. |
| customs_url | url | Address of the customs guidance on the use. |
| url | url | Address of the tariff order in the Federal Register. |

## Rows

All 7 rows.

| heading | use | words | definition | customs_day | customs_url | url |
| --- | --- | --- | --- | --- | --- | --- |
| 9903.79.03 | Large new AI data centers in the U.S. | semiconductor articles for use in U.S. data centers | a facility that requires greater than 100 megawatts (MW) of new load dedicated to AI inference, training, simulation, or synthetic data generation | 2026-01-14 | https://content.govdelivery.com/bulletins/gd/USDHSCBP-4047318 | https://www.federalregister.gov/d/2026-01052 |
| 9903.79.04 | Repairs and replacements in the U.S. | semiconductor articles for repairs or replacements performed in the United States |  | 2026-01-14 | https://content.govdelivery.com/bulletins/gd/USDHSCBP-4047318 | https://www.federalregister.gov/d/2026-01052 |
| 9903.79.05 | Research and development in the U.S. | semiconductor articles for research and development in the United States involving these chips | a systematic, intensive study directed toward greater knowledge or understanding of the subject studied | 2026-01-14 | https://content.govdelivery.com/bulletins/gd/USDHSCBP-4047318 | https://www.federalregister.gov/d/2026-01052 |
| 9903.79.06 | Startups | semiconductor articles for use by startups in the United States | an “emerging growth company,” as defined at 15 U.S.C. § 77b(a)(19) | 2026-01-14 | https://content.govdelivery.com/bulletins/gd/USDHSCBP-4047318 | https://www.federalregister.gov/d/2026-01052 |
| 9903.79.07 | Consumer goods outside data centers | semiconductor articles for use in non-data center consumer electronics applications in the United States | including gaming, personal computing, professional visualization, workstation applications, and automotive applications | 2026-01-14 | https://content.govdelivery.com/bulletins/gd/USDHSCBP-4047318 | https://www.federalregister.gov/d/2026-01052 |
| 9903.79.08 | Industry outside data centers | semiconductor articles for use in non-data center civil industrial applications in the United States | including factory robotics and industrial machinery | 2026-01-14 | https://content.govdelivery.com/bulletins/gd/USDHSCBP-4047318 | https://www.federalregister.gov/d/2026-01052 |
| 9903.79.09 | Government and other public bodies | semiconductor articles for use in United States public sector applications |  | 2026-01-14 | https://content.govdelivery.com/bulletins/gd/USDHSCBP-4047318 | https://www.federalregister.gov/d/2026-01052 |
