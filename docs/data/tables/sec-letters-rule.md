# Rules for the tables on SEC staff letters

Table `sec-letters-rule` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One rule used for the tables on SEC staff letters.

Note: The first is the SEC’s own.

- Rows: 5
- CSV: [sec-letters-rule.csv](sec-letters-rule.csv)
- Key: `key`
- Shown on the site at: `#/analysis/sec-letters-to-ai-companies`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| key | id | Short name of the rule. |
| subject | string | What it is about. |
| value | string | The figure or day used. |
| words | string | Exact words of the SEC, or this site’s rule. |
| url | url | The SEC’s page. Blank for this site’s rules. |

## Rows

All 5 rows.

| key | subject | value | words | url |
| --- | --- | --- | --- | --- |
| release | When letters become public | 20 business days | no sooner than 20 business days after it has completed its review of a periodic or current report or declared a registration statement effective | https://www.sec.gov/about/divisions-offices/division-corporation-finance/filing-review-process-corp-fin |
| size | Smallest sale in the table of first share sales | $1 billion | Price to the public times shares, before any extra shares for the banks, on the cover of the final prospectus. This site’s rule. |  |
| start | First day of the table of first share sales | Jan. 1, 2025 | Day of the final prospectus. This site’s rule. |  |
| read | Day the SEC’s public file was read | Dec. 26, 2026 | Letters that become public later are missing. |  |
| quote | Longest quotation of a comment | 40 words | One comment for each subject and company. This site’s rule. |  |
