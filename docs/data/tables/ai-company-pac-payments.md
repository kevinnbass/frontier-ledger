# Payments by company PACs

Table `ai-company-pac-payments` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One payment by a company’s own PAC to a political committee, or one voided or returned payment.

Note: PACs’ own reports to the Federal Election Commission, Jan. 1, 2025 to Nov. 23, 2026. A PAC’s money comes from employees’ gifts to it, not from the company’s treasury. Add amount_usd by company_key for the net of all lines. For what a member kept, add amount_usd minus undone_usd over the payment rows. Voids and refunds are negative rows; undoes names the payment they cancel. undoes_before_2025_usd is the part that cancels a payment made before 2025, which is taken off no member. Memo lines are left out. Only campaign and leadership rows name a member, and only one serving on Nov. 26, 2026. These lines include the AnthroPAC payments in contributions, so never add the two.

- Rows: 4802
- CSV: [ai-company-pac-payments.csv](ai-company-pac-payments.csv)
- Key: `payment_key`
- Shown on the site at: `#/analysis/ai-company-pac-reach`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| company_key | ai-company-pac-reach | company_key | 4802 | 0 |
| bioguide | members | bioguide | 4318 | 0 |
| member_key | anthropac-by-recipient-type | member_key | 4318 | 0 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| payment_key | id | FEC file number and line number of the entry, joined by a hyphen. |
| company_key | id | Short key of the company. |
| company | string | Company the PAC is connected to. |
| pac_id | id | FEC committee ID of the PAC. |
| date | date | Date of the payment, void or refund as filed. |
| entry | string | payment, void (canceled by the PAC) or refund (sent back by the recipient). |
| amount_usd | usd | Amount as filed. Voids and refunds are negative. |
| undone_usd | usd | Part of this payment later voided or refunded. Blank for voids and refunds. |
| undoes | list | payment_key of each payment this void or refund cancels. Values use \| as the separator. |
| undoes_before_2025_usd | usd | Part of this void or refund that cancels a payment made before 2025. Blank for payments. |
| committee_id | id | FEC committee ID of the recipient. |
| committee | string | Name of the recipient in the FEC’s list of Dec. 23, 2026. |
| recipient_kind | id | Kind of recipient on the day of the entry. |
| kind_name | string | The kind in words. |
| member_key | id | The site’s key for the member whose own committee it is. Blank for all other recipients. |
| bioguide | id | Congressional Bioguide identifier of that member. |
| member | string | Name of that member. |
| chamber | string | House or Senate. |
| state | string | Two-letter postal code. |
| party | string | Party on the roster date. D means Democrat, R Republican and I independent. |
| file_number | id | FEC number of the report. |
| file_line | integer | Line of the entry in the electronic file. |
| report_url | url | The report on the FEC’s site. |
| filing_url | url | The electronic file itself. |

## Rows

First 20 of 4802 rows. The whole table is the CSV.

