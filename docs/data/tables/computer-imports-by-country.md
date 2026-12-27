# U.S. imports of computers and chips, by country

Table `computer-imports-by-country` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One country of origin for one kind of computers, parts or chips, January to October 2026 and 2025.

Note: The country is where a good was made, not where its designer has its home. The kinds of goods overlap: never add them. “None recorded” does not prove that nothing came: small shipments are estimated apart.

- Rows: 1024
- CSV: [computer-imports-by-country.csv](computer-imports-by-country.csv)
- Key: `row_id`
- Shown on the site at: `#/analysis/where-us-computer-imports-come-from`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| good_id | computer-import-codes | good_id | 1024 | 0 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| row_id | id | Kind of goods and country code. |
| good_id | id | Kind of goods. The kinds overlap: servers and laptops are parts of computers, cards and units parts of parts, gpu of processors, processors of chips, chips of semiconductors. Never add them. |
| good | string | The kind of goods in words. |
| country_code | id | The bureau’s four-digit code of the country. |
| country | string | Country of origin. |
| rank | integer | Place by value among the countries for this kind of goods. |
| top_five | string | Yes for the first five. |
| value_usd | usd | Customs value from January to October 2026, in dollars. |
| value_label | string | That value in words. “None recorded” means no value under this code. The bureau estimates small shipments apart, by country. |
| share_label | string | Its share of all countries, in words. |
| before_usd | usd | Customs value from January to October 2025, in dollars. |
| before_label | string | That value in words. “None recorded” as in value_label. |
| before_share_label | string | Its share of all countries then, in words. |
| through | date | Last day of the newest period. |
| source_url | url | The Census Bureau file value_usd was read from. The file behind before_usd stands in computer-imports-by-year, period 2025-10. The monthly files are large. |
| source_sha256 | string | Checksum of the detail file inside that monthly archive. |

## Rows

First 20 of 1024 rows. The whole table is the CSV.

