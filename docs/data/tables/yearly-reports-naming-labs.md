# Yearly reports that name AI labs

Table `yearly-reports-naming-labs` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One company, one year and one lab, Anthropic or OpenAI, that the company names in its yearly report.

Note: Index from 2023 through Dec. 23, 2026. Search run Dec. 24, 2026. Amendments are joined. A mention is not a deal. kinds is blank for OpenAI before 2026: those passages were counted, not sorted.

- Rows: 332
- CSV: [yearly-reports-naming-labs.csv](yearly-reports-naming-labs.csv)
- Key: `row_id`
- Shown on the site at: `#/analysis/yearly-reports-that-name-ai-labs`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| row_id | id | Lab, company number and year of filing. |
| company | string | Company, in a short form of its name. |
| cik | id | Number that the Securities and Exchange Commission gives the company. |
| lab | string | The AI lab that the report names: Anthropic or OpenAI. |
| year_filed | year | Year in which the report was filed, not the business year it covers. |
| form | string | Form of the yearly report: 10-K, which most companies in the United States use, or 20-F, which is only for foreign companies. |
| company_type | string | Operating company, fund or trust, or shell company (a company with no business of its own). |
| kinds | string | What the report says of the lab, all kinds, separated by semicolons. Blank for OpenAI before 2026, where the passages were not sorted. |
| passages | integer | Number of different paragraphs or table rows that name the lab. |
| year_end | date | Last day of the business year that the report covers. |
| filed | date | Day on which the report was filed. |
| note | string | Says so where an amendment names the lab, alone or beside the report. Blank otherwise. |
| stands_in | string | Where the name stands: main report, or annual report attached as an exhibit. |
| public_float_usd | usd | Market value in dollars of the shares held by outsiders, as the cover of the 10-K prints it. Two classes of shares are added. Blank for the 20-F and where the cover prints no value or zero. |
| filing_url | url | Address of the filing at the Securities and Exchange Commission. |
| names_both | string | yes where the company names both labs in the reports of that year. Blank otherwise. |
| risk_or_rival_in_risks | string | Lab named in a risk or as a current or potential rival in the risk section. Blank otherwise or before review. |

## Rows

First 20 of 332 rows. The whole table is the CSV.

