# Witnesses at the House AI arms race hearing

Table `house-ai-arms-race-witnesses` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One witness at the House Foreign Affairs hearing of Jan. 14, 2026, as the House committee repository page lists them.

Note: Compiled for this site from the saved official page (sources/edition-hearings-20261219). A witness list shows who testified, not what was said; no official transcript with page numbers is saved, so no words are quoted.

- Rows: 3
- CSV: [house-ai-arms-race-witnesses.csv](house-ai-arms-race-witnesses.csv)
- Key: `key`
- Shown on the site at: `#/analysis/house-ai-arms-race-hearing`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| official_url | hearings | official_url | 3 | 0 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| key | id | Row key: the hearing date and the witness's last name in lower case. |
| date | date | The hearing's date as the official page prints it, written YYYY-MM-DD. |
| committee | string | The full committee as the official page prints it. |
| hearing_title | string | The hearing's title as the official page prints it. |
| witness | string | The witness's name as printed, without the honorific (Mr., Dr., The Honorable). |
| witness_title | string | The witness's title as the official page prints it. |
| organization | string | The organization printed with the witness; empty when the page prints none beside a former office. |
| testimony_url | url | Address of the written testimony as the official page links it; for the printed hearing, the printed hearing itself. |
| official_url | url | Address of the official hearing page the row was read from. |

## Rows

All 3 rows.

| key | date | committee | hearing_title | witness | witness_title | organization | testimony_url | official_url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 2026-01-14-pottinger | 2026-01-14 | Committee on Foreign Affairs | Winning the AI Arms Race Against the Chinese Communist Party | Matt Pottinger | Former Deputy U.S. National Security Advisor |  | http://docs.house.gov/meetings/FA/FA00/20260114/118814/HHRG-119-FA00-Wstate-PottingerM-20260114-U1.pdf | https://docs.house.gov/Committee/Calendar/ByEvent.aspx?EventID=118814 |
| 2026-01-14-cass | 2026-01-14 | Committee on Foreign Affairs | Winning the AI Arms Race Against the Chinese Communist Party | Oren Cass | Founder and Chief Economist, American Compass | American Compass | http://docs.house.gov/meetings/FA/FA00/20260114/118814/HHRG-119-FA00-Wstate-CassO-20260114.pdf | https://docs.house.gov/Committee/Calendar/ByEvent.aspx?EventID=118814 |
| 2026-01-14-finer | 2026-01-14 | Committee on Foreign Affairs | Winning the AI Arms Race Against the Chinese Communist Party | Jon Finer | Former Principal Deputy U.S. National Security Advisor |  | http://docs.house.gov/meetings/FA/FA00/20260114/118814/HHRG-119-FA00-Wstate-FinerJ-20260114.pdf | https://docs.house.gov/Committee/Calendar/ByEvent.aspx?EventID=118814 |
