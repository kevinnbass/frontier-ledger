# Names in China on the Entity List

Table `entity-list-china-names` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One name, or bare address, in China or Hong Kong that the Commerce Department put on its Entity List.

Note: Names with an address in mainland China or Hong Kong, through Dec. 22, 2026. A name listed several times counts once. The mark for AI and chips is this site’s. Rows of kind address have no name and are not in the counts.

- Rows: 1189
- CSV: [entity-list-china-names.csv](entity-list-china-names.csv)
- Key: `name_id`
- Shown on the site at: `#/analysis/entity-list-by-year`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| year | entity-list-china-years | year | 1189 | 0 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| name_id | id | The name in small letters, numbered if it repeats. |
| name | string | Name as the list prints it. |
| kind | string | name, or address for a bare address. |
| day | date | Day the listing took effect. |
| year | year | Year of that day. |
| place | string | Where the addresses are. |
| ai_chip | string | yes if marked as an AI or chip name. |
| ai_chip_reason | string | Why it has the mark. |
| status | string | listed or removed. |
| removed | date | Day it was taken off. |
| notice | id | Number of the notice that added it. |
| citation | string | Place of the notice in the Federal Register. |
| notice_url | url | The notice that added it. |
| removal_url | url | The notice that took it off. |
| note | string | How the day was found, where it is not the list’s. |

## Rows

First 20 of 1189 rows. The whole table is the CSV.

