# Statements on the Huang claims by day

Table `huang-claims-by-day` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One day and coding of statements on two Alice Huang claims.

Note: A count of statements says nothing about whether a claim is true; one source quoted in ten sentences is ten statements. Documents do not add across rows. The coding is by automated readers, not checked line by line by a person.

- Rows: 1028
- CSV: [huang-claims-by-day.csv](huang-claims-by-day.csv)
- Key: `key`
- Shown on the site at: `#/analysis/huang-spy-claim-stated`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| key | id | Date (or "undated"), claim_group, how_stated, who_says_it and kind joined by "\|"; one per row. |
| date | date | Day the documents stand on, as the repository dates them; blank for the 105 statements its table leaves undated (the key then says undated). |
| claim_group | string | intelligence (the repository's SPY code) or affair (its four codes for claims of an affair, counted as one group). |
| how_stated | string | The repository's code for how the sentence states the claim: asserts, hedged, context, disputes, denial, question, declined. |
| who_says_it | string | The repository's code for whom the sentence puts the claim to: outlet_own_voice, unnamed_source, named_person, organization, other_outlet, document. |
| kind | string | The repository's kind of document: outlet, statement, or for the four papers it names paper: and news, newsletter, opinion, editorial, live or column. |
| statements | integer | Number of statements (sentences, headlines or captions) in this group. One source quoted in ten sentences is ten statements. |
| documents | integer | Number of distinct documents (address and title) holding them. A document counts once per row; rows do not add up to documents. |

## Rows

First 20 of 1028 rows. The whole table is the CSV.

| key | date | claim_group | how_stated | who_says_it | kind | statements | documents |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 2026-10-29\|affair\|hedged\|other_outlet\|outlet | 2026-10-29 | affair | hedged | other_outlet | outlet | 1 | 1 |
| 2026-10-29\|intelligence\|asserts\|other_outlet\|outlet | 2026-10-29 | intelligence | asserts | other_outlet | outlet | 14 | 12 |
| 2026-10-29\|intelligence\|asserts\|outlet_own_voice\|outlet | 2026-10-29 | intelligence | asserts | outlet_own_voice | outlet | 11 | 7 |
| 2026-10-29\|intelligence\|asserts\|outlet_own_voice\|paper:news | 2026-10-29 | intelligence | asserts | outlet_own_voice | paper:news | 5 | 1 |
| 2026-10-29\|intelligence\|asserts\|unnamed_source\|outlet | 2026-10-29 | intelligence | asserts | unnamed_source | outlet | 34 | 16 |
| 2026-10-29\|intelligence\|asserts\|unnamed_source\|paper:news | 2026-10-29 | intelligence | asserts | unnamed_source | paper:news | 5 | 1 |
| 2026-10-29\|intelligence\|context\|named_person\|outlet | 2026-10-29 | intelligence | context | named_person | outlet | 2 | 1 |
| 2026-10-29\|intelligence\|context\|organization\|outlet | 2026-10-29 | intelligence | context | organization | outlet | 9 | 7 |
| 2026-10-29\|intelligence\|context\|organization\|paper:news | 2026-10-29 | intelligence | context | organization | paper:news | 3 | 1 |
| 2026-10-29\|intelligence\|context\|other_outlet\|outlet | 2026-10-29 | intelligence | context | other_outlet | outlet | 16 | 13 |
| 2026-10-29\|intelligence\|context\|outlet_own_voice\|outlet | 2026-10-29 | intelligence | context | outlet_own_voice | outlet | 28 | 15 |
| 2026-10-29\|intelligence\|context\|outlet_own_voice\|paper:news | 2026-10-29 | intelligence | context | outlet_own_voice | paper:news | 7 | 1 |
| 2026-10-29\|intelligence\|context\|unnamed_source\|outlet | 2026-10-29 | intelligence | context | unnamed_source | outlet | 3 | 2 |
| 2026-10-29\|intelligence\|declined\|named_person\|outlet | 2026-10-29 | intelligence | declined | named_person | outlet | 2 | 2 |
| 2026-10-29\|intelligence\|declined\|named_person\|paper:news | 2026-10-29 | intelligence | declined | named_person | paper:news | 1 | 1 |
| 2026-10-29\|intelligence\|declined\|organization\|outlet | 2026-10-29 | intelligence | declined | organization | outlet | 4 | 3 |
| 2026-10-29\|intelligence\|declined\|organization\|paper:news | 2026-10-29 | intelligence | declined | organization | paper:news | 2 | 1 |
| 2026-10-29\|intelligence\|denial\|named_person\|outlet | 2026-10-29 | intelligence | denial | named_person | outlet | 1 | 1 |
| 2026-10-29\|intelligence\|denial\|organization\|outlet | 2026-10-29 | intelligence | denial | organization | outlet | 36 | 19 |
| 2026-10-29\|intelligence\|denial\|organization\|paper:news | 2026-10-29 | intelligence | denial | organization | paper:news | 2 | 1 |
