# Interests map: large gifts

Table `ai-interest-large-gifts` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One large gift by a company of the map, or by a person who leads it, to a political group.

Note: A person’s gift is that person’s money.

- Rows: 8
- CSV: [ai-interest-large-gifts.csv](ai-interest-large-gifts.csv)
- Key: `evidence_id`
- Shown on the site at: `#/analysis/ai-company-interests-map`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| evidence_id | id | Number of the line of evidence. |
| company | string | Name of the company. |
| company_key | string | Company, short. |
| amount_usd | usd | Sum of the gift or gifts in dollars. |
| words | string | Who paid whom, in one line. |
| whose_money | string | company, or people’s own. |
| stated_purpose | string | Purpose the group or the company names. |
| day | string | Day of the gift, or first and last day. |
| day_words | string | The day in words. |
| filing | string | Kind of paper that shows the gift. |
| source_url | url | Address of the source. |

## Rows

All 8 rows.

| evidence_id | company | company_key | amount_usd | words | whose_money | stated_purpose | day | day_words | filing | source_url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| E2794 | Andreessen Horowitz | a16z | 50000000.00 | A16Z Capital Management, LLC paid Leading the Future | company | To grow “pro-AI candidates.” Company money. | 2025-08-22 to 2026-02-11 | Aug. 22, 2025 to Feb. 11, 2026 | FEC filing | https://www.fec.gov/data/committee/C00916114/?cycle=2026 |
| E2796 | OpenAI | openai | 25000000.00 | Greg Brockman $12,500,000 and Anna Brockman $12,500,000 paid Leading the Future | people’s own | Same group. Their own money. OpenAI says it “does not direct the activities” of the group. | 2025-09-12 | Sept. 12, 2025 | FEC filing | https://www.fec.gov/data/committee/C00916114/?cycle=2026 |
| E2805 | Anthropic | anthropic | 40000000.00 | Anthropic to Public First Action, announced in two parts of $20 million each | company | AI safeguards. Company money. The page of July says that both parts make $40 million. | 2026-02-12 to 2026-07-21 | Feb. 12, 2026 to July 21, 2026 | Anthropic | https://www.anthropic.com/news/donation-public-first-action |
| E2808 | Meta | meta | 45000000.00 | Meta Platforms, Inc. paid the American Technology Excellence Project | company | Candidates who “advocate for AI progress, and promote parental oversight.” Company money. | 2025-09-24 | Sept. 24, 2025 | IRS Form 8872 | https://forms.irs.gov/app/pod/basicSearch/search |
| E2809 | Meta | meta | 17000000.00 | Meta paid its California committee | company | “To support/oppose candidates and measures in California.” Company money. A news report gives $20 million. | 2025-08 to 2026-08-25 | August 2025 to Aug. 25, 2026 | state filing | https://cal-access.sos.ca.gov/PDFGen/pdfgen.prg?filingid=3114594&amendid=0 |
| E2811 | Meta | meta | 5050000.00 | Meta paid California Leads | company | To “support/oppose candidates.” Company money. | 2025-05 to 2026-09 | May 2025 to September 2026 | state filing | https://cal-access.sos.ca.gov/PDFGen/pdfgen.prg?filingid=3105161&amendid=0 |
| E2813 | Google | google | 13000000.00 | Google paid California Leads | company | To “support/oppose candidates.” Company money. | 2025-05 to 2026-09 | May 2025 to September 2026 | state filing | https://cal-access.sos.ca.gov/PDFGen/pdfgen.prg?filingid=3105161&amendid=0 |
| E2800 | OpenAI | openai | 10000000.00 | OpenAI paid the Parents and Kids Safe AI Coalition | company | A ballot measure on children and AI in California. Company money. | 2026 | 2026 | state filing (Cal-Access) | https://cal-access.sos.ca.gov/ |
