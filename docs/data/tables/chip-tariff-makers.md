# Trade court cases of chip and server makers

Table `chip-tariff-makers` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One trade court case with a maker of servers or chips, or a firm near the line, as first plaintiff.

Note: A suit is a claim.

- Rows: 36
- CSV: [chip-tariff-makers.csv](chip-tariff-makers.csv)
- Key: `case_number`
- Shown on the site at: `#/analysis/the-ai-chip-tariff`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| case_number | id | Case number at the court. |
| first_plaintiff | string | First plaintiff as the docket title prints it. |
| filed | date | Day the case was filed. |
| counted | string | yes if a paper shows that the company makes servers or chips, else no. |
| company_group | string | Short name of the company. Blank if not counted. |
| makes | string | Servers or chips. Blank if not counted. |
| reason | string | Why it is counted or not. |
| url | url | The page or paper for that. Blank if not counted. |

## Rows

All 36 rows.

| case_number | first_plaintiff | filed | counted | company_group | makes | reason | url |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 26-00432 | Trenton Technology, Inc. | 2026-01-08 | yes | Trenton | servers | Its own page lists rugged servers. | https://www.trentonsystems.com/military-computers |
| 26-00607 | Vishay Siliconix LLC | 2026-01-13 | yes | Vishay | chips | Its parent’s page: power semiconductors. | https://www.vishay.com/en/company/brands/siliconix/ |
| 26-00617 | Siliconix incorporated | 2026-01-13 | yes | Vishay | chips | Its parent’s page: power semiconductors. | https://www.vishay.com/en/company/brands/siliconix/ |
| 26-00914 | Hypertec USA, Inc. | 2026-02-03 | yes | Hypertec | servers | Its own page says it makes servers. | https://hypertec.com/ |
| 26-01127 | Lenovo (United States) Inc. | 2026-02-20 | yes | Lenovo | servers | Its complaint names servers among its goods. | https://regmedia.co.uk/2026/03/09/pacer_lenovo_tariff_filing.pdf |
| 26-01853 | Canaan U.S. Inc. | 2026-03-13 | yes | Canaan | chips | Its own page: “Creator of the World first ASIC Bitcoin Miner”. An ASIC is a chip made for one task. | https://www.canaan.io/ |
| 26-02366 | Ciara Technologies USA, Inc. | 2026-03-19 | yes | Hypertec | servers | Server brand of Hypertec. | https://hypertec.com/ciara/rack-mount-server/ |
| 26-02939 | Ciara Technologies Inc. | 2026-05-07 | yes | Hypertec | servers | Server brand of Hypertec. | https://hypertec.com/ciara/rack-mount-server/ |
| 26-03110 | Super Micro Computer, Inc. | 2026-06-18 | yes | Super Micro | servers | SEC class: electronic computers. | https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=1375365 |
| 26-04205 | Infineon Technologies Americas Corp. | 2026-09-28 | yes | Infineon | chips | Its own page offers semiconductors. | https://www.infineon.com/about |
| 26-04641 | Diodes Incorporated | 2026-10-20 | yes | Diodes | chips | SEC class: semiconductors. | https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=29002 |
| 25-00832 | Extreme Networks, Inc. | 2025-12-19 | no |  |  | Makes network gear. |  |
| 25-00871 | Siltronic Corp. | 2025-12-22 | no |  |  | Makes other electronic parts or materials. |  |
| 25-00895 | Teradyne, Inc. | 2025-12-22 | no |  |  | Makes tools to build or test chips, not chips. |  |
| 26-00326 | Lumentum Operations LLC | 2026-01-08 | no |  |  | Makes lasers or light-based links for networks. |  |
| 26-00402 | Trenton Technology, Inc. | 2026-01-08 | no |  |  | Withdrawn on Jan. 9, 2026; the company’s other case is counted. |  |
| 26-00599 | Vishay Sprague, Inc. | 2026-01-13 | no |  |  | Makes other electronic parts or materials. |  |
| 26-00604 | Vishay Americas, Inc. | 2026-01-13 | no |  |  | Makes other electronic parts or materials. |  |
| 26-00606 | Vishay HiRel Systems, LLC | 2026-01-13 | no |  |  | Makes other electronic parts or materials. |  |
| 26-00612 | Vishay Dale Electronics, LLC | 2026-01-13 | no |  |  | Makes other electronic parts or materials. |  |
| 26-01010 | IBIDEN CO., LTD. | 2026-02-13 | no |  |  | Makes other electronic parts or materials. |  |
| 26-01012 | IBIDEN U.S.A. CORPORATION | 2026-02-13 | no |  |  | Makes other electronic parts or materials. |  |
| 26-01762 | Veeco Instruments, Inc. | 2026-03-12 | no |  |  | Makes tools to build or test chips, not chips. |  |
| 26-02081 | Flextronics International USA, Inc. | 2026-03-16 | no |  |  | Builds many kinds of electronics to order; servers not named in a paper read here. |  |
| 26-02545 | InnoLight Technology (Suzhou) Ltd. | 2026-03-28 | no |  |  | Makes lasers or light-based links for networks. |  |
| 26-03050 | Ubiquiti Inc. | 2026-06-05 | no |  |  | Makes network gear. |  |
| 26-03083 | Shenzhen Bitland Information Technology Co., Ltd. | 2026-06-12 | no |  |  | Makes personal computers; no paper read here names servers. |  |
| 26-03107 | Corsair Memory, Inc. | 2026-06-18 | no |  |  | Makes memory modules and gear for personal computers. |  |
| 26-04014 | Kyocera AVX Components Corporation | 2026-09-16 | no |  |  | Makes other electronic parts or materials. |  |
| 26-04238 | FormFactor, Inc. | 2026-09-30 | no |  |  | Makes tools to build or test chips, not chips. |  |
| 26-04272 | Asia Vital Components Co., Ltd. | 2026-10-01 | no |  |  | Makes cooling for computers. |  |
| 26-04462 | Netgear Inc. | 2026-10-12 | no |  |  | Makes network gear. |  |
| 26-04721 | Ichor Systems, Inc. | 2026-10-23 | no |  |  | Makes tools to build or test chips, not chips. |  |
| 26-04925 | Celestica LLC | 2026-11-02 | no |  |  | Builds many kinds of electronics to order; servers not named in a paper read here. |  |
| 26-04928 | Celestica Oregon LLC | 2026-11-02 | no |  |  | Builds many kinds of electronics to order; servers not named in a paper read here. |  |
| 26-04998 | Wistron Infocomm Technology (America) Corporation | 2026-11-04 | no |  |  | Builds many kinds of electronics to order; servers not named in a paper read here. |  |
