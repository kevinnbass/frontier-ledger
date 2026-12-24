# What Nvidia said about rivals and China

Table `nvidia-ecosystem-warning` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One passage in an Nvidia filing, or one press account, about export limits and competitors.

Note: These are the company’s own assessments. The report of Dec. 9, 2026, no longer has the sentence about larger ecosystems. The sentence about larger ecosystems names no competitor. The 2023 row paraphrases a news report from a reprint.

- Rows: 15
- CSV: [nvidia-ecosystem-warning.csv](nvidia-ecosystem-warning.csv)
- Key: `passage_id`
- Shown on the site at: `#/analysis/nvidia-ecosystem-warning`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| passage_id | id | Short key for the passage. |
| kind | string | The ecosystem sentence, an earlier warning, a related passage, an H20 event or a passage of the newest report. |
| topic | string | Subject of the passage. |
| date | date | Date the document was signed, filed or published. |
| date_label | string | That date as printed. |
| period_ended | date | End of the reporting period. Blank for other documents. |
| wording | string | Words that show whether the help to rivals was possible, expected or past. |
| reading | string | What the passage says, in this site’s words. |
| quotation | string | Exact words of the filing. Blank for the press account. |
| opening | string | The date words that open the ecosystem sentence in that report. Blank where it has none. |
| source | string | Title of the official document behind the row. |
| page | string | PDF page of that document. For the reports of May 20 and Dec. 9, 2026, the page number printed in the report. Blank for a web text. |
| source_url | url | Address of the official document. |
| source_sha256 | id | SHA-256 of the complete document as saved. |

## Rows

All 15 rows.

