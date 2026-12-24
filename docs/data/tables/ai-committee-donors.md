# Donors to AI committees

Table `ai-committee-donors` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One donor to one listed committee, with that donor’s receipts added together.

Note: People are grouped by last name, first name and state within a committee, organizations by name and state. Two people can share a name. Memo lines that repeat another receipt are left out, among them the lines that credit A16Z Capital Management’s gifts to Marc Andreessen and Ben Horowitz. Transfers between listed committees are in ai-committee-transfers. An employer is what the report says. A person’s gift is that person’s own.

- Rows: 1048
- CSV: [ai-committee-donors.csv](ai-committee-donors.csv)
- Key: `donor_key`
- Shown on the site at: `#/analysis/ai-committees-counted-once`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| committee_id | ai-political-committees | committee_id | 1048 | 0 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| donor_key | id | Committee ID, donor name and state joined. |
| committee_id | id | FEC ID of the receiving committee. |
| committee | string | Name of the receiving committee on this site. |
| donor | string | Donor’s name as filed, in its most frequent spelling. |
| names_as_filed | list | Every spelling in the reports. A vertical bar separates values. |
| donor_kind | string | Person, company, nonprofit, committee or other organization. |
| nonprofit_status | string | Tax code section for nonprofits. Blank for other donors. |
| status_basis | string | Where the nonprofit status comes from. Blank for other donors. |
| status_url | url | Address of that source. |
| state | string | State in the donor’s address as filed. Blank when not given. |
| employer_as_filed | list | Employer on the receipts. A vertical bar separates values. |
| names_anthropic | boolean | Whether every receipt in the row names Anthropic as employer. |
| receipts | integer | Number of receipts. |
| amount_usd | usd | Sum of the receipts. |
| in_kind_usd | usd | Part of the sum given as staff time, services or other support in kind. |
| first_date | date | Date of the first receipt. |
| last_date | date | Date of the last receipt. |
| filing_url | url | Report with the first receipt. |
| filing_urls | list | All reports with these receipts. A vertical bar separates values. |

## Rows

First 20 of 1048 rows. The whole table is the CSV.

