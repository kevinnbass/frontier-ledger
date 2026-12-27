# AI bills by supporters

Table `congress-ai-bill-backers` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One AI bill of the 119th Congress, with the number of organizations that support, praise or oppose it.

Note: The House and the Senate version are one row. Zero means that none was found.

- Rows: 405
- CSV: [congress-ai-bill-backers.csv](congress-ai-bill-backers.csv)
- Key: `bill_key`
- Shown on the site at: `#/analysis/who-backs-ai-bills-in-congress`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| bill_key | id | Congress and bill, one of the two numbers where it has two. |
| bill | string | Numbers of the bill. |
| bill_numbers | integer | How many bill numbers it has. |
| title | string | Title, cut at 110 characters. |
| supporters | integer | Organizations that say they support it, or that a release lists as supporters. Zero means that none was found. |
| only_praised | integer | Further organizations that a release quotes with praise for it, or that praise it themselves, without a word of support. |
| opponents | integer | Organizations that oppose it. Zero means that none was found. |
| standing | string | What the search found, in one of four groups. |
| release_found | string | Whether a release of a sponsor, cosponsor or committee on the bill was found. |
| web_search | string | Whether the bill was also searched on the open web. |
| result | string | Furthest step reached. |
| share_percent | integer | Percent of the text that stands near a word on AI. Blank where no text was printed yet. |
| share_shown | string | The same percent as shown on the page, or No text yet. |
| on_site_list | string | Whether this site’s list of AI bills has it. |
| congress_url | url | The bill at congress.gov. |

## Rows

First 20 of 405 rows. The whole table is the CSV.

| bill_key | bill | bill_numbers | title | supporters | only_praised | opponents | standing | release_found | web_search | result | share_percent | share_shown | on_site_list | congress_url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| us-119-S1748 | S. 1748 | 1 | Kids Online Safety Act | 600 | 0 | 1 | A group says it supports it | yes | no | Cleared a committee | 11 | 11% | yes | https://www.congress.gov/bill/119th-congress/senate-bill/1748 |
| us-119-HR633 | H.R. 633, S. 146 | 2 | TAKE IT DOWN Act | 232 | 0 | 1 | A group says it supports it | yes | yes | Became law | 9 | 9% | yes | https://www.congress.gov/bill/119th-congress/house-bill/633 |
| us-119-HR8623 | H.R. 8623, S. 3062 | 2 | GUARD Act | 67 | 0 | 2 | A group says it supports it | yes | no | Cleared a committee | 74 | 74% | yes | https://www.congress.gov/bill/119th-congress/house-bill/8623 |
| us-119-HR6356 | H.R. 6356, S. 3308 | 2 | Artificial Intelligence Civil Rights Act of 2025 | 64 | 0 | 0 | A group says it supports it | yes | no | No committee vote | 55 | 55% | yes | https://www.congress.gov/bill/119th-congress/house-bill/6356 |
| us-119-HR6646 | H.R. 6646, S. 2488 | 2 | Empowering App-Based Workers Act | 63 | 0 | 0 | A group says it supports it | yes | no | No committee vote | 29 | 29% | yes | https://www.congress.gov/bill/119th-congress/house-bill/6646 |
| us-119-HR7223 | H.R. 7223, S. 4985 | 2 | Language Access for All Act of 2026 | 49 | 0 | 0 | A group says it supports it | yes | yes | No committee vote | 14 | 14% | yes | https://www.congress.gov/bill/119th-congress/house-bill/7223 |
| us-119-HR10210 | H.R. 10210 | 1 | Doctors Not AI Act of 2026 | 48 | 0 | 0 | A group says it supports it | yes | yes | No committee vote | 86 | 86% | yes | https://www.congress.gov/bill/119th-congress/house-bill/10210 |
| us-119-HR8915 | H.R. 8915, S. 4591 | 2 | NO FAKES Act of 2026 | 42 | 0 | 14 | A group says it supports it | yes | no | Cleared a committee | 52 | 52% | yes | https://www.congress.gov/bill/119th-congress/house-bill/8915 |
| us-119-S3813 | S. 3813 | 1 | CLEAR Act | 34 | 0 | 0 | A group says it supports it | yes | no | No committee vote | 64 | 64% | yes | https://www.congress.gov/bill/119th-congress/senate-bill/3813 |
| us-119-HR5078 | H.R. 5078 | 1 | PILLAR Act | 33 | 0 | 0 | A group says it supports it | yes | no | Passed one chamber | 63 | 63% | yes | https://www.congress.gov/bill/119th-congress/house-bill/5078 |
| us-119-HR2794 | H.R. 2794, S. 1367 | 2 | NO FAKES Act of 2025 | 29 | 0 | 1 | A group says it supports it | yes | no | No committee vote | 58 | 58% | yes | https://www.congress.gov/bill/119th-congress/house-bill/2794 |
| us-119-HR10530 | H.R. 10530, S. 5549 | 2 | Quality Educator Partnership Act | 29 | 0 | 0 | A group says it supports it | yes | no | No committee vote | 6 | 6% | yes | https://www.congress.gov/bill/119th-congress/house-bill/10530 |
| us-119-HR5079 | H.R. 5079 | 1 | Widespread Information Management for the Welfare of Infrastructure and Government Act | 29 | 0 | 0 | A group says it supports it | yes | no | Cleared a committee | 29 | 29% | yes | https://www.congress.gov/bill/119th-congress/house-bill/5079 |
| us-119-S5518 | S. 5518 | 1 | Make AI Work for Americans Act | 29 | 0 | 0 | A group says it supports it | yes | no | No committee vote | 38 | 38% | yes | https://www.congress.gov/bill/119th-congress/senate-bill/5518 |
| us-119-HR9619 | H.R. 9619 | 1 | People-First Chatbot Act | 28 | 2 | 0 | A group says it supports it | yes | no | No committee vote | 67 | 67% | yes | https://www.congress.gov/bill/119th-congress/house-bill/9619 |
| us-119-HR7399 | H.R. 7399, S. 278 | 2 | Kids Off Social Media Act | 27 | 0 | 1 | A group says it supports it | yes | no | Cleared a committee | 2 | 2% | yes | https://www.congress.gov/bill/119th-congress/house-bill/7399 |
| us-119-HR3562 | H.R. 3562, S. 1837 | 2 | DEFIANCE Act of 2025 | 26 | 0 | 0 | A group says it supports it | yes | no | Passed one chamber | 9 | 9% | yes | https://www.congress.gov/bill/119th-congress/house-bill/3562 |
| us-119-HR4302 | H.R. 4302, S. 322 | 2 | Improving Atmospheric River Forecasts Act | 26 | 0 | 0 | A group says it supports it | yes | no | No committee vote | 14 | 14% | yes | https://www.congress.gov/bill/119th-congress/house-bill/4302 |
| us-119-S2750 | S. 2750 | 1 | SANDBOX Act | 25 | 1 | 82 | A group says it supports it | yes | yes | No committee vote | 37 | 37% | yes | https://www.congress.gov/bill/119th-congress/senate-bill/2750 |
| us-119-S4199 | S. 4199 | 1 | Youth AI Privacy Act | 25 | 0 | 0 | A group says it supports it | yes | no | Cleared a committee | 64 | 64% | yes | https://www.congress.gov/bill/119th-congress/senate-bill/4199 |
