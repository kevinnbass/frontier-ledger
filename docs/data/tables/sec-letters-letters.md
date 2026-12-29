# SEC staff letters before large first share sales

Table `sec-letters-letters` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One SEC staff letter with comments to a company before its first share sale.

Note: Comments are routine questions, not findings.

- Rows: 60
- CSV: [sec-letters-letters.csv](sec-letters-letters.csv)
- Key: `accession`
- Shown on the site at: `#/analysis/sec-letters-to-ai-companies`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| letter_id | string | Company and day of the letter. |
| company | string | Short name of the company. |
| place | integer | Place among the company’s letters. |
| letter_day | date | Day of the letter. |
| comments | integer | Numbered comments in it. |
| governance | integer | Comments that name directors, votes, trusts or arbitration. Blank for companies whose comments were not sorted. |
| revenue | integer | Comments that name revenue or work still to be paid for. Blank for companies whose comments were not sorted. |
| customers | integer | Comments that name customers or users. Blank for companies whose comments were not sorted. |
| risk | integer | Comments that name risks. Blank for companies whose comments were not sorted. |
| conflicts | integer | Comments that name conflicts of interest or related parties. Blank for companies whose comments were not sorted. |
| public_since | date | Date of the letter’s file on the SEC’s server. |
| accession | id | Number of the letter in the public file. |
| url | url | Address of the letter at the SEC. |

## Rows

All 60 rows.

