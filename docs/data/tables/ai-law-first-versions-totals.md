# AI laws and their first versions, totals

Table `ai-law-first-versions-totals` of Frontier Ledger. Roster as of 2026-11-26.

One row is: Laws that mention AI, added up: all, by how the bill began, or by place.

Note: The rows by beginning and by place leave out the large acts.

- Rows: 57
- CSV: [ai-law-first-versions-totals.csv](ai-law-first-versions-totals.csv)
- Key: `row_key`
- Shown on the site at: `#/analysis/ai-laws-words-that-came-later`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| row_key | id | Group and name. |
| group | string | All, How the bill began, or Place. |
| name | string | What the row adds up. |
| laws | integer | Number of laws in this group. |
| ai_sentences | integer | Distinct passages per law flagged for AI in the last saved print. Abbreviations such as GenAI may be missed. |
| in_first_version | integer | Of these, word for word in the first version. |
| changed | integer | Of these, changed from an earlier version. |
| new | integer | Of these, new in a later version. |
| older_law | integer | Matches to older laws here, ignoring dates and numbers. |
| cannot_be_told | integer | Passages flagged as uncertain, including possible strike marks. |
| share_in_first_version | number | Share of flagged passages matching the first print, from zero to one. |
| laws_with_none_in_first_version | integer | Laws with no sentence on AI word for word in the first version. |

## Rows

All 57 rows.

