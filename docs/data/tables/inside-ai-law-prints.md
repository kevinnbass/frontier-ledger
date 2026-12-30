# AI laws, version by version

Table `inside-ai-law-prints` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One version of a state AI law on its way through the legislature, from the first draft to the law.

Note: State laws on this site’s list of AI laws with at least four dated versions of the whole bill, no large acts. A passage stands in the first draft when at least half of its runs of five words stand there. Older law that a bill reprints counts too. It does not show who asked for a change.

- Rows: 481
- CSV: [inside-ai-law-prints.csv](inside-ai-law-prints.csv)
- Key: `row_key`
- Shown on the site at: `#/inside`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| bill_key | state-ai-measures | measure_key | 481 | 0 |
| bill_key | ai-law-first-versions | bill_key | 454 | 27 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| row_key | id | Key of the bill and number of the version. |
| bill_key | string | Key of the bill: state, session and number. |
| print | integer | Number of the version, in order of its day. 1 is the first draft held here. |
| prints | integer | Versions of this bill held here. |
| label | string | What the state calls this version, shortened. |
| print_day | date | Day of the version. |
| passages | integer | Sentences and numbered parts of the bill’s own text with five words or more, older law that the bill reprints included. Crossed-out words are left out. |
| in_first_draft | integer | Of these passages, how many have at least half of their runs of five words in the first draft. |
| word_for_word | integer | Of these passages, how many stand in the first draft in one unbroken stretch, numbers included. |
| naming_ai | integer | Passages with a word for AI or one of its uses. Found by a word search that can miss some. |
| naming_ai_in_first_draft | integer | Of the passages that name AI, how many stood in the first draft. |
| new_in_this_print | integer | Passages that stand in no earlier version. Blank for the first draft. |
| cut_since_last_print | integer | Passages of the version before that do not stand in this one. Blank for the first draft. |
| print_url | url | Address of the version at the state, or of a saved copy. |

## Rows

First 20 of 481 rows. The whole table is the CSV.

