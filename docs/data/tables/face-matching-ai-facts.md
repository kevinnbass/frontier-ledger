# Numbers and words on face matching from agency lists and pages

Table `face-matching-ai-facts` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One number or passage about face matching from an agency’s list or page.

Note: Exact words where words are given.

- Rows: 12
- CSV: [face-matching-ai-facts.csv](face-matching-ai-facts.csv)
- Key: `item`
- Shown on the site at: `#/analysis/government-ai-that-matches-faces`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| item | string | What the row tells. |
| number | integer | The number, where there is one. |
| words | string | Exact words, where there are any. |
| day | date | Day of the list, of the page’s last change, or of the reading. |
| url | url | The list or page. |

## Rows

All 12 rows.

| item | number | words | day | url |
| --- | --- | --- | --- | --- |
| Entries in the joined file, 2024 | 2133 |  | 2025-01-23 | https://github.com/ombegov/2024-Federal-AI-Use-Case-Inventory/blob/4a29d132291261d4829b187acd8af618e7295294/data/2024_consolidated_ai_inventory_raw_v2.csv |
| Entries in the joined file, 2025 | 3611 |  | 2026-04-14 | https://github.com/ombegov/2025-Federal-Agency-AI-Use-Case-Inventory/blob/06c7ebeef5b376524211042bd9673b2a7fefd3e3/Data/2025_individually_reported_AI_use_cases.csv |
| Homeland Security’s own answer yes to face recognition or face capture, 2024 | 20 | Is the use case using Face Recognition / Face Capture Technology? | 2025-07-01 | https://www.dhs.gov/sites/default/files/2025-06/25_07_01_ocio_2024-dhs-ai-use-case-inventory%20July_Revision.xlsx |
| Agencies on the short form of office tools, 2025 | 45 |  | 2026-04-14 | https://github.com/ombegov/2025-Federal-Agency-AI-Use-Case-Inventory/blob/06c7ebeef5b376524211042bd9673b2a7fefd3e3/Data/2025_consolidated_COTS_AI_use_cases.csv |
| Agencies that unlock devices by face, 2025 | 27 | Unlocking smartphones or other devices without the need for passwords or PINs using AI-based facial recognition technology. | 2026-04-14 | https://github.com/ombegov/2025-Federal-Agency-AI-Use-Case-Inventory/blob/06c7ebeef5b376524211042bd9673b2a7fefd3e3/Data/2025_consolidated_COTS_AI_use_cases.csv |
| Travelers processed by the border agency with face comparison |  | over 1 billion travelers | 2026-09-30 | https://www.cbp.gov/travel/biometrics/environments |
| Where the border agency compares faces on entry |  | at all international airports | 2026-09-30 | https://www.cbp.gov/travel/biometrics/environments |
| Airports where the border agency compares faces on exit | 66 |  | 2026-09-30 | https://www.cbp.gov/travel/biometrics/environments |
| Face check at airport security |  | Tell a TSA officer if you do not wish to participate. | 2026-12-26 | https://www.tsa.gov/biometrics-technology |
| Airport ID checkpoint, words of the 2024 list |  | uses AI-based, one-to-one (1:1) facial matching technologies at some checkpoints | 2025-07-01 | https://www.dhs.gov/sites/default/files/2025-06/25_07_01_ocio_2024-dhs-ai-use-case-inventory%20July_Revision.xlsx |
| Photo store of the border service, words of the 2024 list |  | photographs from U.S. passports and U.S. visas, and photographs from other DHS encounters | 2025-01-23 | https://github.com/ombegov/2024-Federal-AI-Use-Case-Inventory/blob/4a29d132291261d4829b187acd8af618e7295294/data/2024_consolidated_ai_inventory_raw_v2.csv |
| Mobile Fortify at ICE, words of the June 2026 list |  | results are only potential matches, cannot be the sole basis for action | 2026-06-12 | https://www.dhs.gov/sites/default/files/2026-07/26_0612_mgmt_cx_2025-june-update-dhs-ai-use-case-inventory.xlsx |
