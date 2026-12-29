# Challenges to military company designations

Table `company-list-rulings` of Frontier Ledger. Roster as of 2026-11-26.

One row is: A court ruling on a challenge

Note: Selected decisions, with the scope of relief in each.

- Rows: 4
- CSV: [company-list-rulings.csv](company-list-rulings.csv)
- Key: `name`
- Shown on the site at: `#/analysis/each-sides-list-of-companies`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| name | string | Company that challenged its listing. |
| day | date | Court decision. |
| forum | string | Court that gave the ruling. |
| finding | string | What the court did. |
| url | url | Opinion or order. |

## Rows

All 4 rows.

| name | day | forum | finding | url |
| --- | --- | --- | --- | --- |
| Alibaba | 2026-10-26 | California district court | Preliminary order protects contracting opportunities affected by lobbying for Alibaba. Its relief concerns the lobbying rule. | https://www.govinfo.gov/content/pkg/USCOURTS-cand-5_26-cv-06227/pdf/USCOURTS-cand-5_26-cv-06227-0.pdf#page=26 |
| WuXi AppTec | 2026-08-07 | District court in Washington, D.C. | Court granted preliminary relief against giving effect to this designation. The department later removed the entry. | https://www.govinfo.gov/content/pkg/USCOURTS-dcd-1_26-cv-02069/pdf/USCOURTS-dcd-1_26-cv-02069-0.pdf#page=35 |
| Hesai | 2026-08-18 | D.C. Circuit | The court found a lack of due process and sent the matter back. It left the 2024 designation in place. | https://media.cadc.uscourts.gov/opinions/docs/2026/08/25-5256-2188737.pdf#page=2 |
| DJI | 2026-08-14 | D.C. Circuit | DJI challenged the evidence, explanation and process. The court upheld part of the lower ruling, reversed part and sent the case back. | https://www.govinfo.gov/content/pkg/USCOURTS-caDC-25-05367/pdf/USCOURTS-caDC-25-05367-0.pdf#page=17 |
