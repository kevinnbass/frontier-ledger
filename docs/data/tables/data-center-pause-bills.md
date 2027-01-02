# Laws and bills to pause new data centers

Table `data-center-pause-bills` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One proposal: a bill, or the same bill in both chambers.

Note: Filter level for State or Congress before counting. More bills may exist.

- Rows: 32
- CSV: [data-center-pause-bills.csv](data-center-pause-bills.csv)
- Key: `row_id`
- Shown on the site at: `#/analysis/laws-that-pause-data-centers`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| row_id | id | State and first bill number. |
| level | string | State or Congress. |
| state | string | State, or Congress. |
| bills | string | Bill numbers; the same bill in both chambers stands in one row. |
| bill_count | integer | Bills in the row. |
| size_covered | string | Which data centers the pause would cover. |
| what_it_stops | string | What would stop, from the text of the bill. |
| how_long | string | How long the pause would last. |
| sponsor | string | First sponsor in each chamber. |
| sponsor_party | string | Party of the first sponsors. Blank where it was not checked. |
| year_filed | year | Year the bill was filed. |
| result | string | Law, Can move in 2027, Session about to end, Vetoed, Voted down, Ended without passing, or Introduced for bills in Congress. |
| latest_step | string | The last step in words. |
| latest_day | date | Day of the last step the papers show; for bills in Congress the day of introduction. |
| passed_both_chambers | string | Yes where both chambers passed it. |
| source_url | url | Page or text of the bill. |

## Rows

All 32 rows.

