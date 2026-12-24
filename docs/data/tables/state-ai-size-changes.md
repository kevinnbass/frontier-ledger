# How size lines changed

Table `state-ai-size-changes` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One change of a size line, between versions of a bill or by a later law.

Note: Only the size line is compared. Other parts of the bill can have changed as well.

- Rows: 29
- CSV: [state-ai-size-changes.csv](state-ai-size-changes.csv)
- Key: `change_id`
- Shown on the site at: `#/analysis/state-ai-bills-size-lines`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| measure_id | state-ai-size-lines | measure_id | 29 | 0 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| change_id | id | The bill, with /law added where a later law made the change. |
| measure_id | id | State, session and bill, such as ca-20252026-SB53. |
| step | string | between versions of the bill, or law changed by a later law. |
| state | string | Name of the state. |
| bill | string | Number of the bill as the state writes it. |
| earlier_day | date | Day of the earlier text. |
| earlier | string | The rule in the earlier text, in plain words. |
| later_day | date | Day of the later text. |
| later | string | The rule in the later text, in plain words. |
| effect | string | By the size line alone: fewer firms bound, more firms bound, or changed which firms are bound. Line came with new duties: the text before had no such duties. |
| status | string | Last step on record, such as Became law or Died. No final vote also covers bills still open. |
| bill_url | url | Official page of the bill. |

## Rows

All 29 rows.

