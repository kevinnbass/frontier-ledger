# Officials’ trades by official

Table `officials-ai-trades-by-official` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One of 36 officials whose reports were looked up.

Note: A blank count means that no report is open. It does not mean that there was no trade.

- Rows: 36
- CSV: [officials-ai-trades-by-official.csv](officials-ai-trades-by-official.csv)
- Key: `official_key`
- Shown on the site at: `#/analysis/officials-ai-stock-reports`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| official_key | id | Short key of the official. |
| official | string | Name of the official. |
| post | string | Post in shortened words. Tulsi Gabbard held hers before Walter J. Clayton. |
| trade_reports | integer | Trade reports, OGE Form 278-T, added to the ethics office’s index since Jan. 20, 2025. |
| trade_reports_read | integer | Trade reports open on the site and read. |
| trade_reports_on_request | integer | Trade reports given out only on request, through a form that asks for the reader’s name. The form was not filled in. |
| annual_reports_read | integer | Annual, new entrant and final reports open on the site and read for trades. |
| annual_reports_on_request | integer | The same reports, given out only on request. |
| trades_known | string | Whether the count of trades can be known from open reports. |
| trades | integer | Trades in the listed companies in open reports of both kinds, trade reports and annual reports, without the lines marked as not counted. Blank where none is open. |
| purchases | integer | Trades reported as purchases. |
| sales | integer | Trades reported as sales. |
| purchases_low_usd | usd | Sum of the low ends of the ranges of the purchases. Blank without a purchase. |
| purchases_high_usd | usd | Sum of the high ends of the ranges of the purchases. |
| sales_low_usd | usd | Sum of the low ends of the ranges of the sales. Blank without a sale. |
| sales_high_usd | usd | Sum of the high ends of the ranges of the sales. |
| first_trade | date | Earliest trade counted. |
| last_trade | date | Latest trade counted. |
| sales_agreed | integer | Sales in companies that the official’s ethics agreement names among the interests to be sold. Blank if no trade was found or no agreement is in the index. |
| agreement_url | url | Ethics agreement on the ethics office’s site, for the five officials with sales. |
| confirmed | date | Day of confirmation on the official’s certificate of compliance, for the five officials with sales. |
| sell_by | date | Last day for the sales under the ethics agreement, 90 days after confirmation. Blank where the agreement names no company to sell. |
| waivers | integer | Conflict of interest waivers under this name in the index. |
| waivers_posted | list | Days on which the index added them. |
| waiver_text_url | url | Text of a waiver on the White House’s site, where one was found. |
| certificates_of_divestiture | list | Numbers of the certificates of divestiture in the index. The certificates are given out only on request. |
| latest_report | date | Day on which the index added the latest report counted here. |
| only_in_annual_report | integer | Those of the trades that stand only in an annual report. The others stand in a trade report. Blank where no report is open. |

## Rows

All 36 rows.

