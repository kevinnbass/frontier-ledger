# Witnesses at “AI and the American Dream”

Table `ai-american-dream-witnesses` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One witness at the Senate Banking hearing "AI and the American Dream" of June 11, 2026, as the committee page lists them.

Note: Compiled for this site from the saved official page (sources/edition-hearings-20261219). A witness list shows who testified, not what was said; no official transcript with page numbers is saved, so no words are quoted.

- Rows: 4
- CSV: [ai-american-dream-witnesses.csv](ai-american-dream-witnesses.csv)
- Key: `key`
- Shown on the site at: `#/analysis/ai-american-dream-hearing`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| organization_key | organizations | organization_id | 1 | 0 |
| official_url | hearings | official_url | 4 | 0 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| key | id | Row key, AD1 to AD4 in the order the committee page lists the witnesses. |
| date | date | The hearing's date as the official page prints it, written YYYY-MM-DD. |
| chamber | string | Senate or House. |
| committee | string | The full committee as the official page prints it. |
| hearing_title | string | The hearing's title as the official page prints it. |
| witness | string | The witness's name as printed, without the honorific (Mr., Dr., The Honorable). |
| witness_title | string | The witness's title as the official page prints it. |
| organization | string | The organization printed with the witness; empty when the page prints none beside a former office. |
| organization_key | id | The organization's organization_id in the site's table organizations; empty when the site has none. |
| testimony_url | url | Address of the written testimony as the official page links it; for the printed hearing, the printed hearing itself. |
| official_url | url | Address of the official hearing page the row was read from. |

## Rows

All 4 rows.

| key | date | chamber | committee | hearing_title | witness | witness_title | organization | organization_key | testimony_url | official_url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| AD1 | 2026-06-11 | Senate | United States Senate Committee on Banking, Housing, and Urban Affairs | AI and the American Dream: Promoting Innovation, Affordability, and American Dominance | Mike Flynn | Senior Vice President and Counsel | The Information Technology Industry Council |  | https://www.banking.senate.gov/download/flynn-testimony-6-11-26 | https://www.banking.senate.gov/hearings/ai-and-the-american-dream-promoting-innovation-affordability-and-american-dominance |
| AD2 | 2026-06-11 | Senate | United States Senate Committee on Banking, Housing, and Urban Affairs | AI and the American Dream: Promoting Innovation, Affordability, and American Dominance | David Feith | Senior Fellow | Hudson Institute | hudson | https://www.banking.senate.gov/download/feith-testimony-6-11-26 | https://www.banking.senate.gov/hearings/ai-and-the-american-dream-promoting-innovation-affordability-and-american-dominance |
| AD3 | 2026-06-11 | Senate | United States Senate Committee on Banking, Housing, and Urban Affairs | AI and the American Dream: Promoting Innovation, Affordability, and American Dominance | Will Rinehart | Senior Fellow | The American Enterprise Institute |  | https://www.banking.senate.gov/download/rinehart-testimony-6-11-26 | https://www.banking.senate.gov/hearings/ai-and-the-american-dream-promoting-innovation-affordability-and-american-dominance |
| AD4 | 2026-06-11 | Senate | United States Senate Committee on Banking, Housing, and Urban Affairs | AI and the American Dream: Promoting Innovation, Affordability, and American Dominance | Sarah Myers West | Co-Executive Director | AI Now |  | https://www.banking.senate.gov/download/west-testimony-6-11-26 | https://www.banking.senate.gov/hearings/ai-and-the-american-dream-promoting-innovation-affordability-and-american-dominance |
