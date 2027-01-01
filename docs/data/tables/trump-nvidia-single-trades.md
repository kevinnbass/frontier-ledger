# Single Nvidia trades and chip news

Table `trump-nvidia-single-trades` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One Nvidia trade that looks telling, with the chip decision nearest to it.

Note: Chosen as the trades that look most telling, in both directions. Not a sample.

- Rows: 6
- CSV: [trump-nvidia-single-trades.csv](trump-nvidia-single-trades.csv)
- Key: `trade_id`
- Shown on the site at: `#/analysis/trump-nvidia-trades-and-chip-decisions`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| trade_id | id | The trade in officials-ai-trades. |
| trade_day | date | Day of the trade. |
| transaction | string | purchase or sale, as filed. |
| amount | string | Range as filed. |
| account | string | Account in the annual report. Blank for a trade report. |
| purchases_same_day | integer | Purchases of anything that day in the annual report, all accounts, the repeated one left out. Blank for a trade report. |
| sales_same_day | integer | Sales, by the same rule. |
| other_days_with_as_many_purchases | integer | Other days from Jan. 20 to Dec. 31, 2025, with at least as many purchases. |
| account_securities_purchased | integer | Different securities purchased in the same account that day. |
| account_same_range | string | The others of them in the same range. |
| account_pages | string | Pages of the annual report with that day’s lines of the account. |
| account_first_trade | date | First trade the annual report lists for the account. |
| event_day | date | Day of the event. |
| event | string | What happened that day. |
| days_to_event | integer | Days from the trade to the event. Below zero: the trade came after. |
| event_words | string | Exact words of the report on the event. |
| news_before | string | Exact words on what was public before. |
| news_day | date | Day the change had become public before the trade, if it had. |
| days_since_news | integer | Days from that news to the trade. |
| broker_words | string | Words of the broker on the line, as filed. |
| event_url | url | Address of the paper or report on the event. |
| report_url | url | The President’s report. |
| note | string | What to know about the row. |

## Rows

All 6 rows.

| trade_id | trade_day | transaction | amount | account | purchases_same_day | sales_same_day | other_days_with_as_many_purchases | account_securities_purchased | account_same_range | account_pages | account_first_trade | event_day | event | days_to_event | event_words | news_before | news_day | days_since_news | broker_words | event_url | report_url | note |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 69AEAA-6-224 | 2025-05-06 | purchase | $1,000,001 - $5,000,000 | Investment Account #6 | 227 | 0 | 21 | 226 | AMAZON COM INC, APPLE INC, MICROSOFT CORP | 316 to 323 | 2025-05-06 | 2025-05-07 | The Commerce Department confirmed that it would replace a rule limiting chip exports | 1 | ended 3 percent higher after the news came out on Wednesday | Last week, Reuters reported the Trump administration was working on changes to the rule that would limit global access to AI chips |  |  |  | https://www.koreatimes.co.kr/world/20250508/trump-administration-to-rescind-and-replace-biden-era-global-ai-chip-export-curbs | https://extapps2.oge.gov/201/Presiden.nsf/PAS+Index/69AEAA9D7455ACD585258E27002DDEE1/$FILE/Donald-J-Trump-2026-278ANNUAL.pdf | The formal announcement came on May 13, 2025. |
| 69AEAA-4-442 | 2025-12-04 | sale | $500,001 - $1,000,000 | Investment Account #4 | 64 | 52 | 69 | 14 |  | 253 to 261 | 2025-02-10 | 2025-12-08 | Trump wrote that Nvidia may ship H200 chips to approved customers in China | 4 |  |  |  |  |  | https://truthsocial.com/api/v1/statuses/115686072737425841 | https://extapps2.oge.gov/201/Presiden.nsf/PAS+Index/69AEAA9D7455ACD585258E27002DDEE1/$FILE/Donald-J-Trump-2026-278ANNUAL.pdf |  |
| 405E4E-311 | 2026-01-06 | purchase | $500,001 - $1,000,000 |  |  |  |  |  |  |  |  | 2026-01-13 | Commerce filed the rule on case-by-case review of H200 exports to China | 7 |  |  | 2025-12-08 | 29 | Unsolicited | https://www.federalregister.gov/documents/full_text/text/2026/01/15/2026-00789.txt | https://extapps2.oge.gov/201/Presiden.nsf/PAS+Index/405E4EC4E27BE8D185258DF7002DD1C0/$FILE/Trump%2C%20Donald%20J.-05.08.2026-278T(2).pdf | Trump had made the change public on Dec. 8, 2025. The report marks this line “Unsolicited”. This trade stands in a scanned trade report. What else was traded that day was not counted. |
| 69AEAA-7-6505 | 2025-04-08 | purchase | $100,001 - $250,000 | Investment Account #7 | 327 | 0 | 9 | 327 | ALPHABET INC, AMAZON.COM INC, APPLE INC, MICROSOFT CORP | 393 to 657 | 2025-01-06 | 2025-04-09 | The government told Nvidia that exports of its H20 chips to China need a license | 1 |  |  |  |  |  | https://www.sec.gov/Archives/edgar/data/1045810/000104581025000082/nvda-20250409.htm | https://extapps2.oge.gov/201/Presiden.nsf/PAS+Index/69AEAA9D7455ACD585258E27002DDEE1/$FILE/Donald-J-Trump-2026-278ANNUAL.pdf | Nvidia made this public on April 15, 2025. On April 9, 2025, Trump also paused most of the new tariffs, and Nvidia’s stock closed 19% higher. |
| 69AEAA-6-1627 | 2025-08-18 | purchase | $5,000,001 - $25,000,000 | Investment Account #6 | 274 | 34 | 13 | 274 | APPLE INC, MICROSOFT CORP | 359 to 368 | 2025-05-06 | 2025-08-11 | Trump described a deal with Nvidia for a 15% share on H20 chips for China | -7 |  |  |  |  |  | https://www.govinfo.gov/content/pkg/DCPD-202500841/html/DCPD-202500841.htm | https://extapps2.oge.gov/201/Presiden.nsf/PAS+Index/69AEAA9D7455ACD585258E27002DDEE1/$FILE/Donald-J-Trump-2026-278ANNUAL.pdf | The largest of the Nvidia trades. It came after the decision. |
| AC4353-3022 | 2026-04-17 | sale | $1,000,001 - $5,000,000 |  |  |  |  |  |  |  |  | 2026-04-17 | Cerebras made known licenses to ship its AI systems to the United Arab Emirates | 0 |  |  |  |  |  | https://www.sec.gov/Archives/edgar/data/2021728/000162828026025762/cerebras-sx1april2026.htm | https://extapps2.oge.gov/201/Presiden.nsf/PAS+Index/AC43530823BD60D485258E27002DDEF7/$FILE/Donald-J-Trump-06.25.2026-278T.pdf | The filing came in at 4:22 p.m., after the close of trading. This trade stands in a scanned trade report. What else was traded that day was not counted. |