| row_id | level | state | bills | bill_count | size_covered | what_it_stops | how_long | sponsor | sponsor_party | year_filed | result | latest_step | latest_day | passed_both_chambers | source_url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| new-york-a11560 | State | New York | A11560 and S10642 | 2 | 20 megawatts or more | State environmental permits for large data centers. Local permits are not named. | One year from Dec. 23, 2026 | Didi Barrett and Kristen Gonzalez | Democrat | 2026 | Law | Signed Dec. 23, 2026, as chapter 595 | 2026-12-23 | Yes | https://assembly.state.ny.us/leg/?default_fld=&leg_video=&bn=A11560&term=2025&Summary=Y&Actions=Y&Memo=Y&Text=Y |
| missouri-sb-73 | State | Missouri | SB 73 | 1 | 10 megawatts or more | All building, including sites already begun | Until Aug. 28, 2030 | Rook |  | 2026 | Can move in 2027 | Filed before the session | 2026-12-01 | No | https://www.senate.mo.gov/BillTracking/Bills/BillInformation?year=2027&billid=464 |
| new-jersey-s-4659 | State | New Jersey | S 4659 and A 5663 | 2 | 25 megawatts or more | Building, and state and local permits. Sites already begun or approved are exempt. | Until 90 days after a state study | Joe Cryan and Chigozie Onyema | Democrat | 2026 | Can move in 2027 | Introduced; the session runs into January 2028 | 2026-10-19 | No | https://pub.njleg.state.nj.us/Bills/2026/S5000/4659_I1.HTM |
| new-jersey-a-5482 | State | New Jersey | A 5482 | 1 | AI data centers above 10 megawatts | Approvals, building and expansion | Six months | Annette Quijano | Democrat | 2026 | Can move in 2027 | Introduced; the session runs into January 2028 | 2026-09-14 | No | https://pub.njleg.state.nj.us/Bills/2026/A5500/5482_I1.HTM |
| south-carolina-h-3255 | State | South Carolina | H 3255 | 1 | 20 megawatts or more | Final approvals to build or expand, as one part of a wider bill | At least 18 months, until state rules are in force | Shannon DeLoach | Democrat | 2026 | Can move in 2027 | Filed before the session | 2026-12-10 | No | https://www.scstatehouse.gov/sess127_2027-2028/bills/3255.htm |
| south-carolina-h-3316 | State | South Carolina | H 3316 | 1 | All sizes | State and local approvals | Until Jan. 1, 2029 | Steven Long | Republican | 2026 | Can move in 2027 | Filed before the session | 2026-12-10 | No | https://www.scstatehouse.gov/sess127_2027-2028/bills/3316.htm |
| south-carolina-h-3688 | State | South Carolina | H 3688 | 1 | Large sites: 25 acres, 5 megawatts and other tests | Approvals of large data centers | Until a law sets statewide standards | Thomas Beach | Republican | 2026 | Can move in 2027 | Filed before the session | 2026-12-17 | No | https://www.scstatehouse.gov/sess127_2027-2028/bills/3688.htm |
| texas-sb-296 | State | Texas | SB 296 and HB 1273 | 2 | 20 megawatts or more, or 50,000 square feet of computing space | Building and expansion | Two years | Roland Gutierrez (Senate bill) | Democrat | 2026 | Can move in 2027 | Filed before the session | 2026-11-20 | No | https://www.texaspolicyresearch.com/bills/90th-legislature-sb-296/ |
| virginia-sb-843 | State | Virginia | SB 843 | 1 | All sizes | State and local approvals | July 1, 2027, to July 1, 2030 | Russet Perry | Democrat | 2026 | Can move in 2027 | Sent to the Senate’s local government committee | 2026-10-09 | No | https://lis.virginia.gov/bill-details/20271/SB843/text/SB843 |
| virginia-sb-850 | State | Virginia | SB 850 | 1 | 20 megawatts or more | State permits and local approvals | July 1, 2027, to July 1, 2028 | Michael Jones | Democrat | 2026 | Can move in 2027 | Sent to the Senate’s commerce and labor committee | 2026-11-02 | No | https://lis.virginia.gov/bill-details/20271/SB850 |
| illinois-hb-5844 | State | Illinois | HB 5844 and SB 4247 | 2 | All sizes | Building and expansion | Until state regulators approve a power price plan for data centers | Laura Faver Dias and Mary Edly-Allen | Democrat | 2026 | Session about to end | In committee; a new legislature starts in January 2027 | 2026-12-02 | No | https://www.ilga.gov/Legislation/BillStatus?DocNum=5844&GAID=18&DocTypeID=HB&SessionID=114 |
| maine-ld-307 | State | Maine | LD 307 | 1 | 20 megawatts or more | State and local applications and approvals | Until Nov. 1, 2027 | Melanie Sachs | Democrat | 2025 | Vetoed | The House voted 72 to 65 to override, short of two-thirds | 2026-04-29 | Yes | https://legislature.maine.gov/legis/bills/display_ps.asp?LD=307&snum=132 |
| new-hampshire-hb-1265 | State | New Hampshire | HB 1265 | 1 | All sizes | The start of building | One year | Peter Schmidt | Democrat | 2026 | Voted down | The House killed it by voice vote | 2026-03-11 | No | https://bills.nhliberty.org/bills/2026/HB1265 |
| south-dakota-sb-232 | State | South Dakota | SB 232 | 1 | 50 megawatts or more | Building and approvals | Through June 30, 2027 | Taffy Howard | Republican | 2026 | Voted down | A committee refused it, 3 to 5, and shelved it | 2026-02-18 | No | https://sdlegislature.gov/Session/Bill/27269 |
| south-dakota-hb-1301 | State | South Dakota | HB 1301 | 1 | 20 megawatts or more | Building and approvals, as one part of a wider bill | Through June 30, 2027 | Erin Healy | Democrat | 2026 | Voted down | A committee killed it, 10 to 2 | 2026-02-18 | No | https://sdlegislature.gov/Session/Bill/27287 |
| delaware-sb-353 | State | Delaware | SB 353 | 1 | 100 megawatts or more | State and local approvals | Through Jan. 31, 2027 | Eric Buckson | Republican | 2026 | Ended without passing | Stayed in committee | 2026-06-30 | No | https://legis.delaware.gov/BillDetail/143681 |
| georgia-hb-1012 | State | Georgia | HB 1012 | 1 | All sizes | Local permits | Until March 1, 2027 | Ruwa Romman | Democrat | 2026 | Ended without passing | No floor vote | 2026-01-28 | No | https://www.legis.ga.gov/api/legislation/document/20252026/240070 |
| georgia-hb-1059 | State | Georgia | HB 1059 | 1 | All sizes | Local permits | July 1, 2026, to Dec. 31, 2028 | Derrick Jackson | Democrat | 2026 | Ended without passing | No floor vote | 2026-02-02 | No | https://www.legis.ga.gov/api/legislation/document/20252026/240599 |
| maryland-hb-120 | State | Maryland | HB 120 | 1 | All sizes | Building and approvals | Until a law on power for data centers passes | Mark Fisher | Republican | 2026 | Ended without passing | Had a hearing | 2026-02-03 | No | https://mgaleg.maryland.gov/mgawebsite/Legislation/Details/hb0120?ys=2026RS |
| michigan-hb-5594 | State | Michigan | HB 5594 and SB 1018 | 2 | All sizes | State and local approvals, and the start of operation | Until April 1, 2027 | Jennifer Wortz and Jim Runestad | Republican | 2026 | Ended without passing | Stayed in committee; the session ended Dec. 31, 2026 | 2026-06-04 | No | https://www.legislature.mi.gov/Bills/Bill?ObjectName=2026-HB-5594 |
| minnesota-hf-4888 | State | Minnesota | HF 4888 and SF 4298 | 2 | All sizes | State and local permits | Until a year after a state report | Leigh Finke and Jen McEwen | Democrat | 2026 | Ended without passing | Stayed in committee | 2026-05-05 | No | https://www.revisor.mn.gov/bills/94/2026/0/HF/4888/ |
| new-york-a10141 | State | New York | A10141 and S9144 | 2 | 20 megawatts or more | State and local permits | At least three years and 90 days | Anna Kelles and Liz Krueger | Democrat | 2026 | Ended without passing | Stayed in committee; the session ended Dec. 31, 2026 | 2026-05-12 | No | https://assembly.state.ny.us/leg/?default_fld=&leg_video=&bn=A10141&term=2025&Summary=Y&Actions=Y&Memo=Y&Text=Y |
| oklahoma-sb-1488 | State | Oklahoma | SB 1488 | 1 | 100 megawatts or more | Building and approvals | Until Nov. 1, 2029 | Kendal Sacchieri | Republican | 2026 | Ended without passing | Stayed in committee | 2026-04-14 | No | http://www.oklegislature.gov/BillInfo.aspx?Bill=SB1488&Session=2600 |
| pennsylvania-sb-1359 | State | Pennsylvania | SB 1359 | 1 | 20 megawatts or more; 1 megawatt in the areas of small utilities | Building and approvals | Three years | Katie Muth | Democrat | 2026 | Ended without passing | Stayed in committee | 2026-06-04 | No | https://www.palegis.us/legislation/bills/2025/sb1359 |
| south-carolina-h-5286 | State | South Carolina | H 5286 | 1 | 1 megawatt or more | State and local approvals | Until Jan. 1, 2028 | Steven Long | Republican | 2026 | Ended without passing | Stayed in committee | 2026-03-31 | No | https://www.scstatehouse.gov/sess126_2025-2026/bills/5286.htm |
| south-carolina-h-5526 | State | South Carolina | H 5526 | 1 | 5 megawatts or more | Approvals | Until the legislature sets rules | J.L. Johnson |  | 2026 | Ended without passing | Stayed in committee | 2026-04-14 | No | https://www.scstatehouse.gov/sess126_2025-2026/bills/5526.htm |
| vermont-s205 | State | Vermont | S.205 | 1 | AI data centers | Siting, building and operation | Until July 1, 2030 | Becca White | Democrat | 2026 | Ended without passing | Discussed in committee | 2026-02-18 | No | https://legislature.vermont.gov/bill/status/2026/S.205 |
| virginia-hb-1515 | State | Virginia | HB 1515 | 1 | All sizes | Final local approvals | Until waiting power connections are filled, or July 1, 2028 | Irene Shin | Democrat | 2026 | Ended without passing | Carried over in February, then left in committee | 2026-11-17 | No | https://lis.virginia.gov/bill-details/20271/HB1515 |
| wisconsin-ab-1099 | State | Wisconsin | AB 1099 and SB 1061 | 2 | 100 megawatts, 5,000 servers or 10,000 square feet | The start of operation | Until 14 protections are law | Darrin Madison and Chris Larson | Democrat | 2026 | Ended without passing | Failed when the session closed | 2026-03-23 | No | https://docs.legis.wisconsin.gov/2025/proposals/reg/asm/bill/ab1099 |
| congress-s-4214 | Congress | Congress | S. 4214 | 1 | AI data centers | Building | Until Congress passes protections | Bernie Sanders | Independent | 2026 | Introduced | Introduced | 2026-03-25 | No | https://www.congress.gov/bill/119th-congress/senate-bill/4214 |
| congress-hr-9442 | Congress | Congress | H.R. 9442 | 1 | AI data centers | Building | Until Congress passes protections | Alexandria Ocasio-Cortez | Democrat | 2026 | Introduced | Introduced | 2026-06-24 | No | https://www.congress.gov/bill/119th-congress/house-bill/9442 |
| congress-s-5889 | Congress | Congress | S. 5889 | 1 | AI data centers | Building and upgrades, with exceptions | One year | Josh Hawley | Republican | 2026 | Introduced | Introduced | 2026-12-09 | No | https://www.congress.gov/bill/119th-congress/senate-bill/5889 |
