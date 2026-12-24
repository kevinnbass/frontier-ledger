# AI committees’ spending on candidates who did not take the seat

Table `ai-spending-not-elected` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One candidate a listed AI committee spent for or against in 2026 who did not win the seat.

Note: The same spending lines as ai-committee-money-by-race. Winners stand in ai-spending-new-congress.

- Rows: 21
- CSV: [ai-spending-not-elected.csv](ai-spending-not-elected.csv)
- Key: `race`, `candidate_id`
- Shown on the site at: `#/analysis/ai-committees-and-the-new-congress`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| race,candidate_id | ai-committee-money-by-race | race,candidate_id | 21 | 0 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| race | id | Office, state and House district, such as H-NY-12. |
| candidate_id | id | FEC candidate ID. |
| candidate | string | Name on the FEC candidate list. |
| race_name | string | State and office in words, with the district number for the House. |
| party | string | Democrat, Republican or independent. |
| in_congress_before | string | yes when the person was on the list of members of Congress of January 3, 2025 or of November 26, 2026. |
| result | string | How it ended for the candidate, from official pages: lost the primary, the runoff or in November, or died before the election. |
| lost | string | yes when the candidate lost an election for the seat. no for Senator Lindsey Graham, who won the nomination and died in July 2026. |
| backed | string | yes when a listed AI committee spent for the candidate. |
| for_usd | usd | Independent spending for the candidate by the listed AI committees. |
| for_november_usd | usd | The part of for_usd coded for the general election of November 3, 2026. |
| for_by | string | Committees that spent for the candidate, with dollars. |
| against_usd | usd | Independent spending against the candidate by the listed AI committees. |
| against_by | string | Committees that spent against the candidate, with dollars. |
| first_spending | date | First day of the committees’ spending on the candidate. |
| last_spending | date | Last day of the committees’ spending on the candidate. |
| winner | string | Member of the new Congress who has the seat. |
| winner_id | id | FEC candidate ID of that member. |
| result_urls | list | Official pages the result was read from. A vertical bar separates values. |
| candidate_url | url | The candidate’s page at the Federal Election Commission. |

## Rows

All 21 rows.