| donor_key | committee_id | committee | donor | names_as_filed | donor_kind | nonprofit_status | status_basis | status_url | state | employer_as_filed | names_anthropic | receipts | amount_usd | in_kind_usd | first_date | last_date | filing_url | filing_urls |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| C00916114-a16z-capital-management-llc-ca | C00916114 | Leading the Future | A16Z CAPITAL MANAGEMENT, LLC | A16Z CAPITAL MANAGEMENT, LLC | company |  |  |  | CA |  | false | 2 | 50000000.00 | 0.00 | 2025-08-22 | 2026-02-11 | https://docquery.fec.gov/dcdev/posted/1939734.fec | https://docquery.fec.gov/dcdev/posted/1939734.fec\|https://docquery.fec.gov/dcdev/posted/1963186.fec |
| C00928374-public-first-action-dc | C00928374 | Jobs and Democracy PAC | Public First Action | Public First Action\|Public First Action Inc | nonprofit | 501(c)(4) | Its own website | https://publicfirstaction.us/ | DC |  | false | 10 | 15398985.04 | 48985.04 | 2026-02-17 | 2026-06-30 | https://docquery.fec.gov/dcdev/posted/2020738.fec | https://docquery.fec.gov/dcdev/posted/2020738.fec\|https://docquery.fec.gov/dcdev/posted/2056808.fec\|https://docquery.fec.gov/dcdev/posted/2056821.fec |
| C00916114-brockman-anna | C00916114 | Leading the Future | BROCKMAN, ANNA | BROCKMAN, ANNA | person |  |  |  |  | INFORMATION REQUESTED PER BEST EFFORTS | false | 1 | 12500000.00 | 0.00 | 2025-09-12 | 2025-09-12 | https://docquery.fec.gov/dcdev/posted/1939734.fec | https://docquery.fec.gov/dcdev/posted/1939734.fec |
| C00916114-brockman-greg | C00916114 | Leading the Future | BROCKMAN, GREG | BROCKMAN, GREG | person |  |  |  |  | OPENAI | false | 1 | 12500000.00 | 0.00 | 2025-09-12 | 2025-09-12 | https://docquery.fec.gov/dcdev/posted/1939734.fec | https://docquery.fec.gov/dcdev/posted/1939734.fec |
| C00928390-public-first-action-dc | C00928390 | Defending Our Values PAC | Public First Action | Public First Action, Inc\|Public First Action | nonprofit | 501(c)(4) | Its own website | https://publicfirstaction.us/ | DC |  | false | 7 | 7935067.63 | 35067.63 | 2025-12-24 | 2026-07-16 | https://docquery.fec.gov/dcdev/posted/1942380.fec | https://docquery.fec.gov/dcdev/posted/1942380.fec\|https://docquery.fec.gov/dcdev/posted/2007298.fec\|https://docquery.fec.gov/dcdev/posted/1975047.fec\|https://docquery.fec.gov/dcdev/posted/1997889.fec\|https://docquery.fec.gov/dcdev/posted/2004796.fec |
| C00960328-build-american-ai-wa | C00960328 | Building the Future | Build American AI | BUILD AMERICAN AI | nonprofit | 501(c)(4) | Its own website | https://www.buildamericanai.org/ | WA |  | false | 2 | 4000000.00 | 0.00 | 2026-10-09 | 2026-10-14 | https://docquery.fec.gov/dcdev/posted/2057217.fec | https://docquery.fec.gov/dcdev/posted/2057217.fec |
| C00922229-public-first-action-dc | C00922229 | Abundant Future | Public First Action | Public First Action, Inc. | nonprofit | 501(c)(4) | Its own website | https://publicfirstaction.us/ | DC |  | false | 3 | 3500000.00 | 0.00 | 2026-04-13 | 2026-09-16 | https://docquery.fec.gov/dcdev/posted/2011820.fec | https://docquery.fec.gov/dcdev/posted/2011820.fec\|https://docquery.fec.gov/dcdev/posted/2047581.fec |
| C00949487-guardrails-action-md | C00949487 | Guardrails Alliance | Guardrails Action, Inc. | Guardrails Action, Inc. | nonprofit | 501(c)(4) | Its own website | https://guardrailsaction.org/ | MD |  | false | 6 | 2885075.20 | 35075.20 | 2026-06-30 | 2026-10-21 | https://docquery.fec.gov/dcdev/posted/1993865.fec | https://docquery.fec.gov/dcdev/posted/1993865.fec\|https://docquery.fec.gov/dcdev/posted/2023499.fec\|https://docquery.fec.gov/dcdev/posted/2034917.fec\|https://docquery.fec.gov/dcdev/posted/2054475.fec |
| C00562777-public-first-action-dc | C00562777 | Latino Victory Fund | Public First Action | Public First Action | nonprofit | 501(c)(4) | Its own website | https://publicfirstaction.us/ | DC |  | false | 2 | 2000000.00 | 0.00 | 2026-06-04 | 2026-06-12 | https://docquery.fec.gov/dcdev/posted/2000860.fec | https://docquery.fec.gov/dcdev/posted/2000860.fec |
| C00930503-amodei-dario-ca | C00930503 | Public First | Amodei, Dario | Amodei, Dario | person |  |  |  | CA | Anthropic PBC | true | 1 | 1000000.00 | 0.00 | 2026-05-04 | 2026-05-04 | https://docquery.fec.gov/dcdev/posted/2020830.fec | https://docquery.fec.gov/dcdev/posted/2020830.fec |
| C00930503-public-first-action-dc | C00930503 | Public First | Public First Action | Public First Action Inc. | nonprofit | 501(c)(4) | Its own website | https://publicfirstaction.us/ | DC |  | false | 1 | 1000000.00 | 0.00 | 2026-02-24 | 2026-02-24 | https://docquery.fec.gov/dcdev/posted/2020829.fec | https://docquery.fec.gov/dcdev/posted/2020829.fec |
| C00930503-lofgren-peter-ca | C00930503 | Public First | Lofgren, Peter | Lofgren, Peter | person |  |  |  | CA | Anthropic PBC | true | 1 | 999900.00 | 0.00 | 2026-06-08 | 2026-06-08 | https://docquery.fec.gov/dcdev/posted/2020830.fec | https://docquery.fec.gov/dcdev/posted/2020830.fec |
| C00562777-opportunity-forward-alliance-dc | C00562777 | Latino Victory Fund | Opportunity Forward Alliance | Opportunity Forward Alliance | other organization |  |  |  | DC |  | false | 1 | 500000.00 | 0.00 | 2026-05-07 | 2026-05-07 | https://docquery.fec.gov/dcdev/posted/1986051.fec | https://docquery.fec.gov/dcdev/posted/1986051.fec |
| C00922229-smart-justice-california-action-fund-ca | C00922229 | Abundant Future | Smart Justice California Action Fund | Smart Justice California Action Fund\|Smart Justice California Action Fund (FPPC ID# 1423131) | committee |  |  |  | CA |  | false | 2 | 500000.00 | 0.00 | 2026-02-17 | 2026-09-11 | https://docquery.fec.gov/dcdev/posted/1962725.fec | https://docquery.fec.gov/dcdev/posted/1962725.fec\|https://docquery.fec.gov/dcdev/posted/2047581.fec |
| C00923417-conway-ronald-ca | C00923417 | Think Big | Conway, Ronald | Conway, Ronald | person |  |  |  | CA | SV Angel | false | 1 | 500000.00 | 0.00 | 2025-10-21 | 2025-10-21 | https://docquery.fec.gov/dcdev/posted/1939862.fec | https://docquery.fec.gov/dcdev/posted/1939862.fec |
| C00930503-cohen-michael-ca | C00930503 | Public First | Cohen, Michael | Cohen, Michael | person |  |  |  | CA | University of California | false | 1 | 500000.00 | 0.00 | 2026-01-08 | 2026-01-08 | https://docquery.fec.gov/dcdev/posted/2020829.fec | https://docquery.fec.gov/dcdev/posted/2020829.fec |
| C00930503-kravec-shauna-ca | C00930503 | Public First | Kravec, Shauna | Kravec, Shauna | person |  |  |  | CA | Anthropic PBC | true | 1 | 500000.00 | 0.00 | 2026-06-11 | 2026-06-11 | https://docquery.fec.gov/dcdev/posted/2020830.fec | https://docquery.fec.gov/dcdev/posted/2020830.fec |
| C00930503-leike-jan-ca | C00930503 | Public First | Leike, Jan | Leike, Jan | person |  |  |  | CA | Anthropic PBC | true | 1 | 400000.00 | 0.00 | 2026-06-08 | 2026-06-08 | https://docquery.fec.gov/dcdev/posted/2020830.fec | https://docquery.fec.gov/dcdev/posted/2020830.fec |
| C00949487-way-to-win-action-fund-dc | C00949487 | Guardrails Alliance | Way To Win Action Fund, Inc. | Way To Win Action Fund, Inc. | nonprofit | 501(c)(4) | IRS list of exempt organizations | https://www.irs.gov/pub/irs-soi/eo2.csv | DC |  | false | 2 | 250000.02 | 0.00 | 2026-07-14 | 2026-07-14 | https://docquery.fec.gov/dcdev/posted/2023499.fec | https://docquery.fec.gov/dcdev/posted/2023499.fec |
| C00916692-lonsdale-enterprises-ca | C00916692 | American Mission | LONSDALE ENTERPRISES INC. | LONSDALE ENTERPRISES INC. | company |  |  |  | CA |  | false | 1 | 250000.00 | 0.00 | 2025-10-03 | 2025-10-03 | https://docquery.fec.gov/dcdev/posted/1939888.fec | https://docquery.fec.gov/dcdev/posted/1939888.fec |
