# Lobbying on state AI bills

Table `state-ai-bill-lobbying` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One client that named one state AI measure in one lobbying register.

Note: Count distinct client for a bill and distinct bill_key for a client. Naming a bill is not a side.

- Rows: 9071
- CSV: [state-ai-bill-lobbying.csv](state-ai-bill-lobbying.csv)
- Key: `row_key`
- Shown on the site at: `#/analysis/lobbying-on-state-ai-bills`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| bill_key | state-ai-bills-lobbied | bill_key | 9071 | 0 |
| client | state-ai-bill-clients | client | 7268 | 1803 |
| state | state-ai-bill-registers | state | 9071 | 0 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| row_key | id | Key of the line. |
| bill_key | id | Place, session and number of the bill. Copies of one bill in both chambers share a key. |
| state | string | State or District of Columbia. |
| session | string | Years of the legislature or session. |
| bill | string | Measure numbers named by this client, grouping chamber copies. |
| client | string | Company or group that lobbied, under one name. Spellings were joined. |
| printed_name | string | One spelling as the register prints it. |
| register | string | Kind of report. In California a lobbying firm’s report has a line only for a client whose own reports do not name the bill. |
| first_period | string | First period reported: a quarter, month, day or session, as the register keeps it. In California by the client or its lobbying firm, whichever is earlier. |
| last_period | string | Last period reported, in California by the client or its lobbying firm, whichever is later. California runs through Sept. 30, 2026. |
| periods | integer | Number of periods with the bill in the kind of report named in this line. |
| side | string | What the register prints about the client’s side, in the order of the reports. Blank where the register prints none. |
| address | url | The newest report, or the register’s page or search for the bill. Idaho, Maine, Washington, the District of Columbia and parts of New York have one address for the whole register. On long Iowa lists, click “load all declarations”. |

## Rows

First 20 of 9071 rows. The whole table is the CSV.

