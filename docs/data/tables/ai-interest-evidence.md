# Interests map: evidence

Table `ai-interest-evidence` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One line of evidence: words, day and address, or one entry in a lobbying report.

Note: Only lines with decides under used give a cell its answer. Some lines hold a site’s own summary and say so.

- Rows: 2754
- CSV: [ai-interest-evidence.csv](ai-interest-evidence.csv)
- Key: `evidence_id`
- Shown on the site at: `#/analysis/ai-company-interests-map`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| evidence_id | id | Number of the line. |
| company | string | Name of the company. |
| company_key | string | Company, short. |
| kind_key | string | Kind of bill, short. outside for bills that fit none of the kinds. |
| kind | string | Kind of bill, one of fourteen. |
| measure | string | The bill, rule or request named. |
| way | string | Said, asked the government, lobbied, through a group, or political money. |
| direction | string | What the words ask for. |
| side | string | yes, no or mixed toward the kind of bill as named. Blank where no side is printed. |
| day | string | Day, month, quarter or year of the words. |
| day_words | string | The day in words. |
| words | string | Words of the source, or a summary where the note says so. |
| who_speaks | string | Who speaks, or who filed the paper. |
| source_url | string | Address of the source. Blank for a few lines that decide nothing. |
| strength | string | Kind of paper, by letter. |
| strength_words | string | Kind of paper, in words. |
| used | string | decides, other way (own words in the other direction), explains (own words without a side on a law) or newest report. Blank for all other lines. |
| read_at_source | string | yes if the paper was opened. |
| site_table | string | Table of this site that also holds the line. |
| note | string | What to know about the line. |

## Rows

First 20 of 2754 rows. The whole table is the CSV.

