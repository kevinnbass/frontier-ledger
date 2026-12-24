# White House meetings per chip rule

Table `chip-rule-meeting-counts` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One chip export rule number with the meetings that the office lists for it.

Note: A rule that the office did not review has no meetings, and the search page does not say so.

- Rows: 7
- CSV: [chip-rule-meeting-counts.csv](chip-rule-meeting-counts.csv)
- Key: `rule_number`
- Shown on the site at: `#/analysis/who-met-on-the-diffusion-rule`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| rule_number | id | Regulation number that the office gives the rule. One number can cover several documents: 0694-AI94 also stands on the rule of October 2022. |
| rule | string | The rule in a few words. |
| published | date | Day the rule was published. |
| listed | integer | Meetings the register lists for the number. |
| held | integer | Meetings held on the rule itself, without those on taking it back. |
| no_show | integer | Meetings on the rule itself that are marked as a no-show. |
| undoing_held | integer | Meetings held on taking the rule back. |
| undoing_no_show | integer | Meetings on taking the rule back that are marked as a no-show. |
| document_number | string | Federal Register document number of the rule. |
| document_title | string | Title of the rule. |
| significant | string | Whether the text of the rule calls it significant for the office’s review: yes or no. |
| document_url | url | Address of the rule. |
| source_url | url | Address of the record the row rests on. |
| saved_day | date | Day the copy was saved. |
| source_sha256 | string | Checksum of the saved copy of that record. |
| significant_quote | string | The words of the rule on that, exact. |

## Rows

All 7 rows.

| rule_number | rule | published | listed | held | no_show | undoing_held | undoing_no_show | document_number | document_title | significant | document_url | source_url | saved_day | source_sha256 | significant_quote |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 0694-AJ90 | AI Diffusion rule | 2025-01-15 | 4 | 2 | 0 | 1 | 1 | 2025-00636 | Framework for Artificial Intelligence Diffusion | yes | https://www.federalregister.gov/documents/2025/01/15/2025-00636/framework-for-artificial-intelligence-diffusion | https://www.reginfo.gov/public/do/eom12866SearchResults?pubId=&rin=0694-AJ90&viewRule=true | 2026-12-23 | 2462cbf066f7875b57de634893f26192d33bca2f0e6ed11f2be6664b2a2c96df | This interim final rule has been designated a “significant regulatory action under section 3(f) of Executive Order 12866 |
| 0694-AI94 | AI chip rule of October 2023 | 2023-10-25 | 2 | 1 | 1 | 0 | 0 | 2023-23055 | Implementation of Additional Export Controls: Certain Advanced Computing Items; Supercomputer and Semiconductor End Use; Updates and Corrections | yes | https://www.federalregister.gov/documents/2023/10/25/2023-23055/implementation-of-additional-export-controls-certain-advanced-computing-items-supercomputer-and | https://www.reginfo.gov/public/do/eom12866SearchResults?pubId=&rin=0694-AI94&viewRule=true | 2026-12-23 | 5dce85b57314f6a11496f1dc5b1e1ee2f2dcdb7cd7ce5f0539ef1556d198d569 | This interim final rule has been designated a “significant regulatory action under Executive Order 12866. |
| 0694-AJ23 | Chipmaking equipment rule of October 2023 | 2023-10-25 | 1 | 1 | 0 | 0 | 0 | 2023-23049 | Export Controls on Semiconductor Manufacturing Items | yes | https://www.federalregister.gov/documents/2023/10/25/2023-23049/export-controls-on-semiconductor-manufacturing-items | https://www.reginfo.gov/public/do/eom12866SearchResults?pubId=&rin=0694-AJ23&viewRule=true | 2026-12-23 | 8f5f6e6a9de3d0c5e217c973e08c16b26bfb0d7431adb9ddbd14049236dd5192 | This interim final rule has been designated a “significant regulatory action under Executive Order 12866. |
| 0694-AJ74 | High-bandwidth memory rule of December 2024 | 2024-12-05 | 0 | 0 | 0 | 0 | 0 | 2024-28270 | Foreign-Produced Direct Product Rule Additions, and Refinements to Controls for Advanced Computing and Semiconductor Manufacturing Items | no | https://www.federalregister.gov/documents/2024/12/05/2024-28270/foreign-produced-direct-product-rule-additions-and-refinements-to-controls-for-advanced-computing | https://www.reginfo.gov/public/do/eom12866SearchResults?pubId=&rin=0694-AJ74&viewRule=true | 2026-12-23 | cb26a2072a40aae991bfb86824af18d0ce35f1d78f76b3af10d8294f7b8a2385 | this final rule has not been determined to be a “significant regulatory action. |
| 0694-AJ98 | Chip foundry rule of January 2025 | 2025-01-16 | 0 | 0 | 0 | 0 | 0 | 2025-00711 | Implementation of Additional Due Diligence Measures for Advanced Computing Integrated Circuits; Amendments and Clarifications; and Extension of Comment Period | no | https://www.federalregister.gov/documents/2025/01/16/2025-00711/implementation-of-additional-due-diligence-measures-for-advanced-computing-integrated-circuits | https://www.reginfo.gov/public/do/eom12866SearchResults?pubId=&rin=0694-AJ98&viewRule=true | 2026-12-23 | 1b2d9e2dce223599cc898310ec69ed1e97075039bb739bc82594e8dc4de195b8 | this final rule has not been determined to be a “significant regulatory action. |
| 0694-AK43 | H200 license rule of January 2026 | 2026-01-15 | 0 | 0 | 0 | 0 | 0 | 2026-00789 | Revision to License Review Policy for Advanced Computing Commodities | yes | https://www.federalregister.gov/documents/2026/01/15/2026-00789/revision-to-license-review-policy-for-advanced-computing-commodities | https://www.reginfo.gov/public/do/eom12866SearchResults?pubId=&rin=0694-AK43&viewRule=true | 2026-12-23 | d9c9f124e07bbbe5a94c361f201431a9c1bb830bd4eaa48b08177645472ebeb8 | This rule has been determined to be significant pursuant to section 3(f) of E.O. 12866. |
| 0694-AK50 | Remote access rule of November 2026 | 2026-11-19 | 0 | 0 | 0 | 0 | 0 | 2026-23529 | Addressing Remote Access to Advanced Semiconductors | no | https://www.federalregister.gov/documents/2026/11/19/2026-23529/addressing-remote-access-to-advanced-semiconductors | https://www.reginfo.gov/public/do/eom12866SearchResults?pubId=&rin=0694-AK50&viewRule=true | 2026-12-23 | 64f2e45fbfe700c06b2240e04d71e777154807ce0aab2a7797c3de39ffe9651a | this rule has been determined to be not significant. |
