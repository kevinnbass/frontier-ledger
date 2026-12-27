# December 8 defense proposal

Table `chip-bills` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One bill version matched to one chip proposal in the December 8 defense proposal.

- Rows: 9
- CSV: [chip-bills.csv](chip-bills.csv)
- Key: `bill_key`
- Shown on the site at: no page of its own (a study table used inside analysis pages)
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| sponsor_id | members | bioguide | 9 | 0 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| proposal | string | Name of the chip proposal in the December 8 defense proposal, such as Chip Security Act. |
| bill_key | id | Key of the bill version, Congress number then type and number. |
| bill | string | Bill number of the version. |
| reference | url | Address of the bill on congress.gov. |
| sponsor_id | id | Bioguide ID of the bill's sponsor. |
| sponsor | string | Name of the bill's sponsor. |
| introduced | date | Date the bill was introduced. |
| cosponsors | integer | Number of cosponsors when the study read the bill files, before December 7, 2026. Members who joined later are not counted. |
| action | string | Text of the bill's latest action. |
| action_date | date | Date of that action. |
| match | string | How the proposal matches the bill under the text comparison rule: by title, revised language, partial overlap, or all five proposals. |
| location | string | Where the proposal sits in the December 8 text, by subtitle or section. |
| scope | string | The study's note on the proposal's scope against the bill. |

## Rows

All 9 rows.

| proposal | bill_key | bill | reference | sponsor_id | sponsor | introduced | cosponsors | action | action_date | match | location | scope |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Chip Security Act | 119-s1705 | S. 1705 | https://www.congress.gov/bill/119th-congress/senate-bill/1705 | C001095 | Tom Cotton | 2025-05-08 | 22 | Read twice and referred to the Committee on Banking, Housing, and Urban Affairs. | 2025-05-08 | By title | Subtitle A, Secs. 10301 to 10306 | The proposal takes the House committee’s approach. Location verification becomes one of four options for checking that chips reach their intended users. |
| Chip Security Act | 119-hr3447 | H.R. 3447 | https://www.congress.gov/bill/119th-congress/house-bill/3447 | H001058 | Bill Huizenga | 2025-05-15 | 44 | Ordered to be Reported in the Nature of a Substitute by the Yeas and Nays: 42 - 0. | 2026-03-26 | By title | Subtitle A, Secs. 10301 to 10306 | The proposal takes the House committee’s approach. Location verification becomes one of four options for checking that chips reach their intended users. |
| AI OVERWATCH Act | 119-s4456 | S. 4456 | https://www.congress.gov/bill/119th-congress/senate-bill/4456 | B001299 | Jim Banks | 2026-04-30 | 12 | Read twice and referred to the Committee on Banking, Housing, and Urban Affairs. | 2026-04-30 | Revised language | Sec. 10321 | The July 13 Senate amendment provides the closest match. The text retains a licensing requirement and 15-day notice, leaving out the earlier joint resolution procedure. |
| AI OVERWATCH Act | 119-hr6875 | H.R. 6875 | https://www.congress.gov/bill/119th-congress/house-bill/6875 | M001199 | Brian J. Mast | 2025-12-18 | 46 | Ordered to be Reported in the Nature of a Substitute by the Yeas and Nays: 42 - 2. | 2026-01-21 | Revised language | Sec. 10321 | The July 13 Senate amendment provides the closest match. The text retains a licensing requirement and 15-day notice, leaving out the earlier joint resolution procedure. |
| MATCH Act | 119-s4281 | S. 4281 | https://www.congress.gov/bill/119th-congress/senate-bill/4281 | R000618 | Pete Ricketts | 2026-04-13 | 13 | Read twice and referred to the Committee on Banking, Housing, and Urban Affairs. | 2026-04-13 | Revised language | Sec. 10323 | The text narrows which equipment is covered and adds a five-year sunset relative to the introduced Senate bill. |
| MATCH Act | 119-hr8170 | H.R. 8170 | https://www.congress.gov/bill/119th-congress/house-bill/8170 | B001322 | Michael Baumgartner | 2026-04-02 | 31 | Ordered to be Reported in the Nature of a Substitute (Amended) by the Yeas and Nays: 36 - 8. | 2026-04-22 | Revised language | Sec. 10323 | The text narrows which equipment is covered and adds a five-year sunset relative to the introduced Senate bill. |
| BLADE Act | 119-s5252 | S. 5252 | https://www.congress.gov/bill/119th-congress/senate-bill/5252 | H000601 | Bill Hagerty | 2026-08-05 | 5 | Read twice and referred to the Committee on Banking, Housing, and Urban Affairs. | 2026-08-05 | By title | Subtitle B, Secs. 10311 to 10316 | The proposal appears under its own title in Subtitle B. The original legislation has one Senate bill in this set. |
| GAIN AI Act | 119-s3150 | S. 3150 | https://www.congress.gov/bill/119th-congress/senate-bill/3150 | B001299 | Jim Banks | 2025-11-06 | 5 | Read twice and referred to the Committee on Banking, Housing, and Urban Affairs. | 2025-11-06 | Partial overlap | Sec. 10321 | A supply certification and a memory-bandwidth provision remain. The right of first refusal and the pricing test fall out. The study counts this as partial overlap only. |
| GAIN AI Act | 119-hr5885 | H.R. 5885 | https://www.congress.gov/bill/119th-congress/house-bill/5885 | M001194 | John R. Moolenaar | 2025-10-31 | 4 | Referred to the House Committee on Foreign Affairs. | 2025-10-31 | Partial overlap | Sec. 10321 | A supply certification and a memory-bandwidth provision remain. The right of first refusal and the pricing test fall out. The study counts this as partial overlap only. |
