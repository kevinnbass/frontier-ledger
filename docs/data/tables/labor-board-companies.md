# Companies at the labor board

Table `labor-board-companies` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One of 33 AI, chip and big tech companies, with or without a charge.

Note: The list of companies is this site’s own. Owned firms with other names, petitions and charges against unions stand in columns of their own.

- Rows: 33
- CSV: [labor-board-companies.csv](labor-board-companies.csv)
- Key: `company`
- Shown on the site at: `#/analysis/ai-companies-at-the-labor-board`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| company | id | Company of the list of 33, by its own name. |
| kind | string | Kind of company, in this site’s words. |
| has_charge | string | Yes if the list since January 2023 has a charge against it under its own name; else None. |
| charges | integer | Charges against it under its own name. |
| charges_2023 | integer | Of these, filed in 2023. |
| charges_2024 | integer | Of these, filed in 2024. |
| charges_2025 | integer | Of these, filed in 2025. |
| charges_2026 | integer | Of these, filed in 2026, to Dec. 23. |
| open | integer | Charges still open on Dec. 25, 2026. |
| settled | integer | Closed with a settlement, or marked by the board as adjusted: the outcome provides for a substantial remedy. The mark does not always mean that this was carried out. |
| withdrawn | integer | Withdrawn, and not marked by the board as adjusted. A private agreement can still exist. |
| dismissed | integer | Closed because the board dismissed the charge. |
| closed_unread | integer | Closed, reason not read: the older copy of the board’s list (August 2026) lacks the charge or still shows it as open. |
| complaints_seen | integer | Open charges with a complaint proven by the papers read. There may be more. |
| rulings_seen | integer | Open charges covered by a ruling of a judge or the board that was read. There may be more. |
| petitions | integer | Petitions at the company under its own name. Not in charges. |
| charges_against_unions | integer | Charges against a union whose case name gives the company as the employer concerned. There may be more that name it only among the parties. Not in charges. |
| charges_owned_firms | integer | Charges against firms it owns that appear under other names. Not in charges. |
| owned_firms | string | These firms, each with its charges. |
| workers | integer | Workers worldwide by the company’s own report, each counted in the company’s own way: Amazon full-time and part-time employees, Apple full-time equivalents, Microsoft people employed full time. For Google the number is that of Alphabet, its parent company. Blank if not read. |
| workers_day | date | Day of that number. |
| workers_url | url | Address of the company’s report with the number of workers. Blank if not read. |
| workers_told | string | The number of workers in words for the page, with the way of counting for Apple and Microsoft and with the parent company if the number is the parent’s; “workers not read” if blank. |
| company_and_workers | string | Name with the number of workers, for the card, with the way of counting for Apple and Microsoft and with the parent company if the number is the parent’s. |

## Rows

All 33 rows.

