# Five employers by member

Table `employer-comparison` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One member of the November roster, with the positive balance (or zero) of gifts by employees and by associated PACs of five employers from January 2025, under the comparison's own rules.

Note: The employer comparison has its own period and counting rules. It does not replace the main contribution ledger.

- Rows: 533
- CSV: [employer-comparison.csv](employer-comparison.csv)
- Key: `bioguide`
- Shown on the site at: no page of its own (a study table used inside analysis pages)
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| bioguide | members | bioguide | 533 | 0 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| bioguide | id | The member's Bioguide ID, the identifier Congress assigns to each member. |
| member_key | id | The site's short key for the member, used in the address of the member's page (#/member/<key>). |
| member | string | The member's name as the site shows it. |
| state | string | Two-letter postal code of the state the member represents. |
| seat | string | The member's seat on the November 26, 2026 roster: state and district for representatives (AL-04), state and Senate class for senators (CA-S3). |
| chamber | string | The chamber the member sits in: House or Senate. |
| party | string | The member's party letter: D, R or I. |
| anthropic_employee_usd | usd | Positive balance of gifts from Anthropic employees to the member, from January 2025, under the five-employer rules. |
| google_employee_usd | usd | Positive balance of gifts from Google employees to the member, from January 2025, under the five-employer rules. |
| microsoft_employee_usd | usd | Positive balance of gifts from Microsoft employees to the member, from January 2025, under the five-employer rules. |
| goldman_sachs_employee_usd | usd | Positive balance of gifts from Goldman Sachs employees to the member, from January 2025, under the five-employer rules. |
| amazon_employee_usd | usd | Positive balance of gifts from Amazon employees to the member, from January 2025, under the five-employer rules. |
| anthropic_pac_usd | usd | Positive balance from PACs associated with Anthropic to the member, under the five-employer rules. |
| google_pac_usd | usd | Positive balance from PACs associated with Google to the member, under the five-employer rules. |
| microsoft_pac_usd | usd | Positive balance from PACs associated with Microsoft to the member, under the five-employer rules. |
| goldman_sachs_pac_usd | usd | Positive balance from PACs associated with Goldman Sachs to the member, under the five-employer rules. |
| amazon_pac_usd | usd | Positive balance from PACs associated with Amazon to the member, under the five-employer rules. |

## Rows

All 533 rows.

| bioguide | member_key | member | state | seat | chamber | party | anthropic_employee_usd | google_employee_usd | microsoft_employee_usd | goldman_sachs_employee_usd | amazon_employee_usd | anthropic_pac_usd | google_pac_usd | microsoft_pac_usd | goldman_sachs_pac_usd | amazon_pac_usd |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| A000055 | aderholt | Robert B. Aderholt | AL | AL-04 | House | R | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| A000148 | auchincloss | Jake Auchincloss | MA | MA-04 | House | D | 46250.00 | 11017.65 | 25.00 | 1000.00 | 100.00 | 0.00 | 3000.00 | 0.00 | 0.00 | 1000.00 |
| A000369 | amodei | Mark E. Amodei | NV | NV-02 | House | R | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 1000.00 |
| A000370 | adams | Alma S. Adams | NC | NC-12 | House | D | 0.00 | 0.00 | 25.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 2000.00 | 0.00 |
| A000371 | aguilar | Pete Aguilar | CA | CA-33 | House | D | 30000.00 | 3564.50 | 11057.00 | 250.00 | 57.00 | 3500.00 | 20000.00 | 5000.00 | 5000.00 | 10000.00 |
| A000372 | allen | Rick W. Allen | GA | GA-12 | House | R | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| A000375 | arrington | Jodey C. Arrington | TX | TX-19 | House | R | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 1000.00 | 0.00 |
| A000379 | alford | Mark Alford | MO | MO-04 | House | R | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 8000.00 | 0.00 | 0.00 |
| A000380 | amo | Gabe Amo | RI | RI-01 | House | D | 29250.00 | 1320.00 | 1750.00 | 0.00 | 0.00 | 3500.00 | 4000.00 | 6500.00 | 2000.00 | 9000.00 |
| A000381 | ansari | Yassamin Ansari | AZ | AZ-03 | House | D | 24500.00 | 4204.17 | 347.50 | 0.00 | 1125.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| A000382 | alsobrooks | Angela D. Alsobrooks | MD | MD-S1 | Senate | D | 36000.00 | 126.25 | 143.75 | 0.00 | 245.00 | 0.00 | 5000.00 | 0.00 | 10000.00 | 10000.00 |
| A000383 | armstrong | Alan Armstrong | OK | OK-S2 | Senate | R | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| B000490 | bishop | Sanford D. Bishop, Jr. | GA | GA-02 | House | D | 0.00 | 0.00 | 2000.00 | 0.00 | 0.00 | 0.00 | 0.00 | 2500.00 | 2000.00 | 0.00 |
| B000668 | bentz | Cliff Bentz | OR | OR-02 | House | R | 0.00 | 3500.00 | 0.00 | 0.00 | 0.00 | 0.00 | 5000.00 | 0.00 | 0.00 | 2000.00 |
| B000740 | bice | Stephanie I. Bice | OK | OK-05 | House | R | 0.00 | 0.00 | 0.00 | 0.00 | 2500.00 | 0.00 | 4000.00 | 1000.00 | 0.00 | 10000.00 |
| B000825 | boebert | Lauren Boebert | CO | CO-04 | House | R | 0.00 | 0.00 | 0.00 | 0.00 | 256.06 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| B001230 | baldwin | Tammy Baldwin | WI | WI-S1 | Senate | D | 7500.00 | 409.21 | 393.75 | 0.00 | 235.00 | 0.00 | 0.00 | 10000.00 | 0.00 | 7500.00 |
| B001236 | boozman | John Boozman | AR | AR-S3 | Senate | R | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 3500.00 | 8500.00 | 5000.00 | 7500.00 |
| B001243 | blackburn | Marsha Blackburn | TN | TN-S1 | Senate | R | 0.00 | 0.00 | 0.00 | 0.00 | 1513.86 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| B001257 | bilirakis | Gus M. Bilirakis | FL | FL-12 | House | R | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 3500.00 | 0.00 | 0.00 | 0.00 | 2000.00 |
| B001260 | buchanan | Vern Buchanan | FL | FL-16 | House | R | 0.00 | 0.00 | 3500.00 | 0.00 | 0.00 | 0.00 | 0.00 | 5000.00 | 0.00 | 0.00 |
| B001261 | barrasso | John Barrasso | WY | WY-S1 | Senate | R | 64500.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 1500.00 | 10000.00 | 2500.00 | 10000.00 |
| B001267 | bennet | Michael F. Bennet | CO | CO-S3 | Senate | D | 0.00 | 3510.00 | 150.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| B001277 | blumenthal | Richard Blumenthal | CT | CT-S3 | Senate | D | 107000.00 | 6150.00 | 25.00 | 1000.00 | 10.00 | 3500.00 | 0.00 | 5000.00 | 0.00 | 0.00 |
| B001278 | bonamici | Suzanne Bonamici | OR | OR-01 | House | D | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 3000.00 | 1000.00 | 0.00 | 2000.00 |
| B001281 | beatty | Joyce Beatty | OH | OH-03 | House | D | 0.00 | 50.00 | 25.00 | 1750.00 | 0.00 | 0.00 | 2000.00 | 0.00 | 10000.00 | 2000.00 |
| B001282 | barr | Andy Barr | KY | KY-06 | House | R | 0.00 | 500.00 | 0.00 | 11778.56 | 567.74 | 0.00 | 0.00 | 5000.00 | 10000.00 | 5000.00 |
| B001285 | brownley | Julia Brownley | CA | CA-26 | House | D | 0.00 | 365.00 | 80.00 | 0.00 | 225.00 | 0.00 | 0.00 | 0.00 | 0.00 | 1000.00 |
| B001287 | bera | Ami Bera | CA | CA-06 | House | D | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 1500.00 | 4000.00 | 0.00 | 0.00 | 1000.00 |
| B001288 | booker | Cory A. Booker | NJ | NJ-S2 | Senate | D | 48050.00 | 38923.61 | 16649.42 | 8697.50 | 13241.05 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| B001291 | babin | Brian Babin | TX | TX-36 | House | R | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 2500.00 | 0.00 | 3500.00 |
| B001292 | beyer | Donald S. Beyer, Jr. | VA | VA-08 | House | D | 45000.00 | 2000.00 | 0.00 | 0.00 | 0.00 | 0.00 | 2000.00 | 1000.00 | 0.00 | 9000.00 |
| B001295 | bost | Mike Bost | IL | IL-12 | House | R | 0.00 | 0.00 | 0.00 | 500.00 | 0.00 | 0.00 | 0.00 | 2500.00 | 0.00 | 1000.00 |
| B001296 | boyle | Brendan F. Boyle | PA | PA-02 | House | D | 0.00 | 17.65 | 0.00 | 0.00 | 0.00 | 0.00 | 5000.00 | 0.00 | 0.00 | 0.00 |
| B001298 | bacon | Don Bacon | NE | NE-02 | House | R | 0.00 | 0.00 | 0.00 | 0.00 | 1.57 | 0.00 | 2000.00 | 0.00 | 0.00 | 1000.00 |
| B001299 | banks | Jim Banks | IN | IN-S1 | Senate | R | 10500.00 | 0.00 | 0.95 | 2500.00 | 758.01 | 2500.00 | 0.00 | 8000.00 | 9000.00 | 3500.00 |
| B001300 | barragan | Nanette Diaz Barragán | CA | CA-44 | House | D | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 5000.00 | 2500.00 | 1000.00 | 1000.00 |
| B001301 | bergman | Jack Bergman | MI | MI-01 | House | R | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 2500.00 | 0.00 | 2500.00 |
| B001302 | biggs | Andy Biggs | AZ | AZ-05 | House | R | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| B001303 | bluntrochester | Lisa Blunt Rochester | DE | DE-S1 | Senate | D | 5000.00 | 1633.36 | 10.00 | 0.00 | 10.00 | 0.00 | 5000.00 | 7500.00 | 5000.00 | 10000.00 |
| B001305 | budd | Ted Budd | NC | NC-S3 | Senate | R | 86000.00 | 23287.12 | 0.00 | 2600.00 | 22.98 | 2500.00 | 5000.00 | 10000.00 | 5000.00 | 7500.00 |
| B001306 | balderson | Troy Balderson | OH | OH-12 | House | R | 30000.00 | 3500.00 | 0.00 | 0.00 | 0.00 | 3500.00 | 7500.00 | 5000.00 | 0.00 | 10000.00 |
| B001307 | baird | James R. Baird | IN | IN-04 | House | R | 0.00 | 47.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| B001309 | burchett | Tim Burchett | TN | TN-02 | House | R | 0.00 | 104.10 | 337.78 | 0.00 | 569.26 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| B001313 | brown | Shontel M. Brown | OH | OH-11 | House | D | 0.00 | 0.00 | 8.00 | 0.00 | 0.00 | 0.00 | 1000.00 | 1000.00 | 5000.00 | 0.00 |
| B001314 | bean | Aaron Bean | FL | FL-04 | House | R | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 1000.00 | 0.00 | 3000.00 |
| B001315 | budzinski | Nikki Budzinski | IL | IL-13 | House | D | 0.00 | 6100.00 | 35.00 | 500.00 | 25.00 | 0.00 | 4000.00 | 2500.00 | 3000.00 | 0.00 |
| B001316 | burlison | Eric Burlison | MO | MO-07 | House | R | 0.00 | 0.00 | 0.00 | 0.00 | 46.67 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| B001317 | brecheen | Josh Brecheen | OK | OK-02 | House | R | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 2500.00 | 0.00 | 0.00 |
| B001318 | balint | Becca Balint | VT | VT-00 | House | D | 20500.00 | 125.00 | 19.70 | 0.00 | 0.00 | 0.00 | 1000.00 | 0.00 | 0.00 | 0.00 |
| B001319 | britt | Katie Boyd Britt | AL | AL-S3 | Senate | R | 69500.00 | 6.71 | 5052.05 | 0.00 | 208.02 | 3500.00 | 0.00 | 5000.00 | 14000.00 | 10000.00 |
| B001321 | barrett | Tom Barrett | MI | MI-07 | House | R | 50000.00 | 0.00 | 10.00 | 1350.00 | 1.93 | 2500.00 | 6000.00 | 5000.00 | 0.00 | 1000.00 |
| B001322 | baumgartner | Michael Baumgartner | WA | WA-05 | House | R | 0.00 | 0.00 | 7250.00 | 0.00 | 1042.46 | 1500.00 | 0.00 | 5000.00 | 0.00 | 2000.00 |
| B001323 | begich | Nicholas J. Begich III | AK | AK-00 | House | R | 0.00 | 0.00 | 10.95 | 0.00 | 494.57 | 0.00 | 6000.00 | 5000.00 | 0.00 | 1000.00 |
| B001324 | bell | Wesley Bell | MO | MO-01 | House | D | 0.00 | 0.00 | 0.00 | 4500.00 | 2315.00 | 0.00 | 0.00 | 1000.00 | 0.00 | 0.00 |
| B001325 | biggs-sc | Sheri Biggs | SC | SC-03 | House | R | 0.00 | 0.00 | 0.00 | 0.00 | 0.48 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| B001326 | bynum | Janelle S. Bynum | OR | OR-05 | House | D | 3500.00 | 3895.58 | 4947.39 | 80.50 | 1763.64 | 0.00 | 2000.00 | 1000.00 | 6500.00 | 4000.00 |
| B001327 | bresnahan | Robert P. Bresnahan, Jr. | PA | PA-08 | House | R | 0.00 | 1.67 | 19.22 | 0.00 | 1015.44 | 0.00 | 6000.00 | 5500.00 | 0.00 | 0.00 |
| B001328 | blair | Everton Blair Jr. | GA | GA-13 | House | D | 0.00 | 4925.00 | 4045.00 | 0.00 | 5114.33 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| C000059 | calvert | Ken Calvert | CA | CA-41 | House | R | 0.00 | 0.00 | 10.00 | 0.00 | 1551.70 | 0.00 | 4000.00 | 0.00 | 0.00 | 5000.00 |
| C000127 | cantwell | Maria Cantwell | WA | WA-S1 | Senate | D | 0.00 | 784.00 | 4355.00 | 0.00 | 799.50 | 3500.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| C000537 | clyburn | James E. Clyburn | SC | SC-06 | House | D | 17500.00 | 250.00 | 11035.00 | 500.00 | 2505.00 | 0.00 | 9384.32 | 20000.00 | 2500.00 | 10500.00 |
| C000880 | crapo | Mike Crapo | ID | ID-S3 | Senate | R | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 5000.00 | 0.00 | 0.00 | 3000.00 |
| C001035 | collins | Susan M. Collins | ME | ME-S2 | Senate | R | 0.00 | 1152.00 | 13052.05 | 21500.00 | 3031.92 | 0.00 | 5000.00 | 15000.00 | 5000.00 | 7500.00 |
| C001039 | cammack | Kat Cammack | FL | FL-03 | House | R | 0.00 | 1000.00 | 0.00 | 0.00 | 44.65 | 0.00 | 0.00 | 0.00 | 0.00 | 2000.00 |
| C001047 | capito | Shelley Moore Capito | WV | WV-S2 | Senate | R | 104000.00 | 5500.00 | 4500.00 | 0.00 | 20261.80 | 3500.00 | 10000.00 | 5500.00 | 7500.00 | 10000.00 |
| C001051 | carter-tx | John R. Carter | TX | TX-31 | House | R | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| C001053 | cole | Tom Cole | OK | OK-04 | House | R | 0.00 | 0.00 | 0.00 | 3400.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| C001055 | case | Ed Case | HI | HI-01 | House | D | 0.00 | 305.00 | 0.00 | 0.00 | 0.00 | 0.00 | 2000.00 | 0.00 | 0.00 | 3000.00 |
| C001056 | cornyn | John Cornyn | TX | TX-S2 | Senate | R | 7000.00 | 3000.00 | 11500.00 | 7000.00 | 4.00 | 0.00 | 17500.00 | 5000.00 | 1000.00 | 0.00 |
| C001059 | costa | Jim Costa | CA | CA-21 | House | D | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 3000.00 |
| C001061 | cleaver | Emanuel Cleaver | MO | MO-05 | House | D | 3500.00 | 0.00 | 1001.00 | 0.00 | 0.00 | 0.00 | 2000.00 | 0.00 | 5000.00 | 0.00 |
| C001063 | cuellar | Henry Cuellar | TX | TX-28 | House | D | 44500.00 | 1000.00 | 3502.79 | 76.92 | 1016.00 | 2500.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| C001066 | castor | Kathy Castor | FL | FL-14 | House | D | 16303.42 | 16285.00 | 6111.02 | 76.93 | 613.46 | 0.00 | 10000.00 | 6500.00 | 0.00 | 0.00 |
| C001067 | clarke | Yvette D. Clarke | NY | NY-09 | House | D | 14000.00 | 2750.00 | 2025.00 | 0.00 | 0.00 | 0.00 | 10000.00 | 6500.00 | 0.00 | 4000.00 |
| C001068 | cohen | Steve Cohen | TN | TN-09 | House | D | 0.00 | 0.00 | 0.00 | 0.00 | 25.00 | 0.00 | 2000.00 | 1000.00 | 0.00 | 1000.00 |
| C001069 | courtney | Joe Courtney | CT | CT-02 | House | D | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| C001072 | carson | André Carson | IN | IN-07 | House | D | 0.00 | 285.00 | 264.70 | 0.00 | 27.50 | 0.00 | 1000.00 | 0.00 | 1000.00 | 0.00 |
| C001075 | cassidy | Bill Cassidy | LA | LA-S2 | Senate | R | 3500.00 | 0.50 | 1500.00 | 774.30 | 15.00 | 0.00 | 0.00 | 0.00 | 0.00 | 2500.00 |
| C001080 | chu | Judy Chu | CA | CA-28 | House | D | 0.00 | 135.00 | 50.00 | 0.00 | 0.00 | 0.00 | 2000.00 | 0.00 | 1000.00 | 1000.00 |
| C001087 | crawford | Eric A. "Rick" Crawford | AR | AR-01 | House | R | 45500.00 | 0.00 | 0.00 | 0.00 | 0.00 | 1000.00 | 0.00 | 0.00 | 0.00 | 1000.00 |
| C001088 | coons | Christopher A. Coons | DE | DE-S2 | Senate | D | 33000.00 | 8510.00 | 1000.00 | 4500.00 | 24353.59 | 2500.00 | 15500.00 | 15000.00 | 5000.00 | 10000.00 |
| C001091 | castro | Joaquin Castro | TX | TX-20 | House | D | 0.00 | 10.00 | 0.00 | 0.00 | 250.00 | 0.00 | 0.00 | 1000.00 | 0.00 | 0.00 |
| C001095 | cotton | Tom Cotton | AR | AR-S2 | Senate | R | 106000.00 | 5700.00 | 10000.00 | 107600.00 | 25.21 | 2500.00 | 20000.00 | 10000.00 | 7500.00 | 10000.00 |
| C001096 | cramer | Kevin Cramer | ND | ND-S1 | Senate | R | 57000.00 | 0.00 | 0.00 | 0.00 | 112.56 | 1000.00 | 0.00 | 7500.00 | 4000.00 | 2500.00 |
| C001098 | cruz | Ted Cruz | TX | TX-S1 | Senate | R | 12000.00 | 4124.29 | 0.00 | 0.00 | 2522.96 | 0.00 | 5000.00 | 5000.00 | 0.00 | 10000.00 |
| C001101 | clark | Katherine M. Clark | MA | MA-05 | House | D | 42500.00 | 6560.00 | 27716.00 | 2500.00 | 39.00 | 0.00 | 20000.00 | 15000.00 | 10000.00 | 13000.00 |
| C001103 | carter-ga | Earl L. "Buddy" Carter | GA | GA-01 | House | R | 0.00 | 0.00 | 0.00 | 0.00 | 68.12 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| C001108 | comer | James Comer | KY | KY-01 | House | R | 0.00 | 0.00 | 6600.00 | 0.00 | 5.00 | 0.00 | 2500.00 | 2500.00 | 0.00 | 10000.00 |
| C001110 | correa | J. Luis Correa | CA | CA-46 | House | D | 250.00 | 3500.00 | 0.00 | 0.00 | 0.00 | 0.00 | 7500.00 | 1500.00 | 0.00 | 1000.00 |
| C001112 | carbajal | Salud O. Carbajal | CA | CA-24 | House | D | 0.00 | 100.00 | 0.00 | 0.00 | 0.00 | 0.00 | 6500.00 | 1000.00 | 0.00 | 3500.00 |
| C001113 | masto | Catherine Cortez Masto | NV | NV-S3 | Senate | D | 10000.00 | 674.36 | 517.50 | 0.00 | 101.00 | 0.00 | 10000.00 | 10000.00 | 2500.00 | 12500.00 |
| C001114 | curtis | John R. Curtis | UT | UT-S1 | Senate | R | 0.00 | 1000.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 5000.00 | 2500.00 | 5500.00 |
| C001115 | cloud | Michael Cloud | TX | TX-27 | House | R | 0.00 | 0.00 | 0.00 | 0.00 | 68.26 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| C001116 | clyde | Andrew S. Clyde | GA | GA-09 | House | R | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| C001117 | casten | Sean Casten | IL | IL-06 | House | D | 0.00 | 23.00 | 0.00 | 0.00 | 15.00 | 0.00 | 2500.00 | 0.00 | 2500.00 | 1000.00 |
| C001118 | cline | Ben Cline | VA | VA-06 | House | R | 37500.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 4000.00 | 0.00 | 2500.00 | 7000.00 |
| C001119 | craig | Angie Craig | MN | MN-02 | House | D | 32500.00 | 11033.58 | 2249.00 | 7000.00 | 4066.00 | 0.00 | 0.00 | 0.00 | 5000.00 | 0.00 |
| C001120 | crenshaw | Dan Crenshaw | TX | TX-02 | House | R | 3500.00 | 70.00 | 325.69 | 1875.00 | 483.55 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| C001121 | crow | Jason Crow | CO | CO-06 | House | D | 0.00 | 7216.00 | 805.00 | 0.00 | 402.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| C001123 | cisneros | Gilbert Ray Cisneros, Jr. | CA | CA-31 | House | D | 0.00 | 4.00 | 15.00 | 0.00 | 0.00 | 0.00 | 2000.00 | 0.00 | 0.00 | 2000.00 |
| C001125 | carter | Troy A. Carter | LA | LA-02 | House | D | 44500.00 | 0.00 | 0.00 | 0.00 | 500.00 | 2500.00 | 4500.00 | 5000.00 | 3000.00 | 5000.00 |
| C001126 | carey | Mike Carey | OH | OH-15 | House | R | 0.00 | 2000.00 | 0.00 | 0.00 | 0.00 | 0.00 | 8500.00 | 0.00 | 0.00 | 3000.00 |
| C001129 | collins-ga | Mike Collins | GA | GA-10 | House | R | 0.00 | 52.95 | 0.00 | 0.00 | 721.89 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| C001130 | crockett | Jasmine Crockett | TX | TX-30 | House | D | 175.00 | 8859.76 | 9657.76 | 60.00 | 13506.50 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| C001131 | casar | Greg Casar | TX | TX-35 | House | D | 31500.00 | 6614.50 | 14.70 | 100.00 | 1480.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| C001132 | crane | Elijah Crane | AZ | AZ-02 | House | R | 0.00 | 205.50 | 1405.80 | 0.00 | 2050.06 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| C001133 | ciscomani | Juan Ciscomani | AZ | AZ-06 | House | R | 0.00 | 1.67 | 20.22 | 750.00 | 101.21 | 0.00 | 4000.00 | 0.00 | 0.00 | 4000.00 |
| C001136 | conaway | Herbert C. Conaway, Jr. | NJ | NJ-03 | House | D | 0.00 | 500.00 | 0.00 | 0.00 | 2.00 | 1250.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| C001137 | crank | Jeff Crank | CO | CO-05 | House | R | 0.00 | 0.00 | 0.00 | 0.00 | 0.52 | 0.00 | 0.00 | 0.00 | 0.00 | 1000.00 |
| D000032 | donalds | Byron Donalds | FL | FL-19 | House | R | 0.00 | 0.00 | 0.00 | 0.00 | 121.75 | 0.00 | 5000.00 | 0.00 | 0.00 | 0.00 |
| D000096 | davis-il | Danny K. Davis | IL | IL-07 | House | D | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| D000197 | degette | Diana DeGette | CO | CO-01 | House | D | 12000.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 5000.00 | 0.00 | 0.00 | 1000.00 |
| D000216 | delauro | Rosa L. DeLauro | CT | CT-03 | House | D | 0.00 | 250.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| D000230 | davis | Donald G. Davis | NC | NC-01 | House | D | 11500.00 | 15103.16 | 512.41 | 1000.00 | 2350.46 | 1250.00 | 0.00 | 0.00 | 3000.00 | 2000.00 |
| D000399 | doggett | Lloyd Doggett | TX | TX-37 | House | D | 0.00 | 10.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| D000530 | deluzio | Christopher R. Deluzio | PA | PA-17 | House | D | 5000.00 | 5849.50 | 1236.00 | 0.00 | 740.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| D000563 | durbin | Richard J. Durbin | IL | IL-S2 | Senate | D | 0.00 | 10.00 | 0.00 | 0.00 | 1.00 | 0.00 | -1000.00 | 0.00 | 0.00 | 0.00 |
| D000594 | lacruz | Monica De La Cruz | TX | TX-15 | House | R | 0.00 | 0.00 | 5.00 | 0.00 | 576.17 | 0.00 | 2000.00 | 0.00 | 3000.00 | 0.00 |
| D000600 | diazbalart | Mario Diaz-Balart | FL | FL-26 | House | R | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 5000.00 |
| D000616 | desjarlais | Scott DesJarlais | TN | TN-04 | House | R | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| D000617 | delbene | Suzan K. DelBene | WA | WA-01 | House | D | 30000.00 | 3838.00 | 194476.00 | 50.00 | 61383.50 | 0.00 | 17500.00 | 15000.00 | 2500.00 | 15000.00 |
| D000618 | daines | Steve Daines | MT | MT-S2 | Senate | R | 0.00 | 0.00 | 10.00 | 0.00 | 1341.10 | 0.00 | 6500.00 | -2500.00 | 0.00 | 2500.00 |
| D000622 | duckworth | Tammy Duckworth | IL | IL-S3 | Senate | D | 5000.00 | 975.00 | 420.00 | 0.00 | 642.00 | 0.00 | 0.00 | 10000.00 | 0.00 | 5000.00 |
| D000623 | desaulnier | Mark DeSaulnier | CA | CA-10 | House | D | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| D000624 | dingell | Debbie Dingell | MI | MI-06 | House | D | 34000.00 | 0.00 | 0.00 | 0.00 | 100.00 | 0.00 | 5000.00 | 0.00 | 1000.00 | 0.00 |
| D000626 | davidson | Warren Davidson | OH | OH-08 | House | R | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 2000.00 | 0.00 |
| D000628 | dunn | Neal P. Dunn | FL | FL-02 | House | R | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| D000629 | davids | Sharice Davids | KS | KS-03 | House | D | 0.00 | 25.00 | 443.00 | 0.00 | 913.08 | 0.00 | 1000.00 | 1000.00 | 2000.00 | 6000.00 |
| D000631 | dean | Madeleine Dean | PA | PA-04 | House | D | 20500.00 | 50.00 | 25.00 | 0.00 | 12.00 | 0.00 | 2000.00 | 2000.00 | 2000.00 | 0.00 |
| D000634 | downing | Troy Downing | MT | MT-02 | House | R | 0.00 | 300.00 | 0.00 | 0.00 | 6.49 | 0.00 | 0.00 | 0.00 | 4000.00 | 0.00 |
| D000635 | dexter | Maxine Dexter | OR | OR-03 | House | D | 0.00 | 37.00 | 0.00 | 0.00 | 5.00 | 0.00 | 0.00 | 0.00 | 0.00 | 1000.00 |
| E000071 | ellzey | Jake Ellzey | TX | TX-06 | House | R | 0.00 | 0.00 | 44.65 | 0.00 | 823.55 | 0.00 | 2000.00 | 1000.00 | 0.00 | 2000.00 |
| E000235 | ezell | Mike Ezell | MS | MS-04 | House | R | 0.00 | 0.00 | 0.00 | 0.00 | 250.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| E000246 | edwards | Chuck Edwards | NC | NC-11 | House | R | 0.00 | 0.00 | 0.00 | 0.00 | 20.84 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| E000294 | emmer | Tom Emmer | MN | MN-06 | House | R | 50330.58 | 9510.75 | 12015.00 | 10500.00 | 3029.05 | 3500.00 | 20000.00 | 2500.00 | 6000.00 | 10000.00 |
| E000295 | ernst | Joni Ernst | IA | IA-S2 | Senate | R | 0.00 | 200.00 | 0.00 | 0.00 | 30.45 | 0.00 | 7500.00 | 0.00 | 1000.00 | 2500.00 |
| E000296 | evans | Dwight Evans | PA | PA-03 | House | D | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| E000297 | espaillat | Adriano Espaillat | NY | NY-13 | House | D | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 4000.00 | 3000.00 | 0.00 | 4000.00 |
| E000298 | estes | Ron Estes | KS | KS-04 | House | R | 0.00 | 5500.00 | 0.00 | 0.00 | 0.00 | 0.00 | 15000.00 | 1000.00 | 7500.00 | 5000.00 |
| E000299 | escobar | Veronica Escobar | TX | TX-16 | House | D | 0.00 | 110.00 | 0.00 | 0.00 | 0.00 | 0.00 | 1000.00 | 2500.00 | 0.00 | 0.00 |
| E000300 | evans-co | Gabe Evans | CO | CO-08 | House | R | 0.00 | 501.67 | 45.20 | 0.00 | 91.01 | 0.00 | 6000.00 | 0.00 | 0.00 | 1000.00 |
| E000301 | elfreth | Sarah Elfreth | MD | MD-03 | House | D | 0.00 | 40.00 | 2000.00 | 0.00 | 25.00 | 0.00 | 0.00 | 0.00 | 0.00 | 4000.00 |
| F000110 | fields | Cleo Fields | LA | LA-06 | House | D | 0.00 | 0.00 | 66.00 | 0.00 | 65.00 | 0.00 | 0.00 | 0.00 | 1000.00 | 0.00 |
| F000246 | fallon | Pat Fallon | TX | TX-04 | House | R | 8500.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 4000.00 |
| F000446 | feenstra | Randy Feenstra | IA | IA-04 | House | R | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 5000.00 | 0.00 | 2000.00 | 2000.00 |
| F000450 | foxx | Virginia Foxx | NC | NC-05 | House | R | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 2000.00 |
| F000454 | foster | Bill Foster | IL | IL-11 | House | D | 56500.00 | 200.00 | 0.00 | 35.00 | 0.00 | 0.00 | 1000.00 | 1000.00 | 7500.00 | 1000.00 |
| F000459 | fleischmann | Charles J. "Chuck" Fleischmann | TN | TN-03 | House | R | 3500.00 | 0.00 | 0.00 | 1875.00 | 0.00 | 0.00 | 0.00 | 1000.00 | 0.00 | 2000.00 |
| F000462 | frankel | Lois Frankel | FL | FL-22 | House | D | 0.00 | 2606.00 | 735.00 | 0.00 | 718.00 | 0.00 | 1000.00 | 0.00 | 1000.00 | 1000.00 |
| F000463 | fischer | Deb Fischer | NE | NE-S1 | Senate | R | 60000.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 10000.00 | 10000.00 | 0.00 | 2500.00 |
| F000466 | fitzpatrick | Brian K. Fitzpatrick | PA | PA-01 | House | R | 3500.00 | 3501.67 | 19.22 | 18000.00 | 16.10 | 0.00 | 4000.00 | 10000.00 | 0.00 | 0.00 |
| F000468 | fletcher | Lizzie Fletcher | TX | TX-07 | House | D | 5000.00 | 23.00 | 0.00 | 0.00 | 0.00 | 0.00 | 5000.00 | 0.00 | 0.00 | 1000.00 |
| F000469 | fulcher | Russ Fulcher | ID | ID-01 | House | R | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| F000470 | fischbach | Michelle Fischbach | MN | MN-07 | House | R | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 5500.00 | 0.00 | 0.00 | 0.00 |
| F000471 | fitzgerald | Scott Fitzgerald | WI | WI-05 | House | R | 35280.99 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 10000.00 | 3500.00 | 4000.00 | 10000.00 |
| F000472 | franklin | Scott Franklin | FL | FL-18 | House | R | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 2500.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| F000474 | flood | Mike Flood | NE | NE-01 | House | R | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 8000.00 | 1000.00 |
| F000475 | finstad | Brad Finstad | MN | MN-01 | House | R | 0.00 | 0.00 | 302.05 | 0.00 | 52.77 | 0.00 | 10000.00 | 0.00 | 0.00 | 0.00 |
| F000476 | frost | Maxwell Frost | FL | FL-10 | House | D | 17500.00 | 1335.17 | 795.84 | 0.00 | 1107.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| F000477 | foushee | Valerie P. Foushee | NC | NC-04 | House | D | 22500.00 | 0.00 | 5.00 | 0.00 | 0.00 | 0.00 | 5000.00 | 2500.00 | 0.00 | 0.00 |
| F000478 | fry | Russell Fry | SC | SC-07 | House | R | 35000.00 | 0.00 | 0.00 | 0.00 | 5541.60 | 2500.00 | 2000.00 | 8500.00 | 0.00 | 10000.00 |
| F000479 | fetterman | John Fetterman | PA | PA-S3 | Senate | D | 0.00 | 337.89 | 201.00 | 0.00 | 261.37 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| F000480 | fong | Vince Fong | CA | CA-20 | House | R | 7000.00 | 0.00 | 0.00 | 0.00 | 251.00 | 3500.00 | 3500.00 | 3500.00 | 0.00 | 3000.00 |
| F000481 | figures | Shomari Figures | AL | AL-02 | House | D | 10111.12 | 7600.00 | 1452.78 | 576.93 | 80.00 | 0.00 | 0.00 | 0.00 | 4500.00 | 7000.00 |
| F000482 | fedorchak | Julie Fedorchak | ND | ND-00 | House | R | 0.00 | 3500.00 | 7000.00 | 0.00 | 0.49 | 0.00 | 5500.00 | 10000.00 | 0.00 | 3500.00 |
| F000483 | friedman | Laura Friedman | CA | CA-30 | House | D | 0.00 | 2500.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| F000484 | fine | Randy Fine | FL | FL-06 | House | R | 0.00 | 52.05 | 104.10 | 0.00 | 142.37 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| F000485 | fuller | Clay Fuller | GA | GA-14 | House | R | 0.00 | 0.00 | 0.00 | 0.00 | 12.83 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| G000386 | grassley | Chuck Grassley | IA | IA-S3 | Senate | R | 10000.00 | 0.00 | 1072.75 | 0.00 | 7.08 | 0.00 | 2500.00 | 0.00 | 0.00 | 0.00 |
| G000546 | graves | Sam Graves | MO | MO-06 | House | R | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 5000.00 |
| G000553 | green | Al Green | TX | TX-09 | House | D | 0.00 | 928.00 | 792.00 | 0.00 | 415.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| G000555 | gillibrand | Kirsten E. Gillibrand | NY | NY-S1 | Senate | D | 55000.00 | 3855.00 | 1085.00 | 7125.00 | 92.00 | 0.00 | 0.00 | 0.00 | 7500.00 | 5000.00 |
| G000558 | guthrie | Brett Guthrie | KY | KY-02 | House | R | 147913.22 | 40500.00 | 19000.00 | 0.00 | 26000.00 | 3500.00 | 20000.00 | 10000.00 | 0.00 | 15000.00 |
| G000559 | garamendi | John Garamendi | CA | CA-08 | House | D | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| G000565 | gosar | Paul A. Gosar | AZ | AZ-09 | House | R | 0.00 | 0.00 | 0.00 | 0.00 | 5.21 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| G000568 | griffith | H. Morgan Griffith | VA | VA-09 | House | R | 3500.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| G000574 | gallego | Ruben Gallego | AZ | AZ-S1 | Senate | D | 0.00 | 4398.89 | 2569.25 | 0.00 | 1985.00 | 0.00 | 12500.00 | 10000.00 | 5000.00 | 10000.00 |
| G000576 | grothman | Glenn Grothman | WI | WI-06 | House | R | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| G000581 | gonzalez | Vicente Gonzalez | TX | TX-34 | House | D | 7000.00 | 12245.79 | 288.89 | 76.92 | 63.46 | 1500.00 | 0.00 | 0.00 | 6000.00 | 3000.00 |
| G000583 | gottheimer | Josh Gottheimer | NJ | NJ-05 | House | D | 24000.00 | 3300.00 | 0.00 | 10500.00 | 1914.00 | 0.00 | 5500.00 | 2500.00 | 10500.00 | 1000.00 |
| G000585 | gomez | Jimmy Gomez | CA | CA-34 | House | D | 0.00 | 0.00 | 0.00 | 0.00 | 25.00 | 0.00 | 5000.00 | 0.00 | 1000.00 | 0.00 |
| G000586 | garcia | Jesús G. "Chuy" García | IL | IL-04 | House | D | 0.00 | 0.00 | 2.12 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| G000587 | garcia-tx | Sylvia R. Garcia | TX | TX-29 | House | D | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 2000.00 | 0.00 | 1000.00 | 0.00 |
| G000589 | gooden | Lance Gooden | TX | TX-05 | House | R | 17000.00 | 0.00 | 0.00 | 0.00 | 500.00 | 1000.00 | 0.00 | 5000.00 | 0.00 | 0.00 |
| G000591 | guest | Michael Guest | MS | MS-03 | House | R | 0.00 | 0.00 | 0.00 | 0.00 | 2250.00 | 0.00 | 0.00 | 0.00 | 0.00 | 4500.00 |
| G000592 | golden | Jared F. Golden | ME | ME-02 | House | D | 0.00 | 2072.50 | 10.00 | 120.00 | 61.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| G000593 | gimenez | Carlos A. Gimenez | FL | FL-28 | House | R | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| G000597 | garbarino | Andrew R. Garbarino | NY | NY-02 | House | R | 47000.00 | 300.00 | 33600.00 | 0.00 | 500.25 | 0.00 | 5000.00 | 17500.00 | 10000.00 | 10000.00 |
| G000598 | garcia-ca | Robert Garcia | CA | CA-42 | House | D | 0.00 | 4979.17 | 3695.00 | 0.00 | 1038.00 | 0.00 | 2000.00 | 2500.00 | 0.00 | 2000.00 |
| G000599 | goldman-ny | Daniel S. Goldman | NY | NY-10 | House | D | 5.00 | 7509.00 | 500.00 | 27100.00 | 59.00 | 0.00 | 5000.00 | 0.00 | 0.00 | 0.00 |
| G000600 | perez | Marie Gluesenkamp Perez | WA | WA-03 | House | D | 9560.00 | 8889.37 | 10852.14 | 3085.50 | 19255.64 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| G000601 | goldman | Craig A. Goldman | TX | TX-12 | House | R | 0.00 | 3500.00 | 0.00 | 0.00 | 0.48 | 0.00 | 4500.00 | 0.00 | 0.00 | 0.00 |
| G000602 | gillen | Laura Gillen | NY | NY-04 | House | D | 6000.00 | 18925.16 | 7582.69 | 76.92 | 637.14 | 0.00 | 0.00 | 1000.00 | 2000.00 | 3000.00 |
| G000603 | gill | Brandon Gill | TX | TX-26 | House | R | 0.00 | 104.11 | 519.36 | 103.09 | 2740.63 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| G000604 | goodlander | Maggie Goodlander | NH | NH-02 | House | D | 39550.00 | 1617.65 | 1285.00 | 11000.00 | 575.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| G000605 | gray | Adam Gray | CA | CA-13 | House | D | 7500.00 | 4006.35 | 8969.13 | 80.51 | 400.33 | 0.00 | 3000.00 | 1000.00 | 4000.00 | 5000.00 |
| G000606 | grijalva | Adelita S. Grijalva | AZ | AZ-07 | House | D | 7000.00 | 100.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| G000607 | gallagher | James Gallagher | CA | CA-01 | House | R | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| G000608 | graham | Darline Graham | SC | SC-S2 | Senate | R | 47800.00 | 0.00 | 12505.21 | 0.00 | 26.03 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| H000273 | hickenlooper | John W. Hickenlooper | CO | CO-S2 | Senate | D | 91000.00 | 15385.47 | 22375.00 | 1000.00 | 735.50 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| H000601 | hagerty | Bill Hagerty | TN | TN-S2 | Senate | R | 7000.00 | 3510.41 | 3720.00 | 11925.00 | 37641.35 | 2000.00 | 15000.00 | 5000.00 | 5000.00 | 10000.00 |
| H000874 | hoyer | Steny H. Hoyer | MD | MD-05 | House | D | 0.00 | 1566.00 | 293.00 | 885.00 | 1126.50 | 0.00 | 5000.00 | 0.00 | 1000.00 | 0.00 |
| H001042 | hirono | Mazie K. Hirono | HI | HI-S1 | Senate | D | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 10000.00 | 2500.00 | 0.00 | 5000.00 |
| H001046 | heinrich | Martin Heinrich | NM | NM-S1 | Senate | D | 7500.00 | 3775.00 | 1500.00 | 0.00 | 0.00 | 3500.00 | 12000.00 | 10000.00 | 0.00 | 10000.00 |
| H001047 | himes | James A. Himes | CT | CT-04 | House | D | 29000.00 | 0.00 | 0.00 | 0.00 | 0.00 | 2000.00 | 10000.00 | 2500.00 | 9500.00 | 8000.00 |
| H001052 | harris | Andy Harris | MD | MD-01 | House | R | 17000.00 | 0.00 | 20.26 | 0.00 | 10.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| H001058 | huizenga | Bill Huizenga | MI | MI-04 | House | R | 30000.00 | 0.00 | 0.00 | 0.00 | 11.29 | 3500.00 | 4500.00 | 0.00 | 10000.00 | 0.00 |
| H001061 | hoeven | John Hoeven | ND | ND-S3 | Senate | R | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 5000.00 | 0.00 | 0.00 |
| H001066 | horsford | Steven Horsford | NV | NV-04 | House | D | 34000.00 | 4243.00 | 3790.00 | 76.92 | 255.50 | 0.00 | 3000.00 | 7500.00 | 3500.00 | 5000.00 |
| H001067 | hudson | Richard Hudson | NC | NC-09 | House | R | 50000.00 | 130.00 | 25.00 | 0.00 | 1083.75 | 2500.00 | 12500.00 | 0.00 | 0.00 | 10000.00 |
| H001068 | huffman | Jared Huffman | CA | CA-02 | House | D | 0.00 | 135.00 | 0.00 | 0.00 | 0.00 | 0.00 | 3000.00 | 0.00 | 0.00 | 0.00 |
| H001072 | hill | J. French Hill | AR | AR-02 | House | R | 34000.00 | 0.00 | 0.00 | 500.00 | 1500.00 | 1500.00 | 0.00 | 0.00 | 10000.00 | 10000.00 |
| H001076 | hassan | Margaret Wood Hassan | NH | NH-S3 | Senate | D | 64500.00 | 614.36 | 5075.00 | 7000.00 | 230.00 | 0.00 | 2500.00 | 10000.00 | 5000.00 | 7500.00 |
| H001077 | higgins | Clay Higgins | LA | LA-03 | House | R | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| H001079 | hydesmith | Cindy Hyde-Smith | MS | MS-S2 | Senate | R | 0.00 | 0.00 | 0.00 | 0.00 | 16.43 | 0.00 | 0.00 | 0.00 | 5000.00 | 5000.00 |
| H001081 | hayes | Jahana Hayes | CT | CT-05 | House | D | 3500.00 | 4.18 | 100.91 | 76.93 | 1000.00 | 0.00 | 0.00 | 0.00 | 2500.00 | 4000.00 |
| H001082 | hern | Kevin Hern | OK | OK-01 | House | R | 50000.00 | 0.00 | 5.00 | 0.00 | 378.45 | 1000.00 | 3000.00 | 5000.00 | 13500.00 | 1000.00 |
| H001085 | houlahan | Chrissy Houlahan | PA | PA-06 | House | D | 0.00 | 7000.00 | 25.00 | 0.00 | 10.00 | 0.00 | 2000.00 | 1000.00 | 0.00 | 0.00 |
| H001086 | harshbarger | Diana Harshbarger | TN | TN-01 | House | R | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 5000.00 | 0.00 | 0.00 |
| H001089 | hawley | Josh Hawley | MO | MO-S1 | Senate | R | 7000.00 | 0.00 | 25.00 | 0.00 | 358.47 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| H001090 | harder | Josh Harder | CA | CA-09 | House | D | 100.00 | 37587.00 | 7046.10 | 4500.00 | 1067.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| H001091 | hinson | Ashley Hinson | IA | IA-02 | House | R | 7000.00 | 3500.00 | 12000.75 | 3100.00 | 2522.52 | 0.00 | 7000.00 | 5000.00 | 10000.00 | 0.00 |
| H001093 | houchin | Erin Houchin | IN | IN-09 | House | R | 18400.00 | 3500.00 | 0.00 | 0.00 | 5.00 | 1000.00 | 6000.00 | 0.00 | 1000.00 | 7500.00 |
| H001094 | hoyle | Val T. Hoyle | OR | OR-04 | House | D | 0.00 | 0.00 | 0.00 | 0.00 | 1000.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| H001095 | hunt | Wesley Hunt | TX | TX-38 | House | R | 0.00 | 500.00 | 25.00 | 0.00 | 2036.57 | 0.00 | 3500.00 | 0.00 | 0.00 | 0.00 |
| H001096 | hageman | Harriet M. Hageman | WY | WY-00 | House | R | 39000.00 | 0.00 | 3500.45 | 0.00 | 201.66 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| H001098 | hamadeh | Abraham J. Hamadeh | AZ | AZ-08 | House | R | 0.00 | 0.00 | 0.00 | 0.00 | 100.53 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| H001099 | haridopolos | Mike Haridopolos | FL | FL-08 | House | R | 0.00 | 0.00 | 0.00 | 1875.00 | 0.50 | 0.00 | 0.00 | 0.00 | 0.00 | 1000.00 |
| H001100 | hurd | Jeff Hurd | CO | CO-03 | House | R | 0.00 | 1.67 | 9.22 | 500.00 | 1005.98 | 0.00 | 4000.00 | 0.00 | 0.00 | 2500.00 |
| H001101 | harrigan | Pat Harrigan | NC | NC-10 | House | R | 7000.00 | 0.00 | 0.00 | 104.10 | 0.49 | 2500.00 | 1000.00 | 0.00 | 0.00 | 1000.00 |
| H001102 | harris-nc | Mark Harris | NC | NC-08 | House | R | 0.00 | 0.00 | 0.00 | 0.00 | 0.30 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| H001104 | husted | Jon Husted | OH | OH-S3 | Senate | R | 109000.00 | 4500.00 | 6250.00 | 131000.00 | 2898.55 | 2500.00 | 10000.00 | 3500.00 | 7500.00 | 9000.00 |
| I000056 | issa | Darrell Issa | CA | CA-48 | House | R | 0.00 | 4000.00 | 0.00 | 0.00 | 260.09 | 0.00 | 5000.00 | 2500.00 | 0.00 | 5000.00 |
| I000058 | ivey | Glenn Ivey | MD | MD-04 | House | D | 0.00 | 30.00 | 1030.00 | 0.00 | 136.00 | 0.00 | 0.00 | 0.00 | 1000.00 | 0.00 |
| J000288 | johnson-ga | Henry C. "Hank" Johnson, Jr. | GA | GA-04 | House | D | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 1000.00 | 1000.00 | 0.00 | 1000.00 |
| J000289 | jordan | Jim Jordan | OH | OH-04 | House | R | 17000.00 | 100.00 | 5000.00 | 0.00 | 820.91 | 0.00 | 0.00 | 5000.00 | 0.00 | 5000.00 |
| J000293 | johnson | Ron Johnson | WI | WI-S3 | Senate | R | 0.00 | 240.00 | 0.00 | 0.00 | 5.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| J000294 | jeffries | Hakeem S. Jeffries | NY | NY-08 | House | D | 3500.00 | 5099.00 | 19659.00 | 5027.00 | 3705.25 | 0.00 | 15000.00 | 15000.00 | 17500.00 | 20000.00 |
| J000295 | joyce | David P. Joyce | OH | OH-14 | House | R | 0.00 | 0.00 | 50.00 | 0.00 | 0.00 | 0.00 | 3000.00 | 1000.00 | 7500.00 | 3000.00 |
| J000298 | jayapal | Pramila Jayapal | WA | WA-07 | House | D | 21500.00 | 4570.00 | 15772.20 | 0.00 | 12668.92 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| J000299 | johnson-la | Mike Johnson | LA | LA-04 | House | R | 22000.00 | 4420.00 | 20105.48 | 29270.00 | 4128.13 | 0.00 | 20000.00 | 45000.00 | 10000.00 | 20000.00 |
| J000301 | johnson-sd | Dusty Johnson | SD | SD-00 | House | R | 0.00 | 0.00 | 0.00 | 1000.00 | 0.00 | 0.00 | 1000.00 | 0.00 | 0.00 | 0.00 |
| J000302 | joyce-pa | John Joyce | PA | PA-13 | House | R | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 10000.00 | 2500.00 | 0.00 | 10000.00 |
| J000304 | jackson-tx | Ronny Jackson | TX | TX-13 | House | R | 0.00 | 0.00 | 0.00 | 0.00 | 635.21 | 0.00 | 0.00 | 1500.00 | 0.00 | 0.00 |
| J000305 | jacobs | Sara Jacobs | CA | CA-51 | House | D | 0.00 | 0.00 | 0.00 | 0.00 | 60.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| J000307 | james | John James | MI | MI-10 | House | R | 0.00 | 0.00 | 0.00 | 0.00 | 38.43 | 0.00 | 2000.00 | 0.00 | 0.00 | 0.00 |
| J000309 | jackson | Jonathan L. Jackson | IL | IL-01 | House | D | 0.00 | 0.00 | 0.00 | 0.00 | 530.00 | 0.00 | 1000.00 | 0.00 | 1000.00 | 0.00 |
| J000310 | johnson-tx | Julie Johnson | TX | TX-32 | House | D | 0.00 | 77.50 | 500.00 | 0.00 | 525.00 | 0.00 | 1000.00 | 0.00 | 0.00 | 1500.00 |
| J000311 | jack | Brian Jack | GA | GA-03 | House | R | 0.00 | 0.00 | 0.00 | 0.00 | 262.52 | 0.00 | 4000.00 | 0.00 | 0.00 | 0.00 |
| J000312 | justice | James C. Justice | WV | WV-S1 | Senate | R | 0.00 | 0.00 | 0.00 | 0.00 | 47.00 | 0.00 | 0.00 | 0.00 | 5000.00 | 0.00 |
| K000009 | kaptur | Marcy Kaptur | OH | OH-09 | House | D | 4500.00 | 11754.85 | 5312.74 | 76.92 | 544.46 | 1500.00 | 0.00 | 1000.00 | 0.00 | 0.00 |
| K000367 | klobuchar | Amy Klobuchar | MN | MN-S1 | Senate | D | 0.00 | 10.00 | 0.00 | 0.00 | 5.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| K000375 | keating | William R. Keating | MA | MA-09 | House | D | 0.00 | 75.00 | 1600.00 | 0.00 | 25.00 | 0.00 | 0.00 | 0.00 | 0.00 | 1000.00 |
| K000376 | kelly-pa | Mike Kelly | PA | PA-16 | House | R | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 2500.00 | 0.00 | 0.00 | 0.00 |
| K000377 | kelly | Mark Kelly | AZ | AZ-S3 | Senate | D | 19160.00 | 26950.36 | 29652.74 | 1721.00 | 17926.84 | 3500.00 | 5000.00 | 0.00 | 0.00 | 0.00 |
| K000383 | king | Angus S. King, Jr. | ME | ME-S1 | Senate | I | 5000.00 | 10.00 | 0.00 | 0.00 | 0.00 | 0.00 | 10000.00 | 8500.00 | 0.00 | 10000.00 |
| K000384 | kaine | Tim Kaine | VA | VA-S1 | Senate | D | 0.00 | 8400.00 | 10.00 | 0.00 | 72.50 | 0.00 | 0.00 | 11000.00 | 0.00 | 10000.00 |
| K000385 | kelly-il | Robin L. Kelly | IL | IL-02 | House | D | 0.00 | 325.00 | 1050.00 | 500.00 | 583.00 | 0.00 | 2000.00 | 0.00 | 2500.00 | 3000.00 |
| K000388 | kelly-ms | Trent Kelly | MS | MS-01 | House | R | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| K000389 | khanna | Ro Khanna | CA | CA-17 | House | D | 52300.00 | 201581.50 | 38950.00 | 13050.00 | 24045.50 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| K000391 | krishnamoorthi | Raja Krishnamoorthi | IL | IL-08 | House | D | 37035.00 | 20580.00 | 2027.50 | 2500.00 | 3105.00 | 0.00 | 1000.00 | 0.00 | 2500.00 | 0.00 |
| K000392 | kustoff | David Kustoff | TN | TN-08 | House | R | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 1500.00 | 0.00 | 6000.00 |
| K000393 | kennedy | John Kennedy | LA | LA-S3 | Senate | R | 0.00 | 1391.95 | 705.10 | 0.00 | 1335.21 | 0.00 | 0.00 | 1000.00 | 0.00 | 0.00 |
| K000394 | kim | Andy Kim | NJ | NJ-S1 | Senate | D | 500.00 | 11030.00 | 500.00 | 2500.00 | 42.50 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| K000397 | kim-ca | Young Kim | CA | CA-40 | House | R | 1857.15 | 1.66 | 1019.20 | 0.00 | 894.84 | 0.00 | 2000.00 | 0.00 | 4500.00 | 0.00 |
| K000398 | kean | Thomas H. Kean, Jr. | NJ | NJ-07 | House | R | 3357.15 | 251.66 | 19.19 | 8250.00 | 1257.04 | 0.00 | 6000.00 | 0.00 | 0.00 | 1000.00 |
| K000399 | kiggans | Jennifer A. Kiggans | VA | VA-02 | House | R | 0.00 | 1.67 | 519.20 | 0.00 | 2001.74 | 0.00 | 6000.00 | 0.00 | 0.00 | 3000.00 |
| K000400 | kamlagerdove | Sydney Kamlager-Dove | CA | CA-37 | House | D | 0.00 | 2566.56 | 761.04 | 500.00 | 1376.04 | 0.00 | 3000.00 | 2000.00 | 0.00 | 12500.00 |
| K000401 | kiley | Kevin Kiley | CA | CA-03 | House | I | 0.00 | 9499.93 | 5.00 | 0.00 | 1.14 | 0.00 | 15000.00 | 0.00 | 0.00 | 0.00 |
| K000402 | kennedy-ny | Timothy M. Kennedy | NY | NY-26 | House | D | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 1000.00 | 2000.00 | 1000.00 | 0.00 |
| K000403 | kennedy-ut | Mike Kennedy | UT | UT-03 | House | R | 2500.00 | 0.00 | 0.00 | 0.00 | 0.48 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| K000405 | knott | Brad Knott | NC | NC-13 | House | R | 25500.00 | 3500.00 | 0.00 | 0.00 | 200.30 | 1000.00 | 5000.00 | 2500.00 | 0.00 | 1000.00 |
| L000273 | fernandez | Teresa Leger Fernandez | NM | NM-03 | House | D | 0.00 | 0.00 | 0.00 | 0.00 | 50.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| L000397 | lofgren | Zoe Lofgren | CA | CA-18 | House | D | 30500.00 | 45804.00 | 47.50 | 0.00 | 3512.50 | 2000.00 | 20000.00 | 2000.00 | 0.00 | 10000.00 |
| L000491 | lucas | Frank D. Lucas | OK | OK-03 | House | R | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 5000.00 | 0.00 |
| L000557 | larson | John B. Larson | CT | CT-01 | House | D | 0.00 | 237.50 | 50.00 | 0.00 | 25.00 | 0.00 | 3500.00 | 0.00 | 0.00 | 0.00 |
| L000560 | larsen | Rick Larsen | WA | WA-02 | House | D | 0.00 | 0.00 | 13826.00 | 0.00 | 11637.75 | 0.00 | 4000.00 | 2500.00 | 0.00 | 12000.00 |
| L000562 | lynch | Stephen F. Lynch | MA | MA-08 | House | D | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| L000566 | latta | Robert E. Latta | OH | OH-05 | House | R | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 3500.00 | 2000.00 | 0.00 | 5000.00 |
| L000570 | lujan | Ben Ray Luján | NM | NM-S2 | Senate | D | 88000.00 | 7524.00 | 18070.00 | 0.00 | 97.00 | 3500.00 | 15000.00 | 20000.00 | 10000.00 | 10000.00 |
| L000571 | lummis | Cynthia M. Lummis | WY | WY-S2 | Senate | R | 0.00 | 3500.00 | 0.00 | 0.00 | 0.00 | 0.00 | 1500.00 | 2500.00 | 2500.00 | 5000.00 |
| L000575 | lankford | James Lankford | OK | OK-S3 | Senate | R | 3000.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 4000.00 | 0.00 | 2500.00 | 8500.00 |
| L000577 | lee-ut | Mike Lee | UT | UT-S3 | Senate | R | 51500.00 | 280.41 | 10180.50 | 0.00 | 147.80 | 0.00 | 5000.00 | 5000.00 | 0.00 | 10000.00 |
| L000582 | lieu | Ted Lieu | CA | CA-36 | House | D | 84000.00 | 52030.00 | 5100.00 | 1500.00 | 0.00 | 3500.00 | 17500.00 | 8500.00 | 0.00 | 10000.00 |
| L000583 | loudermilk | Barry Loudermilk | GA | GA-11 | House | R | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| L000585 | lahood | Darin LaHood | IL | IL-16 | House | R | 30500.00 | 2000.00 | 0.00 | 0.00 | 5000.00 | 1500.00 | 15000.00 | 0.00 | 3000.00 | 10000.00 |
| L000590 | lee | Susie Lee | NV | NV-03 | House | D | 29000.00 | 9849.47 | 5240.77 | 476.92 | 568.64 | 1250.00 | 3000.00 | 0.00 | 0.00 | 4000.00 |
| L000593 | levin | Mike Levin | CA | CA-49 | House | D | 0.00 | 16575.00 | 358.00 | 0.00 | 100.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| L000595 | letlow | Julia Letlow | LA | LA-05 | House | R | 36000.00 | 0.00 | 0.00 | 3500.00 | 7.00 | 1000.00 | 5000.00 | 5000.00 | 10000.00 | 0.00 |
| L000596 | luna | Anna Paulina Luna | FL | FL-13 | House | R | 5357.14 | 91.03 | 760.25 | 0.00 | 233.41 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| L000597 | lee-fl | Laurel M. Lee | FL | FL-15 | House | R | 47000.00 | 3500.00 | 0.00 | 0.00 | 1500.00 | 3500.00 | 10000.00 | 0.00 | 0.00 | 4000.00 |
| L000598 | lalota | Nick LaLota | NY | NY-01 | House | R | 7000.00 | 651.67 | 9.20 | 500.00 | 506.35 | 0.00 | 4000.00 | 1000.00 | 0.00 | 0.00 |
| L000599 | lawler | Michael Lawler | NY | NY-17 | House | R | 60357.14 | 304.95 | 16.93 | 9259.50 | 103.78 | 0.00 | 6000.00 | 0.00 | 4500.00 | 0.00 |
| L000600 | langworthy | Nicholas A. Langworthy | NY | NY-23 | House | R | 0.00 | 0.00 | 0.00 | 0.00 | 0.25 | 0.00 | 0.00 | 0.00 | 0.00 | 3000.00 |
| L000601 | landsman | Greg Landsman | OH | OH-01 | House | D | 35611.11 | 4491.46 | 109.67 | 2576.92 | 2288.19 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| L000602 | lee-pa | Summer L. Lee | PA | PA-12 | House | D | 3500.00 | 2819.84 | 604.70 | 0.00 | 247.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| L000603 | luttrell | Morgan Luttrell | TX | TX-08 | House | R | 0.00 | 0.00 | 0.00 | 0.00 | 0.08 | 0.00 | 0.00 | 0.00 | 0.00 | 1000.00 |
| L000606 | latimer | George Latimer | NY | NY-16 | House | D | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 2000.00 |
| L000607 | liccardo | Sam T. Liccardo | CA | CA-16 | House | D | 43500.00 | 104000.00 | 6000.00 | 0.00 | 2500.00 | 2000.00 | 10000.00 | 2500.00 | 5000.00 | 2500.00 |
| M000133 | markey | Edward J. Markey | MA | MA-S2 | Senate | D | 39500.00 | 40072.50 | 12625.00 | 3500.00 | 638.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| M000194 | mace | Nancy Mace | SC | SC-01 | House | R | 0.00 | 25.00 | 5.21 | 0.00 | 78.33 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| M000312 | mcgovern | James P. McGovern | MA | MA-02 | House | D | 0.00 | 1500.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| M000317 | malliotakis | Nicole Malliotakis | NY | NY-11 | House | R | 0.00 | 36.44 | 0.00 | 0.00 | 30.46 | 0.00 | 2500.00 | 10000.00 | 0.00 | 0.00 |
| M000355 | mcconnell | Mitch McConnell | KY | KY-S2 | Senate | R | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| M000687 | mfume | Kweisi Mfume | MD | MD-07 | House | D | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 1000.00 | 1000.00 |
| M000871 | mann | Tracey Mann | KS | KS-01 | House | R | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 5000.00 | 1000.00 |
| M000934 | moran-ks | Jerry Moran | KS | KS-S3 | Senate | R | 30000.00 | 0.00 | 0.00 | 0.00 | 3500.00 | 0.00 | 2500.00 | 7500.00 | 0.00 | 6500.00 |
| M001111 | murray | Patty Murray | WA | WA-S3 | Senate | D | 49500.00 | 1225.00 | 12734.00 | 0.00 | 5380.00 | 3500.00 | 5000.00 | 10000.00 | 0.00 | 10000.00 |
| M001136 | mcclain | Lisa C. McClain | MI | MI-09 | House | R | 47000.00 | 0.00 | 18000.00 | 0.00 | 212.76 | 1000.00 | 10000.00 | 50000.00 | 4500.00 | 7500.00 |
| M001137 | meeks | Gregory W. Meeks | NY | NY-05 | House | D | 53000.00 | 1000.00 | 3500.00 | 500.00 | 0.00 | 2500.00 | 4000.00 | 5000.00 | 13500.00 | 7500.00 |
| M001143 | mccollum | Betty McCollum | MN | MN-04 | House | D | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| M001153 | murkowski | Lisa Murkowski | AK | AK-S3 | Senate | R | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 5000.00 |
| M001157 | mccaul | Michael T. McCaul | TX | TX-10 | House | R | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| M001160 | moore-wi | Gwen Moore | WI | WI-04 | House | D | 0.00 | 25.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 5000.00 | 0.00 |
| M001163 | matsui | Doris O. Matsui | CA | CA-07 | House | D | 61000.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 10000.00 | 0.00 | 0.00 | 9000.00 |
| M001169 | murphy | Christopher Murphy | CT | CT-S1 | Senate | D | 0.00 | 16800.00 | 3763.50 | 1358.33 | 3097.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| M001176 | merkley | Jeff Merkley | OR | OR-S2 | Senate | D | 0.00 | 150.00 | 1424.70 | 0.00 | 1869.50 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| M001177 | mcclintock | Tom McClintock | CA | CA-05 | House | R | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| M001184 | massie | Thomas Massie | KY | KY-04 | House | R | 8500.00 | 20141.88 | 3763.11 | 0.00 | 10282.96 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| M001188 | meng | Grace Meng | NY | NY-06 | House | D | 17000.00 | 7000.00 | 0.00 | 17750.00 | 0.00 | 0.00 | 10000.00 | 1500.00 | 2000.00 | 0.00 |
| M001194 | moolenaar | John R. Moolenaar | MI | MI-02 | House | R | 31750.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 1000.00 |
| M001196 | moulton | Seth Moulton | MA | MA-06 | House | D | 316.67 | 14598.35 | 2379.50 | 10700.00 | 3055.83 | 0.00 | 1000.00 | 0.00 | 0.00 | 0.00 |
| M001198 | marshall | Roger Marshall | KS | KS-S2 | Senate | R | 14000.00 | 0.00 | 0.00 | 3500.00 | 0.53 | 0.00 | 0.00 | 10000.00 | 12000.00 | 0.00 |
| M001199 | mast | Brian J. Mast | FL | FL-21 | House | R | 57000.00 | 0.00 | 6750.00 | 0.00 | 0.00 | 2500.00 | 5000.00 | 10000.00 | 0.00 | 2000.00 |
| M001204 | meuser | Daniel Meuser | PA | PA-09 | House | R | 0.00 | 3500.00 | 0.00 | 0.00 | 0.00 | 0.00 | 1000.00 | 10000.00 | 7500.00 | 2000.00 |
| M001205 | miller | Carol D. Miller | WV | WV-01 | House | R | 0.00 | 2000.00 | 0.00 | 0.00 | 0.00 | 0.00 | 2000.00 | 5000.00 | 0.00 | 1000.00 |
| M001206 | morelle | Joseph D. Morelle | NY | NY-25 | House | D | 12000.00 | 0.00 | 0.00 | 0.00 | 500.00 | 0.00 | 2000.00 | 7500.00 | 0.00 | 6000.00 |
| M001208 | mcbath | Lucy McBath | GA | GA-06 | House | D | 0.00 | 0.00 | 1125.00 | 0.00 | 1000.00 | 0.00 | 1000.00 | 1000.00 | 2000.00 | -1500.00 |
| M001210 | murphy-nc | Gregory F. Murphy | NC | NC-03 | House | R | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| M001211 | miller-il | Mary E. Miller | IL | IL-15 | House | R | 0.00 | 0.00 | 1.00 | 0.00 | 114.20 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| M001212 | moore | Barry Moore | AL | AL-01 | House | R | 35000.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| M001213 | moore-ut | Blake D. Moore | UT | UT-01 | House | R | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 2500.00 | 2500.00 | 0.00 | 0.00 | 2500.00 |
| M001214 | mrvan | Frank J. Mrvan | IN | IN-01 | House | D | 3500.00 | 600.00 | 0.00 | 76.93 | 45.00 | 0.00 | 1000.00 | 0.00 | 0.00 | 2000.00 |
| M001215 | millermeeks | Mariannette Miller-Meeks | IA | IA-01 | House | R | 11000.00 | 5261.66 | 19.95 | 0.00 | 151.88 | 0.00 | 6000.00 | 0.00 | 0.00 | 4000.00 |
| M001216 | mills | Cory Mills | FL | FL-07 | House | R | 0.00 | 0.00 | 5000.00 | 0.00 | 106.70 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| M001217 | moskowitz | Jared Moskowitz | FL | FL-23 | House | D | 7000.00 | 4717.85 | 708.89 | 76.93 | 1553.00 | 0.00 | 3000.00 | 0.00 | 0.00 | 1000.00 |
| M001218 | mccormick-ga | Richard McCormick | GA | GA-07 | House | R | 0.00 | 0.00 | 2025.00 | 0.00 | 106.85 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| M001220 | mcgarvey | Morgan McGarvey | KY | KY-03 | House | D | 0.00 | 0.00 | 0.00 | 0.00 | 2675.00 | 0.00 | 1000.00 | 0.00 | 0.00 | 1000.00 |
| M001222 | miller-oh | Max L. Miller | OH | OH-07 | House | R | 0.00 | 0.00 | 0.00 | 0.00 | 8.70 | 0.00 | 1000.00 | 0.00 | 0.00 | 1000.00 |
| M001223 | magaziner | Seth Magaziner | RI | RI-02 | House | D | 24000.00 | 20.00 | 0.00 | 0.00 | 0.00 | 0.00 | 1000.00 | 0.00 | 0.00 | 0.00 |
| M001224 | moran | Nathaniel Moran | TX | TX-01 | House | R | 60500.00 | 0.00 | 0.00 | 0.00 | 258.60 | 2500.00 | 8000.00 | 0.00 | 1000.00 | 0.00 |
| M001225 | mullin | Kevin Mullin | CA | CA-15 | House | D | 39000.00 | 3850.00 | 0.00 | 0.00 | 500.00 | 2000.00 | 5000.00 | 0.00 | 0.00 | 1000.00 |
| M001226 | menendez | Robert Menendez | NJ | NJ-08 | House | D | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 1500.00 | 5000.00 | 3500.00 | 1000.00 | 0.00 |
| M001227 | mcclellan | Jennifer L. McClellan | VA | VA-04 | House | D | 54500.00 | 8500.00 | 2000.00 | 0.00 | 730.00 | 0.00 | 3000.00 | 2500.00 | 0.00 | 9000.00 |
| M001228 | maloy | Celeste Maloy | UT | UT-02 | House | R | 35000.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| M001229 | mciver | LaMonica McIver | NJ | NJ-10 | House | D | 0.00 | 2767.00 | 4850.00 | 0.00 | 541.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| M001230 | mackenzie | Ryan Mackenzie | PA | PA-07 | House | R | 1857.14 | 1.67 | 19.20 | 0.00 | 576.25 | 0.00 | 4000.00 | 0.00 | 0.00 | 2000.00 |
| M001231 | mannion | John W. Mannion | NY | NY-22 | House | D | 0.00 | 275.00 | 62.00 | 0.00 | 21.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| M001232 | delaney | April McClain Delaney | MD | MD-06 | House | D | 14000.00 | 3500.00 | 0.00 | 3500.00 | 0.00 | 0.00 | 1000.00 | 1000.00 | 1000.00 | 0.00 |
| M001233 | messmer | Mark B. Messmer | IN | IN-08 | House | R | 0.00 | 0.00 | 0.00 | 0.00 | 0.50 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| M001234 | morrison | Kelly Morrison | MN | MN-03 | House | D | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| M001235 | moore-wv | Riley M. Moore | WV | WV-02 | House | R | 0.00 | 1000.00 | 0.00 | 0.00 | 191.17 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| M001236 | moore-nc | Tim Moore | NC | NC-14 | House | R | 0.00 | 0.00 | 0.00 | 0.00 | 0.49 | 0.00 | 0.00 | 0.00 | 1000.00 | 0.00 |
| M001237 | rivet | Kristen McDonald Rivet | MI | MI-08 | House | D | 24000.00 | 3914.17 | 8528.26 | 86.92 | 1402.14 | 1500.00 | 3000.00 | 1000.00 | 0.00 | 5000.00 |
| M001238 | mcbride | Sarah McBride | DE | DE-00 | House | D | 28000.00 | 7516.82 | 12856.01 | 0.00 | 4888.70 | 0.00 | 0.00 | 0.00 | 2000.00 | 0.00 |
| M001239 | mcguire | John J. McGuire III | VA | VA-05 | House | R | 0.00 | 0.00 | 0.00 | 0.00 | 0.48 | 0.00 | 0.00 | 0.00 | 0.00 | 1000.00 |
| M001240 | mcdowell | Addison P. McDowell | NC | NC-06 | House | R | 0.00 | 0.00 | 0.00 | 0.00 | 0.49 | 0.00 | 0.00 | 1000.00 | 0.00 | 0.00 |
| M001241 | min | Dave Min | CA | CA-47 | House | D | 0.00 | 8054.21 | 304.71 | 0.00 | 209.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| M001242 | moreno | Bernie Moreno | OH | OH-S1 | Senate | R | 16000.00 | 0.00 | 10.00 | 0.00 | 91.04 | 3500.00 | 3500.00 | 10000.00 | 10000.00 | 0.00 |
| M001243 | mccormick | David McCormick | PA | PA-S1 | Senate | R | 91000.00 | 0.00 | 0.00 | 132343.56 | 1861.38 | 2000.00 | 8500.00 | 0.00 | 5000.00 | 7500.00 |
| M001244 | moody | Ashley Moody | FL | FL-S3 | Senate | R | 125000.00 | 37.50 | 98.00 | 10600.00 | 70.78 | 2000.00 | 0.00 | 8500.00 | 6000.00 | 8500.00 |
| M001245 | menefee | Christian D. Menefee | TX | TX-18 | House | D | 0.00 | 1250.00 | 250.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| M001246 | mejia | Analilia Mejia | NJ | NJ-11 | House | D | 0.00 | 5365.91 | 211.50 | 0.00 | 476.75 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| N000002 | nadler | Jerrold Nadler | NY | NY-12 | House | D | 0.00 | 100.00 | 0.00 | 0.00 | 0.00 | 0.00 | 1000.00 | 0.00 | 0.00 | 0.00 |
| N000015 | neal | Richard E. Neal | MA | MA-01 | House | D | 0.00 | 3500.00 | 0.00 | 0.00 | 0.00 | 0.00 | 15000.00 | 2500.00 | 4000.00 | 8000.00 |
| N000026 | nehls | Troy E. Nehls | TX | TX-22 | House | R | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| N000188 | norcross | Donald Norcross | NJ | NJ-01 | House | D | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 1000.00 | 0.00 | 0.00 | 0.00 |
| N000189 | newhouse | Dan Newhouse | WA | WA-04 | House | R | 0.00 | 0.00 | 300.00 | 0.00 | 1750.00 | 0.00 | 0.00 | 0.00 | 0.00 | 5000.00 |
| N000190 | norman | Ralph Norman | SC | SC-05 | House | R | 0.00 | 0.00 | 100.00 | 0.00 | 0.20 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| N000191 | neguse | Joe Neguse | CO | CO-02 | House | D | 0.00 | 4127.65 | 0.00 | 0.00 | 500.00 | 0.00 | 9000.00 | 2000.00 | 4000.00 | 9000.00 |
| N000193 | nunn | Zachary Nunn | IA | IA-03 | House | R | 0.00 | 3501.66 | 105.44 | 3500.00 | 569.19 | 2500.00 | 10000.00 | 0.00 | 11000.00 | 4000.00 |
| O000019 | obernolte | Jay Obernolte | CA | CA-23 | House | R | 102757.18 | 3500.00 | 2500.00 | 0.00 | 0.00 | 3500.00 | 16000.00 | 3000.00 | 0.00 | 4000.00 |
| O000086 | owens | Burgess Owens | UT | UT-04 | House | R | 0.00 | 0.00 | 0.00 | 0.00 | 33.50 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| O000172 | ocasiocortez | Alexandria Ocasio-Cortez | NY | NY-14 | House | D | 3737.00 | 100152.01 | 51305.65 | 522.00 | 52980.77 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| O000173 | omar | Ilhan Omar | MN | MN-05 | House | D | 3575.00 | 14595.07 | 6422.53 | 25.00 | 16558.17 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| O000174 | ossoff | Jon Ossoff | GA | GA-S2 | Senate | D | 218939.00 | 207723.37 | 61810.26 | 12458.50 | 86148.07 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| O000175 | ogles | Andrew Ogles | TN | TN-05 | House | R | 0.00 | 0.00 | 0.00 | 0.00 | 103.30 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| O000176 | olszewski | Johnny Olszewski, Jr. | MD | MD-02 | House | D | 0.00 | 0.00 | 10.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 2000.00 |
| O000177 | onder | Robert F. Onder, Jr. | MO | MO-03 | House | R | 0.00 | 0.00 | 0.00 | 0.00 | 250.49 | 2500.00 | 0.00 | 0.00 | 0.00 | 1000.00 |
| P000034 | pallone | Frank Pallone, Jr. | NJ | NJ-06 | House | D | 68300.00 | 8750.00 | 7000.00 | 0.00 | 0.00 | 2500.00 | 20000.00 | 15000.00 | 1000.00 | 10000.00 |
| P000048 | pfluger | August Pfluger | TX | TX-11 | House | R | 5500.00 | 3500.00 | 0.00 | 0.00 | 199.31 | 2500.00 | 0.00 | 1000.00 | 0.00 | 3000.00 |
| P000145 | padilla | Alex Padilla | CA | CA-S3 | Senate | D | 65050.00 | 862.50 | 85.00 | 0.00 | 1344.50 | 3500.00 | 10000.00 | 5000.00 | 0.00 | 10000.00 |
| P000197 | pelosi | Nancy Pelosi | CA | CA-11 | House | D | 0.00 | 1558.00 | 2269.50 | 0.00 | 2702.50 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| P000595 | peters-mi | Gary C. Peters | MI | MI-S2 | Senate | D | 0.00 | 3.13 | 5.00 | 0.00 | 0.00 | 0.00 | 0.00 | 5000.00 | -5000.00 | -5000.00 |
| P000597 | pingree | Chellie Pingree | ME | ME-01 | House | D | 0.00 | 10.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| P000603 | paul | Rand Paul | KY | KY-S3 | Senate | R | 0.00 | 365.00 | 1600.00 | 0.00 | 128.00 | 0.00 | 5000.00 | 0.00 | 0.00 | 0.00 |
| P000605 | perry | Scott Perry | PA | PA-10 | House | R | 5357.14 | 0.00 | 35.00 | 0.00 | 12.84 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| P000607 | pocan | Mark Pocan | WI | WI-02 | House | D | 0.00 | 110.00 | 24.70 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| P000608 | peters | Scott H. Peters | CA | CA-50 | House | D | 4500.00 | 0.00 | 0.00 | 0.00 | 250.00 | 0.00 | 5000.00 | 0.00 | 1000.00 | 1000.00 |
| P000609 | palmer | Gary J. Palmer | AL | AL-06 | House | R | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 1500.00 | 0.00 | 0.00 |
| P000613 | panetta | Jimmy Panetta | CA | CA-19 | House | D | 3500.00 | 1000.00 | 500.00 | 0.00 | 0.00 | 1500.00 | 6000.00 | 0.00 | 0.00 | 6000.00 |
| P000614 | pappas | Chris Pappas | NH | NH-01 | House | D | 70700.00 | 30827.29 | 11369.69 | 4531.25 | 15892.54 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| P000617 | pressley | Ayanna Pressley | MA | MA-07 | House | D | 3500.00 | 3240.00 | 230.20 | 0.00 | 944.50 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| P000620 | pettersen | Brittany Pettersen | CO | CO-07 | House | D | 0.00 | 0.00 | 190.00 | 0.00 | 0.00 | 0.00 | 2000.00 | 0.00 | 7000.00 | 2000.00 |
| P000621 | pou | Nellie Pou | NJ | NJ-09 | House | D | 3500.00 | 1328.03 | 61.90 | 76.92 | 56.14 | 0.00 | 1000.00 | 1000.00 | 0.00 | 2000.00 |
| P000622 | patronis | Jimmy Patronis | FL | FL-01 | House | R | 0.00 | 0.00 | 77.05 | 0.00 | 100.73 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| Q000023 | quigley | Mike Quigley | IL | IL-05 | House | D | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 2000.00 | 0.00 | 2000.00 | 2500.00 |
| R000122 | reed | Jack Reed | RI | RI-S2 | Senate | D | 58500.00 | 7000.00 | 7000.00 | 0.00 | 550.00 | 3500.00 | 12000.00 | 20000.00 | 2500.00 | 14000.00 |
| R000305 | ross | Deborah K. Ross | NC | NC-02 | House | D | 35000.00 | 0.00 | 237.00 | 3500.00 | 0.00 | 0.00 | 3000.00 | 2000.00 | 0.00 | 6000.00 |
| R000395 | rogers-ky | Harold Rogers | KY | KY-05 | House | R | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| R000575 | rogers | Mike Rogers | AL | AL-03 | House | R | 45000.00 | 0.00 | 0.00 | 700.00 | 9250.00 | 6500.00 | 0.00 | 0.00 | 0.00 | 6000.00 |
| R000579 | ryan | Patrick Ryan | NY | NY-18 | House | D | 39000.00 | 7692.64 | 30.00 | 7000.00 | 52.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| R000584 | risch | James E. Risch | ID | ID-S2 | Senate | R | 63000.00 | 1000.00 | 8215.30 | 5500.00 | 2152.51 | 5000.00 | 5000.00 | 0.00 | 0.00 | 2500.00 |
| R000599 | ruiz | Raul Ruiz | CA | CA-25 | House | D | 0.00 | 195.00 | 110.00 | 0.00 | 98.00 | 1250.00 | 4000.00 | 0.00 | 0.00 | 5000.00 |
| R000603 | rouzer | David Rouzer | NC | NC-07 | House | R | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 5000.00 | 1000.00 | 0.00 | 7500.00 |
| R000605 | rounds | Mike Rounds | SD | SD-S2 | Senate | R | 161600.00 | 49400.00 | 7000.00 | 0.00 | 2.40 | 1500.00 | 20000.00 | 10000.00 | 7500.00 | 5000.00 |
| R000606 | raskin | Jamie Raskin | MD | MD-08 | House | D | 17000.00 | 8515.00 | 4385.00 | 0.00 | 2844.00 | 0.00 | 9000.00 | 4500.00 | 1000.00 | 8000.00 |
| R000608 | rosen | Jacky Rosen | NV | NV-S1 | Senate | D | 12000.00 | 133.39 | 184.25 | 0.00 | 25.00 | 0.00 | 13000.00 | 2500.00 | 5000.00 | 5000.00 |
| R000609 | rutherford | John H. Rutherford | FL | FL-05 | House | R | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 1000.00 |
| R000610 | reschenthaler | Guy Reschenthaler | PA | PA-14 | House | R | 30750.00 | 0.00 | 7012.50 | 0.00 | 6348.86 | 3500.00 | 2500.00 | 5000.00 | 0.00 | 10000.00 |
| R000612 | rose | John W. Rose | TN | TN-06 | House | R | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| R000614 | roy | Chip Roy | TX | TX-21 | House | R | 0.00 | 0.00 | 0.00 | 0.00 | 0.10 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| R000617 | ramirez | Delia C. Ramirez | IL | IL-03 | House | D | 3500.00 | 453.33 | 64.84 | 25.00 | 30.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| R000618 | ricketts | Pete Ricketts | NE | NE-S2 | Senate | R | 234500.00 | 18500.00 | 7000.00 | 0.00 | 43.99 | 2000.00 | 15000.00 | 7500.00 | 8500.00 | 6500.00 |
| R000619 | rulli | Michael A. Rulli | OH | OH-06 | House | R | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 2000.00 |
| R000620 | rivas | Luz M. Rivas | CA | CA-29 | House | D | 0.00 | 3110.00 | 10.00 | 400.00 | 28.00 | 0.00 | 3000.00 | 2500.00 | 0.00 | 0.00 |
| R000621 | randall | Emily Randall | WA | WA-06 | House | D | 0.00 | 1071.43 | 9115.00 | 0.00 | 7545.00 | 0.00 | 1000.00 | -1000.00 | 0.00 | 2000.00 |
| R000622 | riley | Josh Riley | NY | NY-19 | House | D | 6000.00 | 10810.64 | 7131.90 | 3576.92 | 540.14 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| S000033 | sanders | Bernard Sanders | VT | VT-S1 | Senate | I | 10.00 | 47109.14 | 26129.56 | 37.00 | 39895.38 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| S000148 | schumer | Charles E. Schumer | NY | NY-S3 | Senate | D | 0.00 | 299.00 | 110.00 | 0.00 | 0.00 | 3500.00 | 10000.00 | 7500.00 | 0.00 | 10000.00 |
| S000168 | salazar | Maria Elvira Salazar | FL | FL-27 | House | R | 1857.14 | 0.00 | 50.00 | 21425.00 | 11.15 | 0.00 | 0.00 | 0.00 | 4000.00 | 0.00 |
| S000185 | scott-va | Robert C. "Bobby" Scott | VA | VA-03 | House | D | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| S000250 | sessions | Pete Sessions | TX | TX-17 | House | R | 0.00 | 0.00 | 0.00 | 0.00 | 2500.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| S000344 | sherman | Brad Sherman | CA | CA-32 | House | D | 0.00 | 0.00 | 0.00 | 3800.00 | 0.00 | 0.00 | 1000.00 | 0.00 | 4000.00 | 0.00 |
| S000510 | smith | Adam Smith | WA | WA-09 | House | D | 65000.00 | 7030.00 | 54217.00 | 1000.00 | 6548.00 | 2000.00 | 2000.00 | 7500.00 | 0.00 | 15000.00 |
| S000522 | smith-nj | Christopher H. Smith | NJ | NJ-04 | House | R | 0.00 | 2500.00 | 0.00 | 500.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| S000929 | spartz | Victoria Spartz | IN | IN-05 | House | R | 0.00 | 0.00 | 0.00 | 0.00 | 500.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| S001145 | schakowsky | Janice D. Schakowsky | IL | IL-09 | House | D | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| S001148 | simpson | Michael K. Simpson | ID | ID-02 | House | R | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| S001150 | schiff | Adam B. Schiff | CA | CA-S1 | Senate | D | 99500.00 | 6291.00 | 1325.50 | 733.34 | 1621.00 | 3500.00 | 10000.00 | 0.00 | 5000.00 | 5000.00 |
| S001156 | sanchez | Linda T. Sánchez | CA | CA-38 | House | D | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 6000.00 | 5000.00 | 1000.00 | 2000.00 |
| S001159 | strickland | Marilyn Strickland | WA | WA-10 | House | D | 37500.00 | 1000.00 | 9882.90 | 1000.00 | 11348.09 | 0.00 | 4500.00 | 5000.00 | 1000.00 | 7500.00 |
| S001172 | smith-ne | Adrian Smith | NE | NE-03 | House | R | 0.00 | 2000.00 | 0.00 | 0.00 | 0.00 | 0.00 | 5000.00 | 3500.00 | 0.00 | 4000.00 |
| S001176 | scalise | Steve Scalise | LA | LA-01 | House | R | 0.00 | 9397.50 | 22159.00 | 0.00 | 3431.28 | 0.00 | 20000.00 | 0.00 | 7500.00 | 20000.00 |
| S001181 | shaheen | Jeanne Shaheen | NH | NH-S2 | Senate | D | 0.00 | 15.00 | 2000.00 | 0.00 | 250.00 | 0.00 | 0.00 | 5000.00 | 0.00 | 0.00 |
| S001183 | schweikert | David Schweikert | AZ | AZ-01 | House | R | 0.00 | 0.00 | 0.00 | 0.00 | 6.70 | 0.00 | 3000.00 | 0.00 | 0.00 | 1000.00 |
| S001184 | scott | Tim Scott | SC | SC-S3 | Senate | R | 75000.00 | 0.00 | 131.25 | 0.00 | 841.34 | 0.00 | 10000.00 | 0.00 | 10000.00 | 2500.00 |
| S001185 | sewell | Terri A. Sewell | AL | AL-07 | House | D | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 2500.00 | 1000.00 | 5000.00 | 5500.00 |
| S001188 | stutzman | Marlin A. Stutzman | IN | IN-03 | House | R | 0.00 | 0.00 | 2041.02 | 0.00 | 62.96 | 0.00 | 0.00 | 0.00 | 2000.00 | 0.00 |
| S001189 | scott-ga | Austin Scott | GA | GA-08 | House | R | 0.00 | 0.00 | 0.00 | 0.00 | 250.00 | 0.00 | 0.00 | 0.00 | 2500.00 | 0.00 |
| S001190 | schneider | Bradley Scott Schneider | IL | IL-10 | House | D | 0.00 | 3500.00 | 0.00 | 500.00 | 3505.00 | 0.00 | 11000.00 | 0.00 | 5000.00 | 8000.00 |
| S001194 | schatz | Brian Schatz | HI | HI-S3 | Senate | D | 62500.00 | 100.00 | 9375.00 | 0.00 | 150.00 | 3500.00 | 10000.00 | 5000.00 | 2500.00 | 10000.00 |
| S001195 | smith-mo | Jason Smith | MO | MO-08 | House | R | 0.00 | 40250.00 | 0.00 | 0.00 | 24.70 | 0.00 | 15000.00 | 0.00 | 3000.00 | 8000.00 |
| S001196 | stefanik | Elise M. Stefanik | NY | NY-21 | House | R | 0.00 | 248.59 | 10.00 | 0.00 | 1725.30 | 0.00 | 2500.00 | 0.00 | 0.00 | 0.00 |
| S001198 | sullivan | Dan Sullivan | AK | AK-S2 | Senate | R | 132000.00 | 7000.00 | 400.00 | 17800.00 | 369.34 | 0.00 | 14000.00 | 10000.00 | 10000.00 | 7500.00 |
| S001199 | smucker | Lloyd Smucker | PA | PA-11 | House | R | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 8000.00 | 0.00 | 0.00 | 3500.00 |
| S001200 | soto | Darren Soto | FL | FL-09 | House | D | 38500.00 | 4000.00 | 1001.78 | 76.93 | 360.00 | 0.00 | 5000.00 | 4000.00 | 0.00 | 0.00 |
| S001201 | suozzi | Thomas R. Suozzi | NY | NY-03 | House | D | 3500.00 | 8201.47 | 22262.77 | 1326.92 | 3567.64 | 0.00 | 4500.00 | 1000.00 | 2500.00 | 7000.00 |
| S001203 | smith-mn | Tina Smith | MN | MN-S2 | Senate | D | 0.00 | 0.00 | 0.00 | 0.00 | 255.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| S001205 | scanlon | Mary Gay Scanlon | PA | PA-05 | House | D | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 2000.00 | 1000.00 | 0.00 |
| S001208 | slotkin | Elissa Slotkin | MI | MI-S1 | Senate | D | 5500.00 | 905.80 | 1059.75 | 0.00 | 1372.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| S001211 | stanton | Greg Stanton | AZ | AZ-04 | House | D | 2500.00 | 0.00 | 1100.00 | 0.00 | 275.00 | 0.00 | 3000.00 | 0.00 | 0.00 | 3500.00 |
| S001212 | stauber | Pete Stauber | MN | MN-08 | House | R | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 10000.00 | 0.00 | 0.00 | 2500.00 |
| S001213 | steil | Bryan Steil | WI | WI-01 | House | R | 0.00 | 0.00 | 7000.00 | 0.00 | 1575.05 | 0.00 | 4000.00 | 10000.00 | 10000.00 | 4500.00 |
| S001214 | steube | W. Gregory Steube | FL | FL-17 | House | R | 3500.00 | 0.00 | 0.00 | 1875.00 | 250.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| S001215 | stevens | Haley M. Stevens | MI | MI-11 | House | D | 0.00 | 10714.00 | 6570.00 | 10000.00 | 8001.67 | 0.00 | 5000.00 | 2500.00 | 3500.00 | 0.00 |
| S001216 | schrier | Kim Schrier | WA | WA-08 | House | D | 34000.00 | 7617.75 | 24996.00 | 0.00 | 13901.50 | 0.00 | 5000.00 | 1500.00 | 0.00 | 0.00 |
| S001217 | scott-fl | Rick Scott | FL | FL-S1 | Senate | R | 0.00 | 2.50 | 0.00 | 0.00 | 18.70 | 2500.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| S001218 | stansbury | Melanie A. Stansbury | NM | NM-01 | House | D | 0.00 | 660.00 | 205.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 1000.00 |
| S001220 | strong | Dale W. Strong | AL | AL-05 | House | R | 0.00 | 1000.00 | 0.00 | 1667.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 2000.00 |
| S001221 | scholten | Hillary J. Scholten | MI | MI-03 | House | D | 0.00 | 200.00 | 500.00 | 0.00 | 500.00 | 0.00 | 1000.00 | 0.00 | 0.00 | 4000.00 |
| S001223 | sykes | Emilia Strong Sykes | OH | OH-13 | House | D | 5000.00 | 4226.14 | 6347.98 | 500.00 | 1068.64 | 0.00 | 2000.00 | 0.00 | 1000.00 | 2000.00 |
| S001224 | self | Keith Self | TX | TX-03 | House | R | 0.00 | 0.00 | 0.00 | 0.00 | 10.42 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| S001225 | sorensen | Eric Sorensen | IL | IL-17 | House | D | 0.00 | 1865.00 | 0.00 | 0.00 | 12.50 | 0.00 | 1000.00 | 0.00 | 1000.00 | 2000.00 |
| S001226 | salinas | Andrea Salinas | OR | OR-06 | House | D | 25500.00 | 4625.00 | 0.00 | 0.00 | 115.00 | 0.00 | 1000.00 | 0.00 | 2000.00 | 5000.00 |
| S001227 | schmitt | Eric Schmitt | MO | MO-S3 | Senate | R | 60123.00 | 0.00 | 3500.00 | 0.00 | 215.65 | 1000.00 | 5000.00 | 5000.00 | 5000.00 | 7500.00 |
| S001228 | schmidt | Derek Schmidt | KS | KS-02 | House | R | 0.00 | 0.00 | 0.00 | 0.00 | 38.50 | 0.00 | 1000.00 | 0.00 | 4000.00 | 0.00 |
| S001229 | shreve | Jefferson Shreve | IN | IN-06 | House | R | 3500.00 | 0.00 | 0.00 | 0.00 | 0.50 | 0.00 | 0.00 | 1500.00 | 0.00 | 2000.00 |
| S001230 | subramanyam | Suhas Subramanyam | VA | VA-10 | House | D | 0.00 | 7600.00 | 0.00 | 0.00 | 1045.00 | 0.00 | 1000.00 | 0.00 | 0.00 | 2000.00 |
| S001231 | simon | Lateefah Simon | CA | CA-12 | House | D | 3500.00 | 893.33 | 514.84 | 0.00 | 1000.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| S001232 | sheehy | Tim Sheehy | MT | MT-S1 | Senate | R | 52000.00 | 0.00 | 17548.75 | 0.00 | 10.00 | 3500.00 | 1000.00 | 10000.00 | 5000.00 | 9500.00 |
| T000165 | tiffany | Thomas P. Tiffany | WI | WI-07 | House | R | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| T000193 | thompson | Bennie G. Thompson | MS | MS-02 | House | D | 0.00 | 100.00 | 0.00 | 0.00 | 0.00 | 0.00 | 2000.00 | 7500.00 | 1500.00 | 2000.00 |
| T000250 | thune | John Thune | SD | SD-S3 | Senate | R | 108000.00 | 0.20 | 12000.01 | 0.00 | 95.49 | 0.00 | 10000.00 | 10000.00 | 15000.00 | 10000.00 |
| T000278 | tuberville | Tommy Tuberville | AL | AL-S2 | Senate | R | 0.00 | 10.41 | 0.00 | 0.00 | 122.93 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| T000460 | thompson-ca | Mike Thompson | CA | CA-04 | House | D | 0.00 | 0.00 | 0.00 | 0.00 | 2000.00 | 0.00 | 5000.00 | 0.00 | 2000.00 | 4500.00 |
| T000463 | turner | Michael R. Turner | OH | OH-10 | House | R | 0.00 | 1.67 | 9.20 | 0.00 | 504.32 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| T000467 | thompson-pa | Glenn Thompson | PA | PA-15 | House | R | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 5000.00 | 5000.00 |
| T000468 | titus | Dina Titus | NV | NV-01 | House | D | 0.00 | 0.00 | 0.00 | 76.92 | 0.00 | 0.00 | 1000.00 | 0.00 | 0.00 | 4000.00 |
| T000469 | tonko | Paul Tonko | NY | NY-20 | House | D | 5000.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 3000.00 | 2000.00 | 0.00 | 0.00 |
| T000472 | takano | Mark Takano | CA | CA-39 | House | D | 0.00 | 3010.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| T000474 | torres | Norma J. Torres | CA | CA-35 | House | D | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 2000.00 | 1000.00 | 0.00 | 1000.00 |
| T000476 | tillis | Thom Tillis | NC | NC-S2 | Senate | R | 0.00 | 0.00 | 0.00 | 0.00 | 5.17 | 0.00 | 3500.00 | 2500.00 | 0.00 | 5000.00 |
| T000478 | tenney | Claudia Tenney | NY | NY-24 | House | R | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 1000.00 |
| T000480 | timmons | William R. Timmons IV | SC | SC-04 | House | R | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 7000.00 | 0.00 |
| T000481 | tlaib | Rashida Tlaib | MI | MI-12 | House | D | 3500.00 | 7114.50 | 22487.20 | 0.00 | 5367.83 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| T000482 | trahan | Lori Trahan | MA | MA-03 | House | D | 43500.00 | 0.00 | 0.00 | 0.00 | 0.00 | 3500.00 | 5000.00 | 1000.00 | 0.00 | 0.00 |
| T000486 | torres-ny | Ritchie Torres | NY | NY-15 | House | D | 0.00 | 9797.64 | 100.00 | 13750.00 | 125.00 | 0.00 | 0.00 | 0.00 | 5000.00 | 0.00 |
| T000487 | tokuda | Jill N. Tokuda | HI | HI-02 | House | D | 44500.00 | 2500.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| T000488 | thanedar | Shri Thanedar | MI | MI-13 | House | D | 0.00 | 45.00 | 0.00 | 0.00 | 505.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| T000490 | taylor | David J. Taylor | OH | OH-02 | House | R | 0.00 | 0.00 | 0.00 | 0.00 | 45.13 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| T000491 | tran | Derek Tran | CA | CA-45 | House | D | 31500.00 | 3206.53 | 2479.83 | 330.51 | 782.84 | 1500.00 | 3000.00 | 2000.00 | 0.00 | 5000.00 |
| U000040 | underwood | Lauren Underwood | IL | IL-14 | House | D | 0.00 | 338.00 | 3625.00 | 0.00 | 83.75 | 0.00 | 0.00 | 1000.00 | 0.00 | 0.00 |
| V000081 | velazquez | Nydia M. Velázquez | NY | NY-07 | House | D | 0.00 | 10.00 | 502.10 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| V000128 | vanhollen | Chris Van Hollen | MD | MD-S3 | Senate | D | 84000.00 | 2864.17 | 2145.00 | 0.00 | 2917.00 | 0.00 | 0.00 | 0.00 | 0.00 | 5000.00 |
| V000129 | valadao | David G. Valadao | CA | CA-22 | House | R | 0.00 | 0.00 | 12.93 | 1350.00 | 1501.79 | 0.00 | 6000.00 | 2500.00 | 0.00 | 5000.00 |
| V000130 | vargas | Juan Vargas | CA | CA-52 | House | D | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| V000131 | veasey | Marc A. Veasey | TX | TX-33 | House | D | 0.00 | 0.00 | 0.00 | 0.00 | 4.00 | 0.00 | 3500.00 | 1000.00 | 0.00 | 0.00 |
| V000133 | vandrew | Jefferson Van Drew | NJ | NJ-02 | House | R | 0.00 | 0.00 | 0.00 | 1000.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| V000134 | vanduyne | Beth Van Duyne | TX | TX-24 | House | R | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 4500.00 | 0.00 | 2000.00 | 2500.00 |
| V000135 | vanorden | Derrick Van Orden | WI | WI-03 | House | R | 0.00 | 1.66 | 227.39 | 0.00 | 756.73 | 0.00 | 8000.00 | 0.00 | 0.00 | 0.00 |
| V000136 | vasquez | Gabe Vasquez | NM | NM-02 | House | D | 23500.00 | 1313.43 | 3738.41 | 76.92 | 3863.64 | 0.00 | 1000.00 | 2000.00 | 1000.00 | 8000.00 |
| V000138 | vindman | Eugene Simon Vindman | VA | VA-07 | House | D | 6000.00 | 5532.22 | 3375.65 | 76.92 | 2296.64 | 0.00 | 1000.00 | 1000.00 | 1000.00 | 2000.00 |
| V000139 | vanepps | Matt Van Epps | TN | TN-07 | House | R | 0.00 | 0.00 | 0.00 | 0.00 | 1198.18 | 0.00 | 2500.00 | 0.00 | 0.00 | 0.00 |
| W000187 | waters | Maxine Waters | CA | CA-43 | House | D | 0.00 | 0.00 | 25.00 | 0.00 | 52.50 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| W000437 | wicker | Roger F. Wicker | MS | MS-S1 | Senate | R | 112000.00 | 1000.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 10000.00 | 0.00 | 10000.00 |
| W000779 | wyden | Ron Wyden | OR | OR-S3 | Senate | D | 67000.00 | 110.00 | 0.00 | 0.00 | 90.00 | 0.00 | 5000.00 | 5000.00 | 0.00 | 10000.00 |
| W000788 | williams | Nikema Williams | GA | GA-05 | House | D | 0.00 | 50.00 | 25.00 | 0.00 | 0.00 | 0.00 | 3000.00 | 0.00 | 2000.00 | 1500.00 |
| W000790 | warnock | Raphael G. Warnock | GA | GA-S3 | Senate | D | 50000.00 | 3877.78 | 4070.00 | 0.00 | 538.09 | 2500.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| W000795 | wilson-sc | Joe Wilson | SC | SC-02 | House | R | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| W000797 | schultz | Debbie Wasserman Schultz | FL | FL-25 | House | D | 0.00 | 4000.00 | 0.00 | 0.00 | 6.00 | 0.00 | 10000.00 | 0.00 | 3000.00 | 0.00 |
| W000798 | walberg | Tim Walberg | MI | MI-05 | House | R | 0.00 | 0.00 | 0.00 | 0.00 | 1041.02 | 0.00 | 0.00 | 0.00 | 0.00 | 8500.00 |
| W000800 | welch | Peter Welch | VT | VT-S3 | Senate | D | 5000.00 | 1010.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| W000802 | whitehouse | Sheldon Whitehouse | RI | RI-S1 | Senate | D | 0.00 | 3525.00 | 5000.00 | 0.00 | 100.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| W000804 | wittman | Robert J. Wittman | VA | VA-01 | House | R | 39287.11 | 0.00 | 7000.00 | 1000.00 | 501.14 | 3500.00 | 4000.00 | 0.00 | 0.00 | 10000.00 |
| W000805 | warner | Mark R. Warner | VA | VA-S2 | Senate | D | 133100.00 | 96487.50 | 59561.00 | 104400.00 | 35850.00 | 2500.00 | 17500.00 | 15000.00 | 15000.00 | 20000.00 |
| W000806 | webster | Daniel Webster | FL | FL-11 | House | R | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| W000808 | wilson | Frederica S. Wilson | FL | FL-24 | House | D | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| W000809 | womack | Steve Womack | AR | AR-03 | House | R | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 1000.00 | 2000.00 | 0.00 |
| W000812 | wagner | Ann Wagner | MO | MO-02 | House | R | 0.00 | 0.00 | 0.00 | 0.00 | 81.00 | 0.00 | 0.00 | 0.00 | 4000.00 | 1000.00 |
| W000814 | weber | Randy K. Weber, Sr. | TX | TX-14 | House | R | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| W000816 | williams-tx | Roger Williams | TX | TX-25 | House | R | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 2000.00 | 0.00 |
| W000817 | warren | Elizabeth Warren | MA | MA-S1 | Senate | D | 0.00 | 5042.34 | 1047.00 | 0.00 | 2133.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| W000821 | westerman | Bruce Westerman | AR | AR-04 | House | R | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 5000.00 | 2000.00 | 0.00 | 2000.00 |
| W000822 | coleman | Bonnie Watson Coleman | NJ | NJ-12 | House | D | 0.00 | 50.00 | 2.10 | 0.00 | 20.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| W000829 | wied | Tony Wied | WI | WI-08 | House | R | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 1000.00 |
| W000830 | whitesides | George Whitesides | CA | CA-27 | House | D | 28500.00 | 13331.86 | 6474.53 | 4500.00 | 701.00 | 0.00 | 4000.00 | 2000.00 | 0.00 | 6000.00 |
| W000831 | walkinshaw | James R. Walkinshaw | VA | VA-11 | House | D | 0.00 | 6600.00 | 500.00 | 0.00 | 8623.00 | 0.00 | 4000.00 | 2000.00 | 1000.00 | 5000.00 |
| W000832 | wahab | Aisha Wahab | CA | CA-14 | House | D | 14000.00 | 8893.32 | 383.33 | 0.00 | 396.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 |
| Y000064 | young | Todd Young | IN | IN-S3 | Senate | R | 0.00 | 7000.00 | 10000.00 | 5300.00 | 0.00 | 0.00 | 12500.00 | 5000.00 | 0.00 | 10000.00 |
| Y000067 | yakym | Rudy Yakym III | IN | IN-02 | House | R | 25000.00 | 0.00 | 120.00 | 1000.00 | 5689.81 | 1000.00 | 1000.00 | 1000.00 | 1000.00 | 10000.00 |
| Z000018 | zinke | Ryan K. Zinke | MT | MT-01 | House | R | 0.00 | 0.00 | 800.00 | 0.00 | 682.38 | 0.00 | 4000.00 | 0.00 | 0.00 | 0.00 |