| evidence_id | company | company_key | kind_key | kind | measure | way | direction | side | day | day_words | words | who_speaks | source_url | strength | strength_words | used | read_at_source | site_table | note |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| E1071 | Anthropic | anthropic | chips | Tighter chip export controls | Chip Security Act (HR 3447; S 1705) | Said | tighter controls | yes | 2026-11 | November 2026 | I urge Congress to pass the bipartisan MATCH , AI OVERWATCH , and Chip Security acts as part of the National Defense Authorization Act | Dario Amodei, chief executive | https://darioamodei.com/post/we-must-pace-the-frontier-part-2 | A | Own words on a named measure | decides | yes | ai-bill-positions | its own statement; Dario Amodei, essay on own site |
| E2822 | Anthropic | anthropic | chips | Tighter chip export controls | No named measure | Said | tighter controls | yes | 2026-07-21 | July 21, 2026 | we support policy efforts to tighten export controls on advanced chips and semiconductor manufacturing equipment | the company | https://www.anthropic.com/news/donation-public-first-action | B | Own words on the subject | decides | yes |  | Second $20 million for Public First Action |
| E2819 | Anthropic | anthropic | chips | Tighter chip export controls | H20 decision of July 2025 | Said | tighter controls | yes | 2025-07-23 | July 23, 2025 | we strongly encourage the Administration to maintain controls on the H20 chip | the company | https://www.anthropic.com/news/thoughts-on-america-s-ai-action-plan | A | Own words on a named measure | decides | yes |  | Page written on the day of the AI Action Plan |
| E2824 | Anthropic | anthropic | chips | Tighter chip export controls | No named measure | Through a group | tighter controls | yes | undated page, read 2026-12-30 | Day not printed | strengthening US export controls on advanced semiconductors | Public First Action | https://publicfirstaction.us/ | C | A group’s view or money |  |  |  | Group to which Anthropic announced $40 million; day is the day of reading |
| E2561 | Anthropic | anthropic | chips | Tighter chip export controls | Chip Security Act; AI OVERWATCH Act; MATCH Act | Said | tighter controls | yes | 2026-11 | November 2026 | I urge Congress to pass the bipartisan MATCH , AI OVERWATCH , and Chip Security acts | Anthropic (chief, own essay) | https://darioamodei.com/post/we-must-pace-the-frontier-part-2 | A | Own words on a named measure |  |  |  | own words set beside its group's |
| E0004 | Anthropic | anthropic | chips | Tighter chip export controls | 119 S. 4281 Multilateral Alignment of Technology Controls on Hardware (MATCH) Act | Lobbied | side not stated |  | 2026-10-20 | Oct. 20, 2026 | 2026; provisions related to Artificial Intelligence S.4281 - Multilateral Alignment of Technology Controls on Hardware (MATCH) Act; provisions related to export controls S.4784 - National Defense Authorization Act for Fiscal Year 2027; provisions related to Artificial Intelligence S.5028 | the company | https://lda.gov/filings/public/filing/d0b9f104-2212-4fcc-8304-5c978c366768/print/ | D | Lobbied or paid, no side |  |  | ai-lobbying-issues | 4 reports, 1 own, 3 outside; 2026 Q2 to 2026 Q3 |
| E0006 | Anthropic | anthropic | chips | Tighter chip export controls | 119 S. 5252 BLADE Act | Lobbied | side not stated |  | 2026-10-20 | Oct. 20, 2026 | Act; provisions related to Artificial Intelligence S.5252 - BLADE Act; provisions related to Artificial Intelligence S.Amdt.6561 to S.4784; provisions related to Artificial Intelligence Artificial Intelligence National Security Safeguards Act; provisions related to Artificial Intelligence BIS-2025-0001: Artificial Intelligence Diffusion | the company | https://lda.gov/filings/public/filing/d0b9f104-2212-4fcc-8304-5c978c366768/print/ | D | Lobbied or paid, no side |  |  | ai-lobbying-issues | 1 reports, 1 own, 0 outside; 2026 Q3 to 2026 Q3 |
| E2872 | Anthropic | anthropic | chips | Tighter chip export controls | Chip Security Act (S. 1705, H.R. 3447) | Lobbied | side not stated |  | 2026 Q3 | Third quarter of 2026 | 5 of 48 reports name it, 2026 Q2 to 2026 Q3 | lobbying reports | https://lda.gov/filings/public/filing/d0b9f104-2212-4fcc-8304-5c978c366768/print/ | D | Lobbied or paid, no side |  |  | ai-lobbying-issues | A count by count.py, not a quotation; link: newest such report. xAI includes SpaceX |
| E2873 | Anthropic | anthropic | chips | Tighter chip export controls | AI OVERWATCH Act (S. 4456, H.R. 6875) | Lobbied | side not stated |  | 2026 Q3 | Third quarter of 2026 | 8 of 48 reports name it, 2026 Q1 to 2026 Q3 | lobbying reports | https://lda.gov/filings/public/filing/d0b9f104-2212-4fcc-8304-5c978c366768/print/ | D | Lobbied or paid, no side |  |  | ai-lobbying-issues | A count by count.py, not a quotation; link: newest such report. xAI includes SpaceX |
| E2874 | Anthropic | anthropic | chips | Tighter chip export controls | MATCH Act (S. 4281, H.R. 8170) | Lobbied | side not stated |  | 2026 Q3 | Third quarter of 2026 | 5 of 48 reports name it, 2026 Q2 to 2026 Q3 | lobbying reports | https://lda.gov/filings/public/filing/d0b9f104-2212-4fcc-8304-5c978c366768/print/ | D | Lobbied or paid, no side |  |  | ai-lobbying-issues | A count by count.py, not a quotation; link: newest such report. xAI includes SpaceX |
| E2875 | Anthropic | anthropic | chips | Tighter chip export controls | AI Diffusion rule (BIS-2025-0001) | Lobbied | side not stated |  | 2026 Q3 | Third quarter of 2026 | 7 of 48 reports name it, 2025 Q1 to 2026 Q3 | lobbying reports | https://lda.gov/filings/public/filing/d0b9f104-2212-4fcc-8304-5c978c366768/print/ | D | Lobbied or paid, no side |  |  | ai-lobbying-issues | A count by count.py, not a quotation; link: newest such report. xAI includes SpaceX |
| E2823 | Anthropic | anthropic | chips | Tighter chip export controls | Chip Security Act; AI OVERWATCH Act; MATCH Act | Through a group | tighter controls | yes | 2026-09-08 | Sept. 8, 2026 | Anthropic supports all three bills and is ending its membership in ITI over the group's efforts to block them from passing. | Axios, on Yahoo | https://finance.yahoo.com/technology/ai/articles/anthropic-breaks-major-tech-group-183505062.html | R | A press report only |  |  |  | It left the trade group; the group confirmed the leaving and its reason |
| E2826 | Anthropic | anthropic | chips | Tighter chip export controls | AI OVERWATCH Act | Through a group | tighter controls | yes | 2026-08-03 | Aug. 3, 2026 | Brian Mast Is Fighting to Keep Advanced Chips From Our Enemies | Public First Action, title of an ad | https://www.youtube.com/watch?v=s4Mh11lgQJ4 | C | A group’s view or money |  |  | pfa-ads | The member had sponsored the bill before the ad. No filing says whose money paid for the ad |
| E1070 | Anthropic | anthropic | chips | Tighter chip export controls | No named measure | Said | tighter controls | yes | 2026-07-27 | July 27, 2026 | We should not sell powerful chips or chipmaking equipment to China, and we should crack down on the rampant smuggling3 and workarounds used to obtain access to such chips. | the company | https://www.anthropic.com/news/position-open-weights-models | B | Own words on the subject |  |  |  | the 3 is a footnote mark |
| E0002 | Anthropic | anthropic | chips | Tighter chip export controls | 119 H.R. 8170 MATCH Act | Lobbied | side not stated |  | 2026-07-20 | July 20, 2026 | Intelligence Diffusion Rule and Export Controls H.R.8170 - MATCH Act; matters related to export controls H.R.6875 - AI OVERWATCH Act; matters related to export controls and distillation S.3062 - GUARD Act; provisions related to Artificial Intelligence H.R.7757 - | the company | https://lda.gov/filings/public/filing/812e5787-90df-48ef-a801-500468d63047/print/ | D | Lobbied or paid, no side |  |  | ai-lobbying-issues | 5 reports, 2 own, 3 outside; 2026 Q2 to 2026 Q3 |
| E0003 | Anthropic | anthropic | chips | Tighter chip export controls | 119 S. 1705 Chip Security Act | Lobbied | side not stated |  | 2026-07-20 | July 20, 2026 | 2027; provisions related to Artificial Intelligence S.1705 - Chip Security Act; provisions related to Artificial Intelligence S.4476 - Workforce Transparency Act of 2026; provisions related to Artificial Intelligence S.4046 - Economy of the Future Commission Act of 2026; | the company | https://lda.gov/filings/public/filing/812e5787-90df-48ef-a801-500468d63047/print/ | D | Lobbied or paid, no side |  |  | ai-lobbying-issues | 5 reports, 2 own, 3 outside; 2026 Q2 to 2026 Q3 |
| E0005 | Anthropic | anthropic | chips | Tighter chip export controls | 119 H.R. 3447 Chip Security Act | Lobbied | side not stated |  | 2026-07-20 | July 20, 2026 | S.4281/H.R.8170 - The MATCH Act; S.1705/ H.R.3447 - Chip Security Act; General business issues. | outside firm FIERCE GOVERNMENT RELATIONS | https://lda.gov/filings/public/filing/9389667a-a5ea-4572-bf77-a71207627990/print/ | D | Lobbied or paid, no side |  |  | ai-lobbying-issues | 3 reports, 0 own, 3 outside; 2026 Q2 to 2026 Q3 |
| E0008 | Anthropic | anthropic | chips | Tighter chip export controls | 119 S. 4456 AI OVERWATCH Act | Lobbied | side not stated |  | 2026-07-20 | July 20, 2026 | intelligence acceptable use policy; Export controls; S.4456/H.R.6875 - AI OVERWATCH Act; S.4281/H.R.8170 - The MATCH Act; S.1705/H.R.3447 - Chip Security Act; General business issues. | outside firm FIERCE GOVERNMENT RELATIONS | https://lda.gov/filings/public/filing/9389667a-a5ea-4572-bf77-a71207627990/print/ | D | Lobbied or paid, no side |  |  | ai-lobbying-issues | 2 reports, 0 own, 2 outside; 2026 Q2 to 2026 Q3 |
| E2825 | Anthropic | anthropic | chips | Tighter chip export controls | Chip Security Act | Through a group | tighter controls | yes | 2026-07-09 | July 9, 2026 | Tom Cotton Leading on Chip Export Controls | Public First Action, title of an ad | https://www.youtube.com/watch?v=cDn6zeNX8L0 | C | A group’s view or money |  |  | pfa-ads | The member had sponsored the bill before the ad. No filing says whose money paid for the ad |
| E0001 | Anthropic | anthropic | chips | Tighter chip export controls | 119 H.R. 6875 AI OVERWATCH Act | Lobbied | side not stated |  | 2026-04-20 | April 20, 2026 | related to economy of the future H.R.6875 - AI OVERWATCH Act; matters related to export controls and model distillation FY2027 National Defense Authorization Act and Defense Appropriations; provisions related to Artificial Intelligence national security and DOW acceptable use | the company | https://lda.gov/filings/public/filing/90cc74f3-1bd5-40c1-bba0-8d6e00fbb200/print/ | D | Lobbied or paid, no side |  |  | ai-lobbying-issues | 8 reports, 3 own, 5 outside; 2026 Q1 to 2026 Q3 |
