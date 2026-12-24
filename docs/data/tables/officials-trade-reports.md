# Officials’ disclosure reports

Table `officials-trade-reports` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One disclosure report of these officials in the ethics office’s public index.

Note: Reports marked no are given out only on request and were not read.

- Rows: 137
- CSV: [officials-trade-reports.csv](officials-trade-reports.csv)
- Key: `report_key`
- Shown on the site at: `#/analysis/officials-ai-stock-reports`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| official_key | officials-ai-trades-by-official | official_key | 137 | 0 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| report_key | id | First six characters of the report’s number, or a key for a report open only on request. |
| official_key | id | Short key of the official. |
| official | string | Name of the official. |
| kind | string | Trade report is OGE Form 278-T. Annual report also covers new entrant and final reports. |
| posted | date | Day on which the public index added the report. |
| open | string | Yes if the report opens on the site. No if it is given out only on request. |
| signed | date | Day the official signed it. Blank if not open. |
| trades | integer | Trades counted from this report. A trade already in an earlier report is not counted again, nor is a line marked as not counted. Blank if not open. |
| late_fee_note | string | Yes if the reviewing officials wrote on the first page that the filer paid late fees. On the president’s annual report the words are “The filer paid late filing fees related to transactions not previously reported on 278-Ts.” They do not say which trades. Blank if not open. |
| report_url | url | The report, or the ethics office’s request form. |

## Rows

All 137 rows.

