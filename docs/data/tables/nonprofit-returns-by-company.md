# Which AI companies have a nonprofit’s tax return

Table `nonprofit-returns-by-company` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One AI company and whether a nonprofit’s yearly tax return was found for it.

Note: Searched by name in the tax agency’s releases through December 17, 2026. A return not found may still exist.

- Rows: 4
- CSV: [nonprofit-returns-by-company.csv](nonprofit-returns-by-company.csv)
- Key: `company`
- Shown on the site at: `#/analysis/openai-nonprofit-return`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| company | id | Name of the AI company. |
| body | string | Body the search was made for. |
| kind | string | What it is by its own papers. |
| return_found | string | Whether a yearly return of a tax-exempt group was found for 2023, 2024 or 2025. |
| searched_through | date | Day of the tax agency’s last release searched. |
| source_words | string | Exact words of the paper. |
| source_day | date | Day of the paper. |
| later_day | date | Day of a later paper that changes what the company is. Blank where there is none. |
| later_words | string | Exact words of that later paper. |
| source_url | url | Address of the paper that the row rests on. |

## Rows

All 4 rows.

| company | body | kind | return_found | searched_through | source_words | source_day | later_day | later_words | source_url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| OpenAI | OpenAI Foundation | nonprofit | yes | 2026-12-17 | THE FOUNDATION IS EXEMPT FROM FEDERAL INCOME TAXATION UNDER SECTION 501(C)(3) OF THE INTERNAL REVENUE CODE | 2026-11-13 |  |  | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202613179349302576_public.xml |
| Anthropic | Long-Term Benefit Trust | noncharitable trust | none found | 2026-12-17 | The LTBT is organized as a common law “noncharitable purpose trust” under Delaware law | 2026-11-18 |  |  | https://www.sec.gov/Archives/edgar/data/2130357/000162828026074944/anthropicpbc-424b4.htm |
| xAI | xAI | company with investors | none found | 2026-12-17 | xAI completed its upsized Series E funding round, exceeding the $15 billion targeted round size, and raised $20 billion. | 2026-01-06 | 2026-02-02 | SpaceX announced today that it has acquired xAI. | https://spacexsi.com/news/series-e |
| Meta | Meta Platforms, Inc. | company with investors | none found | 2026-12-17 | total dividend and dividend equivalent payments were $1.34 billion and $5.32 billion for the fourth quarter and full year 2025, respectively. | 2026-01-28 |  |  | https://investor.atmeta.com/investor-news/press-release-details/2026/Meta-Reports-Fourth-Quarter-and-Full-Year-2025-Results/default.aspx |
