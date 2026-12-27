# X.AI v. Bonta, both sides and the court

Table `ai-training-law-suit` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One question in the lawsuit X.AI v. Bonta.

Note: Words of the briefs and of the order of March 4, 2026. The appeal was open on Dec. 25, 2026.

- Rows: 3
- CSV: [ai-training-law-suit.csv](ai-training-law-suit.csv)
- Key: `question`
- Shown on the site at: `#/analysis/what-ai-companies-say-they-trained-on`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| question | id | What the two sides dispute. |
| xai_says | string | Words of xAI’s opening brief on appeal. |
| state_says | string | Words of California’s brief on appeal. |
| court_said | string | Words of the federal trial court’s order. It was a first look, not a final ruling. |
| xai_brief_day | date | Day of xAI’s brief. |
| state_brief_day | date | Day of California’s brief. |
| order_day | date | Day of the order. |
| case_state | string | Where the case stood when this page was read. |
| order_url | url | Address of the court’s order. |

## Rows

All 3 rows.

| question | xai_says | state_says | court_said | xai_brief_day | state_brief_day | order_day | case_state | order_url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Free speech | As a compelled-speech mandate that forces AI companies to speak when they would not otherwise do so, it is a content-based speech regulation that triggers and fails strict scrutiny. | AB 2013 is permissible because the disclosures that the law requires are purely factual and noncontroversial. | Plaintiff has demonstrated a distinct possibility of prevailing on the merits under Central Hudson. But it had not demonstrated a likelihood of success on the merits. | 2026-05-14 | 2026-07-15 | 2026-03-04 | Order of March 4, 2026 appealed; judges heard the case on Nov. 18, 2026; no ruling found by Dec. 25, 2026 | https://storage.courtlistener.com/recap/gov.uscourts.cacd.1000848/gov.uscourts.cacd.1000848.35.0.pdf |
| Trade secrets | It forces xAI to publicly disclose its trade secrets—eviscerating those property rights—without any mechanism for just compensation. | xAI’s allegations about the supposed trade secrets at issue are too vague. | has not identified any dataset or approach to cleaning and using datasets that is distinct from its competitors in a manner warranting trade secret protection | 2026-05-14 | 2026-07-15 | 2026-03-04 | Order of March 4, 2026 appealed; judges heard the case on Nov. 18, 2026; no ruling found by Dec. 25, 2026 | https://storage.courtlistener.com/recap/gov.uscourts.cacd.1000848/gov.uscourts.cacd.1000848.35.0.pdf |
| Is the law clear? | it demands that xAI disclose a “high level summary” of its datasets without explaining what information it covers or how much detail xAI must provide | The law provides developers with adequate notice of what it requires, and it plainly passes the low standard for specificity applicable to civil business regulations. | the record at this stage is insufficiently developed for the Court to determine that Plaintiff is likely to succeed on the merits of its vagueness challenge | 2026-05-14 | 2026-07-15 | 2026-03-04 | Order of March 4, 2026 appealed; judges heard the case on Nov. 18, 2026; no ruling found by Dec. 25, 2026 | https://storage.courtlistener.com/recap/gov.uscourts.cacd.1000848/gov.uscourts.cacd.1000848.35.0.pdf |
