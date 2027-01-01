# Federal committees that bought AI tools

Table `campaign-ai-buyers` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One federal committee that paid for an AI tool.

Note: FEC operating expenditure file of Dec. 20, 2026 and, for reports that file lacks, the reports themselves, received through Dec. 30, 2026; payments dated Jan. 1, 2025 to Nov. 23, 2026. Purchases through a consultant or on a card bill that is not itemized do not show. Only OpenAI, Anthropic, Perplexity, Midjourney and xAI are counted, not other firms that sell AI tools. Sums are net of voids. One committee has only a void, so bought is no.

- Rows: 188
- CSV: [campaign-ai-buyers.csv](campaign-ai-buyers.csv)
- Key: `committee_id`
- Shown on the site at: `#/analysis/campaigns-buy-ai`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| member_key | members | member_key | 48 | 0 |
| bioguide | members | bioguide | 48 | 0 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| committee_id | id | FEC committee ID. |
| committee | string | Name in the FEC’s committee list. |
| committee_kind | id | campaign, national, party, leadership, super, hybrid or other. |
| kind_name | string | The kind in words. |
| party | string | Party code in the FEC’s committee list. Blank for most PACs. |
| member_key | id | The site’s key for the sitting member. Blank for all others. |
| bioguide | id | Congressional Bioguide identifier of the member. |
| member | string | Name of the sitting member. |
| payments | integer | Payment lines, refunds included. |
| paid_usd | usd | Net payments for all AI tools counted. |
| openai_usd | usd | Part paid to OpenAI. |
| anthropic_usd | usd | Part paid to Anthropic. |
| other_usd | usd | Part paid to other AI toolmakers. |
| tools | string | Tools with net payments above zero. |
| first_paid | date | Day of the first payment line. |
| last_paid | date | Day of the last payment line. A refund does not count. |
| fec_page | url | The committee’s page on the FEC’s site. |
| bought | string | yes if net payments are above zero. |

## Rows

All 188 rows.

