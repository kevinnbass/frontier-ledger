# Formal air actions against data centers

Table `air-permit-data-center-orders` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One formal enforcement action against a counted site.

Note: Settled Dec. 21, 2021 to Dec. 20, 2026.

- Rows: 40
- CSV: [air-permit-data-center-orders.csv](air-permit-data-center-orders.csv)
- Key: `order_id`
- Shown on the site at: `#/analysis/data-centers-with-air-permits`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| epa_id | air-permit-data-centers | epa_id | 40 | 0 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| order_id | id | EPA’s number of the action. |
| epa_id | string | Line of the site in the air permit file. |
| name | string | Site as printed. |
| state | string | State where the site is. |
| company_in_name | string | Company printed in the site’s name, from the fixed list; else blank. |
| date | date | Day the settlement was entered. |
| penalty_usd | usd | Penalty in dollars, as the file gives it. |
| kind | string | Administrative order or court case. |
| office | string | Office that took the action: state, local or EPA. |
| case_number | string | Number of the case. |
| url | url | EPA’s report on the case. |

## Rows

All 40 rows.

| order_id | epa_id | name | state | company_in_name | date | penalty_usd | kind | office | case_number | url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 3605283786 | VA0000005110774220 | MICROSOFT CORPORATION – LEESBURG DATA CENTER (IAD01-02-03-04-05) | Virginia | Microsoft | 2026-10-26 | 99000.00 | Administrative Order | State | VA000A0005110774220F3265 | https://echo.epa.gov/enforcement-case-report?activity_id=3605283786 |
| 3605014667 | VA0000005115374112 | IRON MOUNTAIN INFORMATION MANAGEMENT LLC | Virginia | Iron Mountain | 2026-07-06 | 98980.00 | Administrative Order | State | VA000A0005115374112F3325 | https://echo.epa.gov/enforcement-case-report?activity_id=3605014667 |
| 3605313094 | VA0000005110774155 | ISKANDER (LC-1A) JAMSHID (LC-1B) KAVEH (LC2) LOHRASP VENTURES (LC3) | Virginia |  | 2026-11-18 | 82717.25 | Administrative Order | State | VA000A0005110774155F3521 | https://echo.epa.gov/enforcement-case-report?activity_id=3605313094 |
| 3604993080 | VA0000005117774288 | AMAZON DATA SERVICES INC. IAD450-456 COSNER TECH CAMPUS | Virginia | Amazon | 2026-06-24 | 72067.80 | Administrative Order | State | VA000A0005117774288F3354 | https://echo.epa.gov/enforcement-case-report?activity_id=3604993080 |
| 3604239236 | VA0000005110774160 | COMPASS IAD DATACENTER | Virginia | Compass | 2025-01-21 | 67794.00 | Administrative Order | State | VA000A0005110774160F2767 | https://echo.epa.gov/enforcement-case-report?activity_id=3604239236 |
| 3603935452 | CO0000000803102431 | IRON MOUNTAIN DATA CENTERS - FORTRUST | Colorado | Iron Mountain | 2024-02-27 | 60975.00 | Administrative Order | State | CO000A0000080310243100006 | https://echo.epa.gov/enforcement-case-report?activity_id=3603935452 |
| 3605014668 | VA0000005108700210 | QTS RICHMOND DATA CENTER | Virginia | QTS | 2026-07-02 | 51939.25 | Administrative Order | State | VA000A0005108700210F3213 | https://echo.epa.gov/enforcement-case-report?activity_id=3605014668 |
| 3603267519 | VA0000005110774169 | ALIGNED ENERGY DATA CENTERS (ASHBURN), LLC | Virginia | Aligned | 2022-06-28 | 35695.92 | Administrative Order | State | VA000A0005110774169F1958 | https://echo.epa.gov/enforcement-case-report?activity_id=3603267519 |
| 3604029612 | CO0000000803500754 | FLEXENTIAL CORP - COMPARK DATA CENTER | Colorado | Flexential | 2024-06-26 | 31500.00 | Administrative Order | State | CO000A0000080350075400006 | https://echo.epa.gov/enforcement-case-report?activity_id=3604029612 |
| 3603656123 | VA0000005105900402 | VIENNA CLOUD | Virginia |  | 2023-07-13 | 27988.56 | Administrative Order | State | VA000A0005105900402F2465 | https://echo.epa.gov/enforcement-case-report?activity_id=3603656123 |
| 3605014666 | VA0000005110774162 | VANTAGE DATA CENTERS VA11, VA12, VA13, VA14, & VA15 | Virginia | Vantage | 2026-07-06 | 26160.00 | Administrative Order | State | VA000A0005110774162F3259 | https://echo.epa.gov/enforcement-case-report?activity_id=3605014666 |
| 3605049676 | VA0000005105900402 | VIENNA CLOUD | Virginia |  | 2026-08-12 | 21510.00 | Administrative Order | State | VA000A0005105900402F3426 | https://echo.epa.gov/enforcement-case-report?activity_id=3605049676 |
| 3603530816 | IL000043030AKW | ENSONO DATA CENTER | Illinois |  | 2024-02-01 | 20000.00 | Civil Judicial Action | State | IL000ACM20230306100019824 | https://echo.epa.gov/enforcement-case-report?activity_id=3603530816 |
| 3604487088 | CASAC0000606701913 | NTT GLOBAL DATA CENTERS | California | NTT | 2025-05-07 | 18820.00 | Administrative Order | Local | CASACA200279818 | https://echo.epa.gov/enforcement-case-report?activity_id=3604487088 |
| 3605225012 | VA0000005115374112 | IRON MOUNTAIN INFORMATION MANAGEMENT LLC | Virginia | Iron Mountain | 2026-09-21 | 13905.00 | Administrative Order | State | VA000A0005115374112F3566 | https://echo.epa.gov/enforcement-case-report?activity_id=3605225012 |
| 3603543551 | TX0000004811301000 | EQUINIX N STEMMONS FREEWAY DALLAS | Texas | Equinix | 2024-04-23 | 13703.00 | Administrative Order | State | TX000A918373392023013 | https://echo.epa.gov/enforcement-case-report?activity_id=3603543551 |
| 3604128889 | VA0000005110774114 | CYRUSONE KINCORA | Virginia | CyrusOne | 2024-10-07 | 12544.86 | Administrative Order | State | VA000A0005110774114F2734 | https://echo.epa.gov/enforcement-case-report?activity_id=3604128889 |
| 3604919704 | VA0000005168374246 | SI NVA05A, LLC AND SI NVA05D, LLC | Virginia |  | 2026-04-27 | 12362.31 | Administrative Order | State | VA000A0005168374246F3363 | https://echo.epa.gov/enforcement-case-report?activity_id=3604919704 |
| 3603631507 | VA0000005105974207 | AMAZON DCA-54 | Virginia | Amazon | 2023-06-20 | 10820.00 | Administrative Order | State | VA000A0005105974207F2376 | https://echo.epa.gov/enforcement-case-report?activity_id=3603631507 |
| 3604104690 | VA0000005110774164 | CYRUSONE NORTHERN VIRGINIA DATA CENTER - MARIES ROAD | Virginia | CyrusOne | 2024-09-16 | 10428.60 | Administrative Order | State | VA000A0005110774164F2735 | https://echo.epa.gov/enforcement-case-report?activity_id=3604104690 |
| 3603988320 | CO0000000803500412 | VISA USA - O.C.C. DATA CENTER CAMPUS | Colorado |  | 2024-04-25 | 7525.00 | Administrative Order | State | CO000A0000080350041200012 | https://echo.epa.gov/enforcement-case-report?activity_id=3603988320 |
| 3604128890 | VA0000005110774173 | CYRUSONE STERLING IX/X/XI | Virginia | CyrusOne | 2024-10-07 | 6630.00 | Administrative Order | State | VA000A0005110774173F2811 | https://echo.epa.gov/enforcement-case-report?activity_id=3604128890 |
| 3603637100 | VA0000005110774114 | CYRUSONE KINCORA | Virginia | CyrusOne | 2023-06-22 | 5734.41 | Administrative Order | State | VA000A0005110774114F2372 | https://echo.epa.gov/enforcement-case-report?activity_id=3603637100 |
| 3603928482 | PA000704599 | INNOVATION 2201 LLC / UPPER MERION TWP | Pennsylvania |  | 2024-03-01 | 4500.00 | Administrative Order | State | PA000A0000E00000000426425 | https://echo.epa.gov/enforcement-case-report?activity_id=3603928482 |
| 3603843126 | VA0000005110701033 | INTERGATE - ASHBURN, LLC | Virginia |  | 2024-01-23 | 4134.00 | Administrative Order | State | VA000A0005110701033F2585 | https://echo.epa.gov/enforcement-case-report?activity_id=3603843126 |
| 3604947718 | VA0000005168374262 | DIGITAL THIRD SECOND MANASSAS, LLC & DIGITAL CARVER BRICKYARD, LLC. | Virginia |  | 2026-05-26 | 3663.44 | Administrative Order | State | VA000A0005168374262F3438 | https://echo.epa.gov/enforcement-case-report?activity_id=3604947718 |
| 3604673818 | PAPAM0004210110180 | 365 DATA CENTERS | Pennsylvania |  | 2025-12-30 | 3536.22 | Administrative Order | Local | PAPAMA200284389 | https://echo.epa.gov/enforcement-case-report?activity_id=3604673818 |
| 3603850976 | TX0000004811301000 | EQUINIX N STEMMONS FREEWAY DALLAS | Texas | Equinix | 2024-06-18 | 3250.00 | Administrative Order | State | TX000A981580882024009 | https://echo.epa.gov/enforcement-case-report?activity_id=3603850976 |
| 3604844180 | VA0000005110774160 | COMPASS IAD DATACENTER | Virginia | Compass | 2026-03-16 | 2646.00 | Administrative Order | State | VA000A0005110774160F3273 | https://echo.epa.gov/enforcement-case-report?activity_id=3604844180 |
| 3604658695 | PAPAM0004210110499 | H5 DATA CENTERS | Pennsylvania | H5 Data Centers | 2025-11-25 | 2345.00 | Administrative Order | Local | PAPAMA200283799 | https://echo.epa.gov/enforcement-case-report?activity_id=3604658695 |
| 3605119424 | GA0000001309700100 | FLEXENTIAL CORPORATION | Georgia | Flexential | 2026-06-29 | 2000.00 | Administrative Order | State | GA000A0000130970010000008 | https://echo.epa.gov/enforcement-case-report?activity_id=3605119424 |
| 3604601052 | FL0000001209500128 | CORESITE REAL ESTATE OR1 LLC | Florida | CoreSite | 2025-10-01 | 1749.25 | Administrative Order | State | FL000A0000120950012800019 | https://echo.epa.gov/enforcement-case-report?activity_id=3604601052 |
| 3604463782 | PA000756283 | TIERPOINT PENNSYLVANIA TWO LLC | Pennsylvania | TierPoint | 2025-06-09 | 1343.00 | Administrative Order | State | PA000A0000E00000000444115 | https://echo.epa.gov/enforcement-case-report?activity_id=3604463782 |
| 3604658685 | PAPAM0004210110499 | H5 DATA CENTERS | Pennsylvania | H5 Data Centers | 2025-11-25 | 1093.33 | Administrative Order | Local | PAPAMA200283797 | https://echo.epa.gov/enforcement-case-report?activity_id=3604658685 |
| 3604486057 | NJ0000003403536207 | MORGAN STANLEY DATA CENTER | New Jersey |  | 2023-06-14 | 500.00 | Administrative Order | State | NJ000APEA20000236207 | https://echo.epa.gov/enforcement-case-report?activity_id=3604486057 |
| 3604029855 | NJ0000003403942364 | BARCLAYS CAPITAL DATA CENTER | New Jersey |  | 2024-05-30 | 200.00 | Administrative Order | State | NJ000APEA23000142364 | https://echo.epa.gov/enforcement-case-report?activity_id=3604029855 |
| 3604514534 | AZMCA004013X138847 | COMPASS DATACENTERS PHX I | Arizona | Compass | 2025-03-31 | 0.00 | Administrative Order | Local | AZMCAAENF028417ST8702 | https://echo.epa.gov/enforcement-case-report?activity_id=3604514534 |
| 3604614120 | MA0000002512100795 | MARKLEY LOWELL | Massachusetts |  | 2025-09-29 | 0.00 | Administrative Order | State | MA000A200282433 | https://echo.epa.gov/enforcement-case-report?activity_id=3604614120 |
| 3605038725 | IL000043450ACJ | NTT GLOBAL DATA CENTERS CH LLC | Illinois | NTT | 2026-07-02 | 0.00 | Administrative Order | State | IL000ACM20260805152747565 | https://echo.epa.gov/enforcement-case-report?activity_id=3605038725 |
| 3605117914 | AZMCA004013X138847 | COMPASS DATACENTERS PHX I | Arizona | Compass | 2026-08-11 | 0.00 | Administrative Order | Local | AZMCAAENF030619ST9046 | https://echo.epa.gov/enforcement-case-report?activity_id=3605117914 |