| change_id | measure_id | step | state | bill | earlier_day | earlier | later_day | later | effect | status | bill_url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| ca-20232024-AB2877 | ca-20232024-AB2877 | between versions of the bill | California | AB 2877 | 2024-04-18 | All developers of AI for important decisions | 2024-04-30 | Only those above the size tests of the state’s privacy law | fewer firms bound | Passed one chamber | https://leginfo.legislature.ca.gov/faces/billNavClient.xhtml?bill_id=202320240AB2877 |
| co-2024-SB205 | co-2024-SB205 | between versions of the bill | Colorado | SB 24-205 | 2024-04-10 | All firms that use AI for important decisions | 2024-05-02 | Firms under 50 staff exempt from some duties | fewer firms bound | Became law | https://leg.colorado.gov/bills/sb24-205 |
| ca-20232024-SB1047 | ca-20232024-SB1047 | between versions of the bill | California | SB 1047 | 2024-05-16 | Models trained with more than 10^26 operations, or of similar ability | 2024-06-05 | Only if the training also cost over $100 million | fewer firms bound | Vetoed | https://leginfo.legislature.ca.gov/faces/billNavClient.xhtml?bill_id=202320240SB1047 |
| ca-20232024-AB2930 | ca-20232024-AB2930 | between versions of the bill | California | AB 2930 | 2024-06-03 | Firms under 25 staff exempt from some duties | 2024-06-24 | Firms under 55 staff exempt from them | fewer firms bound | Passed one chamber | https://leginfo.legislature.ca.gov/faces/billNavClient.xhtml?bill_id=202320240AB2930 |
| hi-2025-HB639 | hi-2025-HB639 | between versions of the bill | Hawaii | HB 639 | 2025-01-17 | All businesses that use chatbots | 2025-02-05 | Small businesses free if they did not know, until notice | fewer firms bound | No final vote, session over | https://capitol.hawaii.gov/session/archives/measure_indiv_Archives.aspx?billtype=HB&billnumber=639&year=2025 |
| ct-2025-SB1292 | ct-2025-SB1292 | between versions of the bill | Connecticut | SB 1292 | 2025-02-13 | AI data centers of one megawatt or more must report energy use | 2025-03-18 | Duty dropped for a state study | fewer firms bound | No final vote, session over | https://www.cga.ct.gov/asp/cgabillstatus/cgabillstatus.asp?selBillType=Bill&bill_num=SB1292&which_year=2025 |
| ca-20252026-SB295 | ca-20252026-SB295 | between versions of the bill | California | SB 295 | 2025-04-10 | Firms with $5 million a year or more must disclose pricing by algorithm | 2025-05-05 | Duty dropped | fewer firms bound | Voted down | https://leginfo.legislature.ca.gov/faces/billNavClient.xhtml?bill_id=202520260SB295 |
| pa-20252026-SB939 | pa-20252026-SB939 | between versions of the bill | Pennsylvania | SB 939 | 2025-07-14 | Data centers of 50 megawatts or more must report to a state office | 2026-02-04 | Duty dropped. The line stays for permits | fewer firms bound | No final vote, session over | https://www.palegis.us/legislation/bills/2025/sb939 |
| tn-20252026-SB2171 | tn-20252026-SB2171 | between versions of the bill | Tennessee | SB 2171 | 2026-02-02 | Chatbot providers from $25 million a year and developers from $500 million | 2026-04-07 | Chatbot providers only, in a committee’s text the Senate never voted on | fewer firms bound | No final vote, session over | https://wapp.capitol.tn.gov/apps/BillInfo/Default?BillNumber=SB2171&ga=114 |
| tn-20252026-HB1898 | tn-20252026-HB1898 | between versions of the bill | Tennessee | HB 1898 | 2026-01-22 | Chatbot providers from $25 million a year and developers from $500 million | 2026-04-16 | Chatbot providers only | fewer firms bound | Passed one chamber | https://wapp.capitol.tn.gov/apps/BillInfo/Default?BillNumber=HB1898&ga=114 |
| sc-20252026-S896 | sc-20252026-S896 | between versions of the bill | South Carolina | S 896 | 2026-02-05 | All chatbot providers | 2026-05-06 | Only those with 50,000 monthly users or more | fewer firms bound | No final vote, session over | https://www.scstatehouse.gov/billsearch.php?billnumbers=896&session=126&summary=B |
| ca-20252026-AB1018 | ca-20252026-AB1018 | between versions of the bill | California | AB 1018 | 2026-08-21 | All firms that use AI for important decisions must let people correct data and appeal | 2026-08-28 | Only firms with more than 25 staff must | fewer firms bound | Passed one chamber | https://leginfo.legislature.ca.gov/faces/billNavClient.xhtml?bill_id=202520260AB1018 |
| ca-20252026-SB1119 | ca-20252026-SB1119 | between versions of the bill | California | SB 1119 | 2026-08-17 | All companies that run companion chatbots | 2026-08-28 | Those under $500 million a year free of the safety report and audit until 2032 | fewer firms bound | Became law | https://leginfo.legislature.ca.gov/faces/billNavClient.xhtml?bill_id=202520260SB1119 |
| ny-20252026-A9396 | ny-20252026-A9396 | between versions of the bill | New York | A 9396 | 2025-12-19 | Food stores over 15,000 square feet | 2026-05-28 | Food stores over 10,000 square feet | more firms bound | Replaced by its twin | https://www.nysenate.gov/legislation/bills/2025/A9396 |
| ny-20252026-S8616 | ny-20252026-S8616 | between versions of the bill | New York | S 8616 | 2025-12-12 | Food stores over 15,000 square feet | 2026-05-29 | Food stores over 10,000 square feet | more firms bound | Passed one chamber | https://www.nysenate.gov/legislation/bills/2025/S8616 |
| ca-20232024-SB942 | ca-20232024-SB942 | between versions of the bill | California | SB 942 | 2024-05-16 | Businesses that offer an AI system with over 1 million monthly users | 2024-06-20 | Those who make such a system | changed which firms are bound | Became law | https://leginfo.legislature.ca.gov/faces/billNavClient.xhtml?bill_id=202320240SB942 |
| nm-2025-HB60 | nm-2025-HB60 | between versions of the bill | New Mexico | HB 60 | 2025-01-09 | Under 50 staff exempt | 2025-02-25 | Exempt only if fewer than 50 consumers are affected | changed which firms are bound | Died | http://www.nmlegis.gov/Legislation/Legislation?chamber=H&legType=B&legNo=60&year=25 |
| il-20252026-HB3506 | il-20252026-HB3506 | between versions of the bill | Illinois | HB 3506 | 2025-02-07 | One model trained for $100 million or more | 2025-03-20 | One model for $5 million, and $100 million on all models in 12 months | changed which firms are bound | No final vote, session open | https://ilga.gov/Legislation/BillStatus?DocNum=3506&GAID=18&DocTypeID=HB&LegId=162191&SessionID=114 |
| ca-20252026-SB53 | ca-20252026-SB53 | between versions of the bill | California | SB 53 | 2025-02-27 | Developers that trained one model for $100 million or more | 2025-09-05 | Safety plans from developers over $500 million a year, a line set on Sept. 2, 2025. On Sept. 5 smaller ones got some duties again | changed which firms are bound | Became law | https://leginfo.legislature.ca.gov/faces/billNavClient.xhtml?bill_id=202520260SB53 |
| wa-20252026-HB1170 | wa-20252026-HB1170 | between versions of the bill | Washington | HB 1170 | 2026-01-20 | Developers over $500 million a year (the first text of 2025 had 1 million users) | 2026-03-04 | Makers of AI with over 1 million monthly users | changed which firms are bound | Became law | https://app.leg.wa.gov/billsummary/?BillNumber=1170&Year=2025&Initiative=false |
| ca-20232024-AB331 | ca-20232024-AB331 | between versions of the bill | California | AB 331 | 2023-01-30 | No duties yet | 2023-03-16 | Duties for firms that use AI for important decisions, with under 25 staff exempt from some | line came with new duties | Died | https://leginfo.legislature.ca.gov/faces/billNavClient.xhtml?bill_id=202320240AB331 |
| ca-20232024-SB1154 | ca-20232024-SB1154 | between versions of the bill | California | SB 1154 | 2024-02-14 | A report by the Attorney General | 2024-03-18 | Pricing rules for all, and disclosure by firms with $5 million a year or more | line came with new duties | No final vote, session over | https://leginfo.legislature.ca.gov/faces/billNavClient.xhtml?bill_id=202320240SB1154 |
| ca-20232024-AB2655 | ca-20232024-AB2655 | between versions of the bill | California | AB 2655 | 2024-02-14 | No duties for platforms | 2024-03-21 | Duties for platforms with 1 million California users or more | line came with new duties | Became law | https://leginfo.legislature.ca.gov/faces/billNavClient.xhtml?bill_id=202320240AB2655 |
| ca-20252026-SB420 | ca-20252026-SB420 | between versions of the bill | California | SB 420 | 2025-02-18 | Principles, no duties | 2025-03-26 | Duties for makers and users of AI for important decisions, with 50 staff or fewer exempt | line came with new duties | Text replaced, then law on another subject | https://leginfo.legislature.ca.gov/faces/billNavClient.xhtml?bill_id=202520260SB420 |
| wa-20252026-SB6284 | wa-20252026-SB6284 | between versions of the bill | Washington | SB 6284 | 2026-01-22 | Firms that use the AI: under 50 staff exempt from some duties | 2026-02-03 | Makers of the AI added, those under 50 staff exempt. Small users exempt from other duties than before | line came with new duties | No final vote, session over | https://app.leg.wa.gov/billsummary/?BillNumber=6284&Year=2025&Initiative=false |
| il-20252026-SB315 | il-20252026-SB315 | between versions of the bill | Illinois | SB 315 | 2025-01-24 | A small change to a lending law | 2026-05-21 | Safety plans and audits for developers over $500 million a year, some duties for smaller ones | line came with new duties | Became law | https://ilga.gov/Legislation/BillStatus?DocNum=315&GAID=18&DocTypeID=SB&LegId=157797&SessionID=114 |
| ny-20252026-S6953/law | ny-20252026-S6953 | law changed by a later law | New York | S 6953 | 2025-12-19 | Developers that spent over $100 million on training | 2026-03-27 | Developers over $500 million a year (S 8828) | changed which firms are bound | Became law | https://www.nysenate.gov/legislation/bills/2025/S8828 |
| co-2024-SB205/law | co-2024-SB205 | law changed by a later law | Colorado | SB 24-205 | 2024-05-17 | Firms under 50 staff exempt from some duties, due from June 30, 2026 | 2026-05-14 | No size line in the law that replaces it (SB 26-189) | more firms bound | Became law | https://leg.colorado.gov/bills/sb26-189 |
| ca-20232024-SB942/law | ca-20232024-SB942 | law changed by a later law | California | SB 942 | 2024-09-19 | Makers of AI with over 1 million monthly users | 2026-09-30 | All makers of AI that generates content (SB 1000) | more firms bound | Became law | https://leginfo.legislature.ca.gov/faces/billNavClient.xhtml?bill_id=202520260SB1000 |