| committee_id | committee | committee_kind | kind_name | party | member_key | bioguide | member | payments | paid_usd | openai_usd | anthropic_usd | other_usd | tools | first_paid | last_paid | fec_page | bought |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| C00603084 | NATIONAL DEMOCRATIC TRAINING COMMITTEE (NDTC) | hybrid | Hybrid PAC |  |  |  |  | 21 | 20947.31 | 0.00 | 20947.31 | 0.00 | Claude | 2025-03-07 | 2026-11-09 | https://www.fec.gov/data/committee/C00603084/?cycle=2026 | yes |
| C00933085 | A FIGHT WORTH HAVING | super | Super PAC |  |  |  |  | 129 | 13353.60 | 3723.87 | 7626.12 | 2003.61 | ChatGPT, Claude and another tool | 2026-01-13 | 2026-11-23 | https://www.fec.gov/data/committee/C00933085/?cycle=2026 | yes |
| C00000935 | DCCC | national | Democratic or Republican national committee | DEM |  |  |  | 5 | 12079.86 | 0.00 | 12079.86 | 0.00 | Claude | 2026-08-28 | 2026-11-20 | https://www.fec.gov/data/committee/C00000935/?cycle=2026 | yes |
| C00003418 | REPUBLICAN NATIONAL COMMITTEE | national | Democratic or Republican national committee | REP |  |  |  | 33 | 11674.65 | 10082.69 | 1294.96 | 297.00 | ChatGPT, Claude and another tool | 2025-01-10 | 2026-11-23 | https://www.fec.gov/data/committee/C00003418/?cycle=2026 | yes |
| C00580068 | PROGRESSIVE TURNOUT PROJECT | hybrid | Hybrid PAC |  |  |  |  | 38 | 7926.29 | 5725.87 | 1600.42 | 600.00 | ChatGPT, Claude and another tool | 2025-04-12 | 2026-10-27 | https://www.fec.gov/data/committee/C00580068/?cycle=2026 | yes |
| C00815415 | LAWLER FOR CONGRESS, INC. | campaign | Candidate’s campaign | REP | lawler | L000599 | Michael Lawler | 32 | 6829.71 | 3474.00 | 3355.71 | 0.00 | ChatGPT and Claude | 2025-02-10 | 2026-11-12 | https://www.fec.gov/data/committee/C00815415/?cycle=2026 | yes |
| C00042366 | DSCC | national | Democratic or Republican national committee | DEM |  |  |  | 11 | 6285.53 | 0.00 | 6285.53 | 0.00 | Claude | 2026-06-09 | 2026-09-25 | https://www.fec.gov/data/committee/C00042366/?cycle=2026 | yes |
| C00912550 | ELLMAN FOR CONGRESS | campaign | Candidate’s campaign | DEM |  |  |  | 23 | 5757.84 | 0.00 | 5757.84 | 0.00 | Claude | 2026-07-31 | 2026-11-16 | https://www.fec.gov/data/committee/C00912550/?cycle=2026 | yes |
| C00499988 | COTTON FOR SENATE, INC. | campaign | Candidate’s campaign | REP | cotton | C001095 | Tom Cotton | 9 | 5520.00 | 0.00 | 5520.00 | 0.00 | Claude | 2026-06-12 | 2026-11-12 | https://www.fec.gov/data/committee/C00499988/?cycle=2026 | yes |
| C00341396 | MOVEON.ORG POLITICAL ACTION | hybrid | Hybrid PAC |  |  |  |  | 17 | 5064.51 | 975.08 | 4089.43 | 0.00 | ChatGPT and Claude | 2025-06-03 | 2026-07-31 | https://www.fec.gov/data/committee/C00341396/?cycle=2026 | yes |
| C00913087 | BATTLEGROUND ALLIANCE PAC | super | Super PAC |  |  |  |  | 46 | 4482.53 | 0.00 | 4482.53 | 0.00 | Claude | 2025-09-29 | 2026-11-16 | https://www.fec.gov/data/committee/C00913087/?cycle=2026 | yes |
| C00941708 | SETH BODNAR FOR MONTANA | campaign | Candidate’s campaign | IND |  |  |  | 33 | 4084.16 | 0.00 | 4084.16 | 0.00 | Claude | 2026-04-09 | 2026-11-09 | https://www.fec.gov/data/committee/C00941708/?cycle=2026 | yes |
| C00027466 | NRSC | national | Democratic or Republican national committee | REP |  |  |  | 38 | 4075.50 | 2975.54 | 599.96 | 500.00 | ChatGPT, Claude and another tool | 2025-08-08 | 2026-11-20 | https://www.fec.gov/data/committee/C00027466/?cycle=2026 | yes |
| C00860254 | MUSLIMS UNITED PAC | other | Other PAC |  |  |  |  | 18 | 3874.20 | 1937.10 | 1937.10 | 0.00 | ChatGPT and Claude | 2026-01-15 | 2026-09-18 | https://www.fec.gov/data/committee/C00860254/?cycle=2026 | yes |
| C00933978 | ALASKANS FOR MARY | campaign | Candidate’s campaign | DEM |  |  |  | 23 | 3754.32 | 0.00 | 3754.32 | 0.00 | Claude | 2026-05-29 | 2026-11-09 | https://www.fec.gov/data/committee/C00933978/?cycle=2026 | yes |
| C00909283 | SCOTT WIENER FOR CONGRESS | campaign | Candidate’s campaign | DEM |  |  |  | 48 | 3429.26 | 0.00 | 3429.26 | 0.00 | Claude | 2026-05-17 | 2026-11-02 | https://www.fec.gov/data/committee/C00909283/?cycle=2026 | yes |
| C00851733 | VOICES FOR A BETTER FUTURE PAC | super | Super PAC |  |  |  |  | 22 | 3319.68 | 3082.08 | 237.60 | 0.00 | ChatGPT and Claude | 2025-02-18 | 2026-11-16 | https://www.fec.gov/data/committee/C00851733/?cycle=2026 | yes |
| C00848333 | JEFF HURD FOR CONGRESS | campaign | Candidate’s campaign | REP | hurd | H001100 | Jeff Hurd | 27 | 3188.32 | 2420.07 | 768.25 | 0.00 | ChatGPT and Claude | 2025-03-03 | 2026-10-30 | https://www.fec.gov/data/committee/C00848333/?cycle=2026 | yes |
| C00608398 | JOHN KENNEDY FOR US | campaign | Candidate’s campaign | REP | kennedy | K000393 | John Kennedy | 15 | 2822.20 | 2690.80 | 0.00 | 131.40 | ChatGPT and another tool | 2025-07-15 | 2026-08-11 | https://www.fec.gov/data/committee/C00608398/?cycle=2026 | yes |
| C00799031 | UNITED DEMOCRACY PROJECT ('UDP') | super | Super PAC |  |  |  |  | 18 | 2429.15 | 2429.15 | 0.00 | 0.00 | ChatGPT | 2025-05-16 | 2026-11-17 | https://www.fec.gov/data/committee/C00799031/?cycle=2026 | yes |
| C00876383 | FRIENDS OF MELISSA CHAUDHRY FOR CONGRESS | campaign | Candidate’s campaign | DEM |  |  |  | 87 | 2398.53 | 1347.11 | 1051.42 | 0.00 | ChatGPT and Claude | 2025-09-22 | 2026-09-30 | https://www.fec.gov/data/committee/C00876383/?cycle=2026 | yes |
| C00843508 | CORNEL WEST FOR PRESIDENT | campaign | Candidate’s campaign | IND |  |  |  | 11 | 2200.00 | 2200.00 | 0.00 | 0.00 | ChatGPT | 2025-01-28 | 2025-12-05 | https://www.fec.gov/data/committee/C00843508/?cycle=2026 | yes |
| C00448696 | SENATE CONSERVATIVES FUND | hybrid | Hybrid PAC |  |  |  |  | 18 | 2169.17 | 0.00 | 1611.82 | 557.35 | Claude and another tool | 2026-03-18 | 2026-11-17 | https://www.fec.gov/data/committee/C00448696/?cycle=2026 | yes |
| C00543983 | BILL CASSIDY FOR US SENATE | campaign | Candidate’s campaign | REP | cassidy | C001075 | Bill Cassidy | 25 | 2126.52 | 2126.52 | 0.00 | 0.00 | ChatGPT | 2025-02-26 | 2026-08-13 | https://www.fec.gov/data/committee/C00543983/?cycle=2026 | yes |
| C00503185 | RO FOR CONGRESS INC | campaign | Candidate’s campaign | DEM | khanna | K000389 | Ro Khanna | 16 | 2116.83 | 2116.83 | 0.00 | 0.00 | ChatGPT | 2025-07-01 | 2026-10-01 | https://www.fec.gov/data/committee/C00503185/?cycle=2026 | yes |
| C00801985 | KEVIN KILEY FOR CONGRESS | campaign | Candidate’s campaign | OTH | kiley | K000401 | Kevin Kiley | 11 | 2007.63 | 957.43 | 1050.20 | 0.00 | ChatGPT and Claude | 2026-06-04 | 2026-10-14 | https://www.fec.gov/data/committee/C00801985/?cycle=2026 | yes |
| C00925479 | POULOS FOR MASSACHUSETTS | campaign | Candidate’s campaign | DEM |  |  |  | 14 | 1934.39 | 0.00 | 1934.39 | 0.00 | Claude | 2026-06-15 | 2026-09-28 | https://www.fec.gov/data/committee/C00925479/?cycle=2026 | yes |
| C00852368 | FRIENDS OF JANELLE STELSON | campaign | Candidate’s campaign | DEM |  |  |  | 8 | 1908.00 | 0.00 | 1908.00 | 0.00 | Claude | 2026-04-13 | 2026-11-12 | https://www.fec.gov/data/committee/C00852368/?cycle=2026 | yes |
| C00906768 | KLOIBER FOR CONGRESS | campaign | Candidate’s campaign | DEM |  |  |  | 13 | 1863.63 | 745.33 | 1118.30 | 0.00 | ChatGPT and Claude | 2026-02-24 | 2026-04-30 | https://www.fec.gov/data/committee/C00906768/?cycle=2026 | yes |
| C00010603 | DNC SERVICES CORP / DEMOCRATIC NATIONAL COMMITTEE | national | Democratic or Republican national committee | DEM |  |  |  | 7 | 1781.79 | 0.00 | 1781.79 | 0.00 | Claude | 2026-07-21 | 2026-10-21 | https://www.fec.gov/data/committee/C00010603/?cycle=2026 | yes |
| C00620427 | PRIDE FUND TO END GUN VIOLENCE | hybrid | Hybrid PAC |  |  |  |  | 14 | 1600.04 | 765.99 | 834.05 | 0.00 | ChatGPT and Claude | 2026-01-26 | 2026-11-17 | https://www.fec.gov/data/committee/C00620427/?cycle=2026 | yes |
| C00922492 | JASON KNAPP FOR CONGRESS | campaign | Candidate’s campaign | DEM |  |  |  | 13 | 1527.52 | 0.00 | 1527.52 | 0.00 | Claude | 2026-01-18 | 2026-06-20 | https://www.fec.gov/data/committee/C00922492/?cycle=2026 | yes |
| C00632133 | SWING LEFT | hybrid | Hybrid PAC |  |  |  |  | 46 | 1498.64 | 180.86 | 1317.78 | 0.00 | ChatGPT and Claude | 2025-08-15 | 2026-11-03 | https://www.fec.gov/data/committee/C00632133/?cycle=2026 | yes |
| C00709691 | NEW JOURNEY PAC, INC. | super | Super PAC |  |  |  |  | 14 | 1410.76 | 512.18 | 604.72 | 293.86 | ChatGPT, Claude and another tool | 2026-06-15 | 2026-11-17 | https://www.fec.gov/data/committee/C00709691/?cycle=2026 | yes |
| C00938217 | JASON FALER FOR CONGRESS COMMITTEE | campaign | Candidate’s campaign | IND |  |  |  | 3 | 1375.87 | 1355.87 | 20.00 | 0.00 | ChatGPT and Claude | 2026-08-11 | 2026-09-20 | https://www.fec.gov/data/committee/C00938217/?cycle=2026 | yes |
| C00926303 | ELAINE LURIA FOR CONGRESS | campaign | Candidate’s campaign | DEM |  |  |  | 11 | 1361.81 | 0.00 | 1361.81 | 0.00 | Claude | 2026-04-28 | 2026-10-28 | https://www.fec.gov/data/committee/C00926303/?cycle=2026 | yes |
| C00896951 | AMERICAN MUCKRAKERS II | super | Super PAC |  |  |  |  | 42 | 1350.33 | 60.00 | 1290.33 | 0.00 | ChatGPT and Claude | 2025-01-07 | 2026-10-29 | https://www.fec.gov/data/committee/C00896951/?cycle=2026 | yes |
| C00927400 | TROBOUGH FOR AZ | campaign | Candidate’s campaign | REP |  |  |  | 17 | 1299.10 | 1299.10 | 0.00 | 0.00 | ChatGPT | 2026-05-26 | 2026-07-20 | https://www.fec.gov/data/committee/C00927400/?cycle=2026 | yes |
| C00951343 | RACHEL HURLEY FOR TENNESSEE | campaign | Candidate’s campaign | DEM |  |  |  | 10 | 1298.40 | 0.00 | 1298.40 | 0.00 | Claude | 2026-05-25 | 2026-08-24 | https://www.fec.gov/data/committee/C00951343/?cycle=2026 | yes |
| C00558627 | GALLEGO FOR ARIZONA | campaign | Candidate’s campaign | DEM | gallego | G000574 | Ruben Gallego | 6 | 1272.00 | 1272.00 | 0.00 | 0.00 | ChatGPT | 2026-04-15 | 2026-09-15 | https://www.fec.gov/data/committee/C00558627/?cycle=2026 | yes |
| C00089482 | UTAH REPUBLICAN PARTY | party | Other party committee | REP |  |  |  | 1 | 1249.58 | 0.00 | 1249.58 | 0.00 | Claude | 2026-05-26 | 2026-05-26 | https://www.fec.gov/data/committee/C00089482/?cycle=2026 | yes |
| C00631549 | FORWARD MAJORITY ACTION | super | Super PAC |  |  |  |  | 11 | 1208.21 | 375.60 | 832.61 | 0.00 | ChatGPT and Claude | 2026-02-09 | 2026-11-08 | https://www.fec.gov/data/committee/C00631549/?cycle=2026 | yes |
| C00835041 | FORWARD BLUE | super | Super PAC |  |  |  |  | 1 | 1200.00 | 0.00 | 1200.00 | 0.00 | Claude | 2026-03-12 | 2026-03-12 | https://www.fec.gov/data/committee/C00835041/?cycle=2026 | yes |
| C00492645 | FRIENDS OF CHRIS MURPHY | campaign | Candidate’s campaign | DEM | murphy | M001169 | Christopher Murphy | 11 | 1166.60 | 0.00 | 1166.60 | 0.00 | Claude | 2025-10-12 | 2026-09-11 | https://www.fec.gov/data/committee/C00492645/?cycle=2026 | yes |
| C00796045 | TRUTH AND COURAGE PAC | super | Super PAC |  |  |  |  | 8 | 1148.94 | 0.00 | 548.94 | 600.00 | Claude and another tool | 2026-04-06 | 2026-11-06 | https://www.fec.gov/data/committee/C00796045/?cycle=2026 | yes |
| C00907923 | BUILD THE BARN PAC | hybrid | Hybrid PAC | DEM |  |  |  | 9 | 1128.75 | 0.00 | 1128.75 | 0.00 | Claude | 2025-11-25 | 2026-05-26 | https://www.fec.gov/data/committee/C00907923/?cycle=2026 | yes |
| C00667279 | COMMITTEE TO ELECT ENOCH | campaign | Candidate’s campaign | DEM |  |  |  | 11 | 1120.55 | 886.25 | 234.30 | 0.00 | ChatGPT and Claude | 2026-05-12 | 2026-09-15 | https://www.fec.gov/data/committee/C00667279/?cycle=2026 | yes |
| C00917211 | JAZMIN J ROBINSON FOR THE PEOPLE | campaign | Candidate’s campaign | DEM |  |  |  | 5 | 1110.00 | 1110.00 | 0.00 | 0.00 | ChatGPT | 2025-08-06 | 2025-12-07 | https://www.fec.gov/data/committee/C00917211/?cycle=2026 | yes |
| C00525600 | OFF THE SIDELINES PAC | leadership | Leadership PAC |  |  |  |  | 6 | 1096.52 | 0.00 | 1096.52 | 0.00 | Claude | 2026-05-15 | 2026-11-13 | https://www.fec.gov/data/committee/C00525600/?cycle=2026 | yes |
| C00640300 | ACTIVATE AMERICA | super | Super PAC |  |  |  |  | 6 | 1090.00 | 0.00 | 1090.00 | 0.00 | Claude | 2026-07-05 | 2026-11-19 | https://www.fec.gov/data/committee/C00640300/?cycle=2026 | yes |
| C00650432 | DEMOCRATS WORK FOR AMERICA, INC | super | Super PAC |  |  |  |  | 2 | 1076.04 | 1076.04 | 0.00 | 0.00 | ChatGPT | 2025-04-15 | 2026-04-17 | https://www.fec.gov/data/committee/C00650432/?cycle=2026 | yes |
| C00721449 | JAKE AUCHINCLOSS FOR CONGRESS | campaign | Candidate’s campaign | DEM | auchincloss | A000148 | Jake Auchincloss | 5 | 1019.64 | 0.00 | 0.00 | 1019.64 | another tool | 2026-04-06 | 2026-04-22 | https://www.fec.gov/data/committee/C00721449/?cycle=2026 | yes |
| C00075820 | NRCC | national | Democratic or Republican national committee | REP |  |  |  | 1 | 1017.60 | 0.00 | 1017.60 | 0.00 | Claude | 2026-10-15 | 2026-10-15 | https://www.fec.gov/data/committee/C00075820/?cycle=2026 | yes |
| C00696526 | MARK KELLY FOR SENATE | campaign | Candidate’s campaign | DEM | kelly | K000377 | Mark Kelly | 9 | 1010.27 | 0.00 | 1010.27 | 0.00 | Claude | 2026-07-28 | 2026-09-28 | https://www.fec.gov/data/committee/C00696526/?cycle=2026 | yes |
| C00654509 | COMMITTEE TO ELECT DAN KOH | campaign | Candidate’s campaign | DEM |  |  |  | 10 | 956.38 | 0.00 | 956.38 | 0.00 | Claude | 2026-04-02 | 2026-08-31 | https://www.fec.gov/data/committee/C00654509/?cycle=2026 | yes |
| C00764233 | DEFEND THE VOTE | hybrid | Hybrid PAC |  |  |  |  | 15 | 911.60 | 911.60 | 0.00 | 0.00 | ChatGPT | 2025-04-03 | 2026-11-23 | https://www.fec.gov/data/committee/C00764233/?cycle=2026 | yes |
| C00902452 | D2 PAC INC. | super | Super PAC |  |  |  |  | 5 | 906.10 | 0.00 | 906.10 | 0.00 | Claude | 2025-08-22 | 2026-06-25 | https://www.fec.gov/data/committee/C00902452/?cycle=2026 | yes |
| C00892794 | SHOLDON DANIELS FOR THE PEOPLE | campaign | Candidate’s campaign | REP |  |  |  | 14 | 893.76 | 0.00 | 0.00 | 893.76 | another tool | 2025-07-21 | 2026-03-23 | https://www.fec.gov/data/committee/C00892794/?cycle=2026 | yes |
| C00940247 | ELLIE FOR IDAHO | campaign | Candidate’s campaign | DEM |  |  |  | 7 | 888.19 | 0.00 | 888.19 | 0.00 | Claude | 2026-05-11 | 2026-10-09 | https://www.fec.gov/data/committee/C00940247/?cycle=2026 | yes |
| C00657304 | STANTON FOR CONGRESS | campaign | Candidate’s campaign | DEM | stanton | S001211 | Greg Stanton | 2 | 864.45 | 864.45 | 0.00 | 0.00 | ChatGPT | 2026-10-03 | 2026-11-10 | https://www.fec.gov/data/committee/C00657304/?cycle=2026 | yes |
| C00558825 | MILLER-MEEKS FOR CONGRESS | campaign | Candidate’s campaign | REP | millermeeks | M001215 | Mariannette Miller-Meeks | 25 | 851.47 | 0.00 | 851.47 | 0.00 | Claude | 2026-08-09 | 2026-11-04 | https://www.fec.gov/data/committee/C00558825/?cycle=2026 | yes |
| C00614214 | BERGMANFORCONGRESS | campaign | Candidate’s campaign | REP | bergman | B001301 | Jack Bergman | 11 | 841.95 | 841.95 | 0.00 | 0.00 | ChatGPT | 2026-04-09 | 2026-11-09 | https://www.fec.gov/data/committee/C00614214/?cycle=2026 | yes |
| C00858688 | LICCARDO FOR CONGRESS | campaign | Candidate’s campaign | DEM | liccardo | L000607 | Sam T. Liccardo | 24 | 831.48 | 400.00 | 431.48 | 0.00 | ChatGPT and Claude | 2026-01-12 | 2026-10-19 | https://www.fec.gov/data/committee/C00858688/?cycle=2026 | yes |
| C00812495 | STATE + LOCAL ELECTION ALLIANCE | hybrid | Hybrid PAC |  |  |  |  | 1 | 821.50 | 0.00 | 821.50 | 0.00 | Claude | 2026-11-23 | 2026-11-23 | https://www.fec.gov/data/committee/C00812495/?cycle=2026 | yes |
| C00923714 | LOVE YOUR NEIGHBOR PAC | campaign | Candidate’s campaign | DEM |  |  |  | 8 | 800.00 | 0.00 | 800.00 | 0.00 | Claude | 2026-04-06 | 2026-11-06 | https://www.fec.gov/data/committee/C00923714/?cycle=2026 | yes |
| C00961771 | BROWARD DEMOCRATIC PARTY | party | Other party committee | DEM |  |  |  | 4 | 800.00 | 800.00 | 0.00 | 0.00 | ChatGPT | 2026-08-05 | 2026-11-04 | https://www.fec.gov/data/committee/C00961771/?cycle=2026 | yes |
| C00937441 | LEELA J GRAY FOR CONGRESS INC | campaign | Candidate’s campaign | DEM |  |  |  | 5 | 799.48 | 465.00 | 334.48 | 0.00 | ChatGPT and Claude | 2026-10-07 | 2026-11-03 | https://www.fec.gov/data/committee/C00937441/?cycle=2026 | yes |
| C00909994 | FIELD TEAM 6, INC. | super | Super PAC |  |  |  |  | 6 | 776.95 | 0.00 | 776.95 | 0.00 | Claude | 2026-09-02 | 2026-10-19 | https://www.fec.gov/data/committee/C00909994/?cycle=2026 | yes |
| C00588764 | COMER FOR CONGRESS | campaign | Candidate’s campaign | REP | comer | C001108 | James Comer | 1 | 763.20 | 0.00 | 763.20 | 0.00 | Claude | 2026-10-21 | 2026-10-21 | https://www.fec.gov/data/committee/C00588764/?cycle=2026 | yes |
| C00815290 | PAT RYAN FOR CONGRESS | campaign | Candidate’s campaign | DEM | ryan | R000579 | Patrick Ryan | 8 | 750.88 | 0.00 | 750.88 | 0.00 | Claude | 2026-08-25 | 2026-10-28 | https://www.fec.gov/data/committee/C00815290/?cycle=2026 | yes |
| C00540500 | CORY BOOKER FOR SENATE | campaign | Candidate’s campaign | DEM | booker | B001288 | Cory A. Booker | 3 | 750.00 | 0.00 | 750.00 | 0.00 | Claude | 2026-11-10 | 2026-11-10 | https://www.fec.gov/data/committee/C00540500/?cycle=2026 | yes |
| C00924639 | NAGEL FOR CONGRESS | campaign | Candidate’s campaign | REP |  |  |  | 8 | 747.29 | 747.29 | 0.00 | 0.00 | ChatGPT | 2026-08-24 | 2026-10-19 | https://www.fec.gov/data/committee/C00924639/?cycle=2026 | yes |
| C00929117 | JAMIE DAVIS FOR U.S. SENATE | campaign | Candidate’s campaign | DEM |  |  |  | 9 | 746.40 | 93.90 | 652.50 | 0.00 | ChatGPT and Claude | 2026-05-04 | 2026-10-06 | https://www.fec.gov/data/committee/C00929117/?cycle=2026 | yes |
| C00941476 | JAMIE JOYCE FOR CONGRESS | campaign | Candidate’s campaign | DEM |  |  |  | 7 | 710.00 | 0.00 | 710.00 | 0.00 | Claude | 2026-05-28 | 2026-10-29 | https://www.fec.gov/data/committee/C00941476/?cycle=2026 | yes |
| C00945980 | FRIESS FOR WYOMING | campaign | Candidate’s campaign | REP |  |  |  | 8 | 701.06 | 0.00 | 701.06 | 0.00 | Claude | 2026-06-22 | 2026-09-21 | https://www.fec.gov/data/committee/C00945980/?cycle=2026 | yes |
| C00907576 | CYRIL FOR CONGRESS | campaign | Candidate’s campaign | DEM |  |  |  | 9 | 700.59 | 700.59 | 0.00 | 0.00 | ChatGPT | 2026-02-11 | 2026-10-11 | https://www.fec.gov/data/committee/C00907576/?cycle=2026 | yes |
| C00895722 | DESMOND FOR CONGRESS | campaign | Candidate’s campaign | REP |  |  |  | 7 | 700.00 | 0.00 | 700.00 | 0.00 | Claude | 2026-03-20 | 2026-09-30 | https://www.fec.gov/data/committee/C00895722/?cycle=2026 | yes |
| C00898882 | BOB SMITH FOR CONGRESS | campaign | Candidate’s campaign | REP |  |  |  | 2 | 700.00 | 0.00 | 700.00 | 0.00 | Claude | 2026-10-26 | 2026-10-27 | https://www.fec.gov/data/committee/C00898882/?cycle=2026 | yes |
| C00922377 | DUNLAP FOR CONGRESS | campaign | Candidate’s campaign | DEM |  |  |  | 7 | 700.00 | 0.00 | 700.00 | 0.00 | Claude | 2026-04-24 | 2026-10-26 | https://www.fec.gov/data/committee/C00922377/?cycle=2026 | yes |
| C00896670 | MANNY RUTINEL FOR CONGRESS | campaign | Candidate’s campaign | DEM |  |  |  | 5 | 676.00 | 0.00 | 676.00 | 0.00 | Claude | 2026-10-05 | 2026-11-16 | https://www.fec.gov/data/committee/C00896670/?cycle=2026 | yes |
| C00808998 | DEMOCRACYFIRST PAC | hybrid | Hybrid PAC |  |  |  |  | 1 | 662.96 | 0.00 | 662.96 | 0.00 | Claude | 2026-10-21 | 2026-10-21 | https://www.fec.gov/data/committee/C00808998/?cycle=2026 | yes |
| C00556506 | TED LIEU FOR CONGRESS | campaign | Candidate’s campaign | DEM | lieu | L000582 | Ted Lieu | 5 | 655.55 | 405.57 | 249.98 | 0.00 | ChatGPT and Claude | 2025-07-01 | 2026-05-05 | https://www.fec.gov/data/committee/C00556506/?cycle=2026 | yes |
| C00963348 | PRAGMATIST NATIONAL COMMITTEE | other | Other PAC |  |  |  |  | 4 | 620.00 | 0.00 | 620.00 | 0.00 | Claude | 2026-10-08 | 2026-11-06 | https://www.fec.gov/data/committee/C00963348/?cycle=2026 | yes |
| C00710103 | NANCY MACE FOR CONGRESS | campaign | Candidate’s campaign | REP | mace | M000194 | Nancy Mace | 3 | 600.02 | 600.02 | 0.00 | 0.00 | ChatGPT | 2025-06-04 | 2025-07-31 | https://www.fec.gov/data/committee/C00710103/?cycle=2026 | yes |
| C00438713 | FRIENDS OF MARK WARNER | campaign | Candidate’s campaign | DEM | warner | W000805 | Mark R. Warner | 4 | 600.00 | 0.00 | 600.00 | 0.00 | Claude | 2026-07-14 | 2026-10-20 | https://www.fec.gov/data/committee/C00438713/?cycle=2026 | yes |
| C00917393 | BRISCOE CAIN FOR CONGRESS | campaign | Candidate’s campaign | REP |  |  |  | 2 | 600.00 | 0.00 | 0.00 | 600.00 | another tool | 2026-04-10 | 2026-05-11 | https://www.fec.gov/data/committee/C00917393/?cycle=2026 | yes |
| C00902700 | HEIDI HALL FOR CONGRESS | campaign | Candidate’s campaign | DEM |  |  |  | 2 | 579.96 | 0.00 | 579.96 | 0.00 | Claude | 2026-06-17 | 2026-11-23 | https://www.fec.gov/data/committee/C00902700/?cycle=2026 | yes |
| C00892737 | CONSTANTINO FOR CONGRESS, INC. | campaign | Candidate’s campaign | REP |  |  |  | 6 | 561.60 | 0.00 | 561.60 | 0.00 | Claude | 2026-06-25 | 2026-11-08 | https://www.fec.gov/data/committee/C00892737/?cycle=2026 | yes |
| C00851980 | FRIENDS OF DAVE MCCORMICK | campaign | Candidate’s campaign | REP | mccormick | M001243 | David McCormick | 24 | 560.00 | 160.00 | 160.00 | 240.00 | ChatGPT, Claude and another tool | 2026-02-12 | 2026-09-11 | https://www.fec.gov/data/committee/C00851980/?cycle=2026 | yes |
| C00895896 | ELIJAH MANLEY FOR CONGRESS | campaign | Candidate’s campaign | DEM |  |  |  | 11 | 560.00 | 560.00 | 0.00 | 0.00 | ChatGPT | 2025-08-19 | 2026-08-12 | https://www.fec.gov/data/committee/C00895896/?cycle=2026 | yes |
| C00255695 | LIBERTARIAN NATIONAL COMMITTEE, INC. | party | Other party committee | LIB |  |  |  | 4 | 536.74 | 536.74 | 0.00 | 0.00 | ChatGPT | 2026-05-04 | 2026-10-13 | https://www.fec.gov/data/committee/C00255695/?cycle=2026 | yes |
| C00822767 | RUDY FOR INDIANA | campaign | Candidate’s campaign | REP | yakym | Y000067 | Rudy Yakym III | 4 | 500.00 | 0.00 | 500.00 | 0.00 | Claude | 2026-06-23 | 2026-09-23 | https://www.fec.gov/data/committee/C00822767/?cycle=2026 | yes |
| C00847137 | ENGAGE Y'ALL PAC | hybrid | Hybrid PAC | DEM |  |  |  | 4 | 500.00 | 0.00 | 500.00 | 0.00 | Claude | 2026-07-24 | 2026-10-26 | https://www.fec.gov/data/committee/C00847137/?cycle=2026 | yes |
| C00909465 | INDIGO PAC | super | Super PAC |  |  |  |  | 5 | 486.86 | 0.00 | 486.86 | 0.00 | Claude | 2026-04-23 | 2026-07-27 | https://www.fec.gov/data/committee/C00909465/?cycle=2026 | yes |
| C00941674 | ETHAN AGARWAL FOR CONGRESS | campaign | Candidate’s campaign | DEM |  |  |  | 3 | 483.85 | 0.00 | 483.85 | 0.00 | Claude | 2026-03-15 | 2026-04-07 | https://www.fec.gov/data/committee/C00941674/?cycle=2026 | yes |
| C00901355 | OSBORN FOR SENATE | campaign | Candidate’s campaign | IND |  |  |  | 8 | 468.63 | 0.00 | 468.63 | 0.00 | Claude | 2026-11-20 | 2026-11-20 | https://www.fec.gov/data/committee/C00901355/?cycle=2026 | yes |
| C00636027 | TECH FOR CAMPAIGNS | hybrid | Hybrid PAC |  |  |  |  | 1 | 462.72 | 0.00 | 462.72 | 0.00 | Claude | 2026-10-08 | 2026-10-08 | https://www.fec.gov/data/committee/C00636027/?cycle=2026 | yes |
| C00784389 | IOWANS FOR ZACH NUNN | campaign | Candidate’s campaign | REP | nunn | N000193 | Zachary Nunn | 5 | 446.82 | 21.82 | 425.00 | 0.00 | ChatGPT and Claude | 2026-06-15 | 2026-10-15 | https://www.fec.gov/data/committee/C00784389/?cycle=2026 | yes |
| C00147512 | CONGRESSIONAL BLACK CAUCUS PAC | other | Other PAC |  |  |  |  | 5 | 445.20 | 0.00 | 445.20 | 0.00 | Claude | 2025-10-18 | 2026-10-07 | https://www.fec.gov/data/committee/C00147512/?cycle=2026 | yes |
| C00923623 | COMMITTEE TO ELECT KONSTANTINOS VOGIATZIS | campaign | Candidate’s campaign | DEM |  |  |  | 2 | 425.60 | 425.60 | 0.00 | 0.00 | ChatGPT | 2025-10-10 | 2025-11-09 | https://www.fec.gov/data/committee/C00923623/?cycle=2026 | yes |
| C00936468 | JOHN LICCIONE FOR PINELLAS | campaign | Candidate’s campaign | DEM |  |  |  | 19 | 417.82 | 0.00 | 417.82 | 0.00 | Claude | 2026-07-20 | 2026-08-19 | https://www.fec.gov/data/committee/C00936468/?cycle=2026 | yes |
| C00907238 | CARLEIGH BERIONT FOR CONGRESS | campaign | Candidate’s campaign | DEM |  |  |  | 4 | 400.00 | 0.00 | 400.00 | 0.00 | Claude | 2026-04-16 | 2026-08-17 | https://www.fec.gov/data/committee/C00907238/?cycle=2026 | yes |
| C00910059 | MARTY YOUNG FOR CONGRESS | campaign | Candidate’s campaign | REP |  |  |  | 4 | 400.00 | 0.00 | 400.00 | 0.00 | Claude | 2026-07-20 | 2026-10-18 | https://www.fec.gov/data/committee/C00910059/?cycle=2026 | yes |
| C00947424 | MEAD FOR WYOMING | campaign | Candidate’s campaign | REP |  |  |  | 2 | 400.00 | 400.00 | 0.00 | 0.00 | ChatGPT | 2026-07-12 | 2026-08-12 | https://www.fec.gov/data/committee/C00947424/?cycle=2026 | yes |
| C00484642 | SMP | super | Super PAC |  |  |  |  | 4 | 381.60 | 0.00 | 381.60 | 0.00 | Claude | 2026-07-22 | 2026-10-22 | https://www.fec.gov/data/committee/C00484642/?cycle=2026 | yes |
| C00668228 | NEVADANS FOR STEVEN HORSFORD | campaign | Candidate’s campaign | DEM | horsford | H001066 | Steven Horsford | 6 | 378.52 | 0.00 | 378.52 | 0.00 | Claude | 2026-08-18 | 2026-10-26 | https://www.fec.gov/data/committee/C00668228/?cycle=2026 | yes |
| C00904284 | EILEEN FOR COLORADO | campaign | Candidate’s campaign | DEM |  |  |  | 17 | 351.17 | 351.17 | 0.00 | 0.00 | ChatGPT | 2025-08-01 | 2026-10-20 | https://www.fec.gov/data/committee/C00904284/?cycle=2026 | yes |
| C00949198 | MICHAEL QUIRK FOR CONGRESS | campaign | Candidate’s campaign | NPA |  |  |  | 3 | 340.00 | 0.00 | 340.00 | 0.00 | Claude | 2026-10-13 | 2026-10-27 | https://www.fec.gov/data/committee/C00949198/?cycle=2026 | yes |
| C00699744 | TORRES FOR CONGRESS | campaign | Candidate’s campaign | DEM | torres-ny | T000486 | Ritchie Torres | 15 | 326.70 | 326.70 | 0.00 | 0.00 | ChatGPT | 2025-10-20 | 2026-10-14 | https://www.fec.gov/data/committee/C00699744/?cycle=2026 | yes |
| C00913566 | COOPER FOR NORTH CAROLINA | campaign | Candidate’s campaign | DEM |  |  |  | 3 | 322.76 | 0.00 | 322.76 | 0.00 | Claude | 2026-07-08 | 2026-10-02 | https://www.fec.gov/data/committee/C00913566/?cycle=2026 | yes |
| C00941575 | FLINT FOR MONTANA | campaign | Candidate’s campaign | REP |  |  |  | 1 | 318.00 | 0.00 | 0.00 | 318.00 | another tool | 2026-11-18 | 2026-11-18 | https://www.fec.gov/data/committee/C00941575/?cycle=2026 | yes |
| C00896548 | SHEEPDOG PAC | hybrid | Hybrid PAC |  |  |  |  | 1 | 303.84 | 0.00 | 0.00 | 303.84 | another tool | 2025-09-24 | 2025-09-24 | https://www.fec.gov/data/committee/C00896548/?cycle=2026 | yes |
| C00895763 | MOODY FOR FLORIDA | campaign | Candidate’s campaign | REP | moody | M001244 | Ashley Moody | 1 | 300.00 | 0.00 | 0.00 | 300.00 | another tool | 2026-10-02 | 2026-10-02 | https://www.fec.gov/data/committee/C00895763/?cycle=2026 | yes |
| C00955609 | TROY JACKSON FOR MAINE | campaign | Candidate’s campaign | DEM |  |  |  | 1 | 300.00 | 0.00 | 300.00 | 0.00 | Claude | 2026-10-22 | 2026-10-22 | https://www.fec.gov/data/committee/C00955609/?cycle=2026 | yes |
| C00494856 | LOIS FRANKEL FOR CONGRESS | campaign | Candidate’s campaign | DEM | frankel | F000462 | Lois Frankel | 14 | 296.70 | 296.70 | 0.00 | 0.00 | ChatGPT | 2025-10-02 | 2026-11-02 | https://www.fec.gov/data/committee/C00494856/?cycle=2026 | yes |
| C00864785 | IN THIS TOGETHER PAC | hybrid | Hybrid PAC |  |  |  |  | 2 | 294.24 | 0.00 | 294.24 | 0.00 | Claude | 2026-11-19 | 2026-11-20 | https://www.fec.gov/data/committee/C00864785/?cycle=2026 | yes |
| C00806174 | MARIE FOR CONGRESS | campaign | Candidate’s campaign | DEM | perez | G000600 | Marie Gluesenkamp Perez | 27 | 293.76 | 293.76 | 0.00 | 0.00 | ChatGPT | 2025-10-02 | 2026-11-03 | https://www.fec.gov/data/committee/C00806174/?cycle=2026 | yes |
| C00916841 | TIM CYWINSKI FOR CONGRESS | campaign | Candidate’s campaign | DEM |  |  |  | 1 | 280.02 | 0.00 | 280.02 | 0.00 | Claude | 2026-06-29 | 2026-06-29 | https://www.fec.gov/data/committee/C00916841/?cycle=2026 | yes |
| C00901918 | KEN PAXTON FOR SENATE | campaign | Candidate’s campaign | REP |  |  |  | 4 | 275.84 | 63.84 | 212.00 | 0.00 | ChatGPT and Claude | 2026-08-28 | 2026-10-28 | https://www.fec.gov/data/committee/C00901918/?cycle=2026 | yes |
| C00793760 | JOSH RILEY FOR CONGRESS | campaign | Candidate’s campaign | DEM | riley | R000622 | Josh Riley | 5 | 270.00 | 270.00 | 0.00 | 0.00 | ChatGPT | 2026-08-03 | 2026-10-28 | https://www.fec.gov/data/committee/C00793760/?cycle=2026 | yes |
| C00930305 | ALEXANDER HALE FOR CONGRESS | campaign | Candidate’s campaign | REP |  |  |  | 2 | 255.36 | 0.00 | 0.00 | 255.36 | another tool | 2026-09-09 | 2026-11-09 | https://www.fec.gov/data/committee/C00930305/?cycle=2026 | yes |
| C00918565 | LASHER FOR CONGRESS | campaign | Candidate’s campaign | DEM |  |  |  | 1 | 250.17 | 0.00 | 250.17 | 0.00 | Claude | 2026-11-15 | 2026-11-15 | https://www.fec.gov/data/committee/C00918565/?cycle=2026 | yes |
| C00839944 | VIN KRUTTIVENTI FOR CONGRESS | campaign | Candidate’s campaign | REP |  |  |  | 11 | 250.00 | 160.00 | 0.00 | 90.00 | ChatGPT and another tool | 2025-10-29 | 2026-07-02 | https://www.fec.gov/data/committee/C00839944/?cycle=2026 | yes |
| C00597013 | FLEMING FOR LOUISIANA, INC. | campaign | Candidate’s campaign | REP |  |  |  | 11 | 243.10 | 243.10 | 0.00 | 0.00 | ChatGPT | 2025-02-18 | 2026-06-24 | https://www.fec.gov/data/committee/C00597013/?cycle=2026 | yes |
| C00896019 | HUSTED FOR SENATE | campaign | Candidate’s campaign | REP | husted | H001104 | Jon Husted | 12 | 240.00 | 240.00 | 0.00 | 0.00 | ChatGPT | 2025-12-22 | 2026-11-23 | https://www.fec.gov/data/committee/C00896019/?cycle=2026 | yes |
| C00766659 | NOVEMBER COALITION | super | Super PAC |  |  |  |  | 10 | 230.00 | 140.00 | 0.00 | 90.00 | ChatGPT and another tool | 2025-06-13 | 2025-09-15 | https://www.fec.gov/data/committee/C00766659/?cycle=2026 | yes |
| C00843110 | LEADERS WE DESERVE | hybrid | Hybrid PAC |  |  |  |  | 11 | 227.20 | 227.20 | 0.00 | 0.00 | ChatGPT | 2025-06-04 | 2025-11-14 | https://www.fec.gov/data/committee/C00843110/?cycle=2026 | yes |
| C00894915 | ESTHER KIM VARET FOR CONGRESS | campaign | Candidate’s campaign | DEM |  |  |  | 5 | 220.00 | 180.00 | 40.00 | 0.00 | ChatGPT and Claude | 2026-01-20 | 2026-08-04 | https://www.fec.gov/data/committee/C00894915/?cycle=2026 | yes |
| C00936559 | ALEX VINDMAN FOR FLORIDA | campaign | Candidate’s campaign | DEM |  |  |  | 1 | 217.75 | 0.00 | 217.75 | 0.00 | Claude | 2026-09-15 | 2026-09-15 | https://www.fec.gov/data/committee/C00936559/?cycle=2026 | yes |
| C00786657 | FRY FOR CONGRESS | campaign | Candidate’s campaign | REP | fry | F000478 | Russell Fry | 2 | 216.00 | 216.00 | 0.00 | 0.00 | ChatGPT | 2026-09-30 | 2026-10-30 | https://www.fec.gov/data/committee/C00786657/?cycle=2026 | yes |
| C00432930 | FISCAL LEADERSHIP AND KNOWING ECONOMICS PAC | leadership | Leadership PAC |  |  |  |  | 1 | 214.90 | 0.00 | 214.90 | 0.00 | Claude | 2026-04-22 | 2026-04-22 | https://www.fec.gov/data/committee/C00432930/?cycle=2026 | yes |
| C00771113 | BACK THE BOLD | other | Other PAC |  |  |  |  | 1 | 213.20 | 0.00 | 213.20 | 0.00 | Claude | 2026-04-09 | 2026-04-09 | https://www.fec.gov/data/committee/C00771113/?cycle=2026 | yes |
| C00607416 | BRIAN FITZPATRICK FOR ALL OF US | campaign | Candidate’s campaign | REP | fitzpatrick | F000466 | Brian K. Fitzpatrick | 2 | 212.00 | 0.00 | 212.00 | 0.00 | Claude | 2026-08-20 | 2026-09-20 | https://www.fec.gov/data/committee/C00607416/?cycle=2026 | yes |
| C00634253 | MIKE LEVIN FOR CONGRESS | campaign | Candidate’s campaign | DEM | levin | L000593 | Mike Levin | 10 | 212.00 | 212.00 | 0.00 | 0.00 | ChatGPT | 2025-07-02 | 2026-10-05 | https://www.fec.gov/data/committee/C00634253/?cycle=2026 | yes |
| C00892752 | JUNTOS PAC | leadership | Leadership PAC |  |  |  |  | 1 | 212.00 | 0.00 | 212.00 | 0.00 | Claude | 2026-11-15 | 2026-11-15 | https://www.fec.gov/data/committee/C00892752/?cycle=2026 | yes |
| C00343871 | SCHIFF FOR SENATE | campaign | Candidate’s campaign | DEM | schiff | S001150 | Adam B. Schiff | 1 | 211.47 | 211.47 | 0.00 | 0.00 | ChatGPT | 2026-06-25 | 2026-06-25 | https://www.fec.gov/data/committee/C00343871/?cycle=2026 | yes |
| C00897439 | ANDRES CASTRO FOR CONGRESS | campaign | Candidate’s campaign | DEM |  |  |  | 3 | 210.00 | 210.00 | 0.00 | 0.00 | ChatGPT | 2025-06-12 | 2025-09-01 | https://www.fec.gov/data/committee/C00897439/?cycle=2026 | yes |
| C00903195 | ZATESLO FOR CONGRESS | campaign | Candidate’s campaign | DEM |  |  |  | 9 | 205.00 | 0.00 | 205.00 | 0.00 | Claude | 2025-09-22 | 2026-06-05 | https://www.fec.gov/data/committee/C00903195/?cycle=2026 | yes |
| C00930610 | MIKE THUROW FOR CONGRESS | campaign | Candidate’s campaign | IND |  |  |  | 2 | 200.00 | 0.00 | 200.00 | 0.00 | Claude | 2026-09-10 | 2026-10-13 | https://www.fec.gov/data/committee/C00930610/?cycle=2026 | yes |
| C00919985 | BOBBY PULIDO FOR TEXAS | campaign | Candidate’s campaign | DEM |  |  |  | 2 | 189.85 | 0.00 | 189.85 | 0.00 | Claude | 2026-10-26 | 2026-11-02 | https://www.fec.gov/data/committee/C00919985/?cycle=2026 | yes |
| C00908806 | BUILDING BLUE | hybrid | Hybrid PAC |  |  |  |  | 6 | 170.00 | 40.00 | 130.00 | 0.00 | ChatGPT and Claude | 2026-10-19 | 2026-11-23 | https://www.fec.gov/data/committee/C00908806/?cycle=2026 | yes |
| C00458000 | PROGRESSIVE CHANGE CAMPAIGN COMMITTEE | other | Other PAC |  |  |  |  | 2 | 169.60 | 148.40 | 21.20 | 0.00 | ChatGPT and Claude | 2026-09-17 | 2026-09-17 | https://www.fec.gov/data/committee/C00458000/?cycle=2026 | yes |
| C00629063 | THE MAJORITY RULES | other | Other PAC |  |  |  |  | 8 | 168.40 | 168.40 | 0.00 | 0.00 | ChatGPT | 2025-07-21 | 2026-11-23 | https://www.fec.gov/data/committee/C00629063/?cycle=2026 | yes |
| C00898742 | GEORGE MORAITIS FOR CONGRESS COMMITTEE | campaign | Candidate’s campaign | REP |  |  |  | 3 | 150.00 | 150.00 | 0.00 | 0.00 | ChatGPT | 2026-08-26 | 2026-10-26 | https://www.fec.gov/data/committee/C00898742/?cycle=2026 | yes |
| C00945535 | MIKE TER MAAT FOR VICE PRESIDENT | super | Super PAC |  |  |  |  | 1 | 150.00 | 150.00 | 0.00 | 0.00 | ChatGPT | 2026-11-06 | 2026-11-06 | https://www.fec.gov/data/committee/C00945535/?cycle=2026 | yes |
| C00947077 | PEOPLE'S COURAGE PAC | hybrid | Hybrid PAC | DEM |  |  |  | 2 | 150.00 | 150.00 | 0.00 | 0.00 | ChatGPT | 2026-10-15 | 2026-11-15 | https://www.fec.gov/data/committee/C00947077/?cycle=2026 | yes |
| C00308742 | SHERMAN FOR CONGRESS | campaign | Candidate’s campaign | DEM | sherman | S000344 | Brad Sherman | 7 | 140.00 | 140.00 | 0.00 | 0.00 | ChatGPT | 2026-04-07 | 2026-10-07 | https://www.fec.gov/data/committee/C00308742/?cycle=2026 | yes |
| C00926139 | JOHN DEATON FOR SENATE | campaign | Candidate’s campaign | REP |  |  |  | 7 | 136.00 | 8.50 | 127.50 | 0.00 | ChatGPT and Claude | 2026-04-11 | 2026-10-14 | https://www.fec.gov/data/committee/C00926139/?cycle=2026 | yes |
| C00719971 | SENATE EAGLE PAC | leadership | Leadership PAC |  |  |  |  | 6 | 131.70 | 131.70 | 0.00 | 0.00 | ChatGPT | 2025-06-13 | 2025-11-13 | https://www.fec.gov/data/committee/C00719971/?cycle=2026 | yes |
| C00939579 | HELMER FOR CONGRESS | campaign | Candidate’s campaign | DEM |  |  |  | 1 | 125.00 | 0.00 | 125.00 | 0.00 | Claude | 2026-04-27 | 2026-04-27 | https://www.fec.gov/data/committee/C00939579/?cycle=2026 | yes |
| C00739581 | THE BILLY PREMPEH FOR CONGRESS COMMITTEE | campaign | Candidate’s campaign | REP |  |  |  | 5 | 106.55 | 106.55 | 0.00 | 0.00 | ChatGPT | 2025-04-17 | 2025-12-17 | https://www.fec.gov/data/committee/C00739581/?cycle=2026 | yes |
| C00801431 | ADAM GRAY FOR CONGRESS | campaign | Candidate’s campaign | DEM | gray | G000605 | Adam Gray | 5 | 100.00 | 100.00 | 0.00 | 0.00 | ChatGPT | 2026-07-06 | 2026-10-21 | https://www.fec.gov/data/committee/C00801431/?cycle=2026 | yes |
| C00912311 | CONROY FOR CONGRESS | campaign | Candidate’s campaign | REP |  |  |  | 1 | 100.00 | 0.00 | 100.00 | 0.00 | Claude | 2026-10-15 | 2026-10-15 | https://www.fec.gov/data/committee/C00912311/?cycle=2026 | yes |
| C00935114 | GALLAGHER FOR CONGRESS | campaign | Candidate’s campaign | REP | gallagher | G000607 | James Gallagher | 5 | 99.99 | 99.99 | 0.00 | 0.00 | ChatGPT | 2026-02-06 | 2026-06-22 | https://www.fec.gov/data/committee/C00935114/?cycle=2026 | yes |
| C00910836 | MACALLISTER FOR CONGRESS | campaign | Candidate’s campaign | REP |  |  |  | 1 | 95.63 | 95.63 | 0.00 | 0.00 | ChatGPT | 2025-12-12 | 2025-12-12 | https://www.fec.gov/data/committee/C00910836/?cycle=2026 | yes |
| C00509729 | THOMAS MASSIE FOR CONGRESS | campaign | Candidate’s campaign | REP | massie | M001184 | Thomas Massie | 3 | 90.00 | 0.00 | 0.00 | 90.00 | another tool | 2026-01-12 | 2026-03-11 | https://www.fec.gov/data/committee/C00509729/?cycle=2026 | yes |
| C00692319 | VPP | hybrid | Hybrid PAC |  |  |  |  | 4 | 88.32 | 88.32 | 0.00 | 0.00 | ChatGPT | 2025-10-31 | 2026-11-02 | https://www.fec.gov/data/committee/C00692319/?cycle=2026 | yes |
| C00371302 | TEXANS FOR HENRY CUELLAR CONGRESSIONAL CAMPAIGN | campaign | Candidate’s campaign | DEM | cuellar | C001063 | Henry Cuellar | 4 | 85.12 | 85.12 | 0.00 | 0.00 | ChatGPT | 2026-07-28 | 2026-10-28 | https://www.fec.gov/data/committee/C00371302/?cycle=2026 | yes |
| C00903427 | SCOTT FOR US SENATE | campaign | Candidate’s campaign | REP |  |  |  | 1 | 80.35 | 80.35 | 0.00 | 0.00 | ChatGPT | 2026-03-18 | 2026-03-18 | https://www.fec.gov/data/committee/C00903427/?cycle=2026 | yes |
| C00629659 | JIMMY GOMEZ FOR CONGRESS | campaign | Candidate’s campaign | DEM | gomez | G000585 | Jimmy Gomez | 4 | 80.00 | 80.00 | 0.00 | 0.00 | ChatGPT | 2026-07-20 | 2026-10-07 | https://www.fec.gov/data/committee/C00629659/?cycle=2026 | yes |
| C00942458 | THE GALLAGHER COMMITTEE | campaign | Candidate’s campaign | REP | gallagher | G000607 | James Gallagher | 4 | 80.00 | 80.00 | 0.00 | 0.00 | ChatGPT | 2026-08-17 | 2026-10-30 | https://www.fec.gov/data/committee/C00942458/?cycle=2026 | yes |
| C00938837 | GREGORY BURGESS FOR CONGRESS | campaign | Candidate’s campaign | NNE |  |  |  | 5 | 75.00 | 0.00 | 0.00 | 75.00 | another tool | 2026-04-11 | 2026-04-14 | https://www.fec.gov/data/committee/C00938837/?cycle=2026 | yes |
| C00457556 | QUIGLEY FOR CONGRESS | campaign | Candidate’s campaign | DEM | quigley | Q000023 | Mike Quigley | 3 | 66.60 | 66.60 | 0.00 | 0.00 | ChatGPT | 2025-07-21 | 2025-09-22 | https://www.fec.gov/data/committee/C00457556/?cycle=2026 | yes |
| C00791780 | SUMMER LEE FOR CONGRESS | campaign | Candidate’s campaign | DEM | lee-pa | L000602 | Summer L. Lee | 3 | 64.20 | 64.20 | 0.00 | 0.00 | ChatGPT | 2026-07-20 | 2026-09-21 | https://www.fec.gov/data/committee/C00791780/?cycle=2026 | yes |
| C00571174 | SERVE AMERICA PAC | leadership | Leadership PAC |  |  |  |  | 3 | 63.75 | 0.00 | 63.75 | 0.00 | Claude | 2025-04-22 | 2025-06-20 | https://www.fec.gov/data/committee/C00571174/?cycle=2026 | yes |
| C00900795 | AMERICA FIRST MOBILIZATION PAC | hybrid | Hybrid PAC |  |  |  |  | 1 | 63.75 | 63.75 | 0.00 | 0.00 | ChatGPT | 2025-12-01 | 2025-12-01 | https://www.fec.gov/data/committee/C00900795/?cycle=2026 | yes |
| C00901694 | JULIAN FOR U.S. SENATE | campaign | Candidate’s campaign | DEM |  |  |  | 3 | 63.72 | 63.72 | 0.00 | 0.00 | ChatGPT | 2026-07-02 | 2026-09-02 | https://www.fec.gov/data/committee/C00901694/?cycle=2026 | yes |
| C00136457 | NEW HAMPSHIRE REPUBLICAN STATE COMMITTEE | party | Other party committee | REP |  |  |  | 3 | 60.00 | 0.00 | 60.00 | 0.00 | Claude | 2026-10-03 | 2026-10-13 | https://www.fec.gov/data/committee/C00136457/?cycle=2026 | yes |
| C00841288 | JENN TRAN FOR CONGRESS | campaign | Candidate’s campaign | DEM |  |  |  | 1 | 60.00 | 60.00 | 0.00 | 0.00 | ChatGPT | 2025-01-24 | 2025-01-24 | https://www.fec.gov/data/committee/C00841288/?cycle=2026 | yes |
| C00893172 | THE BLUE ANCHOR PROJECT | super | Super PAC |  |  |  |  | 1 | 50.00 | 50.00 | 0.00 | 0.00 | ChatGPT | 2026-07-01 | 2026-07-01 | https://www.fec.gov/data/committee/C00893172/?cycle=2026 | yes |
| C00905208 | BARRAN FOR CONGRESS | campaign | Candidate’s campaign | REP |  |  |  | 2 | 43.28 | 43.28 | 0.00 | 0.00 | ChatGPT | 2026-06-30 | 2026-07-31 | https://www.fec.gov/data/committee/C00905208/?cycle=2026 | yes |
| C00694778 | NICOLE FOR NEW YORK | campaign | Candidate’s campaign | REP | malliotakis | M000317 | Nicole Malliotakis | 2 | 42.40 | 42.40 | 0.00 | 0.00 | ChatGPT | 2026-08-15 | 2026-09-15 | https://www.fec.gov/data/committee/C00694778/?cycle=2026 | yes |
| C00446815 | MCCLINTOCK FOR CONGRESS | campaign | Candidate’s campaign | REP | mcclintock | M001177 | Tom McClintock | 2 | 40.00 | 40.00 | 0.00 | 0.00 | ChatGPT | 2026-10-06 | 2026-11-01 | https://www.fec.gov/data/committee/C00446815/?cycle=2026 | yes |
| C00907626 | LARRY THOMPSON FOR CONGRESS | campaign | Candidate’s campaign | REP |  |  |  | 4 | 40.00 | 0.00 | 0.00 | 40.00 | another tool | 2025-01-20 | 2025-04-20 | https://www.fec.gov/data/committee/C00907626/?cycle=2026 | yes |
| C00940452 | MARIE HURABIELL FOR CONGRESS | campaign | Candidate’s campaign | DEM |  |  |  | 3 | 29.99 | 0.00 | 0.00 | 29.99 | another tool | 2026-05-28 | 2026-07-03 | https://www.fec.gov/data/committee/C00940452/?cycle=2026 | yes |
| C00904227 | CHRISTIAN MAXWELL FOR CONGRESS | campaign | Candidate’s campaign | REP |  |  |  | 1 | 23.00 | 23.00 | 0.00 | 0.00 | ChatGPT | 2026-07-07 | 2026-07-07 | https://www.fec.gov/data/committee/C00904227/?cycle=2026 | yes |
| C00906511 | KSHAMA FOR CONGRESS | campaign | Candidate’s campaign | IND |  |  |  | 1 | 22.06 | 22.06 | 0.00 | 0.00 | ChatGPT | 2026-01-05 | 2026-01-05 | https://www.fec.gov/data/committee/C00906511/?cycle=2026 | yes |
| C00954974 | BARRY MOORE FOR SENATE | campaign | Candidate’s campaign | REP | moore | M001212 | Barry Moore | 1 | 21.60 | 21.60 | 0.00 | 0.00 | ChatGPT | 2026-10-29 | 2026-10-29 | https://www.fec.gov/data/committee/C00954974/?cycle=2026 | yes |
| C00794404 | CRIMSON GOES BLUE, INC. | hybrid | Hybrid PAC |  |  |  |  | 1 | 21.25 | 21.25 | 0.00 | 0.00 | ChatGPT | 2026-10-29 | 2026-10-29 | https://www.fec.gov/data/committee/C00794404/?cycle=2026 | yes |
| C00852574 | WENDELIN FOR CONGRESS | campaign | Candidate’s campaign | DEM |  |  |  | 1 | 21.20 | 21.20 | 0.00 | 0.00 | ChatGPT | 2026-05-14 | 2026-05-14 | https://www.fec.gov/data/committee/C00852574/?cycle=2026 | yes |
| C00250399 | AUTOMOTIVE FREE INTERNATIONAL TRADE PAC | hybrid | Hybrid PAC |  |  |  |  | 1 | 20.00 | 0.00 | 20.00 | 0.00 | Claude | 2026-07-21 | 2026-07-21 | https://www.fec.gov/data/committee/C00250399/?cycle=2026 | yes |
| C00695981 | HOUSE CONSERVATIVES | hybrid | Hybrid PAC |  |  |  |  | 1 | 20.00 | 20.00 | 0.00 | 0.00 | ChatGPT | 2026-11-05 | 2026-11-05 | https://www.fec.gov/data/committee/C00695981/?cycle=2026 | yes |
| C00718627 | TEAM HAGERTY | campaign | Candidate’s campaign | REP | hagerty | H000601 | Bill Hagerty | 1 | 20.00 | 20.00 | 0.00 | 0.00 | ChatGPT | 2026-09-28 | 2026-09-28 | https://www.fec.gov/data/committee/C00718627/?cycle=2026 | yes |
| C00754242 | THEY SEE BLUE | hybrid | Hybrid PAC |  |  |  |  | 1 | 20.00 | 20.00 | 0.00 | 0.00 | ChatGPT | 2025-12-24 | 2025-12-24 | https://www.fec.gov/data/committee/C00754242/?cycle=2026 | yes |
| C00911800 | HASSAN FOR MICHIGAN | campaign | Candidate’s campaign | REP |  |  |  | 1 | 20.00 | 20.00 | 0.00 | 0.00 | ChatGPT | 2026-07-29 | 2026-07-29 | https://www.fec.gov/data/committee/C00911800/?cycle=2026 | yes |
| C00921817 | MORGAN MURPHY FOR ALABAMA | campaign | Candidate’s campaign | REP |  |  |  | 1 | 20.00 | 0.00 | 20.00 | 0.00 | Claude | 2026-03-31 | 2026-03-31 | https://www.fec.gov/data/committee/C00921817/?cycle=2026 | yes |
| C00941468 | TRICIA FOR CONGRESS, INC. | campaign | Candidate’s campaign | REP |  |  |  | 1 | 20.00 | 0.00 | 20.00 | 0.00 | Claude | 2026-06-24 | 2026-06-24 | https://www.fec.gov/data/committee/C00941468/?cycle=2026 | yes |
| C00832469 | BUILDING A NATIONAL KNOWLEDGEABLE SECURITY PAC | leadership | Leadership PAC |  |  |  |  | 1 | -124.02 | -124.02 | 0.00 | 0.00 |  | 2026-09-23 | 2026-09-23 | https://www.fec.gov/data/committee/C00832469/?cycle=2026 | no |
