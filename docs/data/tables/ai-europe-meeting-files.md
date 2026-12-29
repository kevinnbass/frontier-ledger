# Which meeting files this site counted

Table `ai-europe-meeting-files` of Frontier Ledger. Roster as of 2026-11-26.

One row is: A published meeting file

Note: British totals use both quarterly meeting files. The Commission file covers a term, from which this site takes the same calendar months.

- Rows: 3
- CSV: [ai-europe-meeting-files.csv](ai-europe-meeting-files.csv)
- Key: `key`
- Shown on the site at: `#/analysis/ai-companies-in-brussels-and-london`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| key | id | Publication in the sources list. |
| body | string | UK department or EU Commission. |
| period | string | Office or months covered by the return. |
| records | integer | Entries across the file. |
| included | integer | Entries with dates inside the window. |
| outside | integer | Entries outside that window. |
| found | integer | Entries within the dates naming at least one of the selected firms. |
| start | date | First day included. |
| through | date | Last day included. |
| year | year | Year of the meeting window. |
| checked | date | Read in U.S. Central time. |
| url | url | Official download at the time of reading. The register and Commission exports change. |

## Rows

All 3 rows.

| key | body | period | records | included | outside | found | start | through | year | checked | url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| eur-uk-1 | UK | January to March | 231 | 229 | 2 | 29 | 2026-01-01 | 2026-06-30 | 2026 | 2026-12-28 | https://assets.publishing.service.gov.uk/media/6a3e3cbe30b491f55b3c4aa1/Jan-Mar_2026_Ministers_Meetings_Transparency_Template__DSIT___002_.csv |
| eur-uk-q2-by-content | UK | April to June | 293 | 286 | 7 | 24 | 2026-01-01 | 2026-06-30 | 2026 | 2026-12-28 | https://assets.publishing.service.gov.uk/media/6ab290428cb3c0580e500fd6/Ministers_Overseas_Travel__Meetings_Transparency_Apr-Jun_2026__Meetings.csv |
| eur-office | EU | Commission offices | 13280 | 3443 | 9837 | 91 | 2026-01-01 | 2026-06-30 | 2026 | 2026-12-28 | https://ec.europa.eu/transparency-initiative/meetings/data/meetings/dataxml?name=meetingscommissionrepresentatives2429 |