| official_key | official | post | trade_reports | trade_reports_read | trade_reports_on_request | annual_reports_read | annual_reports_on_request | trades_known | trades | purchases | sales | purchases_low_usd | purchases_high_usd | sales_low_usd | sales_high_usd | first_trade | last_trade | sales_agreed | agreement_url | confirmed | sell_by | waivers | waivers_posted | waiver_text_url | certificates_of_divestiture | latest_report | only_in_annual_report |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| trump | Donald J. Trump | President | 21 | 21 | 0 | 2 | 0 | yes | 1894 | 1442 | 452 | 175360442 | 636460000 | 64705452 | 247400000 | 2025-01-29 | 2026-09-24 |  |  |  |  | 0 |  |  |  | 2026-11-19 | 1140 |
| clayton | Walter J. Clayton | Director of National Intelligence | 1 | 1 | 0 | 0 | 0 | yes | 20 | 0 | 20 |  |  | 1231020 | 2740000 | 2026-10-21 | 2026-10-21 | 20 | https://extapps2.oge.gov/201/Presiden.nsf/PAS+Index/55C74E394C2DEF6785258E1B002DE998/$FILE/Clayton%2C%20Walter%20Joseph%20%20AMENDED%20EA.pdf | 2026-07-28 | 2026-10-26 | 0 |  |  | OGE-2026-169 | 2026-12-03 | 0 |
| hegseth | Pete Hegseth | Secretary of Defense | 1 | 1 | 0 | 1 | 0 | yes | 7 | 0 | 7 |  |  | 63007 | 245000 | 2025-03-24 | 2025-03-24 | 0 | https://extapps2.oge.gov/201/Presiden.nsf/PAS+Index/1CE0D43F64986B4885258C11005A168E/$FILE/Hegseth%2C%20Pete%20%20finalEA.pdf | 2025-01-24 |  | 0 |  |  |  | 2026-09-24 | 0 |
| burgum | Doug Burgum | Secretary of the Interior | 8 | 8 | 0 | 0 | 0 | yes | 5 | 0 | 5 |  |  | 546005 | 1165000 | 2025-01-31 | 2025-02-21 | 5 | https://extapps2.oge.gov/201/Presiden.nsf/PAS+Index/8DF3EB08506A17B085258C130032FBF6/$FILE/Burgum%2C%20Doug%20%20finalEA.pdf | 2025-01-30 | 2025-04-30 | 0 |  |  |  | 2026-11-26 | 0 |
| gabbard | Tulsi Gabbard | Director of National Intelligence | 1 | 1 | 0 | 1 | 0 | yes | 3 | 0 | 3 |  |  | 116003 | 315000 | 2025-05-13 | 2025-05-13 | 3 | https://extapps2.oge.gov/201/Presiden.nsf/PAS+Index/DF67026EA1C9159185258C160032F50B/$FILE/Gabbard%2C%20Tulsi%20%20finalEA.pdf | 2025-02-12 | 2025-05-13 | 0 |  |  | OGE-2025-051 | 2026-12-12 | 0 |
| kratsios | Michael Kratsios | Director, Office of Science and Technology Policy | 14 | 14 | 0 | 1 | 0 | yes | 2 | 0 | 2 |  |  | 6000002 | 30000000 | 2025-06-23 | 2025-07-21 | 2 | https://extapps2.oge.gov/201/Presiden.nsf/PAS+Index/AC142FE5AF662F2185258C340031FC98/$FILE/Kratsios%2C%20Michael%20%20finalEA.pdf | 2025-03-25 | 2025-06-23 | 0 |  |  | OGE-2025-062 & 063 | 2026-12-05 | 0 |
| phelan | John Phelan | Secretary of the Navy | 13 | 13 | 0 | 0 | 1 | yes | 0 | 0 | 0 |  |  |  |  |  |  |  |  |  |  | 0 |  |  | OGE-2025-128 | 2026-11-23 | 0 |
| wright | Chris Wright | Secretary of Energy | 4 | 4 | 0 | 0 | 1 | yes | 0 | 0 | 0 |  |  |  |  |  |  |  |  |  |  | 1 | 2025-03-10 | https://www.whitehouse.gov/wp-content/uploads/2025/03/Memo-Chris-Wright-3.7.2025.pdf | OGE-2025-027 | 2026-12-07 | 0 |
| bessent | Scott Bessent | Secretary of the Treasury | 2 | 2 | 0 | 1 | 0 | yes | 0 | 0 | 0 |  |  |  |  |  |  |  |  |  |  | 0 |  |  |  | 2026-09-23 | 0 |
| lutnick | Howard Lutnick | Secretary of Commerce | 2 | 2 | 0 | 0 | 1 | yes | 0 | 0 | 0 |  |  |  |  |  |  |  |  |  |  | 1 | 2025-07-29 | https://www.whitehouse.gov/wp-content/uploads/2025/07/Howard-W.-Lutnick-Limited-Waiver-Pursuant-to-18-U.S.C.-208b1.pdf | OGE-2025-070, 071, 072, 073, 074 & 075 | 2026-09-28 | 0 |
| michael | Emil Michael | Under secretary of Defense for research | 13 | 0 | 13 | 0 | 2 | reports on request only |  |  |  |  |  |  |  |  |  |  |  |  |  | 0 |  |  | OGE-2025-116, 117, 118 & 119; OGE-2025-297 | 2026-12-21 |  |
| davies | Kirsten Davies | Chief information officer, Defense Department | 7 | 0 | 7 | 0 | 0 | reports on request only |  |  |  |  |  |  |  |  |  |  |  |  |  | 0 |  |  |  | 2026-11-16 |  |
| gil | Dario Gil | Under secretary of Energy for science | 4 | 0 | 4 | 0 | 1 | reports on request only |  |  |  |  |  |  |  |  |  |  |  |  |  | 1 | 2025-12-16 |  | OGE-2025-233, 234 & 241 | 2026-08-11 |  |
| forst | Edward Forst | Administrator of General Services | 2 | 0 | 2 | 0 | 0 | reports on request only |  |  |  |  |  |  |  |  |  |  |  |  |  | 0 |  |  | OGE-2026-047 | 2026-08-05 |  |
| helberg | Jacob Helberg | Under secretary of State for economic affairs | 2 | 0 | 2 | 0 | 1 | reports on request only |  |  |  |  |  |  |  |  |  |  |  |  |  | 0 |  |  | OGE-2025-320 | 2026-11-25 |  |
| roth | Arielle Roth | Assistant secretary of Commerce for communications | 1 | 0 | 1 | 0 | 1 | reports on request only |  |  |  |  |  |  |  |  |  |  |  |  |  | 0 |  |  | OGE-2025-222 | 2026-09-26 |  |
| cao | Hung Cao | Under secretary of the Navy | 1 | 0 | 1 | 0 | 1 | reports on request only |  |  |  |  |  |  |  |  |  |  |  |  |  | 0 |  |  | OGE-2025-308 | 2026-09-25 |  |
| squires | John Squires | Director, Patent and Trademark Office | 1 | 0 | 1 | 0 | 0 | reports on request only |  |  |  |  |  |  |  |  |  |  |  |  |  | 0 |  |  |  | 2026-02-10 |  |
| rhodes | Kevin Rhodes | Administrator for federal procurement policy | 1 | 0 | 1 | 0 | 2 | reports on request only |  |  |  |  |  |  |  |  |  |  |  |  |  | 0 |  |  |  | 2026-09-10 |  |
| dabbar | Paul Dabbar | Deputy secretary of Commerce | 1 | 0 | 1 | 0 | 1 | reports on request only |  |  |  |  |  |  |  |  |  |  |  |  |  | 0 |  |  | OGE-2025-162 & 163 | 2026-05-21 |  |
| miller | Stephen Miller | White House deputy chief of staff for policy | 1 | 0 | 1 | 0 | 2 | reports on request only |  |  |  |  |  |  |  |  |  |  |  |  |  | 0 |  |  | OGE-2025-174, 175, 176, 177 & 178 | 2026-10-05 |  |
| wiles | Susie Wiles | White House chief of staff | 1 | 0 | 1 | 0 | 1 | reports on request only |  |  |  |  |  |  |  |  |  |  |  |  |  | 0 |  |  |  | 2025-08-15 |  |
| vance | JD Vance | Vice President | 0 | 0 | 0 | 2 | 0 | annual report lists none | 0 | 0 | 0 |  |  |  |  |  |  |  |  |  |  | 0 |  |  |  | 2026-07-01 | 0 |
| driscoll | Daniel Driscoll | Secretary of the Army | 0 | 0 | 0 | 1 | 0 | annual report lists none | 0 | 0 | 0 |  |  |  |  |  |  |  |  |  |  | 0 |  |  |  | 2026-10-03 | 0 |
| greer | Jamieson Greer | US trade representative | 0 | 0 | 0 | 1 | 1 | annual report lists none | 0 | 0 | 0 |  |  |  |  |  |  |  |  |  |  | 0 |  |  |  | 2026-12-12 | 0 |
| ratcliffe | John Ratcliffe | Director of the CIA | 0 | 0 | 0 | 1 | 0 | annual report lists none | 0 | 0 | 0 |  |  |  |  |  |  |  |  |  |  | 0 |  |  |  | 2026-09-10 | 0 |
| rubio | Marco Rubio | Secretary of State | 0 | 0 | 0 | 1 | 0 | annual report lists none | 0 | 0 | 0 |  |  |  |  |  |  |  |  |  |  | 0 |  |  |  | 2026-05-27 | 0 |
| vought | Russell Vought | Director, Office of Management and Budget | 0 | 0 | 0 | 1 | 0 | annual report lists none | 0 | 0 | 0 |  |  |  |  |  |  |  |  |  |  | 0 |  |  |  | 2026-08-06 | 0 |
| cairncross | Sean Cairncross | National cyber director | 0 | 0 | 0 | 1 | 0 | annual report lists none | 0 | 0 | 0 |  |  |  |  |  |  |  |  |  |  | 0 |  |  | OGE-2025-224 | 2026-08-11 | 0 |
| feinberg | Stephen Feinberg | Deputy secretary of Defense | 0 | 0 | 0 | 1 | 0 | annual report lists none | 0 | 0 | 0 |  |  |  |  |  |  |  |  |  |  | 0 |  |  |  | 2026-10-15 | 0 |
| meink | Troy Meink | Secretary of the Air Force | 0 | 0 | 0 | 1 | 0 | annual report lists none | 0 | 0 | 0 |  |  |  |  |  |  |  |  |  |  | 0 |  |  |  | 2026-06-11 | 0 |
| sacks | David O. Sacks | White House special adviser for AI and crypto | 0 | 0 | 0 | 0 | 0 | no report in the index |  |  |  |  |  |  |  |  |  |  |  |  |  | 2 | 2025-05-13; 2025-05-13 | https://www.whitehouse.gov/wp-content/uploads/2025/06/David-Sacks.pdf |  |  |  |
| peters | David Peters | Assistant secretary of Commerce for export enforcement | 0 | 0 | 0 | 0 | 1 | annual report on request only |  |  |  |  |  |  |  |  |  |  |  |  |  | 0 |  |  |  | 2026-08-27 |  |
| kessler | Jeffrey Kessler | Under secretary of Commerce for export controls | 0 | 0 | 0 | 0 | 1 | annual report on request only |  |  |  |  |  |  |  |  |  |  |  |  |  | 0 |  |  |  | 2026-09-26 |  |
| krishnan | Sriram Krishnan | Office of Science and Technology Policy | 0 | 0 | 0 | 0 | 0 | no report in the index |  |  |  |  |  |  |  |  |  |  |  |  |  | 0 |  |  | OGE-2025-037 & 038 |  |  |
| kimmitt | William Kimmitt | Under secretary of Commerce for trade | 0 | 0 | 0 | 0 | 1 | annual report on request only |  |  |  |  |  |  |  |  |  |  |  |  |  | 0 |  |  |  | 2026-06-04 |  |
