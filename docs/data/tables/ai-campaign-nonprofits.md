# Two nonprofits that gave to the AI political committees

Table `ai-campaign-nonprofits` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One of the two nonprofits that gave the AI political committees the most, with its first tax return.

Note: The returns cover 2025. The gifts to committees run into 2026.

- Rows: 2
- CSV: [ai-campaign-nonprofits.csv](ai-campaign-nonprofits.csv)
- Key: `nonprofit`
- Shown on the site at: `#/analysis/what-the-ai-super-pacs-have-left`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| nonprofit | id | Name of the nonprofit. |
| year_end | date | Last day of the year of the return. |
| gifts_usd | usd | Gifts received in that year. |
| income_usd | usd | All income in that year. |
| spent_usd | usd | Expenses in that year. |
| grants_usd | usd | Grants paid in that year. Part of the expenses. |
| left_usd | usd | Net assets at the end of that year. |
| filed_day | date | Day the return was filed. |
| given_to_committees_usd | usd | Gifts to committees of this site’s list, from the committees’ reports of 2025 and 2026. |
| committees_given | integer | Committees that reported such gifts. |
| first_gift | date | Day of the first such gift. |
| last_gift | date | Day of the last such gift. |
| given_by_committees_usd | usd | Gifts the nonprofit got from committees of the list. |
| given_by_committees_day | date | Day of that gift. |
| largest_vendor | string | Firm the return names as paid over $100,000. |
| largest_vendor_usd | usd | Paid to that firm. |
| vendor_note | string | What the return says about that payment. Exact words. |
| announced | string | Gifts to the nonprofit that a company announced. |
| announced_url | url | The newer announcement. |
| url | url | Address of the tax return as filed. |

## Rows

All 2 rows.

| nonprofit | year_end | gifts_usd | income_usd | spent_usd | grants_usd | left_usd | filed_day | given_to_committees_usd | committees_given | first_gift | last_gift | given_by_committees_usd | given_by_committees_day | largest_vendor | largest_vendor_usd | vendor_note | announced | announced_url | url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Build American AI | 2025-12-31 | 25500000 | 25546073 | 2888153 | 5000 | 22657920 | 2026-11-09 | 4000000.00 | 1 | 2026-10-09 | 2026-10-14 | 500000.00 | 2025-10-09 | Driftwood Strategies LLC | 2581419 | Most of the reported amount went to those vendors at cost and was not retained as compensation. |  |  | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202633139349306618_public.xml |
| Public First Action | 2025-12-31 | 150000 | 150000 | 131053 | 50000 | 18947 | 2026-11-17 | 29834052.67 | 5 | 2025-12-24 | 2026-09-16 | 0.00 |  |  |  |  | Anthropic announced $20 million for Public First Action on Feb. 12, 2026, and another $20 million on July 21. | https://www.anthropic.com/news/donation-public-first-action | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202603219349202255_public.xml |
