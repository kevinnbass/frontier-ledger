# Gifts by tech company PACs to candidates

Table `tech-pac-gifts-to-candidates` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One payment by a company’s PAC to a candidate’s own campaign committee.

Note: Covers 19 PACs from January 1, 2019, to November 23, 2026. kept_usd is what is left after voids and refunds the PAC reported.

- Rows: 13043
- CSV: [tech-pac-gifts-to-candidates.csv](tech-pac-gifts-to-candidates.csv)
- Key: `gift_id`
- Shown on the site at: `#/analysis/tech-pacs-and-the-147`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| gift_id | id | Number of the report and of the line in it. |
| company | string | Company whose PAC paid. |
| pac_id | id | Federal Election Commission number of the PAC. |
| period | string | 2019-2020, 2021-2022 or 2023-2026. |
| date | date | Day of the payment. |
| committee | string | Committee paid, by its latest name in the Federal Election Commission’s lists. Some campaigns later became PACs. |
| committee_id | id | Federal Election Commission number of the committee paid. Where the number filed does not fit the printed name, the number of the committee that booked the gift. |
| paid_usd | usd | Amount paid in dollars. |
| kept_usd | usd | Amount left after later voids and refunds. |
| voted_to_object | string | yes if the candidate is one of the 147. |
| bioguide | id | Congress’s identifier for the member, for the 147 only. |
| member | string | Member, for the 147 only. |
| report_url | url | The PAC’s report. |

## Rows

First 20 of 13043 rows. The whole table is the CSV.

