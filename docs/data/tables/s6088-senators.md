# Gifts to the senators on S. 6088 and four committee leaders

Table `s6088-senators` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One of eight senators on S. 6088 or four Armed Services Committee leaders, with gifts since Jan. 1, 2025 by the employer the giver named.

Note: Gifts come from people, not from the companies. The thirteen other firms are AMD, Amazon, Apple, Dell, Google, Intel, Meta, Micron, Microsoft, Nvidia, OpenAI, Oracle and Qualcomm. PAC gifts are in columns of their own and are not added to personal gifts. The study counts through June 30, 2026. This site added every later report on file on Dec. 23, 2026, by the study’s rules. No refund to one of these givers was found on the committees’ reports.

- Rows: 12
- CSV: [s6088-senators.csv](s6088-senators.csv)
- Key: `bioguide`
- Shown on the site at: `#/analysis/s6088-senators`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| bioguide | members | bioguide | 12 | 0 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| member_key | id | The site’s short key for the member, used in the address of the member’s page. |
| member | string | The member’s name as the site shows it. |
| bioguide | id | The member’s Bioguide ID. |
| chamber | string | House or Senate on the site’s roster date. |
| state | string | Two-letter postal code. |
| party | string | D means Democrat, R Republican and I independent. |
| group | string | Why the member is in the table: on the bill, or a leader of an Armed Services Committee whom trade groups wrote to in September 2026. |
| anthropic_direct_usd | usd | Gifts straight to the member’s campaign or leadership PAC from people whose filings name Anthropic. |
| anthropic_joint_usd | usd | The member’s own share of such people’s gifts to joint fundraising committees, before costs. |
| anthropic_usd | usd | The two columns before this one, added. |
| other_firms_direct_usd | usd | Direct gifts from people who name one of the thirteen other firms. |
| other_firms_joint_usd | usd | The member’s own share of those people’s joint fundraising gifts, before costs. |
| other_firms_usd | usd | The two columns before this one, added. |
| anthropac_usd | usd | Receipts from AnthroPAC after refunds, as the receiving committees list them. AnthroPAC’s own report has one more gift, to Pete Ricketts. |
| other_pacs_usd | usd | Receipts from the PACs the study found for the thirteen firms, after refunds. |
| period_from | date | First date counted. |
| campaign_reports_through | date | Last day of the newest report of the member’s campaign committee on file on Dec. 23, 2026. |
| leadership_reports_through | date | The same for the member’s leadership PAC. With two, the earlier day. |
| bill | id | The bill the page is about. |
| passed_senate | date | Day the Senate passed it. |
| passed_house | date | Day the House passed it. |
| house_yeas | integer | Votes for the bill in the House. |
| house_nays | integer | Votes against the bill in the House. |

## Rows

All 12 rows.

| member_key | member | bioguide | chamber | state | party | group | anthropic_direct_usd | anthropic_joint_usd | anthropic_usd | other_firms_direct_usd | other_firms_joint_usd | other_firms_usd | anthropac_usd | other_pacs_usd | period_from | campaign_reports_through | leadership_reports_through | bill | passed_senate | passed_house | house_yeas | house_nays |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cotton | Tom Cotton | C001095 | Senate | AR | R | Sponsor or cosponsor | 38500.00 | 43000.00 | 81500.00 | 16200.00 | 13000.00 | 29200.00 | 2500.00 | 45500.00 | 2025-01-01 | 2026-11-23 | 2026-11-23 | S. 6088 | 2026-12-20 | 2026-12-21 | 331 | 0 |
| ricketts | Pete Ricketts | R000618 | Senate | NE | R | Sponsor or cosponsor | 500.00 | 101000.00 | 101500.00 | 35750.00 | 6500.00 | 42250.00 | 0.00 | 36500.00 | 2025-01-01 | 2026-11-23 | 2026-11-23 | S. 6088 | 2026-12-20 | 2026-12-21 | 331 | 0 |
| banks | Jim Banks | B001299 | Senate | IN | R | Sponsor or cosponsor | 7000.00 | 8000.00 | 15000.00 | 500.00 | 47.50 | 547.50 | 2500.00 | 11500.00 | 2025-01-01 | 2026-09-30 | 2026-11-23 | S. 6088 | 2026-12-20 | 2026-12-21 | 331 | 0 |
| kennedy | John Kennedy | K000393 | Senate | LA | R | Sponsor or cosponsor | 0.00 | 0.00 | 0.00 | 3197.17 | 0.00 | 3197.17 | 0.00 | 1000.00 | 2025-01-01 | 2026-09-30 | 2026-11-23 | S. 6088 | 2026-12-20 | 2026-12-21 | 331 | 0 |
| mccormick | David McCormick | M001243 | Senate | PA | R | Sponsor or cosponsor | 0.00 | 91000.00 | 91000.00 | 1500.00 | 0.00 | 1500.00 | 2000.00 | 25000.00 | 2025-01-01 | 2026-09-30 | 2026-11-23 | S. 6088 | 2026-12-20 | 2026-12-21 | 331 | 0 |
| schumer | Charles E. Schumer | S000148 | Senate | NY | D | Sponsor or cosponsor | 0.00 | 0.00 | 0.00 | 314.00 | 0.00 | 314.00 | 3500.00 | 37500.00 | 2025-01-01 | 2026-09-30 | 2026-11-23 | S. 6088 | 2026-12-20 | 2026-12-21 | 331 | 0 |
| warren | Elizabeth Warren | W000817 | Senate | MA | D | Sponsor or cosponsor | 0.00 | 0.00 | 0.00 | 8221.30 | 0.00 | 8221.30 | 0.00 | 0.00 | 2025-01-01 | 2026-09-30 | 2026-11-23 | S. 6088 | 2026-12-20 | 2026-12-21 | 331 | 0 |
| kim | Andy Kim | K000394 | Senate | NJ | D | Sponsor or cosponsor | 0.00 | 500.00 | 500.00 | 11750.00 | 0.00 | 11750.00 | 0.00 | 0.00 | 2025-01-01 | 2026-09-30 | 2026-11-23 | S. 6088 | 2026-12-20 | 2026-12-21 | 331 | 0 |
| wicker | Roger F. Wicker | W000437 | Senate | MS | R | Armed Services leader | 37000.00 | 5000.00 | 42000.00 | 1000.00 | 0.00 | 1000.00 | 0.00 | 21500.00 | 2025-01-01 | 2026-09-30 | 2026-11-23 | S. 6088 | 2026-12-20 | 2026-12-21 | 331 | 0 |
| reed | Jack Reed | R000122 | Senate | RI | D | Armed Services leader | 52000.00 | 0.00 | 52000.00 | 24000.00 | 0.00 | 24000.00 | 3500.00 | 68500.00 | 2025-01-01 | 2026-11-23 | 2026-11-23 | S. 6088 | 2026-12-20 | 2026-12-21 | 331 | 0 |
| rogers | Mike Rogers | R000575 | House | AL | R | Armed Services leader | 45000.00 | 0.00 | 45000.00 | 13500.00 | 0.00 | 13500.00 | 6500.00 | 7000.00 | 2025-01-01 | 2026-11-23 | 2026-11-23 | S. 6088 | 2026-12-20 | 2026-12-21 | 331 | 0 |
| smith | Adam Smith | S000510 | House | WA | D | Armed Services leader | 65000.00 | 0.00 | 65000.00 | 72047.00 | 0.00 | 72047.00 | 2000.00 | 33000.00 | 2025-01-01 | 2026-11-23 | 2026-11-23 | S. 6088 | 2026-12-20 | 2026-12-21 | 331 | 0 |
