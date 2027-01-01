# Gifts by tech company PACs to leadership PACs and party committees

Table `tech-pac-gifts-to-other-committees` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One payment by one of the eight PACs that stopped to a committee that is not a candidate’s own campaign.

Note: Covers January 8, 2021, to December 31, 2022, and for a PAC that first paid one of the 147 later, to the day before. A gift to a party committee or a leadership PAC is not a gift to a member.

- Rows: 644
- CSV: [tech-pac-gifts-to-other-committees.csv](tech-pac-gifts-to-other-committees.csv)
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
| date | date | Day of the payment. |
| during_stop | string | yes if before the PAC’s first gift to the campaign of one of the 147 after the vote. |
| kind | string | Leadership PAC, party committee, joint fundraising committee or other PAC. A leadership PAC is one the commission marks so. |
| committee | string | Committee paid, by its latest name in the commission’s lists, else as filed. |
| committee_id | id | Federal Election Commission number of the committee paid. |
| party | string | Party, for party committees only. |
| paid_usd | usd | Amount paid in dollars. |
| kept_usd | usd | Amount left after later voids. |
| sponsor | string | Person the committee’s registration names as its sponsor. |
| sponsor_url | url | That registration. |
| sponsor_objected | string | yes if the sponsor is one of the 147. For a leadership PAC, not known where no registration read names a sponsor. |
| member | string | Member, for the 147 only. |
| report_url | url | The PAC’s report. |

## Rows

First 20 of 644 rows. The whole table is the CSV.

