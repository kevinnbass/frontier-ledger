# Sites under other industry codes in the air permit file

Table `air-permit-data-centers-other-codes` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One line of EPA’s air permit file marked as operating that the page does not count: code 541513, or a listed company’s name.

Note: Some lines are offices, stores or oil sites. Filter company_counted = Yes for more sites of a company.

- Rows: 130
- CSV: [air-permit-data-centers-other-codes.csv](air-permit-data-centers-other-codes.csv)
- Key: `epa_id`
- Shown on the site at: `#/analysis/data-centers-with-air-permits`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| epa_id | id | Number of the line in EPA’s air permit file. |
| name | string | Name as the file prints it. |
| city | string | Place as printed. |
| state | string | State where the site is. |
| industry_codes | string | Industry codes (NAICS) in the file. |
| management_code | string | Yes if one is 541513, computer facilities management. |
| size | string | Major; held below major by its permit (EPA: synthetic minor); minor; or not stated. |
| company_in_name | string | Printed name match. Quality Investment Properties is shown separately and excluded from QTS. |
| company_counted | string | Yes if the line is in the number of more sites of that company. |
| why_not | string | Why a line with a company’s name is not in that number. |
| orders | integer | Formal enforcement actions settled in the five years. |
| penalties_usd | usd | Penalties in these actions. |
| url | url | EPA’s report on the site. |

## Rows

All 130 rows.

