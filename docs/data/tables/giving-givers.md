# Federal giver groups

Table `giving-givers` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One study giver key with its count of gift lines and its net amount in giving-lines.

Note: A name can refer to more than one person. One person may appear under more than one key. WG1 dates gift 3243 June 15, 2026. Of two $5,000 gifts from Steven Bills to C00409730, the filings point to April 30 as the date of the gift the fund kept. The fund recorded receipts 20051279 on April 30 and 20229768 on June 15. ActBlue used suffix 795939335 in April and 808204481 for the June gift, June 21 payment to the fund, June 26 refund to Bills and June 28 return from the fund. The fund’s June 29 refund 500485383 cites its June 22 memo date without the original receipt ID. Count one gift. See FEC filings 1977074, 2000502, 2034260 and 2034264. Gift 1752 counts one $3,500 receipt reported by Alex Bores for NY from Jonathan Marcus of New York. Of the June 1, 2026 payments in ActBlue filing 2034264, ActBlue refunded 804701921 on June 2 and forwarded 804701779 on June 3. Campaign filing 1982842 links receipt 10066410 to memo 10066410E without the ActBlue suffix. WG1 section 19 identifies the returned payment in section19_refunds_not_taken.tsv, line 2. The forwarded payment lists P2025 in the election field. The campaign receipt and memo list P2026. Both ActBlue receipts leave the field blank. Use giver_id to count groups across all categories. Distinct display names and spellings on the original lines are different measures. Counted dollars already include adjustments. Do not combine these figures with the separate whole-person basis. The study count includes gift 3343. ActBlue reported a full refund in filing 2034267, line 9894482, that the study did not deduct. McBride’s first filing 2010744 and ActBlue filing 2034271 list the same earmark. Amendment 2047378 omits the receipt. Line 1360 counts once as published.

- Rows: 345
- CSV: [giving-givers.csv](giving-givers.csv)
- Key: `giver_id`
- Shown on the site at: `#/federal`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| donor_key | donors | donor_key | 97 | 0 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| giver_id | id | Stable site identifier for a study key. |
| giver_key | id | Exact key used by the study to group names and, where supplied, places. |
| name | string | Most frequent gift-line spelling for this key. Each original spelling is available in giving-lines. |
| place | string | City and state when included in the study key. |
| donor_key | id | Existing employee donor page keyed to the same study group when available. |
| record | boolean | Whether this key occurs in the study's record-donor table. |
| gift_lines | integer | Count of gift lines for this study key. |
| rows | integer | Count of gift and adjustment rows for this study key. |
| amount_usd | usd | Signed net dollars in giving-lines for this study key. |

## Rows

All 345 rows.