| company | kind | has_charge | charges | charges_2023 | charges_2024 | charges_2025 | charges_2026 | open | settled | withdrawn | dismissed | closed_unread | complaints_seen | rulings_seen | petitions | charges_against_unions | charges_owned_firms | owned_firms | workers | workers_day | workers_url | workers_told | company_and_workers |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Amazon | Big tech and software | Yes | 593 | 193 | 193 | 104 | 103 | 255 | 29 | 129 | 142 | 38 | 43 | 23 | 4 | 52 | 21 | Whole Foods 21 | 1576000 | 2025-12-31 | https://s2.q4cdn.com/299287126/files/doc_financials/2026/ar/Amazon-2025-Annual-Report.pdf | 1,576,000 workers | Amazon, 1,576,000 workers |
| Apple | Big tech and software | Yes | 69 | 22 | 23 | 8 | 16 | 22 | 5 | 11 | 18 | 13 | 0 | 0 | 4 | 4 | 0 |  | 167000 | 2026-09-26 | https://s2.q4cdn.com/470004039/files/doc_earnings/2026/q4/filing/10K-Q4-2026-as-filed.pdf | 167,000 workers in full-time equivalents | Apple, 167,000 workers in full-time equivalents |
| Tesla | Big tech and software | Yes | 33 | 17 | 10 | 2 | 4 | 5 | 4 | 5 | 19 | 0 | 1 | 1 | 0 | 0 | 0 |  | 134785 | 2025-12-31 | https://ir.tesla.com/_flysystem/s3/sec/000162828026003952/tsla-20251231-gen.pdf | 134,785 workers | Tesla, 134,785 workers |
| Google | Big tech and software | Yes | 26 | 15 | 9 | 0 | 2 | 4 | 8 | 5 | 9 | 0 | 1 | 1 | 1 | 0 | 0 |  | 190820 | 2025-12-31 | https://s206.q4cdn.com/479360582/files/doc_financials/2025/q4/GOOG-10-K-2025.pdf | 190,820 workers at Alphabet, its parent company | Google, 190,820 workers at Alphabet, its parent company |
| Meta | Big tech and software | Yes | 21 | 1 | 10 | 5 | 5 | 11 | 0 | 5 | 3 | 2 | 2 | 1 | 0 | 0 | 0 |  | 78865 | 2025-12-31 | https://s21.q4cdn.com/399680738/files/doc_news/Meta-Reports-Fourth-Quarter-and-Full-Year-2025-Results-2026.pdf | 78,865 workers | Meta, 78,865 workers |
| Microsoft | Big tech and software | Yes | 15 | 0 | 2 | 3 | 10 | 8 | 1 | 0 | 2 | 4 | 0 | 0 | 1 | 0 | 9 | Activision Blizzard 5; ZeniMax Media 4 | 223000 | 2026-06-30 | https://www.microsoft.com/investor/reports/ar26/index.html | 223,000 full-time workers | Microsoft, 223,000 full-time workers |
| SpaceX | Rockets and AI | Yes | 5 | 1 | 2 | 1 | 1 | 1 | 0 | 1 | 3 | 0 | 0 | 0 | 0 | 0 | 0 |  |  |  |  | workers not read | SpaceX |
| Applied Materials | Chips and computers | Yes | 3 | 0 | 0 | 2 | 1 | 0 | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 |  |  |  |  | workers not read | Applied Materials |
| Broadcom | Chips and computers | Yes | 2 | 0 | 1 | 0 | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  |  |  |  | workers not read | Broadcom |
| ASML | Chips and computers | Yes | 1 | 0 | 0 | 0 | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  |  |  |  | workers not read | ASML |
| Dell | Chips and computers | Yes | 1 | 0 | 0 | 0 | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  |  |  |  | workers not read | Dell |
| IBM | Big tech and software | Yes | 1 | 0 | 0 | 0 | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  |  |  |  | workers not read | IBM |
| Intel | Chips and computers | Yes | 1 | 0 | 1 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  |  |  |  | workers not read | Intel |
| Micron | Chips and computers | Yes | 1 | 0 | 0 | 0 | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  |  |  |  | workers not read | Micron |
| Oracle | Big tech and software | Yes | 1 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | 0 |  |  |  |  | workers not read | Oracle |
| Salesforce | Big tech and software | Yes | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | 0 | 0 |  |  |  |  | workers not read | Salesforce |
| Scale AI | AI company | Yes | 1 | 0 | 0 | 0 | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  |  |  |  | workers not read | Scale AI |
| AMD | Chips and computers | None | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  |  |  |  | workers not read | AMD |
| Anthropic | AI company | None | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  |  |  |  | workers not read | Anthropic |
| Arista | Chips and computers | None | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  |  |  |  | workers not read | Arista |
| Arm | Chips and computers | None | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  |  |  |  | workers not read | Arm |
| CoreWeave | AI company | None | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  |  |  |  | workers not read | CoreWeave |
| KLA | Chips and computers | None | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  |  |  |  | workers not read | KLA |
| Lam Research | Chips and computers | None | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  |  |  |  | workers not read | Lam Research |
| Nvidia | Chips and computers | None | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  |  |  |  | workers not read | Nvidia |
| OpenAI | AI company | None | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  |  |  |  | workers not read | OpenAI |
| Palantir | AI company | None | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  |  |  |  | workers not read | Palantir |
| Qualcomm | Chips and computers | None | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  |  |  |  | workers not read | Qualcomm |
| Snowflake | Big tech and software | None | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  |  |  |  | workers not read | Snowflake |
| Super Micro | Chips and computers | None | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  |  |  |  | workers not read | Super Micro |
| TSMC | Chips and computers | None | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  |  |  |  | workers not read | TSMC |
| Vertiv | Chips and computers | None | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  |  |  |  | workers not read | Vertiv |
| xAI | AI company | None | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  |  |  |  | workers not read | xAI |
