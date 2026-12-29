# Trade court complaints read

Table `chip-tariff-complaints` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One complaint at the trade court that was read.

Note: Those with an open copy, not a sample.

- Rows: 6
- CSV: [chip-tariff-complaints.csv](chip-tariff-complaints.csv)
- Key: `case_number`
- Shown on the site at: `#/analysis/the-ai-chip-tariff`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| case_number | id | Case number at the court. |
| plaintiff | string | Company or companies that brought the complaint. |
| filed | date | Day of the complaint. |
| words | string | Exact words on what it asks for. |
| challenges_2025_tariffs | string | yes if it fights the tariffs under the emergency law, else no. |
| names_chip_tariff | string | yes if it names the chip tariff, else no. |
| url | url | Copy of the complaint. |

## Rows

All 6 rows.

| case_number | plaintiff | filed | words | challenges_2025_tariffs | names_chip_tariff | url |
| --- | --- | --- | --- | --- | --- | --- |
| 25-00066 | V.O.S. Selections and four others | 2025-04-14 | enjoin the operation of the executive actions that purport to impose these tariffs under the IEEPA | yes | no | https://storage.courtlistener.com/recap/gov.uscourts.cit.17080/gov.uscourts.cit.17080.2.0.pdf |
| 26-00326 | Lumentum | 2026-01-08 | full refund from Defendants of all IEEPA Duties Plaintiff has already paid to the United States | yes | no | https://storage.courtlistener.com/recap/gov.uscourts.cit.18413/gov.uscourts.cit.18413.4.0.pdf |
| 26-01127 | Lenovo and Motorola Mobility | 2026-02-20 | An order requiring CBP to refund all IEEPA duties Plaintiffs have deposited with interest as provided by law | yes | no | https://storage.courtlistener.com/recap/gov.uscourts.cit.19214/gov.uscourts.cit.19214.2.0.pdf |
| 26-01259 | Atmus Filtration | 2026-02-27 | a full refund of all IEEPA duties Plaintiff has paid | yes | no | https://storage.courtlistener.com/recap/gov.uscourts.cit.19346/gov.uscourts.cit.19346.2.0.pdf |
| 26-02938 | Del Monte Foods | 2026-05-07 | refund of unlawful duties | yes | no | https://storage.courtlistener.com/recap/gov.uscourts.cit.21026/gov.uscourts.cit.21026.2.0.pdf |
| 26-04997 | Baden Sports | 2026-11-04 | Plaintiff seeks a refund of all the IEEPA tariffs that it has deposited with interest, as provided by law | yes | no | https://storage.courtlistener.com/recap/gov.uscourts.cit.23085/gov.uscourts.cit.23085.4.0.pdf |
