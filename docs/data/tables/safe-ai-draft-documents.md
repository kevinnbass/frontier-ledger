# The SAFE AI Act draft and its release

Table `safe-ai-draft-documents` of Frontier Ledger. Roster as of 2026-11-26.

One row is: A document published by the House members who released the discussion draft.

Note: The date comes from the release. The PDF carries no date. The named members released the text. The release does not establish who wrote each provision.

- Rows: 2
- CSV: [safe-ai-draft-documents.csv](safe-ai-draft-documents.csv)
- Key: `document_id`
- Shown on the site at: `#/analysis/section-402-resident-examiners`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| member_key_1 | members | member_key | 2 | 0 |
| member_key_2 | members | member_key | 2 | 0 |
| member_key_3 | members | member_key | 2 | 0 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| document_id | id | Short id of the saved document; the key. |
| document | string | What the document is. |
| date | date | Date of the release that published the draft; the PDF itself prints no date. |
| date_basis | string | Where the date comes from. |
| released_by | string | Who released the text, as the release says; not who wrote it. |
| address | url | Public address of the document. |
| saved_utc | string | When the copy was saved, UTC. |
| saved_sha256 | string | sha256 of the saved file. |
| member_key_1 | id | The member_key in members for the first member named by the release. |
| member_key_2 | id | The member_key in members for the second member named by the release. |
| member_key_3 | id | The member_key in members for the third member named by the release. |

## Rows

All 2 rows.

| document_id | document | date | date_basis | released_by | address | saved_utc | saved_sha256 | member_key_1 | member_key_2 | member_key_3 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| safe-ai-act-draft | SAFE AI Act, discussion draft text (PDF) | 2026-12-02 | date of the release that published it; the PDF prints no date | Reps. Sara Jacobs, Celeste Maloy and Don Beyer, per their release | https://sarajacobs.house.gov/imo/media/doc/safe_ai_act.pdf | 2026-12-09T05:23:11Z | 5f3b7d44aa7e2bd7aea572c2a88c0f3cb94e5878b545f15b9853192ed29c3f6f | jacobs | maloy | beyer |
| jacobs-release-20261202 | Release: Reps. Sara Jacobs, Celeste Maloy, Don Beyer Release Discussion Draft Text | 2026-12-02 | date printed on the release | office of Rep. Sara Jacobs (sarajacobs.house.gov) | https://sarajacobs.house.gov/news/press-releases/reps-sara-jacobs-celeste-maloy-don-beyer-release-discussion-draft-text-of-bold-bipartisan-ai-safety-legislation | 2026-12-09T05:27:44Z | 89ead4409d016d389ba8405a27e4a59acbd6ed7368ab0056c4e58574544ead0d | jacobs | maloy | beyer |
