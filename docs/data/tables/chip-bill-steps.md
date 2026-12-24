# Steps of the chip bill

Table `chip-bill-steps` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One dated step of the House defense bills H.R. 8800 and H.R. 11244 or of the chip bill S. 6088.

Note: Votes on H.R. 11244 were on the whole defense bill or on its debate. The status row holds for the day it was read.

- Rows: 8
- CSV: [chip-bill-steps.csv](chip-bill-steps.csv)
- Key: `step_id`
- Shown on the site at: `#/analysis/how-the-chip-bill-passed`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| step_id | id | Short key of the step. |
| date | date | Day of the step or of the reading. |
| chamber | string | House, Senate or both. |
| bill | string | Bill the step belongs to. |
| event | string | What happened, in one sentence. |
| short | string | The row in a few words. |
| yeas | integer | Votes for the motion. Blank where no vote was recorded. |
| nays | integer | Votes against the motion. |
| not_voting | integer | Members who did not vote. |
| republican_yeas | integer | Republicans who voted yes. |
| democratic_yeas | integer | Democrats who voted yes. |
| result | string | Result as the record gives it, or the state of the bill. |
| source_url | url | Address of the record the row rests on. |
| saved_day | date | Day the copy was saved. |
| source_sha256 | string | Checksum of the saved copy of that record. |
| date_label | string | The date as the site prints it. |
| vote | string | Votes for and against in words, or that no vote was recorded. |

## Rows

All 8 rows.

| step_id | date | chamber | bill | event | short | yeas | nays | not_voting | republican_yeas | democratic_yeas | result | source_url | saved_day | source_sha256 | date_label | vote |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| first-defense-bill | 2026-07-22 | House | H.R. 8800 | The House passed an earlier defense bill. It shares no passage with the chip bill | Earlier defense bill | 216 | 212 | 3 | 209 | 6 | Passed | https://clerk.house.gov/evs/2026/roll278.xml | 2026-12-23 | 541fa8d9340952b4674afdc74e54b5ace14bbb7b465d1250b8b898ea1407e094 | July 22, 2026 | 216 to 212 |
| introduced | 2026-12-08 | House | H.R. 11244 | The House defense bill for fiscal year 2027 was introduced with the chip rules in it | Defense bill with chip rules introduced |  |  |  |  |  | Introduced | https://www.govinfo.gov/bulkdata/BILLSTATUS/119/hr/BILLSTATUS-119hr11244.xml | 2026-12-23 | 9d6e27eb5b1163df0bad568161a4713745a37dd53e1efa678540d4943b529412 | Dec. 8, 2026 |  |
| first-rule | 2026-12-10 | House | H.R. 11244 | The House voted down the rule for debating the defense bill (H.Res. 1691) | First rule for debate | 197 | 224 | 11 | 196 | 0 | Failed | https://clerk.house.gov/evs/2026/roll351.xml | 2026-12-23 | 160d17b684ea914673317796da92e056ea294aa99843e1126d98e28c2b301838 | Dec. 10, 2026 | 197 to 224 |
| second-rule | 2026-12-15 | House | H.R. 11244 | The House voted down a second rule for the debate (H.Res. 1699) | Second rule for debate | 212 | 216 | 4 | 211 | 0 | Failed | https://clerk.house.gov/evs/2026/roll359.xml | 2026-12-23 | b55fd059d7a3687eaf5eb66c0882882bc23bf809e69acaaf18c90ab96cd03760 | Dec. 15, 2026 | 212 to 216 |
| defense-vote | 2026-12-16 | House | H.R. 11244 | The defense bill failed, on a fast track that needs two thirds | Defense bill, needs two thirds | 205 | 216 | 11 | 200 | 4 | Failed | https://clerk.house.gov/evs/2026/roll366.xml | 2026-12-23 | b5ff85429ac95f15e04163247a7406286491691c8f5206ade4eb0471ccbdb0fa | Dec. 16, 2026 | 205 to 216 |
| senate-passage | 2026-12-20 | Senate | S. 6088 | The Senate introduced and passed the chip rules as a bill of their own, without a recorded vote | Chip bill, S. 6088 |  |  |  |  |  | Passed | https://www.govinfo.gov/bulkdata/BILLSTATUS/119/s/BILLSTATUS-119s6088.xml | 2026-12-23 | 9bc5423a02956b2014b5837ff4bf55d2c33220297b7311b1140f856245126205 | Dec. 20, 2026 | No recorded vote |
| house-passage | 2026-12-21 | House | S. 6088 | The House passed the same bill, on the same fast track | Chip bill, S. 6088 | 331 | 0 | 101 | 166 | 165 | Passed | https://clerk.house.gov/evs/2026/roll382.xml | 2026-12-23 | 4780cc380d5347cdab94895bb7516e396e3bf51933435df771b1dc7e4373fe1c | Dec. 21, 2026 | 331 to 0 |
| status | 2026-12-23 | Both | S. 6088 | The official status file shows its presentation to the President on Dec. 21, 2026 and no signature, veto or public law | it was not yet signed |  |  |  |  |  | Waiting for the President | https://www.govinfo.gov/bulkdata/BILLSTATUS/119/s/BILLSTATUS-119s6088.xml | 2026-12-23 | 146ef31a8c5c0878c498feaa1165db5398fcb11851fc00d93287c31c78a47f4d | Dec. 23, 2026 |  |
