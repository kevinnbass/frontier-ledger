# First check of large Texas power requests

Table `texas-grid-check` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One group of large requests in the grid operator’s first check.

Note: Requests of 75 megawatts or more of every kind, not only data centers. Qualified means the rules of this batch are met. Results as of December 10, 2026; they can change.

- Rows: 8
- CSV: [texas-grid-check.csv](texas-grid-check.csv)
- Key: `group_id`
- Shown on the site at: `#/analysis/who-the-texas-data-centers-are-for`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| group_id | id | Letter of the group in the grid operator’s Planning Guide, section 9.2.1.1(1), or studied for section 9.2.1.2(1). |
| request_group | string | The group in this site’s words. |
| how | string | Already running: not checked. Asked for information: qualified by an earlier study. Checked: proof was asked for and judged. |
| asked | integer | Requests that were sent questions. |
| passed | integer | Requests qualified, those already running among them. |
| passed_megawatts | integer | Their megawatts. |
| failed | integer | Requests disqualified. |
| failed_megawatts | integer | Their megawatts. |
| withdrawn | integer | Requests that asked to cancel or withdraw. They are not among those qualified. |
| page | string | Page of the table of results. |
| page_url | url | Address that opens the paper at that page. |
| published | date | Day the paper was published. |
| words | string | The line of that table: group, qualified, megawatts, disqualified, megawatts. |
| result_words | string | The result line of the section on the group. Blank where there is none for the group alone. |

## Rows

All 8 rows.

| group_id | request_group | how | asked | passed | passed_megawatts | failed | failed_megawatts | withdrawn | page | page_url | published | words | result_words |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| a | Ran before March 25, 2022 | Already running | 0 | 51 | 9022 | 0 | 0 | 0 | Page 4 | https://www.ercot.com/files/docs/2026/12/10/Batch_Zero_Verification_and_Audit_Report_2026-12-10-.pdf#page=7 | 2026-12-10 | Base load – 9.2.1.1(1)(a) 51 9,022 0 0 |  |
| b | Started March 25, 2022, to July 10, 2026 | Already running | 0 | 59 | 15496 | 0 | 0 | 0 | Page 4 | https://www.ercot.com/files/docs/2026/12/10/Batch_Zero_Verification_and_Audit_Report_2026-12-10-.pdf#page=7 | 2026-12-10 | Base load – 9.2.1.1(1)(b) 59 15,496 0 0 |  |
| c | In an earlier study of grid stability | Asked for information | 17 | 17 | 6604 | 0 | 0 | 0 | Page 4 | https://www.ercot.com/files/docs/2026/12/10/Batch_Zero_Verification_and_Audit_Report_2026-12-10-.pdf#page=7 | 2026-12-10 | Base load – 9.2.1.1(1)(c) 17 6,604 0 0 |  |
| d | In the 2024 plan for the Permian Basin | Asked for information | 9 | 9 | 3056 | 0 | 0 | 0 | Page 4 | https://www.ercot.com/files/docs/2026/12/10/Batch_Zero_Verification_and_Audit_Report_2026-12-10-.pdf#page=7 | 2026-12-10 | Base load – 9.2.1.1(1)(d) 9 3,056 0 0 |  |
| e | Far along: land, equipment, money | Checked | 69 | 57 | 31215 | 12 | 7589 | 0 | Page 4 | https://www.ercot.com/files/docs/2026/12/10/Batch_Zero_Verification_and_Audit_Report_2026-12-10-.pdf#page=7 | 2026-12-10 | Base load – 9.2.1.1(1)(e) 57 31,215 12 7,589 | Results: 69 Large Loads reviewed; 57 Large Loads qualified; 12 Large Loads disqualified. |
| f | Far along: builders under contract | Checked | 14 | 14 | 6183 | 0 | 0 | 0 | Page 4 | https://www.ercot.com/files/docs/2026/12/10/Batch_Zero_Verification_and_Audit_Report_2026-12-10-.pdf#page=7 | 2026-12-10 | Base load – 9.2.1.1(1)(f) 14 6,183 0 0 | Results: 14 Large Loads reviewed; 14 Large Loads qualified. |
| g | Tied to a power plant that exists | Checked | 1 | 1 | 1200 | 0 | 0 | 0 | Page 4 | https://www.ercot.com/files/docs/2026/12/10/Batch_Zero_Verification_and_Audit_Report_2026-12-10-.pdf#page=7 | 2026-12-10 | Base load – 9.2.1.1(1)(g) 1 1,200 0 0 | Result: 1 Large Load reviewed; 1 Large Load qualified. |
| studied | Still to be studied by the operator | Checked | 146 | 136 | 107296 | 6 | 3648 | 4 | Page 4 | https://www.ercot.com/files/docs/2026/12/10/Batch_Zero_Verification_and_Audit_Report_2026-12-10-.pdf#page=7 | 2026-12-10 | Studied load – 9.2.1.2(1) 136 107,296 6 3,648 | 146 Large Loads reviewed, 140 Large Loads qualified; 6 Large Loads disqualified; 4 Large Loads excluded. |