| name_id | name | kind | day | year | place | ai_chip | ai_chip_reason | status | removed | notice | citation | notice_url | removal_url | note |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| chinese-academy-of-engineering-physics | Chinese Academy of Engineering Physics | name | 1997-06-30 | 1997 | China | no |  | listed |  | 97-17146 | 62 FR 35334 | https://www.federalregister.gov/documents/1997/06/30/97-17146/revisions-to-the-export-administration-regulations-additions-to-the-entity-list |  |  |
| china-aerodynamics-research-and-development-center-cardc | China Aerodynamics Research and Development Center (CARDC) | name | 1999-05-28 | 1999 | China | no |  | listed |  | 99-13351 | 64 FR 28909 | https://www.federalregister.gov/documents/1999/05/28/99-13351/entity-list-addition-of-entities-located-in-the-peoples-republic-of-china-and-correction-to-spelling |  |  |
| china-aerospace-science-and-technology-corporation-casc-1st-academy-12-research-institute | China Aerospace Science and Technology Corporation (CASC) 1st Academy 12 Research Institute | name | 1999-05-28 | 1999 | China | no |  | listed |  | 99-13351 | 64 FR 28909 | https://www.federalregister.gov/documents/1999/05/28/99-13351/entity-list-addition-of-entities-located-in-the-peoples-republic-of-china-and-correction-to-spelling |  |  |
| china-aerospace-science-and-technology-corporation-casc-1st-academy-702-research-institute | China Aerospace Science and Technology Corporation (CASC) 1st Academy 702 Research Institute | name | 1999-05-28 | 1999 | China | no |  | listed |  | 99-13351 | 64 FR 28909 | https://www.federalregister.gov/documents/1999/05/28/99-13351/entity-list-addition-of-entities-located-in-the-peoples-republic-of-china-and-correction-to-spelling |  |  |
| china-aerospace-science-and-technology-corporation-casc-8th-academy | China Aerospace Science and Technology Corporation (CASC) 8th Academy | name | 1999-05-28 | 1999 | China | no |  | listed |  | 99-13351 | 64 FR 28909 | https://www.federalregister.gov/documents/1999/05/28/99-13351/entity-list-addition-of-entities-located-in-the-peoples-republic-of-china-and-correction-to-spelling |  |  |
| china-aerospace-science-and-technology-corporation-casc-8th-academy-811-research-institute | China Aerospace Science and Technology Corporation (CASC) 8th Academy 811 Research Institute | name | 1999-05-28 | 1999 | China | no |  | listed |  | 99-13351 | 64 FR 28909 | https://www.federalregister.gov/documents/1999/05/28/99-13351/entity-list-addition-of-entities-located-in-the-peoples-republic-of-china-and-correction-to-spelling |  |  |
| northwest-institute-of-nuclear-technology-in-the-science-research-nintf | Northwest Institute of Nuclear Technology in the Science Research (NINTF) | name | 1999-05-28 | 1999 | China | no |  | listed |  | 99-13351 | 64 FR 28909 | https://www.federalregister.gov/documents/1999/05/28/99-13351/entity-list-addition-of-entities-located-in-the-peoples-republic-of-china-and-correction-to-spelling |  |  |
| baotou-guanghua-chemical-industrial-corporation-parent-organization-china-national-nuclear | Baotou Guanghua Chemical Industrial Corporation (Parent Organization: China National Nuclear Group Corporation (CNNC)) | name | 2001-05-14 | 2001 | China | no |  | listed |  | 01-12188 | 66 FR 24264 | https://www.federalregister.gov/documents/2001/05/14/01-12188/entity-list-revisions-and-additions |  |  |
| beijing-university-of-aeronautics-and-astronautics-buaa | Beijing University of Aeronautics and Astronautics (BUAA) | name | 2001-05-14 | 2001 | China | no |  | listed |  | 01-12188 | 66 FR 24264 | https://www.federalregister.gov/documents/2001/05/14/01-12188/entity-list-revisions-and-additions |  |  |
| china-aerospace-science-and-industry-corporation-casic-3rd-academy | China Aerospace Science and Industry Corporation (CASIC) 3rd Academy | name | 2001-05-14 | 2001 | China | no |  | listed |  | 01-12188 | 66 FR 24264 | https://www.federalregister.gov/documents/2001/05/14/01-12188/entity-list-revisions-and-additions |  |  |
| china-aerospace-science-and-industry-corporation-casic-3rd-academy-s-159-factory | China Aerospace Science and Industry Corporation (CASIC) 3rd Academy's 159 Factory | name | 2001-05-14 | 2001 | China | no |  | listed |  | 01-12188 | 66 FR 24264 | https://www.federalregister.gov/documents/2001/05/14/01-12188/entity-list-revisions-and-additions |  |  |
| china-aerospace-science-and-industry-corporation-casic-3rd-academy-s-239-factory | China Aerospace Science and Industry Corporation (CASIC) 3rd Academy's 239 Factory | name | 2001-05-14 | 2001 | China | no |  | listed |  | 01-12188 | 66 FR 24264 | https://www.federalregister.gov/documents/2001/05/14/01-12188/entity-list-revisions-and-additions |  |  |
| china-aerospace-science-and-industry-corporation-casic-3rd-academy-31-research-institute | China Aerospace Science and Industry Corporation (CASIC) 3rd Academy, 31 Research Institute | name | 2001-05-14 | 2001 | China | no |  | listed |  | 01-12188 | 66 FR 24264 | https://www.federalregister.gov/documents/2001/05/14/01-12188/entity-list-revisions-and-additions |  |  |
| china-aerospace-science-and-industry-corporation-casic-3rd-academy-33-research-institute | China Aerospace Science and Industry Corporation (CASIC) 3rd Academy, 33 Research Institute | name | 2001-05-14 | 2001 | China | no |  | listed |  | 01-12188 | 66 FR 24264 | https://www.federalregister.gov/documents/2001/05/14/01-12188/entity-list-revisions-and-additions |  |  |
| china-aerospace-science-and-industry-corporation-casic-3rd-academy-35-research-institute | China Aerospace Science and Industry Corporation (CASIC) 3rd Academy, 35 Research Institute | name | 2001-05-14 | 2001 | China | no |  | listed |  | 01-12188 | 66 FR 24264 | https://www.federalregister.gov/documents/2001/05/14/01-12188/entity-list-revisions-and-additions |  |  |
| china-aerospace-science-and-technology-corporation-casc | China Aerospace Science and Technology Corporation (CASC) | name | 2001-05-14 | 2001 | China | no |  | listed |  | 01-12188 | 66 FR 24264 | https://www.federalregister.gov/documents/2001/05/14/01-12188/entity-list-revisions-and-additions |  |  |
| china-aerospace-science-and-technology-corporation-casc-1st-academy-first-design-departmen | China Aerospace Science and Technology Corporation (CASC) 1st Academy First Design Department | name | 2001-05-14 | 2001 | China | no |  | listed |  | 01-12188 | 66 FR 24264 | https://www.federalregister.gov/documents/2001/05/14/01-12188/entity-list-revisions-and-additions |  |  |
| china-aerospace-science-and-technology-corporation-casc-9th-academy-13-research-institute | China Aerospace Science and Technology Corporation (CASC) 9th Academy 13 Research Institute | name | 2001-05-14 | 2001 | China | no |  | listed |  | 01-12188 | 66 FR 24264 | https://www.federalregister.gov/documents/2001/05/14/01-12188/entity-list-revisions-and-additions |  |  |
| northwestern-polytechnical-university | Northwestern Polytechnical University | name | 2001-05-14 | 2001 | China | no |  | listed |  | 01-12188 | 66 FR 24264 | https://www.federalregister.gov/documents/2001/05/14/01-12188/entity-list-revisions-and-additions |  |  |
| southwest-research-institute-of-electronics-technology | Southwest Research Institute of Electronics Technology | name | 2001-05-14 | 2001 | China | no |  | listed |  | 01-12188 | 66 FR 24264 | https://www.federalregister.gov/documents/2001/05/14/01-12188/entity-list-revisions-and-additions |  |  |