| payment_key | company_key | company | pac_id | date | entry | amount_usd | undone_usd | undoes | undoes_before_2025_usd | committee_id | committee | recipient_kind | kind_name | member_key | bioguide | member | chamber | state | party | file_number | file_line | report_url | filing_url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1907721-1880 | amazon | Amazon | C00360354 | 2025-01-29 | payment | 5000.00 | 0.00 |  |  | C00305318 | BLUE DOG POLITICAL ACTION COMMITTEE | other_pac | Other PAC |  |  |  |  |  |  | 1907721 | 1880 | https://docquery.fec.gov/cgi-bin/forms/C00360354/1907721/ | https://docquery.fec.gov/dcdev/posted/1907721.fec |
| 1907721-1924 | amazon | Amazon | C00360354 | 2025-01-29 | payment | 5000.00 | 0.00 |  |  | C00438713 | FRIENDS OF MARK WARNER | campaign | Member’s campaign committee | warner | W000805 | Mark R. Warner | Senate | VA | D | 1907721 | 1924 | https://docquery.fec.gov/cgi-bin/forms/C00360354/1907721/ | https://docquery.fec.gov/dcdev/posted/1907721.fec |
| 1907721-1927 | amazon | Amazon | C00360354 | 2025-01-29 | payment | 5000.00 | 0.00 |  |  | C00625988 | FUTURE FORUM PAC | other_pac | Other PAC |  |  |  |  |  |  | 1907721 | 1927 | https://docquery.fec.gov/cgi-bin/forms/C00360354/1907721/ | https://docquery.fec.gov/dcdev/posted/1907721.fec |
| 1907721-1936 | amazon | Amazon | C00360354 | 2025-01-29 | payment | 5000.00 | 0.00 |  |  | C00445023 | GUTHRIE FOR CONGRESS | campaign | Member’s campaign committee | guthrie | G000558 | Brett Guthrie | House | KY | R | 1907721 | 1936 | https://docquery.fec.gov/cgi-bin/forms/C00360354/1907721/ | https://docquery.fec.gov/dcdev/posted/1907721.fec |
| 1907721-1984 | amazon | Amazon | C00360354 | 2025-01-29 | payment | 5000.00 | 0.00 |  |  | C00436022 | MODERATE DEMOCRATS PAC | other_pac | Other PAC |  |  |  |  |  |  | 1907721 | 1984 | https://docquery.fec.gov/cgi-bin/forms/C00360354/1907721/ | https://docquery.fec.gov/dcdev/posted/1907721.fec |
| 1907721-1923 | amazon | Amazon | C00360354 | 2025-01-31 | void | -1500.00 |  |  | 1500.00 | C00672295 | FRIENDS OF LUCY MCBATH | campaign | Member’s campaign committee | mcbath | M001208 | Lucy McBath | House | GA | D | 1907721 | 1923 | https://docquery.fec.gov/cgi-bin/forms/C00360354/1907721/ | https://docquery.fec.gov/dcdev/posted/1907721.fec |
| 1907721-1987 | amazon | Amazon | C00360354 | 2025-01-31 | void | -1000.00 |  |  | 1000.00 | C00727529 | MRVAN FOR CONGRESS | campaign | Member’s campaign committee | mrvan | M001214 | Frank J. Mrvan | House | IN | D | 1907721 | 1987 | https://docquery.fec.gov/cgi-bin/forms/C00360354/1907721/ | https://docquery.fec.gov/dcdev/posted/1907721.fec |
| 1907721-1869 | amazon | Amazon | C00360354 | 2025-02-18 | payment | 5000.00 | 0.00 |  |  | C00639229 | AMERICAN REVIVAL PAC | leadership | Member’s leadership PAC | johnson-la | J000299 | Mike Johnson | House | LA | R | 1907721 | 1869 | https://docquery.fec.gov/cgi-bin/forms/C00360354/1907721/ | https://docquery.fec.gov/dcdev/posted/1907721.fec |
| 1907721-1870 | amazon | Amazon | C00360354 | 2025-02-18 | payment | 1000.00 | 0.00 |  |  | C00439521 | AMERICAN SECURITY PAC | leadership | Member’s leadership PAC | rogers | R000575 | Mike Rogers | House | AL | R | 1907721 | 1870 | https://docquery.fec.gov/cgi-bin/forms/C00360354/1907721/ | https://docquery.fec.gov/dcdev/posted/1907721.fec |
| 1907721-1884 | amazon | Amazon | C00360354 | 2025-02-18 | payment | 1000.00 | 0.00 |  |  | C00779603 | CAREY FOR CONGRESS | campaign | Member’s campaign committee | carey | C001126 | Mike Carey | House | OH | R | 1907721 | 1884 | https://docquery.fec.gov/cgi-bin/forms/C00360354/1907721/ | https://docquery.fec.gov/dcdev/posted/1907721.fec |
| 1907721-1889 | amazon | Amazon | C00360354 | 2025-02-18 | payment | 2500.00 | 0.00 |  |  | C00345546 | CITIZENS TO ELECT RICK LARSEN | campaign | Member’s campaign committee | larsen | L000560 | Rick Larsen | House | WA | D | 1907721 | 1889 | https://docquery.fec.gov/cgi-bin/forms/C00360354/1907721/ | https://docquery.fec.gov/dcdev/posted/1907721.fec |
| 1907721-1899 | amazon | Amazon | C00360354 | 2025-02-18 | payment | 5000.00 | 0.00 |  |  | C00147512 | CONGRESSIONAL BLACK CAUCUS PAC | other_pac | Other PAC |  |  |  |  |  |  | 1907721 | 1899 | https://docquery.fec.gov/cgi-bin/forms/C00360354/1907721/ | https://docquery.fec.gov/dcdev/posted/1907721.fec |
| 1907721-1901 | amazon | Amazon | C00360354 | 2025-02-18 | payment | 15000.00 | 0.00 |  |  | C00000935 | DCCC | party | Party committee |  |  |  |  |  |  | 1907721 | 1901 | https://docquery.fec.gov/cgi-bin/forms/C00360354/1907721/ | https://docquery.fec.gov/dcdev/posted/1907721.fec |
| 1907721-1902 | amazon | Amazon | C00360354 | 2025-02-18 | payment | 2500.00 | 0.00 |  |  | C00498907 | DEB FISCHER FOR US SENATE | campaign | Member’s campaign committee | fischer | F000463 | Deb Fischer | Senate | NE | R | 1907721 | 1902 | https://docquery.fec.gov/cgi-bin/forms/C00360354/1907721/ | https://docquery.fec.gov/dcdev/posted/1907721.fec |
| 1907721-1910 | amazon | Amazon | C00360354 | 2025-02-18 | payment | 15000.00 | 0.00 |  |  | C00042366 | DSCC | party | Party committee |  |  |  |  |  |  | 1907721 | 1910 | https://docquery.fec.gov/cgi-bin/forms/C00360354/1907721/ | https://docquery.fec.gov/dcdev/posted/1907721.fec |
| 1907721-1916 | amazon | Amazon | C00360354 | 2025-02-18 | payment | 5000.00 | 0.00 |  |  | C00550970 | EQUALITY PAC | other_pac | Other PAC |  |  |  |  |  |  | 1907721 | 1916 | https://docquery.fec.gov/cgi-bin/forms/C00360354/1907721/ | https://docquery.fec.gov/dcdev/posted/1907721.fec |
| 1907721-1942 | amazon | Amazon | C00360354 | 2025-02-18 | payment | 5000.00 | 0.00 |  |  | C00809970 | HISPANIC LEADERSHIP TRUST | other_pac | Other PAC |  |  |  |  |  |  | 1907721 | 1942 | https://docquery.fec.gov/cgi-bin/forms/C00360354/1907721/ | https://docquery.fec.gov/dcdev/posted/1907721.fec |
| 1907721-1946 | amazon | Amazon | C00360354 | 2025-02-18 | payment | 5000.00 | 0.00 |  |  | C00348607 | IMPACT | leadership | Member’s leadership PAC | schumer | S000148 | Charles E. Schumer | Senate | NY | D | 1907721 | 1946 | https://docquery.fec.gov/cgi-bin/forms/C00360354/1907721/ | https://docquery.fec.gov/dcdev/posted/1907721.fec |
| 1907721-1949 | amazon | Amazon | C00360354 | 2025-02-18 | payment | 1000.00 | 0.00 |  |  | C00770438 | JAKE ELLZEY FOR CONGRESS | campaign | Member’s campaign committee | ellzey | E000071 | Jake Ellzey | House | TX | R | 1907721 | 1949 | https://docquery.fec.gov/cgi-bin/forms/C00360354/1907721/ | https://docquery.fec.gov/dcdev/posted/1907721.fec |
| 1907721-1952 | amazon | Amazon | C00360354 | 2025-02-18 | payment | 3000.00 | 0.00 |  |  | C00541862 | JASON SMITH FOR CONGRESS | campaign | Member’s campaign committee | smith-mo | S001195 | Jason Smith | House | MO | R | 1907721 | 1952 | https://docquery.fec.gov/cgi-bin/forms/C00360354/1907721/ | https://docquery.fec.gov/dcdev/posted/1907721.fec |
