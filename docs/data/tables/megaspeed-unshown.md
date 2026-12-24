# What the Megaspeed account leaves open

Table `megaspeed-unshown` of Frontier Ledger. Roster as of 2026-11-26.

One row is: A point about chips, sales, ownership or official steps that a published account says the record leaves open.

Note: The points retain their original numbers. Points 5 and 7 include the account’s qualifications about a possible vote and any examination by the Securities and Exchange Commission. The page omits a separate claim about a person. This is the account’s assessment of its own record.

- Rows: 7
- CSV: [megaspeed-unshown.csv](megaspeed-unshown.csv)
- Key: `point`
- Shown on the site at: `#/analysis/megaspeed-record`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| repository_name | chips-studies | repository_name | 7 | 0 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| point | integer | Original point number in section 0.3 of the written account. |
| no_document_shows | string | The account’s opening words without final punctuation. Points 5 and 7 put the original words in quotation marks and add a summary of the account’s qualifications. Point 7 includes “if anything” from the next phrase. |
| fact_ids_cited | string | Fact numbers cited by the point, separated by spaces. Blank if the account cites none there. |
| section | string | The section of Part 0 the point stands in. |
| record_to | date | The last date the account covers, from its title. |
| source_file | string | The file of the repository the row is read from. |
| repository_name | id | The repository_name of the published account in chips-studies. |

## Rows

All 7 rows.

| point | no_document_shows | fact_ids_cited | section | record_to | source_file | repository_name |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | That chips sold to Megaspeed reached mainland China |  | 0.3 What nobody has shown | 2026-11-26 | account/PART0.md | megaspeed-story |
| 2 | Who ultimately controls Swiftdata |  | 0.3 What nobody has shown | 2026-11-26 | account/PART0.md | megaspeed-story |
| 3 | What Nvidia knew when it approved the sales |  | 0.3 What nobody has shown | 2026-11-26 | account/PART0.md | megaspeed-story |
| 5 | The account found no record of a proposal, a vote or a direction. It lists the question as “Whether the listing committee was ever asked to vote before November 2026, and who stopped it.” |  | 0.3 What nobody has shown | 2026-11-26 | account/PART0.md | megaspeed-story |
| 6 | What the board was told by "senior levels of the United States government" | N5-7-50 N1-18-2 | 0.3 What nobody has shown | 2026-11-26 | account/PART0.md | megaspeed-story |
| 7 | “What the Securities and Exchange Commission is examining, if anything” — The account says the reports came from unnamed sources and the commission did not comment. |  | 0.3 What nobody has shown | 2026-11-26 | account/PART0.md | megaspeed-story |
| 8 | Whether Nvidia's board answered the Treasury Secretary's ten-day demand |  | 0.3 What nobody has shown | 2026-11-26 | account/PART0.md | megaspeed-story |
