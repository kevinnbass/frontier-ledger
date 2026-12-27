# How labor board charges end

Table `labor-board-outcomes` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One group of employers, with what became of the charges against them.

Note: The share is of charges closed with a known reason. Open charges are not in it.

- Rows: 4
- CSV: [labor-board-outcomes.csv](labor-board-outcomes.csv)
- Key: `group`
- Shown on the site at: `#/analysis/ai-companies-at-the-labor-board`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| group | id | Group of employers. Companies on the list with a charge: 17 of the 33. |
| charges | integer | Charges filed since January 2023 with CA in the case number, the board’s kind for charges against employers. |
| open | integer | Not closed on Dec. 25, 2026. For all employers this includes one charge marked inactive. |
| settled | integer | Closed with a settlement, or marked by the board as adjusted: the outcome provides for a substantial remedy. The mark does not always mean that this was carried out. Also the charges closed after an order of the board, obeyed or not; no company on the list has one. |
| withdrawn | integer | Withdrawn, and not marked by the board as adjusted. A private agreement can still exist. |
| dismissed | integer | Closed because the board dismissed the charge. |
| closed_unread | integer | Closed, reason not read or of another kind. |
| closed_with_reason | integer | Settled, withdrawn and dismissed together. |
| settled_share | number | Settled as a percentage of those closed with a known reason. |
| status_read | date | Day on which open or closed was read. |
| reasons_to | date | Day by which the older copy with the reasons was made; the few cases filed in May 2026 were copied on June 24. |

## Rows

All 4 rows.

| group | charges | open | settled | withdrawn | dismissed | closed_unread | closed_with_reason | settled_share | status_read | reasons_to |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| All employers | 63392 | 17141 | 16052 | 12729 | 11703 | 5767 | 40484 | 39.7 | 2026-12-25 | 2026-08-10 |
| Companies on the list with a charge | 775 | 312 | 50 | 157 | 198 | 58 | 405 | 12.3 | 2026-12-25 | 2026-08-10 |
| Amazon | 593 | 255 | 29 | 129 | 142 | 38 | 300 | 9.7 | 2026-12-25 | 2026-08-10 |
| The same, without Amazon | 182 | 57 | 21 | 28 | 56 | 20 | 105 | 20.0 | 2026-12-25 | 2026-08-10 |
