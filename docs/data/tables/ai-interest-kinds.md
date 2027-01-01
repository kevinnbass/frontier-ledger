# Interests map: kinds of bill

Table `ai-interest-kinds` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One kind of bill of the map, with the number of companies for, against and mixed.

Note: The counts are lower limits: a search can miss a statement.

- Rows: 14
- CSV: [ai-interest-kinds.csv](ai-interest-kinds.csv)
- Key: `kind_key`
- Shown on the site at: `#/analysis/ai-company-interests-map`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| kind_key | id | Kind of bill, short. |
| kind | string | Kind of bill, one of fourteen. |
| covers | string | What the kind covers. |
| yes | integer | Companies that backed such laws. |
| no | integer | Companies that opposed them. |
| mixed | integer | Companies with a mixed answer. |
| no_side | integer | Companies that lobbied or spoke with no side found. |
| nothing | integer | Companies for which nothing was found. |
| lobbying_companies | integer | Companies with a lobbying entry on it. |
| read_to | date | Last day through which records were read. |

## Rows

All 14 rows.

| kind_key | kind | covers | yes | no | mixed | no_side | nothing | lobbying_companies | read_to |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| chips | Tighter chip export controls | Export controls on AI chips and chip tools, location checks, sales to China | 2 | 3 | 8 | 3 | 0 | 13 | 2026-12-17 |
| largest-models | Duties for the largest models | Safety plans, incident reports and openness for the developers of the largest models | 2 | 2 | 6 | 4 | 2 | 12 | 2026-12-17 |
| testing | Required outside testing | Outside auditors, licensed evaluators, testing by government bodies | 2 | 3 | 2 | 6 | 3 | 10 | 2026-12-17 |
| minors | Duties to protect minors | Companion chatbots, age checks, self-harm rules, feeds for minors | 5 | 1 | 3 | 2 | 5 | 11 | 2026-12-17 |
| deepfakes | Rules against deepfakes | Sexual and election deepfakes, rights to voice and likeness, labels on AI content | 5 | 1 | 2 | 4 | 4 | 11 | 2026-12-17 |
| decisions | Rules for AI that judges people | AI in hiring, housing, insurance, credit and prices | 2 | 4 | 2 | 6 | 2 | 12 | 2026-12-17 |
| privacy | Stricter privacy law | General privacy laws, health and biometric data | 9 | 0 | 1 | 2 | 4 | 10 | 2026-12-17 |
| training-data | Duties on training data | Licenses, consent, opt-outs and disclosure for training data | 0 | 6 | 2 | 5 | 3 | 12 | 2026-12-17 |
| liability | More liability for harm | Who pays for harm, the right to sue, the shield of Section 230 | 4 | 1 | 5 | 3 | 3 | 9 | 2026-12-17 |
| federal-bar | Federal bar on state AI laws | A pause or bar on state AI laws, one national rule | 6 | 0 | 3 | 3 | 4 | 5 | 2026-12-17 |
| data-centers | Faster data center building | Permits, grid, power rates and tax breaks for data centers | 1 | 0 | 6 | 8 | 1 | 13 | 2026-12-17 |
| government-use | More AI in government | Purchase rules, defense AI, limits on use by agencies | 9 | 0 | 3 | 3 | 1 | 12 | 2026-12-17 |
| training-visas | Job training and visas | Training for workers, reports on jobs, visas for skilled workers | 12 | 0 | 2 | 1 | 1 | 11 | 2026-12-17 |
| public-money | Public money | Research credits, chip subsidies, public computers for research | 13 | 0 | 1 | 2 | 0 | 14 | 2026-12-17 |