| giver_id | giver_key | name | place | donor_key | record | gift_lines | rows | amount_usd |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| g-934ea61e9fd37540 | A CHALEK, CHRISTOPHER\|DENVER\|CO | A CHALEK, CHRISTOPHER | DENVER, CO |  | false | 1 | 1 | 25.00 |
| g-b3cc042d1b559b23 | ABBOTT, TIMOTHY\|SAN FRANCISCO\|CA | ABBOTT, TIMOTHY | SAN FRANCISCO, CA |  | false | 2 | 2 | 275.00 |
| g-99efb1323c6a3e09 | ABRAMS, BRADLEY MOORE\|SAN FRANCISCO\|CA | ABRAMS, BRADLEY MOORE | SAN FRANCISCO, CA |  | false | 3 | 3 | 175.00 |
| g-a388492a8d05e096 | ALDOUS,SALLY | ALDOUS, SALLY ANN |  | e-aldous-sally | true | 6 | 6 | 650.00 |
| g-1ce62fc1a0a685b5 | ALSHEIKH,SAMI | ALSHEIKH, SAMI |  |  | true | 4 | 5 | 10500.00 |
| g-372a579f5678225a | AMODEI, DARIO\|SAN FRANCISCO\|CA | AMODEI, DARIO | SAN FRANCISCO, CA |  | false | 1 | 1 | 1000000.00 |
| g-c33c5f1982769c52 | ANEALS, ANDREW\|CASTRO VALLEY\|CA | ANEALS, ANDREW | CASTRO VALLEY, CA |  | false | 2 | 2 | 150.00 |
| g-742244e937c4a56b | ARENA, ALEX\|SAN FRANCISCO\|CA | ARENA, ALEX | SAN FRANCISCO, CA |  | false | 2 | 2 | 520.00 |
| g-d5e919df58854617 | ASCHENBRENNER,AVITAL | Aschenbrenner, Avital |  | e-aschenbrenner-avital | true | 1 | 1 | 2826.50 |
| g-ef85045322e4d139 | AUSTIN, JACOB\|NEW YORK\|NY | AUSTIN, JACOB | NEW YORK, NY |  | false | 9 | 9 | 21450.00 |
| g-145239e24582a28d | BALLINGER,THOMAS | Ballinger, Thomas |  | e-ballinger-thomas | true | 5 | 5 | 20500.00 |
| g-0c750f494a8a5a46 | BANISABA, BRYAN SCOTT\|SAN FRANCISCO\|CA | BANISABA, BRYAN SCOTT | SAN FRANCISCO, CA |  | false | 5 | 5 | 550.00 |
| g-f3378f37f976931a | BARRY, CRAIG\|NEE YORK\|NY | BARRY, CRAIG | NEE YORK, NY |  | false | 3 | 3 | 50.00 |
| g-05854230f987d7aa | BATSON, JOSHUA DAVID\|SAN FRANCISCO\|CA | BATSON, JOSHUA DAVID | SAN FRANCISCO, CA |  | false | 5 | 9 | 1145.87 |
| g-b7ca4e04f33e90b4 | BATSON, JOSHUA\|SUNNYVALE\|CA | BATSON, JOSHUA | SUNNYVALE, CA |  | false | 2 | 3 | 400.00 |
| g-86f1647c3e16fb3e | BAYSINGER, STEPHANIE\|LAS VEGAS\|NV | BAYSINGER, STEPHANIE | LAS VEGAS, NV |  | false | 3 | 3 | 353.00 |
| g-11b9739738f1983e | BECKER, WILLIAM MICHAEL\|SAN FRANCISCO\|CA | BECKER, WILLIAM MICHAEL | SAN FRANCISCO, CA |  | false | 6 | 6 | 1300.00 |
| g-e575763eeeb9183c | BELL,MATT | Bell, Matt |  | e-bell-matt | true | 32 | 35 | 851820.00 |
| g-b8a28f1eb4bda51c | BERARD, DAVID BENJAMIN\|SAN FRANCISCO\|CA | BERARD, DAVID BENJAMIN | SAN FRANCISCO, CA |  | false | 1 | 1 | 2500.00 |
| g-6e798b149ce1c2e0 | BERKOW,WILSON | Berkow, Wilson |  |  | true | 1 | 1 | 999.00 |
| g-a59e57e2665e90ed | BERTRAND, KIMBERLY\|SAN MATEO\|CA | BERTRAND, KIMBERLY | SAN MATEO, CA |  | false | 1 | 1 | 25.00 |
| g-c792ef645f6ebfce | BILLS,STEVEN | Bills, Steven |  | e-bills-steven | true | 176 | 177 | 828800.00 |
| g-4cc309ef2b7c6a5d | BLEICH,JEFFREY | BLEICH, JEFF I. |  | e-bleich-jeffrey | true | 3 | 3 | 23000.00 |
| g-b06435e661a468b1 | BLOOMFIELD, JOLYON KEITH\|SAN FRANCISCO\|CA | BLOOMFIELD, JOLYON KEITH | SAN FRANCISCO, CA |  | false | 1 | 1 | 5000.00 |
| g-299edad3f8bdc2f0 | BOST,KIM | BOST, KIM |  | e-bost-kim | true | 1 | 1 | 50.00 |
| g-0bcb194b37b5a1fe | BOW, JACQUELINE DIANE\|SAN FRANCISCO\|CA | BOW, JACQUELINE DIANE | SAN FRANCISCO, CA |  | false | 6 | 6 | 1300.00 |
| g-2da6fba8c326dc14 | BOWMAN,SAMUEL | Bowman, Samuel |  | e-bowman-samuel | true | 38 | 39 | 134619.00 |
| g-b6e5890c8328ba4c | BOYD, ERIC\|BELLEVUE\|WA | BOYD, ERIC | BELLEVUE, WA |  | false | 1 | 1 | 10000.00 |
| g-6ac36d667d8ad768 | BRADBURY, JAMES EDWARD KAHN\|SAN FRANCISCO\|CA | BRADBURY, JAMES EDWARD KAHN | SAN FRANCISCO, CA |  | false | 1 | 1 | 5000.00 |
| g-7efd97685ab6cbf5 | BRANDFONBRENER, DAVID MARTIN\|SAN FRANCISCO\|CA | BRANDFONBRENER, DAVID MARTIN | SAN FRANCISCO, CA |  | false | 5 | 5 | 550.00 |
| g-fc052177a8bbbfb3 | BRANDON, WILLIAM\|SAN RAFAEL\|CA | BRANDON, WILLIAM | SAN RAFAEL, CA |  | false | 2 | 3 | 3500.00 |
| g-5b67d9feb69095ed | BREEN, MICHAEL\|EASTSOUND\|WA | BREEN, MICHAEL | EASTSOUND, WA |  | false | 1 | 1 | 1000.00 |
| g-c66484a32e32a20d | BRICKEN,TRENTON | BRICKEN, TRENTON |  | e-bricken-trenton | true | 21 | 21 | 146300.00 |
| g-b15d294aac34c576 | BROWN,THOMAS | BROWN, THOMAS |  | e-brown-thomas | true | 11 | 11 | 356500.00 |
| g-f68c1e4105d86136 | BRUNKE, LINDSEY\|SAN FRANCISCO\|CA | BRUNKE, LINDSEY | SAN FRANCISCO, CA |  | false | 3 | 3 | 175.00 |
| g-7ec82ed85552c330 | BURNS,COLLIN | BURNS, COLLIN |  | e-burns-collin | true | 3 | 3 | 12000.00 |
| g-ba49bd9fc995f763 | CADET, CAITLIN\|SAN FRANCISCO\|CA | CADET, CAITLIN | SAN FRANCISCO, CA |  | false | 1 | 1 | 350.00 |
| g-3fe77293bff96c82 | CALLAHAN,ANDREW | Callahan, Andrew |  | e-callahan-andrew | true | 53 | 54 | 349800.00 |
| g-4c50ce6a44d9751e | CARLSMITH, JOSEPH\|BERKELEY\|CA | CARLSMITH, JOSEPH | BERKELEY, CA |  | false | 3 | 4 | 10500.00 |
| g-67d05e46c579b897 | CARRANO, JESSICA\|SAN FRANCISCO\|CA | CARRANO, JESSICA | SAN FRANCISCO, CA |  | false | 4 | 7 | 375.03 |
| g-bab15c3b85d20ba7 | CARTER, KEVIN RICHARD\|SAN FRANCISCO\|CA | CARTER, KEVIN RICHARD | SAN FRANCISCO, CA |  | false | 3 | 5 | 291.69 |
| g-fa9c16aad71d8b14 | CARVALHO, JULIA\|BERKELEY\|CA | CARVALHO, JULIA | BERKELEY, CA |  | false | 1 | 1 | 199.00 |
| g-cd9d5056d5fed99c | CHANG, WAYNE JIN\|SAN FRANCISCO\|CA | CHANG, WAYNE JIN | SAN FRANCISCO, CA |  | false | 7 | 7 | 3120.00 |
| g-c1072df3ca5479cf | CHANG, WELTON\|SAN FRANCISCO\|CA | CHANG, WELTON | SAN FRANCISCO, CA |  | false | 2 | 3 | 520.85 |
| g-606b6260d5c46d96 | CHEN,BRIAN | CHEN, BRIAN |  | e-chen-brian | true | 55 | 55 | 275041.68 |
| g-d6f77bfd51f62e61 | CHEN,CAROL | CHEN, CAROL |  |  | true | 7 | 8 | 22500.00 |
| g-a033cca1e2c5a680 | CHEUNG, JIAN\|SAN FRANCISCO\|CA | CHEUNG, JIAN | SAN FRANCISCO, CA |  | false | 1 | 1 | 5000.00 |
| g-35ff44d0e2c20594 | CHHABRA, TARUN\|WASHINGTON\|DC | CHHABRA, TARUN | WASHINGTON, DC |  | false | 1 | 1 | 2000.00 |
| g-53b233bed907588f | CHOI, JASON\|SAN FRANCISCO\|CA | CHOI, JASON | SAN FRANCISCO, CA |  | false | 1 | 1 | 1000.00 |
| g-dba1b9739cb07ab5 | CHOU, WILLIAM\|JERSEY CITY\|NJ | CHOU, WILLIAM | JERSEY CITY, NJ |  | false | 3 | 3 | 300.00 |
| g-e3ef8b0ed49c8f74 | CHUNG, MELISSA\|SAN FRANCISCO\|CA | CHUNG, MELISSA | SAN FRANCISCO, CA |  | false | 3 | 3 | 175.00 |
| g-e59617f198acca74 | CICCOLO, PETER\|BERKELEY\|CA | CICCOLO, PETER | BERKELEY, CA |  | false | 2 | 2 | 21.00 |
| g-916d84d6e0c63893 | CIMINO, ANTHONY\|SAN FRANCISCO\|CA | CIMINO, ANTHONY | SAN FRANCISCO, CA |  | false | 7 | 7 | 3120.00 |
| g-ef8650c890bec4db | CLARK, JACK\|SAN FRANCISCO\|CA | CLARK, JACK | SAN FRANCISCO, CA |  | false | 1 | 1 | 5000.00 |
| g-1d67f14ec72c2dca | CLINTON,JASON | CLINTON, JASON |  | e-clinton-jason | true | 8 | 8 | 31000.00 |
| g-446616c89428d25a | CLOUD,KIRKWOOD | CLOUD, KIRKWOOD |  |  | true | 7 | 7 | 22500.00 |
| g-96f4f64c2f44d209 | COCOS, ANNE\|SAN FRANCISCO\|CA | COCOS, ANNE | SAN FRANCISCO, CA |  | false | 5 | 5 | 550.00 |
| g-83010fec8196e89d | COHEN,DANIELLE | COHEN, DANIELLE |  |  | true | 2 | 2 | 150.00 |
| g-3afdc274a235c66c | COLEMAN, RUSSELL BARRY\|SAN FRANCISCO\|CA | COLEMAN, RUSSELL BARRY | SAN FRANCISCO, CA |  | false | 4 | 7 | 375.03 |
| g-7939f2af84e52128 | COLLINS,BRENDAN | COLLINS, BRENDAN |  | e-collins-brendan | true | 15 | 15 | 77820.00 |
| g-78849a48a4536d4d | CONERLY, THOMAS\|SAN FRANCISCO\|CA | CONERLY, THOMAS | SAN FRANCISCO, CA |  | false | 5 | 9 | 2291.63 |
| g-438b65a528fcae9d | COVI, KEVIN\|SAN FRANCISCO\|CA | COVI, KEVIN | SAN FRANCISCO, CA |  | false | 6 | 6 | 1300.00 |
| g-13ed71c3a0f6efbe | CROGHAN, MARY ELIZABETH\|SAN FRANCISCO\|CA | CROGHAN, MARY ELIZABETH | SAN FRANCISCO, CA |  | false | 6 | 6 | 1300.00 |
| g-842737a98c5a4dbf | DA SILVA SOUZA, FRANCISCO ANTONIO\|SAN FRANCISCO\|CA | DA SILVA SOUZA, FRANCISCO ANTONIO | SAN FRANCISCO, CA |  | false | 1 | 1 | 5000.00 |
| g-577e4b4022fa4c10 | DAVID BROWN, JUSTIN\|BALTIMORE\|MD | DAVID BROWN, JUSTIN | BALTIMORE, MD |  | false | 1 | 1 | 10.00 |
| g-b67342c8444bbfaa | DELANEY, DANIEL\|SAN FRANCISCO\|CA | DELANEY, DANIEL | SAN FRANCISCO, CA |  | false | 5 | 5 | 550.00 |
| g-5c90694b87b6085d | DELLA ROCCA, BEN\|ARLINGTON\|VA | DELLA ROCCA, BEN | ARLINGTON, VA |  | false | 1 | 1 | 250.00 |
| g-494fb0bf35d27d46 | DEMPSEY,HENRY | DEMPSEY, HENRY |  | e-dempsey-henry | true | 2 | 2 | 500.00 |
| g-46208eeb19c457a8 | DENISON,CARSON | DENISON, CARSON |  | e-denison-carson | true | 41 | 42 | 372307.94 |
| g-7b5bae9bcc10978e | DIAZ, JULEYA\|SHERMAN OAKS\|CA | DIAZ, JULEYA | SHERMAN OAKS, CA |  | false | 1 | 1 | 100.00 |
| g-423820a332ccbd3b | DING, STEPHANIE\|DAVIS\|CA | DING, STEPHANIE | DAVIS, CA |  | false | 1 | 1 | 25.00 |
| g-f8975659fef150b0 | DORFMAN, ELEANOR\|BROOKLYN\|NY | DORFMAN, ELEANOR | BROOKLYN, NY | e-dorfman-eleanor | false | 4 | 4 | 112.00 |
| g-47d359246a498af3 | DRAIN, DAWN\|SAN FRANCISCO\|CA | DRAIN, DAWN | SAN FRANCISCO, CA |  | false | 7 | 12 | 5791.63 |
| g-5c1d1a6867d71856 | DUMAS, MAXIMILLIAN FRANCIS\|SAN FRANCISCO\|CA | DUMAS, MAXIMILLIAN FRANCIS | SAN FRANCISCO, CA |  | false | 7 | 7 | 3120.00 |
| g-fd490d2d62385762 | DUMAS, MAX\|BROOKLYN\|NY | DUMAS, MAX | BROOKLYN, NY |  | false | 14 | 14 | 700.00 |
| g-8d845f0752f7dad9 | DUMAS, MAX\|POUGHKEEPSIE\|NY | DUMAS, MAX | POUGHKEEPSIE, NY |  | false | 6 | 6 | 600.00 |
| g-064ddcbbdf53d14c | EARLE,KATHERINE | EARLE, KATHERINE |  | e-earle-katherine | true | 5 | 5 | 14002.00 |
| g-a56b2ab877559fb1 | EDWARDSAPPELL,ELIZABETH | EDWARDS-APPELL, ELIZABETH |  | e-edwardsappell-elizabeth | true | 48 | 48 | 253063.22 |
| g-ef36ea8008c2efd5 | EGAN, JOHN WILLIAM GUPTA\|SAN FRANCISCO\|CA | EGAN, JOHN WILLIAM GUPTA | SAN FRANCISCO, CA |  | false | 5 | 5 | 550.00 |
| g-f35e2e8321ec9ba5 | EHRLICH,JACOB | EHRLICH, JACOB |  | e-ehrlich-jacob | true | 30 | 33 | 491975.20 |
| g-6df38e5ae533574c | ELHAGE, NELSON RUDOLPH\|SAN FRANCISCO\|CA | ELHAGE, NELSON RUDOLPH | SAN FRANCISCO, CA |  | false | 2 | 2 | 624.00 |
| g-a48128b90b4b5786 | ESCAMILLA,MIGUEL | ESCAMILLA, MIGUEL |  | e-escamilla-miguel | true | 1 | 1 | 25.00 |
| g-c96012aeb231a3fc | EVANS,MONTY | EVANS, MONTY |  | e-evans-monty | true | 16 | 16 | 100500.00 |
| g-5a825a4f77a44d14 | EVRAETS, CASSANDRA\|SAN FRANCISCO\|CA | EVRAETS, CASSANDRA | SAN FRANCISCO, CA |  | false | 1 | 1 | 25.00 |
| g-ca949ea859abd133 | FAVARO, MARINA LUISA\|SAN FRANCISCO\|CA | FAVARO, MARINA LUISA | SAN FRANCISCO, CA |  | false | 1 | 1 | 5000.00 |
| g-d0967a4e792d9c87 | FEDEN, ASHLEY\|ARLINGTON\|VA | FEDEN, ASHLEY | ARLINGTON, VA |  | false | 1 | 1 | 250.00 |
| g-2189c0e790a27b77 | FEDERMAN, DAN\|SAN FRANCISCO\|CA | Federman, Dan | SAN FRANCISCO, CA |  | false | 2 | 2 | 750.00 |
| g-04755530430b1bfe | FERNANDEZ, CESAR\|SAN FRANCISCO\|CA | FERNANDEZ, CESAR | SAN FRANCISCO, CA |  | false | 7 | 7 | 3120.00 |
| g-95d0039f27ed83e2 | FISH,KYLE | Fish, Kyle |  | e-fish-kyle | true | 15 | 16 | 63000.00 |
| g-490cc1cc04a10999 | FISHMAN, SAMUEL MARK\|SAN FRANCISCO\|CA | FISHMAN, SAMUEL MARK | SAN FRANCISCO, CA |  | false | 1 | 1 | 5000.00 |
| g-aef2fab3ad2c3448 | FOOTE, ADELINE\|OAKLAND\|CA | FOOTE, ADELINE | OAKLAND, CA |  | false | 1 | 1 | 3500.00 |
| g-28c0008fab0beba2 | FORD, ELIZABETH\|BROOKLYN\|NY | FORD, ELIZABETH | BROOKLYN, NY |  | false | 1 | 1 | 10.00 |
| g-805dd42047b7324a | FOWLER, BEN\|SAN FRANCISCO\|CA | FOWLER, BEN | SAN FRANCISCO, CA |  | false | 4 | 7 | 375.03 |
| g-69dfd2a71e58cf64 | FRONDORF, DANIEL\|BROOKLYN\|NY | FRONDORF, DANIEL | BROOKLYN, NY |  | false | 1 | 1 | 10.00 |
| g-9278b417a22df87e | FRONDORF, EVAN\|BROOKLYN\|NY | FRONDORF, EVAN | BROOKLYN, NY |  | false | 1 | 1 | 50.00 |
| g-f2d7a892208ff9c9 | GALLAGHER, BYRON\|SAN FRANCISCO\|CA | GALLAGHER, BYRON | SAN FRANCISCO, CA |  | false | 4 | 7 | 937.53 |
| g-ef28232ef8640d6b | GALLIVAN,MATT | GALLIVAN, MATT |  |  | true | 45 | 74 | 35000.00 |
| g-59e27b91e754a88e | GARCIA, KEVIN\|DOWNEY\|CA | GARCIA, KEVIN | DOWNEY, CA |  | false | 2 | 2 | 375.00 |
| g-078491fa6fc82161 | GARDNER, PATRICK MICHAEL\|SAN FRANCISCO\|CA | Gardner, Patrick Michael | SAN FRANCISCO, CA |  | false | 1 | 1 | 60.00 |
| g-2f726b551f6aaafa | GARDNERPRICE,DELIA | GARDNER-PRICE, DELIA |  | e-gardnerprice-delia | true | 42 | 42 | 830.00 |
| g-39237e8fbac36c4a | GASTMAN, EVAN\|SAN FRANCISCO\|CA | Gastman, Evan | SAN FRANCISCO, CA |  | false | 1 | 1 | 250.00 |
| g-5f0acf840f6a13e7 | GEESLIN, ELIZA\|NEW YORK\|NY | GEESLIN, ELIZA | NEW YORK, NY |  | false | 2 | 2 | 100.00 |
| g-67d6f20e7bd41756 | GENG, ZHENGLIN GENG\|BURLINGAME\|CA | GENG, ZHENGLIN GENG | BURLINGAME, CA |  | false | 1 | 1 | 500.00 |
| g-7300a12a3f4da0b5 | GIBIANSKY, ANDREW\|SAN FRANCISCO\|CA | GIBIANSKY, ANDREW | SAN FRANCISCO, CA |  | false | 2 | 2 | 15000.00 |
| g-5891d585ba0f3e42 | GOLDBERG,LANDON | GOLDBERG, LANDON JAY |  | e-goldberg-landon | true | 8 | 8 | 6620.00 |
| g-bc3fc7ca48345104 | GOLDMAN,BRIAN | GOLDMAN, BRIAN |  |  | true | 5 | 5 | 17500.00 |
| g-677086c282cc3f55 | GOLDMANWETZLER,JACOB | Goldman-Wetzler, Jacob |  | e-goldmanwetzler-jacob | true | 14 | 14 | 62500.00 |
| g-44017370bdc68115 | GOODWIN, ELIZABETH\|SAN FRANCISCO\|CA | GOODWIN, ELIZABETH | SAN FRANCISCO, CA |  | false | 2 | 3 | 2500.00 |
| g-ad41c5b1e225b39f | GRAHAM, DEANNA\|HEALDSBURG\|CA | GRAHAM, DEANNA | HEALDSBURG, CA |  | false | 1 | 1 | 1000.00 |
| g-1276c0e2d8e6af79 | GRAHAM, LEAH JOY\|SAN FRANCISCO\|CA | GRAHAM, LEAH JOY | SAN FRANCISCO, CA |  | false | 6 | 6 | 1300.00 |
| g-cec9dd0b68bb07b0 | GRONIM,WILLIAM | Gronim, William |  |  | true | 3 | 3 | 512.50 |
| g-89d31bcb0902b477 | GUEST, ELLA MARIE\|SAN FRANCISCO\|CA | GUEST, ELLA MARIE | SAN FRANCISCO, CA |  | false | 1 | 1 | 5000.00 |
| g-8c4e66ede8d787ba | GUNTER, STEPHANIE\|SAN FRANCISCO\|CA | GUNTER, STEPHANIE | SAN FRANCISCO, CA |  | false | 2 | 2 | 125.00 |
| g-bdc71e784f818b8a | GUPTA,RISHI | GUPTA, RISHI |  | e-gupta-rishi | true | 45 | 45 | 350000.00 |
| g-97f3ef0fda41bd91 | HALE, CHARLES MURPHY\|SAN FRANCISCO\|CA | HALE, CHARLES MURPHY | SAN FRANCISCO, CA |  | false | 5 | 5 | 550.00 |
| g-c6ee3aa01efa3216 | HARDY, ROB\|ORINDA\|CA | HARDY, ROB | ORINDA, CA | e-hardy-rob | false | 1 | 1 | 50.00 |
| g-ae1d1767fdde1f64 | HARLEY,SARAH | HARLEY, SARAH |  | e-harley-sarah | true | 9 | 9 | 705.00 |
| g-a7c554bba9638ec4 | HARVELL, KELLY\|SAN FRANCISCO\|CA | HARVELL, KELLY | SAN FRANCISCO, CA |  | false | 1 | 1 | 500.00 |
| g-3fd81b5da918ab59 | HASTINGS, MICHAEL\|SAN FRANCISCO\|CA | Hastings, Michael | SAN FRANCISCO, CA |  | false | 4 | 4 | 1400.00 |
| g-58d2672bf3c04fbb | HEMPSTEAD, ZACHARY ROBERT CHESMAN\|SAN FRANCISCO\|CA | HEMPSTEAD, ZACHARY ROBERT CHESMAN | SAN FRANCISCO, CA |  | false | 1 | 1 | 5000.00 |
| g-08b765b62ef5b744 | HERNANDEZ STEWART, DANIEL\|SAN FRANCISCO\|CA | HERNANDEZ STEWART, DANIEL | SAN FRANCISCO, CA |  | false | 2 | 2 | 1040.00 |
| g-b2642f4aa68e9686 | HERNANDEZ, DANIEL\|SAN FRANCISCO\|CA | HERNANDEZ, DANIEL | SAN FRANCISCO, CA |  | false | 5 | 5 | 2080.00 |
| g-264ace3b5ee0bb7a | HERSHEY,DAVID | Hershey, David |  |  | true | 4 | 4 | 5000.00 |
| g-e7bd8f601fea8f6f | HICKS, JOHN\|OAKLAND\|CA | HICKS, JOHN | OAKLAND, CA |  | false | 1 | 1 | 10.00 |
| g-aef37c8b1d0adb26 | HILL, KATIE\|SAN FRANCISCO\|CA | HILL, KATIE | SAN FRANCISCO, CA |  | false | 2 | 2 | 550.00 |
| g-93c0d00bf4757102 | HO,ANDREW | HO, ANDREW |  | e-ho-andrew | true | 5 | 5 | 440.00 |
| g-8385f56874ef382c | HOLLMAN,DAISY | Hollman, Daisy |  | e-hollman-daisy | true | 3 | 3 | 14000.00 |
| g-11a1e572a4348c99 | HOLLOWAY, CONNOR JAMES\|SAN FRANCISCO\|CA | HOLLOWAY, CONNOR JAMES | SAN FRANCISCO, CA |  | false | 1 | 1 | 5000.00 |
| g-11600fc06bdd9d62 | HOPKINS, ALLIE\|SAN FRANCISCO\|CA | HOPKINS, ALLIE | SAN FRANCISCO, CA |  | false | 4 | 7 | 375.03 |
| g-ef40b4291da56506 | HOROWITZ, BENJAMIN\|PLEASANTON\|CA | HOROWITZ, BENJAMIN | PLEASANTON, CA |  | false | 1 | 1 | 36.00 |
| g-31a35ee2d8d8eeea | HUANG,SIHAO | HUANG, SIHAO |  | e-huang-sihao | true | 2 | 2 | 750.00 |
| g-015963a77eb209a8 | HUBINGER,EVAN | Hubinger, Evan |  | e-hubinger-evan | true | 63 | 65 | 288912.00 |
| g-555df44aad0d79a8 | HUGHES, TIM\|DENVER\|CO | HUGHES, TIM | DENVER, CO |  | false | 1 | 2 | 516.53 |
| g-692843f93414361c | HUH, BRIAN\|SAN FRANCISCO\|CA | HUH, BRIAN | SAN FRANCISCO, CA |  | false | 5 | 8 | 475.03 |
| g-1bbc467217e454bc | HURLIMANN,SYLVIA | Hurlimann, Sylvia |  | e-hurlimann-sylvia | true | 24 | 25 | 150800.00 |
| g-d758d73740594015 | HYDE, BECKETT\|SAN FRANCISCO\|CA | HYDE, BECKETT | SAN FRANCISCO, CA |  | false | 1 | 1 | 50.00 |
| g-ed105c8e326cf700 | HYDRIE,ALEXANDER | HYDRIE, ALEXANDER |  | e-hydrie-alexander | true | 10 | 11 | 36000.00 |
| g-7fafe09438ca3ed0 | IVATTS, HAYDEN PAUL\|SAN FRANCISCO\|CA | IVATTS, HAYDEN PAUL | SAN FRANCISCO, CA |  | false | 5 | 5 | 550.00 |
| g-28870389a02e1e20 | IVATTS, HAYDEN\|BROOKLYN\|NY | IVATTS, HAYDEN | BROOKLYN, NY |  | false | 2 | 2 | 28.00 |
| g-3ad1df047d134b64 | JANDALI,ABDUL | Jandali, Abdul Rahman |  | e-jandali-abdul | true | 2 | 3 | 3500.00 |
| g-1608ab4b9795d113 | JANDALI,ZUBAIR | Jandali, Zubair |  |  | true | 1 | 1 | 57800.00 |
| g-4664cf3966baee57 | JENSEN,KATE | Jensen, Kate |  | e-jensen-kate | true | 2 | 2 | 7000.00 |
| g-d773732bcc9cf076 | JERMYN,ADAM | JERMYN, ADAM |  | e-jermyn-adam | true | 33 | 34 | 139500.00 |
| g-043988d3c4f9a8e5 | JIMENEZ,SOPHIA | JIMENEZ, SOPHIA |  | e-jimenez-sophia | true | 5 | 5 | 70.00 |
| g-43af8379b34e5b96 | JIWANI, SHAHZEB\|BOSTON\|MA | JIWANI, SHAHZEB | BOSTON, MA |  | false | 2 | 2 | 105.00 |
| g-41b5b7179db86f11 | JOHNSTON,SCOTT | JOHNSTON, SCOTT |  | e-johnston-scott | true | 36 | 36 | 226000.00 |
| g-cd4d99b939ab1971 | JONES,ANDREW | JONES, ANDREW |  | e-jones-andrew | true | 10 | 10 | 50500.00 |
| g-ea3e9489ea13f636 | JONES,ANDREW#2 | JONES, ANDREW LAWRENCE |  | e-jones-andrew-2 | true | 1 | 1 | 100000.00 |
| g-56d808c0dc45e830 | JOSEPH,NICHOLAS | Joseph, Nicholas |  | e-joseph-nicholas | true | 36 | 37 | 347620.00 |
| g-38abcd376ba022fc | JUDD,DAVID | Judd, David |  | e-judd-david | true | 13 | 13 | 45500.00 |
| g-96837bad5c674023 | JULAPALLI, MOHITH\|SAN FRANCISCO\|CA | JULAPALLI, MOHITH | SAN FRANCISCO, CA |  | false | 1 | 1 | 5000.00 |
| g-fe68ff0e092b97fd | KAPLAN, JARED DANIEL\|SAN FRANCISCO\|CA | KAPLAN, JARED DANIEL | SAN FRANCISCO, CA |  | false | 7 | 7 | 3120.00 |
| g-ebbf8e057fc81272 | KEARNS,DEVON | KEARNS, DEVON |  |  | true | 3 | 4 | 328.35 |
| g-f48d514adf1e24fd | KELLEY, KEVIN\|SAN FRANCISCO\|CA | KELLEY, KEVIN | SAN FRANCISCO, CA |  | false | 5 | 5 | 550.00 |
| g-b14da9b973d64d23 | KENNEDY,EMMA | Kennedy, Emma |  |  | true | 1 | 1 | 500.00 |
| g-df4189d1cbcf6971 | KERNION,JACKSON | KERNION, JACKSON |  | e-kernion-jackson | true | 9 | 9 | 11800.00 |
| g-cf7c01ee3ca5df87 | KEYS, MORGAN\|SAN FRANCISCO\|CA | KEYS, MORGAN | SAN FRANCISCO, CA |  | false | 2 | 2 | 110.00 |
| g-ea7321b9b4c25ec8 | KINGSLAND,NEERAV | Kingsland, Neerav |  | e-kingsland-neerav | true | 15 | 15 | 45000.00 |
| g-ad7f02dfb487419d | KIRCHNER, JAN HENDRIK\|SAN FRANCISCO\|CA | KIRCHNER, JAN HENDRIK | SAN FRANCISCO, CA |  | false | 7 | 7 | 3120.00 |
| g-a15353cce14586b0 | KITCHEN, SKYLAR\|WAYNESVILLE\|NC | KITCHEN, SKYLAR | WAYNESVILLE, NC |  | false | 4 | 4 | 132.00 |
| g-5c86d09810a69911 | KLEIMAN,ALEX | KLEIMAN, ALEX |  | e-kleiman-alex | true | 8 | 9 | 800.01 |
| g-7bc08383091ba5c9 | KLEIN,JACOB | KLEIN, JACOB |  | e-klein-jacob | true | 16 | 16 | 6050.00 |
| g-8c3022d6b83a5082 | KNOX, ERIC GORDON\|SAN FRANCISCO\|CA | KNOX, ERIC GORDON | SAN FRANCISCO, CA |  | false | 2 | 3 | 208.35 |
| g-8aaa0e9a09a4e2d1 | KORNBLITH,SIMON | KORNBLITH, SIMON |  | e-kornblith-simon | true | 3 | 3 | 3000.00 |
| g-efa20df4be8c2310 | KRAVEC, SHAUNA MICHELLE\|SAN FRANCISCO\|CA | KRAVEC, SHAUNA MICHELLE | SAN FRANCISCO, CA |  | false | 7 | 7 | 3120.00 |
| g-fe3be1337a2481fb | KRAVEC, SHAUNA\|BRIDGEPORT\|CA | KRAVEC, SHAUNA | BRIDGEPORT, CA |  | false | 2 | 2 | 500500.00 |
| g-32a6bb65385f98e7 | KRIEGER, KAITLYN\|NOVATO\|CA | KRIEGER, KAITLYN | NOVATO, CA |  | false | 1 | 1 | 19500.00 |
| g-1db850cdd3c2c040 | KRIEGER,MICHEL | KRIEGER, MICHEL |  | e-krieger-michel | true | 12 | 12 | 35320.00 |
| g-12e2ee05737c6edb | KRIEGER,MIKE | KRIEGER, MIKE |  | e-krieger-mike | true | 3 | 3 | 30500.00 |
| g-feae749a0b361ad9 | KUNG, PRITI\|BURLINGAME\|CA | KUNG, PRITI | BURLINGAME, CA |  | false | 1 | 1 | 10.00 |
| g-08ade052a59aef74 | KUSSE, ELYSE\|AUSTIN\|TX | KUSSE, ELYSE | AUSTIN, TX |  | false | 1 | 1 | 50.00 |
| g-b244ccf06bf409f7 | KUTASOV, JONATHAN JACOB\|SAN FRANCISCO\|CA | KUTASOV, JONATHAN JACOB | SAN FRANCISCO, CA |  | false | 6 | 11 | 2499.96 |
| g-992d7f8d76ef0c92 | LAI,MICHAEL | LAI, MICHAEL |  |  | true | 5 | 5 | 8795.00 |
| g-028a6095be6a0619 | LAMBERT, MICHAEL\|RICHMOND\|VA | Lambert, Michael | RICHMOND, VA |  | false | 1 | 1 | 5000.00 |
| g-4ad6004f49f4535b | LAMBERT, MICHEL JOSEPH\|SAN FRANCISCO\|CA | LAMBERT, MICHEL JOSEPH | SAN FRANCISCO, CA |  | false | 1 | 1 | 5000.00 |
| g-0868ff921545a93d | LANGEVIN, ETHAN JOSEPH\|SAN FRANCISCO\|CA | LANGEVIN, ETHAN JOSEPH | SAN FRANCISCO, CA |  | false | 7 | 7 | 3120.00 |
| g-775eb80b0426361f | LARSON, ROBIN\|SAN FRANCISCO\|CA | LARSON, ROBIN | SAN FRANCISCO, CA |  | false | 12 | 13 | 12395.30 |
| g-7cae97ab73772589 | LARSSON, CHELSEA\|SAN FRANCISCO\|CA | LARSSON, CHELSEA | SAN FRANCISCO, CA |  | false | 1 | 1 | 1000.00 |
| g-0341345566e405c7 | LAYZER, IAN\|NEW YORK\|NY | LAYZER, IAN | NEW YORK, NY |  | false | 1 | 1 | 100.00 |
| g-5245b4431bfac8df | LEE,RAPHAEL | Lee, Raphael |  | e-lee-raphael | true | 26 | 33 | 245500.00 |
| g-b631d4542f7213a5 | LEE,ZAKERY | LEE, ZAKERY ABRAHAM |  | e-lee-zakery | true | 4 | 6 | 9375.01 |
| g-f4bf7c6b9a6445f7 | LEIKE,JAN | LEIKE, JAN |  | e-leike-jan | true | 63 | 64 | 841600.00 |
| g-37a93ac1a32b2169 | LEVINSTEIN, BENJAMIN\|URBANA\|IL | LEVINSTEIN, BENJAMIN | URBANA, IL |  | false | 1 | 1 | 1000.00 |
| g-1fc74be6ee70adc3 | LEWENSTEIN,JOEL | LEWENSTEIN, JOEL |  | e-lewenstein-joel | true | 11 | 11 | 2855.76 |
| g-508b1ca968480ea1 | LIBRANDE,JORDAN | Librande, Jordan |  | e-librande-jordan | true | 11 | 14 | 53374.97 |
| g-5f87874ccd79aa2f | LIDDELL,CHRISTOPHER | Liddell, Christopher |  | e-liddell-christopher | true | 1 | 1 | 3500.00 |
| g-b041017d07396d13 | LIN,TAO | LIN, TAO |  | e-lin-tao | true | 97 | 99 | 439874.23 |
| g-b3f3337435c70432 | LINDQUIST, KRISTIN AMBER\|SAN FRANCISCO\|CA | LINDQUIST, KRISTIN AMBER | SAN FRANCISCO, CA |  | false | 5 | 9 | 1145.87 |
| g-1d1de6e9fc012159 | LIPSON, AMANDA\|LOS ALTOS\|CA | LIPSON, AMANDA | LOS ALTOS, CA |  | false | 1 | 1 | 50.00 |
| g-6d3e0c581838e5d5 | LIU, DANIEL\|SAN FRANCISCO\|CA | LIU, DANIEL | SAN FRANCISCO, CA |  | false | 4 | 7 | 1874.97 |
| g-b5735afec81ca424 | LOFGREN,PETER | LOFGREN, PETER |  | e-lofgren-peter | true | 158 | 159 | 2028183.01 |
| g-24168b3d154f6bd4 | LONATI, ANDREW\|DORCHESTER\|MA | LONATI, ANDREW | DORCHESTER, MA |  | false | 1 | 1 | 25.00 |
| g-d41f547fcba3b46d | LUCAS, KEANE\|SAN FRANCISCO\|CA | LUCAS, KEANE | SAN FRANCISCO, CA |  | false | 1 | 1 | 25.00 |
| g-119fd8bfa465bac2 | LUCY,MICHAEL | LUCY, MICHAEL |  | e-lucy-michael | true | 20 | 23 | 101900.00 |
| g-7c92d52470a71089 | MACIE, THOMAS\|SEATTLE\|WA | MACIE, THOMAS | SEATTLE, WA |  | false | 1 | 1 | 25000.00 |
| g-c5bae937a6de085d | MAH, CHRISTOPHER\|SAN FRANCISCO\|CA | MAH, CHRISTOPHER | SAN FRANCISCO, CA |  | false | 5 | 5 | 550.00 |
| g-0d7eda66dac49ccd | MAIA SILVA, EDUARDO\|SAN FRANCISCO\|CA | MAIA SILVA, EDUARDO | SAN FRANCISCO, CA |  | false | 5 | 5 | 550.00 |
| g-9452c573a2ccb94f | MAIA SILVA, EDUARDO\|WASHINGTON\|DC | MAIA SILVA, EDUARDO | WASHINGTON, DC |  | false | 2 | 2 | 500.00 |
| g-cf5d6e1cccf7fc63 | MARCUS, JONATHAN\|NEW YORK\|NY | MARCUS, JONATHAN | NEW YORK, NY |  | false | 1 | 1 | 3500.00 |
| g-7f378b58552ade71 | MARCUS, JONATHAN\|SAN FRANCISCO\|CA | MARCUS, JONATHAN | SAN FRANCISCO, CA |  | false | 1 | 1 | 5000.00 |
| g-5ae776dd608daf3e | MARGULIS, DANIEL\|TOWACO\|NJ | MARGULIS, DANIEL | TOWACO, NJ |  | false | 5 | 5 | 125.00 |
| g-e353536d71471f64 | MARKOV,TODOR | Markov, Todor |  | e-markov-todor | true | 185 | 186 | 878420.00 |
| g-d861c64a8f59b32e | MARTINEZ, JENNIFER\|SAN FRANCISCO\|CA | MARTINEZ, JENNIFER | SAN FRANCISCO, CA |  | false | 1 | 1 | 50.00 |
| g-ea2d7e005d044367 | MATURO, JUSTIN ALEXANDER\|SAN FRANCISCO\|CA | MATURO, JUSTIN ALEXANDER | SAN FRANCISCO, CA |  | false | 7 | 7 | 3120.00 |
| g-59c6eb32101f4a28 | MATURO, JUSTIN\|WASHINGTON\|DC | MATURO, JUSTIN | WASHINGTON, DC |  | false | 1 | 1 | 150.00 |
| g-870340f0ae9a08f9 | MAUGHAN, KATHERINE\|BROOKLYN\|NY | MAUGHAN, KATHERINE | BROOKLYN, NY |  | false | 1 | 1 | 100.00 |
| g-af2567e22f329a8c | MAXWELL, CONNOR\|WASHINGTON\|DC | MAXWELL, CONNOR | WASHINGTON, DC |  | false | 1 | 1 | 2000.00 |
| g-27b9a3e8d1dd3dfa | MAXWELL, TIM\|BURLINGAME\|CA | MAXWELL, TIM | BURLINGAME, CA |  | false | 8 | 8 | 80.00 |
| g-ea946557f2005c41 | MAXWELL,TIMOTHY | MAXWELL, TIMOTHY |  | e-maxwell-timothy | true | 64 | 68 | 231096.64 |
| g-7086ac6869ce2122 | MAYES, CASSIE\|PFLUGERVILLE\|TX | MAYES, CASSIE | PFLUGERVILLE, TX |  | false | 1 | 1 | 50.00 |
| g-3a0ef67d1d70a2ae | MCCAIN,ROBERT | MCCAIN, ROBERT MILES REDD |  |  | true | 8 | 8 | 3412.00 |
| g-32260fb9d5744405 | MCCANDLISH, SAMUEL RUSSEL\|SAN FRANCISCO\|CA | MCCANDLISH, SAMUEL RUSSEL | SAN FRANCISCO, CA |  | false | 1 | 1 | 5000.00 |
| g-49325ae91a824ad7 | MCDADE, PETER JESSE MICHAEL\|SAN FRANCISCO\|CA | MCDADE, PETER JESSE MICHAEL | SAN FRANCISCO, CA |  | false | 5 | 5 | 550.00 |
| g-74da00ed608f4aee | MERALAN, KAAN\|SAN FRANCISCO\|CA | MERALAN, KAAN | SAN FRANCISCO, CA |  | false | 1 | 1 | 1000.00 |
| g-6e4d61be24244fc0 | MERKEL, BENJAMIN DOUGLAS\|SAN FRANCISCO\|CA | MERKEL, BENJAMIN DOUGLAS | SAN FRANCISCO, CA |  | false | 7 | 7 | 3120.00 |
| g-d50fa845f9f924d7 | MERRILL,NICHOLAS | MERRILL, NICHOLAS EDMUND |  | e-merrill-nicholas | true | 13 | 18 | 35072.62 |
| g-a5989feab1042fe0 | MERZ,JULIA | Merz, Julia |  |  | true | 4 | 4 | 4020.00 |
| g-abf1dac948f5a371 | METWALLY,AMRE | METWALLY, AMRE |  |  | true | 4 | 4 | 250.00 |
| g-f3a4e074862e62b7 | MIHAYLOV,TODOR | Mihaylov, Todor |  | e-mihaylov-todor | true | 7 | 8 | 27500.00 |
| g-a31dcaf88c7110ac | MILLER, BRIANNE\|SAN FRANCISCO\|CA | MILLER, BRIANNE | SAN FRANCISCO, CA |  | false | 3 | 5 | 1458.31 |
| g-68129f61ede65efc | MOHANTY, ABHILASH\|BROOKLYN\|NY | MOHANTY, ABHILASH | BROOKLYN, NY |  | false | 2 | 2 | 35.00 |
| g-2c37fed60de62739 | MOHIUDDIN,SYED | Mohiuddin, Syed |  |  | true | 3 | 3 | 47000.00 |
| g-f99431c0b58d3305 | MONICA, PETER\|BROOKLYN\|NY | MONICA, PETER | BROOKLYN, NY |  | false | 1 | 1 | 30.00 |
| g-ebf8ff5ad74921cb | MOORE, JACK\|WASHINGTON\|DC | MOORE, JACK | WASHINGTON, DC |  | false | 1 | 1 | 100.00 |
| g-047aba0b1fc93ef6 | MUELLER,JARED | Mueller, Jared |  | e-mueller-jared | true | 4 | 4 | 5000.00 |
| g-97df124b6adbedc8 | MUSTAFA, SAQIB\|BURLINGAME\|CA | MUSTAFA, SAQIB | BURLINGAME, CA |  | false | 1 | 1 | 100.00 |
| g-c6f91dbe123f924d | NAGY, BENCE\|SAN FRANCISCO\|CA | NAGY, BENCE | SAN FRANCISCO, CA |  | false | 6 | 6 | 1260.00 |
| g-28f4e4d51b606d47 | NELL, ELIZABETH\|SAN FRANCISCO\|CA | NELL, ELIZABETH | SAN FRANCISCO, CA |  | false | 1 | 1 | 300.00 |
| g-6bc3a800fbbcf31d | NEWHOUSE, LAKER\|LOS ALTOS HILLS\|CA | NEWHOUSE, LAKER | LOS ALTOS HILLS, CA |  | false | 1 | 1 | 49.99 |
| g-5dc6aa0b0c345498 | NORDBY,ROSS | Nordby, Ross |  | e-nordby-ross | true | 32 | 33 | 177040.00 |
| g-80c6b88b6e2f8dc0 | NORELL,THOMAS | Norell, Thomas |  | e-norell-thomas | true | 16 | 16 | 68500.00 |
| g-22785d395dec9c09 | O'CONNELL, RICHARD\|SAN FRANCISCO\|CA | O'CONNELL, RICHARD | SAN FRANCISCO, CA |  | false | 5 | 5 | 550.00 |
| g-078485ac9958c233 | OCHMAN, LIHI LINA\|SAN FRANCISCO\|CA | OCHMAN, LIHI LINA | SAN FRANCISCO, CA |  | false | 7 | 7 | 2912.00 |
| g-7e62247a1a1d2c1e | ODONNELL, COURTNEY\|MENLO PARK\|CA | ODONNELL, COURTNEY | MENLO PARK, CA |  | false | 4 | 4 | 7000.00 |
| g-2b4075c53d362c4f | ODONNELL, TANNER\|SEATTLE\|WA | ODONNELL, TANNER | SEATTLE, WA |  | false | 1 | 1 | 50.00 |
| g-173a569f6d64ea0f | OLIVEIRA, DIANE\|AUSTIN\|TX | OLIVEIRA, DIANE | AUSTIN, TX |  | false | 1 | 1 | 50.00 |
| g-3f488bbf51691aa4 | OLSSON,CATHERINE | OLSSON, CATHERINE |  |  | true | 3 | 5 | 5500.00 |
| g-7758177e728dc11a | ONG, EUAN LAURENCE YU-REN\|SAN FRANCISCO\|CA | ONG, EUAN LAURENCE YU-REN | SAN FRANCISCO, CA |  | false | 7 | 7 | 3120.00 |
| g-6e674a945c792698 | ONG, EUAN\|SAN FRANCISCO\|CA | ONG, EUAN | SAN FRANCISCO, CA |  | false | 1 | 1 | 3500.00 |
| g-b37f4a56e95929ab | OPRITZA, JACLYN\|SAN FRANCISCO\|CA | OPRITZA, JACLYN | SAN FRANCISCO, CA |  | false | 7 | 7 | 2770.00 |
| g-78f0e1b27b633e6f | ORR,DAVID | Orr, David |  | e-orr-david | true | 24 | 24 | 67000.00 |
| g-6309f8fe72fc1701 | OTHMAN, DLSHAD\|BRAMBLETON\|VA | OTHMAN, DLSHAD | BRAMBLETON, VA | e-othman-dlshad | false | 2 | 2 | 120.00 |
| g-657d047999832a7c | PAINE, THOMPSON\|NASHVILLE\|TN | PAINE, THOMPSON | NASHVILLE, TN |  | false | 1 | 1 | 1000.00 |
| g-c4145c5783d0dcb7 | PAINE,DANIEL | PAINE, DANIEL THOMPSON |  | e-paine-daniel | true | 1 | 1 | 250.00 |
| g-c235bf75d3bd2d86 | PANAHI, ALIAKBAR\|SAN MATEO\|CA | PANAHI, ALIAKBAR | SAN MATEO, CA |  | false | 1 | 1 | 50.00 |
| g-fd2926260862055b | PANDOL, HOLLI HEILES\|SAN FRANCISCO\|CA | PANDOL, HOLLI HEILES | SAN FRANCISCO, CA |  | false | 1 | 1 | 2500.00 |
| g-5cd483c3cbed68de | PAQUIN, ANTON MANOSA\|SAN FRANCISCO\|CA | PAQUIN, ANTON MANOSA | SAN FRANCISCO, CA |  | false | 1 | 1 | 5000.00 |
| g-7943c177a7ced755 | PARK, YOUNG-JIN\|BERKELEY\|CA | PARK, YOUNG-JIN | BERKELEY, CA |  | false | 2 | 2 | 20.00 |
| g-c7ada0455e4fbd12 | PARROTT,NATHANIEL | PARROTT, NATHANIEL |  | e-parrott-nathaniel | true | 3 | 3 | 200.00 |
| g-b185610ea207fea4 | PAYNE,SUSAN | PAYNE, SUSAN |  | e-payne-susan | true | 1 | 1 | 50.00 |
| g-7354b80eaade3cf3 | PELS, TREVOR\|SAN FRANCISCO\|CA | PELS, TREVOR | SAN FRANCISCO, CA |  | false | 1 | 1 | 10.00 |
| g-7537f839f4a35128 | PENG, ALWIN\|NEW YORK\|NY | PENG, ALWIN | NEW YORK, NY |  | false | 2 | 3 | 3500.00 |
| g-6bcea5790d025ad7 | PETERS, BRIAN MITCHELL\|SAN FRANCISCO\|CA | PETERS, BRIAN MITCHELL | SAN FRANCISCO, CA |  | false | 7 | 7 | 3120.00 |
| g-cdcb6fed492e15b2 | PIKE, MARK\|PIEDMONT\|CA | PIKE, MARK | PIEDMONT, CA |  | false | 1 | 1 | 100.00 |
| g-68750beff1654121 | POPOV, LEV\|SAN FRANCISCO\|CA | POPOV, LEV | SAN FRANCISCO, CA |  | false | 4 | 4 | 11000.00 |
| g-76d9d1df1546378a | POWELL, JARED KERSEY\|SAN FRANCISCO\|CA | POWELL, JARED KERSEY | SAN FRANCISCO, CA |  | false | 7 | 7 | 3120.00 |
| g-778bcf54afe530ec | POWELL, JARED\|WASHINGTON\|DC | POWELL, JARED | WASHINGTON, DC |  | false | 7 | 7 | 5750.00 |
| g-b72a17900c256902 | POWERS,ROBERT | Powers, Robert |  |  | true | 1 | 1 | 1000.00 |
| g-ae9e4f05bac9067c | RADHAKRISHNAN, ANSHUMAN\|SAN FRANCISCO\|CA | RADHAKRISHNAN, ANSHUMAN | SAN FRANCISCO, CA |  | false | 7 | 7 | 3120.00 |
| g-348fb247d0e94e23 | RADHAKRISHNAN, ANSH\|NEW YORK\|NY | RADHAKRISHNAN, ANSH | NEW YORK, NY |  | false | 2 | 3 | 3500.00 |
| g-db614ea024d20efe | RAIBLE,REBECCA | Raible, Rebecca |  | e-raible-rebecca | true | 13 | 14 | 54500.00 |
| g-6abe0265d13ba60a | RATHI, ANKUR\|SAN FRANCISCO\|CA | RATHI, ANKUR | SAN FRANCISCO, CA |  | false | 2 | 2 | 1000.00 |
| g-6826dd123e294e02 | REYNOLDSHAERTLE,SAUL | REYNOLDS-HAERTLE, SAUL ANTHONY |  | e-reynoldshaertle-saul | true | 12 | 12 | 29763.56 |
| g-e7e8ecc3207c7e47 | RIZVI, AMMAR\|NOVATO\|CA | RIZVI, AMMAR | NOVATO, CA |  | false | 2 | 2 | 150.00 |
| g-d4eb4c9cabb05239 | ROBERTS,JACOB | ROBERTS, JACOB |  |  | true | 2 | 2 | 110.00 |
| g-04e4a1cdcaefc14e | ROBERTS,JOSIAH | ROBERTS, JOSIAH |  | e-roberts-josiah | true | 4 | 4 | 8109.00 |
| g-48f9832b2637b9d1 | ROBIN, NICHOLAS ALAN\|SAN FRANCISCO\|CA | ROBIN, NICHOLAS ALAN | SAN FRANCISCO, CA |  | false | 5 | 9 | 1145.87 |
| g-7a43584787b7c577 | ROBINSON, GARRETT\|SAN FRANCISCO\|CA | ROBINSON, GARRETT | SAN FRANCISCO, CA |  | false | 1 | 1 | 30.00 |
| g-23f8299be2bfe57b | ROBINSON, MARIA\|FRAMINGHAM\|MA | Robinson, Maria | FRAMINGHAM, MA |  | false | 2 | 2 | 750.00 |
| g-44fc5966d9b5fd0c | RODRIGUES, ALEX\|SAN FRANCISCO\|CA | RODRIGUES, ALEX | SAN FRANCISCO, CA |  | false | 1 | 1 | 500.00 |
| g-f64bd605ae91fa96 | RODRIGUEZ, SARAH ADLER\|SAN FRANCISCO\|CA | RODRIGUEZ, SARAH ADLER | SAN FRANCISCO, CA |  | false | 5 | 5 | 550.00 |
| g-b1d75f65ccd10407 | ROGERS-SMITH, CHARLIE\|SAN FRANCISCO\|CA | ROGERS-SMITH, CHARLIE | SAN FRANCISCO, CA |  | false | 6 | 9 | 2274.97 |
| g-149c261c520c11ad | ROPER, DREW W\|SAN FRANCISCO\|CA | ROPER, DREW W | SAN FRANCISCO, CA |  | false | 5 | 5 | 550.00 |
| g-039a0a3b3b0b0b82 | RUBIN, JONAH EZRA\|SAN FRANCISCO\|CA | RUBIN, JONAH EZRA | SAN FRANCISCO, CA |  | false | 3 | 5 | 729.19 |
| g-c91af59df9566193 | S BJORNSON, ERIC\|BOTHELL\|WA | S BJORNSON, ERIC | BOTHELL, WA |  | false | 1 | 1 | 100.00 |
| g-31c3f1f405b8ffa0 | SACHAN,KSHITIJ | Sachan, Kshitij |  | e-sachan-kshitij | true | 25 | 26 | 93500.00 |
| g-dd7c87d18c1446e3 | SACK, LESLIE JILL\|SAN FRANCISCO\|CA | SACK, LESLIE JILL | SAN FRANCISCO, CA |  | false | 1 | 1 | 500.00 |
| g-b13ccc662e5eb65f | SAMUEL, BRANDON\|SAN FRANCISCO\|CA | SAMUEL, BRANDON | SAN FRANCISCO, CA |  | false | 5 | 5 | 550.00 |
| g-8318d07dc465a47e | SANCHEZ, ALEXANDER DAVID\|SAN FRANCISCO\|CA | SANCHEZ, ALEXANDER DAVID | SAN FRANCISCO, CA |  | false | 1 | 1 | 250.00 |
| g-eac699b5079a8844 | SANDERS, WILLIAM\|SAN FRANCISCO\|CA | Sanders, William | SAN FRANCISCO, CA |  | false | 2 | 2 | 7000.00 |
| g-8cbaa0de23f91696 | SAUNDERS,WILLIAM | Saunders, William |  | e-saunders-william | true | 246 | 249 | 1022100.00 |
| g-1580dd8cd80bd650 | SCHIEFER, NICHOLAS\|SAN FRANCISCO\|CA | SCHIEFER, NICHOLAS | SAN FRANCISCO, CA |  | false | 1 | 1 | 5000.00 |
| g-38fc4d6c6a7ffcae | SCHIRALDI, MICHAEL\|SAN FRANCISCO\|CA | SCHIRALDI, MICHAEL | SAN FRANCISCO, CA |  | false | 1 | 1 | 5000.00 |
| g-0e3656de9ccb3b82 | SCHLEGELMILCH, BARRET\|SAN FRANCISCO\|CA | SCHLEGELMILCH, BARRET | SAN FRANCISCO, CA |  | false | 7 | 7 | 2912.00 |
| g-72fb5e0e8c97d30b | SCHMIDT,LUDWIG | Schmidt, Ludwig |  |  | true | 5 | 5 | 1250.00 |
| g-8a6badb61f9e8a86 | SCHNEIDER, SARAH\|SAN FRANCISCO\|CA | Schneider, Sarah | SAN FRANCISCO, CA |  | false | 1 | 1 | 125.01 |
| g-0216bae0f984df21 | SCHWARTZ, EMILY\|SAN FRANCISCO\|CA | SCHWARTZ, EMILY | SAN FRANCISCO, CA |  | false | 1 | 1 | 250.00 |
| g-de0b64f2d6055dce | SELLITTO,MICHAEL | "SELLITTO", "MICHAEL" |  | e-sellitto-michael | true | 3 | 3 | 16000.00 |
| g-d89b5b03aa15d337 | SELTZER, WILL\|BROOKLYN\|NY | SELTZER, WILL | BROOKLYN, NY |  | false | 1 | 1 | 3500.00 |
| g-77d70d3988070d86 | SEREBRYANY, IGOR\|BERKELEY\|CA | Serebryany, Igor | BERKELEY, CA |  | false | 1 | 1 | 250.00 |
| g-352e9e7f4b4233c6 | SETHI,RAGHAV | Sethi, Raghav |  |  | true | 1 | 1 | 500.00 |
| g-480958aaeac16d52 | SHIELDS,DYLAN | SHIELDS, DYLAN |  | e-shields-dylan | true | 3 | 3 | 13500.00 |
| g-eb8358c138467124 | SIA, SOLOMON H\|SAN FRANCISCO\|CA | SIA, SOLOMON H | SAN FRANCISCO, CA |  | false | 2 | 2 | 300.00 |
| g-7d3507ccd4d5bf2c | SILLS,IAN | SILLS, IAN |  | e-sills-ian | true | 1 | 1 | 10.00 |
| g-644c50e72d7fc048 | SILVA, EDUARDO\|WASHINGTON\|DC | SILVA, EDUARDO | WASHINGTON, DC |  | false | 1 | 1 | 50.00 |
| g-d12e465ac080d81f | SIM, CHINSIN\|LOS ANGELES\|CA | SIM, CHINSIN | LOS ANGELES, CA |  | false | 2 | 2 | 125.00 |
| g-1639b474d29ab920 | SIMON, ELANA\|SANFORD\|NC | Simon, Elana | SANFORD, NC |  | false | 5 | 5 | 17500.00 |
| g-f5e8644c6898e8bd | SINCLAIR,ADELINE | SINCLAIR, ADELINE MIRANDA |  | e-sinclair-adeline | true | 12 | 12 | 7912.00 |
| g-ddbda57eebf5d860 | SINNOTT, IAN A\|SAN FRANCISCO\|CA | SINNOTT, IAN A | SAN FRANCISCO, CA |  | false | 5 | 5 | 550.00 |
| g-fbdbc8e4104617c4 | SLATTERY, BRENDAN\|SAN FRANCISCO\|CA | SLATTERY, BRENDAN | SAN FRANCISCO, CA |  | false | 4 | 7 | 375.03 |
| g-1d62a835c9c5f0b1 | SMITH, JOHN-PAUL ALEXANDER\|SAN FRANCISCO\|CA | SMITH, JOHN-PAUL ALEXANDER | SAN FRANCISCO, CA |  | false | 4 | 7 | 1666.64 |
| g-f548567d80b97739 | SMITH,PAUL | SMITH, PAUL |  | e-smith-paul | true | 2 | 2 | 110.00 |
| g-76cd6e1cc44cc240 | SNYDER, ELLA\|RALEIGH\|NC | SNYDER, ELLA | RALEIGH, NC |  | false | 1 | 1 | 20.00 |
| g-c6d534ef0deed711 | SOHLDICKSTEIN,JASCHA | Sohl-Dickstein, Jascha |  | e-sohldickstein-jascha | true | 29 | 30 | 138620.00 |
| g-300f9a79457dbf9e | SOUZA, FRANCIS\|SPRINGFIELD\|NJ | SOUZA, FRANCIS | SPRINGFIELD, NJ |  | false | 2 | 2 | 7000.00 |
| g-037d4123c5223b28 | STRICKLAND, MICHAEL\|NEW YORK\|NY | STRICKLAND, MICHAEL | NEW YORK, NY |  | false | 1 | 1 | 100.00 |
| g-32eb0d23919911e2 | STRICKLAND, MICHAEL\|SAN FRANCISCO\|CA | STRICKLAND, MICHAEL | SAN FRANCISCO, CA |  | false | 4 | 4 | 800.00 |
| g-9c59e55312571029 | SUDIRGO,MONIQUE | SUDIRGO, MONIQUE |  | e-sudirgo-monique | true | 5 | 5 | 190.00 |
| g-4f9e65a2e161079a | SULLIVAN, ANDREW\|SAN FRANCISCO\|CA | SULLIVAN, ANDREW | SAN FRANCISCO, CA |  | false | 2 | 2 | 5200.00 |
| g-8e4d8a951b0e7340 | SURRACO, FRANCESCA\|BROOKLYN\|NY | SURRACO, FRANCESCA | BROOKLYN, NY | e-surraco-francesca | false | 4 | 4 | 100.00 |
| g-89d0a611797b1292 | SURRACO, FRANCESCA\|SAN FRANCISCO\|CA | SURRACO, FRANCESCA | SAN FRANCISCO, CA |  | false | 2 | 3 | 208.35 |
| g-38e3f13c5dee149d | TAMI, AARON\|NOVATO\|CA | TAMI, AARON | NOVATO, CA |  | false | 3 | 3 | 710.00 |
| g-7559d45d67d2adea | TEMPLETON,ADLY | Templeton, Adly |  | e-templeton-adly | true | 61 | 62 | 257420.00 |
| g-b4d5f8c1268114ee | THAMKUL,JANEL | Thamkul, Janel |  | e-thamkul-janel | true | 1 | 1 | 500.00 |
| g-23fddf42aa103bc6 | THIEBAUD, NICOLAS\|SAN FRANCISCO\|CA | THIEBAUD, NICOLAS | SAN FRANCISCO, CA |  | false | 1 | 1 | 5000.00 |
| g-8c230c150dd24d58 | THOMAS,DRAKE | THOMAS, DRAKE |  | e-thomas-drake | true | 29 | 30 | 115000.00 |
| g-9777d61a76ebd253 | THOMPSON,MADELEINE | Thompson, Madeleine |  | e-thompson-madeleine | true | 46 | 47 | 230000.00 |
| g-f736e267a5ee493c | TODD, CHRISTOPHER DANIEL\|SAN FRANCISCO\|CA | TODD, CHRISTOPHER DANIEL | SAN FRANCISCO, CA |  | false | 7 | 7 | 3120.00 |
| g-e2c29f1572b24a50 | TROTT, ANDREW\|IVGID\|NV | TROTT, ANDREW | IVGID, NV |  | false | 1 | 1 | 100.00 |
| g-b5764104c727a46b | TULEK,CAGDAS | TULEK, CAGDAS |  | e-tulek-cagdas | true | 8 | 8 | 115.00 |
| g-8724d4b19474a9ab | TURNER, JACOB\|CARY\|NC | TURNER, JACOB | CARY, NC |  | false | 1 | 1 | 25.00 |
| g-63071947ebed2c32 | TURNER, JAMES HOWARD\|SAN FRANCISCO\|CA | TURNER, JAMES HOWARD | SAN FRANCISCO, CA |  | false | 7 | 7 | 3120.00 |
| g-0771ba3f6209ae9a | TUTHILL, SAM\|IRVINGTON\|NY | TUTHILL, SAM | IRVINGTON, NY |  | false | 1 | 1 | 10.00 |
| g-00e47f3d4a5809af | UDEWITZ, JACOB NICHOLAS\|SAN FRANCISCO\|CA | UDEWITZ, JACOB NICHOLAS | SAN FRANCISCO, CA |  | false | 6 | 6 | 1300.00 |
| g-847d321148606aed | UESATO, JONATHAN KEN\|SAN FRANCISCO\|CA | UESATO, JONATHAN KEN | SAN FRANCISCO, CA |  | false | 1 | 1 | 5000.00 |
| g-9230266bca147a8b | UPDEGROVE, LAURA\|WASHINGTON\|DC | Updegrove, Laura | WASHINGTON, DC | e-updegrove-laura | false | 1 | 1 | 500.00 |
| g-36cf3b2768c8e63f | URBANCIC, CHARLES\|SAN FRANCISCO\|CA | URBANCIC, CHARLES | SAN FRANCISCO, CA |  | false | 1 | 1 | 500.00 |
| g-e7e59b38b67d6826 | URBANCIC, CHARLIE\|BROOKLYN\|NY | URBANCIC, CHARLIE | BROOKLYN, NY |  | false | 1 | 1 | 100.00 |
| g-dd3b22d8e1d9d4e7 | WANG,CORRY | WANG, CORRY |  | e-wang-corry | true | 8 | 8 | 700.00 |
| g-4968eab072687fdb | WARNER, SARAH\|ORINDA\|CA | WARNER, SARAH | ORINDA, CA |  | false | 1 | 1 | 100.00 |
| g-dceb97c0c71eaa85 | WEEARBUS,EDWIN | Wee Arbus, Edwin |  |  | true | 1 | 1 | 500.00 |
| g-7e2e39bb6ed5cb9c | WEI, JUSTIN\|SAN FRANCISCO\|CA | WEI, JUSTIN | SAN FRANCISCO, CA |  | false | 5 | 5 | 550.00 |
| g-55dc64d63c17b761 | WEINBERG,GAVIN | WEINBERG, GAVIN |  | e-weinberg-gavin | true | 7 | 8 | 13700.00 |
| g-71df17c9049417f0 | WESLEYGURNEE,ROBERT | WESLEY GURNEE, ROBERT |  |  | true | 4 | 4 | 110.00 |
| g-ad5ba48696f126ab | WHITING, STEVE\|SAN DIEGO\|CA | WHITING, STEVE | SAN DIEGO, CA |  | false | 1 | 1 | 21.00 |
| g-d7b07a2374f98ed4 | WILLIAMS, MARLENE\|SAN FRANCISCO\|CA | WILLIAMS, MARLENE | SAN FRANCISCO, CA |  | false | 2 | 3 | 208.35 |
| g-d2d875c912849553 | WILSON, DOUGLAS\|WASHINGTON\|DC | WILSON, DOUGLAS | WASHINGTON, DC |  | false | 2 | 2 | 275.00 |
| g-abe2712206614a28 | WONG,CHRISTOPHER | WONG, CHRISTOPHER |  | e-wong-christopher | true | 11 | 11 | 2400.00 |
| g-bad83f770dca5ca8 | WONNACOTT,ANDREW | WONNACOTT, ANDREW |  | e-wonnacott-andrew | true | 9 | 9 | 29005.00 |
| g-63c3e9dc85a83255 | WRIGHT,BENJAMIN | WRIGHT, BENJAMIN |  |  | true | 4 | 5 | 7500.00 |
| g-96132da45b89ca9e | YAN, BRYCE\|SAN FRANCISCO\|CA | YAN, BRYCE | SAN FRANCISCO, CA |  | false | 5 | 5 | 550.00 |
| g-d642a139b7078a2b | YAO, JIYUN\|SAN FRANCISCO\|CA | Yao, Jiyun | SAN FRANCISCO, CA |  | false | 1 | 1 | 312.51 |
| g-8e58d62a846f0504 | ZIEGLER,DANIEL | Ziegler, Daniel |  | e-ziegler-daniel | true | 152 | 155 | 1741100.00 |
| g-addfe670d3d5a27f | ZLOTO, ANDREW RICHARD\|SAN FRANCISCO\|CA | ZLOTO, ANDREW RICHARD | SAN FRANCISCO, CA |  | false | 6 | 6 | 1300.00 |
| g-212a66bcd73a05a9 | ZOU, CAROLYN QINGYUAN\|SAN FRANCISCO\|CA | ZOU, CAROLYN QINGYUAN | SAN FRANCISCO, CA |  | false | 1 | 1 | 1000.00 |