| passage_id | kind | topic | date | date_label | period_ended | wording | reading | quotation | opening | source | page | source_url | source_sha256 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| N1 | earlier warning | Licenses for A100 and H100 chips | 2022-08-31 | Aug. 31, 2022 | 2022-07-31 | may benefit | A new license requirement could push customers in China toward other suppliers, even if licenses were granted. | Even if the USG grants the requested licenses, the new requirement may benefit our competitors |  | Nvidia Form 10-Q, quarter ended July 31, 2022 |  | https://www.sec.gov/Archives/edgar/data/1045810/000104581022000147/nvda-20220731.htm | a8d77aefcd9220abc433411ae04e9168a954b24635415e0e76f8cc8149aa83b7 |
| N2 | earlier warning | Nvidia’s general counsel in the press | 2023-10-05 | Oct. 5, 2023 |  |  | Tim Teter, Nvidia’s general counsel, described a risk that competitors would lead a new ecosystem. This is a paraphrase of a news report. |  |  | Reprint of a New York Times report, Oct. 5, 2023 |  | https://www.chinastrategy.org/2023/10/05/how-the-big-chip-makers-are-pushing-back-on-bidens-china-agenda/ | ed42237a2fbc85b5fcf19c8fe364627d10b696c193064d7cb7574d24dfa01463 |
| N3 | H20 event | License requirement | 2025-04-15 | April 15, 2025 |  |  | The government told Nvidia on April 9, 2025, that H20 exports to China would need a license. | On April 9, 2025, the U.S. government, or USG, informed NVIDIA Corporation, or the Company, that the USG requires a license for export to China |  | Nvidia Form 8-K, April 15, 2025 | 3 | https://www.sec.gov/Archives/edgar/data/1045810/000104581025000082/nvda-20250409.htm | 3e88b5ba063a381377aa01e8a4bf113208ed9a133d27a27dbaf34dd81e9ac21b |
| N4 | H20 event | Charge | 2025-08-27 | Aug. 27, 2025 | 2025-07-27 |  | Nvidia took a $4.5 billion charge for excess H20 inventory and purchase obligations. | we incurred a $4.5 billion charge in the first quarter of fiscal year 2026 associated with H20 for excess inventory and purchase obligations |  | Nvidia Form 10-Q, quarter ended July 27, 2025 | 28 | https://www.sec.gov/Archives/edgar/data/1045810/000104581025000209/nvda-20250727.htm | dcab862cb2499779baf23862fa71de75dc04054335f9d0930f786f11374e9771 |
| N5 | H20 event | Sales in China | 2025-08-27 | Aug. 27, 2025 | 2025-07-27 |  | Nvidia sold no H20 chips to customers based in China in the quarter. It did sell some elsewhere. | There were no H20 sales to China-based customers in the second quarter. |  | Nvidia Form 10-Q, quarter ended July 27, 2025 | 28 | https://www.sec.gov/Archives/edgar/data/1045810/000104581025000209/nvda-20250727.htm | dcab862cb2499779baf23862fa71de75dc04054335f9d0930f786f11374e9771 |
| N6 | ecosystem sentence | Rivals and their networks | 2025-11-19 | Nov. 19, 2025 | 2025-10-26 | will help | Being shut out of China’s data center market will help competitors build larger networks of developers and customers. | our effective foreclosure from the China market will help our competitors build larger developer and customer ecosystems to challenge us worldwide |  | Nvidia Form 10-Q, quarter ended Oct. 26, 2025 | 57 | https://www.sec.gov/Archives/edgar/data/1045810/000104581025000230/nvda-20251026.htm | 624da29ef47b8df3694aaee3874e976f677b24fadb31f27e7337856ac9aa647a |
| N7 | related passage | Licensing already helps some rivals | 2025-11-19 | Nov. 19, 2025 | 2025-10-26 | have already | The same report says elsewhere that licensing requirements had already benefited some competitors. | The licensing requirements have already and may in the future benefit certain of our competitors |  | Nvidia Form 10-Q, quarter ended Oct. 26, 2025 | 59 | https://www.sec.gov/Archives/edgar/data/1045810/000104581025000230/nvda-20251026.htm | 624da29ef47b8df3694aaee3874e976f677b24fadb31f27e7337856ac9aa647a |
| N8 | ecosystem sentence | Rivals and their networks | 2026-02-25 | Feb. 25, 2026 | 2026-01-25 | helped | Being shut out of China’s data center market helped competitors build larger networks of developers and customers. | our effective foreclosure from the China market helped our competitors build larger developer and customer ecosystems to challenge us worldwide | As of the end of fiscal year 2026 | Nvidia annual report, year ended Jan. 25, 2026 | 98 | https://www.sec.gov/Archives/edgar/data/1045810/000104581026000038/a2026-annualxreportxwebxfi.pdf#page=98 | 510a0b90a6ae3751842c5cdcfcf2ca3683e663e718e118c171da190817cfdde1 |
| N11 | ecosystem sentence | Rivals and their networks | 2026-05-20 | May 20, 2026 | 2026-04-26 | helped | The report repeats the past tense, as of the end of its own quarter. | our effective foreclosure from the China market helped our competitors build larger developer and customer ecosystems to challenge us worldwide | As of the end of the first quarter of fiscal year 2027 | Nvidia Form 10-Q, quarter ended April 26, 2026 | 36 | https://www.sec.gov/Archives/edgar/data/1045810/000104581026000052/nvda-20260426.htm | 8b2e09fe470ef92eec10a11138adef877d51d101a3203a8c6cd51b4cb25feee5 |
| N9 | ecosystem sentence | Rivals and their networks | 2026-08-26 | Aug. 26, 2026 | 2026-07-26 | helped | The report repeats the past tense, as of the end of its own quarter. | our effective foreclosure from the China market helped our competitors build larger developer and customer ecosystems to challenge us worldwide | As of the end of the second quarter of fiscal year 2027 | Nvidia Form 10-Q, quarter ended July 26, 2026 | 55 | https://www.sec.gov/Archives/edgar/data/1045810/000104581026000075/nvda-20260726.htm | 8e15ea330ae814a0320d230981beea110935a7db1d7f973946612bc4f65800a2 |
| N10 | H20 event | China’s limits on the H20 | 2026-08-26 | Aug. 26, 2026 | 2026-07-26 |  | Nvidia said the Chinese government had restricted the H20 sales that U.S. licenses allowed. | such sales were restricted by the PRC government, and we were unable to sell our H20 inventory |  | Nvidia Form 10-Q, quarter ended July 26, 2026 | 55 | https://www.sec.gov/Archives/edgar/data/1045810/000104581026000075/nvda-20260726.htm | 8e15ea330ae814a0320d230981beea110935a7db1d7f973946612bc4f65800a2 |
| N12 | newest report | The sentence is not in this report | 2026-12-09 | Dec. 9, 2026 | 2026-10-25 | may accelerate adoption of competing technologies | The sentence about larger networks is gone. The section on export rules says limits on access to Nvidia’s products may speed the use of rival technologies. | Restrictions on access to our products may accelerate adoption of competing technologies and permanently reduce our market share, even if restrictions are later eased. |  | Nvidia Form 10-Q, quarter ended Oct. 25, 2026 | 52 | https://www.sec.gov/Archives/edgar/data/1045810/000104581026000101/nvda-20261025.htm | 555f376191ce38e08e3c21351ad8c33f8ab495cdde16d81a1d6309e15fd7c0aa |
| N13 | newest report | Licensing helps some rivals | 2026-12-09 | Dec. 9, 2026 | 2026-10-25 | have already | The newest report still says that licensing requirements have benefited some competitors. | The licensing requirements have already and may in the future benefit certain of our competitors |  | Nvidia Form 10-Q, quarter ended Oct. 25, 2026 | 52 | https://www.sec.gov/Archives/edgar/data/1045810/000104581026000101/nvda-20261025.htm | 555f376191ce38e08e3c21351ad8c33f8ab495cdde16d81a1d6309e15fd7c0aa |
| N14 | newest report | Sales to China in the quarter | 2026-12-09 | Dec. 9, 2026 | 2026-10-25 |  | Nvidia gives $2.4 billion in China revenue from its Hopper data center products in the quarter. | Data Center Hopper products revenue to China during the quarter was $2.4 billion. |  | Nvidia Form 10-Q, quarter ended Oct. 25, 2026 | 51 | https://www.sec.gov/Archives/edgar/data/1045810/000104581026000101/nvda-20261025.htm | 555f376191ce38e08e3c21351ad8c33f8ab495cdde16d81a1d6309e15fd7c0aa |
| N15 | newest report | End of H200 shipments to China | 2026-12-09 | Dec. 9, 2026 | 2026-10-25 |  | Nvidia says it announced in November 2026 that it no longer ships the H200 to China. | In November 2026, we announced that we are no longer shipping H200s into the China market. |  | Nvidia Form 10-Q, quarter ended Oct. 25, 2026 | 51 | https://www.sec.gov/Archives/edgar/data/1045810/000104581026000101/nvda-20261025.htm | 555f376191ce38e08e3c21351ad8c33f8ab495cdde16d81a1d6309e15fd7c0aa |
