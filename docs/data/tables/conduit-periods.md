# ActBlue and WinRed reports

Table `conduit-periods` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One intermediary filing and its coverage dates, type of check and counts where available.

Note: Name searches and transaction searches differ. Counts cover the individual lines screened in a report across donors. A blank count is unavailable. See https://kevinnbass.github.io/frontier-ledger/#/methodology?section=returns.

- Rows: 42
- CSV: [conduit-periods.csv](conduit-periods.csv)
- Key: `filing`
- Shown on the site at: `#/methodology`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| conduit | string | Intermediary named on the report, ActBlue or WinRed. |
| committee_id | id | FEC committee ID of the filer of this entry or the account being compared. |
| filing | id | FEC electronic filing number for this record. |
| period_start | date | First day of the comparison interval or reporting period for this row. |
| period_end | date | Last covered date of the comparison interval or reporting period. Later filings can exist. |
| amends | id | Earlier FEC report referenced for this amendment where applicable. |
| check_type | string | Scope of the comparison. Earlier name searches have more limited coverage. |
| refund_lines | integer | Individual nonmemo SB20 and SB28 lines screened across donors, where available. |
| negative_lines | integer | Individual nonmemo negative Schedule A lines screened across donors, where available. |
| filing_url | url | FEC electronic report containing this record. |
| methodology_url | url | Public methodology with the comparison rules, limits and links to the related tables. |
| entry_url | url | Link to this comparison row in the public evidence table. |

## Rows

All 42 rows.