| report_key | official_key | official | kind | posted | open | signed | trades | late_fee_note | report_url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 024D87 | trump | Donald J. Trump | trade report | 2025-08-19 | yes | 2025-08-12 | 0 | no | https://extapps2.oge.gov/201/Presiden.nsf/PAS+Index/024D876AAE518C5085258CEB006E7E2E/$FILE/Donald-J-Trump-08.12.2025-278T(2)%20AMENDED.pdf |
| 5315A0 | trump | Donald J. Trump | trade report | 2025-08-19 | yes | 2025-08-12 | 0 | no | https://extapps2.oge.gov/201/Presiden.nsf/PAS+Index/5315A095A2EE1B9185258CEB006E7E36/$FILE/Donald-J-Trump-08.12.2025-278T(3).pdf |
| E9C024 | trump | Donald J. Trump | trade report | 2025-08-19 | yes | 2025-08-12 | 2 | yes | https://extapps2.oge.gov/201/Presiden.nsf/PAS+Index/E9C024E25C9E4B2085258CEB006E7E23/$FILE/Donald-J-Trump-08.12.2025-278T.pdf |
| 322B8A | trump | Donald J. Trump | trade report | 2025-09-06 | yes | 2025-09-03 | 0 | no | https://extapps2.oge.gov/201/Presiden.nsf/PAS+Index/322B8A28DB21CC9285258CFD002C0D0B/$FILE/Donald%20J.%20Trump%209.3.25%20278-T.pdf |
| 183538 | trump | Donald J. Trump | trade report | 2025-11-15 | yes | 2025-10-20 | 1 | no | https://extapps2.oge.gov/201/Presiden.nsf/PAS+Index/18353894FE440B3685258D430031A337/$FILE/Donald%20J.%20Trump%2010.20.2025%20278-T%20(2).pdf |
| 2C8962 | trump | Donald J. Trump | trade report | 2025-11-15 | yes | 2025-10-20 | 0 | no | https://extapps2.oge.gov/201/Presiden.nsf/PAS+Index/2C89623DC721F62585258D430031A32A/$FILE/Donald%20J.%20Trump%2010.20.2025%20278-T.pdf |
| AA799A | trump | Donald J. Trump | trade report | 2025-11-15 | yes | 2025-10-17 | 4 | no | https://extapps2.oge.gov/201/Presiden.nsf/PAS+Index/AA799A2729B4D1BE85258D430031A320/$FILE/Donald%20J.%20Trump%2010.17.2025%20278-T.pdf |
| 903A21 | trump | Donald J. Trump | trade report | 2025-11-22 | yes | 2025-11-14 | 0 | no | https://extapps2.oge.gov/201/Presiden.nsf/PAS+Index/903A217DC18563EC85258D4A0031B044/$FILE/Donald%20J.%20Trump%2011.14.2025%20278-T.pdf |
| 87BFE5 | trump | Donald J. Trump | trade report | 2025-12-20 | yes | 2025-12-18 | 5 | no | https://extapps2.oge.gov/201/Presiden.nsf/PAS+Index/87BFE542A2751E0285258D6600346FCD/$FILE/Donald%20J.%20Trump%2012.18.2025%20278-T.pdf |
| 268353 | trump | Donald J. Trump | trade report | 2026-01-16 | yes | 2026-01-14 | 4 | no | https://extapps2.oge.gov/201/Presiden.nsf/PAS+Index/268353939B7DACB585258D81003471B1/$FILE/Donald-J-Trump%201.14.2026-278T.pdf |
| 174165 | trump | Donald J. Trump | trade report | 2026-03-04 | yes | 2026-02-26 | 0 | yes | https://extapps2.oge.gov/201/Presiden.nsf/PAS+Index/174165F6E1E120B185258DB000347F54/$FILE/Donald%20J.%20Trump%202.26.2026%20278-T%20(1).pdf |
| BCF60D | trump | Donald J. Trump | trade report | 2026-03-04 | yes | 2026-02-26 | 2 | no | https://extapps2.oge.gov/201/Presiden.nsf/PAS+Index/BCF60D94B8F1E59285258DB000347F61/$FILE/Donald%20J.%20Trump%202.26.2026%20278-T%20(2).pdf |
| CD7555 | trump | Donald J. Trump | trade report | 2026-04-25 | yes | 2026-04-20 | 9 | no | https://extapps2.oge.gov/201/Presiden.nsf/PAS+Index/CD75555856A7D2E485258DE4002DD4A0/$FILE/Donald-J-Trump-4.20.2026-278T.pdf |
| 405E4E | trump | Donald J. Trump | trade report | 2026-05-14 | yes | 2026-05-08 | 281 | yes | https://extapps2.oge.gov/201/Presiden.nsf/PAS+Index/405E4EC4E27BE8D185258DF7002DD1C0/$FILE/Trump%2C%20Donald%20J.-05.08.2026-278T(2).pdf |
| 5326D3 | trump | Donald J. Trump | trade report | 2026-05-14 | yes | 2026-05-08 | 1 | yes | https://extapps2.oge.gov/201/Presiden.nsf/PAS+Index/5326D3AF5BE7C25385258DF7002DD1B7/$FILE/Trump%2C%20Donald%20J.-05.08.2026-278T.pdf |
| AC4353 | trump | Donald J. Trump | trade report | 2026-07-01 | yes | 2026-06-25 | 111 | yes | https://extapps2.oge.gov/201/Presiden.nsf/PAS+Index/AC43530823BD60D485258E27002DDEF7/$FILE/Donald-J-Trump-06.25.2026-278T.pdf |
| F9CA13 | trump | Donald J. Trump | trade report | 2026-07-01 | yes | 2026-06-25 | 66 | no | https://extapps2.oge.gov/201/Presiden.nsf/PAS+Index/F9CA13B970439E8F85258E27002DDF15/$FILE/Donald-J-Trump-06.25.2026-278T%20(2).pdf |
| 2BF91F | trump | Donald J. Trump | trade report | 2026-08-22 | yes | 2026-08-12 | 65 | no | https://extapps2.oge.gov/201/Presiden.nsf/PAS+Index/2BF91F890F718ACB85258E5B002DE16B/$FILE/Donald-J-Trump-08.12.2026-278T.pdf |
| E59011 | trump | Donald J. Trump | trade report | 2026-09-22 | yes | 2026-09-08 | 73 | no | https://extapps2.oge.gov/201/Presiden.nsf/PAS+Index/E590116FC9631E9885258E7A002DE209/$FILE/Donald-J-Trump-09.8.2026-278T.pdf |
| 0BDCCC | trump | Donald J. Trump | trade report | 2026-10-08 | yes | 2026-09-17 | 59 | no | https://extapps2.oge.gov/201/Presiden.nsf/PAS+Index/0BDCCCE7DE13AEFA85258E8A002DE2B5/$FILE/Donald-J-Trump.09.17.2026-278T.pdf |
| 20A622 | trump | Donald J. Trump | trade report | 2026-11-19 | yes | 2026-11-01 | 71 | no | https://extapps2.oge.gov/201/Presiden.nsf/PAS+Index/20A6220DE9740AF085258EB400334364/$FILE/Donald-J-Trump-11.01.2026-278T%20optimized%20version.pdf |
| 4EC9A8 | trump | Donald J. Trump | annual report | 2025-06-14 | yes | 2025-06-13 | 0 | no | https://extapps2.oge.gov/201/Presiden.nsf/PAS+Index/4EC9A8E6DD078F2985258CA9002C9377/$FILE/Trump%2C%20Donald%20J.%202025%20Annual%20278.pdf |
| 69AEAA | trump | Donald J. Trump | annual report | 2026-07-01 | yes | 2026-06-29 | 1140 | yes | https://extapps2.oge.gov/201/Presiden.nsf/PAS+Index/69AEAA9D7455ACD585258E27002DDEE1/$FILE/Donald-J-Trump-2026-278ANNUAL.pdf |
| 021DBF | vance | JD Vance | annual report | 2025-06-14 | yes | 2025-06-12 | 0 | no | https://extapps2.oge.gov/201/Presiden.nsf/PAS+Index/021DBF0DD058C1C185258CA9002C93BB/$FILE/Vance%2C%20JD%202025%20Annual%20278.pdf |
| 40CE0F | vance | JD Vance | annual report | 2026-07-01 | yes | 2026-06-25 | 0 | no | https://extapps2.oge.gov/201/Presiden.nsf/PAS+Index/40CE0F66F853096985258E27002DDFBB/$FILE/JD-Vance-2026-278ANNUAL.pdf |
| wiles-periodic-request-01 | wiles | Susie Wiles | trade report | 2025-06-18 | no |  |  |  | https://extapps2.oge.gov/201/Presiden.nsf/201%20Request?OpenForm&Filer=Wiles |
| wiles-annual-request-01 | wiles | Susie Wiles | annual report | 2025-08-15 | no |  |  |  | https://extapps2.oge.gov/201/Presiden.nsf/201%20Request?OpenForm&Filer=Wiles |
| miller-periodic-request-01 | miller | Stephen Miller | trade report | 2025-11-27 | no |  |  |  | https://extapps2.oge.gov/201/Presiden.nsf/201%20Request?OpenForm&Filer=Miller |
| miller-annual-request-01 | miller | Stephen Miller | annual report | 2025-07-24 | no |  |  |  | https://extapps2.oge.gov/201/Presiden.nsf/201%20Request?OpenForm&Filer=Miller |
| miller-annual-request-02 | miller | Stephen Miller | annual report | 2026-10-05 | no |  |  |  | https://extapps2.oge.gov/201/Presiden.nsf/201%20Request?OpenForm&Filer=Miller |
| C168F8 | kratsios | Michael Kratsios | trade report | 2025-04-09 | yes | 2025-03-18 | 0 | no | https://extapps2.oge.gov/201/Presiden.nsf/PAS+Index/C168F84EC148EDC785258C67002C8092/$FILE/Michael-J-Kratsios-03.18.2025-278T.pdf |
| 42F960 | kratsios | Michael Kratsios | trade report | 2025-05-10 | yes | 2025-04-18 | 0 | no | https://extapps2.oge.gov/201/Presiden.nsf/PAS+Index/42F9603BA8CD51AE85258C86002C7C13/$FILE/Michael-J-Kratsios-04.18.2025-278T.pdf |
| 369A50 | kratsios | Michael Kratsios | trade report | 2025-05-16 | yes | 2025-05-11 | 0 | no | https://extapps2.oge.gov/201/Presiden.nsf/PAS+Index/369A503ADD28202C85258C8C002C7CE7/$FILE/Michael-J-Kratsios-05.11.2025-278T.pdf |
| 25B7D3 | kratsios | Michael Kratsios | trade report | 2025-07-16 | yes | 2025-06-24 | 1 | no | https://extapps2.oge.gov/201/Presiden.nsf/PAS+Index/25B7D3B2253E46BB85258CC9002C84A3/$FILE/Michael-J-Kratsios-06.24.2025-278T.pdf |
| B50015 | kratsios | Michael Kratsios | trade report | 2025-07-16 | yes | 2025-06-09 | 0 | no | https://extapps2.oge.gov/201/Presiden.nsf/PAS+Index/B50015413EC02B9085258CC9002C84A8/$FILE/Michael-J-Kratsios-06.09.2025-278T.pdf |
| DB50C7 | kratsios | Michael Kratsios | trade report | 2025-07-19 | yes | 2025-07-15 | 0 | no | https://extapps2.oge.gov/201/Presiden.nsf/PAS+Index/DB50C7FE9979CB3885258CCC002C8B0A/$FILE/Michael-J-Kratsios-07.15.2025-278T.pdf |
| 2DA8F2 | kratsios | Michael Kratsios | trade report | 2025-08-03 | yes | 2025-07-25 | 1 | no | https://extapps2.oge.gov/201/Presiden.nsf/PAS+Index/2DA8F217908CB8BC85258CDB002C8F7D/$FILE/Michael-J-Kratsios-07.25.2025-278T.pdf |
| 22DE32 | kratsios | Michael Kratsios | trade report | 2025-09-18 | yes | 2025-08-19 | 0 | no | https://extapps2.oge.gov/201/Presiden.nsf/PAS+Index/22DE32094599FF7A85258D09002C0B42/$FILE/Michael-Kratsios-08.19.2025-278T.pdf |
| D7C263 | kratsios | Michael Kratsios | trade report | 2026-01-27 | yes | 2026-01-10 | 0 | no | https://extapps2.oge.gov/201/Presiden.nsf/PAS+Index/D7C2637F0A46A2D985258D8C003460DE/$FILE/Michael-J-Kratsios-01.10.2026-278T.pdf |
| C4BF84 | kratsios | Michael Kratsios | trade report | 2026-04-17 | yes | 2026-03-29 | 0 | no | https://extapps2.oge.gov/201/Presiden.nsf/PAS+Index/C4BF8463CF0AE7AE85258DDC002DBBFB/$FILE/Michael-J-Kratsios-03.29.2026-278T.pdf |
| F4060C | kratsios | Michael Kratsios | trade report | 2026-07-11 | yes | 2026-06-10 | 0 | no | https://extapps2.oge.gov/201/Presiden.nsf/PAS+Index/F4060C7CB31DC8DA85258E31002DCF6A/$FILE/Michael-Kratsios-06.10.2026-278T.pdf |
| 24F079 | kratsios | Michael Kratsios | trade report | 2026-08-08 | yes | 2026-07-09 | 0 | no | https://extapps2.oge.gov/201/Presiden.nsf/PAS+Index/24F079312783534385258E4D002DAB10/$FILE/Michael-J-Kratsios-07.09.2026-278T.pdf |
| 108251 | kratsios | Michael Kratsios | trade report | 2026-10-24 | yes | 2026-09-21 | 0 | no | https://extapps2.oge.gov/201/Presiden.nsf/PAS+Index/10825106240C09AA85258E9A002DB77B/$FILE/Michael-J-Kratsios-09.21.2026-278T.pdf |
| D54EAB | kratsios | Michael Kratsios | trade report | 2026-12-05 | yes | 2026-10-24 | 0 | no | https://extapps2.oge.gov/201/Presiden.nsf/PAS+Index/D54EAB6900BFD8F185258EC400333084/$FILE/Michael-J-Kratsios-10.24.2026-278T.pdf |
| D87640 | kratsios | Michael Kratsios | annual report | 2026-07-15 | yes | 2026-06-10 | 0 | no | https://extapps2.oge.gov/201/Presiden.nsf/PAS+Index/D87640BF89C748E285258E35002DCCEE/$FILE/Michael-J-Kratsios-2026-278ANNU.pdf |
| 1CB956 | cairncross | Sean Cairncross | annual report | 2026-08-11 | yes | 2026-05-15 | 0 | no | https://extapps2.oge.gov/201/Presiden.nsf/PAS+Index/1CB9564A19D7AEA785258E50002D936D/$FILE/Sean-S-Cairncross-2026-278ANNU.pdf |
| 051A33 | vought | Russell Vought | annual report | 2026-08-06 | yes | 2026-06-16 | 0 | no | https://extapps2.oge.gov/201/Presiden.nsf/PAS+Index/051A33BD9A3F9E0885258E4B002DD112/$FILE/Russell-Vought-2026-278ANNU.pdf |
| rhodes-periodic-request-01 | rhodes | Kevin Rhodes | trade report | 2026-04-17 | no |  |  |  | https://extapps2.oge.gov/201/Presiden.nsf/201%20Request?OpenForm&Filer=Rhodes |
| rhodes-annual-request-01 | rhodes | Kevin Rhodes | annual report | 2026-08-21 | no |  |  |  | https://extapps2.oge.gov/201/Presiden.nsf/201%20Request?OpenForm&Filer=Rhodes |
| rhodes-annual-request-02 | rhodes | Kevin Rhodes | annual report | 2026-09-10 | no |  |  |  | https://extapps2.oge.gov/201/Presiden.nsf/201%20Request?OpenForm&Filer=Rhodes |
| forst-periodic-request-01 | forst | Edward Forst | trade report | 2026-04-23 | no |  |  |  | https://extapps2.oge.gov/201/Presiden.nsf/201%20Request?OpenForm&Filer=Forst |
| forst-periodic-request-02 | forst | Edward Forst | trade report | 2026-08-05 | no |  |  |  | https://extapps2.oge.gov/201/Presiden.nsf/201%20Request?OpenForm&Filer=Forst |
| 66A69E | lutnick | Howard Lutnick | trade report | 2025-07-16 | yes | 2025-06-17 | 0 | no | https://extapps2.oge.gov/201/Presiden.nsf/PAS+Index/66A69EB879848CF885258CC9002C8582/$FILE/Howard-Lutnick-06.17.2025-278T.pdf |
| 8C12E5 | lutnick | Howard Lutnick | trade report | 2025-12-10 | yes | 2025-11-05 | 0 | no | https://extapps2.oge.gov/201/Presiden.nsf/PAS+Index/8C12E5475578E84385258D5C00345940/$FILE/Howard-Lutnick-11.05.2025-278T.pdf |
| lutnick-annual-request-01 | lutnick | Howard Lutnick | annual report | 2026-09-28 | no |  |  |  | https://extapps2.oge.gov/201/Presiden.nsf/201%20Request?OpenForm&Filer=Lutnick |
| dabbar-periodic-request-01 | dabbar | Paul Dabbar | trade report | 2026-01-21 | no |  |  |  | https://extapps2.oge.gov/201/Presiden.nsf/201%20Request?OpenForm&Filer=Dabbar |
| dabbar-annual-request-01 | dabbar | Paul Dabbar | annual report | 2026-05-21 | no |  |  |  | https://extapps2.oge.gov/201/Presiden.nsf/201%20Request?OpenForm&Filer=Dabbar |
| kessler-annual-request-01 | kessler | Jeffrey Kessler | annual report | 2026-09-26 | no |  |  |  | https://extapps2.oge.gov/201/Presiden.nsf/201%20Request?OpenForm&Filer=Kessler |
| peters-annual-request-01 | peters | David Peters | annual report | 2026-08-27 | no |  |  |  | https://extapps2.oge.gov/201/Presiden.nsf/201%20Request?OpenForm&Filer=Peters |
| kimmitt-annual-request-01 | kimmitt | William Kimmitt | annual report | 2026-06-04 | no |  |  |  | https://extapps2.oge.gov/201/Presiden.nsf/201%20Request?OpenForm&Filer=Kimmitt |
| roth-periodic-request-01 | roth | Arielle Roth | trade report | 2026-04-17 | no |  |  |  | https://extapps2.oge.gov/201/Presiden.nsf/201%20Request?OpenForm&Filer=Roth |
| roth-annual-request-01 | roth | Arielle Roth | annual report | 2026-09-26 | no |  |  |  | https://extapps2.oge.gov/201/Presiden.nsf/201%20Request?OpenForm&Filer=Roth |
| squires-periodic-request-01 | squires | John Squires | trade report | 2026-02-10 | no |  |  |  | https://extapps2.oge.gov/201/Presiden.nsf/201%20Request?OpenForm&Filer=Squires |
| greer-annual-request-01 | greer | Jamieson Greer | annual report | 2026-09-08 | no |  |  |  | https://extapps2.oge.gov/201/Presiden.nsf/201%20Request?OpenForm&Filer=Greer |
| 9CD4AA | greer | Jamieson Greer | annual report | 2026-12-12 | yes | 2026-05-30 | 0 | no | https://extapps2.oge.gov/201/Presiden.nsf/PAS+Index/9CD4AA1CF020A1E485258ECB0033258D/$FILE/Jamieson-Greer-2026-278ANNUDRAFT.pdf |
| BA716B | bessent | Scott Bessent | trade report | 2025-08-14 | yes | 2025-07-14 | 0 | no | https://extapps2.oge.gov/201/Presiden.nsf/PAS+Index/BA716BA5B423A76685258CE6002C8303/$FILE/Scott-Bessent-07.14.2025-278T.pdf |
| FE9B4F | bessent | Scott Bessent | trade report | 2025-12-31 | yes | 2025-12-05 | 0 | no | https://extapps2.oge.gov/201/Presiden.nsf/PAS+Index/FE9B4FD2E26CCFAC85258D7100343B09/$FILE/Scott-Bessent-12.05.2025-278T.pdf |
| CF8CA0 | bessent | Scott Bessent | annual report | 2026-09-23 | yes | 2026-06-09 | 0 | no | https://extapps2.oge.gov/201/Presiden.nsf/PAS+Index/CF8CA0328CB1970085258E7B002D9B7E/$FILE/Scott-Bessent-2026-278ANNU.pdf |
| E02BB5 | rubio | Marco Rubio | annual report | 2026-05-27 | yes | 2026-05-13 | 0 | no | https://extapps2.oge.gov/201/Presiden.nsf/PAS+Index/E02BB5E9D673CA7085258E04002DCCD7/$FILE/Marco-Rubio-2026-278ANNU.pdf |
| helberg-periodic-request-01 | helberg | Jacob Helberg | trade report | 2026-04-17 | no |  |  |  | https://extapps2.oge.gov/201/Presiden.nsf/201%20Request?OpenForm&Filer=Helberg |
| helberg-periodic-request-02 | helberg | Jacob Helberg | trade report | 2026-04-17 | no |  |  |  | https://extapps2.oge.gov/201/Presiden.nsf/201%20Request?OpenForm&Filer=Helberg |
| helberg-annual-request-01 | helberg | Jacob Helberg | annual report | 2026-11-25 | no |  |  |  | https://extapps2.oge.gov/201/Presiden.nsf/201%20Request?OpenForm&Filer=Helberg |
| 1D9781 | hegseth | Pete Hegseth | trade report | 2025-06-07 | yes | 2025-04-11 | 7 | no | https://extapps2.oge.gov/201/Presiden.nsf/PAS+Index/1D97817A20B559D085258CA2002C8C51/$FILE/Pete-Hegseth-04.11.2025-278T.pdf |
| 3502A5 | hegseth | Pete Hegseth | annual report | 2026-09-24 | yes | 2026-05-14 | 0 | no | https://extapps2.oge.gov/201/Presiden.nsf/PAS+Index/3502A5AE0F0ACEB285258E7C002DB817/$FILE/Pete-Hegseth-2026-278ANNU.pdf |
| E5FEE1 | feinberg | Stephen Feinberg | annual report | 2026-10-15 | yes | 2026-06-11 | 0 | no | https://extapps2.oge.gov/201/Presiden.nsf/PAS+Index/E5FEE1680FF6306685258E91002DAE0E/$FILE/Stephen-Feinberg-2026-278ANNU.pdf |
| michael-periodic-request-01 | michael | Emil Michael | trade report | 2025-09-19 | no |  |  |  | https://extapps2.oge.gov/201/Presiden.nsf/201%20Request?OpenForm&Filer=Michael |
| michael-periodic-request-02 | michael | Emil Michael | trade report | 2025-11-18 | no |  |  |  | https://extapps2.oge.gov/201/Presiden.nsf/201%20Request?OpenForm&Filer=Michael |
| michael-periodic-request-03 | michael | Emil Michael | trade report | 2025-11-22 | no |  |  |  | https://extapps2.oge.gov/201/Presiden.nsf/201%20Request?OpenForm&Filer=Michael |
| michael-periodic-request-04 | michael | Emil Michael | trade report | 2025-11-22 | no |  |  |  | https://extapps2.oge.gov/201/Presiden.nsf/201%20Request?OpenForm&Filer=Michael |
| michael-periodic-request-05 | michael | Emil Michael | trade report | 2026-03-06 | no |  |  |  | https://extapps2.oge.gov/201/Presiden.nsf/201%20Request?OpenForm&Filer=Michael |
| michael-periodic-request-06 | michael | Emil Michael | trade report | 2026-04-01 | no |  |  |  | https://extapps2.oge.gov/201/Presiden.nsf/201%20Request?OpenForm&Filer=Michael |
| michael-periodic-request-07 | michael | Emil Michael | trade report | 2026-05-01 | no |  |  |  | https://extapps2.oge.gov/201/Presiden.nsf/201%20Request?OpenForm&Filer=Michael |
| michael-periodic-request-08 | michael | Emil Michael | trade report | 2026-08-06 | no |  |  |  | https://extapps2.oge.gov/201/Presiden.nsf/201%20Request?OpenForm&Filer=Michael |
| michael-periodic-request-09 | michael | Emil Michael | trade report | 2026-08-06 | no |  |  |  | https://extapps2.oge.gov/201/Presiden.nsf/201%20Request?OpenForm&Filer=Michael |
| michael-periodic-request-10 | michael | Emil Michael | trade report | 2026-08-06 | no |  |  |  | https://extapps2.oge.gov/201/Presiden.nsf/201%20Request?OpenForm&Filer=Michael |
| michael-periodic-request-11 | michael | Emil Michael | trade report | 2026-08-06 | no |  |  |  | https://extapps2.oge.gov/201/Presiden.nsf/201%20Request?OpenForm&Filer=Michael |
| michael-periodic-request-12 | michael | Emil Michael | trade report | 2026-11-21 | no |  |  |  | https://extapps2.oge.gov/201/Presiden.nsf/201%20Request?OpenForm&Filer=Michael |
| michael-periodic-request-13 | michael | Emil Michael | trade report | 2026-12-21 | no |  |  |  | https://extapps2.oge.gov/201/Presiden.nsf/201%20Request?OpenForm&Filer=Michael |
| michael-annual-request-01 | michael | Emil Michael | annual report | 2026-10-22 | no |  |  |  | https://extapps2.oge.gov/201/Presiden.nsf/201%20Request?OpenForm&Filer=Michael |
| michael-annual-request-02 | michael | Emil Michael | annual report | 2026-12-18 | no |  |  |  | https://extapps2.oge.gov/201/Presiden.nsf/201%20Request?OpenForm&Filer=Michael |
| davies-periodic-request-01 | davies | Kirsten Davies | trade report | 2026-04-17 | no |  |  |  | https://extapps2.oge.gov/201/Presiden.nsf/201%20Request?OpenForm&Filer=Davies |
| davies-periodic-request-02 | davies | Kirsten Davies | trade report | 2026-08-05 | no |  |  |  | https://extapps2.oge.gov/201/Presiden.nsf/201%20Request?OpenForm&Filer=Davies |
| davies-periodic-request-03 | davies | Kirsten Davies | trade report | 2026-08-05 | no |  |  |  | https://extapps2.oge.gov/201/Presiden.nsf/201%20Request?OpenForm&Filer=Davies |
| davies-periodic-request-04 | davies | Kirsten Davies | trade report | 2026-08-21 | no |  |  |  | https://extapps2.oge.gov/201/Presiden.nsf/201%20Request?OpenForm&Filer=Davies |
| davies-periodic-request-05 | davies | Kirsten Davies | trade report | 2026-10-13 | no |  |  |  | https://extapps2.oge.gov/201/Presiden.nsf/201%20Request?OpenForm&Filer=Davies |
| davies-periodic-request-06 | davies | Kirsten Davies | trade report | 2026-10-19 | no |  |  |  | https://extapps2.oge.gov/201/Presiden.nsf/201%20Request?OpenForm&Filer=Davies |
| davies-periodic-request-07 | davies | Kirsten Davies | trade report | 2026-11-16 | no |  |  |  | https://extapps2.oge.gov/201/Presiden.nsf/201%20Request?OpenForm&Filer=Davies |
| D20651 | driscoll | Daniel Driscoll | annual report | 2026-10-03 | yes | 2026-09-01 | 0 | no | https://extapps2.oge.gov/201/Presiden.nsf/PAS+Index/D206512F4528399685258E85002DA54D/$FILE/Daniel-P-Driscoll-2026-278TERM.pdf |
| 687996 | phelan | John Phelan | trade report | 2026-02-27 | yes | 2025-11-17 | 0 | no | https://extapps2.oge.gov/201/Presiden.nsf/PAS+Index/687996565E337F3385258DAB00346FB5/$FILE/John-Phelan-11.17.2025-278T(1).pdf |
| DFA1DC | phelan | John Phelan | trade report | 2026-02-27 | yes | 2025-07-28 | 0 | no | https://extapps2.oge.gov/201/Presiden.nsf/PAS+Index/DFA1DC5E6B4CE0BF85258DAB00346FD8/$FILE/John-Phelan-07.28.2025-278T(2).pdf |
| 68666D | phelan | John Phelan | trade report | 2026-03-26 | yes | 2026-01-09 | 0 | no | https://extapps2.oge.gov/201/Presiden.nsf/PAS+Index/68666D69BEFB693D85258DC6002DC641/$FILE/John-Phelan-01.09.2026-278T.pdf |
| F6D5E7 | phelan | John Phelan | trade report | 2026-03-26 | yes | 2025-10-02 | 0 | no | https://extapps2.oge.gov/201/Presiden.nsf/PAS+Index/F6D5E76DFD84296785258DC6002DC61D/$FILE/John-Phelan-10.02.2025-278T(2).pdf |
| A3B606 | phelan | John Phelan | trade report | 2026-04-25 | yes | 2026-03-12 | 0 | no | https://extapps2.oge.gov/201/Presiden.nsf/PAS+Index/A3B6063812E5B0AE85258DE4002DC573/$FILE/John-Phelan-03.12.2026-278T.pdf |
| 54391E | phelan | John Phelan | trade report | 2026-05-22 | yes | 2025-11-17 | 0 | no | https://extapps2.oge.gov/201/Presiden.nsf/PAS+Index/54391EB52FBB07E285258DFF002DCC5D/$FILE/John-Phelan-11.17.2025-278T(2).pdf |
| DC3783 | phelan | John Phelan | trade report | 2026-05-22 | yes | 2025-05-20 | 0 | no | https://extapps2.oge.gov/201/Presiden.nsf/PAS+Index/DC3783D3D22CADA585258DFF002DCC65/$FILE/John-Phelan-05.20.2025-278T.pdf |
| 8FC040 | phelan | John Phelan | trade report | 2026-06-04 | yes | 2026-05-12 | 0 | no | https://extapps2.oge.gov/201/Presiden.nsf/PAS+Index/8FC040FFB2095EC685258E0C002DCF26/$FILE/John-Phelan-05.12.2026-278T(1).pdf |
| D17D53 | phelan | John Phelan | trade report | 2026-06-04 | yes | 2026-05-12 | 0 | no | https://extapps2.oge.gov/201/Presiden.nsf/PAS+Index/D17D53F736AD393B85258E0C002DCF1F/$FILE/John-Phelan-05.12.2026-278T.pdf |
| DF33C1 | phelan | John Phelan | trade report | 2026-06-04 | yes | 2026-03-12 | 0 | no | https://extapps2.oge.gov/201/Presiden.nsf/PAS+Index/DF33C1065800EF1785258E0C002DCF2D/$FILE/John-Phelan-03.12.2026-278T(3).pdf |
| E39628 | phelan | John Phelan | trade report | 2026-06-04 | yes | 2025-10-02 | 0 | no | https://extapps2.oge.gov/201/Presiden.nsf/PAS+Index/E39628A503BB83E685258E0C002DCEFA/$FILE/John-Phelan-10.02.2025-278T.pdf |
| 20DBB4 | phelan | John Phelan | trade report | 2026-06-05 | yes | 2026-03-12 | 0 | no | https://extapps2.oge.gov/201/Presiden.nsf/PAS+Index/20DBB4C97563F8DE85258E0D002DCD7A/$FILE/John-Phelan-03.12.2026-278T(2).pdf |
| E3BE4E | phelan | John Phelan | trade report | 2026-06-05 | yes | 2026-03-12 | 0 | no | https://extapps2.oge.gov/201/Presiden.nsf/PAS+Index/E3BE4EA1BA0AC06885258E0D002DCD71/$FILE/John-Phelan-03.12.2026-278T(1).pdf |
| phelan-annual-request-01 | phelan | John Phelan | annual report | 2026-11-23 | no |  |  |  | https://extapps2.oge.gov/201/Presiden.nsf/201%20Request?OpenForm&Filer=Phelan |
| cao-periodic-request-01 | cao | Hung Cao | trade report | 2026-01-31 | no |  |  |  | https://extapps2.oge.gov/201/Presiden.nsf/201%20Request?OpenForm&Filer=Cao |
| cao-annual-request-01 | cao | Hung Cao | annual report | 2026-09-25 | no |  |  |  | https://extapps2.oge.gov/201/Presiden.nsf/201%20Request?OpenForm&Filer=Cao |
| 140F5B | meink | Troy Meink | annual report | 2026-06-11 | yes | 2026-05-08 | 0 | no | https://extapps2.oge.gov/201/Presiden.nsf/PAS+Index/140F5B270926CCF185258E13002DC28C/$FILE/Troy-Meink-2026-278ANNU.pdf |
| B4CE0F | gabbard | Tulsi Gabbard | trade report | 2025-06-03 | yes | 2025-05-21 | 3 | no | https://extapps2.oge.gov/201/Presiden.nsf/PAS+Index/B4CE0F89A53C856485258C9E002C8AF2/$FILE/Tulsi-Gabbard-05.21.2025-278T.pdf |
| 33AA6D | gabbard | Tulsi Gabbard | annual report | 2026-12-12 | yes | 2026-09-02 | 0 | no | https://extapps2.oge.gov/201/Presiden.nsf/PAS+Index/33AA6D85734489D985258ECB003322A5/$FILE/Tulsi-Gabbard-2026-278ANNUTERM.pdf |
| 3139CC | clayton | Walter J. Clayton | trade report | 2026-12-03 | yes | 2026-11-01 | 20 | no | https://extapps2.oge.gov/201/Presiden.nsf/PAS+Index/3139CCE635BE60F585258EC200331994/$FILE/Walter-J-Clayton-11.01.2026-278T.pdf |
| 801E9C | ratcliffe | John Ratcliffe | annual report | 2026-09-10 | yes | 2026-06-29 | 0 | no | https://extapps2.oge.gov/201/Presiden.nsf/PAS+Index/801E9C2066B32CB985258E6E002DE53D/$FILE/John-L-Ratcliffe-2026-278ANNU.pdf |
| 505717 | wright | Chris Wright | trade report | 2025-04-18 | yes | 2025-03-19 | 0 | no | https://extapps2.oge.gov/201/Presiden.nsf/PAS+Index/5057175949E7195F85258C70002C8C7C/$FILE/Christopher-A-Wright-03.19.2025-278T.pdf |
| 22DA3D | wright | Chris Wright | trade report | 2025-07-15 | yes | 2025-04-29 | 0 | no | https://extapps2.oge.gov/201/Presiden.nsf/PAS+Index/22DA3D3F7F65344C85258CC8002C8F08/$FILE/Christopher-A-Wright-04.29.2025-278T.pdf |
| B30D24 | wright | Chris Wright | trade report | 2025-09-19 | yes | 2025-07-01 | 0 | no | https://extapps2.oge.gov/201/Presiden.nsf/PAS+Index/B30D247EB32A424585258D0A002C189C/$FILE/Christopher-A-Wright-07.01.2025-278T.pdf |
| 22F95E | wright | Chris Wright | trade report | 2026-04-01 | yes | 2026-01-13 | 0 | no | https://extapps2.oge.gov/201/Presiden.nsf/PAS+Index/22F95E0EAFBF6F1D85258DCC002DDF75/$FILE/Christopher-A-Wright-01.13.2026-278T.pdf |
| wright-annual-request-01 | wright | Chris Wright | annual report | 2026-12-07 | no |  |  |  | https://extapps2.oge.gov/201/Presiden.nsf/201%20Request?OpenForm&Filer=Wright |
| gil-periodic-request-01 | gil | Dario Gil | trade report | 2025-12-19 | no |  |  |  | https://extapps2.oge.gov/201/Presiden.nsf/201%20Request?OpenForm&Filer=Gil |
| gil-periodic-request-02 | gil | Dario Gil | trade report | 2026-01-13 | no |  |  |  | https://extapps2.oge.gov/201/Presiden.nsf/201%20Request?OpenForm&Filer=Gil |
| gil-periodic-request-03 | gil | Dario Gil | trade report | 2026-01-16 | no |  |  |  | https://extapps2.oge.gov/201/Presiden.nsf/201%20Request?OpenForm&Filer=Gil |
| gil-periodic-request-04 | gil | Dario Gil | trade report | 2026-01-21 | no |  |  |  | https://extapps2.oge.gov/201/Presiden.nsf/201%20Request?OpenForm&Filer=Gil |
| gil-annual-request-01 | gil | Dario Gil | annual report | 2026-08-11 | no |  |  |  | https://extapps2.oge.gov/201/Presiden.nsf/201%20Request?OpenForm&Filer=Gil |
| E15FC6 | burgum | Doug Burgum | trade report | 2025-05-14 | yes | 2025-04-30 | 5 | no | https://extapps2.oge.gov/201/Presiden.nsf/PAS+Index/E15FC684C226F64785258C8A002C72AC/$FILE/Douglas-J-Burgum-04.30.2025-278T.pdf |
| 4570FD | burgum | Doug Burgum | trade report | 2025-07-15 | yes | 2025-06-12 | 0 | no | https://extapps2.oge.gov/201/Presiden.nsf/PAS+Index/4570FD57E16F594E85258CC8002C7DA3/$FILE/Douglas-J-Burgum-06.12.2025-278T.pdf |
| 7C0B79 | burgum | Doug Burgum | trade report | 2025-11-27 | yes | 2025-09-18 | 0 | no | https://extapps2.oge.gov/201/Presiden.nsf/PAS+Index/7C0B79B66E94715885258D4F00317C5D/$FILE/Doug-Burgum-09.18.2025-278T.pdf |
| 056ABA | burgum | Doug Burgum | trade report | 2026-01-21 | yes | 2025-11-13 | 0 | no | https://extapps2.oge.gov/201/Presiden.nsf/PAS+Index/056ABAA54A1FAC1585258D8600344DDF/$FILE/Douglas-J-Burgum-11.13.2025-278T.pdf |
| 4AFD3C | burgum | Doug Burgum | trade report | 2026-05-21 | yes | 2026-02-27 | 0 | no | https://extapps2.oge.gov/201/Presiden.nsf/PAS+Index/4AFD3C0AAAA300E285258DFE002D984E/$FILE/Douglas-J-Burgum-02.27.2026-278T.pdf |
| B215A2 | burgum | Doug Burgum | trade report | 2026-08-05 | yes | 2026-05-12 | 0 | no | https://extapps2.oge.gov/201/Presiden.nsf/PAS+Index/B215A2D9D7B0CC0E85258E4A002D8CC2/$FILE/Douglas-J-Burgum-05.12.2026-278T.pdf |
| C3A678 | burgum | Doug Burgum | trade report | 2026-11-26 | yes | 2026-08-31 | 0 | no | https://extapps2.oge.gov/201/Presiden.nsf/PAS+Index/C3A67886D03C683985258EBB00331765/$FILE/Douglas-J-Burgum-08.31.2026-278T.pdf |
| E17EA6 | burgum | Doug Burgum | trade report | 2026-11-26 | yes | 2026-08-31 | 0 | no | https://extapps2.oge.gov/201/Presiden.nsf/PAS+Index/E17EA676768FB1EE85258EBB0033176B/$FILE/Douglas-J-Burgum-08.31.2026-278T(1).pdf |
