# Ads in races

Table `signals-races` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One committee's ads for or against one candidate in one race, with the traced range.

Note: A row belongs to the race on file for a seat: member_key is the seat's member, or a candidate the site follows. The person the ads name is in candidate and is often not that member. The traced columns are computed readings, not payments.

- Rows: 53
- CSV: [signals-races.csv](signals-races.csv)
- Key: `race`, `committee_id`, `candidate`, `side`
- Shown on the site at: `#/patterns`
- All tables: [llms.txt](../../llms.txt). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| member_key | members | member_key | 53 | 0 |
| committee_id | signals-committees | committee_id | 53 | 0 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| race | string | Race code: chamber, state and district, such as H-AZ-1. |
| member_key | id | Site key of the member or candidate whose race the row belongs to; not always the candidate named in the ads. |
| committee_id | id | FEC ID of the committee that paid for the ads. |
| committee | string | Name of the committee that paid for the ads. |
| paid_by | string | Which payer gave money to this committee directly: Public First Action or Anthropic; the source of money inside Public First Action is unknown. |
| candidate | string | The candidate named in the ads, as filed. |
| side | string | Whether the ads were for or against the candidate. |
| amount_usd | usd | The committee's ads in this race for or against the candidate, as filed. |
| documented_usd | usd | The part the filings document as paid from the chain's money. |
| proportional_low_usd | usd | A computed estimate, not a payment: two fifths of the committee's Public First Action share of its receipts, times its ads in this race dated on or after its first gift. |
| proportional_high_usd | usd | A computed estimate, not a payment: one half of the committee's Public First Action share of its receipts, times its ads in this race dated on or after its first gift. |
| up_to_usd | usd | A computed ceiling, not a payment: the most of this committee's ads in this race (dated on or after its first gift) that the research could trace to money from Anthropic, directly or through Public First Action; no filing shows that money paid for these ads. |
| on_or_after_first_gift_usd | usd | Ads dated on or after the committee's first gift from the chain. |
| first | date | Date of the first ad line. |
| last | date | Date of the last ad line. |
| reports_through | date | Date through which reports were read. |

## Rows

All 53 rows.