| row_key | bill_key | print | prints | label | print_day | passages | in_first_draft | word_for_word | naming_ai | naming_ai_in_first_draft | new_in_this_print | cut_since_last_print | print_url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| al-2024-HB168\|1 | al-2024-HB168 | 1 | 4 | Introduced | 2024-02-14 | 78 | 78 | 78 | 2 | 2 |  |  | https://alison.legislature.state.al.us/files/pdf/SearchableInstruments/2024RS/HB168-int.pdf |
| al-2024-HB168\|2 | al-2024-HB168 | 2 | 4 | Amendment LRVFAWW-1 | 2024-02-22 | 100 | 71 | 61 | 5 | 2 | 29 | 3 | https://alison.legislature.state.al.us/files/pdf/SearchableInstruments/2024RS/LRVFAWW-1.pdf |
| al-2024-HB168\|3 | al-2024-HB168 | 3 | 4 | Engrossed | 2024-02-22 | 107 | 75 | 65 | 5 | 2 | 0 | 0 | https://alison.legislature.state.al.us/files/pdf/SearchableInstruments/2024RS/HB168-eng.pdf |
| al-2024-HB168\|4 | al-2024-HB168 | 4 | 4 | Enrolled | 2024-04-11 | 108 | 75 | 66 | 5 | 2 | 2 | 0 | https://alison.legislature.state.al.us/files/pdf/SearchableInstruments/2024RS/HB168-enr.pdf |
| al-2024-HB172\|1 | al-2024-HB172 | 1 | 4 | Introduced | 2024-02-15 | 39 | 39 | 39 | 1 | 1 |  |  | https://alison.legislature.state.al.us/files/pdf/SearchableInstruments/2024RS/HB172-int.pdf |
| al-2024-HB172\|2 | al-2024-HB172 | 2 | 4 | Amendment L84TWYW-1 | 2024-03-21 | 45 | 41 | 40 | 2 | 2 | 4 | 0 | https://alison.legislature.state.al.us/files/pdf/SearchableInstruments/2024RS/L84TWYW-1.pdf |
| al-2024-HB172\|3 | al-2024-HB172 | 3 | 4 | Engrossed | 2024-03-21 | 45 | 41 | 40 | 2 | 2 | 0 | 0 | https://alison.legislature.state.al.us/files/pdf/SearchableInstruments/2024RS/HB172-eng.pdf |
| al-2024-HB172\|4 | al-2024-HB172 | 4 | 4 | Enrolled | 2024-05-09 | 51 | 39 | 37 | 5 | 2 | 8 | 0 | https://alison.legislature.state.al.us/files/pdf/SearchableInstruments/2024RS/HB172-enr.pdf |
| al-2026-SB63\|1 | al-2026-SB63 | 1 | 5 | Introduced | 2026-01-13 | 38 | 38 | 38 | 6 | 6 |  |  | https://alison.legislature.state.al.us/files/pdf/SearchableInstruments/2026RS/SB63-int.pdf |
| al-2026-SB63\|2 | al-2026-SB63 | 2 | 5 | Substitute or amendment adopted | 2026-02-19 | 39 | 33 | 27 | 6 | 5 | 6 | 5 | https://alison.legislature.state.al.us/files/pdf/SearchableInstruments/2026RS/NRSWP8T-1.pdf |
| al-2026-SB63\|3 | al-2026-SB63 | 3 | 5 | Engrossed | 2026-02-19 | 40 | 34 | 28 | 6 | 5 | 0 | 0 | https://alison.legislature.state.al.us/files/pdf/SearchableInstruments/2026RS/SB63-eng.pdf |
| al-2026-SB63\|4 | al-2026-SB63 | 4 | 5 | Substitute or amendment adopted | 2026-04-08 | 42 | 27 | 19 | 9 | 3 | 9 | 5 | https://alison.legislature.state.al.us/files/pdf/SearchableInstruments/2026RS/TBV8D95-1.pdf |
| al-2026-SB63\|5 | al-2026-SB63 | 5 | 5 | Enrolled | 2026-04-09 | 43 | 26 | 15 | 9 | 4 | 7 | 2 | https://alison.legislature.state.al.us/files/pdf/SearchableInstruments/2026RS/SB63-enr.pdf |
| az-2024-SB1359\|1 | az-2024-SB1359 | 1 | 4 | Introduced | 2024-01-30 | 24 | 24 | 24 | 7 | 7 |  |  | https://www.azleg.gov/legtext/56leg/2R/bills/SB1359P.htm |
| az-2024-SB1359\|2 | az-2024-SB1359 | 2 | 4 | Senate Engrossed | 2024-02-29 | 23 | 20 | 12 | 10 | 8 | 3 | 4 | https://www.azleg.gov/legtext/56leg/2R/bills/SB1359S.htm |
| az-2024-SB1359\|3 | az-2024-SB1359 | 3 | 4 | House Engrossed | 2024-05-01 | 13 | 7 | 3 | 7 | 2 | 2 | 12 | https://www.azleg.gov/legtext/56leg/2R/bills/SB1359H.htm |
| az-2024-SB1359\|4 | az-2024-SB1359 | 4 | 4 | Chaptered | 2024-05-29 | 13 | 7 | 3 | 7 | 2 | 0 | 0 | https://www.azleg.gov/legtext/56leg/2R/laws/0199.htm |
| ca-20212022-SB1216\|1 | ca-20212022-SB1216 | 1 | 5 | Introduced | 2022-02-17 | 35 | 35 | 35 | 12 | 12 |  |  | https://leginfo.legislature.ca.gov/faces/billTextClient.xhtml?bill_id=202120220SB1216 |
| ca-20212022-SB1216\|2 | ca-20212022-SB1216 | 2 | 5 | Amended Assembly | 2022-06-15 | 37 | 34 | 31 | 13 | 11 | 3 | 1 | https://leginfo.legislature.ca.gov/faces/billTextClient.xhtml?bill_id=202120220SB1216 |
| ca-20212022-SB1216\|3 | ca-20212022-SB1216 | 3 | 5 | Amended Assembly | 2022-08-15 | 22 | 16 | 11 | 9 | 6 | 3 | 17 | https://leginfo.legislature.ca.gov/faces/billTextClient.xhtml?bill_id=202120220SB1216 |
