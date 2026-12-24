# AI and export control bills by Congress

Table `ai-chip-bills-by-congress` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One two-year Congress, with its AI bills by sponsor and result, its export control bills, and all bills and resolutions introduced.

Note: A bill can be on AI and on export controls at once, so the two counts can add up to more than the bills.

- Rows: 7
- CSV: [ai-chip-bills-by-congress.csv](ai-chip-bills-by-congress.csv)
- Key: `congress`
- Shown on the site at: `#/analysis/ai-bills-since-2013`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| congress | integer | Number of the Congress. |
| years | string | Years of the Congress. The present one ends on Jan. 3, 2027. |
| all_measures | integer | Bills and resolutions of all kinds introduced, on every subject, through Dec. 21, 2026. |
| ai_bills | integer | Bills and resolutions with a provision on AI. With identical House and Senate bills counted once, 20 in 2017–18 and 478 in 2025–26. |
| ai_per_100 | number | AI bills among every 100 bills and resolutions introduced. |
| ai_in_title | integer | AI bills with artificial intelligence or AI in a title. |
| democratic_sponsors | integer | AI bills introduced by a Democrat. |
| republican_sponsors | integer | AI bills introduced by a Republican. |
| independent_sponsors | integer | AI bills introduced by an independent. |
| with_cosponsors | integer | AI bills with at least one cosponsor. |
| both_parties | integer | AI bills signed by at least one Democrat and one Republican. |
| past_committee | integer | AI bills that got further than introduction. |
| became_law | integer | AI bills that became law under their own number with a provision on AI in the final text. |
| ai_added_later | integer | Of these laws, those with nothing on AI in the first printed version. |
| members | integer | Members who signed at least one AI bill. |
| export_bills | integer | Bills and resolutions with a provision on export controls. |
| export_names_chip | integer | Of these, bills that name a chip in some printed version. |
| export_no_chip | integer | Of these, bills that name none in any. |
| export_and_ai | integer | Of the export control bills, those also on AI. |
| export_laws | integer | Export control bills that became law with such a provision. |
| last_introduced | date | Day the latest of the listed bills was introduced. |
| status_read | date | Day the official status files of bills that had passed both chambers were last read. Blank for earlier Congresses. |

## Rows

All 7 rows.

| congress | years | all_measures | ai_bills | ai_per_100 | ai_in_title | democratic_sponsors | republican_sponsors | independent_sponsors | with_cosponsors | both_parties | past_committee | became_law | ai_added_later | members | export_bills | export_names_chip | export_no_chip | export_and_ai | export_laws | last_introduced | status_read |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 113 | 2013–14 | 10636 | 0 | 0.00 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 12 | 0 | 12 | 0 | 2 | 2014-12-12 |  |
| 114 | 2015–16 | 12063 | 0 | 0.00 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 11 | 0 | 11 | 0 | 1 | 2016-09-12 |  |
| 115 | 2017–18 | 13555 | 22 | 0.16 | 7 | 7 | 15 | 0 | 17 | 15 | 7 | 1 | 1 | 97 | 20 | 3 | 17 | 3 | 1 | 2018-12-21 |  |
| 116 | 2019–20 | 16601 | 86 | 0.52 | 30 | 53 | 33 | 0 | 66 | 41 | 31 | 4 | 2 | 347 | 36 | 10 | 26 | 7 | 4 | 2020-12-17 |  |
| 117 | 2021–22 | 17817 | 112 | 0.63 | 24 | 88 | 23 | 1 | 88 | 47 | 40 | 7 | 5 | 420 | 29 | 10 | 19 | 6 | 1 | 2022-12-21 |  |
| 118 | 2023–24 | 19315 | 268 | 1.39 | 134 | 169 | 98 | 1 | 211 | 137 | 69 | 4 | 2 | 420 | 40 | 11 | 29 | 5 | 1 | 2024-12-24 |  |
| 119 | 2025–26 | 21004 | 515 | 2.45 | 299 | 258 | 254 | 3 | 396 | 258 | 87 | 6 | 3 | 514 | 68 | 35 | 33 | 10 | 1 | 2026-12-20 | 2026-12-23 |
