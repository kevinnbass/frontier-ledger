# Entity List names in China by year

Table `entity-list-china-years` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One year of additions to and removals from the Entity List.

Note: Names with an address in mainland China or Hong Kong, through Dec. 22, 2026. A name listed several times counts once. The mark for AI and chips is this site’s. names_elsewhere counts only names still listed.

- Rows: 30
- CSV: [entity-list-china-years.csv](entity-list-china-years.csv)
- Key: `year`
- Shown on the site at: `#/analysis/entity-list-by-year`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| year | id | Calendar year of the listing. |
| names_added | integer | Names added in the year. |
| ai_chip_names | integer | AI and chip names among them. |
| other_names | integer | All others among them. |
| of_them_removed_since | integer | Names added in the year and taken off later. |
| names_removed | integer | Names taken off in the year. |
| bare_addresses | integer | Bare addresses added, not in the counts. |
| names_elsewhere | integer | Names without an address in China or Hong Kong added in the year and still listed. |
| year_note | string | A rule or a check of the year that the counts depend on. |
| year_note_url | url | The notice the note rests on. |

## Rows

All 30 rows.

| year | names_added | ai_chip_names | other_names | of_them_removed_since | names_removed | bare_addresses | names_elsewhere | year_note | year_note_url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1997 | 1 | 0 | 1 | 0 | 0 | 0 | 3 |  |  |
| 1998 | 0 | 0 | 0 | 0 | 0 | 0 | 3 |  |  |
| 1999 | 6 | 0 | 6 | 0 | 0 | 0 | 0 |  |  |
| 2000 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  |  |
| 2001 | 14 | 0 | 14 | 0 | 0 | 0 | 21 |  |  |
| 2002 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  |  |
| 2003 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  |  |
| 2004 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  |  |
| 2005 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  |  |
| 2006 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  |  |
| 2007 | 0 | 0 | 0 | 0 | 0 | 0 | 3 |  |  |
| 2008 | 22 | 0 | 22 | 18 | 0 | 0 | 73 |  |  |
| 2009 | 5 | 0 | 5 | 1 | 1 | 0 | 9 |  |  |
| 2010 | 19 | 0 | 19 | 0 | 2 | 0 | 25 |  |  |
| 2011 | 14 | 0 | 14 | 0 | 2 | 0 | 53 |  |  |
| 2012 | 4 | 0 | 4 | 0 | 9 | 0 | 76 |  |  |
| 2013 | 12 | 0 | 12 | 0 | 0 | 0 | 38 |  |  |
| 2014 | 32 | 0 | 32 | 2 | 3 | 0 | 60 |  |  |
| 2015 | 20 | 4 | 16 | 1 | 3 | 0 | 61 |  |  |
| 2016 | 23 | 0 | 23 | 5 | 0 | 0 | 172 |  |  |
| 2017 | 1 | 0 | 1 | 0 | 4 | 0 | 37 |  |  |
| 2018 | 54 | 6 | 48 | 0 | 1 | 0 | 79 |  |  |
| 2019 | 108 | 14 | 94 | 0 | 2 | 0 | 90 |  |  |
| 2020 | 151 | 17 | 134 | 3 | 0 | 0 | 136 |  |  |
| 2021 | 82 | 16 | 66 | 0 | 0 | 0 | 70 |  |  |
| 2022 | 68 | 30 | 38 | 0 | 1 | 0 | 441 |  |  |
| 2023 | 155 | 20 | 135 | 0 | 1 | 0 | 287 |  |  |
| 2024 | 249 | 140 | 109 | 0 | 1 | 15 | 241 |  |  |
| 2025 | 128 | 51 | 77 | 1 | 1 | 3 | 47 | A rule in effect on Sept. 29, 2025 put units owned 50 percent or more by listed names under the list. It has been suspended since Nov. 10, 2025. | https://www.federalregister.gov/documents/2025/09/30/2025-19001/expansion-of-end-user-controls-to-cover-affiliates-of-certain-listed-entities |
| 2026 | 3 | 3 | 0 | 0 | 0 | 0 | 51 | The suspension of the 2025 rule on owned units runs through Jan. 10, 2027. The newest notice was checked in the Federal Register on Dec. 23, 2026. | https://www.federalregister.gov/documents/2026/11/09/2026-22793/extension-of-the-suspension-of-expansion-of-end-user-controls-for-affiliates-of-certain-listed |
