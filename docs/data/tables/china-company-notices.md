# China’s export control and unreliable entity notices

Table `china-company-notices` of Frontier Ledger. Roster as of 2026-11-26.

One row is: A numbered notice reviewed for U.S. additions

Note: A treatment of an older entry and a mixed list are included with zero U.S.-specific additions counted.

- Rows: 16
- CSV: [china-company-notices.csv](china-company-notices.csv)
- Key: `code`
- Shown on the site at: `#/analysis/each-sides-list-of-companies`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| code | id | List initial, year and notice number. |
| side | string | E for export controls, U for unreliable entities. |
| kind | string | Which Chinese list the notice adds to. |
| day | date | Original notice. |
| label | string | Display day of the paper. |
| number | integer | Notice within list and year. |
| notice | string | List, year and number. |
| basis | string | Scope of the notice. |
| items | integer | New entries of any origin, counting the TechInsights group once. |
| us_added | integer | Entries added in U.S.-specific notices. |
| reason | string | Stated rationale in notice or ministry explanation. |
| measure | string | Main measures at listing or in the later action. |
| last_step | string | Status of cited measures in records found. |
| effective | date | Start of later halt or latest pause. |
| months | integer | Months in latest pause. |
| record | string | Most recent measure or reason for separate treatment. |
| url | url | Address of the notice at China’s commerce ministry. |
| reason_url | url | Notice or ministry explanation of reasons. |
| measure_url | url | Later action if found, otherwise the notice. |

## Rows

All 16 rows.

