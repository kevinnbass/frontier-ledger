# Positions on AI bills

Table `ai-bill-positions` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One statement of an AI company or a large group on one AI bill.

Note: Take rows whose counted is yes and count distinct bill_key. Other is no side.

- Rows: 3389
- CSV: [ai-bill-positions.csv](ai-bill-positions.csv)
- Key: `row_key`
- Shown on the site at: `#/analysis/ai-companies-on-ai-bills`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| organization_id | organizations | organization_id | 336 | 0 |
| organization | ai-bill-position-counts | organization | 3389 | 0 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| row_key | id | Key of the statement. |
| organization | string | Company or group under one name. Spellings were joined by hand. |
| kind | string | AI company, tech trade group, trade group, business chamber, union, or civil rights or consumer group. The kinds are this site’s own. |
| organization_id | id | Key of the company on this site. Blank for others. |
| printed_name | string | Name as the document prints it. |
| place | string | State, Congress, or New York City. |
| congress | string | Yes for a bill in Congress, else no. |
| bill | string | Number of the bill. |
| title | string | Title, cut at 110 characters. |
| measure_key | id | Place, session and number of the bill. |
| bill_key | id | One key for copies of a bill: House and Senate, or two years of one legislature. |
| day | string | Day of the document or of the hearing it was filed for. Nebraska’s register gives the year only. For a California floor report without a day, the day on which its list was verified. Blank where no day is printed. |
| day_words | string | The day in words. |
| side | string | support, support if amended, oppose, oppose unless amended, neutral or other. Other is a comment, a request for changes, monitoring or undecided. |
| words | string | Words of the record, cut at 240 characters. For a register, the side it prints. Names of private persons who spoke for a membership group are left out. |
| record | string | Kind of document. |
| document_url | url | The document or register. For California, the list of the bill’s analyses. |
| counted | string | Yes where the statement is the latest on that copy of the bill. Else the reason it is not counted. |

## Rows

First 20 of 3389 rows. The whole table is the CSV.

