# Donor and committee balances

Table `refund-pools` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One donor and one committee across the receipts and returns examined for a balance.

Note: Sum Receipt lines and subtract Return lines in refund-lines once per pool_key. Compare kept_usd with ledger_usd. Keep employees and lobbyists separate. See https://kevinnbass.github.io/frontier-ledger/#/methodology?section=returns.

- Rows: 18
- CSV: [refund-pools.csv](refund-pools.csv)
- Key: `pool_key`
- Shown on the site at: `#/methodology`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| bioguide | members | bioguide | 18 | 0 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| pool_key | id | Key combining committee ID and donor for one set of receipts and returns. |
| bioguide | id | Congressional Bioguide ID of the member credited under the study rules. |
| member | string | Member credited under the study rules. A committee may have several beneficiaries. |
| committee_id | id | FEC committee ID of the filer of this entry or the account being compared. |
| source | string | Member series under comparison, employees or lobbyists. Keep the two separate. |
| contributor | string | Contributor name on the corresponding ledger entry. |
| record_keys | list | Matching positive record_key values in contributions. Shares can use the same filing. A vertical bar separates values. |
| period_start | date | First day of the comparison interval or reporting period for this row. |
| period_end | date | Last covered date of the comparison interval or reporting period. Later filings can exist. |
| report_numbers | list | Selected recipient report numbers for the interval, grouped by committee in examined order. A vertical bar separates values. |
| receipt_count | integer | Count of Receipt lines included in this balance. |
| return_count | integer | Count of Return lines included in this balance. |
| receipts_usd | usd | Sum of Receipt amounts in refund-lines for this group. |
| returns_usd | usd | Sum of Return amounts in refund-lines before subtraction. |
| kept_usd | usd | Receipts minus returns within this group. This balance can agree even if the exact receipt remains open. |
| ledger_usd | usd | Sum of the linked member entries in contributions. |
| difference_usd | usd | Receipts less returns, minus the amount in the linked ledger entries. |
| methodology_url | url | Public methodology with the comparison rules, limits and links to the related tables. |
| entry_url | url | Link to this comparison row in the public evidence table. |

## Rows

All 18 rows.

