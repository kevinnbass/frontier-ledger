# AI labs in yearly reports by kind

Table `yearly-report-names-by-kind` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One kind of mention in reports filed in 2026, with the number of operating companies for each lab.

Note: A company can be in several kinds, so the numbers do not add up to the number of companies.

- Rows: 14
- CSV: [yearly-report-names-by-kind.csv](yearly-report-names-by-kind.csv)
- Key: `row_id`
- Shown on the site at: `#/analysis/yearly-reports-that-name-ai-labs`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| row_id | id | Form and a letter for the kind of mention. |
| form | string | Form of the yearly report: 10-K, which most companies in the United States use, or 20-F, which is only for foreign companies. |
| kind | string | What the report says of the lab. |
| anthropic | integer | Number of operating companies that say it of Anthropic. |
| anthropic_largest | string | 10-K: the three largest of the companies counted for Anthropic, by the value of shares held by outsiders. 20-F: all of them where there are at most three, blank otherwise. |
| openai | integer | Number of operating companies that say it of OpenAI. |
| openai_largest | string | 10-K: the three largest of the companies counted for OpenAI, by the value of shares held by outsiders. 20-F: all of them where there are at most three, blank otherwise. |

## Rows

All 14 rows.

| row_id | form | kind | anthropic | anthropic_largest | openai | openai_largest |
| --- | --- | --- | --- | --- | --- | --- |
| 10-k-b | 10-K | Uses its models or works with it | 21 | IBM, Roper Technologies, Veeva Systems | 37 | Microsoft, Roper Technologies, Atlassian |
| 10-k-r | 10-K | Names it in a risk | 5 | Roper Technologies, NetApp, CleanSpark | 20 | NVIDIA, Microsoft, Robinhood Markets |
| 10-k-c | 10-K | Names it as a rival | 5 | Reddit, Doximity, Rimini Street | 9 | Reddit, Pinterest, Doximity |
| 10-k-s | 10-K | Sells to it or builds for it | 2 | Amazon, Hut 8 | 4 | Microsoft, AMD, CoreWeave |
| 10-k-o | 10-K | Owns a stake, lent money or plans to | 1 | Amazon | 3 | NVIDIA, Microsoft, Eightco Holdings |
| 10-k-l | 10-K | Court case or settlement | 3 | Meta, News Corp, John Wiley & Sons | 2 | The New York Times Company, Ziff Davis |
| 10-k-e | 10-K | Only an example or other mention | 2 | MaxLinear, Glidelogic | 11 | Shopify, Etsy, MaxLinear |
| 20-f-b | 20-F | Uses its models or works with it | 6 |  | 20 |  |
| 20-f-r | 20-F | Names it in a risk | 6 |  | 8 |  |
| 20-f-c | 20-F | Names it as a rival | 3 | Perion Network, Rezolve AI, trivago | 4 |  |
| 20-f-s | 20-F | Sells to it or builds for it | 0 |  | 2 | SK Telecom, Sportradar Group AG |
| 20-f-o | 20-F | Owns a stake, lent money or plans to | 1 | SK Telecom | 0 |  |
| 20-f-l | 20-F | Court case or settlement | 0 |  | 0 |  |
| 20-f-e | 20-F | Only an example or other mention | 0 |  | 5 |  |
