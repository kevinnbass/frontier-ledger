# Earlier bills in the chip bill S. 6088

Table `chip-bill-path` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One earlier bill of the 119th Congress, with the words it shares with the House defense bill and with S. 6088.

Note: Equal words show no authorship. The bills are those this site compared, not every bill on the subject.

- Rows: 21
- CSV: [chip-bill-path.csv](chip-bill-path.csv)
- Key: `measure_id`
- Shown on the site at: `#/analysis/how-the-chip-bill-passed`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| sponsor_id | members | bioguide | 21 | 0 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| measure_id | id | Congress and bill, such as us-119-HR3447. |
| congress | integer | Number of the Congress. |
| bill | string | Number of the bill. |
| name | string | Name in short, or its subject where it has no name. |
| title | string | Official title of the bill. |
| part | string | Subject the bill is grouped under. This site’s grouping. |
| sponsor_id | id | Bioguide identifier of the sponsor. |
| sponsor | string | Member who introduced the bill. |
| party | string | Party code of the sponsor. |
| introduced | date | Day the bill was introduced. |
| print_read | string | Version of the text that was compared. |
| committee_day | date | Day a House committee ordered the bill reported. Blank where none did. |
| committee_vote | string | Committee vote, yes to no. |
| house_day | date | Day the House passed the bill. Blank where it did not. |
| house_vote | string | House vote, yes to no. |
| bill_words | integer | Words in the text of the bill. |
| words_in_house_defense_bill | integer | Words of the bill that stand in a run of 25 or more equal words in sections 10301 to 10324 of H.R. 11244. |
| house_defense_sections | list | Those sections, separated by a semicolon. |
| words_in_s6088 | integer | Words of the bill that stand in a run of 25 or more equal words in S. 6088. |
| s6088_sections | list | Those sections of S. 6088, separated by a semicolon. |
| carried | string | passages, definitions only when every shared run lies in the list of definitions, or nothing. |
| text_url | url | Address of the text compared. |
| status_url | url | Address of the bill’s status file. |
| text_sha256 | string | Checksum of the saved text. |
| saved_day | date | Day the copy was saved. |

## Rows

All 21 rows.