| row_id | good_id | good | country_code | country | rank | top_five | value_usd | value_label | share_label | before_usd | before_label | before_share_label | through | source_url | source_sha256 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| computers-2010 | computers | Computers | 2010 | Mexico | 1 | Yes | 147518572072 | $147.5 billion | 43.1% | 67117768676 | $67.1 billion | 39.9% | 2026-10-31 | https://www.census.gov/trade/downloads/2026/Merch/im_m/IMDB2610.ZIP | 6410e9de290eeef498f8c292b9ee9c1507f83c5c2d3ff68e1dad69aca0a7ec28 |
| computers-5830 | computers | Computers | 5830 | Taiwan | 2 | Yes | 108412605723 | $108.4 billion | 31.7% | 51042084683 | $51.0 billion | 30.4% | 2026-10-31 | https://www.census.gov/trade/downloads/2026/Merch/im_m/IMDB2610.ZIP | 6410e9de290eeef498f8c292b9ee9c1507f83c5c2d3ff68e1dad69aca0a7ec28 |
| computers-5520 | computers | Computers | 5520 | Vietnam | 3 | Yes | 35516926942 | $35.5 billion | 10.4% | 27022992770 | $27.0 billion | 16.1% | 2026-10-31 | https://www.census.gov/trade/downloads/2026/Merch/im_m/IMDB2610.ZIP | 6410e9de290eeef498f8c292b9ee9c1507f83c5c2d3ff68e1dad69aca0a7ec28 |
| computers-5490 | computers | Computers | 5490 | Thailand | 4 | Yes | 29177798429 | $29.2 billion | 8.5% | 8102556334 | $8.1 billion | 4.8% | 2026-10-31 | https://www.census.gov/trade/downloads/2026/Merch/im_m/IMDB2610.ZIP | 6410e9de290eeef498f8c292b9ee9c1507f83c5c2d3ff68e1dad69aca0a7ec28 |
| computers-5700 | computers | Computers | 5700 | China | 5 | Yes | 5665722159 | $5.7 billion | 1.7% | 9330390802 | $9.3 billion | 5.6% | 2026-10-31 | https://www.census.gov/trade/downloads/2026/Merch/im_m/IMDB2610.ZIP | 6410e9de290eeef498f8c292b9ee9c1507f83c5c2d3ff68e1dad69aca0a7ec28 |
| computers-4370 | computers | Computers | 4370 | Hungary | 6 | No | 4065065567 | $4.1 billion | 1.2% | 1504483634 | $1.5 billion | 0.9% | 2026-10-31 | https://www.census.gov/trade/downloads/2026/Merch/im_m/IMDB2610.ZIP | 6410e9de290eeef498f8c292b9ee9c1507f83c5c2d3ff68e1dad69aca0a7ec28 |
| computers-4190 | computers | Computers | 4190 | Ireland | 7 | No | 2753640992 | $2.8 billion | 0.8% | 368075599 | $368.1 million | 0.2% | 2026-10-31 | https://www.census.gov/trade/downloads/2026/Merch/im_m/IMDB2610.ZIP | 6410e9de290eeef498f8c292b9ee9c1507f83c5c2d3ff68e1dad69aca0a7ec28 |
| computers-4351 | computers | Computers | 4351 | Czech Republic | 8 | No | 2432227949 | $2.4 billion | 0.7% | 379307946 | $379.3 million | 0.2% | 2026-10-31 | https://www.census.gov/trade/downloads/2026/Merch/im_m/IMDB2610.ZIP | 6410e9de290eeef498f8c292b9ee9c1507f83c5c2d3ff68e1dad69aca0a7ec28 |
| computers-5590 | computers | Computers | 5590 | Singapore | 9 | No | 2161598382 | $2.2 billion | 0.6% | 560598734 | $560.6 million | 0.3% | 2026-10-31 | https://www.census.gov/trade/downloads/2026/Merch/im_m/IMDB2610.ZIP | 6410e9de290eeef498f8c292b9ee9c1507f83c5c2d3ff68e1dad69aca0a7ec28 |
| computers-5570 | computers | Computers | 5570 | Malaysia | 10 | No | 1450944457 | $1.5 billion | 0.4% | 432410112 | $432.4 million | 0.3% | 2026-10-31 | https://www.census.gov/trade/downloads/2026/Merch/im_m/IMDB2610.ZIP | 6410e9de290eeef498f8c292b9ee9c1507f83c5c2d3ff68e1dad69aca0a7ec28 |
| computers-4280 | computers | Computers | 4280 | Germany | 11 | No | 611253874 | $611.3 million | 0.2% | 355020821 | $355.0 million | 0.2% | 2026-10-31 | https://www.census.gov/trade/downloads/2026/Merch/im_m/IMDB2610.ZIP | 6410e9de290eeef498f8c292b9ee9c1507f83c5c2d3ff68e1dad69aca0a7ec28 |
| computers-4550 | computers | Computers | 4550 | Poland | 12 | No | 449008852 | $449.0 million | 0.1% | 107999400 | $108.0 million | 0.1% | 2026-10-31 | https://www.census.gov/trade/downloads/2026/Merch/im_m/IMDB2610.ZIP | 6410e9de290eeef498f8c292b9ee9c1507f83c5c2d3ff68e1dad69aca0a7ec28 |
| computers-1220 | computers | Computers | 1220 | Canada | 13 | No | 360067693 | $360.1 million | 0.1% | 308014347 | $308.0 million | 0.2% | 2026-10-31 | https://www.census.gov/trade/downloads/2026/Merch/im_m/IMDB2610.ZIP | 6410e9de290eeef498f8c292b9ee9c1507f83c5c2d3ff68e1dad69aca0a7ec28 |
| computers-5880 | computers | Computers | 5880 | Japan | 14 | No | 287777899 | $287.8 million | 0.1% | 206426233 | $206.4 million | 0.1% | 2026-10-31 | https://www.census.gov/trade/downloads/2026/Merch/im_m/IMDB2610.ZIP | 6410e9de290eeef498f8c292b9ee9c1507f83c5c2d3ff68e1dad69aca0a7ec28 |
| computers-4120 | computers | Computers | 4120 | United Kingdom | 15 | No | 281556488 | $281.6 million | 0.1% | 212763759 | $212.8 million | 0.1% | 2026-10-31 | https://www.census.gov/trade/downloads/2026/Merch/im_m/IMDB2610.ZIP | 6410e9de290eeef498f8c292b9ee9c1507f83c5c2d3ff68e1dad69aca0a7ec28 |
| computers-5600 | computers | Computers | 5600 | Indonesia | 16 | No | 278651061 | $278.7 million | 0.1% | 157617042 | $157.6 million | 0.1% | 2026-10-31 | https://www.census.gov/trade/downloads/2026/Merch/im_m/IMDB2610.ZIP | 6410e9de290eeef498f8c292b9ee9c1507f83c5c2d3ff68e1dad69aca0a7ec28 |
| computers-5081 | computers | Computers | 5081 | Israel | 17 | No | 140830181 | $140.8 million | under 0.1% | 67843532 | $67.8 million | under 0.1% | 2026-10-31 | https://www.census.gov/trade/downloads/2026/Merch/im_m/IMDB2610.ZIP | 6410e9de290eeef498f8c292b9ee9c1507f83c5c2d3ff68e1dad69aca0a7ec28 |
| computers-4210 | computers | Computers | 4210 | Netherlands | 18 | No | 74140669 | $74.1 million | under 0.1% | 181765942 | $181.8 million | 0.1% | 2026-10-31 | https://www.census.gov/trade/downloads/2026/Merch/im_m/IMDB2610.ZIP | 6410e9de290eeef498f8c292b9ee9c1507f83c5c2d3ff68e1dad69aca0a7ec28 |
| computers-5330 | computers | Computers | 5330 | India | 19 | No | 62550605 | $62.6 million | under 0.1% | 154657807 | $154.7 million | 0.1% | 2026-10-31 | https://www.census.gov/trade/downloads/2026/Merch/im_m/IMDB2610.ZIP | 6410e9de290eeef498f8c292b9ee9c1507f83c5c2d3ff68e1dad69aca0a7ec28 |
| computers-4759 | computers | Computers | 4759 | Italy | 20 | No | 58591063 | $58.6 million | under 0.1% | 55044638 | $55.0 million | under 0.1% | 2026-10-31 | https://www.census.gov/trade/downloads/2026/Merch/im_m/IMDB2610.ZIP | 6410e9de290eeef498f8c292b9ee9c1507f83c5c2d3ff68e1dad69aca0a7ec28 |
