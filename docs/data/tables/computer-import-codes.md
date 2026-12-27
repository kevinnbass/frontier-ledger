# The trade codes counted for computers and chips

Table `computer-import-codes` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One kind of goods with the official code it was counted by.

Note: No code is for AI. Servers are a tariff code that also holds other processing units.

- Rows: 10
- CSV: [computer-import-codes.csv](computer-import-codes.csv)
- Key: `good_id`
- Shown on the site at: `#/analysis/where-us-computer-imports-come-from`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| good_id | id | Kind of goods. The kinds overlap: servers and laptops are parts of computers, cards and units parts of parts, gpu of processors, processors of chips, chips of semiconductors. Never add them. |
| good | string | The kind of goods in words. |
| code | string | The code or the start of the codes counted. |
| code_kind | string | tariff code (Harmonized Tariff Schedule) or end-use group (a wider official group of tariff codes). |
| census_words | string | The words of the code in the bureau’s file, exact. For servers and laptops: the words of the main ten-digit code. |
| plain_words | string | What it holds, in plain words of this site. |
| fed_example | string | A product that Federal Reserve economists give as an example for the six-digit code in Table 1 of their note, exact. Blank where the table has none. |
| value_label | string | Imports from January to October 2026 in words. |
| value_usd | usd | The same in dollars. |
| first_year | year | First year since 2017 with imports under the code. |
| code_since | string | First month of the code, as year and month, where it began after January 2017. Blank for the others. |
| code_since_label | string | That month in words. |
| source_url | url | The Census Bureau file the sums were read from. The monthly files are large. |
| source_sha256 | string | Checksum of the saved workbook, or of the detail file inside the monthly archive. |
| fed_url | url | The economists’ note. |
| fed_sha256 | string | Checksum of its saved copy. |

## Rows

All 10 rows.

