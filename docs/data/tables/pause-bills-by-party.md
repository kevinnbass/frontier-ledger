# Pause bills by party

Table `pause-bills-by-party` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One party of the members table: its members serving, and how many sponsor or cosponsor a data center pause bill.

Note: Computed by the site from its own tables members, data-centers (rows of type Pause bill) and ai-bill-sponsors. Sponsorship as the bill records list it, not votes; members on the roster of the members table only.

- Rows: 3
- CSV: [pause-bills-by-party.csv](pause-bills-by-party.csv)
- Key: `party`
- Shown on the site at: `#/analysis/pause-bills-by-party`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| party | id | Party code as the site's members table gives it: D, R or I. |
| members | integer | Members of that party on the roster of the members table. |
| members_on_pause_bill | integer | Of them, members who sponsor or cosponsor a data center pause bill (data-centers rows of type Pause bill). |
| house_members | integer | Members of that party in the House, on the roster. |
| house_on_pause_bill | integer | Of them, House members who sponsor or cosponsor a pause bill. |
| senate_members | integer | Members of that party in the Senate, on the roster. |
| senate_on_pause_bill | integer | Of them, senators who sponsor or cosponsor a pause bill. |
| bills | list | The pause bills that party's members sponsor or cosponsor, separated by "; ". |
| roster_date | date | Date of the members roster the counts use. |

## Rows

All 3 rows.

| party | members | members_on_pause_bill | house_members | house_on_pause_bill | senate_members | senate_on_pause_bill | bills | roster_date |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| D | 259 | 21 | 214 | 21 | 45 | 0 | H.R. 9442 | 2026-11-26 |
| I | 3 | 1 | 1 | 0 | 2 | 1 | S. 4214 | 2026-11-26 |
| R | 271 | 1 | 218 | 0 | 53 | 1 | S. 5889 | 2026-11-26 |
