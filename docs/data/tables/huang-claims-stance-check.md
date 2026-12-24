# Check of 120 coded statements

Table `huang-claims-stance-check` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One of 120 coded statements, read again.

Note: A check made for this site; the full sentences are not published. The rows were drawn with Python's random.sample under random.seed(20261219) over the data rows of the coded statements in file order; the reader's task is kept with the site's sources (sources/edition-analyses-20261219/stance-check/task.md). Count agreement among the decidable rows (verdict agree or disagree).

- Rows: 120
- CSV: [huang-claims-stance-check.csv](huang-claims-stance-check.csv)
- Key: `sample`
- Shown on the site at: `#/analysis/huang-spy-claim-stated`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| sample | integer | Number of the statement in the check, 1 to 120, in the order of the check's verdicts file; the key. |
| claim_group | string | intelligence (the repository's SPY code) or affair (its three codes for claims of an affair in this sample). |
| coded_how_stated | string | How the repository coded the sentence's statement of the claim: asserts, hedged, context, disputes, denial, question or declined. |
| reader_how_stated | string | How the checking reader, which did not code the rows, read the full sentence, in the same codes; cannot tell when the sentence alone does not show it. |
| verdict | string | agree when the reader's code equals the repository's, disagree when it differs, cannot tell when the reader could not decide. |
| sentence_shows_claim | string | yes when the sentence alone shows that it bears on the coded claim; cannot tell when it needs the sentences around it. |

## Rows

All 120 rows.

| sample | claim_group | coded_how_stated | reader_how_stated | verdict | sentence_shows_claim |
| --- | --- | --- | --- | --- | --- |
| 1 | intelligence | context | context | agree | yes |
| 2 | intelligence | context | cannot tell | cannot tell | cannot tell |
| 3 | intelligence | context | asserts | disagree | yes |
| 4 | intelligence | disputes | question | disagree | yes |
| 5 | intelligence | disputes | cannot tell | cannot tell | cannot tell |
| 6 | intelligence | context | cannot tell | cannot tell | cannot tell |
| 7 | intelligence | asserts | hedged | disagree | yes |
| 8 | intelligence | context | hedged | disagree | yes |
| 9 | affair | asserts | asserts | agree | yes |
| 10 | intelligence | hedged | hedged | agree | yes |
| 11 | intelligence | hedged | hedged | agree | yes |
| 12 | affair | context | cannot tell | cannot tell | cannot tell |
| 13 | affair | asserts | asserts | agree | yes |
| 14 | intelligence | hedged | context | disagree | yes |
| 15 | intelligence | hedged | hedged | agree | yes |
| 16 | affair | asserts | asserts | agree | yes |
| 17 | intelligence | hedged | context | disagree | yes |
| 18 | intelligence | hedged | disputes | disagree | yes |
| 19 | intelligence | hedged | question | disagree | yes |
| 20 | intelligence | hedged | hedged | agree | yes |
| 21 | affair | asserts | cannot tell | cannot tell | cannot tell |
| 22 | intelligence | asserts | asserts | agree | yes |
| 23 | intelligence | context | cannot tell | cannot tell | cannot tell |
| 24 | affair | context | cannot tell | cannot tell | cannot tell |
| 25 | intelligence | hedged | hedged | agree | yes |
| 26 | affair | asserts | asserts | agree | yes |
| 27 | affair | asserts | cannot tell | cannot tell | yes |
| 28 | intelligence | question | question | agree | yes |
| 29 | intelligence | context | cannot tell | cannot tell | cannot tell |
| 30 | intelligence | denial | denial | agree | yes |
| 31 | intelligence | asserts | asserts | agree | yes |
| 32 | intelligence | hedged | hedged | agree | yes |
| 33 | affair | asserts | asserts | agree | yes |
| 34 | affair | context | context | agree | yes |
| 35 | intelligence | denial | denial | agree | yes |
| 36 | affair | context | cannot tell | cannot tell | cannot tell |
| 37 | intelligence | hedged | cannot tell | cannot tell | cannot tell |
| 38 | intelligence | hedged | cannot tell | cannot tell | yes |
| 39 | affair | asserts | cannot tell | cannot tell | cannot tell |
| 40 | intelligence | asserts | asserts | agree | yes |
| 41 | affair | hedged | hedged | agree | yes |
| 42 | affair | asserts | asserts | agree | yes |
| 43 | intelligence | disputes | disputes | agree | yes |
| 44 | intelligence | hedged | hedged | agree | yes |
| 45 | intelligence | context | context | agree | yes |
| 46 | affair | asserts | cannot tell | cannot tell | cannot tell |
| 47 | affair | context | cannot tell | cannot tell | cannot tell |
| 48 | intelligence | disputes | cannot tell | cannot tell | cannot tell |
| 49 | intelligence | asserts | cannot tell | cannot tell | cannot tell |
| 50 | intelligence | context | context | agree | yes |
| 51 | intelligence | denial | denial | agree | yes |
| 52 | affair | context | context | agree | yes |
| 53 | intelligence | context | cannot tell | cannot tell | yes |
| 54 | affair | asserts | asserts | agree | yes |
| 55 | affair | asserts | asserts | agree | yes |
| 56 | intelligence | hedged | hedged | agree | yes |
| 57 | intelligence | hedged | hedged | agree | yes |
| 58 | intelligence | disputes | disputes | agree | yes |
| 59 | intelligence | hedged | hedged | agree | yes |
| 60 | intelligence | hedged | hedged | agree | yes |
| 61 | intelligence | context | hedged | disagree | yes |
| 62 | intelligence | question | question | agree | yes |
| 63 | intelligence | hedged | hedged | agree | yes |
| 64 | intelligence | asserts | asserts | agree | yes |
| 65 | intelligence | context | hedged | disagree | yes |
| 66 | affair | asserts | asserts | agree | yes |
| 67 | affair | asserts | asserts | agree | yes |
| 68 | intelligence | hedged | hedged | agree | yes |
| 69 | affair | asserts | asserts | agree | yes |
| 70 | affair | context | asserts | disagree | yes |
| 71 | intelligence | denial | denial | agree | yes |
| 72 | affair | context | asserts | disagree | yes |
| 73 | intelligence | hedged | hedged | agree | yes |
| 74 | affair | asserts | asserts | agree | yes |
| 75 | intelligence | context | context | agree | yes |
| 76 | intelligence | hedged | hedged | agree | yes |
| 77 | affair | asserts | asserts | agree | yes |
| 78 | intelligence | disputes | cannot tell | cannot tell | cannot tell |
| 79 | affair | context | cannot tell | cannot tell | cannot tell |
| 80 | intelligence | denial | disputes | disagree | yes |
| 81 | affair | context | cannot tell | cannot tell | cannot tell |
| 82 | affair | declined | cannot tell | cannot tell | cannot tell |
| 83 | intelligence | context | cannot tell | cannot tell | yes |
| 84 | intelligence | disputes | cannot tell | cannot tell | cannot tell |
| 85 | intelligence | question | question | agree | yes |
| 86 | affair | denial | cannot tell | cannot tell | cannot tell |
| 87 | intelligence | context | context | agree | yes |
| 88 | intelligence | hedged | hedged | agree | yes |
| 89 | affair | context | hedged | disagree | yes |
| 90 | intelligence | hedged | hedged | agree | yes |
| 91 | affair | asserts | asserts | agree | yes |
| 92 | affair | context | asserts | disagree | yes |
| 93 | affair | asserts | asserts | agree | yes |
| 94 | intelligence | question | question | agree | yes |
| 95 | intelligence | asserts | asserts | agree | yes |
| 96 | intelligence | denial | denial | agree | yes |
| 97 | affair | hedged | hedged | agree | yes |
| 98 | intelligence | disputes | denial | disagree | yes |
| 99 | intelligence | context | context | agree | yes |
| 100 | affair | context | asserts | disagree | yes |
| 101 | intelligence | disputes | disputes | agree | yes |
| 102 | affair | context | cannot tell | cannot tell | cannot tell |
| 103 | affair | asserts | asserts | agree | yes |
| 104 | affair | context | asserts | disagree | yes |
| 105 | intelligence | asserts | hedged | disagree | yes |
| 106 | intelligence | declined | cannot tell | cannot tell | cannot tell |
| 107 | intelligence | context | cannot tell | cannot tell | cannot tell |
| 108 | intelligence | context | context | agree | yes |
| 109 | affair | context | hedged | disagree | yes |
| 110 | intelligence | asserts | cannot tell | cannot tell | yes |
| 111 | intelligence | hedged | hedged | agree | yes |
| 112 | intelligence | context | cannot tell | cannot tell | cannot tell |
| 113 | affair | context | asserts | disagree | yes |
| 114 | affair | asserts | asserts | agree | yes |
| 115 | intelligence | question | question | agree | yes |
| 116 | intelligence | hedged | hedged | agree | yes |
| 117 | intelligence | hedged | hedged | agree | yes |
| 118 | intelligence | denial | denial | agree | yes |
| 119 | intelligence | hedged | hedged | agree | yes |
| 120 | intelligence | asserts | cannot tell | cannot tell | cannot tell |