| good_id | good | code | code_kind | census_words | plain_words | fed_example | value_label | value_usd | first_year | code_since | code_since_label | source_url | source_sha256 | fed_url | fed_sha256 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| computers | Computers | 21300 | end-use group | COMPUTERS | Servers, laptops, desktop computers and terminals, with or without a use in AI. |  | $342.2 billion | 342168835148 | 2017 |  |  | https://www.census.gov/trade/downloads/2026/Merch/im_m/IMDB2610.ZIP | 6410e9de290eeef498f8c292b9ee9c1507f83c5c2d3ff68e1dad69aca0a7ec28 |  |  |
| servers | Servers and similar machines | 8471.50 | tariff code | DIGITAL PROCESSING UNITS EXCLUDE SUBHEADING 8471.41 OR 8471.49, MAY CONTAIN IN SAME HOUSING 1 OR 2 OF FOLLOWING: STORAGE, INPUT OR OUTPUT UNITS, NESOI | Processing units shipped by themselves, not as a laptop or a complete system. Servers fall here, but so do other such machines. | NVIDIA DGX server | $289.2 billion | 289199487376 | 2017 |  |  | https://www.census.gov/trade/downloads/2026/Merch/im_m/IMDB2610.ZIP | 6410e9de290eeef498f8c292b9ee9c1507f83c5c2d3ff68e1dad69aca0a7ec28 | https://www.federalreserve.gov/econres/notes/feds-notes/the-global-trade-effects-of-the-ai-infrastructure-boom-20260213.html | 590aba7cad7c187020ff1c006159ea578b05a97df8f196e3191b6800502ef330 |
| laptops | Laptops and other portable computers | 8471.30 | tariff code | PORTABLE DIGTL AUTOMATIC DATA PROCESSING MACHINES,WEIGHT NOT MORE THAN 10 KG,CONSISTING OF AT LEAST A CENTRAL PROCESSING UNIT,KEYBOARD & A DISPLAY | Computers of up to ten kilograms with a keyboard and a screen. |  | $46.3 billion | 46289659652 | 2017 |  |  | https://www.census.gov/trade/downloads/2026/Merch/im_m/IMDB2610.ZIP | 6410e9de290eeef498f8c292b9ee9c1507f83c5c2d3ff68e1dad69aca0a7ec28 |  |  |
| parts | Computer parts and accessories | 21301 | end-use group | COMPUTER ACCESSORIES | Memory boards, hard drives, other circuit boards, monitors, printers and other parts. |  | $228.4 billion | 228390727195 | 2017 |  |  | https://www.census.gov/trade/downloads/2026/Merch/im_m/IMDB2610.ZIP | 6410e9de290eeef498f8c292b9ee9c1507f83c5c2d3ff68e1dad69aca0a7ec28 |  |  |
| cards | Circuit boards for computers, such as graphics cards | 8473.30.1180 | tariff code | PARTS AND ACCESSORIES OF AUTOMATIC DATA PROCESSING MACHINES AND UNITS NOT INCORPORATING A CATHODE RAY TUBE, PRINTED CIRCUIT ASSEMBLIES;NESOI | Finished circuit boards for computers, other than memory. No code is for graphics cards alone. | NVIDIA GeForce RTX Graphics Cards | $46.1 billion | 46130253409 | 2017 |  |  | https://www.census.gov/trade/downloads/2026/Merch/im_m/IMDB2610.ZIP | 6410e9de290eeef498f8c292b9ee9c1507f83c5c2d3ff68e1dad69aca0a7ec28 | https://www.federalreserve.gov/econres/notes/feds-notes/the-global-trade-effects-of-the-ai-infrastructure-boom-20260213.html | 590aba7cad7c187020ff1c006159ea578b05a97df8f196e3191b6800502ef330 |
| units | Units suited to go inside computers, such as AI server boards | 8471.80.4000 | tariff code | UNITS, NESOI, SUITABLE FOR PHYSICAL INCORPORATION INTO AUTOMATIC DATA PROCESSING MACHINES OR UNITS THEREOF | Units suited to be built into a computer. No code is for AI boards alone. | NVIDIA HGX server baseboards | $14.2 billion | 14213871604 | 2017 |  |  | https://www.census.gov/trade/downloads/2026/Merch/im_m/IMDB2610.ZIP | 6410e9de290eeef498f8c292b9ee9c1507f83c5c2d3ff68e1dad69aca0a7ec28 | https://www.federalreserve.gov/econres/notes/feds-notes/the-global-trade-effects-of-the-ai-infrastructure-boom-20260213.html | 590aba7cad7c187020ff1c006159ea578b05a97df8f196e3191b6800502ef330 |
| chips | Chips shipped on their own | 8542 | tariff code | ELECTRONIC INTEGRATED CIRCUITS AND MICROASSEMBLIES; PARTS THEREOF | Processors, memory and other chips not yet built into a board or a machine, and parts of chips. |  | $47.2 billion | 47179738529 | 2017 |  |  | https://www.census.gov/trade/downloads/2026/Merch/im_m/IMDB2610.ZIP | 6410e9de290eeef498f8c292b9ee9c1507f83c5c2d3ff68e1dad69aca0a7ec28 |  |  |
| processors | Processor and controller chips | 8542.31 | tariff code | PROCESSORS AND CONTROLLERS, ELECTRONIC INTEGRATED CIRCUITS | The part of the chips that computes or controls, from car parts to servers. |  | $31.5 billion | 31520482973 | 2017 |  |  | https://www.census.gov/trade/downloads/2026/Merch/im_m/IMDB2610.ZIP | 6410e9de290eeef498f8c292b9ee9c1507f83c5c2d3ff68e1dad69aca0a7ec28 |  |  |
| gpu | Graphics chips shipped on their own | 8542.31.0040 | tariff code | PROCESSORS (INCLUDING MICROPROCESSORS): GRAPHICS PROCESSING UNITS (GPUS) | Bare graphics chips. The code began in July 2024, so its row for 2024 holds six months. |  | $2.4 billion | 2442033331 | 2024 | 2024-07 | July 2024 | https://www.census.gov/trade/downloads/2026/Merch/im_m/IMDB2610.ZIP | 6410e9de290eeef498f8c292b9ee9c1507f83c5c2d3ff68e1dad69aca0a7ec28 |  |  |
| semiconductors | Semiconductors, the wider official group | 21320 | end-use group | SEMICONDUCTORS | Chips, but also solid-state drives, solar panels and single parts such as diodes. |  | $121.7 billion | 121672862987 | 2017 |  |  | https://www.census.gov/trade/downloads/2026/Merch/im_m/IMDB2610.ZIP | 6410e9de290eeef498f8c292b9ee9c1507f83c5c2d3ff68e1dad69aca0a7ec28 |  |  |
