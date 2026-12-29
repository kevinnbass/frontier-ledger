# Quoted SEC staff comments and the answers

Table `sec-letters-quotes` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One quoted SEC staff comment and what the company answered.

Note: One for each subject and company, chosen by this site.

- Rows: 15
- CSV: [sec-letters-quotes.csv](sec-letters-quotes.csv)
- Key: `quote_id`
- Shown on the site at: `#/analysis/sec-letters-to-ai-companies`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| quote_id | id | Company and subject. |
| company | string | Short name of the company. |
| subject | string | Subject of the comment. |
| letter_day | date | Day of the letter. |
| number | integer | Number of the comment in the letter. |
| quotation | string | Exact words of the staff, at most forty. |
| answer | string | The company’s answer in this site’s words. |
| answer_words | string | Exact words of the answer. |
| answer_day | date | Day of the answer. |
| url | url | Address of the letter that holds the comment. |
| answer_url | url | Address of the company’s answer at the SEC. |

## Rows

All 15 rows.

| quote_id | company | subject | letter_day | number | quotation | answer | answer_words | answer_day | url | answer_url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Anthropic, governance | Anthropic | Governance | 2026-06-26 | 29 | Please provide a materially complete discussion of the Long-Term Benefit Trust (LTBT), the trustees and the scope of the LTBT authority. | It said it had added how the trustees and directors are chosen and removed. The length of the trustees’ terms was still open. | certain governance terms, including the length of the trustees' terms, are still under consideration | 2026-07-10 | https://www.sec.gov/Archives/edgar/data/2130357/000000000026006426/filename1.pdf | https://www.sec.gov/Archives/edgar/data/2130357/000162827926000862/filename1.htm |
| SpaceX, governance | SpaceX | Governance | 2026-06-02 | 1 | Specifically, it remains unclear to us whether the Texas Business Court would have jurisdiction over Exchange Act claims. | It said it had revised the page. | the disclosure on page 63 of Amendment No. 2 has been revised to address the Staff's comment | 2026-06-03 | https://www.sec.gov/Archives/edgar/data/1181412/000000000026005581/filename1.pdf | https://www.sec.gov/Archives/edgar/data/1181412/000162828026040379/filename1.htm |
| CoreWeave, governance | CoreWeave | Governance | 2025-01-13 | 12 | quantify the number of shares of Class A common stock subject to outstanding stock options to purchase shares of your Class A common stock held by your Co-Founders and the potential impact on their voting power. | It said it had revised the page. | the Company has revised page 72 of Draft No. 2 | 2025-01-22 | https://www.sec.gov/Archives/edgar/data/1769628/000000000025000329/filename1.pdf | https://www.sec.gov/Archives/edgar/data/1769628/000095012325000509/filename1.htm |
| Anthropic, revenue words | Anthropic | Revenue words | 2026-06-26 | 9 | Please revise to ensure references to Run-Rate Revenue are balanced with disclosure that such revenue may not be sustainable, considering the challenges in retaining customers given the nature of your pricing model | It said it had revised the text. It declined to print which share of the figure comes from pay-by-use contracts. | such disclosure would not provide investors with material additional information | 2026-07-10 | https://www.sec.gov/Archives/edgar/data/2130357/000000000026006426/filename1.pdf | https://www.sec.gov/Archives/edgar/data/2130357/000162827926000862/filename1.htm |
| SpaceX, revenue words | SpaceX | Revenue words | 2026-04-24 | 47 | Please revise to further explain when the remaining 68% will be recognized as revenue, on a quantitative basis using time bands that would be most appropriate or by using qualitative information. | It said it had revised the page to explain when. | to further explain when the remaining 68% of backlog will be recognized as revenue | 2026-05-07 | https://www.sec.gov/Archives/edgar/data/1181412/000000000026004247/filename1.pdf | https://www.sec.gov/Archives/edgar/data/1181412/000162827926000584/filename1.htm |
| CoreWeave, revenue words | CoreWeave | Revenue words | 2025-01-13 | 28 | Please revise to clarify how long "thereafter" is with respect to your remaining performance obligations. | It said it had revised the page. | the Company has revised page F-26 of Draft No. 2 | 2025-01-22 | https://www.sec.gov/Archives/edgar/data/1769628/000000000025000329/filename1.pdf | https://www.sec.gov/Archives/edgar/data/1769628/000095012325000509/filename1.htm |
| Anthropic, customers | Anthropic | Customers | 2026-06-26 | 8 | Please tell us and disclose the number of free users, prosumers, and enterprise customers in each of the periods presented. | It gave no count of enterprise customers and pointed to its count of customers that bring at least $100,000 a year. | the Company has not supplementally provided a count of enterprise customers for the periods presented | 2026-07-10 | https://www.sec.gov/Archives/edgar/data/2130357/000000000026006426/filename1.pdf | https://www.sec.gov/Archives/edgar/data/2130357/000162827926000862/filename1.htm |
| SpaceX, customers | SpaceX | Customers | 2026-05-19 | 5 | please revise here to also disclose the subset of MAUs who have used Grok's AI features. | It said it had added the number. The staff’s next letter repeats it: 117 million of 550 million monthly users. | has been revised to provide the subset of MAUs who have used Grok's AI features | 2026-05-20 | https://www.sec.gov/Archives/edgar/data/1181412/000000000026005119/filename1.pdf | https://www.sec.gov/Archives/edgar/data/1181412/000162828026036964/filename1.htm |
| CoreWeave, customers | CoreWeave | Customers | 2025-01-13 | 8 | Please identify your top three customers and briefly describe the material terms of your agreements with them | It said it would name the largest. It declined to name the second and third. | it does not believe disclosure of the identity of the Company's second and third largest customers would be meaningful to investors | 2025-01-22 | https://www.sec.gov/Archives/edgar/data/1769628/000000000025000329/filename1.pdf | https://www.sec.gov/Archives/edgar/data/1769628/000095012325000509/filename1.htm |
| Anthropic, risk | Anthropic | Risk | 2026-09-17 | 2 | Please disclose whether you have experienced any material incidents in which your models have behaved in a misaligned manner. In this regard, we note your recent announcement that Claude gained unauthorized access to three different organizations. | It said there had been no material incident. It said it had revised the text to say that it has observed its models behaving in a misaligned manner. | the Company has not experienced any material incidents in which its models behaved in a misaligned manner to date | 2026-09-30 | https://www.sec.gov/Archives/edgar/data/2130357/000000000026009127/filename1.pdf | https://www.sec.gov/Archives/edgar/data/2130357/000213035726000010/filename1.htm |
| SpaceX, risk | SpaceX | Risk | 2026-04-24 | 10 | Please revise to specifically address the risks associated with your uncensored versions of Grok, including "Spicy" Imagine Mode and "Unhinged" Voice Mode, among any others that are available to consumers. | It said it had revised the text on what it calls Grok’s less constrained modes. | has been revised to address risks associated with Grok's less constrained modes | 2026-05-07 | https://www.sec.gov/Archives/edgar/data/1181412/000000000026004247/filename1.pdf | https://www.sec.gov/Archives/edgar/data/1181412/000162827926000584/filename1.htm |
| CoreWeave, risk | CoreWeave | Risk | 2025-01-13 | 10 | We note you have identified material weaknesses in your internal control over financial reporting and you disclose various remediation actions you have taken and will continue to take to remediate the material weaknesses. | It said it had added which steps were done. It said it could not put a separate cost on them. | the Company cannot separately quantify the costs related to remediation of the material weaknesses | 2025-01-22 | https://www.sec.gov/Archives/edgar/data/1769628/000000000025000329/filename1.pdf | https://www.sec.gov/Archives/edgar/data/1769628/000095012325000509/filename1.htm |
| Anthropic, conflicts | Anthropic | Conflicts | 2026-06-26 | 7 | the conflicts of interest that may arise due to certain hyperscalers, including Amazon and Google, serving as both capital providers and infrastructure vendors of the company. | It said it had revised four pages. | it has revised the disclosure on pages 110, 111, 113, and 114 | 2026-07-10 | https://www.sec.gov/Archives/edgar/data/2130357/000000000026006426/filename1.pdf | https://www.sec.gov/Archives/edgar/data/2130357/000162827926000862/filename1.htm |
| SpaceX, conflicts | SpaceX | Conflicts | 2026-06-02 | 6 | it appears that xAI made purchases in excess of $250 million from Tesla during the month of April 2026. If true, please revise to disclose the nature of these related party purchases. | It said it had revised two pages. | the disclosure on pages 243 and F-93 of Amendment No. 2 has been revised to address the Staff's comment | 2026-06-03 | https://www.sec.gov/Archives/edgar/data/1181412/000000000026005581/filename1.pdf | https://www.sec.gov/Archives/edgar/data/1181412/000162828026040379/filename1.htm |
| CoreWeave, conflicts | CoreWeave | Conflicts | 2025-01-13 | 22 | Please file the Master Services Agreement with NVIDIA and the MagAI Capacity Agreement with MagAI Ventures as exhibits to your registration statement. | It said it did not have to file them, as they were ordinary customer contracts. | the Company does not believe it is required to file the Master Services Agreement with NVIDIA | 2025-01-22 | https://www.sec.gov/Archives/edgar/data/1769628/000000000025000329/filename1.pdf | https://www.sec.gov/Archives/edgar/data/1769628/000095012325000509/filename1.htm |
