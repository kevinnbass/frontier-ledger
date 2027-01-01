# Interests map: cells

Table `ai-interest-fields` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One cell of the map: one company and one kind of bill, with its answer, lobbying entries and committee counts.

Note: No side and nothing found are no proof that a company has no view.

- Rows: 224
- CSV: [ai-interest-fields.csv](ai-interest-fields.csv)
- Key: `field_key`
- Shown on the site at: `#/analysis/ai-company-interests-map`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| field_key | id | Company and kind. |
| company | string | Name of the company. |
| company_key | string | Company, short. |
| kind_key | string | Kind of bill, short. |
| kind | string | Kind of bill, one of fourteen. |
| answer | string | yes, no, mixed, no side or nothing. |
| answer_label | string | The answer as the page prints it. |
| sentence | string | What the answer rests on, in this site’s words. |
| evidence | string | Strong, Fair or Thin, by the rule in the source folder. Blank without a view. |
| deciding_lines | integer | Lines of evidence that decide the answer. |
| read_at_source | integer | Deciding lines that were opened at the source. |
| newest_deciding_day | string | Day or month of the newest deciding line. |
| own_lines | integer | Lines with the company’s own words or a register entry. |
| lobbying_entries | integer | Entries in lobbying reports and registers that print no side. |
| lobbying_entries_with_side | integer | Entries in lobbying reports and registers that print a side. |
| lobbying_words | string | The entries in words. |
| newest_report | string | Day of the newest report among them. |
| report_url | url | Address of that report. |
| committee_words | string | Members paid by the company’s political committee who signed the listed bills, and other members who did. |
| groups_same_way | integer | Lines on trade groups that stand on the same side. They decide nothing. |
| groups_other_way | integer | Lines on trade groups that stand on the other side. They decide nothing. |
| other_way | string | What the company said in the other direction. |

## Rows

First 20 of 224 rows. The whole table is the CSV.