| code | side | kind | day | label | number | notice | basis | items | us_added | reason | measure | last_step | effective | months | record | url | reason_url | measure_url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| E2025-1 | E | Export controls | 2025-01-02 | Jan. 2, 2025 | 1 | Export controls · 2025 No. 1 | U.S. additions | 28 | 28 | National security and nonproliferation | Ban on dual-use exports, applications in special cases | Original notice |  |  | Original notice | https://www.mofcom.gov.cn/zcfb/blgg/gg/2025nswbgg/art/2025/art_9b966e20a6934cc6b4fa2cf777626854.html | https://www.mofcom.gov.cn/zcfb/blgg/gg/2025nswbgg/art/2025/art_9b966e20a6934cc6b4fa2cf777626854.html | https://www.mofcom.gov.cn/zcfb/blgg/gg/2025nswbgg/art/2025/art_9b966e20a6934cc6b4fa2cf777626854.html |
| E2025-13 | E | Export controls | 2025-03-04 | March 4, 2025 | 13 | Export controls · 2025 No. 13 | U.S. additions | 15 | 15 | National security and nonproliferation | Ban on dual-use exports, applications in special cases | Stopped | 2025-11-10 |  | Stopped from Nov. 10, 2025 | https://www.mofcom.gov.cn/zcfb/blgg/gg/2025/art/2025/art_67b1b070edcb42e2ad9b8860c15f3b12.html | https://www.mofcom.gov.cn/zcfb/blgg/gg/2025/art/2025/art_67b1b070edcb42e2ad9b8860c15f3b12.html | https://exportcontrol.mofcom.gov.cn/article/gndt/202511/1186.html |
| E2025-21 | E | Export controls | 2025-04-04 | April 4, 2025 | 21 | Export controls · 2025 No. 21 | U.S. additions | 16 | 16 | National security and nonproliferation | Ban on dual-use exports, applications in special cases | Paused | 2026-11-10 | 2 | Paused from Nov. 10, 2026 for 2 months | https://www.mofcom.gov.cn/zcfb/blgg/gg/2025/art/2025/art_e1772b9dcc6c4337aa61f1f8847d0a61.html | https://www.mofcom.gov.cn/zcfb/blgg/gg/2025/art/2025/art_e1772b9dcc6c4337aa61f1f8847d0a61.html | https://aqygzj.mofcom.gov.cn/zhxx/art/2026/art_6916e641f2a54198993ef4fdf9ae1007.html |
| E2025-22 | E | Export controls | 2025-04-09 | April 9, 2025 | 22 | Export controls · 2025 No. 22 | U.S. additions | 12 | 12 | Possible harm to national security, nonproliferation obligations | Ban on dual-use exports, applications in special cases | Stopped | 2025-08-12 |  | Stopped from Aug. 12, 2025 | https://www.mofcom.gov.cn/zcfb/blgg/gg/2025/art/2025/art_a3535a90814b4d33bf9dc2878c65c9e0.html | https://www.mofcom.gov.cn/syxwfb/art/2025/art_d4effa9b3b08445b8decacdf7be16bf3.html | https://www.mofcom.gov.cn/xwfb/xwfyrth/art/2025/art_2d1e85ffaebf4ed9913f35f2afb5c436.html |
| E2025-51 | E | Export controls | 2025-09-25 | Sept. 25, 2025 | 51 | Export controls · 2025 No. 51 | U.S. additions | 3 | 3 | National security and nonproliferation | Ban on dual-use exports, applications in special cases | Original notice |  |  | Original notice | https://www.mofcom.gov.cn/zcfb/blgg/gg/2025/art/2025/art_250b2a4fdbd04ed19f626a5ce931492c.html | https://www.mofcom.gov.cn/zcfb/blgg/gg/2025/art/2025/art_250b2a4fdbd04ed19f626a5ce931492c.html | https://www.mofcom.gov.cn/zcfb/blgg/gg/2025/art/2025/art_250b2a4fdbd04ed19f626a5ce931492c.html |
| E2026-23 | E | Export controls | 2026-06-22 | June 22, 2026 | 23 | Export controls · 2026 No. 23 | U.S. additions | 10 | 10 | National security, nonproliferation and U.S. additions to military list | Ban on dual-use exports, applications in special cases plus a bar on transfers of Chinese-origin items worldwide | Original notice |  |  | Original notice | https://www.mofcom.gov.cn/zcfb/blgg/gg/2026/art/2026/art_aab677e956c943808cebf8c06a28ff0e.html | https://www.mofcom.gov.cn/syxwfb/art/2026/art_8c346cd946244987a35050f6ce21f3f3.html | https://www.mofcom.gov.cn/zcfb/blgg/gg/2026/art/2026/art_aab677e956c943808cebf8c06a28ff0e.html |
| U2025-1 | U | Unreliable entities | 2025-01-02 | Jan. 2, 2025 | 1 | Unreliable entities · 2025 No. 1 | U.S. additions | 10 | 10 | Arms sales to Taiwan | Ban on China-related imports, exports and new investment in China, restrictions on senior managers | Original notice |  |  | Original notice | https://www.mofcom.gov.cn/zcfb/blgg/gg/2025nswbgg/art/2025/art_6d2af2148a554e58854998d6b0770625.html | https://www.mofcom.gov.cn/zcfb/blgg/gg/2025nswbgg/art/2025/art_6d2af2148a554e58854998d6b0770625.html | https://www.mofcom.gov.cn/zcfb/blgg/gg/2025nswbgg/art/2025/art_6d2af2148a554e58854998d6b0770625.html |
| U2025-2 | U | Unreliable entities | 2025-01-14 | Jan. 14, 2025 | 2 | Unreliable entities · 2025 No. 2 | U.S. additions | 7 | 7 | Arms sales to Taiwan | Ban on China-related imports, exports and new investment in China, restrictions on senior managers | Original notice |  |  | Original notice | https://www.mofcom.gov.cn/zcfb/blgg/gg/2025/art/2025/art_4d8f19badfca417b9293f8479181706b.html | https://www.mofcom.gov.cn/zcfb/blgg/gg/2025/art/2025/art_4d8f19badfca417b9293f8479181706b.html | https://www.mofcom.gov.cn/zcfb/blgg/gg/2025/art/2025/art_4d8f19badfca417b9293f8479181706b.html |
| U2025-3 | U | Unreliable entities | 2025-01-15 | Jan. 15, 2025 | 3 | Unreliable entities · 2025 No. 3 | U.S. additions | 4 | 4 | Arms sales to Taiwan | Ban on China-related imports, exports and new investment in China, restrictions on senior managers | Original notice |  |  | Original notice | https://www.mofcom.gov.cn/zcfb/blgg/gg/2025/art/2025/art_a4e1d7ae955d409780b01fa4a08a1331.html | https://www.mofcom.gov.cn/zcfb/blgg/gg/2025/art/2025/art_a4e1d7ae955d409780b01fa4a08a1331.html | https://www.mofcom.gov.cn/zcfb/blgg/gg/2025/art/2025/art_a4e1d7ae955d409780b01fa4a08a1331.html |
| U2025-4 | U | Unreliable entities | 2025-02-04 | Feb. 4, 2025 | 4 | Unreliable entities · 2025 No. 4 | U.S. additions | 2 | 2 | Discrimination and disruption of dealings with Chinese firms | Listing, to be followed by measures | Original notice |  |  | See separate Illumina measure | https://www.mofcom.gov.cn/zcfb/blgg/gg/2025/art/2025/art_6af71ac99d00410d895a50abc044d148.html | https://www.mofcom.gov.cn/zcfb/blgg/gg/2025/art/2025/art_6af71ac99d00410d895a50abc044d148.html | https://www.mofcom.gov.cn/zcfb/blgg/gg/2025/art/2025/art_6af71ac99d00410d895a50abc044d148.html |
| U2025-5 | U | Unreliable entities | 2025-03-04 | March 4, 2025 | 5 | Unreliable entities · 2025 No. 5 | U.S. additions | 10 | 10 | Arms sales to Taiwan or military technology cooperation | Ban on China-related imports, exports and new investment in China | Stopped | 2025-11-10 |  | Stopped from Nov. 10, 2025 | https://www.mofcom.gov.cn/zcfb/blgg/gg/2025/art/2025/art_fe1f402f866f4216b1e835770df96f8c.html | https://www.mofcom.gov.cn/xwfb/xwfyrth/art/2025/art_6dea07353ae84009a922b17917c90b34.html | https://exportcontrol.mofcom.gov.cn/article/gndt/202511/1187.html |
| U2025-6 | U | Unreliable entities | 2025-03-04 | March 4, 2025 | 6 | Unreliable entities · 2025 No. 6 | Treatment of existing entry | 0 | 0 | Measure under earlier Illumina listing | Gene sequencers to China | Stopped | 2025-11-10 |  | Sequencer measure stopped from Nov. 10, 2025 | https://www.mofcom.gov.cn/zcfb/blgg/gg/2025/art/2025/art_5476ce842c764bd09fa530b97ebf96bb.html | https://www.mofcom.gov.cn/zcfb/blgg/gg/2025/art/2025/art_5476ce842c764bd09fa530b97ebf96bb.html | https://exportcontrol.mofcom.gov.cn/article/gndt/202511/1187.html |
| U2025-7 | U | Unreliable entities | 2025-04-04 | April 4, 2025 | 7 | Unreliable entities · 2025 No. 7 | U.S. additions | 11 | 11 | Military technology cooperation with Taiwan | Ban on China-related imports, exports and new investment in China | Paused | 2026-11-10 | 2 | Paused from Nov. 10, 2026 for 2 months | https://www.mofcom.gov.cn/zwgk/zcfb/art/2025/art_e4f474d3aeba4672913db1042d845d78.html | https://www.mofcom.gov.cn/syxwfb/art/2025/art_c046e3474a8d4f609843bb9e81140ac4.html | https://aqygzj.mofcom.gov.cn/zhxx/art/2026/art_79baf3b8a6a74cea8502b12299c9deaf.html |
| U2025-8 | U | Unreliable entities | 2025-04-09 | April 9, 2025 | 8 | Unreliable entities · 2025 No. 8 | U.S. additions | 6 | 6 | Arms sales to Taiwan or military technology cooperation | Ban on China-related imports, exports and new investment in China | Stopped | 2025-08-12 |  | Stopped from Aug. 12, 2025 | https://www.mofcom.gov.cn/zfxxgk/gkml/art/2025/art_ae31848a3b0044a29f6dfddc620ce2a7.html | https://www.mofcom.gov.cn/xwfb/xwfyrth/art/2025/art_ad155832a8574923b0014809f4fac4ae.html | https://www.mofcom.gov.cn/xwfb/xwfyrth/art/2025/art_da163bd3b6c74b468f43a58cf3d0b633.html |
| U2025-9 | U | Unreliable entities | 2025-09-25 | Sept. 25, 2025 | 9 | Unreliable entities · 2025 No. 9 | U.S. additions | 3 | 3 | Military technology cooperation with Taiwan | Ban on China-related imports, exports and new investment in China | Original notice |  |  | Original notice | https://www.mofcom.gov.cn/zfxxgk/gkml/art/2025/art_df7828fdeb2640f1ac16a84572bf695f.html | https://www.mofcom.gov.cn/syxwfb/art/2025/art_a7d9131f596f44dbaae0128c28c6ec3f.html | https://www.mofcom.gov.cn/zfxxgk/gkml/art/2025/art_df7828fdeb2640f1ac16a84572bf695f.html |
| U2025-10 | U | Unreliable entities | 2025-10-09 | Oct. 9, 2025 | 10 | Unreliable entities · 2025 No. 10 | Mixed, recorded separately | 14 | 0 | Ministry cites Taiwan ties, statements and help to foreign governments for the group | Ban on China-related imports, exports and new investment in China, limits on dealings including data transfers | Original notice |  |  | Original notice | https://www.mofcom.gov.cn/zcfb/blgg/gg/2025/art/2025/art_fa5c991e926144e8a13de34fe1b8e00a.html | https://english.mofcom.gov.cn/News/SpokesmansRemarks/art/2025/art_ae8ca3f16ddb475cb3a9b51a025887c9.html | https://www.mofcom.gov.cn/zcfb/blgg/gg/2025/art/2025/art_fa5c991e926144e8a13de34fe1b8e00a.html |