| row_id | company | cik | lab | year_filed | form | company_type | kinds | passages | year_end | filed | note | stands_in | public_float_usd | filing_url | names_both | risk_or_rival_in_risks |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| anthropic-1018724-2024 | Amazon | 1018724 | Anthropic | 2024 | 10-K | Operating company | Owns a stake, lent money or plans to; Supply or plans to work together | 2 | 2023-12-31 | 2024-02-02 |  | Main report | 1183684965587 | https://www.sec.gov/Archives/edgar/data/1018724/000101872424000008/amzn-20231231.htm |  |  |
| anthropic-1838163-2024 | Brand Engagement Network | 1838163 | Anthropic | 2024 | 10-K | Operating company | Model use, compatibility or other work beyond supply | 1 | 2023-12-31 | 2024-04-01 |  | Main report | 47697082 | https://www.sec.gov/Archives/edgar/data/1838163/000119312524083577/d786732d10k.htm |  |  |
| anthropic-1873722-2024 | Bubblr | 1873722 | Anthropic | 2024 | 10-K | Operating company | Names it as a current or potential rival | 1 | 2023-12-31 | 2024-03-20 |  | Main report | 14426210 | https://www.sec.gov/Archives/edgar/data/1873722/000149315224010665/form10-k.htm | yes |  |
| anthropic-1577526-2024 | C3.ai | 1577526 | Anthropic | 2024 | 10-K | Operating company | Only an example or other mention | 1 | 2024-04-30 | 2024-06-18 |  | Main report | 1700000000 | https://www.sec.gov/Archives/edgar/data/1577526/000162828024028786/ai-20240430.htm | yes |  |
| anthropic-1364954-2024 | Chegg | 1364954 | Anthropic | 2024 | 10-K | Operating company | Names it as a current or potential rival | 3 | 2023-12-31 | 2024-02-20 |  | Main report | 998567864 | https://www.sec.gov/Archives/edgar/data/1364954/000136495424000009/chgg-20231231.htm | yes | yes |
| anthropic-789019-2024 | Microsoft | 789019 | Anthropic | 2024 | 10-K | Operating company | Names it as a current or potential rival | 1 | 2024-06-30 | 2024-07-30 |  | Main report | 2800000000000 | https://www.sec.gov/Archives/edgar/data/789019/000095017024087843/msft-20240630.htm | yes |  |
| anthropic-1338940-2024 | Perion Network | 1338940 | Anthropic | 2024 | 20-F | Operating company | Names it as a current or potential rival | 3 | 2023-12-31 | 2024-04-08 |  | Main report |  | https://www.sec.gov/Archives/edgar/data/1338940/000117891324001251/zk2431117.htm |  | yes |
| anthropic-1015650-2024 | SK Telecom | 1015650 | Anthropic | 2024 | 20-F | Operating company | Owns a stake, lent money or plans to; Model use, compatibility or other work beyond supply | 2 | 2023-12-31 | 2024-04-29 |  | Main report |  | https://www.sec.gov/Archives/edgar/data/1015650/000119312524119709/d610408d20f.htm |  |  |
| anthropic-1935172-2024 | Xiao-I | 1935172 | Anthropic | 2024 | 20-F | Operating company | Names it as a current or potential rival | 1 | 2023-12-31 | 2024-04-30 |  | Main report |  | https://www.sec.gov/Archives/edgar/data/1935172/000121390024037684/ea0204016-20f_xiaoicorp.htm | yes |  |
| anthropic-1018724-2025 | Amazon | 1018724 | Anthropic | 2025 | 10-K | Operating company | Owns a stake, lent money or plans to; Supply or plans to work together | 3 | 2024-12-31 | 2025-02-07 |  | Main report | 1815014489485 | https://www.sec.gov/Archives/edgar/data/1018724/000101872425000004/amzn-20241231.htm |  |  |
| anthropic-1372612-2025 | Box | 1372612 | Anthropic | 2025 | 10-K | Operating company | Model use, compatibility or other work beyond supply | 1 | 2025-01-31 | 2025-03-10 |  | Main report | 3900000000 | https://www.sec.gov/Archives/edgar/data/1372612/000095017025036261/box-20250131.htm | yes |  |
| anthropic-1838163-2025 | Brand Engagement Network | 1838163 | Anthropic | 2025 | 10-K | Operating company | Model use, compatibility or other work beyond supply | 1 | 2024-12-31 | 2025-03-31 |  | Main report | 33400000 | https://www.sec.gov/Archives/edgar/data/1838163/000183816325000005/bnai-20241231.htm |  |  |
| anthropic-1577526-2025 | C3.ai | 1577526 | Anthropic | 2025 | 10-K | Operating company | Only an example or other mention | 1 | 2025-04-30 | 2025-06-23 |  | Main report | 1500000000 | https://www.sec.gov/Archives/edgar/data/1577526/000162828025032604/ai-20250430.htm | yes |  |
| anthropic-1364954-2025 | Chegg | 1364954 | Anthropic | 2025 | 10-K | Operating company | Names it as a current or potential rival | 3 | 2024-12-31 | 2025-02-24 |  | Main report | 319717961 | https://www.sec.gov/Archives/edgar/data/1364954/000136495425000013/chgg-20241231.htm | yes | yes |
| anthropic-1127475-2025 | Digital Brand Media & Marketing Group | 1127475 | Anthropic | 2025 | 10-K | Operating company | Model use, compatibility or other work beyond supply | 2 | 2025-08-31 | 2025-11-28 |  | Main report | 1297828 | https://www.sec.gov/Archives/edgar/data/1127475/000118518525001887/dbmm10k083125.htm | yes |  |
| anthropic-1505952-2025 | Domo | 1505952 | Anthropic | 2025 | 10-K | Operating company | Model use, compatibility or other work beyond supply | 1 | 2025-01-31 | 2025-04-04 |  | Main report | 266500000 | https://www.sec.gov/Archives/edgar/data/1505952/000150595225000045/domo-20250131.htm | yes |  |
| anthropic-1707753-2025 | Elastic | 1707753 | Anthropic | 2025 | 10-K | Operating company | Model use, compatibility or other work beyond supply | 1 | 2025-04-30 | 2025-06-10 |  | Main report | 8300000000 | https://www.sec.gov/Archives/edgar/data/1707753/000170775325000021/estc-20250430.htm | yes |  |
| anthropic-1441816-2025 | MongoDB | 1441816 | Anthropic | 2025 | 10-K | Operating company | Model use, compatibility or other work beyond supply | 1 | 2025-01-31 | 2025-03-21 |  | Main report | 18000000000 | https://www.sec.gov/Archives/edgar/data/1441816/000144181625000057/mdb-20250131.htm |  |  |
| anthropic-1902733-2025 | nCino | 1902733 | Anthropic | 2025 | 10-K | Operating company | Model use, compatibility or other work beyond supply | 1 | 2025-01-31 | 2025-04-01 |  | Main report | 2400000000 | https://www.sec.gov/Archives/edgar/data/1902733/000190273325000026/ncno-20250131.htm |  |  |
| anthropic-1513845-2025 | Nebius Group | 1513845 | Anthropic | 2025 | 20-F | Operating company | Supply or plans to work together | 1 | 2024-12-31 | 2025-04-30 |  | Main report |  | https://www.sec.gov/Archives/edgar/data/1513845/000155837025005991/nbis-20241231x20f.htm |  |  |