| measure_id | congress | bill | name | title | part | sponsor_id | sponsor | party | introduced | print_read | committee_day | committee_vote | house_day | house_vote | bill_words | words_in_house_defense_bill | house_defense_sections | words_in_s6088 | s6088_sections | carried | text_url | status_url | text_sha256 | saved_day |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| us-119-S1705 | 119 | S. 1705 | Chip Security Act | A bill to require the Secretary of Commerce to issue standards with respect to chip security mechanisms for integrated circuit products, and for other purposes | Location checks on chips | C001095 | Tom Cotton | R | 2025-05-08 | as introduced |  |  |  |  | 1561 | 606 | § 10302; § 10303; § 10306 | 443 | § 4 | passages | https://www.govinfo.gov/content/pkg/BILLS-119s1705is/xml/BILLS-119s1705is.xml | https://www.govinfo.gov/bulkdata/BILLSTATUS/119/s/BILLSTATUS-119s1705.xml | a00b13652f0772f991e550b492b9b4c767486113c4068fc8b5d1416fe1074c2e | 2026-12-23 |
| us-119-HR3447 | 119 | H.R. 3447 | Chip Security Act | Chip Security Act | Location checks on chips | H001058 | Bill Huizenga | R | 2025-05-15 | as introduced | 2026-03-26 | 42 to 0 |  |  | 1540 | 607 | § 10302; § 10303; § 10306 | 444 | § 4 | passages | https://www.govinfo.gov/content/pkg/BILLS-119hr3447ih/xml/BILLS-119hr3447ih.xml | https://www.govinfo.gov/bulkdata/BILLSTATUS/119/hr/BILLSTATUS-119hr3447.xml | ac9e93fcc2b9864e6a9de4248691fbf0c728ebc99e55382e32a5d72a161b9cda | 2026-12-23 |
| us-119-HR6875 | 119 | H.R. 6875 | AI OVERWATCH Act | AI OVERWATCH Act | Licenses for AI chips | M001199 | Brian Mast | R | 2025-12-18 | as introduced | 2026-01-21 | 42 to 2 |  |  | 2218 | 713 | § 10316; § 10321 | 713 | § 2; § 6 | passages | https://www.govinfo.gov/content/pkg/BILLS-119hr6875ih/xml/BILLS-119hr6875ih.xml | https://www.govinfo.gov/bulkdata/BILLSTATUS/119/hr/BILLSTATUS-119hr6875.xml | 963e0508631a0e46ed3a3fe65d05cdd1bbbb66daa072c464978bb0a23957e003 | 2026-12-23 |
| us-119-S4456 | 119 | S. 4456 | AI OVERWATCH Act | AI OVERWATCH Act | Licenses for AI chips | B001299 | Jim Banks | R | 2026-04-30 | as introduced |  |  |  |  | 2869 | 1089 | § 10303; § 10316; § 10321 | 1061 | § 2; § 4; § 6 | passages | https://www.govinfo.gov/content/pkg/BILLS-119s4456is/xml/BILLS-119s4456is.xml | https://www.govinfo.gov/bulkdata/BILLSTATUS/119/s/BILLSTATUS-119s4456.xml | fc1304cba0aaf1d8e14bc09f6488f5d2ea388e3504e99d832af09de3226a30be | 2026-12-23 |
| us-119-HR8170 | 119 | H.R. 8170 | MATCH Act | MATCH Act | Chipmaking equipment | B001322 | Michael Baumgartner | R | 2026-04-02 | as introduced | 2026-04-22 | 36 to 8 |  |  | 2532 | 231 | § 10303; § 10316; § 10323 | 203 | § 3; § 4; § 6 | passages | https://www.govinfo.gov/content/pkg/BILLS-119hr8170ih/xml/BILLS-119hr8170ih.xml | https://www.govinfo.gov/bulkdata/BILLSTATUS/119/hr/BILLSTATUS-119hr8170.xml | 833b47ac3723b5288aa79330f55095b491e7b42aeb2564a9397cf5b516cc2a40 | 2026-12-23 |
| us-119-S4281 | 119 | S. 4281 | MATCH Act | Multilateral Alignment of Technology Controls on Hardware (MATCH) Act | Chipmaking equipment | R000618 | Pete Ricketts | R | 2026-04-13 | as introduced |  |  |  |  | 2553 | 388 | § 10323 | 388 | § 3 | passages | https://www.govinfo.gov/content/pkg/BILLS-119s4281is/xml/BILLS-119s4281is.xml | https://www.govinfo.gov/bulkdata/BILLSTATUS/119/s/BILLSTATUS-119s4281.xml | e1be3e9207b2fc140440847bd5babcef2862d16252750af4142ba9b23f9fcdfd | 2026-12-23 |
| us-119-HR4505 | 119 | H.R. 4505 | Export Controls Enforcement Act | Export Controls Enforcement Act | Enforcement | K000400 | Sydney Kamlager-Dove | D | 2025-07-17 | as introduced | 2026-04-22 | 41 to 3 |  |  | 667 | 201 | § 10322 | 201 | § 5 | passages | https://www.govinfo.gov/content/pkg/BILLS-119hr4505ih/xml/BILLS-119hr4505ih.xml | https://www.govinfo.gov/bulkdata/BILLSTATUS/119/hr/BILLSTATUS-119hr4505.xml | e6d27772256b10f06cb3f6fb6d65b15982b0ce892dd254342c5184308d59fce2 | 2026-12-23 |
| us-119-HR5853 | 119 | H.R. 5853 | Higher export control fines | To amend the Export Control Reform Act of 2018 to increase the civil penalties that may be imposed under such Act | Enforcement | S001224 | Keith Self | R | 2025-10-28 | as introduced | 2026-04-22 | 44 to 0 |  |  | 122 | 69 | § 10322 | 69 | § 5 | passages | https://www.govinfo.gov/content/pkg/BILLS-119hr5853ih/xml/BILLS-119hr5853ih.xml | https://www.govinfo.gov/bulkdata/BILLSTATUS/119/hr/BILLSTATUS-119hr5853.xml | 87dede642053bfd29bfd939229f188d37bf7e56c74584870253e4b020807ba20 | 2026-12-23 |
| us-119-HR8202 | 119 | H.R. 8202 | Ten years to bring export cases | To amend the Export Control Reform Act of 2018 to provide for a ten-year statute of limitations for export control violations | Enforcement | M001230 | Ryan Mackenzie | R | 2026-04-06 | as introduced | 2026-04-22 | 44 to 0 |  |  | 161 | 160 | § 10322 | 160 | § 5 | passages | https://www.govinfo.gov/content/pkg/BILLS-119hr8202ih/xml/BILLS-119hr8202ih.xml | https://www.govinfo.gov/bulkdata/BILLSTATUS/119/hr/BILLSTATUS-119hr8202.xml | ef0e2a84b986abfbfe7998c6153216133f1da31856a1515b8775a62c26043ee1 | 2026-12-23 |
| us-119-HR8287 | 119 | H.R. 8287 | Semiconductor Controls Effectiveness Act | Semiconductor Controls Effectiveness Act of 2026 | Enforcement | S001211 | Greg Stanton | D | 2026-04-15 | as introduced | 2026-04-22 | 43 to 0 |  |  | 829 | 109 | § 10322 | 109 | § 5 | passages | https://www.govinfo.gov/content/pkg/BILLS-119hr8287ih/xml/BILLS-119hr8287ih.xml | https://www.govinfo.gov/bulkdata/BILLSTATUS/119/hr/BILLSTATUS-119hr8287.xml | 4d3d8468608708d9e3b7c97472c0dac35a6846e8097523befe0f373db74d5cb9 | 2026-12-23 |
| us-119-HR8289 | 119 | H.R. 8289 | BIS Licensing Efficiency Act | BIS Licensing Efficiency Act of 2026 | Enforcement | M001137 | Gregory Meeks | D | 2026-04-15 | as introduced | 2026-04-22 | 44 to 0 |  |  | 1222 | 667 | § 10322 | 668 | § 5 | passages | https://www.govinfo.gov/content/pkg/BILLS-119hr8289ih/xml/BILLS-119hr8289ih.xml | https://www.govinfo.gov/bulkdata/BILLSTATUS/119/hr/BILLSTATUS-119hr8289.xml | cb3fb34f0988397f9b5e9a73180967c4de2ebc04cfc4fd7036322e72bcb23ba4 | 2026-12-23 |
| us-119-S4883 | 119 | S. 4883 | Higher export control fines | A bill to amend the Export Control Reform Act of 2018 to increase the civil penalties that may be imposed under that Act | Enforcement | K000393 | John Kennedy | R | 2026-06-24 | as introduced |  |  |  |  | 122 | 69 | § 10322 | 69 | § 5 | passages | https://www.govinfo.gov/content/pkg/BILLS-119s4883is/xml/BILLS-119s4883is.xml | https://www.govinfo.gov/bulkdata/BILLSTATUS/119/s/BILLSTATUS-119s4883.xml | 96502b4b3f4559db86277d6e293203fa6c294b1c0a0c0ac462710c0b72fbae4f | 2026-12-23 |
| us-119-S5380 | 119 | S. 5380 | Ten years to bring export cases | A bill to provide for a ten-year statute of limitations for export control violations under the Export Control Reform Act of 2018 | Enforcement | H001104 | Jon Husted | R | 2026-08-07 | as introduced |  |  |  |  | 161 | 160 | § 10322 | 160 | § 5 | passages | https://www.govinfo.gov/content/pkg/BILLS-119s5380is/xml/BILLS-119s5380is.xml | https://www.govinfo.gov/bulkdata/BILLSTATUS/119/s/BILLSTATUS-119s5380.xml | 904e0d38080273b1ac237fb1ace25132a9bb89f558cac1527ab1355fa9a92d2a | 2026-12-23 |
| us-119-HR8283 | 119 | H.R. 8283 | Deterring American AI Model Theft Act | Deterring American AI Model Theft Act of 2026 | Copying of AI models | H001058 | Bill Huizenga | R | 2026-04-15 | as introduced | 2026-04-22 | 43 to 0 |  |  | 2854 | 600 | § 10312; § 10313; § 10314; § 10315; § 10316; § 10321 | 597 | § 2; § 6 | passages | https://www.govinfo.gov/content/pkg/BILLS-119hr8283ih/xml/BILLS-119hr8283ih.xml | https://www.govinfo.gov/bulkdata/BILLSTATUS/119/hr/BILLSTATUS-119hr8283.xml | 6d72e3feacdd469d55318bb74a0fa3b816a1ce72e3ffbe0f0062b65cf878e881 | 2026-12-23 |
| us-119-S5252 | 119 | S. 5252 | BLADE Act | BLADE Act | Copying of AI models | H000601 | Bill Hagerty | R | 2026-08-05 | as introduced |  |  |  |  | 2976 | 1730 | § 10312; § 10313; § 10314; § 10315; § 10316; § 10321; § 10322 | 1436 | § 2; § 5; § 6 | passages | https://www.govinfo.gov/content/pkg/BILLS-119s5252is/xml/BILLS-119s5252is.xml | https://www.govinfo.gov/bulkdata/BILLSTATUS/119/s/BILLSTATUS-119s5252.xml | b3dc2226bd0265fbe12fd4ff92cdf02569b2a0df6ae756a6aad659122de1e4e2 | 2026-12-23 |
| us-119-HR5885 | 119 | H.R. 5885 | GAIN AI Act | GAIN AI Act of 2025 | Licenses for AI chips | M001194 | John Moolenaar | R | 2025-10-31 | as introduced |  |  |  |  | 1846 | 183 | § 10321 | 183 | § 2 | definitions only | https://www.govinfo.gov/content/pkg/BILLS-119hr5885ih/xml/BILLS-119hr5885ih.xml | https://www.govinfo.gov/bulkdata/BILLSTATUS/119/hr/BILLSTATUS-119hr5885.xml | cd1731905fa306c09b04540f299b60bf903a5304588cee5e396db54c4fa1f4ce | 2026-12-23 |
| us-119-S3150 | 119 | S. 3150 | GAIN AI Act | GAIN AI Act of 2025 | Licenses for AI chips | B001299 | Jim Banks | R | 2025-11-06 | as introduced |  |  |  |  | 1867 | 208 | § 10321 | 208 | § 2 | definitions only | https://www.govinfo.gov/content/pkg/BILLS-119s3150is/xml/BILLS-119s3150is.xml | https://www.govinfo.gov/bulkdata/BILLSTATUS/119/s/BILLSTATUS-119s3150.xml | 07211995798ebdd9f1482a3d9b916a802f8eacca9b1f210948583b70a4c668c1 | 2026-12-23 |
| us-119-S3374 | 119 | S. 3374 | SAFE Chips Act | SAFE Chips Act of 2025 | Licenses for AI chips | R000618 | Pete Ricketts | R | 2025-12-04 | as introduced |  |  |  |  | 691 | 108 | § 10321 | 108 | § 2 | definitions only | https://www.govinfo.gov/content/pkg/BILLS-119s3374is/xml/BILLS-119s3374is.xml | https://www.govinfo.gov/bulkdata/BILLSTATUS/119/s/BILLSTATUS-119s3374.xml | ada77eaca02d99d66fd7834bb771f27c94055dade3856526550d71aa3b9f5fcb | 2026-12-23 |
| us-119-HR2683 | 119 | H.R. 2683 | Remote Access Security Act | Remote Access Security Act | Licenses for AI chips | L000599 | Michael Lawler | R | 2025-04-07 | as passed by the House | 2025-04-09 | 51 to 0 | 2026-01-12 | 369 to 22 | 1175 | 0 |  | 0 |  | nothing | https://www.govinfo.gov/content/pkg/BILLS-119hr2683eh/xml/BILLS-119hr2683eh.xml | https://www.govinfo.gov/bulkdata/BILLSTATUS/119/hr/BILLSTATUS-119hr2683.xml | e90d64ede3b6bb1fae721082643ffb6b77666e239c8e85fff525e93f65e13c77 | 2026-12-23 |
| us-119-S5175 | 119 | S. 5175 | European investment in Ukraine’s defense | Fast Tracking European Investment in Ukraine’s Defense Act | Other | K000384 | Timothy Kaine | D | 2026-07-30 | as introduced |  |  |  |  | 523 | 0 |  | 0 |  | nothing | https://www.govinfo.gov/content/pkg/BILLS-119s5175is/xml/BILLS-119s5175is.xml | https://www.govinfo.gov/bulkdata/BILLSTATUS/119/s/BILLSTATUS-119s5175.xml | 4a0af896d70f44e41a0a534ff0a7db5deea45a816436cd09914accf29d632404 | 2026-12-23 |
| us-119-HR10912 | 119 | H.R. 10912 | European investment in Ukraine’s defense | Fast Tracking European Investment in Ukraine’s Defense Act | Other | K000375 | William Keating | D | 2026-10-26 | as introduced |  |  |  |  | 523 | 0 |  | 0 |  | nothing | https://www.govinfo.gov/content/pkg/BILLS-119hr10912ih/xml/BILLS-119hr10912ih.xml | https://www.govinfo.gov/bulkdata/BILLSTATUS/119/hr/BILLSTATUS-119hr10912.xml | d1d66ec2af6e835b7796f6229624a7d03fb8658b9bb471f6f37e57c52ee6b24c | 2026-12-23 |
