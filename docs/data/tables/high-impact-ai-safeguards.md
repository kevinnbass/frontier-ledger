# Safeguards of AI tools, by agency

Table `high-impact-ai-safeguards` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One safeguard at one agency, with the answers for its entries marked deployed and high-impact.

Note: The eight rows of an agency count the same entries. Never add them.

- Rows: 80
- CSV: [high-impact-ai-safeguards.csv](high-impact-ai-safeguards.csv)
- Key: `agency`, `safeguard`
- Shown on the site at: `#/analysis/high-impact-ai-tools`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| agency | high-impact-ai-by-agency | agency | 80 | 0 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| agency | string | Name of the agency. |
| safeguard | string | Safeguard the form asks about, in this site’s words. |
| in_use | integer | Entries marked deployed and of high impact. |
| yes | integer | Entries with yes. |
| in_progress | integer | Entries with in progress. |
| waived | integer | Entries for which the agency’s AI chief waived it. |
| not_applicable | integer | Entries with not applicable. |
| ruled_out_by_law | integer | Precluded by law, operational limits or guidance. |
| other_answer | integer | Other alone on feedback, or an answer that does not fit the question. |
| no_answer | integer | Entries with a blank. |

## Rows

All 80 rows.

| agency | safeguard | in_use | yes | in_progress | waived | not_applicable | ruled_out_by_law | other_answer | no_answer |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Department of Veterans Affairs | Test before use | 90 | 90 | 0 | 0 | 0 | 0 | 0 | 0 |
| Department of Veterans Affairs | Study of the effects on people | 90 | 90 | 0 | 0 | 0 | 0 | 0 | 0 |
| Department of Veterans Affairs | Independent review | 90 | 90 | 0 | 0 | 0 | 0 | 0 | 0 |
| Department of Veterans Affairs | Watch for harm while in use | 90 | 90 | 0 | 0 | 0 | 0 | 0 | 0 |
| Department of Veterans Affairs | Training of the staff who use it | 90 | 90 | 0 | 0 | 0 | 0 | 0 | 0 |
| Department of Veterans Affairs | Fail-safe against serious harm | 90 | 86 | 0 | 0 | 4 | 0 | 0 | 0 |
| Department of Veterans Affairs | Way to appeal | 90 | 79 | 0 | 0 | 11 | 0 | 0 | 0 |
| Department of Veterans Affairs | Feedback from users or the public | 90 | 19 | 0 | 0 | 0 | 0 | 71 | 0 |
| Department of Justice | Test before use | 73 | 0 | 73 | 0 | 0 | 0 | 0 | 0 |
| Department of Justice | Study of the effects on people | 73 | 0 | 73 | 0 | 0 | 0 | 0 | 0 |
| Department of Justice | Independent review | 73 | 0 | 73 | 0 | 0 | 0 | 0 | 0 |
| Department of Justice | Watch for harm while in use | 73 | 0 | 73 | 0 | 0 | 0 | 0 | 0 |
| Department of Justice | Training of the staff who use it | 73 | 0 | 73 | 0 | 0 | 0 | 0 | 0 |
| Department of Justice | Fail-safe against serious harm | 73 | 0 | 73 | 0 | 0 | 0 | 0 | 0 |
| Department of Justice | Way to appeal | 73 | 0 | 73 | 0 | 0 | 0 | 0 | 0 |
| Department of Justice | Feedback from users or the public | 73 | 0 | 73 | 0 | 0 | 0 | 0 | 0 |
| Department of Homeland Security | Test before use | 35 | 35 | 0 | 0 | 0 | 0 | 0 | 0 |
| Department of Homeland Security | Study of the effects on people | 35 | 35 | 0 | 0 | 0 | 0 | 0 | 0 |
| Department of Homeland Security | Independent review | 35 | 35 | 0 | 0 | 0 | 0 | 0 | 0 |
| Department of Homeland Security | Watch for harm while in use | 35 | 35 | 0 | 0 | 0 | 0 | 0 | 0 |
| Department of Homeland Security | Training of the staff who use it | 35 | 35 | 0 | 0 | 0 | 0 | 0 | 0 |
| Department of Homeland Security | Fail-safe against serious harm | 35 | 35 | 0 | 0 | 0 | 0 | 0 | 0 |
| Department of Homeland Security | Way to appeal | 35 | 15 | 0 | 0 | 18 | 2 | 0 | 0 |
| Department of Homeland Security | Feedback from users or the public | 35 | 17 | 0 | 0 | 0 | 0 | 18 | 0 |
| Social Security Administration | Test before use | 8 | 7 | 0 | 0 | 0 | 0 | 0 | 1 |
| Social Security Administration | Study of the effects on people | 8 | 7 | 1 | 0 | 0 | 0 | 0 | 0 |
| Social Security Administration | Independent review | 8 | 7 | 0 | 0 | 0 | 0 | 0 | 1 |
| Social Security Administration | Watch for harm while in use | 8 | 7 | 0 | 0 | 0 | 0 | 0 | 1 |
| Social Security Administration | Training of the staff who use it | 8 | 7 | 0 | 0 | 0 | 0 | 0 | 1 |
| Social Security Administration | Fail-safe against serious harm | 8 | 7 | 0 | 0 | 1 | 0 | 0 | 0 |
| Social Security Administration | Way to appeal | 8 | 3 | 0 | 0 | 4 | 1 | 0 | 0 |
| Social Security Administration | Feedback from users or the public | 8 | 2 | 0 | 0 | 0 | 0 | 6 | 0 |
| Department of State | Test before use | 2 | 2 | 0 | 0 | 0 | 0 | 0 | 0 |
| Department of State | Study of the effects on people | 2 | 0 | 2 | 0 | 0 | 0 | 0 | 0 |
| Department of State | Independent review | 2 | 0 | 2 | 0 | 0 | 0 | 0 | 0 |
| Department of State | Watch for harm while in use | 2 | 2 | 0 | 0 | 0 | 0 | 0 | 0 |
| Department of State | Training of the staff who use it | 2 | 2 | 0 | 0 | 0 | 0 | 0 | 0 |
| Department of State | Fail-safe against serious harm | 2 | 2 | 0 | 0 | 0 | 0 | 0 | 0 |
| Department of State | Way to appeal | 2 | 1 | 0 | 0 | 1 | 0 | 0 | 0 |
| Department of State | Feedback from users or the public | 2 | 2 | 0 | 0 | 0 | 0 | 0 | 0 |
| Department of Agriculture | Test before use | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 |
| Department of Agriculture | Study of the effects on people | 1 | 0 | 1 | 0 | 0 | 0 | 0 | 0 |
| Department of Agriculture | Independent review | 1 | 0 | 1 | 0 | 0 | 0 | 0 | 0 |
| Department of Agriculture | Watch for harm while in use | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 |
| Department of Agriculture | Training of the staff who use it | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 |
| Department of Agriculture | Fail-safe against serious harm | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 |
| Department of Agriculture | Way to appeal | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 |
| Department of Agriculture | Feedback from users or the public | 1 | 0 | 0 | 0 | 0 | 0 | 1 | 0 |
| Department of Labor | Test before use | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 |
| Department of Labor | Study of the effects on people | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 |
| Department of Labor | Independent review | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 |
| Department of Labor | Watch for harm while in use | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 |
| Department of Labor | Training of the staff who use it | 1 | 0 | 0 | 0 | 0 | 0 | 1 | 0 |
| Department of Labor | Fail-safe against serious harm | 1 | 0 | 0 | 0 | 1 | 0 | 0 | 0 |
| Department of Labor | Way to appeal | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 |
| Department of Labor | Feedback from users or the public | 1 | 0 | 0 | 0 | 0 | 0 | 1 | 0 |
| Environmental Protection Agency | Test before use | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 |
| Environmental Protection Agency | Study of the effects on people | 1 | 0 | 1 | 0 | 0 | 0 | 0 | 0 |
| Environmental Protection Agency | Independent review | 1 | 0 | 1 | 0 | 0 | 0 | 0 | 0 |
| Environmental Protection Agency | Watch for harm while in use | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 |
| Environmental Protection Agency | Training of the staff who use it | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 |
| Environmental Protection Agency | Fail-safe against serious harm | 1 | 0 | 0 | 0 | 1 | 0 | 0 | 0 |
| Environmental Protection Agency | Way to appeal | 1 | 0 | 0 | 0 | 1 | 0 | 0 | 0 |
| Environmental Protection Agency | Feedback from users or the public | 1 | 0 | 1 | 0 | 0 | 0 | 0 | 0 |
| Federal Deposit Insurance Corporation | Test before use | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 |
| Federal Deposit Insurance Corporation | Study of the effects on people | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 |
| Federal Deposit Insurance Corporation | Independent review | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 |
| Federal Deposit Insurance Corporation | Watch for harm while in use | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 |
| Federal Deposit Insurance Corporation | Training of the staff who use it | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 |
| Federal Deposit Insurance Corporation | Fail-safe against serious harm | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 |
| Federal Deposit Insurance Corporation | Way to appeal | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 |
| Federal Deposit Insurance Corporation | Feedback from users or the public | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 |
| National Aeronautics and Space Administration | Test before use | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 |
| National Aeronautics and Space Administration | Study of the effects on people | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 |
| National Aeronautics and Space Administration | Independent review | 1 | 0 | 1 | 0 | 0 | 0 | 0 | 0 |
| National Aeronautics and Space Administration | Watch for harm while in use | 1 | 0 | 1 | 0 | 0 | 0 | 0 | 0 |
| National Aeronautics and Space Administration | Training of the staff who use it | 1 | 0 | 0 | 0 | 0 | 0 | 1 | 0 |
| National Aeronautics and Space Administration | Fail-safe against serious harm | 1 | 0 | 0 | 0 | 1 | 0 | 0 | 0 |
| National Aeronautics and Space Administration | Way to appeal | 1 | 0 | 0 | 0 | 1 | 0 | 0 | 0 |
| National Aeronautics and Space Administration | Feedback from users or the public | 1 | 0 | 0 | 0 | 0 | 0 | 1 | 0 |