| conduit | committee_id | filing | period_start | period_end | amends | check_type | refund_lines | negative_lines | filing_url | methodology_url | entry_url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| ActBlue | C00401224 | 1720554 | 2023-01-01 | 2023-06-30 |  | Name search only |  |  | https://docquery.fec.gov/dcdev/posted/1720554.fec | https://kevinnbass.github.io/frontier-ledger/#/methodology?section=returns | https://kevinnbass.github.io/frontier-ledger/#/methodology?check=conduit-periods&entry=1720554 |
| ActBlue | C00401224 | 1752852 | 2023-07-01 | 2023-12-31 |  | Name search only |  |  | https://docquery.fec.gov/dcdev/posted/1752852.fec | https://kevinnbass.github.io/frontier-ledger/#/methodology?section=returns | https://kevinnbass.github.io/frontier-ledger/#/methodology?check=conduit-periods&entry=1752852 |
| ActBlue | C00401224 | 1758569 | 2024-01-01 | 2024-01-31 |  | Name search only |  |  | https://docquery.fec.gov/dcdev/posted/1758569.fec | https://kevinnbass.github.io/frontier-ledger/#/methodology?section=returns | https://kevinnbass.github.io/frontier-ledger/#/methodology?check=conduit-periods&entry=1758569 |
| ActBlue | C00401224 | 1765652 | 2024-02-01 | 2024-02-29 |  | Name search only |  |  | https://docquery.fec.gov/dcdev/posted/1765652.fec | https://kevinnbass.github.io/frontier-ledger/#/methodology?section=returns | https://kevinnbass.github.io/frontier-ledger/#/methodology?check=conduit-periods&entry=1765652 |
| ActBlue | C00401224 | 1779040 | 2024-03-01 | 2024-03-31 |  | Name search only |  |  | https://docquery.fec.gov/dcdev/posted/1779040.fec | https://kevinnbass.github.io/frontier-ledger/#/methodology?section=returns | https://kevinnbass.github.io/frontier-ledger/#/methodology?check=conduit-periods&entry=1779040 |
| ActBlue | C00401224 | 1785179 | 2024-04-01 | 2024-04-30 |  | Name search only |  |  | https://docquery.fec.gov/dcdev/posted/1785179.fec | https://kevinnbass.github.io/frontier-ledger/#/methodology?section=returns | https://kevinnbass.github.io/frontier-ledger/#/methodology?check=conduit-periods&entry=1785179 |
| ActBlue | C00401224 | 1791562 | 2024-05-01 | 2024-05-31 |  | Name search only |  |  | https://docquery.fec.gov/dcdev/posted/1791562.fec | https://kevinnbass.github.io/frontier-ledger/#/methodology?section=returns | https://kevinnbass.github.io/frontier-ledger/#/methodology?check=conduit-periods&entry=1791562 |
| ActBlue | C00401224 | 1805179 | 2024-06-01 | 2024-06-30 |  | Name search only |  |  | https://docquery.fec.gov/dcdev/posted/1805179.fec | https://kevinnbass.github.io/frontier-ledger/#/methodology?section=returns | https://kevinnbass.github.io/frontier-ledger/#/methodology?check=conduit-periods&entry=1805179 |
| ActBlue | C00401224 | 1864088 | 2024-07-01 | 2024-07-31 | 1812188 | Name search and individual returns | 47804 | 0 | https://docquery.fec.gov/dcdev/posted/1864088.fec | https://kevinnbass.github.io/frontier-ledger/#/methodology?section=returns | https://kevinnbass.github.io/frontier-ledger/#/methodology?check=conduit-periods&entry=1864088 |
| ActBlue | C00401224 | 1817884 | 2024-08-01 | 2024-08-31 |  | Name search only |  |  | https://docquery.fec.gov/dcdev/posted/1817884.fec | https://kevinnbass.github.io/frontier-ledger/#/methodology?section=returns | https://kevinnbass.github.io/frontier-ledger/#/methodology?check=conduit-periods&entry=1817884 |
| ActBlue | C00401224 | 1833806 | 2024-09-01 | 2024-09-30 |  | Name search only |  |  | https://docquery.fec.gov/dcdev/posted/1833806.fec | https://kevinnbass.github.io/frontier-ledger/#/methodology?section=returns | https://kevinnbass.github.io/frontier-ledger/#/methodology?check=conduit-periods&entry=1833806 |
| ActBlue | C00401224 | 1841874 | 2024-10-01 | 2024-10-16 |  | Name search only |  |  | https://docquery.fec.gov/dcdev/posted/1841874.fec | https://kevinnbass.github.io/frontier-ledger/#/methodology?section=returns | https://kevinnbass.github.io/frontier-ledger/#/methodology?check=conduit-periods&entry=1841874 |
| ActBlue | C00401224 | 1857001 | 2024-10-17 | 2024-11-25 |  | Name search only |  |  | https://docquery.fec.gov/dcdev/posted/1857001.fec | https://kevinnbass.github.io/frontier-ledger/#/methodology?section=returns | https://kevinnbass.github.io/frontier-ledger/#/methodology?check=conduit-periods&entry=1857001 |
| ActBlue | C00401224 | 1872619 | 2024-11-26 | 2024-12-31 |  | Name search and individual returns | 92279 | 0 | https://docquery.fec.gov/dcdev/posted/1872619.fec | https://kevinnbass.github.io/frontier-ledger/#/methodology?section=returns | https://kevinnbass.github.io/frontier-ledger/#/methodology?check=conduit-periods&entry=1872619 |
| ActBlue | C00401224 | 1909062 | 2025-01-01 | 2025-06-30 |  | Individual return and negative lines | 365740 | 0 | https://docquery.fec.gov/dcdev/posted/1909062.fec | https://kevinnbass.github.io/frontier-ledger/#/methodology?section=returns | https://kevinnbass.github.io/frontier-ledger/#/methodology?check=conduit-periods&entry=1909062 |
| ActBlue | C00401224 | 1953256 | 2025-07-01 | 2025-12-31 | 1943274 | Individual return and negative lines | 400027 | 0 | https://docquery.fec.gov/dcdev/posted/1953256.fec | https://kevinnbass.github.io/frontier-ledger/#/methodology?section=returns | https://kevinnbass.github.io/frontier-ledger/#/methodology?check=conduit-periods&entry=1953256 |
| ActBlue | C00401224 | 1949164 | 2026-01-01 | 2026-01-31 |  | Individual return and negative lines | 44854 | 0 | https://docquery.fec.gov/dcdev/posted/1949164.fec | https://kevinnbass.github.io/frontier-ledger/#/methodology?section=returns | https://kevinnbass.github.io/frontier-ledger/#/methodology?check=conduit-periods&entry=1949164 |
| ActBlue | C00401224 | 1955709 | 2026-02-01 | 2026-02-28 |  | Individual return and negative lines | 29688 | 0 | https://docquery.fec.gov/dcdev/posted/1955709.fec | https://kevinnbass.github.io/frontier-ledger/#/methodology?section=returns | https://kevinnbass.github.io/frontier-ledger/#/methodology?check=conduit-periods&entry=1955709 |
| ActBlue | C00401224 | 2034257 | 2026-03-01 | 2026-03-31 | 1970198 | Individual return and negative lines | 35859 | 0 | https://docquery.fec.gov/dcdev/posted/2034257.fec | https://kevinnbass.github.io/frontier-ledger/#/methodology?section=returns | https://kevinnbass.github.io/frontier-ledger/#/methodology?check=conduit-periods&entry=2034257 |
| ActBlue | C00401224 | 2034260 | 2026-04-01 | 2026-04-30 | 1977432 | Individual return and negative lines | 42585 | 0 | https://docquery.fec.gov/dcdev/posted/2034260.fec | https://kevinnbass.github.io/frontier-ledger/#/methodology?section=returns | https://kevinnbass.github.io/frontier-ledger/#/methodology?check=conduit-periods&entry=2034260 |
| ActBlue | C00401224 | 2034262 | 2026-05-01 | 2026-05-31 | 1986105 | Individual return and negative lines | 43844 | 0 | https://docquery.fec.gov/dcdev/posted/2034262.fec | https://kevinnbass.github.io/frontier-ledger/#/methodology?section=returns | https://kevinnbass.github.io/frontier-ledger/#/methodology?check=conduit-periods&entry=2034262 |
| ActBlue | C00401224 | 2034264 | 2026-06-01 | 2026-06-30 | 2000535 | Individual return and negative lines | 39312 | 0 | https://docquery.fec.gov/dcdev/posted/2034264.fec | https://kevinnbass.github.io/frontier-ledger/#/methodology?section=returns | https://kevinnbass.github.io/frontier-ledger/#/methodology?check=conduit-periods&entry=2034264 |
| ActBlue | C00401224 | 2034267 | 2026-07-01 | 2026-07-31 | 2009053 | Individual return and negative lines | 48338 | 0 | https://docquery.fec.gov/dcdev/posted/2034267.fec | https://kevinnbass.github.io/frontier-ledger/#/methodology?section=returns | https://kevinnbass.github.io/frontier-ledger/#/methodology?check=conduit-periods&entry=2034267 |
| ActBlue | C00401224 | 2034271 | 2026-08-01 | 2026-08-31 | 2014422 | Individual return and negative lines | 43640 | 0 | https://docquery.fec.gov/dcdev/posted/2034271.fec | https://kevinnbass.github.io/frontier-ledger/#/methodology?section=returns | https://kevinnbass.github.io/frontier-ledger/#/methodology?check=conduit-periods&entry=2034271 |
| ActBlue | C00401224 | 2033365 | 2026-09-01 | 2026-09-30 |  | Individual return and negative lines | 77818 | 2 | https://docquery.fec.gov/dcdev/posted/2033365.fec | https://kevinnbass.github.io/frontier-ledger/#/methodology?section=returns | https://kevinnbass.github.io/frontier-ledger/#/methodology?check=conduit-periods&entry=2033365 |
| ActBlue | C00401224 | 2038132 | 2026-10-01 | 2026-10-14 |  | Individual return and negative lines | 28952 | 0 | https://docquery.fec.gov/dcdev/posted/2038132.fec | https://kevinnbass.github.io/frontier-ledger/#/methodology?section=returns | https://kevinnbass.github.io/frontier-ledger/#/methodology?check=conduit-periods&entry=2038132 |
| ActBlue | C00401224 | 2058201 | 2026-10-15 | 2026-11-23 |  | Individual return and negative lines | 94985 | 0 | https://docquery.fec.gov/dcdev/posted/2058201.fec | https://kevinnbass.github.io/frontier-ledger/#/methodology?section=returns | https://kevinnbass.github.io/frontier-ledger/#/methodology?check=conduit-periods&entry=2058201 |
| WinRed | C00694323 | 1720509 | 2023-01-01 | 2023-06-30 |  | Name search only |  |  | https://docquery.fec.gov/dcdev/posted/1720509.fec | https://kevinnbass.github.io/frontier-ledger/#/methodology?section=returns | https://kevinnbass.github.io/frontier-ledger/#/methodology?check=conduit-periods&entry=1720509 |
| WinRed | C00694323 | 1751463 | 2023-07-01 | 2023-12-31 |  | Name search only |  |  | https://docquery.fec.gov/dcdev/posted/1751463.fec | https://kevinnbass.github.io/frontier-ledger/#/methodology?section=returns | https://kevinnbass.github.io/frontier-ledger/#/methodology?check=conduit-periods&entry=1751463 |
| WinRed | C00694323 | 1774913 | 2024-01-01 | 2024-03-31 |  | Name search only |  |  | https://docquery.fec.gov/dcdev/posted/1774913.fec | https://kevinnbass.github.io/frontier-ledger/#/methodology?section=returns | https://kevinnbass.github.io/frontier-ledger/#/methodology?check=conduit-periods&entry=1774913 |
| WinRed | C00694323 | 1800865 | 2024-04-01 | 2024-06-30 |  | Name search only |  |  | https://docquery.fec.gov/dcdev/posted/1800865.fec | https://kevinnbass.github.io/frontier-ledger/#/methodology?section=returns | https://kevinnbass.github.io/frontier-ledger/#/methodology?check=conduit-periods&entry=1800865 |
| WinRed | C00694323 | 1828951 | 2024-07-01 | 2024-09-30 |  | Name search only |  |  | https://docquery.fec.gov/dcdev/posted/1828951.fec | https://kevinnbass.github.io/frontier-ledger/#/methodology?section=returns | https://kevinnbass.github.io/frontier-ledger/#/methodology?check=conduit-periods&entry=1828951 |
| WinRed | C00694323 | 1841395 | 2024-10-01 | 2024-10-16 |  | Name search only |  |  | https://docquery.fec.gov/dcdev/posted/1841395.fec | https://kevinnbass.github.io/frontier-ledger/#/methodology?section=returns | https://kevinnbass.github.io/frontier-ledger/#/methodology?check=conduit-periods&entry=1841395 |
| WinRed | C00694323 | 1858245 | 2024-10-17 | 2024-11-25 |  | Name search only |  |  | https://docquery.fec.gov/dcdev/posted/1858245.fec | https://kevinnbass.github.io/frontier-ledger/#/methodology?section=returns | https://kevinnbass.github.io/frontier-ledger/#/methodology?check=conduit-periods&entry=1858245 |
| WinRed | C00694323 | 1872938 | 2024-11-26 | 2024-12-31 |  | Name search and individual returns | 119755 | 0 | https://docquery.fec.gov/dcdev/posted/1872938.fec | https://kevinnbass.github.io/frontier-ledger/#/methodology?section=returns | https://kevinnbass.github.io/frontier-ledger/#/methodology?check=conduit-periods&entry=1872938 |
| WinRed | C00694323 | 1945557 | 2025-01-01 | 2025-06-30 | 1909702 | Individual return and negative lines | 426187 | 0 | https://docquery.fec.gov/dcdev/posted/1945557.fec | https://kevinnbass.github.io/frontier-ledger/#/methodology?section=returns | https://kevinnbass.github.io/frontier-ledger/#/methodology?check=conduit-periods&entry=1945557 |
| WinRed | C00694323 | 1942656 | 2025-07-01 | 2025-12-31 |  | Individual return and negative lines | 274287 | 0 | https://docquery.fec.gov/dcdev/posted/1942656.fec | https://kevinnbass.github.io/frontier-ledger/#/methodology?section=returns | https://kevinnbass.github.io/frontier-ledger/#/methodology?check=conduit-periods&entry=1942656 |
| WinRed | C00694323 | 1965426 | 2026-01-01 | 2026-03-31 |  | Individual return and negative lines | 162235 | 0 | https://docquery.fec.gov/dcdev/posted/1965426.fec | https://kevinnbass.github.io/frontier-ledger/#/methodology?section=returns | https://kevinnbass.github.io/frontier-ledger/#/methodology?check=conduit-periods&entry=1965426 |
| WinRed | C00694323 | 2002713 | 2026-04-01 | 2026-06-30 | 1997015 | Individual return and negative lines | 195094 | 0 | https://docquery.fec.gov/dcdev/posted/2002713.fec | https://kevinnbass.github.io/frontier-ledger/#/methodology?section=returns | https://kevinnbass.github.io/frontier-ledger/#/methodology?check=conduit-periods&entry=2002713 |
| WinRed | C00694323 | 2026143 | 2026-07-01 | 2026-09-30 |  | Individual return and negative lines | 248705 | 0 | https://docquery.fec.gov/dcdev/posted/2026143.fec | https://kevinnbass.github.io/frontier-ledger/#/methodology?section=returns | https://kevinnbass.github.io/frontier-ledger/#/methodology?check=conduit-periods&entry=2026143 |
| WinRed | C00694323 | 2038450 | 2026-10-01 | 2026-10-14 |  | Individual return and negative lines | 41932 | 0 | https://docquery.fec.gov/dcdev/posted/2038450.fec | https://kevinnbass.github.io/frontier-ledger/#/methodology?section=returns | https://kevinnbass.github.io/frontier-ledger/#/methodology?check=conduit-periods&entry=2038450 |
| WinRed | C00694323 | 2057411 | 2026-10-15 | 2026-11-23 |  | Individual return and negative lines | 97122 | 0 | https://docquery.fec.gov/dcdev/posted/2057411.fec | https://kevinnbass.github.io/frontier-ledger/#/methodology?section=returns | https://kevinnbass.github.io/frontier-ledger/#/methodology?check=conduit-periods&entry=2057411 |