| epa_id | name | city | state | industry_codes | management_code | size | company_in_name | company_counted | why_not | orders | penalties_usd | url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| AL000000010970AMAZ | AMAZON.COM.DEDC, LLC | THEODORE | Alabama | 493110 | No | Minor | Amazon | No | Amazon’s stores, deliveries or building work, not its data center company | 0 | 0.00 | https://echo.epa.gov/detailed-facility-report?fid=AL000000010970AMAZ |
| ALJEF0000107301019 | BELLSOUTH TELECOMMUNICTIONS, INC.DBA AT&T ALABAM | BIRMINGHAM | Alabama | 541513 | Yes | Held below major by its permit |  | No |  | 0 | 0.00 | https://echo.epa.gov/detailed-facility-report?fid=ALJEF0000107301019 |
| AZPNC0000402110180 | EL PASO NATURAL GAS- ORACLE COMP | ORACLE | Arizona | 486210 | No | Major | Oracle | No | An oil or gas site | 0 | 0.00 | https://echo.epa.gov/detailed-facility-report?fid=AZPNC0000402110180 |
| AZMCA000000F006261 | MICROSOFT CORP - BROADWAY RD | MARICOPA COUNTY | Arizona | 532490 | No | Held below major by its permit | Microsoft | Yes |  | 0 | 0.00 | https://echo.epa.gov/detailed-facility-report?fid=AZMCA000000F006261 |
| CABAAB3667 | GOOGLE LLC | MOUNTAIN VIEW | California | 334111 | No | Held below major by its permit | Google | Yes |  | 0 | 0.00 | https://echo.epa.gov/detailed-facility-report?fid=CABAAB3667 |
| CO0000000800102198 | AMAZON INC - AMAZON DEN5 | AURORA | Colorado | 454111 493110 | No | Minor | Amazon | No | Amazon’s stores, deliveries or building work, not its data center company | 0 | 0.00 | https://echo.epa.gov/detailed-facility-report?fid=CO0000000800102198 |
| CO0000000800501767 | AMAZON.COM SERVICES - AMAZON.COM - DEN8 | AURORA | Colorado | 454111 | No | Minor | Amazon | No | Amazon’s stores, deliveries or building work, not its data center company | 0 | 0.00 | https://echo.epa.gov/detailed-facility-report?fid=CO0000000800501767 |
| CO0000000804102186 | AMAZON.COM SERVICES - DEN4 | COLORADO SPRINGS | Colorado | 493110 | No | Minor | Amazon | No | Amazon’s stores, deliveries or building work, not its data center company | 0 | 0.00 | https://echo.epa.gov/detailed-facility-report?fid=CO0000000804102186 |
| CO0000000800501813 | AMAZON.COM SERVICES - SCO02-SSD | GREENWOOD VILLAGE AREA | Colorado | 493110 | No | Minor | Amazon | No | Amazon’s stores, deliveries or building work, not its data center company | 0 | 0.00 | https://echo.epa.gov/detailed-facility-report?fid=CO0000000800501813 |
| CO0000000800501443 | DATABANK - DEN2 AND DEN5 | ARAPAHOE COUNTY | Colorado | 323113 | No | Held below major by its permit | DataBank | Yes |  | 0 | 0.00 | https://echo.epa.gov/detailed-facility-report?fid=CO0000000800501443 |
| CO0000000800501629 | EQUINIX LLC - EQUINIX LLC DE1 | CENTENNIAL | Colorado | 238210 | No | Minor | Equinix | Yes |  | 0 | 0.00 | https://echo.epa.gov/detailed-facility-report?fid=CO0000000800501629 |
| CO0000000803500404 | EQUINIX LLC - VDC I LLC | ENGLEWOOD | Colorado | 517110 517311 | No | Held below major by its permit | Equinix | Yes |  | 0 | 0.00 | https://echo.epa.gov/detailed-facility-report?fid=CO0000000803500404 |
| CO0000000800101861 | GOOGLE, INC | THORNTON | Colorado | 511210 | No | Minor | Google | Yes |  | 0 | 0.00 | https://echo.epa.gov/detailed-facility-report?fid=CO0000000800101861 |
| CT0000000900108056 | UBS AMERICAS INC. | SHELTON | Connecticut | 541513 | Yes | Held below major by its permit |  | No |  | 0 | 0.00 | https://echo.epa.gov/detailed-facility-report?fid=CT0000000900108056 |
| DE0000001000300924 | AMAZON.COM SERVICES LLC. | MIDDLETOWN | Delaware | 323117 493110 | No | Held below major by its permit | Amazon | No | Amazon’s stores, deliveries or building work, not its data center company | 0 | 0.00 | https://echo.epa.gov/detailed-facility-report?fid=DE0000001000300924 |
| DE0000001000300804 | JP MORGAN CHASE - MORGAN CHRISTIANA CENTER | NEWARK | Delaware | 522110 | No | Held below major by its permit | JPMorgan Chase | Yes |  | 0 | 0.00 | https://echo.epa.gov/detailed-facility-report?fid=DE0000001000300804 |
| DE0000001000300918 | JP MORGAN CHASE 880 POWDER MILL ROAD | WILMINGTON | Delaware | 493190 | No | Minor | JPMorgan Chase | Yes |  | 0 | 0.00 | https://echo.epa.gov/detailed-facility-report?fid=DE0000001000300918 |
| FL0000001202501286 | QUALITY TECHNOLOGY SERVICES | FLORIDA | Florida | 999999 | No | Minor | QTS | Yes |  | 0 | 0.00 | https://echo.epa.gov/detailed-facility-report?fid=FL0000001202501286 |
| GA0000001312100969 | MICROSOFT CORPORATION - ATL06 FACILITY | EAST POINT | Georgia | 541513 | Yes | Held below major by its permit | Microsoft | Yes |  | 0 | 0.00 | https://echo.epa.gov/detailed-facility-report?fid=GA0000001312100969 |
| GA0000001309700097 | MICROSOFT CORPORATION - FTY01 FACILITY | DOUGLASVILLE | Georgia | 541513 | Yes | Held below major by its permit | Microsoft | Yes |  | 0 | 0.00 | https://echo.epa.gov/detailed-facility-report?fid=GA0000001309700097 |
| GA0000001312100968 | MICROSOFT CORPORATION- CCO06 FACILITY | PALMETTO | Georgia | 541513 | Yes | Major | Microsoft | Yes |  | 1 | 1000.00 | https://echo.epa.gov/detailed-facility-report?fid=GA0000001312100968 |
| GA0000001313500235 | QUALITY INVESTMENT PROPERTIES SUWANEE, LLC | SUWANEE | Georgia | 541513 | Yes | Held below major by its permit | Quality Investment Properties | No | Name does not say QTS or Quality Technology Services | 1 | 9270.00 | https://echo.epa.gov/detailed-facility-report?fid=GA0000001313500235 |
| GA0000001313500345 | SERVERFARM, LLC | SUWANEE | Georgia | 541513 | Yes | Minor |  | No |  | 0 | 0.00 | https://echo.epa.gov/detailed-facility-report?fid=GA0000001313500345 |
| 0900000015003R9740 | AMAZON CONSTRUCTION INC | HONOLULU | Hawaii | 238910 | No | Minor | Amazon | No | Amazon’s stores, deliveries or building work, not its data center company | 0 | 0.00 | https://echo.epa.gov/detailed-facility-report?fid=0900000015003R9740 |
| IL000031600GWW | 1547 CSR CHICAGO WELLS LLC | CHICAGO | Illinois | 541513 | Yes | Minor |  | No |  | 0 | 0.00 | https://echo.epa.gov/detailed-facility-report?fid=IL000031600GWW |
| IL000197420ACL | AMAZON.COM SERVICES LLC | CHANNAHON | Illinois | 339999 | No | Minor | Amazon | No | Amazon’s stores, deliveries or building work, not its data center company | 0 | 0.00 | https://echo.epa.gov/detailed-facility-report?fid=IL000197420ACL |
| IL000197065ACC | AMAZON.COM SVCS LLC ORD4 | MONEE | Illinois | 493110 | No | Minor | Amazon | No | Amazon’s stores, deliveries or building work, not its data center company | 0 | 0.00 | https://echo.epa.gov/detailed-facility-report?fid=IL000197065ACC |
| IL000043407AEM | COLOVORE LLC | AURORA | Illinois | 541513 | Yes | Minor |  | No |  | 0 | 0.00 | https://echo.epa.gov/detailed-facility-report?fid=IL000043407AEM |
| IL000031600GVJ | CORESITE | CHICAGO | Illinois | 561499 | No | Minor | CoreSite | Yes |  | 0 | 0.00 | https://echo.epa.gov/detailed-facility-report?fid=IL000031600GVJ |
| IL000031600VFY | CORESITE | CHICAGO | Illinois | 339999 | No | Minor | CoreSite | Yes |  | 0 | 0.00 | https://echo.epa.gov/detailed-facility-report?fid=IL000031600VFY |
| IL000161045AJA | DEERE & CO | MOLINE | Illinois | 541513 | Yes | Minor |  | No |  | 0 | 0.00 | https://echo.epa.gov/detailed-facility-report?fid=IL000161045AJA |
| IL000031096AOH | DIGITAL GRAND AVENUE LLC | FRANKLIN PARK | Illinois | 541513 | Yes | Held below major by its permit |  | No |  | 0 | 0.00 | https://echo.epa.gov/detailed-facility-report?fid=IL000031096AOH |
| IL000031600LXN | DIGITAL REALTY TRUST LP | CHICAGO | Illinois | 339999 541513 | Yes | Minor | Digital Realty | Yes |  | 0 | 0.00 | https://echo.epa.gov/detailed-facility-report?fid=IL000031600LXN |
| IL000031600GVA | DXC TECHNOLOGY SERVICES LLC | CHICAGO | Illinois | 541513 | Yes | Minor | DXC Technology | Yes |  | 0 | 0.00 | https://echo.epa.gov/detailed-facility-report?fid=IL000031600GVA |
| IL000031440AYG | EDGECONNEX | ELK GROVE VILLAGE | Illinois | 541513 | Yes | Minor | EdgeConneX | Yes |  | 0 | 0.00 | https://echo.epa.gov/detailed-facility-report?fid=IL000031440AYG |
| IL000031600GNA | EQUINIX LLC | CHICAGO | Illinois | 541513 | Yes | Held below major by its permit | Equinix | Yes |  | 0 | 0.00 | https://echo.epa.gov/detailed-facility-report?fid=IL000031600GNA |
| IL000043095AAV | EQUINIX LLC | WESTMONT | Illinois | 517911 | No | Minor | Equinix | Yes |  | 0 | 0.00 | https://echo.epa.gov/detailed-facility-report?fid=IL000043095AAV |
| IL000031063AUJ | IRON MOUNTAIN | DES PLAINES | Illinois | 339999 541513 | Yes | Minor | Iron Mountain | Yes |  | 0 | 0.00 | https://echo.epa.gov/detailed-facility-report?fid=IL000031063AUJ |
| IL000031600HAC | JP MORGAN CHASE | CHICAGO | Illinois | 531120 | No | Minor | JPMorgan Chase | Yes |  | 0 | 0.00 | https://echo.epa.gov/detailed-facility-report?fid=IL000031600HAC |
| IL000031600PMF | SF CH1, LLC | CHICAGO | Illinois | 541513 | Yes | Held below major by its permit |  | No |  | 0 | 0.00 | https://echo.epa.gov/detailed-facility-report?fid=IL000031600PMF |
| IL000031440AOD | SI CHIO1 ABS LLC | ELK GROVE VILLAGE | Illinois | 541513 | Yes | Minor |  | No |  | 1 | 0.00 | https://echo.epa.gov/detailed-facility-report?fid=IL000031440AOD |
| IL000031471AEU | T5@CHICAGO III LP | NORTHLAKE | Illinois | 541513 | Yes | Minor |  | No |  | 0 | 0.00 | https://echo.epa.gov/detailed-facility-report?fid=IL000031471AEU |
| IL000097025AFB | T5@CHICAGO IV, LP | GRAYSLAKE | Illinois | 541513 | Yes | Minor |  | No |  | 0 | 0.00 | https://echo.epa.gov/detailed-facility-report?fid=IL000097025AFB |
| IA0001900008201183 | AMAZON.COM SERVICE LLC - MLI1 | DAVENPORT | Iowa | 493110 | No | Minor | Amazon | No | Amazon’s stores, deliveries or building work, not its data center company | 0 | 0.00 | https://echo.epa.gov/detailed-facility-report?fid=IA0001900008201183 |
| IA0001900007801133 | AMAZON.COM SERVICES LLC - OMA5 | COUNCIL BLUFFS | Iowa | 493110 | No | Minor | Amazon | No | Amazon’s stores, deliveries or building work, not its data center company | 0 | 0.00 | https://echo.epa.gov/detailed-facility-report?fid=IA0001900007801133 |
| IAPLK0001915303351 | AMAZON.COM SERVICES, INC. | BONDURANT | Iowa | 454110 493110 | No | Minor | Amazon | No | Amazon’s stores, deliveries or building work, not its data center company | 0 | 0.00 | https://echo.epa.gov/detailed-facility-report?fid=IAPLK0001915303351 |
| IAPLK0001915302909 | AMAZON.COM SERVICES, LLC | ANKENY | Iowa | 493110 | No | Minor | Amazon | No | Amazon’s stores, deliveries or building work, not its data center company | 0 | 0.00 | https://echo.epa.gov/detailed-facility-report?fid=IAPLK0001915302909 |
| IA0000001910500073 | INFRASTRUCTURE TECHNOLOGY SOLUTIONS LLC | MONTICELLO (HISTORICAL) | Iowa | 541513 | Yes | Held below major by its permit |  | No |  | 0 | 0.00 | https://echo.epa.gov/detailed-facility-report?fid=IA0000001910500073 |
| IA0000001911301245 | INVOLTA | MARION | Iowa | 541513 | Yes | Minor |  | No |  | 0 | 0.00 | https://echo.epa.gov/detailed-facility-report?fid=IA0000001911301245 |
| IAPLK0001915302086 | MICROSOFT CORPORATION - WILLOW CREEK/GINGER EAST DATA | DES MOINES | Iowa | 511210 | No | Major | Microsoft | Yes |  | 0 | 0.00 | https://echo.epa.gov/detailed-facility-report?fid=IAPLK0001915302086 |
| IAPLK0001915302207 | ONENECK IT SOLUTIONS | URBANDALE | Iowa | 541513 | Yes | Minor |  | No |  | 0 | 0.00 | https://echo.epa.gov/detailed-facility-report?fid=IAPLK0001915302207 |
| KY0000002101500271 | AMAZON DATA SERVICES INC | FLORENCE | Kentucky | 334111 | No | Minor | Amazon | Yes |  | 0 | 0.00 | https://echo.epa.gov/detailed-facility-report?fid=KY0000002101500271 |
| LA0000002207300621 | JP MORGAN CHASE - 700 KANSAS LN - SN MJE03987 | MONROE | Louisiana | 812930 | No | Not stated | JPMorgan Chase | Yes |  | 0 | 0.00 | https://echo.epa.gov/detailed-facility-report?fid=LA0000002207300621 |
| LA0000002207300620 | JP MORGAN CHASE - 700 KANSAS LN - SN PRH04712 | MONROE | Louisiana | 812930 | No | Not stated | JPMorgan Chase | No | Same EPA site number and address as another line | 0 | 0.00 | https://echo.epa.gov/detailed-facility-report?fid=LA0000002207300620 |
| LA0000002207300176 | JP MORGAN CHASE - 780 DELTA DR - SN CT200195 | MONROE | Louisiana | 812930 | No | Not stated | JPMorgan Chase | Yes |  | 0 | 0.00 | https://echo.epa.gov/detailed-facility-report?fid=LA0000002207300176 |
| ME0000002300501036 | L. L.BEAN, INC. | FREEPORT | Maine | 541513 | Yes | Held below major by its permit |  | No |  | 0 | 0.00 | https://echo.epa.gov/detailed-facility-report?fid=ME0000002300501036 |
| MA0000002511801650 | AMAZON COM SERVICES LLC ORH5 | UXBRIDGE | Massachusetts | 493110 | No | Not stated | Amazon | No | Amazon’s stores, deliveries or building work, not its data center company | 0 | 0.00 | https://echo.epa.gov/detailed-facility-report?fid=MA0000002511801650 |
| MA0000002511903263 | CORESITE RE 70 INNERBELT LLC | SOMERVILLE | Massachusetts | 531120 | No | Held below major by its permit | CoreSite | Yes |  | 0 | 0.00 | https://echo.epa.gov/detailed-facility-report?fid=MA0000002511903263 |
| MA0000002511800320 | DXC TECHNOLOGY SERVICES LLC | LITTLETON | Massachusetts | 334111 | No | Minor | DXC Technology | Yes |  | 0 | 0.00 | https://echo.epa.gov/detailed-facility-report?fid=MA0000002511800320 |
| MA0000002511902955 | EARTHLINK BUSINESS | MARLBOROUGH, CITY OF | Massachusetts | 541513 | Yes | Held below major by its permit |  | No |  | 0 | 0.00 | https://echo.epa.gov/detailed-facility-report?fid=MA0000002511902955 |
| MI00000000000B1577 | GREDE IRON MOUNTAIN, LLC | KINGSFORD | Michigan | 331511 | No | Major | Iron Mountain | No | A foundry, quarry or mine | 0 | 0.00 | https://echo.epa.gov/detailed-facility-report?fid=MI00000000000B1577 |
| MI00000000000P0608 | JP MORGAN CHASE BANK, NATIONAL ASSOCIATION | VAN BUREN TOWNSHIP | Michigan | 517810 | No | Held below major by its permit | JPMorgan Chase | Yes |  | 0 | 0.00 | https://echo.epa.gov/detailed-facility-report?fid=MI00000000000P0608 |
| MN0000002713700299 | NTT OF MINNESOTA INC - METALLIC | FORBES | Minnesota | 212210 | No | Minor | NTT | No | A foundry, quarry or mine | 0 | 0.00 | https://echo.epa.gov/detailed-facility-report?fid=MN0000002713700299 |
| MO0000002918700006 | NEW FRONTIER MATERIALS OPERATIONS BETA LLC-IRON MOUNTAIN TRAPROCK | IRON MOUNTAIN | Missouri | 212311 | No | Minor | Iron Mountain | No | A foundry, quarry or mine | 0 | 0.00 | https://echo.epa.gov/detailed-facility-report?fid=MO0000002918700006 |
| NH0000003301300175 | AMAZON LOGISTICS, INC. | HOOKSETT | New Hampshire | 452910 493110 | No | Minor | Amazon | No | Amazon’s stores, deliveries or building work, not its data center company | 0 | 0.00 | https://echo.epa.gov/detailed-facility-report?fid=NH0000003301300175 |
| NJ00013796 | AMAZON.COM SERVICES LLC - DJZ4 | KEARNY | New Jersey | 493110 | No | Held below major by its permit | Amazon | No | Amazon’s stores, deliveries or building work, not its data center company | 0 | 0.00 | https://echo.epa.gov/detailed-facility-report?fid=NJ00013796 |
| NJ00019156 | AMAZON.COM SERVICES LLC - EWR6 | WOODBRIDGE | New Jersey | 493110 | No | Minor | Amazon | No | Amazon’s stores, deliveries or building work, not its data center company | 0 | 0.00 | https://echo.epa.gov/detailed-facility-report?fid=NJ00019156 |
| NJ00011186 | CYXTERA - NJ2X | WEEHAWKEN | New Jersey | 541513 | Yes | Held below major by its permit |  | No |  | 1 | 9000.00 | https://echo.epa.gov/detailed-facility-report?fid=NJ00011186 |
| NJ00012845 | EQUINIX | NORTH BERGEN | New Jersey | 517110 | No | Held below major by its permit | Equinix | Yes |  | 0 | 0.00 | https://echo.epa.gov/detailed-facility-report?fid=NJ00012845 |
| NJ00016668 | IBM CORP ENVIRONMENTAL AFFAIRS | SOUTH BRUNSWICK, TOWNSHIP OF | New Jersey | 541513 | Yes | Minor |  | No |  | 0 | 0.00 | https://echo.epa.gov/detailed-facility-report?fid=NJ00016668 |
| NJ00018941 | IRON MOUNTAIN | EDISON | New Jersey | 531390 | No | Held below major by its permit | Iron Mountain | Yes |  | 1 | 14400.00 | https://echo.epa.gov/detailed-facility-report?fid=NJ00018941 |
| NJ00000012363 | JP MORGAN CHASE | WEEHAWKEN | New Jersey | 531120 | No | Held below major by its permit | JPMorgan Chase | Yes |  | 0 | 0.00 | https://echo.epa.gov/detailed-facility-report?fid=NJ00000012363 |
| NJ0000003400302838 | JP MORGAN CHASE BANK | CARLSTADT | New Jersey | 531120 | No | Held below major by its permit | JPMorgan Chase | Yes |  | 0 | 0.00 | https://echo.epa.gov/detailed-facility-report?fid=NJ0000003400302838 |
| NJ00032599 | NA-NE-C01 JMPC TOTOWA NJ | TOTOWA, BOROUGH OF | New Jersey | 541513 | Yes | Held below major by its permit |  | No |  | 0 | 0.00 | https://echo.epa.gov/detailed-facility-report?fid=NJ00032599 |
| NJ00061535 | QTS INVESTMENTS PROPERTIES PRINCETON LLC | EAST WINDSOR VILLAGE SHOPPING CENTER | New Jersey | 541513 | Yes | Held below major by its permit | QTS | Yes |  | 0 | 0.00 | https://echo.epa.gov/detailed-facility-report?fid=NJ00061535 |
| NJ00032577 | TELX-CLIFTON LLC | CLIFTON | New Jersey | 541513 | Yes | Held below major by its permit |  | No |  | 0 | 0.00 | https://echo.epa.gov/detailed-facility-report?fid=NJ00032577 |
| NM0000003501500925 | ORACLE 21 FEDERAL 3H | WHITES CITY | New Mexico | 999999 | No | Not stated | Oracle | No | An oil or gas site | 0 | 0.00 | https://echo.epa.gov/detailed-facility-report?fid=NM0000003501500925 |
| NM0000003501500657 | ORACLE LATERAL | WHITES CITY | New Mexico | 999999 | No | Minor | Oracle | No | An oil or gas site | 0 | 0.00 | https://echo.epa.gov/detailed-facility-report?fid=NM0000003501500657 |
| NMCOA0003500100513 | TRW | ALBUQUERQUE | New Mexico | 541513 | Yes | Minor |  | No |  | 0 | 0.00 | https://echo.epa.gov/detailed-facility-report?fid=NMCOA0003500100513 |
| NY0000003392400119 | DATABANK LGA3 | ORANGETOWN | New York | 517312 | No | Held below major by its permit | DataBank | Yes |  | 0 | 0.00 | https://echo.epa.gov/detailed-facility-report?fid=NY0000003392400119 |
| NY0000002610101096 | J P MORGAN CHASE | BROOKLYN | New York | 999999 | No | Minor | JPMorgan Chase | Yes |  | 0 | 0.00 | https://echo.epa.gov/detailed-facility-report?fid=NY0000002610101096 |
| NY0000002610101097 | J P MORGAN CHASE | BROOKLYN | New York | 999999 | No | Minor | JPMorgan Chase | Yes |  | 0 | 0.00 | https://echo.epa.gov/detailed-facility-report?fid=NY0000002610101097 |
| NY0000002620401446 | J P MORGAN CHASE 270 PARK AVE | NEW YORK | New York | 999999 | No | Held below major by its permit | JPMorgan Chase | Yes |  | 0 | 0.00 | https://echo.epa.gov/detailed-facility-report?fid=NY0000002620401446 |
| OH0000001318578715 | AMAZON.COM SERVICES LLC - CAK4 | VALLEY VIEW | Ohio | 323111 | No | Held below major by its permit | Amazon | No | Amazon’s stores, deliveries or building work, not its data center company | 0 | 0.00 | https://echo.epa.gov/detailed-facility-report?fid=OH0000001318578715 |
| OH0000001318009028 | IRON MOUNTAIN PROCESSING, LLC. | CLEVELAND | Ohio | 423930 | No | Minor | Iron Mountain | Yes |  | 0 | 0.00 | https://echo.epa.gov/detailed-facility-report?fid=OH0000001318009028 |
| OK0000004010900567 | AMAZON.COM SERVICES LLC / AMAZON.COM SERVICES LLC DOK4 | OKLAHOMA CITY | Oklahoma | 493110 | No | Minor | Amazon | No | Amazon’s stores, deliveries or building work, not its data center company | 0 | 0.00 | https://echo.epa.gov/detailed-facility-report?fid=OK0000004010900567 |
| OK0000004014300468 | AMAZON.COM SERVICES LLC / AMAZON.COM SERVICES LLC DOK6 | TULSA | Oklahoma | 493110 | No | Minor | Amazon | No | Amazon’s stores, deliveries or building work, not its data center company | 0 | 0.00 | https://echo.epa.gov/detailed-facility-report?fid=OK0000004014300468 |
| OK0000004002700130 | AMAZON.COM SERVICES LLC / AMAZON.COM SERVICES LLC OKC1 | OKLAHOMA CITY | Oklahoma | 493110 | No | Minor | Amazon | No | Amazon’s stores, deliveries or building work, not its data center company | 0 | 0.00 | https://echo.epa.gov/detailed-facility-report?fid=OK0000004002700130 |
| OK0000004010900577 | AMAZON.COM SERVICES LLC / AMAZON.COM SERVICES LLC OKC2 | OKLAHOMA CITY | Oklahoma | 493110 | No | Minor | Amazon | No | Amazon’s stores, deliveries or building work, not its data center company | 0 | 0.00 | https://echo.epa.gov/detailed-facility-report?fid=OK0000004010900577 |
| OK0000004010900492 | AMAZON.COM SERVICES LLC / AMAZON.COM SERVICES LLC OKC5 | OKLAHOMA CITY | Oklahoma | 493110 | No | Minor | Amazon | No | Amazon’s stores, deliveries or building work, not its data center company | 0 | 0.00 | https://echo.epa.gov/detailed-facility-report?fid=OK0000004010900492 |
| OK0000004010900644 | AMAZON.COM SERVICES LLC / AMAZON.COM SERVICES LLC SOKC1 | OKLAHOMA CITY | Oklahoma | 493110 | No | Minor | Amazon | No | Amazon’s stores, deliveries or building work, not its data center company | 0 | 0.00 | https://echo.epa.gov/detailed-facility-report?fid=OK0000004010900644 |
| OK0000004014300445 | AMAZON.COM SERVICES LLC / AMAZON.COM SERVICES LLC TUL2 | TULSA | Oklahoma | 493110 | No | Minor | Amazon | No | Amazon’s stores, deliveries or building work, not its data center company | 0 | 0.00 | https://echo.epa.gov/detailed-facility-report?fid=OK0000004014300445 |
| OK0000004014300454 | AMAZON.COM SERVICES LLC / AMAZON.COM SERVICES LLC TUL5 | TULSA | Oklahoma | 493110 | No | Minor | Amazon | No | Amazon’s stores, deliveries or building work, not its data center company | 0 | 0.00 | https://echo.epa.gov/detailed-facility-report?fid=OK0000004014300454 |
| OK0000004012100533 | AMAZON.COM SERVICES LLC / AMAZON.COM SERVICES WOM5 | MCALESTER | Oklahoma | 493110 | No | Minor | Amazon | No | Amazon’s stores, deliveries or building work, not its data center company | 0 | 0.00 | https://echo.epa.gov/detailed-facility-report?fid=OK0000004012100533 |
| OK0000004000300198 | BCE MACH LLC / H J DAVIS 24 29 10 1H AND AMAZON 1 25 | AMORITA | Oklahoma | 211120 | No | Minor | Amazon | No | An oil or gas site | 0 | 0.00 | https://echo.epa.gov/detailed-facility-report?fid=OK0000004000300198 |
| OK0000004006300150 | MUSTANG FUEL CORP / POD H5 | WETUMKA | Oklahoma | 211130 | No | Held below major by its permit | H5 | No | An oil or gas site | 1 | 9450.00 | https://echo.epa.gov/detailed-facility-report?fid=OK0000004006300150 |
| OK0000004009700080 | TMOBILE CENTRAL LLC / GOOGLE | PRYOR | Oklahoma | 517112 | No | Minor | Google | Yes |  | 0 | 0.00 | https://echo.epa.gov/detailed-facility-report?fid=OK0000004009700080 |
| PA000821005 | AMAZON/NORRISTOWN | NORRISTOWN | Pennsylvania | 323113 | No | Minor | Amazon | No | Amazon’s stores, deliveries or building work, not its data center company | 0 | 0.00 | https://echo.epa.gov/detailed-facility-report?fid=PA000821005 |
| PAACH0004200302054 | DATABANK PITTSBURGH | PITTSBURGH | Pennsylvania | 531312 | No | Minor | DataBank | Yes |  | 0 | 0.00 | https://echo.epa.gov/detailed-facility-report?fid=PAACH0004200302054 |
| PA000698706 | FLEXENTIAL/ UPPER PROVIDENCE TWP | COLLEGEVILLE | Pennsylvania | 541513 | Yes | Held below major by its permit | Flexential | Yes |  | 0 | 0.00 | https://echo.epa.gov/detailed-facility-report?fid=PA000698706 |
| PA000514093 | IRON MOUNTAIN INFORMATION MANAGEMENT LLC/BOYERS | BOYERS | Pennsylvania | 484210 | No | Minor | Iron Mountain | Yes |  | 0 | 0.00 | https://echo.epa.gov/detailed-facility-report?fid=PA000514093 |
| PAPAM0004210110343 | TIERPOINT - PHILADELPHIA | PHILADELPHIA | Pennsylvania | 541511 | No | Minor | TierPoint | Yes |  | 1 | 7685.04 | https://echo.epa.gov/detailed-facility-report?fid=PAPAM0004210110343 |
| PAACH0004200302044 | UNIVERSITY OF PITTSBURGH -- COMPUTER CENTER | PITTSBURGH | Pennsylvania | 541513 | Yes | Minor |  | No |  | 0 | 0.00 | https://echo.epa.gov/detailed-facility-report?fid=PAACH0004200302044 |
| SC00015600207 | AMAZON.COM SERVICES LLC - CAE3 | WEST COLUMBIA | South Carolina | 323117 493110 | No | Minor | Amazon | No | Amazon’s stores, deliveries or building work, not its data center company | 0 | 0.00 | https://echo.epa.gov/detailed-facility-report?fid=SC00015600207 |
| TN0000004718700358 | FLEXENTIAL CORP. | BRENTWOOD | Tennessee | 622110 | No | Held below major by its permit | Flexential | Yes |  | 0 | 0.00 | https://echo.epa.gov/detailed-facility-report?fid=TN0000004718700358 |
| TX0000004832500481 | MICROSOFT SAT CAMPUS SAT09 13 40 46 | SAN ANTONIO | Texas | 541513 | Yes | Major | Microsoft | Yes |  | 0 | 0.00 | https://echo.epa.gov/detailed-facility-report?fid=TX0000004832500481 |
| TX0000004802900723 | MICROSOFT SAT15 | SAN ANTONIO | Texas | 541513 | Yes | Major | Microsoft | Yes |  | 0 | 0.00 | https://echo.epa.gov/detailed-facility-report?fid=TX0000004802900723 |
| TX0000004811300817 | QUALITY INVESTMENT PROPERTIES IRVING | IRVING | Texas | 334413 541519 | No | Major | Quality Investment Properties | No | Name does not say QTS or Quality Technology Services | 0 | 0.00 | https://echo.epa.gov/detailed-facility-report?fid=TX0000004811300817 |
| VA0000005105900761 | CHANTILLY TECHNOLOGY PARTNERS, LLC/H5 VA | CHANTILLY | Virginia | 517110 517111 | No | Held below major by its permit | H5 | Yes |  | 0 | 0.00 | https://echo.epa.gov/detailed-facility-report?fid=VA0000005105900761 |
| VA0000005110774235 | COLOGIX ASH1 | ASHBURN | Virginia | 541513 | Yes | Held below major by its permit |  | No |  | 0 | 0.00 | https://echo.epa.gov/detailed-facility-report?fid=VA0000005110774235 |
| VA0000005115300144 | COMCAST CABLEVISION OF VIRGINIA INCORPORATED | MANASSAS | Virginia | 541513 | Yes | Minor |  | No |  | 0 | 0.00 | https://echo.epa.gov/detailed-facility-report?fid=VA0000005115300144 |
| VA0000005110700890 | DIGITAL LOUDOUN PKWY CENTER N LLC | ASHBURN | Virginia | 541513 | Yes | Major |  | No |  | 0 | 0.00 | https://echo.epa.gov/detailed-facility-report?fid=VA0000005110700890 |
| VA0000005110774126 | DIGITAL REALTY (DIGITAL LOUDOUN 3 & 4, LLC) | ASHBURN | Virginia | 541513 | Yes | Held below major by its permit | Digital Realty | Yes |  | 0 | 0.00 | https://echo.epa.gov/detailed-facility-report?fid=VA0000005110774126 |
| VA0000005105900817 | DIGITAL REALTY - LEMUR PROPERTIES, LLC (VA3) | RESTON | Virginia | 541519 | No | Held below major by its permit | Digital Realty | Yes |  | 0 | 0.00 | https://echo.epa.gov/detailed-facility-report?fid=VA0000005105900817 |
| VA0000005115300812 | DIGITAL REALTY - PORPOISE VENTURES LLC (VA4) | GAINESVILLE | Virginia | 541519 | No | Held below major by its permit | Digital Realty | Yes |  | 0 | 0.00 | https://echo.epa.gov/detailed-facility-report?fid=VA0000005115300812 |
| VA0000005110774212 | DIGITAL WESTERN LANDS LLC | STERLING | Virginia | 541513 | Yes | Held below major by its permit |  | No |  | 0 | 0.00 | https://echo.epa.gov/detailed-facility-report?fid=VA0000005110774212 |
| VA0000005105901079 | EQUINIX LLC | MCLEAN | Virginia | 221119 | No | Minor | Equinix | Yes |  | 0 | 0.00 | https://echo.epa.gov/detailed-facility-report?fid=VA0000005105901079 |
| VA0000005110700820 | EQUINIX LLC | ASHBURN | Virginia | 517110 517111 | No | Held below major by its permit | Equinix | Yes |  | 0 | 0.00 | https://echo.epa.gov/detailed-facility-report?fid=VA0000005110700820 |
| VA0000005110700823 | EQUINIX LLC | ASHBURN | Virginia | 541513 | Yes | Held below major by its permit | Equinix | Yes |  | 0 | 0.00 | https://echo.epa.gov/detailed-facility-report?fid=VA0000005110700823 |
| VA0000005110774147 | EQUINIX LLC - DC 13 | ASHBURN | Virginia | 541513 | Yes | Minor | Equinix | Yes |  | 0 | 0.00 | https://echo.epa.gov/detailed-facility-report?fid=VA0000005110774147 |
| VA0000005110701036 | EQUINIX, LLC - ASHBURN | ASHBURN | Virginia | 541513 | Yes | Held below major by its permit | Equinix | Yes |  | 1 | 16871.00 | https://echo.epa.gov/detailed-facility-report?fid=VA0000005110701036 |
| VA0000005104700065 | EQUINIX, LLC - CU 1-4 | CULPEPER | Virginia | 541513 | Yes | Held below major by its permit | Equinix | Yes |  | 0 | 0.00 | https://echo.epa.gov/detailed-facility-report?fid=VA0000005104700065 |
| VA0000005115300147 | EQUINIX, LLC - DC 14 | MANASSAS | Virginia | 541513 | Yes | Held below major by its permit | Equinix | Yes |  | 0 | 0.00 | https://echo.epa.gov/detailed-facility-report?fid=VA0000005115300147 |
| VA0000005105901036 | EQUINIX, LLC - DC 97 | HERNDON | Virginia | 541513 | Yes | Held below major by its permit | Equinix | Yes |  | 0 | 0.00 | https://echo.epa.gov/detailed-facility-report?fid=VA0000005105901036 |
| VA0000005105901116 | FREDDIE MAC BUILDING - 8250 JONES BRANCH DRIVE | MCLEAN | Virginia | 541513 | Yes | Held below major by its permit |  | No |  | 0 | 0.00 | https://echo.epa.gov/detailed-facility-report?fid=VA0000005105901116 |
| VA0000005105901113 | ORACLE AMERICAN INCORPORATED | RESTON | Virginia | 541512 | No | Minor | Oracle | Yes |  | 0 | 0.00 | https://echo.epa.gov/detailed-facility-report?fid=VA0000005105901113 |
| VA0000005176000509 | PEAK 10 INCORPORATED | RICHMOND | Virginia | 541513 | Yes | Minor |  | No |  | 0 | 0.00 | https://echo.epa.gov/detailed-facility-report?fid=VA0000005176000509 |
| VA0000005110774141 | QTS INVESTMENT PROPERTIES ASHBURN LLC | STERLING | Virginia | 541513 | Yes | Held below major by its permit | QTS | Yes |  | 0 | 0.00 | https://echo.epa.gov/detailed-facility-report?fid=VA0000005110774141 |
| VA0000005168374161 | QTS INVESTMENT PROPERTIES MANASSAS LLC | MANASSAS | Virginia | 541513 | Yes | Held below major by its permit | QTS | Yes |  | 0 | 0.00 | https://echo.epa.gov/detailed-facility-report?fid=VA0000005168374161 |
| WAPSC0005306110455 | IRON MOUNTAIN QUARRY LLC | GRANITE FALLS | Washington | 212319 | No | Minor | Iron Mountain | No | A foundry, quarry or mine | 2 | 3000.00 | https://echo.epa.gov/detailed-facility-report?fid=WAPSC0005306110455 |