| gift_id | company | pac_id | date | during_stop | kind | committee | committee_id | party | paid_usd | kept_usd | sponsor | sponsor_url | sponsor_objected | member | report_url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1532013-424BFC2E812D38135D3 | Amazon | C00360354 | 2021-02-10 | yes | Leadership PAC | BUILDING RELATIONSHIPS IN DIVERSE GEOGRAPHIC ENVIRONMENTS PAC (BRIDGE PAC) | C00399196 |  | 5000.00 | 5000.00 | Clyburn James E | https://docquery.fec.gov/dcdev/posted/1702339.fec | no |  | https://docquery.fec.gov/cgi-bin/forms/C00360354/1532013/ |
| 1532013-C7CB07526042851484E | Amazon | C00360354 | 2021-03-25 | yes | Other PAC | EQUALITY PAC | C00550970 |  | 5000.00 | 5000.00 |  |  |  |  | https://docquery.fec.gov/cgi-bin/forms/C00360354/1532013/ |
| 1562724-03237FBF756CC06738E | Amazon | C00360354 | 2021-07-13 | yes | Other PAC | CHC BOLD PAC | C00365536 |  | 5000.00 | 5000.00 |  |  |  |  | https://docquery.fec.gov/cgi-bin/forms/C00360354/1562724/ |
| 1562724-4B524BD89C8570F3424 | Amazon | C00360354 | 2021-07-13 | yes | Other PAC | BLUE DOG POLITICAL ACTION COMMITTEE | C00305318 |  | 5000.00 | 5000.00 |  |  |  |  | https://docquery.fec.gov/cgi-bin/forms/C00360354/1562724/ |
| 1562724-5D49F11943DF22BA456 | Amazon | C00360354 | 2021-07-13 | yes | Other PAC | NEW DEMOCRAT COALITION ACTION FUND | C00409730 |  | 5000.00 | 5000.00 |  |  |  |  | https://docquery.fec.gov/cgi-bin/forms/C00360354/1562724/ |
| 1562724-AC3C3CFC511D44597C2 | Amazon | C00360354 | 2021-07-13 | yes | Other PAC | CONGRESSIONAL BLACK CAUCUS PAC | C00147512 |  | 5000.00 | 5000.00 |  |  |  |  | https://docquery.fec.gov/cgi-bin/forms/C00360354/1562724/ |
| 1562724-63371C3F1C89BF115CE | Amazon | C00360354 | 2021-08-10 | yes | Other PAC | FUTURE FORUM PAC | C00625988 |  | 5000.00 | 5000.00 |  |  |  |  | https://docquery.fec.gov/cgi-bin/forms/C00360354/1562724/ |
| 1562724-5A64007D66B9C608574 | Amazon | C00360354 | 2021-09-21 | yes | Other PAC | ASPIRE PAC | C00506907 |  | 5000.00 | 5000.00 |  |  |  |  | https://docquery.fec.gov/cgi-bin/forms/C00360354/1562724/ |
| 1562724-8E91DE56E8D2D2A69CD | Amazon | C00360354 | 2021-11-10 | yes | Leadership PAC | CA LUV PAC (CALIFORNIA LEADERSHIP UNITED FOR VICTORY PAC) | C00573709 |  | 5000.00 | 5000.00 | Aguilar Pete | https://docquery.fec.gov/dcdev/posted/1679961.fec | no |  | https://docquery.fec.gov/cgi-bin/forms/C00360354/1562724/ |
| 1562724-0FBF2F1C0DEA7076E37 | Amazon | C00360354 | 2021-11-30 | yes | Leadership PAC | ON WISCONSIN PAC, INC. | C00697326 |  | 5000.00 | 5000.00 | STEIL BRYAN GEORGE | https://docquery.fec.gov/dcdev/posted/1530036.fec | no |  | https://docquery.fec.gov/cgi-bin/forms/C00360354/1562724/ |
| 1562724-18836C57D41484F5835 | Amazon | C00360354 | 2021-11-30 | yes | Leadership PAC | SALT CITY PAC | C00608463 |  | 5000.00 | 5000.00 | John Katko | https://docquery.fec.gov/dcdev/posted/1245815.fec | no |  | https://docquery.fec.gov/cgi-bin/forms/C00360354/1562724/ |
| 1562724-1FF020A429CA02DC559 | Amazon | C00360354 | 2021-11-30 | yes | Leadership PAC | LIBERTY FUND; THE | C00521310 |  | 5000.00 | 5000.00 |  |  | not known |  | https://docquery.fec.gov/cgi-bin/forms/C00360354/1562724/ |
| 1562724-2147BD00A5F3218ABA9 | Amazon | C00360354 | 2021-11-30 | yes | Leadership PAC | PAC TO THE FUTURE | C00344234 |  | 5000.00 | 5000.00 | Pelosi Nancy | https://docquery.fec.gov/dcdev/posted/1554545.fec | no |  | https://docquery.fec.gov/cgi-bin/forms/C00360354/1562724/ |
| 1562724-386A913DED786874691 | Amazon | C00360354 | 2021-11-30 | yes | Leadership PAC | COMMON GROUND PAC | C00538835 |  | 5000.00 | 5000.00 | Kaine Timothy Michael | https://docquery.fec.gov/dcdev/posted/1542725.fec | no |  | https://docquery.fec.gov/cgi-bin/forms/C00360354/1562724/ |
| 1562724-66425B7E3EBE143C03A | Amazon | C00360354 | 2021-11-30 | yes | Leadership PAC | VOTE TO ELECT REPUBLICANS NOW PAC | C00431403 |  | 2500.00 | 2500.00 | Vernon Buchanan | https://docquery.fec.gov/dcdev/posted/1538570.fec | no |  | https://docquery.fec.gov/cgi-bin/forms/C00360354/1562724/ |
| 1562724-6E9B1A20AE7933D41BE | Amazon | C00360354 | 2021-11-30 | yes | Leadership PAC | KEYSTONE AMERICA PAC | C00439992 |  | 5000.00 | 5000.00 | Casey Robert Jr. | https://docquery.fec.gov/dcdev/posted/1546452.fec | no |  | https://docquery.fec.gov/cgi-bin/forms/C00360354/1562724/ |
| 1562724-8D3D875D398BEB8C26A | Amazon | C00360354 | 2021-11-30 | yes | Leadership PAC | BRINGING EVERYONE TOGETHER THROUGH ADVOCACY | C00405050 |  | 1000.00 | 0.00 | MCCOLLUM BETTY | https://docquery.fec.gov/dcdev/posted/981951.fec | no |  | https://docquery.fec.gov/cgi-bin/forms/C00360354/1562724/ |
| 1562724-91D5A467D8C8C2CC941 | Amazon | C00360354 | 2021-11-30 | yes | Leadership PAC | LEAD ENCOURAGE ELECT PAC | C00494302 |  | 5000.00 | 5000.00 | Lee Mike Sen. | https://docquery.fec.gov/dcdev/posted/1503287.fec | no |  | https://docquery.fec.gov/cgi-bin/forms/C00360354/1562724/ |
| 1562724-9CF17D7F02512B5AF7B | Amazon | C00360354 | 2021-11-30 | yes | Leadership PAC | JOBS, EDUCATION, & FAMILIES FIRST  JEFF PAC | C00617803 |  | 5000.00 | 5000.00 | Jeffries Hakeem | https://docquery.fec.gov/dcdev/posted/1568417.fec | no |  | https://docquery.fec.gov/cgi-bin/forms/C00360354/1562724/ |
| 1562724-BC384479AD1BB75F735 | Amazon | C00360354 | 2021-11-30 | yes | Leadership PAC | RESTORING OUR DEMOCRACY (ROD PAC) | C00573493 |  | 5000.00 | 0.00 | Davis Rodney L | https://docquery.fec.gov/dcdev/posted/1194253.fec | no |  | https://docquery.fec.gov/cgi-bin/forms/C00360354/1562724/ |