| field_key | company | company_key | kind_key | kind | answer | answer_label | sentence | evidence | deciding_lines | read_at_source | newest_deciding_day | own_lines | lobbying_entries | lobbying_entries_with_side | lobbying_words | newest_report | report_url | committee_words | groups_same_way | groups_other_way | other_way |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| anthropic-chips | Anthropic | anthropic | chips | Tighter chip export controls | yes | Yes | Its chief executive urged Congress in November 2026 to pass three bills that tighten chip controls. | Strong | 3 | 3 | 2026-11 | 15 | 16 | 0 | 16 entries, no side | Oct. 20, 2026 | https://lda.gov/filings/public/filing/d0b9f104-2212-4fcc-8304-5c978c366768/print/ | tighter controls: 35 of 87 paid members signed, 99 of 435 others | 3 | 0 | One easing for well-secured countries inside a paper that asks for tighter rules |
| anthropic-largest-models | Anthropic | anthropic | largest-models | Duties for the largest models | yes | Yes | It endorsed California’s SB 53 in 2025 and wants risk assessments required for each new frontier model. | Strong | 4 | 4 | 2026-11 | 15 | 8 | 1 | 8 entries, no side; 1 with a side | Oct. 20, 2026 | https://lda.gov/filings/public/filing/2cc797fa-e091-4272-96a3-bc0f11dc1c3e/print/ | duties for developers: 17 of 87 paid members signed, 54 of 435 others | 1 | 3 | Asked for reports twice a year instead of four times: a detail |
| anthropic-testing | Anthropic | anthropic | testing | Required outside testing | yes | Yes | It wants mandatory testing of frontier models by government agencies or licensed outside organizations. | Strong | 3 | 3 | 2026-12-15 | 9 | 6 | 0 | 6 entries, no side | Oct. 20, 2026 | https://lda.gov/filings/public/filing/d0b9f104-2212-4fcc-8304-5c978c366768/print/ | required or official testing: 13 of 87 paid members signed, 21 of 435 others | 1 | 3 |  |
| anthropic-minors | Anthropic | anthropic | minors | Duties to protect minors | yes | Yes | It registered support for a Nebraska chatbot bill, LB 1185, in 2026. | Fair | 1 | 1 | 2026 | 2 | 9 | 1 | 9 entries, no side; 1 with a side | Oct. 20, 2026 | https://lda.gov/filings/public/filing/d0b9f104-2212-4fcc-8304-5c978c366768/print/ | duties on chatbots: 17 of 87 paid members signed, 31 of 435 others; Kids Online Safety Act: 23 of 31 paid members signed, 53 of 67 others | 0 | 2 |  |
| anthropic-deepfakes | Anthropic | anthropic | deepfakes | Rules against deepfakes | no side | No side | Lobbying reports or registers name bills on it. No side of its own was found. |  | 0 | 0 |  | 0 | 1 | 0 | 1 entry, no side | November 2025 to December 2025 | https://data.ny.gov/d/kn4r-wkd3 | duties: 34 of 87 paid members signed, 171 of 435 others; NO FAKES Act: 10 of 87 paid members signed, 42 of 435 others | 0 | 3 |  |
| anthropic-decisions | Anthropic | anthropic | decisions | Rules for AI that judges people | no side | No side | Lobbying reports or registers name bills on it. No side of its own was found. |  | 0 | 0 |  | 0 | 3 | 0 | 3 entries, no side | 2026 | https://nebraskalegislature.gov/FloorDocs/Current/PDF/Lobby/activity_final_by_bill.pdf | duties: 8 of 87 paid members signed, 99 of 435 others | 0 | 1 |  |
| anthropic-privacy | Anthropic | anthropic | privacy | Stricter privacy law | nothing | Nothing found | No own words with a side and no lobbying on it were found. |  | 0 | 0 |  | 0 | 0 | 0 | None found |  |  | one national law: 3 of 56 paid members signed, 8 of 368 others | 0 | 1 |  |
| anthropic-training-data | Anthropic | anthropic | training-data | Duties on training data | no | No | It told the Copyright Office in 2023 that training is fair use and that no license is needed as such. | Fair | 1 | 1 | 2023-10-30 | 3 | 1 | 0 | 1 entry, no side | Third quarter of 2024 | https://cal-access.sos.ca.gov/PDFGen/pdfgen.prg?filingid=2977335&amendid=0 | duties on training data: 3 of 87 paid members signed, 12 of 435 others | 0 | 1 | In the same letter it backed efforts to let rights holders signal their wishes. It asked for no law on it. On Oct. 30, 2026, it promised to honor a shared opt-out signal for websites, a voluntary step. |
| anthropic-liability | Anthropic | anthropic | liability | More liability for harm | mixed | Mixed | It opposed an Illinois liability shield and wants existing liability kept. It asks for no more than that. | Strong | 2 | 2 | 2026-11 | 2 | 0 | 0 | None found |  |  | more liability: 3 of 87 paid members signed, 10 of 435 others | 0 | 1 |  |
| anthropic-federal-bar | Anthropic | anthropic | federal-bar | Federal bar on state AI laws | mixed | Mixed | It fought the 2025 pause on state laws and accepts a federal bar only beside an equally strong federal law. | Strong | 4 | 4 | 2026-11 | 8 | 2 | 0 | 2 entries, no side | Jan. 20, 2026 | https://lda.gov/filings/public/filing/b0e6f976-3cb6-499d-885e-9ae42150c81e/print/ | states keep their laws: 7 of 87 paid members signed, 44 of 435 others; a bar on state laws: 5 of 56 paid members signed, 8 of 368 others | 2 | 0 |  |
| anthropic-data-centers | Anthropic | anthropic | data-centers | Faster data center building | mixed | Mixed | It asked for faster permits in 2025 and 2026. In August 2026 it told Texas that developers should pay their own way. | Strong | 4 | 4 | 2026-08-11 | 5 | 3 | 0 | 3 entries, no side | Oct. 20, 2026 | https://lda.gov/filings/public/filing/d0b9f104-2212-4fcc-8304-5c978c366768/print/ | costs and limits for the builder: 14 of 87 paid members signed, 95 of 435 others; faster permits: 9 of 87 paid members signed, 25 of 435 others | 0 | 1 |  |
| anthropic-government-use | Anthropic | anthropic | government-use | More AI in government | mixed | Mixed | It asked for rapid federal purchase of AI. In February 2026 its chief executive asked Congress to set guardrails on its use. | Fair | 2 | 2 | 2026-02-28 | 5 | 3 | 0 | 3 entries, no side | Third quarter of 2026 | https://cal-access.sos.ca.gov/PDFGen/pdfgen.prg?filingid=3224307&amendid=0 | limits on use: 8 of 87 paid members signed, 9 of 435 others | 2 | 0 |  |
| anthropic-training-visas | Anthropic | anthropic | training-visas | Job training and visas | yes | Yes | Sponsors list it as a backer of a bill on reporting AI’s effect on jobs and one on retraining workers. | Fair | 2 | 2 | 2026-04-29 | 3 | 3 | 0 | 3 entries, no side | July 20, 2026 | https://lda.gov/filings/public/filing/812e5787-90df-48ef-a801-500468d63047/print/ | reports on layoffs: 2 of 87 paid members signed, 6 of 435 others | 1 | 0 |  |
| anthropic-public-money | Anthropic | anthropic | public-money | Public money | yes | Yes | It signed the 2024 letter asking Congress to pass and fund the CREATE AI Act. | Strong | 2 | 2 | 2024-11-18 | 6 | 3 | 2 | 3 entries, no side; 2 with a side | Oct. 18, 2024 | https://lda.gov/filings/public/filing/7faf57ef-0e44-46c9-811e-072803e04924/print/ | CREATE AI Act: 13 of 87 paid members signed, 32 of 435 others | 1 | 0 |  |
| openai-chips | OpenAI | openai | chips | Tighter chip export controls | mixed | Mixed | In 2025 it asked to lift country limits. In November 2026 it backed three bills that tighten controls. | Strong | 3 | 3 | 2026-11-20 | 8 | 0 | 0 | None found |  |  | No PAC of its own found | 0 | 3 |  |
| openai-largest-models | OpenAI | openai | largest-models | Duties for the largest models | mixed | Mixed | It opposed SB 1047 in 2024 and asked for light rules in 2025. In 2026 it asks for mandatory ones. | Strong | 5 | 5 | 2026-10-20 | 15 | 10 | 0 | 10 entries, no side | Oct. 20, 2026 | https://lda.gov/filings/public/filing/81e83fa3-9a11-4cbd-be37-3032cb4696f4/print/ | No PAC of its own found | 0 | 6 |  |
| openai-testing | OpenAI | openai | testing | Required outside testing | mixed | Mixed | In March 2025 it offered only voluntary testing. Since June 2026 it asks for yearly outside audits, and backed California bills on outside assessments and on auditors. | Strong | 6 | 6 | 2026-09-09 | 14 | 7 | 0 | 7 entries, no side | Oct. 20, 2026 | https://lda.gov/filings/public/filing/81e83fa3-9a11-4cbd-be37-3032cb4696f4/print/ | No PAC of its own found | 0 | 4 |  |
| openai-minors | OpenAI | openai | minors | Duties to protect minors | yes | Yes | It endorsed the Kids Online Safety Act and California’s chatbot bill SB 1119 in 2026. | Strong | 3 | 3 | 2026-08-28 | 6 | 2 | 0 | 2 entries, no side | Third quarter of 2026 | https://cal-access.sos.ca.gov/PDFGen/pdfgen.prg?filingid=3221205&amendid=0 | No PAC of its own found | 0 | 6 |  |
| openai-deepfakes | OpenAI | openai | deepfakes | Rules against deepfakes | yes | Yes | It backs the NO FAKES Act, two bills on election deepfakes and a bill on marking AI content. | Strong | 3 | 3 | 2026-12-16 | 10 | 11 | 0 | 11 entries, no side | Third quarter of 2026 | https://cal-access.sos.ca.gov/PDFGen/pdfgen.prg?filingid=3221205&amendid=0 | No PAC of its own found | 0 | 5 |  |
| openai-decisions | OpenAI | openai | decisions | Rules for AI that judges people | no | No | Colorado’s register shows it opposing a 2025 bill with new duties for systems that decide about people. | Thin | 1 | 1 | 2025-08-25 | 1 | 6 | 1 | 6 entries, no side; 1 with a side | Third quarter of 2026 | https://cal-access.sos.ca.gov/PDFGen/pdfgen.prg?filingid=3221205&amendid=0 | No PAC of its own found | 0 | 3 |  |
