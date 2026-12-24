# METR commitments

Table `metr-commitments` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One commitment figure for METR: the announcement, a compatible listing, or an example outside the calculation.

- Rows: 6
- CSV: [metr-commitments.csv](metr-commitments.csv)
- Key: `name`
- Shown on the site at: `#/safety/metr`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| name | string | Name of the commitment or funder. |
| amount_usd | usd | The amount as its source states it, of the kind in type: METR's estimate of approximate commitments, a compatible listing, or one of four examples outside that estimate (a transfer, a commitment, a recommendation, a filed grant); do not add the rows. |
| date | string | Date of the source (YYYY-MM-DD), or for the examples a short label of the record as the study gives it, such as SFF-2024. |
| type | string | Kind of figure: approximate commitments, compatible listing only, transfer and similar. |
| url | url | Address of the source. |

## Rows

All 6 rows.

| name | amount_usd | date | type | url |
| --- | --- | --- | --- | --- |
| METR estimate | 71000000.00 | 2026-08-14 | approximate commitments | https://metr.org/blog/2026-08-14-funding-update/ |
| Packard Foundation | 350000.00 | 2026-07-06 | compatible listing only | https://www.packard.org/grantee/model-evaluation-and-threat-research/ |
| Alignment Research Center | 4501424.00 | 2024-12-31 | transfer | https://apps.irs.gov/pub/epostcard/990/xml/2025/2025_TEOS_XML_11C.zip |
| The Audacious Project (TED) | 17000000.00 | 2024-10-09 | commitment | https://metr.org/blog/2024-10-09-new-support-through-the-audacious-project/ |
| Survival and Flourishing Fund (Jaan Tallinn) | 204000.00 | SFF-2024 | recommendation | https://survivalandflourishing.fund/ |
| Vanguard Charitable Endowment Program | 4000000.00 | FY2025 (2024-07-01 to 2025-06-30) | filed_grant | https://projects.propublica.org/nonprofits/full_text/202621329349306657/IRS990ScheduleI |