| pool_key | bioguide | member | committee_id | source | contributor | record_keys | period_start | period_end | report_numbers | receipt_count | return_count | receipts_usd | returns_usd | kept_usd | ledger_usd | difference_usd | methodology_url | entry_url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| C00903690/BILLS,STEVEN | C001119 | Angie Craig | C00903690 | Employees | Bills, Steven | e-C001119-4 | 2025-04-20 | 2026-09-30 | 1903316\|1921644\|1943651\|1967264\|2011230\|2003115\|2026751 | 2 | 1 | 7000.00 | 3500.00 | 3500.00 | 3500.00 | 0.00 | https://kevinnbass.github.io/frontier-ledger/#/methodology?section=returns | https://kevinnbass.github.io/frontier-ledger/#/methodology?check=refund-pools&entry=C00903690%2FBILLS%2CSTEVEN |
| C00903690/NORDBY,ROSS | C001119 | Angie Craig | C00903690 | Employees | Nordby, Ross | e-C001119-3 | 2025-04-20 | 2026-09-30 | 1903316\|1921644\|1943651\|1967264\|2011230\|2003115\|2026751 | 2 | 1 | 7000.00 | 3500.00 | 3500.00 | 3500.00 | 0.00 | https://kevinnbass.github.io/frontier-ledger/#/methodology?section=returns | https://kevinnbass.github.io/frontier-ledger/#/methodology?check=refund-pools&entry=C00903690%2FNORDBY%2CROSS |
| C00903690/HURLIMANN,SYLVIA | C001119 | Angie Craig | C00903690 | Employees | Hurlimann, Sylvia | e-C001119-1 | 2025-04-20 | 2026-09-30 | 1903316\|1921644\|1943651\|1967264\|2011230\|2003115\|2026751 | 2 | 1 | 7000.00 | 3500.00 | 3500.00 | 3500.00 | 0.00 | https://kevinnbass.github.io/frontier-ledger/#/methodology?section=returns | https://kevinnbass.github.io/frontier-ledger/#/methodology?check=refund-pools&entry=C00903690%2FHURLIMANN%2CSYLVIA |
| C00903690/TEMPLETON,ADLY | C001119 | Angie Craig | C00903690 | Employees | Templeton, Adly | e-C001119-2 | 2025-04-20 | 2026-09-30 | 1903316\|1921644\|1943651\|1967264\|2011230\|2003115\|2026751 | 2 | 1 | 7000.00 | 3500.00 | 3500.00 | 3500.00 | 0.00 | https://kevinnbass.github.io/frontier-ledger/#/methodology?section=returns | https://kevinnbass.github.io/frontier-ledger/#/methodology?check=refund-pools&entry=C00903690%2FTEMPLETON%2CADLY |
| C00903690/EHRLICH,JACOB | C001119 | Angie Craig | C00903690 | Employees | Ehrlich, Jacob | e-C001119-5 | 2025-04-20 | 2026-09-30 | 1903316\|1921644\|1943651\|1967264\|2011230\|2003115\|2026751 | 2 | 1 | 7000.00 | 3500.00 | 3500.00 | 3500.00 | 0.00 | https://kevinnbass.github.io/frontier-ledger/#/methodology?section=returns | https://kevinnbass.github.io/frontier-ledger/#/methodology?check=refund-pools&entry=C00903690%2FEHRLICH%2CJACOB |
| C00903690/BOWMAN,SAMUEL | C001119 | Angie Craig | C00903690 | Employees | Bowman, Samuel | e-C001119-7 | 2025-04-20 | 2026-09-30 | 1903316\|1921644\|1943651\|1967264\|2011230\|2003115\|2026751 | 2 | 1 | 7000.00 | 3500.00 | 3500.00 | 3500.00 | 0.00 | https://kevinnbass.github.io/frontier-ledger/#/methodology?section=returns | https://kevinnbass.github.io/frontier-ledger/#/methodology?check=refund-pools&entry=C00903690%2FBOWMAN%2CSAMUEL |
| C00903690/LOFGREN,PETER | C001119 | Angie Craig | C00903690 | Employees | Lofgren, Peter | e-C001119-9 | 2025-04-20 | 2026-09-30 | 1903316\|1921644\|1943651\|1967264\|2011230\|2003115\|2026751 | 2 | 1 | 7000.00 | 3500.00 | 3500.00 | 3500.00 | 0.00 | https://kevinnbass.github.io/frontier-ledger/#/methodology?section=returns | https://kevinnbass.github.io/frontier-ledger/#/methodology?check=refund-pools&entry=C00903690%2FLOFGREN%2CPETER |
| C00660464/BILLS,STEVEN | P000614 | Chris Pappas | C00660464 | Employees | Bills, Steven | e-P000614-2\|e-P000614-3 | 2025-01-01 | 2026-11-23 | 1887783\|1902709\|1942256\|1997320\|1997325\|2001226\|2010001\|2027053\|2036889\|2057938 | 3 | 1 | 10500.00 | 3500.00 | 7000.00 | 7000.00 | 0.00 | https://kevinnbass.github.io/frontier-ledger/#/methodology?section=returns | https://kevinnbass.github.io/frontier-ledger/#/methodology?check=refund-pools&entry=C00660464%2FBILLS%2CSTEVEN |
| C00311639/BILLS,STEVEN | D000197 | Diana DeGette | C00311639 | Employees | Bills, Steven | e-D000197-2 | 2025-01-01 | 2026-09-30 | 1885781\|1900978\|1919344\|1939579\|2000435\|1984979\|1992586\|2046167 | 2 | 1 | 7000.00 | 3500.00 | 3500.00 | 3500.00 | 0.00 | https://kevinnbass.github.io/frontier-ledger/#/methodology?section=returns | https://kevinnbass.github.io/frontier-ledger/#/methodology?check=refund-pools&entry=C00311639%2FBILLS%2CSTEVEN |
| C00311639/MARKOV,TODOR | D000197 | Diana DeGette | C00311639 | Employees | Markov, Todor | e-D000197-3 | 2025-01-01 | 2026-09-30 | 1885781\|1900978\|1919344\|1939579\|2000435\|1984979\|1992586\|2046167 | 2 | 1 | 7000.00 | 3500.00 | 3500.00 | 3500.00 | 0.00 | https://kevinnbass.github.io/frontier-ledger/#/methodology?section=returns | https://kevinnbass.github.io/frontier-ledger/#/methodology?check=refund-pools&entry=C00311639%2FMARKOV%2CTODOR |
| C00563726/BURKE,SARAH | S001195 | Jason Smith | C00563726 | Lobbyists | SARAH ROGERS BURKE | l-1c8070d6-9324-4f13-9415-24bcc0ab90fe-001-S001195\|l-73b7b8bc-868a-48b2-9d06-8eb75bc2940c-001-S001195 | 2025-01-01 | 2026-11-23 | 1878033\|1881681\|1889244\|1893512\|1896660\|1904752\|1912517\|1915996\|1922749\|1926211\|1928985\|1938581\|1948803\|1955144\|1969417\|1977345\|1984477\|1999830\|2008151\|2013110\|2031811\|2036658\|2054856 | 3 | 1 | 11500.00 | 4500.00 | 7000.00 | 7000.00 | 0.00 | https://kevinnbass.github.io/frontier-ledger/#/methodology?section=returns | https://kevinnbass.github.io/frontier-ledger/#/methodology?check=refund-pools&entry=C00563726%2FBURKE%2CSARAH |
| C00652164/BILLS,STEVEN | G000583 | Josh Gottheimer | C00652164 | Employees | Bills, Steven | e-G000583-6 | 2025-01-01 | 2026-11-23 | 1909646\|1943205\|1948804\|1955032\|1969287\|1976850\|1985860\|2000501\|2008332\|2014282\|2032170\|2037946\|2057219 | 2 | 1 | 10000.00 | 5000.00 | 5000.00 | 5000.00 | 0.00 | https://kevinnbass.github.io/frontier-ledger/#/methodology?section=returns | https://kevinnbass.github.io/frontier-ledger/#/methodology?check=refund-pools&entry=C00652164%2FBILLS%2CSTEVEN |
| C00904466/LOFGREN,PETER | K000391 | Raja Krishnamoorthi | C00904466 | Employees | Lofgren, Peter | e-K000391-2 | 2025-05-01 | 2026-09-30 | 1923772\|1920467\|1942742\|1951850\|1966209\|1996514\|2026537 | 2 | 1 | 7000.00 | 3500.00 | 3500.00 | 3500.00 | 0.00 | https://kevinnbass.github.io/frontier-ledger/#/methodology?section=returns | https://kevinnbass.github.io/frontier-ledger/#/methodology?check=refund-pools&entry=C00904466%2FLOFGREN%2CPETER |
| C00904466/BILLS,STEVEN | K000391 | Raja Krishnamoorthi | C00904466 | Employees | Bills, Steven | e-K000391-1 | 2025-05-01 | 2026-09-30 | 1923772\|1920467\|1942742\|1951850\|1966209\|1996514\|2026537 | 3 | 1 | 7000.00 | 3500.00 | 3500.00 | 3500.00 | 0.00 | https://kevinnbass.github.io/frontier-ledger/#/methodology?section=returns | https://kevinnbass.github.io/frontier-ledger/#/methodology?check=refund-pools&entry=C00904466%2FBILLS%2CSTEVEN |
| C00904466/LIN,TAO | K000391 | Raja Krishnamoorthi | C00904466 | Employees | Lin, Tao | e-K000391-3\|e-K000391-7 | 2025-05-01 | 2026-09-30 | 1923772\|1920467\|1942742\|1951850\|1966209\|1996514\|2026537 | 3 | 1 | 10500.00 | 3500.00 | 7000.00 | 7000.00 | 0.00 | https://kevinnbass.github.io/frontier-ledger/#/methodology?section=returns | https://kevinnbass.github.io/frontier-ledger/#/methodology?check=refund-pools&entry=C00904466%2FLIN%2CTAO |
| C00904466/THOMAS,DRAKE | K000391 | Raja Krishnamoorthi | C00904466 | Employees | Thomas, Drake | e-K000391-5 | 2025-05-01 | 2026-09-30 | 1923772\|1920467\|1942742\|1951850\|1966209\|1996514\|2026537 | 2 | 1 | 7000.00 | 3500.00 | 3500.00 | 3500.00 | 0.00 | https://kevinnbass.github.io/frontier-ledger/#/methodology?section=returns | https://kevinnbass.github.io/frontier-ledger/#/methodology?check=refund-pools&entry=C00904466%2FTHOMAS%2CDRAKE |
| C00802504/LOFGREN,PETER | M001223 | Seth Magaziner | C00802504 | Employees | Lofgren, Peter | e-M001223-5 | 2024-11-26 | 2026-11-23 | 1871863\|1887138\|1902138\|1920333\|1941905\|1963796\|1994019\|2010065\|2024655\|2038066\|2054736 | 3 | 2 | 10500.00 | 7000.00 | 3500.00 | 3500.00 | 0.00 | https://kevinnbass.github.io/frontier-ledger/#/methodology?section=returns | https://kevinnbass.github.io/frontier-ledger/#/methodology?check=refund-pools&entry=C00802504%2FLOFGREN%2CPETER |
| C00763649/TEMPLETON,ADLY | C001125 | Troy A. Carter | C00763649 | Employees | Templeton, Adly | e-C001125-5 | 2025-01-01 | 2026-11-23 | 1887878\|1903058\|1921190\|1982403\|2003814\|2047168\|2002186\|2026761\|2038766\|2058957 | 2 | 1 | 7000.00 | 3500.00 | 3500.00 | 3500.00 | 0.00 | https://kevinnbass.github.io/frontier-ledger/#/methodology?section=returns | https://kevinnbass.github.io/frontier-ledger/#/methodology?check=refund-pools&entry=C00763649%2FTEMPLETON%2CADLY |