| row_key | group | name | laws | ai_sentences | in_first_version | changed | new | older_law | cannot_be_told | share_in_first_version | laws_with_none_in_first_version |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| All\|All laws but the large acts | All | All laws but the large acts | 341 | 3404 | 1317 | 829 | 1089 | 74 | 95 | 0.3869 | 119 |
| All\|Large acts on many subjects | All | Large acts on many subjects | 101 | 1824 | 174 | 385 | 1199 | 45 | 21 | 0.0954 | 52 |
| All\|All laws with the large acts | All | All laws with the large acts | 442 | 5228 | 1491 | 1214 | 2288 | 119 | 116 | 0.2852 | 171 |
| All\|Without the laws whose first text was given up | All | Without the laws whose first text was given up | 314 | 2869 | 1316 | 681 | 735 | 42 | 95 | 0.4587 | 93 |
| How the bill began\|AI bill from the start | How the bill began | AI bill from the start | 163 | 2453 | 1215 | 611 | 560 | 11 | 56 | 0.4953 | 23 |
| How the bill began\|AI bill, text later replaced | How the bill began | AI bill, text later replaced | 7 | 73 | 0 | 15 | 26 | 22 | 10 | 0.0000 | 7 |
| How the bill began\|One or two sentences on AI at first | How the bill began | One or two sentences on AI at first | 107 | 201 | 101 | 35 | 51 | 5 | 9 | 0.5025 | 26 |
| How the bill began\|AI not named at first | How the bill began | AI not named at first | 37 | 142 | 0 | 20 | 98 | 4 | 20 | 0.0000 | 37 |
| How the bill began\|First text given up | How the bill began | First text given up | 27 | 535 | 1 | 148 | 354 | 32 | 0 | 0.0019 | 26 |
| Place\|California | Place | California | 59 | 630 | 70 | 230 | 289 | 41 | 0 | 0.1111 | 36 |
| Place\|Maryland | Place | Maryland | 22 | 208 | 130 | 33 | 40 | 0 | 5 | 0.6250 | 4 |
| Place\|Utah | Place | Utah | 21 | 247 | 208 | 18 | 20 | 1 | 0 | 0.8421 | 1 |
| Place\|Illinois | Place | Illinois | 15 | 206 | 27 | 25 | 154 | 0 | 0 | 0.1311 | 7 |
| Place\|Virginia | Place | Virginia | 14 | 39 | 10 | 9 | 20 | 0 | 0 | 0.2564 | 6 |
| Place\|Colorado | Place | Colorado | 13 | 389 | 149 | 141 | 73 | 20 | 6 | 0.3830 | 2 |
| Place\|New York | Place | New York | 13 | 220 | 67 | 83 | 68 | 2 | 0 | 0.3045 | 1 |
| Place\|North Dakota | Place | North Dakota | 12 | 21 | 8 | 7 | 6 | 0 | 0 | 0.3810 | 6 |
| Place\|Tennessee | Place | Tennessee | 11 | 55 | 14 | 8 | 33 | 0 | 0 | 0.2545 | 4 |
| Place\|Louisiana | Place | Louisiana | 10 | 39 | 13 | 7 | 6 | 0 | 13 | 0.3333 | 3 |
| Place\|Hawaii | Place | Hawaii | 9 | 56 | 18 | 24 | 14 | 0 | 0 | 0.3214 | 4 |
| Place\|Congress | Place | Congress | 7 | 47 | 38 | 8 | 1 | 0 | 0 | 0.8085 | 0 |
| Place\|Oregon | Place | Oregon | 7 | 31 | 8 | 13 | 10 | 0 | 0 | 0.2581 | 2 |
| Place\|Vermont | Place | Vermont | 7 | 124 | 36 | 29 | 53 | 0 | 6 | 0.2903 | 1 |
| Place\|Washington | Place | Washington | 7 | 109 | 36 | 32 | 22 | 4 | 15 | 0.3303 | 1 |
| Place\|Arizona | Place | Arizona | 6 | 13 | 3 | 3 | 7 | 0 | 0 | 0.2308 | 3 |
| Place\|Arkansas | Place | Arkansas | 6 | 49 | 49 | 0 | 0 | 0 | 0 | 1.0000 | 0 |
| Place\|Florida | Place | Florida | 6 | 24 | 9 | 6 | 4 | 0 | 5 | 0.3750 | 1 |
| Place\|Mississippi | Place | Mississippi | 6 | 36 | 34 | 1 | 1 | 0 | 0 | 0.9444 | 1 |
| Place\|Montana | Place | Montana | 6 | 19 | 12 | 3 | 4 | 0 | 0 | 0.6316 | 2 |
| Place\|South Carolina | Place | South Carolina | 6 | 8 | 4 | 1 | 3 | 0 | 0 | 0.5000 | 3 |
| Place\|West Virginia | Place | West Virginia | 5 | 42 | 31 | 1 | 1 | 0 | 9 | 0.7381 | 2 |
| Place\|Alabama | Place | Alabama | 4 | 22 | 4 | 9 | 8 | 0 | 1 | 0.1818 | 1 |
| Place\|Delaware | Place | Delaware | 4 | 40 | 36 | 0 | 0 | 0 | 4 | 0.9000 | 0 |
| Place\|Georgia | Place | Georgia | 4 | 31 | 4 | 9 | 18 | 0 | 0 | 0.1290 | 1 |
| Place\|Indiana | Place | Indiana | 4 | 44 | 38 | 0 | 3 | 0 | 3 | 0.8636 | 1 |
| Place\|Iowa | Place | Iowa | 4 | 19 | 16 | 2 | 1 | 0 | 0 | 0.8421 | 2 |
| Place\|Kansas | Place | Kansas | 4 | 16 | 7 | 0 | 0 | 0 | 9 | 0.4375 | 3 |
| Place\|Missouri | Place | Missouri | 4 | 7 | 0 | 3 | 4 | 0 | 0 | 0.0000 | 4 |
| Place\|Nevada | Place | Nevada | 4 | 34 | 18 | 8 | 8 | 0 | 0 | 0.5294 | 0 |
| Place\|Pennsylvania | Place | Pennsylvania | 4 | 26 | 3 | 2 | 13 | 0 | 8 | 0.1154 | 2 |
| Place\|Connecticut | Place | Connecticut | 3 | 177 | 0 | 48 | 123 | 6 | 0 | 0.0000 | 3 |
| Place\|Maine | Place | Maine | 3 | 36 | 12 | 11 | 12 | 0 | 1 | 0.3333 | 0 |
| Place\|Michigan | Place | Michigan | 3 | 8 | 1 | 0 | 0 | 0 | 7 | 0.1250 | 2 |
| Place\|Minnesota | Place | Minnesota | 3 | 37 | 26 | 9 | 2 | 0 | 0 | 0.7027 | 1 |
| Place\|Nebraska | Place | Nebraska | 3 | 27 | 0 | 3 | 24 | 0 | 0 | 0.0000 | 3 |
| Place\|New Jersey | Place | New Jersey | 3 | 19 | 5 | 2 | 12 | 0 | 0 | 0.2632 | 2 |
| Place\|New Mexico | Place | New Mexico | 3 | 10 | 5 | 3 | 2 | 0 | 0 | 0.5000 | 0 |
| Place\|Idaho | Place | Idaho | 2 | 42 | 37 | 2 | 3 | 0 | 0 | 0.8810 | 0 |
| Place\|Kentucky | Place | Kentucky | 2 | 58 | 33 | 16 | 9 | 0 | 0 | 0.5690 | 0 |
| Place\|Massachusetts | Place | Massachusetts | 2 | 3 | 1 | 2 | 0 | 0 | 0 | 0.3333 | 1 |
| Place\|North Carolina | Place | North Carolina | 2 | 4 | 0 | 0 | 4 | 0 | 0 | 0.0000 | 2 |
| Place\|South Dakota | Place | South Dakota | 2 | 19 | 10 | 3 | 4 | 0 | 2 | 0.5263 | 1 |
| Place\|Wisconsin | Place | Wisconsin | 2 | 6 | 2 | 2 | 1 | 0 | 1 | 0.3333 | 0 |
| Place\|Oklahoma | Place | Oklahoma | 1 | 27 | 27 | 0 | 0 | 0 | 0 | 1.0000 | 0 |
| Place\|Puerto Rico | Place | Puerto Rico | 1 | 6 | 4 | 2 | 0 | 0 | 0 | 0.6667 | 0 |
| Place\|Texas | Place | Texas | 1 | 49 | 29 | 11 | 9 | 0 | 0 | 0.5918 | 0 |
| Place\|Wyoming | Place | Wyoming | 1 | 25 | 25 | 0 | 0 | 0 | 0 | 1.0000 | 0 |
