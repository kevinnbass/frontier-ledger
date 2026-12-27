# Subjects of the letters

Table `ai-letter-subjects` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One subject of the letters.

Note: One subject a letter, a judgment.

- Rows: 14
- CSV: [ai-letter-subjects.csv](ai-letter-subjects.csv)
- Key: `subject_id`
- Shown on the site at: `#/analysis/letters-to-ai-companies`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| subject | string | Subject of the letters. |
| subject_id | id | Short name of the subject. |
| letters | integer | Letters with this main subject. |
| democrats | integer | Of these, signed only by Democrats and independents who sit with them. |
| republicans | integer | Of these, signed only by Republicans. |
| both_parties | integer | Of these, signed by members of both parties. |

## Rows

All 14 rows.

| subject | subject_id | letters | democrats | republicans | both_parties |
| --- | --- | --- | --- | --- | --- |
| Safety tests and security | safety-tests-and-security | 27 | 20 | 4 | 3 |
| China and national security | china-and-national-security | 17 | 4 | 7 | 6 |
| Children and chatbots | children-and-chatbots | 16 | 7 | 3 | 6 |
| Privacy and cameras | privacy-and-cameras | 12 | 9 | 2 | 1 |
| Bias and false statements | bias-and-false-statements | 10 | 2 | 6 | 2 |
| Elections | elections | 9 | 8 | 0 | 1 |
| Sexual images and deepfakes | sexual-images-and-deepfakes | 9 | 7 | 1 | 1 |
| Deals, money and company conduct | deals-money-and-company-conduct | 8 | 7 | 1 | 0 |
| Harm to users | harm-to-users | 7 | 7 | 0 | 0 |
| Data centers | data-centers | 6 | 6 | 0 | 0 |
| Use by the government | use-by-the-government | 6 | 6 | 0 | 0 |
| Copyright and training data | copyright-and-training-data | 3 | 0 | 1 | 2 |
| Jobs and workers | jobs-and-workers | 3 | 3 | 0 | 0 |
| Scams | scams | 3 | 1 | 0 | 2 |