| gift_id | company | pac_id | period | date | committee | committee_id | paid_usd | kept_usd | voted_to_object | bioguide | member | report_url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1344655-32FD2235025F9E146AF | Amazon | C00360354 | 2019-2020 | 2019-01-17 | CORY GARDNER FOR SENATE | C00492454 | 5000.00 | 5000.00 | no |  |  | https://docquery.fec.gov/cgi-bin/forms/C00360354/1344655/ |
| 1344655-EBA7E5D35A5F86F55D9 | Amazon | C00360354 | 2019-2020 | 2019-01-17 | CORY GARDNER FOR SENATE | C00492454 | 5000.00 | 5000.00 | no |  |  | https://docquery.fec.gov/cgi-bin/forms/C00360354/1344655/ |
| 1344655-C4D565E73A93FF37AF8 | Amazon | C00360354 | 2019-2020 | 2019-02-08 | CUMMINGS FOR CONGRESS CAMPAIGN COMMITTEE | C00310318 | 5000.00 | 0.00 | no |  |  | https://docquery.fec.gov/cgi-bin/forms/C00360354/1344655/ |
| 1344655-08A1DD32F8AF0FEB677 | Amazon | C00360354 | 2019-2020 | 2019-03-11 | KAREN BASS FOR CONGRESS | C00476523 | 5000.00 | 5000.00 | no |  |  | https://docquery.fec.gov/cgi-bin/forms/C00360354/1344655/ |
| 1344655-2DBE150FF1E15CF47A3 | Amazon | C00360354 | 2019-2020 | 2019-03-11 | THE REED COMMITTEE | C00238907 | 5000.00 | 5000.00 | no |  |  | https://docquery.fec.gov/cgi-bin/forms/C00360354/1344655/ |
| 1344655-3BA808E0683CC3C6CF8 | Amazon | C00360354 | 2019-2020 | 2019-03-11 | HIMES FOR CONGRESS | C00434191 | 2500.00 | 2500.00 | no |  |  | https://docquery.fec.gov/cgi-bin/forms/C00360354/1344655/ |
| 1344655-647A57D840A74DA80B6 | Amazon | C00360354 | 2019-2020 | 2019-03-11 | ANN WAGNER FOR CONGRESS | C00495846 | 2000.00 | 2000.00 | no |  |  | https://docquery.fec.gov/cgi-bin/forms/C00360354/1344655/ |
| 1344655-78291EFA79C93221124 | Amazon | C00360354 | 2019-2020 | 2019-03-11 | MICHAEL WALTZ FOR CONGRESS | C00666396 | 1000.00 | 1000.00 | no |  |  | https://docquery.fec.gov/cgi-bin/forms/C00360354/1344655/ |
| 1344655-7C41693A2C9994A3807 | Amazon | C00360354 | 2019-2020 | 2019-03-11 | JEFFRIES FOR CONGRESS | C00503052 | 1000.00 | 1000.00 | no |  |  | https://docquery.fec.gov/cgi-bin/forms/C00360354/1344655/ |
| 1344655-8E9F89AB980EF08898B | Amazon | C00360354 | 2019-2020 | 2019-03-11 | CLARKE FOR CONGRESS | C00415331 | 5000.00 | 0.00 | no |  |  | https://docquery.fec.gov/cgi-bin/forms/C00360354/1344655/ |
| 1344655-AFFE6F071DEB859A37F | Amazon | C00360354 | 2019-2020 | 2019-03-11 | BRIAN FITZPATRICK FOR ALL OF US | C00607416 | 1000.00 | 1000.00 | no |  |  | https://docquery.fec.gov/cgi-bin/forms/C00360354/1344655/ |
| 1344655-C1B7D7873C03C55264E | Amazon | C00360354 | 2019-2020 | 2019-03-11 | ROBIN KELLY FOR CONGRESS | C00539866 | 2500.00 | 2500.00 | no |  |  | https://docquery.fec.gov/cgi-bin/forms/C00360354/1344655/ |
| 1344655-EEF52FEE6187B172BC2 | Amazon | C00360354 | 2019-2020 | 2019-03-11 | MARCIA FUDGE FOR CONGRESS | C00454694 | 2500.00 | 2500.00 | no |  |  | https://docquery.fec.gov/cgi-bin/forms/C00360354/1344655/ |
| 1344655-0909B7517FE3458760C | Amazon | C00360354 | 2019-2020 | 2019-03-19 | JEFF DUNCAN FOR CONGRESS | C00460550 | 1000.00 | 1000.00 | yes | D000615 | Jeff Duncan | https://docquery.fec.gov/cgi-bin/forms/C00360354/1344655/ |
| 1344655-162818A6823888DDFAC | Amazon | C00360354 | 2019-2020 | 2019-03-19 | NITA LOWEY FOR CONGRESS | C00219881 | 5000.00 | 5000.00 | no |  |  | https://docquery.fec.gov/cgi-bin/forms/C00360354/1344655/ |
| 1344655-1F341F2E4E27ADBAB04 | Amazon | C00360354 | 2019-2020 | 2019-03-19 | WALKER 4 NC | C00543231 | 1000.00 | 1000.00 | no |  |  | https://docquery.fec.gov/cgi-bin/forms/C00360354/1344655/ |
| 1344655-344A6EE41C7FDD57F6E | Amazon | C00360354 | 2019-2020 | 2019-03-19 | DOGGETT FOR CONGRESS | C00286500 | 1000.00 | 1000.00 | no |  |  | https://docquery.fec.gov/cgi-bin/forms/C00360354/1344655/ |
| 1344655-3D49A601C7A2A7C8440 | Amazon | C00360354 | 2019-2020 | 2019-03-19 | THORNBERRY FOR CONGRESS COMMITTEE | C00286187 | 5000.00 | 5000.00 | no |  |  | https://docquery.fec.gov/cgi-bin/forms/C00360354/1344655/ |
| 1344655-40504ABAC351E566671 | Amazon | C00360354 | 2019-2020 | 2019-03-19 | SHAHEEN FOR SENATE | C00457325 | 1000.00 | 1000.00 | no |  |  | https://docquery.fec.gov/cgi-bin/forms/C00360354/1344655/ |
| 1344655-4A8579B6B72FFDAA4A2 | Amazon | C00360354 | 2019-2020 | 2019-03-19 | THOMAS MASSIE FOR CONGRESS | C00509729 | 1000.00 | 1000.00 | no |  |  | https://docquery.fec.gov/cgi-bin/forms/C00360354/1344655/ |