| race | candidate_id | candidate | race_name | party | in_congress_before | result | lost | backed | for_usd | for_november_usd | for_by | against_usd | against_by | first_spending | last_spending | winner | winner_id | result_urls | candidate_url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| H-NY-12 | H6NY12214 | BORES, ALEXANDER | New York House, district 12 | Democrat | no | Lost the primary | yes | yes | 15319023.18 | 0.00 | Jobs and Democracy PAC $15,034,048.24; Guardrails Alliance $284,974.94 | 8155897.68 | Think Big $8,155,897.68 | 2025-12-10 | 2026-06-23 | Micah Lasher | H6NY12172 | https://vote.nyc/sites/default/files/pdf/election_results/2026/20260623Primary%20Election/01101600012New%20York%20Democratic%20Representative%20in%20Congress%2012th%20Congressional%20District%20Recap.csv | https://www.fec.gov/data/candidate/H6NY12214/?cycle=2026 |
| S-SC | S6SC04437 | GRAHAM, DARLINE | South Carolina Senate | Republican | yes | Lost in November | yes | yes | 4801987.33 | 4111167.45 | Building the Future $2,510,605.56; American Mission $2,291,381.77 | 0.00 |  | 2026-08-15 | 2026-10-29 | Annie Andrews | S6SC04239 | https://results.enr.clarityelections.com/SC/127300/386661/json/en/summary.json | https://www.fec.gov/data/candidate/S6SC04437/?cycle=2026 |
| H-CA-11 | H6CA11268 | CHAN, CONNIE | California House, district 11 | Democrat | no | Lost in November | yes | no | 0.00 | 0.00 |  | 1788877.34 | Abundant Future $1,788,877.34 | 2026-08-28 | 2026-10-31 | Scott Wiener | H8CA11116 | https://api.sos.ca.gov/returns/us-rep/district/11\|https://elections.cdn.sos.ca.gov/sov/2026-primary/sov/76-us-rep.pdf | https://www.fec.gov/data/candidate/H6CA11268/?cycle=2026 |
| H-TX-35 | H6TX35087 | DE LA CRUZ, CARLOS JR. | Texas House, district 35 | Republican | no | Lost in November | yes | yes | 1492321.36 | 0.00 | Defending Our Values PAC $1,492,321.36 | 0.00 |  | 2026-02-19 | 2026-05-20 | Johnny C. Garcia | H6TX35095 | https://www.sos.texas.gov/sites/default/files/form-library/documents/county-by-county-canvass-report-nov-3-2026-general-elec.pdf\|https://www.bexar.org/DocumentCenter/View/54014/March-3-2026-Primary-Results-PDF | https://www.fec.gov/data/candidate/H6TX35087/?cycle=2026 |
| H-IL-2 | H6IL02124 | JACKSON, JESSE L. JR | Illinois House, district 2 | Democrat | no | Lost the primary | yes | yes | 1430037.38 | 0.00 | Think Big $1,430,037.38 | 0.00 |  | 2026-02-13 | 2026-03-11 | Donna Black Miller | H6IL02355 | https://www.elections.il.gov/ElectionOperations/ElectionVoteTotals.aspx?ID=Z2J%2fvYpKX8w%3d&OfficeType=LpWf6lpbWOfBN3kEuxRi3A%3d%3d | https://www.fec.gov/data/candidate/H6IL02124/?cycle=2026 |
| H-AZ-1 | H6AZ05190 | FEELY, THOMAS JAMES | Arizona House, district 1 | Republican | no | Lost in November | yes | yes | 616449.44 | 0.00 | American Mission $616,449.44 | 775000.00 | Guardrails Alliance $775,000 | 2026-06-25 | 2026-10-21 | Amish Shah | H4AZ01194 | https://web.archive.org/web/20261222015234id_/https://apps.azsos.gov/election/2026/canvass/Maricopa/11-03-2026-1%20Final%20Official%20Summary%20Report.pdf | https://www.fec.gov/data/candidate/H6AZ05190/?cycle=2026 |
| H-MT-1 | H6MT01152 | FLINT, AARON | Montana House, district 1 | Republican | no | Lost in November | yes | yes | 590427.52 | 0.00 | American Mission $590,427.52 | 793420.02 | Guardrails Alliance $793,420.02 | 2026-05-04 | 2026-10-21 | Sam Forstag | H6MT01137 | https://electionresults.mt.gov/resultsSW.aspx?type=FED&map=CTY | https://www.fec.gov/data/candidate/H6MT01152/?cycle=2026 |
| H-NC-1 | H4NC01137 | BUCKHOUT, LAURIE | North Carolina House, district 1 | Republican | no | Lost in November | yes | yes | 509067.22 | 0.00 | American Mission $509,067.22 | 612000.00 | Guardrails Alliance $612,000 | 2026-02-12 | 2026-10-21 | Donald G. Davis | H2NC02287 | https://s3.amazonaws.com/dl.ncsbe.gov/ENRS/2026_11_03/results_pct_20261103.zip\|https://s3.amazonaws.com/dl.ncsbe.gov/ENRS/2026_03_03/results_pct_20260303.zip | https://www.fec.gov/data/candidate/H4NC01137/?cycle=2026 |
| H-CO-8 | H6CO08047 | BIRD, SHANNON KATHLEEN | Colorado House, district 8 | Democrat | no | Lost the primary | yes | no | 0.00 | 0.00 |  | 1000000.00 | Latino Victory Fund $1,000,000 | 2026-06-09 | 2026-06-16 | Manny Rutinel | H6CO08013 | https://results.enr.clarityelections.com/CO/126592/377440/json/en/summary.json | https://www.fec.gov/data/candidate/H6CO08047/?cycle=2026 |
| H-AL-2 | H6AL01086 | MARQUES, RHETT | Alabama House, district 2 | Republican | no | Lost in November | yes | yes | 959908.28 | 0.00 | Defending Our Values PAC $959,908.28 | 0.00 |  | 2026-07-21 | 2026-08-05 | Shomari Figures | H4AL02170 | https://www2.alabamavotes.gov/electionNight/statewideResultsByContest.aspx?ecode=1001305 | https://www.fec.gov/data/candidate/H6AL01086/?cycle=2026 |
| H-TX-9 | H6TX09140 | MEALER, ALEXANDRA | Texas House, district 9 | Republican | no | Lost in November | yes | yes | 904612.11 | 258287.00 | Defending Our Values PAC $904,612.11 | 0.00 |  | 2026-02-18 | 2026-10-23 | Leticia Gutierrez | H6TX09231 | https://www.sos.texas.gov/sites/default/files/form-library/documents/county-by-county-canvass-report-nov-3-2026-general-elec.pdf | https://www.fec.gov/data/candidate/H6TX09140/?cycle=2026 |
| H-CA-11 | H6CA11219 | CHAKRABARTI, SAIKAT | California House, district 11 | Democrat | no | Lost the primary | yes | no | 0.00 | 0.00 |  | 887511.74 | Abundant Future $887,511.74 | 2026-03-18 | 2026-05-27 | Scott Wiener | H8CA11116 | https://elections.cdn.sos.ca.gov/sov/2026-primary/sov/76-us-rep.pdf | https://www.fec.gov/data/candidate/H6CA11219/?cycle=2026 |
| H-FL-25 | H6FL23188 | SINGER, SCOTT M. | Florida House, district 25 | Republican | no | Lost in November | yes | yes | 857425.53 | 0.00 | Defending Our Values PAC $857,425.53 | 0.00 |  | 2026-07-22 | 2026-08-08 | Jared Moskowitz | H2FL22171 | https://dos.elections.myflorida.com/candidates/CanList.asp?elecid=20261103-GEN\|https://results.elections.myflorida.com/SummaryRpt.asp?ElectionDate=8/18/2026&Race=FED&DATAMODE= | https://www.fec.gov/data/candidate/H6FL23188/?cycle=2026 |
| H-FL-25 | H2FL21108 | FRANZESE, DANIEL JOHN | Florida House, district 25 | Republican | no | Lost the primary | yes | no | 0.00 | 0.00 |  | 740264.91 | Defending Our Values PAC $740,264.91 | 2026-07-25 | 2026-08-05 | Jared Moskowitz | H2FL22171 | https://dos.elections.myflorida.com/candidates/CanList.asp?elecid=20261103-GEN\|https://results.elections.myflorida.com/SummaryRpt.asp?ElectionDate=8/18/2026&Race=FED&DATAMODE= | https://www.fec.gov/data/candidate/H2FL21108/?cycle=2026 |
| H-NY-13 | H2NY13096 | ESPAILLAT, ADRIANO | New York House, district 13 | Democrat | yes | Lost the primary | yes | yes | 733550.00 | 0.00 | Latino Victory Fund $733,550 | 0.00 |  | 2026-05-12 | 2026-06-20 | Darializa Avila Chevalier | H6NY13279 | https://vote.nyc/sites/default/files/pdf/election_results/2026/20260623Primary%20Election/01101600013New%20York%20Democratic%20Representative%20in%20Congress%2013th%20Congressional%20District%20Recap.csv\|https://vote.nyc/sites/default/files/pdf/election_results/2026/20260623Primary%20Election/01201600013Bronx%20Democratic%20Representative%20in%20Congress%2013th%20Congressional%20District%20Recap.csv | https://www.fec.gov/data/candidate/H2NY13096/?cycle=2026 |
| H-CA-34 | H8CA34266 | GOMEZ, JIMMY | California House, district 34 | Democrat | yes | Lost in November | yes | no | 0.00 | 0.00 |  | 718000.00 | Guardrails Alliance $718,000 | 2026-10-07 | 2026-10-21 | Angela Gonzales-Torres | H6CA34286 | https://api.sos.ca.gov/returns/us-rep/district/34\|https://elections.cdn.sos.ca.gov/sov/2026-primary/sov/76-us-rep.pdf | https://www.fec.gov/data/candidate/H8CA34266/?cycle=2026 |
| H-CO-8 | H4CO08034 | EVANS, TIMOTHY GABRIEL JOSEPH | Colorado House, district 8 | Republican | yes | Lost in November | yes | no | 0.00 | 0.00 |  | 599445.00 | Jobs and Democracy PAC $599,445 | 2026-10-21 | 2026-10-21 | Manny Rutinel | H6CO08013 | https://results.enr.clarityelections.com/CO/127407/387525/json/en/summary.json\|https://results.enr.clarityelections.com/CO/126592/377440/json/en/summary.json | https://www.fec.gov/data/candidate/H4CO08034/?cycle=2026 |
| S-MS | S8MS00261 | HYDE-SMITH, CINDY | Mississippi Senate | Republican | yes | Lost in November | yes | yes | 494527.61 | 494527.61 | American Mission $494,527.61 | 0.00 |  | 2026-09-17 | 2026-09-17 | Scott Colom | S6MS00133 | https://www.sos.ms.gov/Content/documents/Elections/results/Statewide%20Recapitulation%20Report2026.pdf | https://www.fec.gov/data/candidate/S8MS00261/?cycle=2026 |
| S-SC | S0SC00149 | GRAHAM, LINDSEY O. | South Carolina Senate | Republican | yes | Died before the election | no | yes | 374286.86 | 0.00 | American Mission $374,286.86 | 0.00 |  | 2026-06-02 | 2026-06-02 | Annie Andrews | S6SC04239 | https://www.governor.sc.gov/news/2026-07/gov-mcmaster-appoints-darline-graham-us-senate | https://www.fec.gov/data/candidate/S0SC00149/?cycle=2026 |
| S-OH | S6OH00304 | HUSTED, JON | Ohio Senate | Republican | yes | Lost in November | yes | no | 0.00 | 0.00 |  | 115000.00 | Guardrails Alliance $115,000 | 2026-10-28 | 2026-10-28 | Sherrod Brown | S6OH00163 | https://www.starkcountyohio.gov/Board%20of%20Elections/Election%20Results/2026/General/ElectionSummaryReportRPT_Official.pdf\|https://www.dailypress.senate.gov/2027-senators-elect/ | https://www.fec.gov/data/candidate/S6OH00304/?cycle=2026 |
| H-TX-9 | H6TX09124 | CAIN, BRISCOE ROWELL III | Texas House, district 9 | Republican | no | Lost the runoff | yes | no | 0.00 | 0.00 |  | 98042.01 | Defending Our Values PAC $98,042.01 | 2026-05-06 | 2026-05-21 | Leticia Gutierrez | H6TX09231 | https://www.harrisvotes.com/Election-Results/Archives | https://www.fec.gov/data/candidate/H6TX09124/?cycle=2026 |
