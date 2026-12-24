# Backers of bills for a government check of AI models

Table `model-testing-bills-gifts` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One sponsor or cosponsor of six bills that would have a government body test or evaluate an AI model.

Note: Personal gifts, PAC gifts and lobbyists’ gifts stay in separate columns because they come from different givers. The six bills are the study’s choice.

- Rows: 12
- CSV: [model-testing-bills-gifts.csv](model-testing-bills-gifts.csv)
- Key: `bioguide`
- Shown on the site at: `#/analysis/model-testing-bills-gifts`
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
| bills | list | The bills of the six that the member sponsors or cosponsors. |
| power | string | The strongest thing one of those bills would let the government do. |
| employee_usd | usd | Gifts since Jan. 1, 2025 to the member’s linked committees from people whose filings name Anthropic, after refunds. |
| employee_gifts | integer | Number of those gifts. |
| pac_usd | usd | Gifts from AnthroPAC to the linked committees, through Sept. 30, 2026. |
| lobbyist_usd | usd | Personal gifts by lobbyists named on Anthropic’s lobbying reports, through June 30, 2026. |

## Rows

All 12 rows.

| member_key | member | bioguide | chamber | state | party | bills | power | employee_usd | employee_gifts | pac_usd | lobbyist_usd |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| warner | Mark R. Warner | W000805 | Senate | VA | D | S. 5576 \| S. 5061 | Access before release | 133100.00 | 26 | 2500.00 | 2000.00 |
| blumenthal | Richard Blumenthal | B001277 | Senate | CT | D | S. 2938 | Can block a release | 107000.00 | 16 | 3500.00 | 0.00 |
| schiff | Adam B. Schiff | S001150 | Senate | CA | D | S. 5856 | Can block a release | 99500.00 | 15 | 3500.00 | 0.00 |
| schatz | Brian Schatz | S001194 | Senate | HI | D | S. 5576 | Access before release | 62500.00 | 18 | 3500.00 | 1500.00 |
| lawler | Michael Lawler | L000599 | House | NY | R | H.R. 10981 | Can block a release | 60357.14 | 7 | 0.00 | 4000.00 |
| barrett | Tom Barrett | B001321 | House | MI | R | H.R. 9965 | Testing program only | 50000.00 | 3 | 2500.00 | 500.00 |
| maloy | Celeste Maloy | M001228 | House | UT | R | H.R. 9965 | Testing program only | 35000.00 | 10 | 0.00 | 0.00 |
| gottheimer | Josh Gottheimer | G000583 | House | NJ | D | H.R. 10981 | Can block a release | 24000.00 | 6 | 0.00 | 0.00 |
| hawley | Josh Hawley | H001089 | Senate | MO | R | S. 2938 | Can block a release | 7000.00 | 1 | 0.00 | 1000.00 |
| kim | Andy Kim | K000394 | Senate | NJ | D | S. 5576 | Access before release | 500.00 | 1 | 0.00 | 7500.00 |
| blackburn | Marsha Blackburn | B001243 | Senate | TN | R | S. 2938 | Can block a release | 0.00 | 0 | 0.00 | 0.00 |
| jacobs | Sara Jacobs | J000305 | House | CA | D | H.R. 9965 | Testing program only | 0.00 | 0 | 0.00 | 0.00 |
