# What the companies’ committees paid for

Table `company-committee-spending` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One candidate, firm or group that one of three committees spent money on.

Note: This is spending out of money the companies and others gave. It must not be added to the gifts.

- Rows: 25
- CSV: [company-committee-spending.csv](company-committee-spending.csv)
- Key: `row_key`
- Shown on the site at: `#/analysis/company-money-in-california`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| row_key | id | Committee, payee or candidate, and kind. |
| committee_id | id | California’s number for the committee. |
| committee | string | Committee that paid. |
| paid_for | string | Candidate, or the firm or group paid. |
| office | string | Office sought. Blank for firms and groups. |
| direction | string | For or against the candidate. Blank for firms and groups. |
| kind | string | Advertising, a gift to the campaign, or the kind of cost. A refund is negative. |
| entries | integer | Entries added up. |
| first_day | date | Day of the first payment added up here. |
| last_day | date | Last entry. For candidates, from regular reports to Oct. 17, 2026 and 24-hour reports after it. |
| amount_usd | usd | Sum of the payments, as filed. |
| last_url | url | Report with the last entry. |

## Rows

All 25 rows.

| row_key | committee_id | committee | paid_for | office | direction | kind | entries | first_day | last_day | amount_usd | last_url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1478581\|David Penaloza\|Advertising | 1478581 | California Leads | David Penaloza | State Assembly, District 68 | For | Advertising | 28 | 2026-03-27 | 2026-10-23 | 2766414.61 | https://cal-access.sos.ca.gov/PDFGen/pdfgen.prg?filingid=3216954&amendid=0 |
| 1478581\|Andrae Gonzales\|Advertising | 1478581 | California Leads | Andrae Gonzales | State Assembly, District 35 | For | Advertising | 34 | 2026-04-10 | 2026-10-06 | 2556406.14 | https://cal-access.sos.ca.gov/PDFGen/pdfgen.prg?filingid=3215909&amendid=0 |
| 1483390\|Scott Sakakihara\|Advertising | 1483390 | Meta’s own committee | Scott Sakakihara | State Senate, District 10 | For | Advertising | 17 | 2026-05-18 | 2026-05-28 | 1335520.32 | https://cal-access.sos.ca.gov/PDFGen/pdfgen.prg?filingid=3180613&amendid=0 |
| 1478581\|Ed Musgrove\|Advertising | 1478581 | California Leads | Ed Musgrove | State Senate, District 40 | For | Advertising | 21 | 2026-04-13 | 2026-05-26 | 1302055.00 | https://cal-access.sos.ca.gov/PDFGen/pdfgen.prg?filingid=3179837&amendid=0 |
| 1478581\|Mark Pulido\|Advertising | 1478581 | California Leads | Mark Pulido | State Assembly, District 67 | For | Advertising | 11 | 2026-04-13 | 2026-05-08 | 1260592.27 | https://cal-access.sos.ca.gov/PDFGen/pdfgen.prg?filingid=3156786&amendid=1 |
| 1478581\|Greg Wallis\|Advertising | 1478581 | California Leads | Greg Wallis | State Assembly, District 47 | For | Advertising | 12 | 2026-09-11 | 2026-10-06 | 1078618.00 | https://cal-access.sos.ca.gov/PDFGen/pdfgen.prg?filingid=3215909&amendid=0 |
| 1478581\|Brian Goldsmith\|Advertising | 1478581 | California Leads | Brian Goldsmith | State Senate, District 24 | For | Advertising | 5 | 2026-10-14 | 2026-10-14 | 1057109.50 | https://cal-access.sos.ca.gov/PDFGen/pdfgen.prg?filingid=3215909&amendid=0 |
| 1478581\|Ayanna Davis\|Advertising | 1478581 | California Leads | Ayanna Davis | State Assembly, District 65 | For | Advertising | 11 | 2026-04-13 | 2026-05-05 | 1010362.04 | https://cal-access.sos.ca.gov/PDFGen/pdfgen.prg?filingid=3156786&amendid=1 |
| 1483390\|Xavier Becerra\|Advertising | 1483390 | Meta’s own committee | Xavier Becerra | Governor | For | Advertising | 5 | 2026-10-20 | 2026-10-26 | 999066.00 | https://cal-access.sos.ca.gov/PDFGen/pdfgen.prg?filingid=3219094&amendid=0 |
| 1478581\|Annalisa Perea\|Advertising | 1478581 | California Leads | Annalisa Perea | State Assembly, District 31 | For | Advertising | 10 | 2026-04-13 | 2026-05-05 | 962422.97 | https://cal-access.sos.ca.gov/PDFGen/pdfgen.prg?filingid=3156786&amendid=1 |
| 1478581\|Darshana Patel\|Advertising | 1478581 | California Leads | Darshana Patel | State Assembly, District 76 | For | Advertising | 4 | 2026-10-09 | 2026-10-09 | 870807.00 | https://cal-access.sos.ca.gov/PDFGen/pdfgen.prg?filingid=3215909&amendid=0 |
| 1478581\|Sara Hernandez\|Advertising | 1478581 | California Leads | Sara Hernandez | State Senate, District 26 | For | Advertising | 11 | 2026-09-11 | 2026-09-15 | 828919.44 | https://cal-access.sos.ca.gov/PDFGen/pdfgen.prg?filingid=3199644&amendid=0 |
| 1478581\|Tony Strickland\|Advertising | 1478581 | California Leads | Tony Strickland | State Senate, District 36 | For | Advertising | 7 | 2026-10-06 | 2026-10-12 | 622570.00 | https://cal-access.sos.ca.gov/PDFGen/pdfgen.prg?filingid=3215909&amendid=0 |
| 1483390\|Annalisa Perea\|Advertising | 1483390 | Meta’s own committee | Annalisa Perea | State Assembly, District 31 | For | Advertising | 8 | 2026-05-18 | 2026-05-27 | 377498.34 | https://cal-access.sos.ca.gov/PDFGen/pdfgen.prg?filingid=3180613&amendid=0 |
| 1478581\|Laurie Davies\|Advertising | 1478581 | California Leads | Laurie Davies | State Assembly, District 74 | For | Advertising | 5 | 2026-10-06 | 2026-10-06 | 356035.00 | https://cal-access.sos.ca.gov/PDFGen/pdfgen.prg?filingid=3215909&amendid=0 |
| 1483390\|Andrae Gonzales\|Advertising | 1483390 | Meta’s own committee | Andrae Gonzales | State Assembly, District 35 | For | Advertising | 7 | 2026-05-18 | 2026-05-27 | 350387.93 | https://cal-access.sos.ca.gov/PDFGen/pdfgen.prg?filingid=3180613&amendid=0 |
| 1483390\|Rick Chavez Zbur\|Advertising | 1483390 | Meta’s own committee | Rick Chavez Zbur | State Assembly, District 51 | For | Advertising | 3 | 2026-05-18 | 2026-05-26 | 281763.48 | https://cal-access.sos.ca.gov/PDFGen/pdfgen.prg?filingid=3180613&amendid=0 |
| 1483390\|David Alvarez\|Advertising | 1483390 | Meta’s own committee | David Alvarez | State Assembly, District 80 | For | Advertising | 4 | 2026-05-18 | 2026-05-26 | 276485.27 | https://cal-access.sos.ca.gov/PDFGen/pdfgen.prg?filingid=3180613&amendid=0 |
| 1478581\|Esmeralda Soria\|Advertising | 1478581 | California Leads | Esmeralda Soria | State Senate, District 14 | For | Advertising | 3 | 2026-05-15 | 2026-05-15 | 115045.00 | https://cal-access.sos.ca.gov/PDFGen/pdfgen.prg?filingid=3156786&amendid=1 |
| 1478581\|David Penaloza\|Gift to the campaign | 1478581 | California Leads | David Penaloza | State Assembly, District 68 | For | Gift to the campaign | 1 | 2026-04-27 | 2026-04-27 | 100000.00 | https://cal-access.sos.ca.gov/PDFGen/pdfgen.prg?filingid=3156786&amendid=1 |
| 1478581\|Avelino Valencia\|Advertising | 1478581 | California Leads | Avelino Valencia | State Senate, District 34 | For | Advertising | 5 | 2026-05-15 | 2026-05-18 | 72570.00 | https://cal-access.sos.ca.gov/PDFGen/pdfgen.prg?filingid=3179837&amendid=0 |
| 1486064\|PCI Campaigns, Inc.\|Petition firm | 1486064 | The coalition OpenAI sponsors | PCI Campaigns, Inc. |  |  | Petition firm | 1 | 2026-02-04 | 2026-02-04 | 3000000.00 | https://cal-access.sos.ca.gov/PDFGen/pdfgen.prg?filingid=3147426&amendid=0 |
| 1486064\|Parents and Kids Safe AI Coalition - Advocacy\|Its own advocacy arm | 1486064 | The coalition OpenAI sponsors | Parents and Kids Safe AI Coalition - Advocacy |  |  | Its own advocacy arm | 1 | 2026-03-18 | 2026-03-18 | 3000000.00 | https://cal-access.sos.ca.gov/PDFGen/pdfgen.prg?filingid=3147426&amendid=0 |
| 1486064\|All other payments\|Other | 1486064 | The coalition OpenAI sponsors | All other payments |  |  | Consultants, polls, lawyers and other costs | 13 | 2026-02-18 | 2026-06-04 | 423421.43 | https://cal-access.sos.ca.gov/PDFGen/pdfgen.prg?filingid=3173395&amendid=0 |
| 1486064\|PCI Campaigns, Inc.\|Refund | 1486064 | The coalition OpenAI sponsors | PCI Campaigns, Inc. |  |  | Refund | 1 | 2026-02-12 | 2026-02-12 | -2840000.00 | https://cal-access.sos.ca.gov/PDFGen/pdfgen.prg?filingid=3147426&amendid=0 |