| row_key | bill_key | state | session | bill | client | printed_name | register | first_period | last_period | periods | side | address |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| L00001 | ca-20252026-AB1018 | California | 2025–2026 | AB 1018 | American Property Casualty Insurance Association | AMERICAN PROPERTY CASUALTY INSURANCE ASSOCIATION | Employers’ quarterly reports | 2025 Q1 | 2026 Q3 | 7 |  | https://cal-access.sos.ca.gov/PDFGen/pdfgen.prg?filingid=3217121&amendid=0 |
| L00002 | ca-20252026-AB1018 | California | 2025–2026 | AB 1018 | BLOCK, INC. | BLOCK, INC. | Employers’ quarterly reports | 2025 Q1 | 2026 Q3 | 7 |  | https://cal-access.sos.ca.gov/PDFGen/pdfgen.prg?filingid=3225778&amendid=0 |
| L00003 | ca-20252026-AB1018 | California | 2025–2026 | AB 1018 | CALIFORNIA APARTMENT ASSOCIATION | CALIFORNIA APARTMENT ASSOCIATION | Employers’ quarterly reports | 2025 Q1 | 2026 Q3 | 7 |  | https://cal-access.sos.ca.gov/PDFGen/pdfgen.prg?filingid=3225078&amendid=0 |
| L00004 | ca-20252026-AB1018 | California | 2025–2026 | AB 1018 | CALIFORNIA BANKERS ASSOCIATION | CALIFORNIA BANKERS ASSOCIATION | Employers’ quarterly reports | 2025 Q1 | 2026 Q3 | 7 |  | https://cal-access.sos.ca.gov/PDFGen/pdfgen.prg?filingid=3223573&amendid=0 |
| L00005 | ca-20252026-AB1018 | California | 2025–2026 | AB 1018 | California Chamber of Commerce | CALIFORNIA CHAMBER OF COMMERCE | Employers’ quarterly reports | 2025 Q1 | 2026 Q3 | 7 |  | https://cal-access.sos.ca.gov/PDFGen/pdfgen.prg?filingid=3224939&amendid=0 |
| L00006 | ca-20252026-AB1018 | California | 2025–2026 | AB 1018 | CALIFORNIA EMPLOYMENT LAW COUNCIL | CALIFORNIA EMPLOYMENT LAW COUNCIL | Employers’ quarterly reports | 2025 Q1 | 2026 Q3 | 7 |  | https://cal-access.sos.ca.gov/PDFGen/pdfgen.prg?filingid=3222084&amendid=0 |
| L00007 | ca-20252026-AB1018 | California | 2025–2026 | AB 1018 | California Nurses Association | California Nurses Association | Employers’ quarterly reports | 2025 Q1 | 2026 Q3 | 7 |  | https://cal-access.sos.ca.gov/PDFGen/pdfgen.prg?filingid=3227759&amendid=0 |
| L00008 | ca-20252026-AB1018 | California | 2025–2026 | AB 1018 | California School Employees Association | California School Employees Association | Employers’ quarterly reports | 2025 Q1 | 2026 Q3 | 7 |  | https://cal-access.sos.ca.gov/PDFGen/pdfgen.prg?filingid=3229046&amendid=0 |
| L00009 | ca-20252026-AB1018 | California | 2025–2026 | AB 1018 | Centene | CENTENE AND ITS AFFILIATE HEALTH NET | Employers’ quarterly reports | 2025 Q1 | 2026 Q3 | 7 |  | https://cal-access.sos.ca.gov/PDFGen/pdfgen.prg?filingid=3206540&amendid=1 |
| L00010 | ca-20252026-AB1018 | California | 2025–2026 | AB 1018 | CONSUMER REPORTS, INC. | CONSUMER REPORTS, INC | Lobbying firms’ quarterly reports | 2025 Q1 | 2026 Q3 | 7 |  | https://cal-access.sos.ca.gov/PDFGen/pdfgen.prg?filingid=3225510&amendid=0 |
| L00011 | ca-20252026-AB1018 | California | 2025–2026 | AB 1018 | PRA GROUP | PRA GROUP | Employers’ quarterly reports | 2025 Q1 | 2026 Q3 | 7 |  | https://cal-access.sos.ca.gov/PDFGen/pdfgen.prg?filingid=3221671&amendid=0 |
| L00012 | ca-20252026-AB1018 | California | 2025–2026 | AB 1018 | SENTRY INSURANCE COMPANY | SENTRY INSURANCE COMPANY | Lobbying firms’ quarterly reports | 2025 Q1 | 2026 Q3 | 7 |  | https://cal-access.sos.ca.gov/PDFGen/pdfgen.prg?filingid=3228157&amendid=1 |
| L00013 | ca-20252026-AB1018 | California | 2025–2026 | AB 1018 | Smart Justice California, a project of Tides Advocacy | Smart Justice California, a project of Beyond Impact | Employers’ quarterly reports | 2025 Q1 | 2026 Q3 | 7 |  | https://cal-access.sos.ca.gov/PDFGen/pdfgen.prg?filingid=3216271&amendid=0 |
| L00014 | ca-20252026-AB1018 | California | 2025–2026 | AB 1018 | Verizon | VERIZON COMMUNICATIONS, INC. AND ITS AFFILIATES | Employers’ quarterly reports | 2025 Q1 | 2026 Q3 | 7 |  | https://cal-access.sos.ca.gov/PDFGen/pdfgen.prg?filingid=3228629&amendid=0 |
| L00015 | ca-20252026-AB1018 | California | 2025–2026 | AB 1018 | AF GROUP | AF GROUP | Employers’ quarterly reports | 2025 Q1 | 2026 Q3 | 6 |  | https://cal-access.sos.ca.gov/PDFGen/pdfgen.prg?filingid=3228161&amendid=0 |
| L00016 | ca-20252026-AB1018 | California | 2025–2026 | AB 1018 | AMERICA'S PHYSICIAN GROUPS | AMERICA'S PHYSICIAN GROUPS | Employers’ quarterly reports | 2025 Q1 | 2026 Q3 | 6 |  | https://cal-access.sos.ca.gov/PDFGen/pdfgen.prg?filingid=3223395&amendid=0 |
| L00017 | ca-20252026-AB1018 | California | 2025–2026 | AB 1018 | American International Group (AIG) | AMERICAN INTERNATIONAL GROUP | Employers’ quarterly reports | 2025 Q2 | 2026 Q3 | 6 |  | https://cal-access.sos.ca.gov/PDFGen/pdfgen.prg?filingid=3214636&amendid=0 |
| L00018 | ca-20252026-AB1018 | California | 2025–2026 | AB 1018 | Association of California Life & Health Insurance Companies | Association of California Life & Health Insurance Companies | Employers’ quarterly reports | 2025 Q1 | 2026 Q3 | 6 |  | https://cal-access.sos.ca.gov/PDFGen/pdfgen.prg?filingid=3224292&amendid=0 |
| L00019 | ca-20252026-AB1018 | California | 2025–2026 | AB 1018 | BIOCOM CALIFORNIA | BIOCOM CALIFORNIA | Employers’ quarterly reports | 2025 Q1 | 2026 Q3 | 6 |  | https://cal-access.sos.ca.gov/PDFGen/pdfgen.prg?filingid=3222841&amendid=0 |
| L00020 | ca-20252026-AB1018 | California | 2025–2026 | AB 1018 | BSA, the software industry group | BSA THE SOFTWARE ALLIANCE | Employers’ quarterly reports | 2025 Q1 | 2026 Q3 | 6 |  | https://cal-access.sos.ca.gov/PDFGen/pdfgen.prg?filingid=3223117&amendid=0 |