| race | member_key | committee_id | committee | paid_by | candidate | side | amount_usd | documented_usd | proportional_low_usd | proportional_high_usd | up_to_usd | on_or_after_first_gift_usd | first | last | reports_through |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| H-AL-2 | figures | C00928390 | DEFENDING OUR VALUES PAC | Public First Action | MARQUES, RHETT | for | 959908.28 | 0 | 359888.81 | 449861.02 | 959908.28 | 959908.28 | 2026-07-21 | 2026-08-05 | 2026-11-23 |
| H-AZ-1 | schweikert | C00684258 | UNIDOSUS ACTION PAC | Public First Action | SHAH, AMISH | for | 478.25 | 0 | 0 | 0 | 0 | 0 | 2026-10-08 | 2026-10-14 | 2026-11-23 |
| H-AZ-2 | crane | C00684258 | UNIDOSUS ACTION PAC | Public First Action | NEZ, JONATHAN | for | 260.87 | 0 | 0 | 0 | 0 | 0 | 2026-10-08 | 2026-10-14 | 2026-11-23 |
| H-AZ-3 | ansari | C00684258 | UNIDOSUS ACTION PAC | Public First Action | ANSARI, YASSAMIN | for | 260.87 | 0 | 0 | 0 | 0 | 0 | 2026-10-08 | 2026-10-14 | 2026-11-23 |
| H-AZ-4 | stanton | C00684258 | UNIDOSUS ACTION PAC | Public First Action | STANTON, GREG | for | 260.87 | 0 | 0 | 0 | 0 | 0 | 2026-10-08 | 2026-10-14 | 2026-11-23 |
| H-AZ-6 | ciscomani | C00684258 | UNIDOSUS ACTION PAC | Public First Action | MENDOZA, JOANNA | for | 13356.12 | 0 | 0 | 0 | 0 | 0 | 2026-10-08 | 2026-10-23 | 2026-11-23 |
| H-AZ-7 | grijalva | C00684258 | UNIDOSUS ACTION PAC | Public First Action | GRIJALVA, ADELITA | for | 934.75 | 0 | 0 | 0 | 0 | 0 | 2026-10-08 | 2026-10-14 | 2026-11-23 |
| H-CA-11 | pelosi | C00922229 | ABUNDANT FUTURE | Public First Action | WIENER, Scott | for | 2047139.43 | 0 | 557722.67 | 697153.33 | 1585883.39 | 2047139.43 | 2026-08-01 | 2026-10-31 | 2026-11-30 |
| H-CA-11 | pelosi | C00922229 | ABUNDANT FUTURE | Public First Action | CHAN, Connie | against | 1788877.34 | 0 | 487361.74 | 609202.18 | 1385812.23 | 1788877.34 | 2026-08-28 | 2026-10-31 | 2026-11-30 |
| H-CA-11 | pelosi | C00922229 | ABUNDANT FUTURE | Public First Action | CHAKRABARTI, Saikat | against | 887511.74 | 0 | 185793.82 | 232242.27 | 528304.38 | 681962.33 | 2026-03-18 | 2026-05-27 | 2026-11-30 |
| H-CA-22 | valadao | C00684258 | UNIDOSUS ACTION PAC | Public First Action | VILLEGAS, RANDY | for | 10112 | 0 | 292.44 | 365.55 | 10112 | 10112 | 2026-10-30 | 2026-10-30 | 2026-11-23 |
| H-CO-8 | evans-co | C00562777 | LATINO VICTORY FUND | Public First Action | RUTINEL, MANNY | for | 1000000 | 0 | 220640 | 275800 | 1000000 | 1000000 | 2026-06-09 | 2026-06-16 | 2026-11-23 |
| H-CO-8 | evans-co | C00562777 | LATINO VICTORY FUND | Public First Action | BIRD, SHANNON | against | 1000000 | 0 | 220640 | 275800 | 1000000 | 1000000 | 2026-06-09 | 2026-06-16 | 2026-11-23 |
| H-CO-8 | evans-co | C00928374 | JOBS AND DEMOCRACY PAC | Public First Action | EVANS, TIMOTHY GABRIEL | against | 599445 | 0 | 175613.41 | 219516.76 | 599445 | 599445 | 2026-10-21 | 2026-10-21 | 2026-11-23 |
| H-CO-8 | evans-co | C00684258 | UNIDOSUS ACTION PAC | Public First Action | RUTINEL, MANNY | for | 19498.16 | 0 | 354.24 | 442.8 | 12249.08 | 12249.08 | 2026-10-23 | 2026-10-30 | 2026-11-23 |
| H-FL-16 | buchanan | C00684258 | UNIDOSUS ACTION PAC | Public First Action | KIRSCHNER, KELLY | for | 1774 | 0 | 51.3 | 64.13 | 1774 | 1774 | 2026-10-30 | 2026-10-30 | 2026-11-23 |
| H-FL-25 | schultz | C00928390 | DEFENDING OUR VALUES PAC | Public First Action | SINGER, SCOTT M. | for | 857425.53 | 0 | 321465.98 | 401832.47 | 857425.53 | 857425.53 | 2026-07-22 | 2026-08-08 | 2026-11-23 |
| H-FL-25 | schultz | C00928390 | DEFENDING OUR VALUES PAC | Public First Action | FRANZESE, DANIEL JOHN | against | 740264.91 | 0 | 277540.12 | 346925.15 | 740264.91 | 740264.91 | 2026-07-25 | 2026-08-05 | 2026-11-23 |
| H-FL-27 | salazar | C00684258 | UNIDOSUS ACTION PAC | Public First Action | RODRIGUEZ, ELIOTT | for | 7317 | 0 | 211.61 | 264.51 | 7317 | 7317 | 2026-10-28 | 2026-10-28 | 2026-11-23 |
| H-FL-9 | soto | C00684258 | UNIDOSUS ACTION PAC | Public First Action | SOTO, DARREN | for | 6423 | 0 | 185.75 | 232.19 | 6423 | 6423 | 2026-10-28 | 2026-10-28 | 2026-11-23 |
| H-GA-11 | loudermilk | C00928390 | DEFENDING OUR VALUES PAC | Public First Action | COWAN, JOHN | for | 758575.5 | 0 | 284405.13 | 355506.41 | 758575.5 | 758575.5 | 2026-05-22 | 2026-10-23 | 2026-11-23 |
| H-NC-1 | davis | C00684258 | UNIDOSUS ACTION PAC | Public First Action | DAVIS, DON | for | 3375 | 0 | 72.3 | 90.38 | 2500 | 2500 | 2026-10-14 | 2026-11-03 | 2026-11-23 |
| H-NC-11 | edwards | C00684258 | UNIDOSUS ACTION PAC | Public First Action | AGER, JAMIE | for | 875 | 0 | 0 | 0 | 0 | 0 | 2026-10-14 | 2026-10-14 | 2026-11-23 |
| H-NC-4 | foushee | C00928374 | JOBS AND DEMOCRACY PAC | Public First Action | FOUSHEE, VALERIE | for | 1621658.36 | 0 | 475081.03 | 593851.29 | 1621658.36 | 1621658.36 | 2026-02-20 | 2026-02-24 | 2026-11-23 |
| H-NE-2 | bacon | C00562777 | LATINO VICTORY FUND | Public First Action | POWELL, DENISE | for | 50000 | 0 | 0 | 0 | 0 | 0 | 2026-05-10 | 2026-05-11 | 2026-11-23 |
| H-NJ-2 | vandrew | C00684258 | UNIDOSUS ACTION PAC | Public First Action | MULLOCK, ZACK | for | 3000 | 0 | 86.76 | 108.45 | 3000 | 3000 | 2026-10-30 | 2026-10-30 | 2026-11-23 |
| H-NJ-7 | kean | C00684258 | UNIDOSUS ACTION PAC | Public First Action | BENNETT, REBECCA | for | 1000 | 0 | 28.92 | 36.15 | 1000 | 1000 | 2026-10-31 | 2026-10-31 | 2026-11-23 |
| H-NY-12 | nadler | C00928374 | JOBS AND DEMOCRACY PAC | Public First Action | BORES, ALEXANDER | for | 15034048.24 | 0 | 4404374.77 | 5505468.47 | 15034048.24 | 15034048.24 | 2026-02-19 | 2026-06-23 | 2026-11-23 |
| H-NY-13 | espaillat | C00562777 | LATINO VICTORY FUND | Public First Action | ESPAILLAT, ADRIANO | for | 733550 | 0 | 57046.47 | 71308.09 | 258550 | 258550 | 2026-05-12 | 2026-06-20 | 2026-11-23 |
| H-NY-13 | espaillat | C00562777 | LATINO VICTORY FUND | Public First Action | AVILA CHEVALIER, DARIALIZA | against | 3950 | 0 | 871.53 | 1089.41 | 3950 | 3950 | 2026-06-05 | 2026-06-18 | 2026-11-23 |
| H-OH-7 | miller-oh | C00928374 | JOBS AND DEMOCRACY PAC | Public First Action | POINDEXTER, BRIAN | for | 570203.89 | 0 | 167046.93 | 208808.66 | 570203.89 | 570203.89 | 2026-04-22 | 2026-05-04 | 2026-11-23 |
| H-PA-10 | perry | C00684258 | UNIDOSUS ACTION PAC | Public First Action | STELSON, JANELLE | for | 44040 | 0 | 130.14 | 162.68 | 4500 | 4500 | 2026-09-26 | 2026-11-03 | 2026-11-23 |
| H-PA-2 | boyle | C00684258 | UNIDOSUS ACTION PAC | Public First Action | BOYLE, BRENDAN | for | 2350 | 0 | 36.15 | 45.19 | 1250 | 1250 | 2026-10-22 | 2026-11-03 | 2026-11-23 |
| H-PA-7 | mackenzie | C00928374 | JOBS AND DEMOCRACY PAC | Public First Action | BROOKS, BOB | for | 249750 | 0 | 73166.76 | 91458.45 | 249750 | 249750 | 2026-05-16 | 2026-05-16 | 2026-11-23 |
| H-PA-7 | mackenzie | C00684258 | UNIDOSUS ACTION PAC | Public First Action | BROOKS, BOB | for | 90610.57 | 0 | 881.94 | 1102.43 | 30496 | 30496 | 2026-09-26 | 2026-11-03 | 2026-11-23 |
| H-PA-8 | bresnahan | C00684258 | UNIDOSUS ACTION PAC | Public First Action | COGNETTI, PAIGE | for | 31000 | 0 | 607.32 | 759.15 | 21000 | 21000 | 2026-10-17 | 2026-11-03 | 2026-11-23 |
| H-TX-15 | lacruz | C00562777 | LATINO VICTORY FUND | Public First Action | PULIDO, BOBBY | for | 82500 | 0 | 0 | 0 | 0 | 0 | 2026-02-20 | 2026-02-26 | 2026-11-23 |
| H-TX-15 | lacruz | C00684258 | UNIDOSUS ACTION PAC | Public First Action | PULIDO, BOBBY | for | 19866.63 | 0 | 78.98 | 98.73 | 2731 | 2731 | 2026-10-01 | 2026-10-30 | 2026-11-23 |
| H-TX-29 | garcia-tx | C00562777 | LATINO VICTORY FUND | Public First Action | GARCIA, SYLVIA | for | 20000 | 0 | 0 | 0 | 0 | 0 | 2026-02-20 | 2026-02-20 | 2026-11-23 |
| H-TX-33 | veasey | C00928374 | JOBS AND DEMOCRACY PAC | Public First Action | ALLRED, COLIN | for | 399676 | 0 | 117089.08 | 146361.35 | 399676 | 399676 | 2026-02-26 | 2026-05-16 | 2026-11-23 |
| H-TX-34 | gonzalez | C00684258 | UNIDOSUS ACTION PAC | Public First Action | GONZALEZ, VICENTE | for | 19866.63 | 0 | 78.98 | 98.73 | 2731 | 2731 | 2026-10-01 | 2026-10-30 | 2026-11-23 |
| H-TX-35 | casar | C00928390 | DEFENDING OUR VALUES PAC | Public First Action | DE LA CRUZ, CARLOS JR. | for | 1492321.36 | 0 | 559501.12 | 699376.41 | 1492321.36 | 1492321.36 | 2026-02-19 | 2026-05-20 | 2026-11-23 |
| H-TX-9 | green | C00928390 | DEFENDING OUR VALUES PAC | Public First Action | MEALER, ALEXANDRA | for | 904612.11 | 0 | 339157.17 | 423946.47 | 904612.11 | 904612.11 | 2026-02-18 | 2026-10-23 | 2026-11-23 |
| H-TX-9 | green | C00928390 | DEFENDING OUR VALUES PAC | Public First Action | CAIN, BRISCOE ROWELL III | against | 98042.01 | 0 | 36757.91 | 45947.39 | 98042.01 | 98042.01 | 2026-05-06 | 2026-05-21 | 2026-11-23 |
| H-UT-3 | maloy | C00928390 | DEFENDING OUR VALUES PAC | Public First Action | MALOY, CELESTE | for | 998739 | 0 | 374447.23 | 468059.03 | 998739 | 998739 | 2026-05-28 | 2026-06-16 | 2026-11-23 |
| S-FL | moody | C00684258 | UNIDOSUS ACTION PAC | Public First Action | NIXON, ANGELA | for | 33982 | 0 | 982.76 | 1228.45 | 33982 | 33982 | 2026-10-29 | 2026-10-29 | 2026-11-23 |
| S-MA | markey | C00933564 | COMMONWEALTH TOGETHER PAC | Public First Action | MOULTON, SETH | against | 2222370.33 | 0 | 53477.51 | 66846.89 | 500000 | 773690.83 | 2026-04-08 | 2026-08-25 | 2026-11-23 |
| S-NC | tillis | C00684258 | UNIDOSUS ACTION PAC | Public First Action | COOPER, ROY | for | 4687.5 | 0 | 72.3 | 90.38 | 2500 | 2500 | 2026-10-14 | 2026-11-03 | 2026-11-23 |
| S-NE | ricketts | C00928390 | DEFENDING OUR VALUES PAC | Public First Action | RICKETTS, PETE | for | 262625 | 0 | 98463.37 | 123079.21 | 262625 | 262625 | 2026-02-13 | 2026-02-13 | 2026-11-23 |
| S-NJ | booker | C00684258 | UNIDOSUS ACTION PAC | Public First Action | BOOKER, CORY | for | 3000 | 0 | 86.76 | 108.45 | 3000 | 3000 | 2026-10-30 | 2026-10-30 | 2026-11-23 |
| S-OK | armstrong | C00928390 | DEFENDING OUR VALUES PAC | Public First Action | HERN, KEVIN | for | 808341.4 | 0 | 303063.36 | 378829.2 | 808341.4 | 808341.4 | 2026-05-12 | 2026-05-12 | 2026-11-23 |
| S-TX | cornyn | C00562777 | LATINO VICTORY FUND | Public First Action | TALARICO, JAMES | for | 82500 | 0 | 0 | 0 | 0 | 0 | 2026-02-20 | 2026-02-26 | 2026-11-23 |
| S-TX | cornyn | C00684258 | UNIDOSUS ACTION PAC | Public First Action | TALARICO, JAMES | for | 46353.97 | 0 | 184.24 | 230.31 | 6370.85 | 6370.85 | 2026-10-01 | 2026-10-30 | 2026-11-23 |
