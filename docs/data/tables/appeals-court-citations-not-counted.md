# Appeals court cases on citations that were read and not counted

Table `appeals-court-citations-not-counted` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One appeals court case on false or wrong citations that was read and not counted.

Note: Not every case that a word search finds.

- Rows: 13
- CSV: [appeals-court-citations-not-counted.csv](appeals-court-citations-not-counted.csv)
- Key: `case_id`
- Shown on the site at: `#/analysis/court-opinions-on-invented-citations`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| case_id | id | Court code of the collection and docket number. |
| court | string | Federal appeals court that decided the case. |
| docket | string | Docket number, the number the court gives the case. The first where several cases are decided together. |
| day | date | Day of the opinion. |
| year | string | Year of the opinion. |
| reason | string | Why the case is not counted. |
| opinion_url | url | Address of the court’s opinion or order. |

## Rows

All 13 rows.

| case_id | court | docket | day | year | reason | opinion_url |
| --- | --- | --- | --- | --- | --- | --- |
| ca10-25-9527 | 10th Circuit | No. 25-9527 | 2026-02-11 | 2026 | The brief misstates what real cases held. The court does not say that a case or quotation is invented. | https://www.govinfo.gov/content/pkg/USCOURTS-ca10-25-09527/pdf/USCOURTS-ca10-25-09527-0.pdf |
| ca11-25-11536 | 11th Circuit | No. 25-11536 | 2026-03-31 | 2026 | Nonexistent cases in papers filed with the trial court. AI is not mentioned. | https://www.govinfo.gov/content/pkg/USCOURTS-ca11-25-11536/pdf/USCOURTS-ca11-25-11536-0.pdf |
| ca5-26-20035 | 5th Circuit | No. 26-20035 | 2026-06-04 | 2026 | AI citations in papers filed with the trial court, not with the appeals court. | https://www.govinfo.gov/content/pkg/USCOURTS-ca5-26-20035/pdf/USCOURTS-ca5-26-20035-0.pdf |
| ca5-25-20258 | 5th Circuit | No. 25-20258 | 2026-07-09 | 2026 | AI citations in a paper filed with the trial court, not with the appeals court. | https://www.govinfo.gov/content/pkg/USCOURTS-ca5-25-20258/pdf/USCOURTS-ca5-25-20258-0.pdf |
| ca7-25-2021 | 7th Circuit | No. 25-2021 | 2026-07-16 | 2026 | The majority says any errors did not matter and does not decide. Only a separate opinion calls citations hallucinated. | https://www.govinfo.gov/content/pkg/USCOURTS-ca7-25-02021/pdf/USCOURTS-ca7-25-02021-0.pdf |
| ca3-25-1459 | 3rd Circuit | No. 25-1459 | 2026-07-20 | 2026 | Misquotations of real cases. The court cannot tell whether AI made them. The lawyer paid $14,636.50 of the other side’s fees. | https://www.govinfo.gov/content/pkg/USCOURTS-ca3-25-01459/pdf/USCOURTS-ca3-25-01459-0.pdf |
| ca8-25-1349 | 8th Circuit | No. 25-1349 | 2026-08-07 | 2026 | The papers were filed with a federal agency, not with the court. The agency found the cases fabricated. | https://ecf.ca8.uscourts.gov/opndir/26/08/251349P.pdf |
| ca6-25-3541 | 6th Circuit | No. 25-3541 | 2026-09-24 | 2026 | The court calls citations problematic and warns the lawyer, but does not say what was wrong with them. AI is not mentioned. | https://www.opn.ca6.uscourts.gov/opinions.pdf/26a0270p-06.pdf |
| cafc-26-1588 | Federal Circuit | No. 26-1588 | 2026-10-08 | 2026 | The government says that a case does not exist. The court reads the answer as an admission of AI use but does not itself decide on the case. | https://www.govinfo.gov/content/pkg/USCOURTS-ca13-26-01588/pdf/USCOURTS-ca13-26-01588-0.pdf |
| ca5-26-50301 | 5th Circuit | No. 26-50301 | 2026-10-09 | 2026 | AI citations in papers filed with the trial court, not with the appeals court. | https://www.govinfo.gov/content/pkg/USCOURTS-ca5-26-50301/pdf/USCOURTS-ca5-26-50301-0.pdf |
| ca5-25-60496 | 5th Circuit | No. 25-60496 | 2026-10-22 | 2026 | The invented case stood in a trial judge’s own order. The judge had said that a law clerk used AI on it. | https://www.govinfo.gov/content/pkg/USCOURTS-ca5-25-60496/pdf/USCOURTS-ca5-25-60496-0.pdf |
| ca7-25-3232 | 7th Circuit | No. 25-3232 | 2026-11-20 | 2026 | The court lists wrong citations and signs of AI, orders the lawyer to explain, and says it will judge after the answer. | https://www.govinfo.gov/content/pkg/USCOURTS-ca7-25-03232/pdf/USCOURTS-ca7-25-03232-0.pdf |
| ca5-25-40562 | 5th Circuit | No. 25-40562 | 2026-12-02 | 2026 | The other side says that cases were hallucinated by AI. The court reports it and does not decide. | https://www.govinfo.gov/content/pkg/USCOURTS-ca5-25-40562/pdf/USCOURTS-ca5-25-40562-0.pdf |