| row_key | organization | kind | organization_id | printed_name | place | congress | bill | title | measure_key | bill_key | day | day_words | side | words | record | document_url | counted |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FXR3-P00738 | OpenAI | AI company | openai | OpenAI | Congress | yes | HR 11474 | To establish certain requirements with respect to AI-generated content and to establish the Commission on … | us-119-HR11474 | us-119-HR11474 | 2026-12-16 | Dec. 16, 2026 | support | Adobe, Google, Microsoft, and OpenAI welcome the bill's provenance-based approach and its focus on widely-adopted technical standards or interoperable solutions. We commend Congressman Carter for his leadership on this timely issue | Sponsor’s release | https://troycarter.house.gov/media/press-releases/representatives-carter-dingell-moylan-introduce-reveal-act-mandate-disclosure | yes |
| FXR3-P00737 | Microsoft | AI company | microsoft | Microsoft | Congress | yes | HR 11474 | To establish certain requirements with respect to AI-generated content and to establish the Commission on … | us-119-HR11474 | us-119-HR11474 | 2026-12-16 | Dec. 16, 2026 | support | Adobe, Google, Microsoft, and OpenAI welcome the bill's provenance-based approach and its focus on widely-adopted technical standards or interoperable solutions. We commend Congressman Carter for his leadership on this timely issue | Sponsor’s release | https://troycarter.house.gov/media/press-releases/representatives-carter-dingell-moylan-introduce-reveal-act-mandate-disclosure | yes |
| FXR3-P00736 | Google | AI company | google | Google | Congress | yes | HR 11474 | To establish certain requirements with respect to AI-generated content and to establish the Commission on … | us-119-HR11474 | us-119-HR11474 | 2026-12-16 | Dec. 16, 2026 | support | Adobe, Google, Microsoft, and OpenAI welcome the bill's provenance-based approach and its focus on widely-adopted technical standards or interoperable solutions. We commend Congressman Carter for his leadership on this timely issue | Sponsor’s release | https://troycarter.house.gov/media/press-releases/representatives-carter-dingell-moylan-introduce-reveal-act-mandate-disclosure | yes |
| POSN-P00203 | Nvidia | AI company | nvidia | NVIDIA | Congress | yes | S 4456 | AI OVERWATCH Act | us-119-S4456 | us-119-HR6875 | 2026-12-09 | Dec. 9, 2026 | other | NVIDIA … such as the AI Overwatch Act, could reduce the risks and uncertainties stemming from changing export control rules | Report to investors | https://www.sec.gov/Archives/edgar/data/0001045810/000104581026000101/nvda-20261025.htm | no: a chip export bill |
| POSN-P00202 | Nvidia | AI company | nvidia | NVIDIA | Congress | yes | HR 6875 | AI OVERWATCH Act | us-119-HR6875 | us-119-HR6875 | 2026-12-09 | Dec. 9, 2026 | other | NVIDIA … such as the AI Overwatch Act, could reduce the risks and uncertainties stemming from changing export control rules | Report to investors | https://www.sec.gov/Archives/edgar/data/0001045810/000104581026000101/nvda-20261025.htm | no: a chip export bill |
| POSN-P00201 | Nvidia | AI company | nvidia | NVIDIA | Congress | yes | S 1705 | Chip Security Act | us-119-S1705 | us-119-HR3447 | 2026-12-09 | Dec. 9, 2026 | other | NVIDIA … proposed legislation regarding chip security, such as the Chip Security Act, could help us accelerate the roll-out of features and services that combat the risk of diversion and misuse | Report to investors | https://www.sec.gov/Archives/edgar/data/0001045810/000104581026000101/nvda-20261025.htm | no: a chip export bill |
| POSN-P00200 | Nvidia | AI company | nvidia | NVIDIA | Congress | yes | HR 3447 | Chip Security Act | us-119-HR3447 | us-119-HR3447 | 2026-12-09 | Dec. 9, 2026 | other | NVIDIA … proposed legislation regarding chip security, such as the Chip Security Act, could help us accelerate the roll-out of features and services that combat the risk of diversion and misuse | Report to investors | https://www.sec.gov/Archives/edgar/data/0001045810/000104581026000101/nvda-20261025.htm | no: a chip export bill |
| POSN-P00181 | OpenAI | AI company | openai | OpenAI | Congress | yes | S 4281 | MATCH Act | us-119-S4281 | us-119-HR8170 | 2026-11-20 | Nov. 20, 2026 | support | OpenAI … We’ve also told Congress we support the Chip Security Act, the AI OVERWATCH Act, and the MATCH Act. | Its own statement | https://openai.com/index/combatting-adversarial-distillation/ | no: a chip export bill |
| POSN-P00180 | OpenAI | AI company | openai | OpenAI | Congress | yes | HR 8170 | MATCH Act | us-119-HR8170 | us-119-HR8170 | 2026-11-20 | Nov. 20, 2026 | support | OpenAI … We’ve also told Congress we support the Chip Security Act, the AI OVERWATCH Act, and the MATCH Act. | Its own statement | https://openai.com/index/combatting-adversarial-distillation/ | no: a chip export bill |
| POSN-P00179 | OpenAI | AI company | openai | OpenAI | Congress | yes | S 4456 | AI OVERWATCH Act | us-119-S4456 | us-119-HR6875 | 2026-11-20 | Nov. 20, 2026 | support | OpenAI … We’ve also told Congress we support the Chip Security Act, the AI OVERWATCH Act, and the MATCH Act. | Its own statement | https://openai.com/index/combatting-adversarial-distillation/ | no: a chip export bill |
| POSN-P00178 | OpenAI | AI company | openai | OpenAI | Congress | yes | HR 6875 | AI OVERWATCH Act | us-119-HR6875 | us-119-HR6875 | 2026-11-20 | Nov. 20, 2026 | support | OpenAI … We’ve also told Congress we support the Chip Security Act, the AI OVERWATCH Act, and the MATCH Act. | Its own statement | https://openai.com/index/combatting-adversarial-distillation/ | no: a chip export bill |
| POSN-P00177 | OpenAI | AI company | openai | OpenAI | Congress | yes | S 1705 | Chip Security Act | us-119-S1705 | us-119-HR3447 | 2026-11-20 | Nov. 20, 2026 | support | OpenAI … We’ve also told Congress we support the Chip Security Act, the AI OVERWATCH Act, and the MATCH Act. | Its own statement | https://openai.com/index/combatting-adversarial-distillation/ | no: a chip export bill |
| POSN-P00176 | OpenAI | AI company | openai | OpenAI | Congress | yes | HR 3447 | Chip Security Act | us-119-HR3447 | us-119-HR3447 | 2026-11-20 | Nov. 20, 2026 | support | OpenAI … We’ve also told Congress we support the Chip Security Act, the AI OVERWATCH Act, and the MATCH Act. | Its own statement | https://openai.com/index/combatting-adversarial-distillation/ | no: a chip export bill |
| FEDB-PP000424 | Anthropic | AI company | anthropic | Anthropic | Congress | yes | S 1705 | Chip Security Act | us-119-S1705 | us-119-HR3447 | 2026-11 | 2026-11 | support | I urge Congress to pass the bipartisan MATCH , AI OVERWATCH , and Chip Security acts as part of the National Defense Authorization Act | Its own statement | https://darioamodei.com/post/we-must-pace-the-frontier-part-2 | no: a chip export bill |
| FEDB-PP000423 | Anthropic | AI company | anthropic | Anthropic | Congress | yes | HR 3447 | Chip Security Act | us-119-HR3447 | us-119-HR3447 | 2026-11 | 2026-11 | support | I urge Congress to pass the bipartisan MATCH , AI OVERWATCH , and Chip Security acts as part of the National Defense Authorization Act | Its own statement | https://darioamodei.com/post/we-must-pace-the-frontier-part-2 | no: a chip export bill |
| FEDB-PP000422 | Anthropic | AI company | anthropic | Anthropic | Congress | yes | S 4456 | AI OVERWATCH Act | us-119-S4456 | us-119-HR6875 | 2026-11 | 2026-11 | support | I urge Congress to pass the bipartisan MATCH , AI OVERWATCH , and Chip Security acts as part of the National Defense Authorization Act | Its own statement | https://darioamodei.com/post/we-must-pace-the-frontier-part-2 | no: a chip export bill |
| FEDB-PP000421 | Anthropic | AI company | anthropic | Anthropic | Congress | yes | HR 6875 | AI OVERWATCH Act | us-119-HR6875 | us-119-HR6875 | 2026-11 | 2026-11 | support | I urge Congress to pass the bipartisan MATCH , AI OVERWATCH , and Chip Security acts as part of the National Defense Authorization Act | Its own statement | https://darioamodei.com/post/we-must-pace-the-frontier-part-2 | no: a chip export bill |
| FEDB-PP000420 | Anthropic | AI company | anthropic | Anthropic | Congress | yes | S 4281 | MATCH Act | us-119-S4281 | us-119-HR8170 | 2026-11 | 2026-11 | support | I urge Congress to pass the bipartisan MATCH , AI OVERWATCH , and Chip Security acts as part of the National Defense Authorization Act | Its own statement | https://darioamodei.com/post/we-must-pace-the-frontier-part-2 | no: a chip export bill |
| FEDB-PP000419 | Anthropic | AI company | anthropic | Anthropic | Congress | yes | HR 8170 | MATCH Act | us-119-HR8170 | us-119-HR8170 | 2026-11 | 2026-11 | support | I urge Congress to pass the bipartisan MATCH , AI OVERWATCH , and Chip Security acts as part of the National Defense Authorization Act | Its own statement | https://darioamodei.com/post/we-must-pace-the-frontier-part-2 | no: a chip export bill |
| FINB-P0023 | OpenAI | AI company | openai | OpenAI | New York city | no | INT 11192026 | A Local Law to amend the administrative code of the city of New York, in relation to requiring the creation … | ny_newyork-2026-INT11192026 | ny_newyork-2026-INT11192026 | 2026-10-05 | Oct. 5, 2026 | support | we support the City Council’s proposal to strengthen whistleblower protections and to improve the City’s preparedness and emergency response | Hearing record | https://legistar.council.nyc.gov/View.ashx?M=F&ID=16060647&GUID=BAF4EB62-9644-47B6-80E5-E901A116376E | no: a city measure |
