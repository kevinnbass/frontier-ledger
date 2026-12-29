# Who the AI political committees paid for or against candidates

Table `ai-committee-payees` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One payee, by the name on the bill, that AI political committees paid for spending for or against candidates.

Note: Payments can include air time and ad space bought from others.

- Rows: 45
- CSV: [ai-committee-payees.csv](ai-committee-payees.csv)
- Key: `payee`
- Shown on the site at: `#/analysis/what-the-ai-super-pacs-have-left`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| payee | id | Payee as filed. Names that differ only in capital letters are one. |
| committees | string | Committees that paid it for spending for or against candidates. |
| independent_usd | usd | Paid for spending for or against candidates. It can include air time and ad space bought from others. |
| other_usd | usd | Other payments to the same name by the listed committees. |
| returned_usd | usd | Refunds from the payee that the committees reported. Not subtracted. |
| items | integer | Lines of spending for or against candidates. |
| largest_purpose | string | The purpose, as filed, with the most money. |
| report_url | url | The report with the most money for the payee. |

## Rows

All 45 rows.

| payee | committees | independent_usd | other_usd | returned_usd | items | largest_purpose | report_url |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Bryson Gillette, LLC | Jobs and Democracy PAC | 18474781.49 | 1639458.33 | 1037128.33 | 134 | Digital Ad Buy | https://docquery.fec.gov/dcdev/posted/2056821.fec |
| LANTERN PRODUCTION CONSULTANTS LLC | Think Big | 18438475.71 | 4251621.64 | 0.00 | 136 | DIGITAL ADVERTISING | https://docquery.fec.gov/dcdev/posted/1986310.fec |
| SUMMIT RIDGE MEDIA GROUP LLC | American Mission | 15186903.43 | 2538506.82 | 1126871.67 | 80 | MEDIA PLACEMENT | https://docquery.fec.gov/dcdev/posted/2000718.fec |
| The Media Company LLC | Abundant Future | 3234444.19 | 105080.00 | 0.00 | 49 | Direct Mail Production, Printing, Data and Postage | https://docquery.fec.gov/dcdev/posted/2047581.fec |
| PRUSIK PARTNERS LLC | Building the Future | 2510605.56 | 2865736.00 | 0.00 | 6 | MEDIA PLACEMENT | https://docquery.fec.gov/dcdev/posted/2057217.fec |
| Total Video Placements | Defending Our Values PAC | 2022025.00 | 0.00 | 0.00 | 8 | TV Ad Buy | https://docquery.fec.gov/dcdev/posted/2004797.fec |
| Lim Consulting Services | Latino Victory Fund | 2000000.00 | 0.00 | 0.00 | 8 | Digital Ad Buy, Non-Contribution Account | https://docquery.fec.gov/dcdev/posted/2000860.fec |
| Middle Seat Consulting LLC | Guardrails Alliance | 1968394.96 | 0.00 | 0.00 | 13 | Digital Ad Buy | https://docquery.fec.gov/dcdev/posted/2054475.fec |
| Challengers LLC | Guardrails Alliance | 1636000.00 | 0.00 | 0.00 | 6 | Digital Ad Buy | https://docquery.fec.gov/dcdev/posted/2054475.fec |
| SRCP Media | Defending Our Values PAC | 1374806.00 | 0.00 | 0.00 | 3 | TV - Buy | https://docquery.fec.gov/dcdev/posted/1981393.fec |
| Grassroots Media | Abundant Future | 1294882.35 | 0.00 | 0.00 | 14 | CTV/OTT Ad Program 9/22 - 10/5/26 | https://docquery.fec.gov/dcdev/posted/2058705.fec |
| Del Cielo Media | Defending Our Values PAC | 1026816.00 | 0.00 | 0.00 | 4 | TV - Buy | https://docquery.fec.gov/dcdev/posted/1981393.fec |
| WHISTLESTOP STRATEGIES LLC | American Mission | 986046.81 | 0.00 | 0.00 | 5 | PRINTING / POSTAGE | https://docquery.fec.gov/dcdev/posted/2053672.fec |
| Arena Mail + Digital | Defending Our Values PAC | 859875.00 | 0.00 | 0.00 | 4 | Digital Ad Buy | https://docquery.fec.gov/dcdev/posted/1975047.fec |
| Apex Strategic | Defending Our Values PAC | 699985.00 | 0.00 | 0.00 | 4 | Digital Ad Buy | https://docquery.fec.gov/dcdev/posted/2056666.fec |
| SI Strategies | Defending Our Values PAC | 695570.09 | 0.00 | 0.00 | 21 | Mailers | https://docquery.fec.gov/dcdev/posted/2027592.fec |
| Old Town Media LLC | Latino Victory Fund | 475000.00 | 0.00 | 0.00 | 3 | TV Advertising Buy, Non-Contribution Account | https://docquery.fec.gov/dcdev/posted/1986051.fec |
| MANHATTAN STRATEGIES LLC | Think Big | 338622.44 | 235104.44 | 0.00 | 16 | DIRECT MAIL PRODUCTION / DISTRIBUTION | https://docquery.fec.gov/dcdev/posted/2014388.fec |
| ColdSpark | Defending Our Values PAC | 299518.12 | 0.00 | 0.00 | 4 | Mailers | https://docquery.fec.gov/dcdev/posted/1982724.fec |
| Connector Inc. | Defending Our Values PAC | 279310.74 | 0.00 | 0.00 | 6 | Mailers | https://docquery.fec.gov/dcdev/posted/2007298.fec |
| Cattle Gap Communications | Defending Our Values PAC | 232890.44 | 0.00 | 0.00 | 18 | Mailers | https://docquery.fec.gov/dcdev/posted/2027592.fec |
| The Hamilton Campaign Network, LLC | Latino Victory Fund | 185000.00 | 0.00 | 0.00 | 11 | TV Media Ad Buy, Non-Contribution Account | https://docquery.fec.gov/dcdev/posted/1968761.fec |
| Advocacy Marketing Partners | Defending Our Values PAC | 179500.00 | 0.00 | 0.00 | 1 | Digital Ad Buy | https://docquery.fec.gov/dcdev/posted/1981393.fec |
| PT STRATEGY LLC | American Mission | 140448.00 | 0.00 | 0.00 | 1 | PRINTING / POSTAGE | https://docquery.fec.gov/dcdev/posted/2053672.fec |
| Red Eagle Media Group | Defending Our Values PAC | 92150.00 | 0.00 | 0.00 | 1 | TV-Buy | https://docquery.fec.gov/dcdev/posted/1981393.fec |
| DMGSGD, LLC | Latino Victory Fund | 80000.00 | 0.00 | 0.00 | 5 | Digital Ad Buy, Non-Contribution Account | https://docquery.fec.gov/dcdev/posted/1986051.fec |
| Nueva Network | Latino Victory Fund | 80000.00 | 0.00 | 0.00 | 4 | Non-Contribution Account, Advertising - Radio | https://docquery.fec.gov/dcdev/posted/1968761.fec |
| Dangerboys, LLC dba | Abundant Future | 77023.55 | 0.00 | 0.00 | 3 | TV Ad Production | https://docquery.fec.gov/dcdev/posted/2047581.fec |
| Marvez Strategies | Latino Victory Fund | 70000.00 | 0.00 | 0.00 | 2 | Door-to-Door (GOTV), Non-Contribution Account | https://docquery.fec.gov/dcdev/posted/2000860.fec |
| The Media Company | Abundant Future | 65178.42 | 45000.00 | 0.00 | 1 | Direct Mail Production, Printing, Data and Postage | https://docquery.fec.gov/dcdev/posted/1962725.fec |
| David Binder Research | Abundant Future | 52000.00 | 106000.00 | 0.00 | 1 | Polling | https://docquery.fec.gov/dcdev/posted/2047581.fec |
| Jenga Strategies | Latino Victory Fund | 40000.00 | 30000.00 | 0.00 | 2 | Digital Ad Buy, Non-Contribution Account | https://docquery.fec.gov/dcdev/posted/2000860.fec |
| Jamestown Associates | Defending Our Values PAC | 33298.71 | 0.00 | 0.00 | 5 | Production - TV | https://docquery.fec.gov/dcdev/posted/1981393.fec |
| Glasgow Actions Team LLC | Guardrails Alliance | 30910.48 | 0.00 | 0.00 | 2 | Aerial Ad Production and Buy | https://docquery.fec.gov/dcdev/posted/2023499.fec |
| Gamechangers | Defending Our Values PAC | 27000.00 | 0.00 | 0.00 | 3 | Digital Ad Production | https://docquery.fec.gov/dcdev/posted/2056666.fec |
| Spanish Broadcasting System, Inc. | Latino Victory Fund | 20000.00 | 0.00 | 0.00 | 1 | Advertising - Radio, Non-Contribution Account | https://docquery.fec.gov/dcdev/posted/2000860.fec |
| FP1 Strategies, LLC | Defending Our Values PAC | 15000.00 | 0.00 | 0.00 | 2 | Production - Digital | https://docquery.fec.gov/dcdev/posted/2027592.fec |
| VioX AI Corp | Latino Victory Fund | 15000.00 | 5000.00 | 0.00 | 1 | Texting Services,  Non-Contribution Account | https://docquery.fec.gov/dcdev/posted/2000860.fec |
| Patchwork Creative | Defending Our Values PAC | 12500.00 | 0.00 | 0.00 | 4 | Production - Digital | https://docquery.fec.gov/dcdev/posted/2027592.fec |
| Something Else Strategies LLC | Defending Our Values PAC | 11860.00 | 0.00 | 0.00 | 1 | TV- Production | https://docquery.fec.gov/dcdev/posted/1975047.fec |
| CITY & STATE NY, LLC | Think Big | 10200.00 | 0.00 | 0.00 | 1 | ONLINE ADVERTISING | https://docquery.fec.gov/dcdev/posted/2014935.fec |
| WFW ACTION FUND INC | Defending Our Values PAC | 10000.00 | 0.00 | 0.00 | 1 | Production- Inkind (See Schedule A) | https://docquery.fec.gov/dcdev/posted/2007298.fec |
| Prime Media Partners | Defending Our Values PAC | 8750.00 | 0.00 | 0.00 | 2 | Digital Ad Production | https://docquery.fec.gov/dcdev/posted/1975047.fec |
| Batista Group LLC | Latino Victory Fund | 6000.00 | 0.00 | 0.00 | 1 | GOTV Phone Calls, Contribution Account | https://docquery.fec.gov/dcdev/posted/2000860.fec |
| Siskos Productions | Latino Victory Fund | 1500.00 | 0.00 | 0.00 | 2 | Digital Ad Production, Non-Contribution Account | https://docquery.fec.gov/dcdev/posted/2000860.fec |