| letter_id | company | place | letter_day | comments | governance | revenue | customers | risk | conflicts | public_since | accession | url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Anthropic 2026-06-26 | Anthropic | 1 | 2026-06-26 | 47 | 9 | 17 | 13 | 5 | 4 | 2026-12-23 | 0000000000-26-006426 | https://www.sec.gov/Archives/edgar/data/2130357/000000000026006426/filename1.pdf |
| Anthropic 2026-07-28 | Anthropic | 2 | 2026-07-28 | 27 | 7 | 10 | 8 | 1 | 2 | 2026-12-23 | 0000000000-26-007468 | https://www.sec.gov/Archives/edgar/data/2130357/000000000026007468/filename1.pdf |
| Anthropic 2026-08-24 | Anthropic | 3 | 2026-08-24 | 12 | 4 | 1 | 2 | 2 | 1 | 2026-12-23 | 0000000000-26-008329 | https://www.sec.gov/Archives/edgar/data/2130357/000000000026008329/filename1.pdf |
| Anthropic 2026-09-17 | Anthropic | 4 | 2026-09-17 | 14 | 2 | 1 | 2 | 3 | 0 | 2026-12-23 | 0000000000-26-009127 | https://www.sec.gov/Archives/edgar/data/2130357/000000000026009127/filename1.pdf |
| Anthropic 2026-10-20 | Anthropic | 5 | 2026-10-20 | 18 | 3 | 5 | 4 | 5 | 0 | 2026-12-23 | 0000000000-26-010374 | https://www.sec.gov/Archives/edgar/data/2130357/000000000026010374/filename1.pdf |
| Anthropic 2026-11-06 | Anthropic | 6 | 2026-11-06 | 15 | 1 | 0 | 1 | 5 | 0 | 2026-12-23 | 0000000000-26-010877 | https://www.sec.gov/Archives/edgar/data/2130357/000000000026010877/filename1.pdf |
| SpaceX 2026-04-24 | SpaceX | 1 | 2026-04-24 | 56 | 3 | 15 | 7 | 9 | 1 | 2026-07-13 | 0000000000-26-004247 | https://www.sec.gov/Archives/edgar/data/1181412/000000000026004247/filename1.pdf |
| SpaceX 2026-05-19 | SpaceX | 2 | 2026-05-19 | 25 | 4 | 3 | 6 | 2 | 2 | 2026-07-13 | 0000000000-26-005119 | https://www.sec.gov/Archives/edgar/data/1181412/000000000026005119/filename1.pdf |
| SpaceX 2026-05-29 | SpaceX | 3 | 2026-05-29 | 9 | 4 | 0 | 2 | 1 | 0 | 2026-07-13 | 0000000000-26-005505 | https://www.sec.gov/Archives/edgar/data/1181412/000000000026005505/filename1.pdf |
| SpaceX 2026-06-02 | SpaceX | 4 | 2026-06-02 | 6 | 1 | 0 | 0 | 1 | 1 | 2026-07-13 | 0000000000-26-005581 | https://www.sec.gov/Archives/edgar/data/1181412/000000000026005581/filename1.pdf |
| CoreWeave 2025-01-13 | CoreWeave | 1 | 2025-01-13 | 30 | 4 | 9 | 7 | 2 | 2 | 2025-05-15 | 0000000000-25-000329 | https://www.sec.gov/Archives/edgar/data/1769628/000000000025000329/filename1.pdf |
| CoreWeave 2025-02-05 | CoreWeave | 2 | 2025-02-05 | 6 | 0 | 3 | 0 | 1 | 0 | 2025-05-15 | 0000000000-25-001243 | https://www.sec.gov/Archives/edgar/data/1769628/000000000025001243/filename1.pdf |
| CoreWeave 2025-02-24 | CoreWeave | 3 | 2025-02-24 | 2 | 0 | 1 | 0 | 0 | 0 | 2025-05-15 | 0000000000-25-002107 | https://www.sec.gov/Archives/edgar/data/1769628/000000000025002107/filename1.pdf |
| CoreWeave 2025-03-13 | CoreWeave | 4 | 2025-03-13 | 3 | 0 | 2 | 0 | 0 | 0 | 2025-05-15 | 0000000000-25-002796 | https://www.sec.gov/Archives/edgar/data/1769628/000000000025002796/filename1.pdf |
| Figma 2025-05-09 | Figma | 1 | 2025-05-09 | 11 |  |  |  |  |  | 2025-09-25 | 0000000000-25-004957 | https://www.sec.gov/Archives/edgar/data/1579878/000000000025004957/filename1.pdf |
| Figma 2025-06-09 | Figma | 2 | 2025-06-09 | 4 |  |  |  |  |  | 2025-09-25 | 0000000000-25-006040 | https://www.sec.gov/Archives/edgar/data/1579878/000000000025006040/filename1.pdf |
| Figma 2025-07-15 | Figma | 3 | 2025-07-15 | 2 |  |  |  |  |  | 2025-09-25 | 0000000000-25-007431 | https://www.sec.gov/Archives/edgar/data/1579878/000000000025007431/filename1.pdf |
| NIQ 2025-03-12 | NIQ | 1 | 2025-03-12 | 23 |  |  |  |  |  | 2025-09-05 | 0000000000-25-002749 | https://www.sec.gov/Archives/edgar/data/2054696/000000000025002749/filename1.pdf |
| NIQ 2025-05-02 | NIQ | 2 | 2025-05-02 | 9 |  |  |  |  |  | 2025-09-05 | 0000000000-25-004706 | https://www.sec.gov/Archives/edgar/data/2054696/000000000025004706/filename1.pdf |
| NIQ 2025-06-18 | NIQ | 3 | 2025-06-18 | 2 |  |  |  |  |  | 2025-09-05 | 0000000000-25-006430 | https://www.sec.gov/Archives/edgar/data/2054696/000000000025006430/filename1.pdf |
| NIQ 2025-07-21 | NIQ | 4 | 2025-07-21 | 11 |  |  |  |  |  | 2025-09-05 | 0000000000-25-007667 | https://www.sec.gov/Archives/edgar/data/2054696/000000000025007667/filename1.pdf |
| SailPoint 2024-10-10 | SailPoint | 1 | 2024-10-10 | 16 |  |  |  |  |  | 2025-03-13 | 0000000000-24-011509 | https://www.sec.gov/Archives/edgar/data/2030781/000000000024011509/filename1.pdf |
| SailPoint 2024-11-07 | SailPoint | 2 | 2024-11-07 | 9 |  |  |  |  |  | 2025-03-13 | 0000000000-24-012420 | https://www.sec.gov/Archives/edgar/data/2030781/000000000024012420/filename1.pdf |
| SailPoint 2025-02-11 | SailPoint | 3 | 2025-02-11 | 6 |  |  |  |  |  | 2025-03-13 | 0000000000-25-001503 | https://www.sec.gov/Archives/edgar/data/2030781/000000000025001503/filename1.pdf |
| Forgent 2025-09-05 | Forgent | 1 | 2025-09-05 | 35 |  |  |  |  |  | 2026-12-21 | 0000000000-25-009612 | https://www.sec.gov/Archives/edgar/data/2080126/000000000025009612/filename1.pdf |
| Forgent 2025-12-12 | Forgent | 2 | 2025-12-12 | 8 |  |  |  |  |  | 2026-12-21 | 0000000000-25-011524 | https://www.sec.gov/Archives/edgar/data/2080126/000000000025011524/filename1.pdf |
| Forgent 2026-01-06 | Forgent | 3 | 2026-01-06 | 4 |  |  |  |  |  | 2026-12-21 | 0000000000-26-000125 | https://www.sec.gov/Archives/edgar/data/2080126/000000000026000125/filename1.pdf |
| Forgent 2026-01-15 | Forgent | 4 | 2026-01-15 | 3 |  |  |  |  |  | 2026-12-21 | 0000000000-26-000559 | https://www.sec.gov/Archives/edgar/data/2080126/000000000026000559/filename1.pdf |
| Klarna 2024-12-11 | Klarna | 1 | 2024-12-11 | 58 |  |  |  |  |  | 2026-01-15 | 0000000000-24-013625 | https://www.sec.gov/Archives/edgar/data/2003292/000000000024013625/filename1.pdf |
| Klarna 2025-01-16 | Klarna | 2 | 2025-01-16 | 20 |  |  |  |  |  | 2026-01-15 | 0000000000-25-000498 | https://www.sec.gov/Archives/edgar/data/2003292/000000000025000498/filename1.pdf |
| Klarna 2025-02-07 | Klarna | 3 | 2025-02-07 | 6 |  |  |  |  |  | 2026-01-15 | 0000000000-25-001346 | https://www.sec.gov/Archives/edgar/data/2003292/000000000025001346/filename1.pdf |
| Klarna 2025-03-12 | Klarna | 4 | 2025-03-12 | 4 |  |  |  |  |  | 2026-01-15 | 0000000000-25-002754 | https://www.sec.gov/Archives/edgar/data/2003292/000000000025002754/filename1.pdf |
| Klarna 2025-03-21 | Klarna | 5 | 2025-03-21 | 6 |  |  |  |  |  | 2026-01-15 | 0000000000-25-003083 | https://www.sec.gov/Archives/edgar/data/2003292/000000000025003083/filename1.pdf |
| Klarna 2025-03-28 | Klarna | 6 | 2025-03-28 | 2 |  |  |  |  |  | 2026-01-15 | 0000000000-25-003333 | https://www.sec.gov/Archives/edgar/data/2003292/000000000025003333/filename1.pdf |
| Klarna 2025-04-11 | Klarna | 7 | 2025-04-11 | 3 |  |  |  |  |  | 2026-01-15 | 0000000000-25-003870 | https://www.sec.gov/Archives/edgar/data/2003292/000000000025003870/filename1.pdf |
| Klarna 2025-05-30 | Klarna | 8 | 2025-05-30 | 11 |  |  |  |  |  | 2026-01-15 | 0000000000-25-005760 | https://www.sec.gov/Archives/edgar/data/2003292/000000000025005760/filename1.pdf |
| Klarna 2025-07-31 | Klarna | 9 | 2025-07-31 | 2 |  |  |  |  |  | 2026-01-15 | 0000000000-25-008092 | https://www.sec.gov/Archives/edgar/data/2003292/000000000025008092/filename1.pdf |
| Klarna 2025-08-25 | Klarna | 10 | 2025-08-25 | 4 |  |  |  |  |  | 2026-01-15 | 0000000000-25-009062 | https://www.sec.gov/Archives/edgar/data/2003292/000000000025009062/filename1.pdf |
| Klarna 2025-09-05 | Klarna | 11 | 2025-09-05 | 3 |  |  |  |  |  | 2026-01-15 | 0000000000-25-009600 | https://www.sec.gov/Archives/edgar/data/2003292/000000000025009600/filename1.pdf |
| Circle 2024-02-27 | Circle | 1 | 2024-02-27 | 73 |  |  |  |  |  | 2025-07-24 | 0000000000-24-002161 | https://www.sec.gov/Archives/edgar/data/1876042/000000000024002161/filename1.pdf |
| Circle 2024-07-02 | Circle | 2 | 2024-07-02 | 44 |  |  |  |  |  | 2025-07-24 | 0000000000-24-007530 | https://www.sec.gov/Archives/edgar/data/1876042/000000000024007530/filename1.pdf |
| Circle 2024-11-01 | Circle | 3 | 2024-11-01 | 18 |  |  |  |  |  | 2025-07-24 | 0000000000-24-012208 | https://www.sec.gov/Archives/edgar/data/1876042/000000000024012208/filename1.pdf |
| Circle 2025-01-14 | Circle | 4 | 2025-01-14 | 7 |  |  |  |  |  | 2025-07-24 | 0000000000-25-000390 | https://www.sec.gov/Archives/edgar/data/1876042/000000000025000390/filename1.pdf |
| Circle 2025-02-27 | Circle | 5 | 2025-02-27 | 2 |  |  |  |  |  | 2025-07-24 | 0000000000-25-002262 | https://www.sec.gov/Archives/edgar/data/1876042/000000000025002262/filename1.pdf |
| Circle 2025-04-11 | Circle | 6 | 2025-04-11 | 6 |  |  |  |  |  | 2025-07-24 | 0000000000-25-003884 | https://www.sec.gov/Archives/edgar/data/1876042/000000000025003884/filename1.pdf |
| Bullish 2025-02-13 | Bullish | 1 | 2025-02-13 | 37 |  |  |  |  |  | 2025-12-19 | 0000000000-25-001700 | https://www.sec.gov/Archives/edgar/data/1872195/000000000025001700/filename1.pdf |
| Bullish 2025-03-14 | Bullish | 2 | 2025-03-14 | 8 |  |  |  |  |  | 2025-12-19 | 0000000000-25-002827 | https://www.sec.gov/Archives/edgar/data/1872195/000000000025002827/filename1.pdf |
| Bullish 2025-06-04 | Bullish | 3 | 2025-06-04 | 7 |  |  |  |  |  | 2025-12-19 | 0000000000-25-005909 | https://www.sec.gov/Archives/edgar/data/1872195/000000000025005909/filename1.pdf |
| Bullish 2025-06-27 | Bullish | 4 | 2025-06-27 | 2 |  |  |  |  |  | 2025-12-19 | 0000000000-25-006815 | https://www.sec.gov/Archives/edgar/data/1872195/000000000025006815/filename1.pdf |
| Bullish 2025-07-16 | Bullish | 5 | 2025-07-16 | 2 |  |  |  |  |  | 2025-12-19 | 0000000000-25-007514 | https://www.sec.gov/Archives/edgar/data/1872195/000000000025007514/filename1.pdf |
| Venture Global 2024-09-05 | Venture Global | 1 | 2024-09-05 | 18 |  |  |  |  |  | 2025-02-21 | 0000000000-24-010025 | https://www.sec.gov/Archives/edgar/data/2007855/000000000024010025/filename1.pdf |
| Venture Global 2024-10-17 | Venture Global | 2 | 2024-10-17 | 3 |  |  |  |  |  | 2025-02-21 | 0000000000-24-011692 | https://www.sec.gov/Archives/edgar/data/2007855/000000000024011692/filename1.pdf |
| Venture Global 2024-12-05 | Venture Global | 3 | 2024-12-05 | 4 |  |  |  |  |  | 2025-02-21 | 0000000000-24-013411 | https://www.sec.gov/Archives/edgar/data/2007855/000000000024013411/filename1.pdf |
| BETA Technologies 2025-08-08 | BETA Technologies | 1 | 2025-08-08 | 22 |  |  |  |  |  | 2026-04-28 | 0000000000-25-008333 | https://www.sec.gov/Archives/edgar/data/1784570/000000000025008333/filename1.pdf |
| Madison Air 2026-01-27 | Madison Air | 1 | 2026-01-27 | 19 |  |  |  |  |  | 2026-10-22 | 0000000000-26-000861 | https://www.sec.gov/Archives/edgar/data/2098430/000000000026000861/filename1.pdf |
| Madison Air 2026-02-23 | Madison Air | 2 | 2026-02-23 | 11 |  |  |  |  |  | 2026-10-22 | 0000000000-26-001791 | https://www.sec.gov/Archives/edgar/data/2098430/000000000026001791/filename1.pdf |
| Fervo Energy 2026-01-27 | Fervo Energy | 1 | 2026-01-27 | 18 |  |  |  |  |  | 2026-12-17 | 0000000000-26-001008 | https://www.sec.gov/Archives/edgar/data/1853868/000000000026001008/filename1.pdf |
| Fervo Energy 2026-03-02 | Fervo Energy | 2 | 2026-03-02 | 1 |  |  |  |  |  | 2026-12-17 | 0000000000-26-002148 | https://www.sec.gov/Archives/edgar/data/1853868/000000000026002148/filename1.pdf |
| Fervo Energy 2026-04-30 | Fervo Energy | 3 | 2026-04-30 | 2 |  |  |  |  |  | 2026-12-17 | 0000000000-26-004441 | https://www.sec.gov/Archives/edgar/data/1853868/000000000026004441/filename1.pdf |
| Fervo Energy 2026-05-07 | Fervo Energy | 4 | 2026-05-07 | 9 |  |  |  |  |  | 2026-12-17 | 0000000000-26-004677 | https://www.sec.gov/Archives/edgar/data/1853868/000000000026004677/filename1.pdf |
