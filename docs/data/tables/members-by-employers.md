# Members by number of employers

Table `members-by-employers` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One member on the roster, with the number of the 21 employers whose people gave to the member’s own committees.

Note: Personal gifts dated Jan. 1, 2025 or later, in filings received through Dec. 9, 2026, after matched refunds. Each is the giver’s own money. The employer match is that of WG2, the source of giving-by-employer. A gift that two reports print counts once, and refunds the study missed or took off twice are corrected, as in counted_once_usd there. In the column employers a gift of any size counts. employers_200 and employers_1000 need that much in all from one employer’s people. Zero means no counted gift to the member’s own committees. The sums leave out joint fundraising gifts, so they differ from two-companies-by-member. The study’s public list names the member behind each leadership PAC. Four of those PACs, with $92,500 in all, carry no leadership mark in the FEC records read (Warnock, Foster, Lankford and Sheehy).

- Rows: 533
- CSV: [members-by-employers.csv](members-by-employers.csv)
- Key: `member_key`
- Shown on the site at: `#/analysis/employers-by-member`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| bioguide | members | bioguide | 533 | 0 |
| member_key | two-companies-by-member | member_key | 533 | 0 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| member_key | id | The site’s key for the member. |
| bioguide | id | Congressional Bioguide identifier. |
| member | string | Name of the member. |
| chamber | string | House or Senate. |
| state | string | Two-letter postal code. |
| party | string | Party on the roster date. D means Democrat, R Republican and I independent. |
| employers | integer | How many of the 21 employers have a net gift above zero to the member’s own committees. |
| employers_200 | integer | How many of the 21 employers have net gifts of $200 or more in all. |
| employers_1000 | integer | How many of the 21 employers have net gifts of $1,000 or more in all. |
| committees_usd | usd | campaign_usd plus leadership_usd. |
| campaign_usd | usd | Net gifts from people at all 21 employers to the member’s own campaign committees. |
| leadership_usd | usd | Net gifts from people at all 21 employers to the member’s leadership PAC. |
| gifts | integer | Gift lines counted, before refunds, also gifts refunded in full. |
| largest_employer | string | Employer whose people gave the most to these committees. Blank if none gave. |
| largest_employer_usd | usd | What people at that employer gave. Blank if none gave. |

## Rows

All 533 rows.

| member_key | bioguide | member | chamber | state | party | employers | employers_200 | employers_1000 | committees_usd | campaign_usd | leadership_usd | gifts | largest_employer | largest_employer_usd |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| adams | A000370 | Alma S. Adams | House | NC | D | 2 | 0 | 0 | 45.00 | 45.00 | 0.00 | 5 | Microsoft | 25.00 |
| aderholt | A000055 | Robert B. Aderholt | House | AL | R | 0 | 0 | 0 | 0.00 | 0.00 | 0.00 | 0 |  |  |
| aguilar | A000371 | Pete Aguilar | House | CA | D | 17 | 10 | 8 | 42823.00 | 28639.50 | 14183.50 | 150 | JPMorgan Chase | 16000.00 |
| alford | A000379 | Mark Alford | House | MO | R | 0 | 0 | 0 | 0.00 | 0.00 | 0.00 | 0 |  |  |
| allen | A000372 | Rick W. Allen | House | GA | R | 1 | 0 | 0 | 5.00 | 5.00 | 0.00 | 1 | Walmart | 5.00 |
| alsobrooks | A000382 | Angela D. Alsobrooks | Senate | MD | D | 9 | 3 | 2 | 2946.59 | 1946.59 | 1000.00 | 79 | Nvidia | 1255.00 |
| amo | A000380 | Gabe Amo | House | RI | D | 9 | 9 | 6 | 36070.00 | 21070.00 | 15000.00 | 41 | Anthropic | 29250.00 |
| amodei | A000369 | Mark E. Amodei | House | NV | R | 0 | 0 | 0 | 0.00 | 0.00 | 0.00 | 0 |  |  |
| ansari | A000381 | Yassamin Ansari | House | AZ | D | 14 | 7 | 4 | 17813.50 | 17813.50 | 0.00 | 73 | JPMorgan Chase | 7500.00 |
| armstrong | A000383 | Alan Armstrong | Senate | OK | R | 0 | 0 | 0 | 0.00 | 0.00 | 0.00 | 0 |  |  |
| arrington | A000375 | Jodey C. Arrington | House | TX | R | 1 | 0 | 0 | 5.00 | 5.00 | 0.00 | 1 | AT&T | 5.00 |
| auchincloss | A000148 | Jake Auchincloss | House | MA | D | 9 | 6 | 4 | 20337.65 | 15337.65 | 5000.00 | 16 | Anthropic | 12250.00 |
| babin | B001291 | Brian Babin | House | TX | R | 1 | 1 | 1 | 1000.00 | 1000.00 | 0.00 | 2 | Boeing | 1000.00 |
| bacon | B001298 | Don Bacon | House | NE | R | 4 | 1 | 1 | 1253.37 | 1253.37 | 0.00 | 23 | Comcast | 1250.00 |
| baird | B001307 | James R. Baird | House | IN | R | 2 | 0 | 0 | 89.75 | 89.75 | 0.00 | 5 | Google | 47.00 |
| balderson | B001306 | Troy Balderson | House | OH | R | 2 | 2 | 1 | 4000.00 | 4000.00 | 0.00 | 2 | Google | 3500.00 |
| baldwin | B001230 | Tammy Baldwin | Senate | WI | D | 17 | 7 | 2 | 11864.94 | 6864.94 | 5000.00 | 265 | Anthropic | 7500.00 |
| balint | B001318 | Becca Balint | House | VT | D | 8 | 4 | 3 | 25571.55 | 15571.55 | 10000.00 | 39 | Anthropic | 20500.00 |
| banks | B001299 | Jim Banks | Senate | IN | R | 8 | 5 | 4 | 18121.10 | 15621.10 | 2500.00 | 19 | Anthropic | 10500.00 |
| barr | B001282 | Andy Barr | House | KY | R | 10 | 5 | 3 | 38943.91 | 38943.91 | 0.00 | 302 | JPMorgan Chase | 24731.42 |
| barragan | B001300 | Nanette Diaz Barragán | House | CA | D | 1 | 1 | 1 | 1000.00 | 1000.00 | 0.00 | 1 | AT&T | 1000.00 |
| barrasso | B001261 | John Barrasso | Senate | WY | R | 3 | 2 | 1 | 1412.50 | 412.50 | 1000.00 | 30 | Apple | 1000.00 |
| barrett | B001321 | Tom Barrett | House | MI | R | 10 | 1 | 1 | 1632.14 | 1632.14 | 0.00 | 49 | Goldman Sachs | 1350.00 |
| baumgartner | B001322 | Michael Baumgartner | House | WA | R | 3 | 2 | 2 | 8292.52 | 8292.52 | 0.00 | 11 | Microsoft | 7250.00 |
| bean | B001314 | Aaron Bean | House | FL | R | 0 | 0 | 0 | 0.00 | 0.00 | 0.00 | 0 |  |  |
| beatty | B001281 | Joyce Beatty | House | OH | D | 5 | 1 | 1 | 1887.50 | 1887.50 | 0.00 | 6 | Goldman Sachs | 1750.00 |
| begich | B001323 | Nicholas J. Begich III | House | AK | R | 10 | 4 | 0 | 1849.56 | 1849.56 | 0.00 | 189 | Walmart | 623.49 |
| bell | B001324 | Wesley Bell | House | MO | D | 5 | 4 | 3 | 25852.00 | 25852.00 | 0.00 | 54 | Boeing | 18527.00 |
| bennet | B001267 | Michael F. Bennet | Senate | CO | D | 4 | 1 | 1 | 3765.00 | 3765.00 | 0.00 | 11 | Google | 3510.00 |
| bentz | B000668 | Cliff Bentz | House | OR | R | 2 | 2 | 1 | 4000.00 | 4000.00 | 0.00 | 2 | Google | 3500.00 |
| bera | B001287 | Ami Bera | House | CA | D | 3 | 1 | 1 | 2265.00 | 2265.00 | 0.00 | 9 | Apple | 2150.00 |
| bergman | B001301 | Jack Bergman | House | MI | R | 0 | 0 | 0 | 0.00 | 0.00 | 0.00 | 0 |  |  |
| beyer | B001292 | Donald S. Beyer, Jr. | House | VA | D | 4 | 3 | 3 | 50507.69 | 40507.69 | 10000.00 | 17 | Anthropic | 45000.00 |
| bice | B000740 | Stephanie I. Bice | House | OK | R | 3 | 2 | 1 | 3024.63 | 3024.63 | 0.00 | 7 | Amazon | 2500.00 |
| biggs | B001302 | Andy Biggs | House | AZ | R | 0 | 0 | 0 | 0.00 | 0.00 | 0.00 | 0 |  |  |
| biggs-sc | B001325 | Sheri Biggs | House | SC | R | 2 | 0 | 0 | 0.54 | 0.54 | 0.00 | 8 | Amazon | 0.48 |
| bilirakis | B001257 | Gus M. Bilirakis | House | FL | R | 1 | 1 | 1 | 1000.00 | 1000.00 | 0.00 | 1 | AT&T | 1000.00 |
| bishop | B000490 | Sanford D. Bishop, Jr. | House | GA | D | 4 | 2 | 1 | 2275.00 | 2275.00 | 0.00 | 4 | Microsoft | 2000.00 |
| blackburn | B001243 | Marsha Blackburn | Senate | TN | R | 6 | 0 | 0 | 91.73 | 91.73 | 0.00 | 12 | Boeing | 50.00 |
| blair | B001328 | Everton Blair Jr. | House | GA | D | 17 | 8 | 6 | 26597.33 | 26597.33 | 0.00 | 157 | AT&T | 5656.00 |
| blumenthal | B001277 | Richard Blumenthal | Senate | CT | D | 10 | 3 | 2 | 39132.11 | 23482.11 | 15650.00 | 38 | Anthropic | 36000.00 |
| bluntrochester | B001303 | Lisa Blunt Rochester | Senate | DE | D | 11 | 5 | 3 | 12424.36 | 1874.36 | 10550.00 | 85 | Meta | 5050.00 |
| boebert | B000825 | Lauren Boebert | House | CO | R | 6 | 3 | 0 | 1019.74 | 1019.74 | 0.00 | 60 | Walmart | 414.08 |
| bonamici | B001278 | Suzanne Bonamici | House | OR | D | 2 | 2 | 2 | 3290.00 | 3290.00 | 0.00 | 26 | Intel | 2290.00 |
| booker | B001288 | Cory A. Booker | Senate | NJ | D | 21 | 19 | 16 | 85662.82 | 80662.82 | 5000.00 | 1793 | Google | 20923.61 |
| boozman | B001236 | John Boozman | Senate | AR | R | 1 | 1 | 1 | 1500.00 | 1500.00 | 0.00 | 1 | Meta | 1500.00 |
| bost | B001295 | Mike Bost | House | IL | R | 1 | 1 | 0 | 500.00 | 500.00 | 0.00 | 1 | Goldman Sachs | 500.00 |
| boyle | B001296 | Brendan F. Boyle | House | PA | D | 3 | 1 | 1 | 3635.65 | 3635.65 | 0.00 | 9 | Comcast | 3600.00 |
| brecheen | B001317 | Josh Brecheen | House | OK | R | 0 | 0 | 0 | 0.00 | 0.00 | 0.00 | 0 |  |  |
| bresnahan | B001327 | Robert P. Bresnahan, Jr. | House | PA | R | 13 | 1 | 1 | 2320.49 | 2320.49 | 0.00 | 137 | Comcast | 2006.67 |
| britt | B001319 | Katie Boyd Britt | Senate | AL | R | 12 | 6 | 4 | 29842.57 | 8842.57 | 21000.00 | 177 | Anthropic | 15000.00 |
| brown | B001313 | Shontel M. Brown | House | OH | D | 3 | 0 | 0 | 23.00 | 23.00 | 0.00 | 4 | Walmart | 10.00 |
| brownley | B001285 | Julia Brownley | House | CA | D | 15 | 7 | 0 | 3072.44 | 10.00 | 3062.44 | 258 | Lockheed Martin | 549.68 |
| buchanan | B001260 | Vern Buchanan | House | FL | R | 1 | 1 | 1 | 3500.00 | 3500.00 | 0.00 | 1 | Microsoft | 3500.00 |
| budd | B001305 | Ted Budd | Senate | NC | R | 6 | 3 | 3 | 30608.62 | 30608.62 | 0.00 | 42 | Google | 23287.12 |
| budzinski | B001315 | Nikki Budzinski | House | IL | D | 12 | 7 | 5 | 14651.00 | 14651.00 | 0.00 | 30 | Google | 6100.00 |
| burchett | B001309 | Tim Burchett | House | TN | R | 15 | 7 | 0 | 4016.51 | 4016.51 | 0.00 | 153 | Boeing | 780.98 |
| burlison | B001316 | Eric Burlison | House | MO | R | 5 | 1 | 0 | 537.97 | 537.97 | 0.00 | 69 | Walmart | 422.11 |
| bynum | B001326 | Janelle S. Bynum | House | OR | D | 17 | 10 | 8 | 22519.17 | 22519.17 | 0.00 | 226 | Microsoft | 4947.39 |
| calvert | C000059 | Ken Calvert | House | CA | R | 7 | 4 | 3 | 22163.72 | 22163.72 | 0.00 | 48 | Boeing | 12000.64 |
| cammack | C001039 | Kat Cammack | House | FL | R | 7 | 1 | 1 | 1132.65 | 1132.65 | 0.00 | 14 | Google | 1000.00 |
| cantwell | C000127 | Maria Cantwell | Senate | WA | D | 11 | 9 | 4 | 17093.50 | 17093.50 | 0.00 | 157 | Boeing | 5507.00 |
| capito | C001047 | Shelley Moore Capito | Senate | WV | R | 9 | 8 | 8 | 97199.40 | 97199.40 | 0.00 | 79 | Anthropic | 54000.00 |
| carbajal | C001112 | Salud O. Carbajal | House | CA | D | 2 | 1 | 1 | 1100.00 | 1100.00 | 0.00 | 3 | AT&T | 1000.00 |
| carey | C001126 | Mike Carey | House | OH | R | 3 | 1 | 1 | 2060.00 | 2060.00 | 0.00 | 3 | Google | 2000.00 |
| carson | C001072 | André Carson | House | IN | D | 4 | 0 | 0 | 102.20 | 102.20 | 0.00 | 20 | Google | 35.00 |
| carter | C001125 | Troy A. Carter | House | LA | D | 7 | 5 | 3 | 15140.00 | 15140.00 | 0.00 | 14 | Anthropic | 10500.00 |
| carter-ga | C001103 | Earl L. "Buddy" Carter | House | GA | R | 8 | 2 | 1 | 3159.96 | 3159.96 | 0.00 | 84 | Boeing | 2000.00 |
| carter-tx | C001051 | John R. Carter | House | TX | R | 1 | 1 | 1 | 1000.00 | 1000.00 | 0.00 | 1 | Lockheed Martin | 1000.00 |
| casar | C001131 | Greg Casar | House | TX | D | 14 | 9 | 6 | 49902.72 | 49902.72 | 0.00 | 193 | Anthropic | 31500.00 |
| case | C001055 | Ed Case | House | HI | D | 1 | 1 | 0 | 305.00 | 305.00 | 0.00 | 8 | Google | 305.00 |
| cassidy | C001075 | Bill Cassidy | Senate | LA | R | 7 | 3 | 3 | 7986.45 | 7986.45 | 0.00 | 10 | Anthropic | 3500.00 |
| casten | C001117 | Sean Casten | House | IL | D | 7 | 5 | 2 | 9344.00 | 9344.00 | 0.00 | 87 | Intel | 7000.00 |
| castor | C001066 | Kathy Castor | House | FL | D | 17 | 9 | 7 | 53364.89 | 46864.89 | 6500.00 | 103 | Anthropic | 16303.42 |
| castro | C001091 | Joaquin Castro | House | TX | D | 5 | 3 | 0 | 1340.00 | 1340.00 | 0.00 | 13 | Comcast | 750.00 |
| chu | C001080 | Judy Chu | House | CA | D | 4 | 2 | 0 | 1061.00 | 1061.00 | 0.00 | 6 | Apple | 500.00 |
| ciscomani | C001133 | Juan Ciscomani | House | AZ | R | 14 | 2 | 0 | 1540.39 | 1540.39 | 0.00 | 224 | Goldman Sachs | 750.00 |
| cisneros | C001123 | Gilbert Ray Cisneros, Jr. | House | CA | D | 5 | 1 | 1 | 1574.00 | 1574.00 | 0.00 | 10 | AT&T | 1500.00 |
| clark | C001101 | Katherine M. Clark | House | MA | D | 14 | 9 | 6 | 54843.00 | 43218.00 | 11625.00 | 107 | Comcast | 16500.00 |
| clarke | C001067 | Yvette D. Clarke | House | NY | D | 8 | 5 | 5 | 29600.00 | 22100.00 | 7500.00 | 13 | Anthropic | 14000.00 |
| cleaver | C001061 | Emanuel Cleaver | House | MO | D | 8 | 3 | 2 | 5186.00 | 5186.00 | 0.00 | 22 | Anthropic | 3500.00 |
| cline | C001118 | Ben Cline | House | VA | R | 4 | 3 | 2 | 5061.45 | 5061.45 | 0.00 | 7 | Anthropic | 3500.00 |
| cloud | C001115 | Michael Cloud | House | TX | R | 4 | 2 | 0 | 493.34 | 493.34 | 0.00 | 40 | Walmart | 207.64 |
| clyburn | C000537 | James E. Clyburn | House | SC | D | 13 | 9 | 6 | 36143.50 | 35143.50 | 1000.00 | 36 | Anthropic | 17500.00 |
| clyde | C001116 | Andrew S. Clyde | House | GA | R | 1 | 1 | 0 | 500.00 | 500.00 | 0.00 | 1 | Nvidia | 500.00 |
| cohen | C001068 | Steve Cohen | House | TN | D | 1 | 0 | 0 | 25.00 | 25.00 | 0.00 | 1 | Amazon | 25.00 |
| cole | C001053 | Tom Cole | House | OK | R | 4 | 4 | 3 | 45400.00 | 45400.00 | 0.00 | 36 | Lockheed Martin | 37000.00 |
| coleman | W000822 | Bonnie Watson Coleman | House | NJ | D | 5 | 0 | 0 | 90.10 | 90.10 | 0.00 | 8 | Google | 50.00 |
| collins | C001035 | Susan M. Collins | Senate | ME | R | 18 | 12 | 9 | 61926.10 | 61926.10 | 0.00 | 313 | Goldman Sachs | 18000.00 |
| collins-ga | C001129 | Mike Collins | House | GA | R | 12 | 6 | 1 | 5744.99 | 5037.95 | 707.04 | 430 | Walmart | 3178.26 |
| comer | C001108 | James Comer | House | KY | R | 4 | 2 | 1 | 7160.04 | 7160.04 | 0.00 | 28 | Microsoft | 6600.00 |
| conaway | C001136 | Herbert C. Conaway, Jr. | House | NJ | D | 4 | 1 | 0 | 529.00 | 529.00 | 0.00 | 4 | Google | 500.00 |
| coons | C001088 | Christopher A. Coons | Senate | DE | D | 10 | 8 | 7 | 94034.67 | 79034.67 | 15000.00 | 119 | Lockheed Martin | 33600.00 |
| cornyn | C001056 | John Cornyn | Senate | TX | R | 12 | 7 | 7 | 34303.88 | 34303.88 | 0.00 | 27 | Microsoft | 11500.00 |
| correa | C001110 | J. Luis Correa | House | CA | D | 3 | 3 | 1 | 4250.00 | 4250.00 | 0.00 | 3 | Google | 3500.00 |
| costa | C001059 | Jim Costa | House | CA | D | 4 | 2 | 1 | 1325.00 | 1325.00 | 0.00 | 4 | Broadcom | 1000.00 |
| cotton | C001095 | Tom Cotton | Senate | AR | R | 13 | 8 | 7 | 70102.42 | 70102.42 | 0.00 | 120 | Anthropic | 38500.00 |
| courtney | C001069 | Joe Courtney | House | CT | D | 3 | 2 | 1 | 2955.00 | 2955.00 | 0.00 | 29 | Intel | 2500.00 |
| craig | C001119 | Angie Craig | House | MN | D | 19 | 15 | 11 | 72366.38 | 72366.38 | 0.00 | 295 | Anthropic | 32500.00 |
| cramer | C001096 | Kevin Cramer | Senate | ND | R | 7 | 4 | 2 | 15103.10 | 15103.10 | 0.00 | 127 | OpenAI | 7000.00 |
| crane | C001132 | Elijah Crane | House | AZ | R | 17 | 9 | 5 | 25550.31 | 25550.31 | 0.00 | 1228 | Walmart | 15577.83 |
| crank | C001137 | Jeff Crank | House | CO | R | 5 | 1 | 0 | 511.64 | 511.64 | 0.00 | 23 | Lockheed Martin | 350.00 |
| crapo | C000880 | Mike Crapo | Senate | ID | R | 0 | 0 | 0 | 0.00 | 0.00 | 0.00 | 0 |  |  |
| crawford | C001087 | Eric A. "Rick" Crawford | House | AR | R | 2 | 2 | 2 | 12500.00 | 12500.00 | 0.00 | 5 | Anthropic | 10500.00 |
| crenshaw | C001120 | Dan Crenshaw | House | TX | R | 3 | 2 | 2 | 5445.00 | 5445.00 | 0.00 | 16 | Anthropic | 3500.00 |
| crockett | C001130 | Jasmine Crockett | House | TX | D | 21 | 18 | 16 | 101473.99 | 100408.99 | 1065.00 | 3566 | Amazon | 13043.50 |
| crow | C001121 | Jason Crow | House | CO | D | 15 | 8 | 3 | 13941.51 | 13645.51 | 296.00 | 265 | Google | 7216.00 |
| cruz | C001098 | Ted Cruz | Senate | TX | R | 17 | 14 | 10 | 46386.52 | 32386.52 | 14000.00 | 878 | Anthropic | 12000.00 |
| cuellar | C001063 | Henry Cuellar | House | TX | D | 12 | 9 | 7 | 54764.79 | 54764.79 | 0.00 | 48 | Anthropic | 44500.00 |
| curtis | C001114 | John R. Curtis | Senate | UT | R | 1 | 1 | 1 | 6250.00 | 0.00 | 6250.00 | 9 | Comcast | 6250.00 |
| daines | D000618 | Steve Daines | Senate | MT | R | 4 | 0 | 0 | 205.38 | 205.38 | 0.00 | 30 | JPMorgan Chase | 180.00 |
| davids | D000629 | Sharice Davids | House | KS | D | 16 | 7 | 2 | 5980.08 | 5936.08 | 44.00 | 209 | AT&T | 1427.00 |
| davidson | D000626 | Warren Davidson | House | OH | R | 1 | 0 | 0 | 0.07 | 0.07 | 0.00 | 1 | Walmart | 0.07 |
| davis | D000230 | Donald G. Davis | House | NC | D | 18 | 13 | 8 | 41786.13 | 41786.13 | 0.00 | 218 | Google | 15103.16 |
| davis-il | D000096 | Danny K. Davis | House | IL | D | 0 | 0 | 0 | 0.00 | 0.00 | 0.00 | 0 |  |  |
| dean | D000631 | Madeleine Dean | House | PA | D | 10 | 5 | 3 | 26507.00 | 16507.00 | 10000.00 | 27 | Anthropic | 20500.00 |
| degette | D000197 | Diana DeGette | House | CO | D | 2 | 1 | 1 | 12175.00 | 7175.00 | 5000.00 | 6 | Anthropic | 12000.00 |
| delaney | M001232 | April McClain Delaney | House | MD | D | 6 | 4 | 4 | 31190.00 | 31190.00 | 0.00 | 14 | Anthropic | 14000.00 |
| delauro | D000216 | Rosa L. DeLauro | House | CT | D | 2 | 2 | 1 | 1250.00 | 1250.00 | 0.00 | 2 | Lockheed Martin | 1000.00 |
| delbene | D000617 | Suzan K. DelBene | House | WA | D | 17 | 9 | 7 | 98870.82 | 98238.32 | 632.50 | 456 | Anthropic | 30000.00 |
| deluzio | D000530 | Christopher R. Deluzio | House | PA | D | 18 | 12 | 5 | 20649.55 | 15649.55 | 5000.00 | 242 | Google | 5349.50 |
| desaulnier | D000623 | Mark DeSaulnier | House | CA | D | 1 | 1 | 1 | 1500.00 | 1500.00 | 0.00 | 2 | AT&T | 1500.00 |
| desjarlais | D000616 | Scott DesJarlais | House | TN | R | 0 | 0 | 0 | 0.00 | 0.00 | 0.00 | 0 |  |  |
| dexter | D000635 | Maxine Dexter | House | OR | D | 8 | 3 | 2 | 2949.50 | 2949.50 | 0.00 | 21 | Intel | 1375.00 |
| diazbalart | D000600 | Mario Diaz-Balart | House | FL | R | 2 | 2 | 2 | 6000.00 | 6000.00 | 0.00 | 6 | Boeing | 4000.00 |
| dingell | D000624 | Debbie Dingell | House | MI | D | 7 | 2 | 1 | 8285.00 | 8285.00 | 0.00 | 13 | Boeing | 7500.00 |
| doggett | D000399 | Lloyd Doggett | House | TX | D | 3 | 2 | 0 | 1010.00 | 1010.00 | 0.00 | 4 | Apple | 500.00 |
| donalds | D000032 | Byron Donalds | House | FL | R | 3 | 0 | 0 | 193.09 | 193.09 | 0.00 | 31 | Amazon | 121.75 |
| downing | D000634 | Troy Downing | House | MT | R | 6 | 3 | 0 | 840.15 | 840.15 | 0.00 | 103 | Walmart | 312.70 |
| duckworth | D000622 | Tammy Duckworth | Senate | IL | D | 18 | 12 | 5 | 15099.35 | 10099.35 | 5000.00 | 410 | Anthropic | 5000.00 |
| dunn | D000628 | Neal P. Dunn | House | FL | R | 0 | 0 | 0 | 0.00 | 0.00 | 0.00 | 0 |  |  |
| durbin | D000563 | Richard J. Durbin | Senate | IL | D | 3 | 0 | 0 | 87.09 | 87.09 | 0.00 | 6 | AT&T | 76.09 |
| edwards | E000246 | Chuck Edwards | House | NC | R | 1 | 0 | 0 | 20.84 | 20.84 | 0.00 | 4 | Amazon | 20.84 |
| elfreth | E000301 | Sarah Elfreth | House | MD | D | 6 | 1 | 1 | 1142.69 | 1142.69 | 0.00 | 8 | Microsoft | 1000.00 |
| ellzey | E000071 | Jake Ellzey | House | TX | R | 6 | 4 | 1 | 2572.64 | 1067.69 | 1504.95 | 350 | Walmart | 1441.29 |
| emmer | E000294 | Tom Emmer | House | MN | R | 13 | 8 | 5 | 26499.85 | 26499.85 | 0.00 | 235 | Boeing | 17400.46 |
| ernst | E000295 | Joni Ernst | Senate | IA | R | 5 | 2 | 0 | 552.88 | 552.88 | 0.00 | 40 | Walmart | 300.91 |
| escobar | E000299 | Veronica Escobar | House | TX | D | 4 | 1 | 0 | 670.00 | 670.00 | 0.00 | 6 | Comcast | 500.00 |
| espaillat | E000297 | Adriano Espaillat | House | NY | D | 3 | 1 | 0 | 400.00 | 400.00 | 0.00 | 3 | Comcast | 250.00 |
| estes | E000298 | Ron Estes | House | KS | R | 1 | 1 | 1 | 5500.00 | 5500.00 | 0.00 | 2 | Google | 5500.00 |
| evans | E000296 | Dwight Evans | House | PA | D | 1 | 1 | 1 | 1000.00 | 1000.00 | 0.00 | 1 | JPMorgan Chase | 1000.00 |
| evans-co | E000300 | Gabe Evans | House | CO | R | 14 | 3 | 1 | 2308.72 | 2308.72 | 0.00 | 181 | Meta | 1000.00 |
| ezell | E000235 | Mike Ezell | House | MS | R | 1 | 1 | 0 | 250.00 | 250.00 | 0.00 | 1 | Amazon | 250.00 |
| fallon | F000246 | Pat Fallon | House | TX | R | 1 | 1 | 1 | 7000.00 | 7000.00 | 0.00 | 2 | Anthropic | 7000.00 |
| fedorchak | F000482 | Julie Fedorchak | House | ND | R | 4 | 2 | 2 | 10500.55 | 10500.55 | 0.00 | 10 | Microsoft | 7000.00 |
| feenstra | F000446 | Randy Feenstra | House | IA | R | 1 | 0 | 0 | 0.01 | 0.01 | 0.00 | 1 | Walmart | 0.01 |
| fernandez | L000273 | Teresa Leger Fernandez | House | NM | D | 2 | 0 | 0 | 51.85 | 51.85 | 0.00 | 2 | Amazon | 50.00 |
| fetterman | F000479 | John Fetterman | Senate | PA | D | 16 | 11 | 1 | 7048.09 | 7048.09 | 0.00 | 346 | JPMorgan Chase | 2525.00 |
| fields | F000110 | Cleo Fields | House | LA | D | 12 | 1 | 0 | 979.50 | 979.50 | 0.00 | 48 | Meta | 225.00 |
| figures | F000481 | Shomari Figures | House | AL | D | 17 | 8 | 4 | 23646.33 | 23646.33 | 0.00 | 55 | Anthropic | 10111.12 |
| fine | F000484 | Randy Fine | House | FL | R | 14 | 1 | 0 | 1102.52 | 1102.52 | 0.00 | 85 | Walmart | 273.88 |
| finstad | F000475 | Brad Finstad | House | MN | R | 2 | 1 | 0 | 354.82 | 354.82 | 0.00 | 5 | Microsoft | 302.05 |
| fischbach | F000470 | Michelle Fischbach | House | MN | R | 1 | 0 | 0 | 0.94 | 0.94 | 0.00 | 1 | Boeing | 0.94 |
| fischer | F000463 | Deb Fischer | Senate | NE | R | 2 | 1 | 0 | 501.00 | 501.00 | 0.00 | 3 | Comcast | 500.00 |
| fitzgerald | F000471 | Scott Fitzgerald | House | WI | R | 1 | 1 | 0 | 500.00 | 500.00 | 0.00 | 1 | Apple | 500.00 |
| fitzpatrick | F000466 | Brian K. Fitzpatrick | House | PA | R | 14 | 4 | 3 | 21688.58 | 18188.58 | 3500.00 | 141 | Goldman Sachs | 14500.00 |
| fleischmann | F000459 | Charles J. "Chuck" Fleischmann | House | TN | R | 3 | 2 | 2 | 5400.00 | 5400.00 | 0.00 | 3 | Anthropic | 3500.00 |
| fletcher | F000468 | Lizzie Fletcher | House | TX | D | 5 | 3 | 2 | 6751.75 | 1751.75 | 5000.00 | 57 | Anthropic | 5000.00 |
| flood | F000474 | Mike Flood | House | NE | R | 0 | 0 | 0 | 0.00 | 0.00 | 0.00 | 0 |  |  |
| fong | F000480 | Vince Fong | House | CA | R | 2 | 2 | 1 | 7250.00 | 7000.00 | 250.00 | 3 | Anthropic | 7000.00 |
| foster | F000454 | Bill Foster | House | IL | D | 6 | 4 | 2 | 58020.00 | 33020.00 | 25000.00 | 19 | Anthropic | 56500.00 |
| foushee | F000477 | Valerie P. Foushee | House | NC | D | 6 | 3 | 3 | 24861.00 | 19861.00 | 5000.00 | 19 | Anthropic | 22500.00 |
| foxx | F000450 | Virginia Foxx | House | NC | R | 1 | 1 | 1 | 2500.00 | 2500.00 | 0.00 | 1 | JPMorgan Chase | 2500.00 |
| frankel | F000462 | Lois Frankel | House | FL | D | 15 | 7 | 2 | 8144.00 | 3933.00 | 4211.00 | 242 | Google | 2606.00 |
| franklin | F000472 | Scott Franklin | House | FL | R | 0 | 0 | 0 | 0.00 | 0.00 | 0.00 | 0 |  |  |
| friedman | F000483 | Laura Friedman | House | CA | D | 3 | 1 | 1 | 2660.00 | 2660.00 | 0.00 | 6 | Google | 2500.00 |
| frost | F000476 | Maxwell Frost | House | FL | D | 18 | 15 | 6 | 32613.65 | 32613.65 | 0.00 | 519 | Anthropic | 17500.00 |
| fry | F000478 | Russell Fry | House | SC | R | 5 | 3 | 1 | 6608.35 | 6608.35 | 0.00 | 19 | Amazon | 5541.60 |
| fulcher | F000469 | Russ Fulcher | House | ID | R | 1 | 0 | 0 | 17.00 | 17.00 | 0.00 | 2 | Walmart | 17.00 |
| fuller | F000485 | Clay Fuller | House | GA | R | 7 | 4 | 0 | 1955.58 | 1955.58 | 0.00 | 32 | AT&T | 525.00 |
| gallagher | G000607 | James Gallagher | House | CA | R | 1 | 0 | 0 | 15.00 | 15.00 | 0.00 | 1 | Walmart | 15.00 |
| gallego | G000574 | Ruben Gallego | Senate | AZ | D | 18 | 12 | 4 | 24785.21 | 24285.21 | 500.00 | 680 | Broadcom | 8304.00 |
| garamendi | G000559 | John Garamendi | House | CA | D | 0 | 0 | 0 | 0.00 | 0.00 | 0.00 | 0 |  |  |
| garbarino | G000597 | Andrew R. Garbarino | House | NY | R | 4 | 3 | 2 | 18300.25 | 8300.25 | 10000.00 | 7 | Anthropic | 17000.00 |
| garcia | G000586 | Jesús G. "Chuy" García | House | IL | D | 2 | 1 | 0 | 502.12 | 502.12 | 0.00 | 3 | JPMorgan Chase | 500.00 |
| garcia-ca | G000598 | Robert Garcia | House | CA | D | 17 | 11 | 6 | 24598.11 | 24598.11 | 0.00 | 269 | Apple | 6401.50 |
| garcia-tx | G000587 | Sylvia R. Garcia | House | TX | D | 1 | 1 | 0 | 500.00 | 500.00 | 0.00 | 1 | Comcast | 500.00 |
| gill | G000603 | Brandon Gill | House | TX | R | 18 | 12 | 7 | 16553.19 | 16169.41 | 383.78 | 801 | Walmart | 3636.83 |
| gillen | G000602 | Laura Gillen | House | NY | D | 15 | 11 | 8 | 33989.01 | 33989.01 | 0.00 | 148 | Google | 11925.16 |
| gillibrand | G000555 | Kirsten E. Gillibrand | Senate | NY | D | 17 | 7 | 5 | 18283.59 | 13614.09 | 4669.50 | 149 | Anthropic | 7000.00 |
| gimenez | G000593 | Carlos A. Gimenez | House | FL | R | 0 | 0 | 0 | 0.00 | 0.00 | 0.00 | 0 |  |  |
| golden | G000592 | Jared F. Golden | House | ME | D | 10 | 5 | 3 | 11174.94 | 11174.94 | 0.00 | 77 | OpenAI | 4833.34 |
| goldman | G000601 | Craig A. Goldman | House | TX | R | 5 | 3 | 2 | 7500.54 | 7500.54 | 0.00 | 11 | Google | 3500.00 |
| goldman-ny | G000599 | Daniel S. Goldman | House | NY | D | 14 | 9 | 5 | 40098.00 | 40098.00 | 0.00 | 52 | Goldman Sachs | 23600.00 |
| gomez | G000585 | Jimmy Gomez | House | CA | D | 4 | 2 | 1 | 3626.85 | 3626.85 | 0.00 | 7 | AT&T | 3001.85 |
| gonzalez | G000581 | Vicente Gonzalez | House | TX | D | 13 | 9 | 7 | 33258.29 | 33258.29 | 0.00 | 106 | Google | 10912.46 |
| gooden | G000589 | Lance Gooden | House | TX | R | 1 | 1 | 0 | 500.00 | 500.00 | 0.00 | 1 | Amazon | 500.00 |
| goodlander | G000604 | Maggie Goodlander | House | NH | D | 17 | 11 | 9 | 28876.50 | 28876.50 | 0.00 | 100 | Goldman Sachs | 11000.00 |
| gosar | G000565 | Paul A. Gosar | House | AZ | R | 3 | 1 | 0 | 260.42 | 260.42 | 0.00 | 3 | JPMorgan Chase | 250.00 |
| gottheimer | G000583 | Josh Gottheimer | House | NJ | D | 9 | 8 | 7 | 78724.00 | 67224.00 | 11500.00 | 58 | Anthropic | 24000.00 |
| graham | G000608 | Darline Graham | Senate | SC | R | 7 | 3 | 3 | 16249.24 | 16249.24 | 0.00 | 14 | Microsoft | 12500.00 |
| grassley | G000386 | Chuck Grassley | Senate | IA | R | 7 | 2 | 1 | 10350.34 | 350.34 | 10000.00 | 31 | Anthropic | 10000.00 |
| graves | G000546 | Sam Graves | House | MO | R | 0 | 0 | 0 | 0.00 | 0.00 | 0.00 | 0 |  |  |
| gray | G000605 | Adam Gray | House | CA | D | 19 | 13 | 8 | 38597.97 | 38597.97 | 0.00 | 365 | Microsoft | 8969.13 |
| green | G000553 | Al Green | House | TX | D | 17 | 8 | 1 | 5351.50 | 5351.50 | 0.00 | 185 | Nvidia | 1065.00 |
| griffith | G000568 | H. Morgan Griffith | House | VA | R | 3 | 1 | 1 | 3536.53 | 3536.53 | 0.00 | 9 | Anthropic | 3500.00 |
| grijalva | G000606 | Adelita S. Grijalva | House | AZ | D | 4 | 3 | 3 | 13100.00 | 13100.00 | 0.00 | 11 | Anthropic | 7000.00 |
| grothman | G000576 | Glenn Grothman | House | WI | R | 1 | 1 | 0 | 375.00 | 375.00 | 0.00 | 15 | Walmart | 375.00 |
| guest | G000591 | Michael Guest | House | MS | R | 2 | 2 | 1 | 3000.00 | 3000.00 | 0.00 | 6 | Amazon | 2250.00 |
| guthrie | G000558 | Brett Guthrie | House | KY | R | 10 | 9 | 9 | 208705.15 | 203705.15 | 5000.00 | 101 | AT&T | 60000.00 |
| hageman | H001096 | Harriet M. Hageman | House | WY | R | 8 | 2 | 0 | 1154.75 | 1154.75 | 0.00 | 249 | Boeing | 567.76 |
| hagerty | H000601 | Bill Hagerty | Senate | TN | R | 14 | 9 | 7 | 48186.13 | 48186.13 | 0.00 | 338 | JPMorgan Chase | 13750.00 |
| hamadeh | H001098 | Abraham J. Hamadeh | House | AZ | R | 4 | 0 | 0 | 304.32 | 304.32 | 0.00 | 24 | Walmart | 115.76 |
| harder | H001090 | Josh Harder | House | CA | D | 18 | 11 | 10 | 72431.85 | 72008.85 | 423.00 | 200 | Google | 35487.00 |
| haridopolos | H001099 | Mike Haridopolos | House | FL | R | 4 | 1 | 1 | 1986.91 | 1986.91 | 0.00 | 17 | Goldman Sachs | 1875.00 |
| harrigan | H001101 | Pat Harrigan | House | NC | R | 6 | 2 | 1 | 7622.05 | 7622.05 | 0.00 | 20 | Anthropic | 7000.00 |
| harris | H001052 | Andy Harris | House | MD | R | 7 | 2 | 1 | 17368.82 | 7368.82 | 10000.00 | 42 | Anthropic | 17000.00 |
| harris-nc | H001102 | Mark Harris | House | NC | R | 4 | 0 | 0 | 96.35 | 96.35 | 0.00 | 19 | Walmart | 71.24 |
| harshbarger | H001086 | Diana Harshbarger | House | TN | R | 0 | 0 | 0 | 0.00 | 0.00 | 0.00 | 0 |  |  |
| hassan | H001076 | Margaret Wood Hassan | Senate | NH | D | 19 | 9 | 6 | 85973.23 | 79973.23 | 6000.00 | 145 | Anthropic | 64500.00 |
| hawley | H001089 | Josh Hawley | Senate | MO | R | 2 | 0 | 0 | 80.00 | 80.00 | 0.00 | 4 | Boeing | 50.00 |
| hayes | H001081 | Jahana Hayes | House | CT | D | 10 | 5 | 3 | 9332.58 | 9332.58 | 0.00 | 42 | Anthropic | 3500.00 |
| heinrich | H001046 | Martin Heinrich | Senate | NM | D | 8 | 6 | 5 | 21514.50 | 16514.50 | 5000.00 | 54 | Anthropic | 7500.00 |
| hern | H001082 | Kevin Hern | House | OK | R | 2 | 0 | 0 | 71.40 | 71.40 | 0.00 | 7 | Walmart | 66.40 |
| hickenlooper | H000273 | John W. Hickenlooper | Senate | CO | D | 21 | 16 | 11 | 132152.43 | 117152.43 | 15000.00 | 486 | Comcast | 38688.00 |
| higgins | H001077 | Clay Higgins | House | LA | R | 0 | 0 | 0 | 0.00 | 0.00 | 0.00 | 0 |  |  |
| hill | H001072 | J. French Hill | House | AR | R | 2 | 2 | 1 | 1750.00 | 1750.00 | 0.00 | 2 | Amazon | 1500.00 |
| himes | H001047 | James A. Himes | House | CT | D | 2 | 1 | 1 | 29050.00 | 14050.00 | 15000.00 | 7 | Anthropic | 29000.00 |
| hinson | H001091 | Ashley Hinson | House | IA | R | 14 | 10 | 7 | 30680.34 | 28680.34 | 2000.00 | 132 | Anthropic | 7000.00 |
| hirono | H001042 | Mazie K. Hirono | Senate | HI | D | 2 | 2 | 1 | 5250.00 | 250.00 | 5000.00 | 3 | Comcast | 5000.00 |
| hoeven | H001061 | John Hoeven | Senate | ND | R | 2 | 2 | 2 | 7200.00 | 7200.00 | 0.00 | 7 | Lockheed Martin | 6000.00 |
| horsford | H001066 | Steven Horsford | House | NV | D | 13 | 8 | 6 | 55118.50 | 55118.50 | 0.00 | 94 | Anthropic | 37500.00 |
| houchin | H001093 | Erin Houchin | House | IN | R | 5 | 2 | 1 | 4135.02 | 4135.02 | 0.00 | 21 | Google | 3500.00 |
| houlahan | H001085 | Chrissy Houlahan | House | PA | D | 7 | 3 | 1 | 8558.00 | 8558.00 | 0.00 | 19 | Google | 7000.00 |
| hoyer | H000874 | Steny H. Hoyer | House | MD | D | 19 | 13 | 7 | 20685.25 | 2500.00 | 18185.25 | 1089 | Lockheed Martin | 5792.00 |
| hoyle | H001094 | Val T. Hoyle | House | OR | D | 7 | 5 | 4 | 6937.00 | 6937.00 | 0.00 | 30 | Intel | 2500.00 |
| hudson | H001067 | Richard Hudson | House | NC | R | 10 | 4 | 3 | 6400.48 | 6400.48 | 0.00 | 95 | AT&T | 3548.40 |
| huffman | H001068 | Jared Huffman | House | CA | D | 2 | 1 | 0 | 385.00 | 385.00 | 0.00 | 4 | Walmart | 250.00 |
| huizenga | H001058 | Bill Huizenga | House | MI | R | 6 | 2 | 1 | 21263.29 | 21263.29 | 0.00 | 75 | Anthropic | 21000.00 |
| hunt | H001095 | Wesley Hunt | House | TX | R | 11 | 7 | 1 | 5026.33 | 2247.89 | 2778.44 | 530 | Amazon | 1477.12 |
| hurd | H001100 | Jeff Hurd | House | CO | R | 13 | 5 | 3 | 10630.64 | 10630.64 | 0.00 | 127 | AT&T | 4500.08 |
| husted | H001104 | Jon Husted | Senate | OH | R | 19 | 13 | 9 | 60725.16 | 60725.16 | 0.00 | 516 | Goldman Sachs | 31000.00 |
| hydesmith | H001079 | Cindy Hyde-Smith | Senate | MS | R | 7 | 0 | 0 | 187.10 | 187.10 | 0.00 | 25 | Pfizer | 104.10 |
| issa | I000056 | Darrell Issa | House | CA | R | 2 | 2 | 1 | 4260.09 | 4260.09 | 0.00 | 5 | Google | 4000.00 |
| ivey | I000058 | Glenn Ivey | House | MD | D | 12 | 1 | 1 | 1671.50 | 1100.50 | 571.00 | 71 | Microsoft | 1030.00 |
| jack | J000311 | Brian Jack | House | GA | R | 5 | 3 | 1 | 1681.00 | 1681.00 | 0.00 | 63 | Comcast | 1041.02 |
| jackson | J000309 | Jonathan L. Jackson | House | IL | D | 1 | 1 | 0 | 530.00 | 530.00 | 0.00 | 43 | Amazon | 530.00 |
| jackson-tx | J000304 | Ronny Jackson | House | TX | R | 8 | 5 | 2 | 5180.04 | 5180.04 | 0.00 | 426 | Walmart | 2373.37 |
| jacobs | J000305 | Sara Jacobs | House | CA | D | 6 | 2 | 0 | 1684.00 | 1684.00 | 0.00 | 46 | Nvidia | 950.00 |
| james | J000307 | John James | House | MI | R | 4 | 0 | 0 | 29.65 | 29.65 | 0.00 | 24 | Broadcom | 15.00 |
| jayapal | J000298 | Pramila Jayapal | House | WA | D | 19 | 16 | 9 | 69704.05 | 63588.43 | 6115.62 | 1225 | Anthropic | 21500.00 |
| jeffries | J000294 | Hakeem S. Jeffries | House | NY | D | 20 | 18 | 14 | 47049.53 | 46556.53 | 493.00 | 1548 | Apple | 6384.02 |
| johnson | J000293 | Ron Johnson | Senate | WI | R | 6 | 3 | 0 | 846.78 | 846.78 | 0.00 | 32 | Walmart | 297.94 |
| johnson-ga | J000288 | Henry C. "Hank" Johnson, Jr. | House | GA | D | 4 | 2 | 1 | 3520.00 | 3520.00 | 0.00 | 4 | Meta | 3000.00 |
| johnson-la | J000299 | Mike Johnson | House | LA | R | 17 | 8 | 7 | 27792.29 | 27792.29 | 0.00 | 1716 | Walmart | 9078.00 |
| johnson-sd | J000301 | Dusty Johnson | House | SD | R | 1 | 1 | 1 | 1000.00 | 1000.00 | 0.00 | 1 | Goldman Sachs | 1000.00 |
| johnson-tx | J000310 | Julie Johnson | House | TX | D | 12 | 5 | 1 | 3987.00 | 3977.00 | 10.00 | 50 | AT&T | 1803.00 |
| jordan | J000289 | Jim Jordan | House | OH | R | 9 | 5 | 2 | 22379.18 | 12379.18 | 10000.00 | 125 | Anthropic | 15500.00 |
| joyce | J000295 | David P. Joyce | House | OH | R | 1 | 0 | 0 | 50.00 | 50.00 | 0.00 | 1 | Microsoft | 50.00 |
| joyce-pa | J000302 | John Joyce | House | PA | R | 1 | 1 | 1 | 7798.00 | 7798.00 | 0.00 | 3 | Comcast | 7798.00 |
| justice | J000312 | James C. Justice | Senate | WV | R | 1 | 0 | 0 | 47.00 | 47.00 | 0.00 | 1 | Amazon | 47.00 |
| kaine | K000384 | Tim Kaine | Senate | VA | D | 13 | 6 | 3 | 13118.00 | 355.00 | 12763.00 | 41 | Google | 8400.00 |
| kamlagerdove | K000400 | Sydney Kamlager-Dove | House | CA | D | 18 | 11 | 3 | 10054.44 | 10054.44 | 0.00 | 260 | Meta | 1615.00 |
| kaptur | K000009 | Marcy Kaptur | House | OH | D | 18 | 10 | 6 | 28836.77 | 28836.77 | 0.00 | 119 | Google | 11754.85 |
| kean | K000398 | Thomas H. Kean, Jr. | House | NJ | R | 16 | 8 | 6 | 17205.74 | 17205.74 | 0.00 | 164 | AT&T | 10038.07 |
| keating | K000375 | William R. Keating | House | MA | D | 3 | 1 | 1 | 1700.00 | 1700.00 | 0.00 | 6 | Microsoft | 1600.00 |
| kelly | K000377 | Mark Kelly | Senate | AZ | D | 21 | 21 | 20 | 269114.98 | 242493.98 | 26621.00 | 6083 | JPMorgan Chase | 39160.00 |
| kelly-il | K000385 | Robin L. Kelly | House | IL | D | 16 | 8 | 1 | 5750.00 | 5650.00 | 100.00 | 72 | Microsoft | 1050.00 |
| kelly-ms | K000388 | Trent Kelly | House | MS | R | 0 | 0 | 0 | 0.00 | 0.00 | 0.00 | 0 |  |  |
| kelly-pa | K000376 | Mike Kelly | House | PA | R | 0 | 0 | 0 | 0.00 | 0.00 | 0.00 | 0 |  |  |
| kennedy | K000393 | John Kennedy | Senate | LA | R | 13 | 10 | 5 | 11409.13 | 9334.37 | 2074.76 | 433 | Walmart | 3374.94 |
| kennedy-ny | K000402 | Timothy M. Kennedy | House | NY | D | 2 | 2 | 0 | 750.00 | 750.00 | 0.00 | 2 | OpenAI | 500.00 |
| kennedy-ut | K000403 | Mike Kennedy | House | UT | R | 3 | 1 | 1 | 2500.54 | 2500.54 | 0.00 | 9 | Anthropic | 2500.00 |
| khanna | K000389 | Ro Khanna | House | CA | D | 21 | 21 | 18 | 522661.18 | 522661.18 | 0.00 | 1403 | Google | 201151.50 |
| kiggans | K000399 | Jennifer A. Kiggans | House | VA | R | 13 | 6 | 2 | 6268.73 | 6268.73 | 0.00 | 246 | Boeing | 2413.62 |
| kiley | K000401 | Kevin Kiley | House | CA | I | 11 | 6 | 3 | 14357.33 | 14357.33 | 0.00 | 45 | Google | 9499.93 |
| kim | K000394 | Andy Kim | Senate | NJ | D | 14 | 11 | 5 | 21372.09 | 7872.09 | 13500.00 | 86 | Google | 11030.00 |
| kim-ca | K000397 | Young Kim | House | CA | R | 14 | 6 | 2 | 4462.62 | 3962.62 | 500.00 | 340 | Walmart | 1206.90 |
| king | K000383 | Angus S. King, Jr. | Senate | ME | I | 2 | 1 | 1 | 5010.00 | 10.00 | 5000.00 | 2 | Anthropic | 5000.00 |
| klobuchar | K000367 | Amy Klobuchar | Senate | MN | D | 11 | 2 | 1 | 2002.08 | 2002.08 | 0.00 | 59 | Nvidia | 1035.00 |
| knott | K000405 | Brad Knott | House | NC | R | 4 | 2 | 1 | 3706.36 | 3706.36 | 0.00 | 9 | Google | 3500.00 |
| krishnamoorthi | K000391 | Raja Krishnamoorthi | House | IL | D | 19 | 14 | 12 | 120049.00 | 80990.00 | 39059.00 | 201 | Anthropic | 31535.00 |
| kustoff | K000392 | David Kustoff | House | TN | R | 0 | 0 | 0 | 0.00 | 0.00 | 0.00 | 0 |  |  |
| lacruz | D000594 | Monica De La Cruz | House | TX | R | 10 | 4 | 1 | 2416.50 | 2416.50 | 0.00 | 250 | Walmart | 1245.04 |
| lahood | L000585 | Darin LaHood | House | IL | R | 4 | 4 | 3 | 15500.00 | 15500.00 | 0.00 | 7 | OpenAI | 10500.00 |
| lalota | L000598 | Nick LaLota | House | NY | R | 15 | 6 | 2 | 11559.19 | 9059.19 | 2500.00 | 129 | Anthropic | 7000.00 |
| landsman | L000601 | Greg Landsman | House | OH | D | 18 | 10 | 8 | 32274.47 | 27274.47 | 5000.00 | 155 | Anthropic | 15611.11 |
| langworthy | L000600 | Nicholas A. Langworthy | House | NY | R | 1 | 0 | 0 | 0.25 | 0.25 | 0.00 | 1 | Amazon | 0.25 |
| lankford | L000575 | James Lankford | Senate | OK | R | 3 | 2 | 2 | 4002.00 | 1002.00 | 3000.00 | 4 | Anthropic | 3000.00 |
| larsen | L000560 | Rick Larsen | House | WA | D | 5 | 5 | 3 | 28140.75 | 28140.75 | 0.00 | 54 | Microsoft | 13826.00 |
| larson | L000557 | John B. Larson | House | CT | D | 9 | 3 | 0 | 978.50 | 978.50 | 0.00 | 22 | Lockheed Martin | 250.00 |
| latimer | L000606 | George Latimer | House | NY | D | 1 | 1 | 0 | 350.00 | 350.00 | 0.00 | 1 | JPMorgan Chase | 350.00 |
| latta | L000566 | Robert E. Latta | House | OH | R | 0 | 0 | 0 | 0.00 | 0.00 | 0.00 | 0 |  |  |
| lawler | L000599 | Michael Lawler | House | NY | R | 12 | 5 | 2 | 10497.81 | 10497.81 | 0.00 | 135 | Goldman Sachs | 5759.50 |
| lee | L000590 | Susie Lee | House | NV | D | 14 | 11 | 7 | 58869.77 | 58869.77 | 0.00 | 116 | Anthropic | 29000.00 |
| lee-fl | L000597 | Laurel M. Lee | House | FL | R | 4 | 4 | 3 | 17500.00 | 12500.00 | 5000.00 | 6 | Anthropic | 12000.00 |
| lee-pa | L000602 | Summer L. Lee | House | PA | D | 18 | 11 | 4 | 14565.54 | 14565.54 | 0.00 | 214 | Nvidia | 3550.00 |
| lee-ut | L000577 | Mike Lee | Senate | UT | R | 11 | 8 | 3 | 15343.63 | 3843.63 | 11500.00 | 240 | Microsoft | 10180.50 |
| letlow | L000595 | Julia Letlow | House | LA | R | 6 | 1 | 1 | 3850.52 | 3850.52 | 0.00 | 42 | Goldman Sachs | 3500.00 |
| levin | L000593 | Mike Levin | House | CA | D | 12 | 9 | 5 | 24871.86 | 23374.86 | 1497.00 | 132 | Google | 16575.00 |
| liccardo | L000607 | Sam T. Liccardo | House | CA | D | 13 | 13 | 11 | 131650.00 | 75650.00 | 56000.00 | 49 | Google | 45000.00 |
| lieu | L000582 | Ted Lieu | House | CA | D | 10 | 7 | 6 | 83557.00 | 78557.00 | 5000.00 | 51 | Anthropic | 54000.00 |
| lofgren | L000397 | Zoe Lofgren | House | CA | D | 14 | 9 | 5 | 62134.50 | 57134.50 | 5000.00 | 112 | Google | 45804.00 |
| loudermilk | L000583 | Barry Loudermilk | House | GA | R | 0 | 0 | 0 | 0.00 | 0.00 | 0.00 | 0 |  |  |
| lucas | L000491 | Frank D. Lucas | House | OK | R | 1 | 1 | 0 | 500.00 | 500.00 | 0.00 | 1 | Boeing | 500.00 |
| lujan | L000570 | Ben Ray Luján | Senate | NM | D | 15 | 9 | 6 | 135595.09 | 94595.09 | 41000.00 | 226 | Anthropic | 84500.00 |
| lummis | L000571 | Cynthia M. Lummis | Senate | WY | R | 2 | 1 | 1 | 3511.41 | 3511.41 | 0.00 | 3 | Google | 3500.00 |
| luna | L000596 | Anna Paulina Luna | House | FL | R | 11 | 7 | 2 | 7419.06 | 7419.06 | 0.00 | 90 | Anthropic | 3500.00 |
| luttrell | L000603 | Morgan Luttrell | House | TX | R | 5 | 0 | 0 | 64.03 | 64.03 | 0.00 | 23 | Walmart | 62.98 |
| lynch | L000562 | Stephen F. Lynch | House | MA | D | 1 | 0 | 0 | 100.00 | 100.00 | 0.00 | 1 | JPMorgan Chase | 100.00 |
| mace | M000194 | Nancy Mace | House | SC | R | 1 | 0 | 0 | 10.00 | 10.00 | 0.00 | 1 | AT&T | 10.00 |
| mackenzie | M001230 | Ryan Mackenzie | House | PA | R | 12 | 3 | 2 | 4341.51 | 4341.51 | 0.00 | 170 | JPMorgan Chase | 2514.48 |
| magaziner | M001223 | Seth Magaziner | House | RI | D | 5 | 2 | 1 | 24548.00 | 14548.00 | 10000.00 | 13 | Anthropic | 24000.00 |
| malliotakis | M000317 | Nicole Malliotakis | House | NY | R | 6 | 1 | 0 | 626.30 | 626.30 | 0.00 | 18 | Lockheed Martin | 379.10 |
| maloy | M001228 | Celeste Maloy | House | UT | R | 1 | 1 | 1 | 35000.00 | 35000.00 | 0.00 | 10 | Anthropic | 35000.00 |
| mann | M000871 | Tracey Mann | House | KS | R | 0 | 0 | 0 | 0.00 | 0.00 | 0.00 | 0 |  |  |
| mannion | M001231 | John W. Mannion | House | NY | D | 12 | 4 | 2 | 9473.00 | 9360.00 | 113.00 | 46 | JPMorgan Chase | 7095.00 |
| markey | M000133 | Edward J. Markey | Senate | MA | D | 15 | 8 | 4 | 30608.44 | 30608.44 | 0.00 | 181 | Google | 20172.50 |
| marshall | M001198 | Roger Marshall | Senate | KS | R | 11 | 4 | 3 | 19553.93 | 19553.93 | 0.00 | 32 | Anthropic | 14000.00 |
| massie | M001184 | Thomas Massie | House | KY | R | 19 | 18 | 12 | 74952.61 | 67452.61 | 7500.00 | 347 | Google | 23641.88 |
| mast | M001199 | Brian J. Mast | House | FL | R | 6 | 5 | 5 | 52961.61 | 52861.61 | 100.00 | 19 | Anthropic | 40000.00 |
| masto | C001113 | Catherine Cortez Masto | Senate | NV | D | 16 | 8 | 4 | 31316.35 | 13816.35 | 17500.00 | 159 | Anthropic | 10000.00 |
| matsui | M001163 | Doris O. Matsui | House | CA | D | 5 | 5 | 4 | 33320.00 | 23320.00 | 10000.00 | 19 | Anthropic | 27000.00 |
| mcbath | M001208 | Lucy McBath | House | GA | D | 5 | 4 | 3 | 5235.00 | 5235.00 | 0.00 | 31 | AT&T | 2100.00 |
| mcbride | M001238 | Sarah McBride | House | DE | D | 19 | 13 | 9 | 95045.50 | 85045.50 | 10000.00 | 605 | JPMorgan Chase | 29834.00 |
| mccaul | M001157 | Michael T. McCaul | House | TX | R | 0 | 0 | 0 | 0.00 | 0.00 | 0.00 | 0 |  |  |
| mcclain | M001136 | Lisa C. McClain | House | MI | R | 9 | 5 | 2 | 3227.67 | 3227.67 | 0.00 | 252 | Walmart | 1332.00 |
| mcclellan | M001227 | Jennifer L. McClellan | House | VA | D | 8 | 7 | 4 | 69137.00 | 34137.00 | 35000.00 | 37 | Anthropic | 54500.00 |
| mcclintock | M001177 | Tom McClintock | House | CA | R | 3 | 3 | 2 | 5000.00 | 5000.00 | 0.00 | 4 | Intel | 3000.00 |
| mccollum | M001143 | Betty McCollum | House | MN | D | 0 | 0 | 0 | 0.00 | 0.00 | 0.00 | 0 |  |  |
| mcconnell | M000355 | Mitch McConnell | Senate | KY | R | 0 | 0 | 0 | 0.00 | 0.00 | 0.00 | 0 |  |  |
| mccormick | M001243 | David McCormick | Senate | PA | R | 11 | 5 | 4 | 48319.30 | 48319.30 | 0.00 | 193 | JPMorgan Chase | 28550.00 |
| mccormick-ga | M001218 | Richard McCormick | House | GA | R | 1 | 0 | 0 | 25.00 | 25.00 | 0.00 | 1 | Microsoft | 25.00 |
| mcdowell | M001240 | Addison P. McDowell | House | NC | R | 3 | 1 | 1 | 1000.55 | 1000.55 | 0.00 | 10 | AT&T | 1000.00 |
| mcgarvey | M001220 | Morgan McGarvey | House | KY | D | 7 | 2 | 1 | 1608.85 | 1608.85 | 0.00 | 31 | Amazon | 1175.00 |
| mcgovern | M000312 | James P. McGovern | House | MA | D | 4 | 1 | 1 | 1689.44 | 1689.44 | 0.00 | 7 | Google | 1500.00 |
| mcguire | M001239 | John J. McGuire III | House | VA | R | 4 | 0 | 0 | 298.63 | 298.63 | 0.00 | 31 | Lockheed Martin | 184.30 |
| mciver | M001229 | LaMonica McIver | House | NJ | D | 16 | 9 | 3 | 13819.87 | 13819.87 | 0.00 | 288 | Microsoft | 4850.00 |
| meeks | M001137 | Gregory W. Meeks | House | NY | D | 7 | 7 | 4 | 39000.00 | 39000.00 | 0.00 | 12 | Anthropic | 28000.00 |
| mejia | M001246 | Analilia Mejia | House | NJ | D | 17 | 11 | 4 | 13734.20 | 13734.20 | 0.00 | 210 | Google | 5865.91 |
| menefee | M001245 | Christian D. Menefee | House | TX | D | 8 | 8 | 4 | 6025.00 | 6025.00 | 0.00 | 17 | Google | 1250.00 |
| menendez | M001226 | Robert Menendez | House | NJ | D | 4 | 3 | 1 | 6710.00 | 5710.00 | 1000.00 | 8 | AT&T | 5525.00 |
| meng | M001188 | Grace Meng | House | NY | D | 6 | 6 | 6 | 50950.00 | 50950.00 | 0.00 | 18 | Goldman Sachs | 17750.00 |
| merkley | M001176 | Jeff Merkley | Senate | OR | D | 15 | 10 | 6 | 17752.45 | 16246.95 | 1505.50 | 294 | Intel | 7203.00 |
| messmer | M001233 | Mark B. Messmer | House | IN | R | 2 | 0 | 0 | 0.56 | 0.56 | 0.00 | 8 | Amazon | 0.50 |
| meuser | M001204 | Daniel Meuser | House | PA | R | 2 | 1 | 1 | 3520.82 | 3520.82 | 0.00 | 2 | Google | 3500.00 |
| mfume | M000687 | Kweisi Mfume | House | MD | D | 0 | 0 | 0 | 0.00 | 0.00 | 0.00 | 0 |  |  |
| miller | M001205 | Carol D. Miller | House | WV | R | 1 | 1 | 1 | 2000.00 | 2000.00 | 0.00 | 1 | Google | 2000.00 |
| miller-il | M001211 | Mary E. Miller | House | IL | R | 6 | 3 | 1 | 2438.93 | 2438.93 | 0.00 | 54 | Walmart | 1248.69 |
| miller-oh | M001222 | Max L. Miller | House | OH | R | 4 | 0 | 0 | 209.85 | 209.85 | 0.00 | 25 | Walmart | 160.60 |
| millermeeks | M001215 | Mariannette Miller-Meeks | House | IA | R | 14 | 5 | 3 | 18773.38 | 13773.38 | 5000.00 | 182 | Anthropic | 11000.00 |
| mills | M001216 | Cory Mills | House | FL | R | 4 | 1 | 0 | 498.88 | 498.88 | 0.00 | 43 | AT&T | 237.50 |
| min | M001241 | Dave Min | House | CA | D | 14 | 11 | 5 | 24504.89 | 24504.89 | 0.00 | 148 | Google | 8004.21 |
| moody | M001244 | Ashley Moody | Senate | FL | R | 13 | 8 | 6 | 42887.09 | 42887.09 | 0.00 | 146 | Comcast | 21561.52 |
| moolenaar | M001194 | John R. Moolenaar | House | MI | R | 3 | 3 | 2 | 35500.00 | 35500.00 | 0.00 | 9 | Anthropic | 31750.00 |
| moore | M001212 | Barry Moore | House | AL | R | 2 | 1 | 1 | 2555.00 | 2555.00 | 0.00 | 3 | AT&T | 2500.00 |
| moore-nc | M001236 | Tim Moore | House | NC | R | 3 | 0 | 0 | 2.53 | 2.53 | 0.00 | 9 | Walmart | 1.98 |
| moore-ut | M001213 | Blake D. Moore | House | UT | R | 0 | 0 | 0 | 0.00 | 0.00 | 0.00 | 0 |  |  |
| moore-wi | M001160 | Gwen Moore | House | WI | D | 4 | 0 | 0 | 112.00 | 112.00 | 0.00 | 14 | Walmart | 52.00 |
| moore-wv | M001235 | Riley M. Moore | House | WV | R | 8 | 2 | 1 | 1928.48 | 1928.48 | 0.00 | 59 | Google | 1000.00 |
| moran | M001224 | Nathaniel Moran | House | TX | R | 4 | 3 | 1 | 31681.20 | 21681.20 | 10000.00 | 62 | Anthropic | 31000.00 |
| moran-ks | M000934 | Jerry Moran | Senate | KS | R | 1 | 0 | 0 | 20.00 | 20.00 | 0.00 | 2 | Boeing | 20.00 |
| morelle | M001206 | Joseph D. Morelle | House | NY | D | 4 | 3 | 1 | 2025.00 | 2025.00 | 0.00 | 5 | OpenAI | 1000.00 |
| moreno | M001242 | Bernie Moreno | Senate | OH | R | 7 | 0 | 0 | 209.48 | 209.48 | 0.00 | 73 | Walmart | 79.66 |
| morrison | M001234 | Kelly Morrison | House | MN | D | 1 | 1 | 0 | 250.00 | 250.00 | 0.00 | 1 | JPMorgan Chase | 250.00 |
| moskowitz | M001217 | Jared Moskowitz | House | FL | D | 18 | 13 | 7 | 25976.09 | 25976.09 | 0.00 | 96 | Anthropic | 7000.00 |
| moulton | M001196 | Seth Moulton | House | MA | D | 19 | 12 | 7 | 45096.08 | 43641.58 | 1454.50 | 165 | Google | 14598.35 |
| mrvan | M001214 | Frank J. Mrvan | House | IN | D | 13 | 7 | 5 | 8995.00 | 8995.00 | 0.00 | 23 | Anthropic | 3500.00 |
| mullin | M001225 | Kevin Mullin | House | CA | D | 6 | 5 | 4 | 45810.00 | 20810.00 | 25000.00 | 28 | Anthropic | 39000.00 |
| murkowski | M001153 | Lisa Murkowski | Senate | AK | R | 1 | 1 | 0 | 250.00 | 250.00 | 0.00 | 1 | Apple | 250.00 |
| murphy | M001169 | Christopher Murphy | Senate | CT | D | 19 | 17 | 13 | 46054.91 | 45154.91 | 900.00 | 1219 | Google | 15940.00 |
| murphy-nc | M001210 | Gregory F. Murphy | House | NC | R | 0 | 0 | 0 | 0.00 | 0.00 | 0.00 | 0 |  |  |
| murray | M001111 | Patty Murray | Senate | WA | D | 11 | 9 | 5 | 76469.00 | 66469.00 | 10000.00 | 329 | Anthropic | 49500.00 |
| nadler | N000002 | Jerrold Nadler | House | NY | D | 2 | 1 | 0 | 600.00 | 600.00 | 0.00 | 2 | Meta | 500.00 |
| neal | N000015 | Richard E. Neal | House | MA | D | 2 | 2 | 2 | 6000.00 | 3500.00 | 2500.00 | 2 | Google | 3500.00 |
| neguse | N000191 | Joe Neguse | House | CO | D | 12 | 6 | 2 | 9378.65 | 9378.65 | 0.00 | 62 | Google | 4127.65 |
| nehls | N000026 | Troy E. Nehls | House | TX | R | 1 | 0 | 0 | 1.00 | 1.00 | 0.00 | 1 | Boeing | 1.00 |
| newhouse | N000189 | Dan Newhouse | House | WA | R | 2 | 2 | 1 | 2050.00 | 1800.00 | 250.00 | 3 | Amazon | 1750.00 |
| norcross | N000188 | Donald Norcross | House | NJ | D | 3 | 1 | 1 | 1060.00 | 1060.00 | 0.00 | 3 | Lockheed Martin | 1000.00 |
| norman | N000190 | Ralph Norman | House | SC | R | 5 | 1 | 0 | 551.74 | 551.74 | 0.00 | 8 | AT&T | 311.44 |
| nunn | N000193 | Zachary Nunn | House | IA | R | 14 | 7 | 4 | 19677.53 | 19677.53 | 0.00 | 186 | Meta | 10000.00 |
| obernolte | O000019 | Jay Obernolte | House | CA | R | 7 | 7 | 6 | 88400.74 | 85900.74 | 2500.00 | 25 | Anthropic | 76400.74 |
| ocasiocortez | O000172 | Alexandria Ocasio-Cortez | House | NY | D | 21 | 21 | 19 | 449062.39 | 443776.89 | 5285.50 | 18311 | Google | 98743.26 |
| ogles | O000175 | Andrew Ogles | House | TN | R | 5 | 1 | 0 | 378.33 | 378.33 | 0.00 | 24 | Walmart | 239.37 |
| olszewski | O000176 | Johnny Olszewski, Jr. | House | MD | D | 3 | 0 | 0 | 41.00 | 41.00 | 0.00 | 4 | Walmart | 26.00 |
| omar | O000173 | Ilhan Omar | House | MN | D | 21 | 19 | 15 | 89289.78 | 89289.78 | 0.00 | 2496 | Amazon | 14758.17 |
| onder | O000177 | Robert F. Onder, Jr. | House | MO | R | 3 | 1 | 0 | 255.50 | 255.50 | 0.00 | 10 | Amazon | 250.49 |
| ossoff | O000174 | Jon Ossoff | Senate | GA | D | 21 | 21 | 20 | 533174.37 | 533174.37 | 0.00 | 12523 | Google | 109490.87 |
| owens | O000086 | Burgess Owens | House | UT | R | 4 | 0 | 0 | 147.75 | 147.75 | 0.00 | 29 | Walmart | 89.25 |
| padilla | P000145 | Alex Padilla | Senate | CA | D | 20 | 12 | 6 | 39921.00 | 9921.00 | 30000.00 | 322 | Qualcomm | 17160.00 |
| pallone | P000034 | Frank Pallone, Jr. | House | NJ | D | 6 | 6 | 6 | 115050.00 | 71550.00 | 43500.00 | 42 | Anthropic | 68300.00 |
| palmer | P000609 | Gary J. Palmer | House | AL | R | 0 | 0 | 0 | 0.00 | 0.00 | 0.00 | 0 |  |  |
| panetta | P000613 | Jimmy Panetta | House | CA | D | 8 | 8 | 4 | 11490.00 | 11490.00 | 0.00 | 13 | Anthropic | 3500.00 |
| pappas | P000614 | Chris Pappas | House | NH | D | 21 | 20 | 19 | 172461.80 | 172461.80 | 0.00 | 1256 | Anthropic | 50450.00 |
| patronis | P000622 | Jimmy Patronis | House | FL | R | 9 | 2 | 1 | 3069.44 | 3069.44 | 0.00 | 165 | Lockheed Martin | 1767.78 |
| paul | P000603 | Rand Paul | Senate | KY | R | 10 | 7 | 2 | 7190.50 | 7190.50 | 0.00 | 195 | Walmart | 2857.00 |
| pelosi | P000197 | Nancy Pelosi | House | CA | D | 17 | 11 | 5 | 14386.50 | 5299.50 | 9087.00 | 860 | Amazon | 2687.50 |
| perez | G000600 | Marie Gluesenkamp Perez | House | WA | D | 21 | 17 | 13 | 43354.14 | 43354.14 | 0.00 | 993 | Nvidia | 6457.59 |
| perry | P000605 | Scott Perry | House | PA | R | 12 | 6 | 2 | 6137.23 | 6137.23 | 0.00 | 57 | Anthropic | 3500.00 |
| peters | P000608 | Scott H. Peters | House | CA | D | 4 | 3 | 1 | 3300.00 | 3300.00 | 0.00 | 14 | Apple | 2500.00 |
| peters-mi | P000595 | Gary C. Peters | Senate | MI | D | 4 | 1 | 1 | 2533.13 | 33.13 | 2500.00 | 6 | Comcast | 2515.00 |
| pettersen | P000620 | Brittany Pettersen | House | CO | D | 10 | 1 | 0 | 881.50 | 881.50 | 0.00 | 57 | Lockheed Martin | 330.00 |
| pfluger | P000048 | August Pfluger | House | TX | R | 7 | 3 | 1 | 4352.50 | 4352.50 | 0.00 | 139 | Google | 3500.00 |
| pingree | P000597 | Chellie Pingree | House | ME | D | 2 | 0 | 0 | 15.00 | 15.00 | 0.00 | 2 | Google | 10.00 |
| pocan | P000607 | Mark Pocan | House | WI | D | 3 | 0 | 0 | 234.70 | 234.70 | 0.00 | 22 | Google | 110.00 |
| pou | P000621 | Nellie Pou | House | NJ | D | 14 | 7 | 4 | 9461.96 | 9461.96 | 0.00 | 81 | Anthropic | 3500.00 |
| pressley | P000617 | Ayanna Pressley | House | MA | D | 17 | 9 | 3 | 10666.66 | 10666.66 | 0.00 | 310 | Anthropic | 3500.00 |
| quigley | Q000023 | Mike Quigley | House | IL | D | 0 | 0 | 0 | 0.00 | 0.00 | 0.00 | 0 |  |  |
| ramirez | R000617 | Delia C. Ramirez | House | IL | D | 15 | 6 | 2 | 7445.67 | 7445.67 | 0.00 | 75 | Anthropic | 3500.00 |
| randall | R000621 | Emily Randall | House | WA | D | 11 | 7 | 3 | 19671.28 | 19671.28 | 0.00 | 141 | Microsoft | 9115.00 |
| raskin | R000606 | Jamie Raskin | House | MD | D | 17 | 13 | 6 | 27306.06 | 24806.06 | 2500.00 | 313 | Google | 8015.00 |
| reed | R000122 | Jack Reed | Senate | RI | D | 9 | 9 | 8 | 96550.00 | 86550.00 | 10000.00 | 35 | Anthropic | 58500.00 |
| reschenthaler | R000610 | Guy Reschenthaler | House | PA | R | 11 | 9 | 4 | 21611.88 | 16603.38 | 5008.50 | 201 | Microsoft | 7012.50 |
| ricketts | R000618 | Pete Ricketts | Senate | NE | R | 14 | 8 | 6 | 42054.98 | 42054.98 | 0.00 | 91 | Google | 18725.00 |
| riley | R000622 | Josh Riley | House | NY | D | 17 | 13 | 10 | 58544.94 | 57544.94 | 1000.00 | 162 | Apple | 23798.79 |
| risch | R000584 | James E. Risch | Senate | ID | R | 9 | 7 | 6 | 21781.76 | 21781.76 | 0.00 | 37 | Microsoft | 8215.30 |
| rivas | R000620 | Luz M. Rivas | House | CA | D | 12 | 6 | 3 | 17644.00 | 17374.00 | 270.00 | 35 | Broadcom | 7000.00 |
| rivet | M001237 | Kristen McDonald Rivet | House | MI | D | 18 | 11 | 7 | 51084.00 | 51084.00 | 0.00 | 246 | Anthropic | 21500.00 |
| rogers | R000575 | Mike Rogers | House | AL | R | 5 | 5 | 4 | 64950.00 | 49200.00 | 15750.00 | 33 | Anthropic | 45000.00 |
| rogers-ky | R000395 | Harold Rogers | House | KY | R | 1 | 1 | 1 | 2000.00 | 2000.00 | 0.00 | 3 | Boeing | 2000.00 |
| rose | R000612 | John W. Rose | House | TN | R | 0 | 0 | 0 | 0.00 | 0.00 | 0.00 | 0 |  |  |
| rosen | R000608 | Jacky Rosen | Senate | NV | D | 15 | 7 | 4 | 18310.73 | 12310.73 | 6000.00 | 250 | Anthropic | 12000.00 |
| ross | R000305 | Deborah K. Ross | House | NC | D | 6 | 5 | 3 | 42707.00 | 7707.00 | 35000.00 | 21 | Anthropic | 35000.00 |
| rounds | R000605 | Mike Rounds | Senate | SD | R | 9 | 7 | 7 | 131590.48 | 131590.48 | 0.00 | 45 | Anthropic | 61600.00 |
| rouzer | R000603 | David Rouzer | House | NC | R | 1 | 1 | 1 | 1500.00 | 1500.00 | 0.00 | 1 | Boeing | 1500.00 |
| roy | R000614 | Chip Roy | House | TX | R | 5 | 2 | 0 | 891.60 | 891.60 | 0.00 | 31 | Meta | 500.00 |
| ruiz | R000599 | Raul Ruiz | House | CA | D | 15 | 5 | 1 | 3564.00 | 1001.00 | 2563.00 | 337 | Comcast | 1032.00 |
| rulli | R000619 | Michael A. Rulli | House | OH | R | 1 | 1 | 0 | 520.51 | 520.51 | 0.00 | 1 | JPMorgan Chase | 520.51 |
| rutherford | R000609 | John H. Rutherford | House | FL | R | 1 | 1 | 1 | 2000.00 | 2000.00 | 0.00 | 2 | Boeing | 2000.00 |
| ryan | R000579 | Patrick Ryan | House | NY | D | 15 | 5 | 5 | 52475.69 | 47400.69 | 5075.00 | 50 | Anthropic | 39000.00 |
| salazar | S000168 | Maria Elvira Salazar | House | FL | R | 5 | 1 | 1 | 8491.87 | 8491.87 | 0.00 | 17 | Goldman Sachs | 8425.00 |
| salinas | S001226 | Andrea Salinas | House | OR | D | 13 | 5 | 5 | 31425.00 | 16425.00 | 15000.00 | 42 | Anthropic | 25500.00 |
| sanchez | S001156 | Linda T. Sánchez | House | CA | D | 2 | 2 | 1 | 11000.00 | 11000.00 | 0.00 | 4 | Comcast | 10500.00 |
| sanders | S000033 | Bernard Sanders | Senate | VT | I | 21 | 19 | 18 | 239516.13 | 237181.13 | 2335.00 | 7397 | Google | 47072.14 |
| scalise | S001176 | Steve Scalise | House | LA | R | 12 | 6 | 4 | 12896.91 | 12896.91 | 0.00 | 142 | Meta | 5000.00 |
| scanlon | S001205 | Mary Gay Scanlon | House | PA | D | 4 | 2 | 1 | 1825.00 | 1825.00 | 0.00 | 29 | Comcast | 1500.00 |
| schakowsky | S001145 | Janice D. Schakowsky | House | IL | D | 0 | 0 | 0 | 0.00 | 0.00 | 0.00 | 0 |  |  |
| schatz | S001194 | Brian Schatz | Senate | HI | D | 8 | 5 | 4 | 97592.70 | 82092.70 | 15500.00 | 56 | Anthropic | 62500.00 |
| schiff | S001150 | Adam B. Schiff | Senate | CA | D | 21 | 18 | 12 | 79955.32 | 51955.32 | 28000.00 | 1065 | Anthropic | 44500.00 |
| schmidt | S001228 | Derek Schmidt | House | KS | R | 2 | 0 | 0 | 38.56 | 38.56 | 0.00 | 18 | Amazon | 38.50 |
| schmitt | S001227 | Eric Schmitt | Senate | MO | R | 10 | 5 | 4 | 11564.52 | 3684.03 | 7880.49 | 287 | AT&T | 4614.24 |
| schneider | S001190 | Bradley Scott Schneider | House | IL | D | 7 | 5 | 3 | 11925.00 | 11925.00 | 0.00 | 57 | Amazon | 3505.00 |
| scholten | S001221 | Hillary J. Scholten | House | MI | D | 10 | 6 | 2 | 4725.00 | 4725.00 | 0.00 | 19 | Boeing | 2010.00 |
| schrier | S001216 | Kim Schrier | House | WA | D | 11 | 9 | 7 | 90531.75 | 70531.75 | 20000.00 | 445 | Anthropic | 34000.00 |
| schultz | W000797 | Debbie Wasserman Schultz | House | FL | D | 10 | 5 | 4 | 14785.00 | 11736.00 | 3049.00 | 21 | Comcast | 5000.00 |
| schumer | S000148 | Charles E. Schumer | Senate | NY | D | 10 | 3 | 1 | 5013.58 | 5013.58 | 0.00 | 115 | JPMorgan Chase | 4010.00 |
| schweikert | S001183 | David Schweikert | House | AZ | R | 3 | 0 | 0 | 11.73 | 11.73 | 0.00 | 28 | Amazon | 6.70 |
| scott | S001184 | Tim Scott | Senate | SC | R | 17 | 7 | 3 | 12310.69 | 9810.69 | 2500.00 | 879 | Walmart | 6480.78 |
| scott-fl | S001217 | Rick Scott | Senate | FL | R | 3 | 1 | 0 | 446.35 | 446.35 | 0.00 | 28 | Lockheed Martin | 350.00 |
| scott-ga | S001189 | Austin Scott | House | GA | R | 1 | 1 | 0 | 250.00 | 250.00 | 0.00 | 1 | Amazon | 250.00 |
| scott-va | S000185 | Robert C. "Bobby" Scott | House | VA | D | 1 | 1 | 0 | 250.00 | 250.00 | 0.00 | 1 | JPMorgan Chase | 250.00 |
| self | S001224 | Keith Self | House | TX | R | 5 | 0 | 0 | 178.98 | 178.98 | 0.00 | 35 | Walmart | 148.76 |
| sessions | S000250 | Pete Sessions | House | TX | R | 1 | 1 | 1 | 2500.00 | 2500.00 | 0.00 | 3 | Amazon | 2500.00 |
| sewell | S001185 | Terri A. Sewell | House | AL | D | 2 | 0 | 0 | 151.00 | 151.00 | 0.00 | 3 | Boeing | 100.00 |
| shaheen | S001181 | Jeanne Shaheen | Senate | NH | D | 6 | 4 | 2 | 4865.00 | 15.00 | 4850.00 | 10 | Microsoft | 2000.00 |
| sheehy | S001232 | Tim Sheehy | Senate | MT | R | 9 | 3 | 3 | 6129.40 | 3129.40 | 3000.00 | 69 | JPMorgan Chase | 2500.00 |
| sherman | S000344 | Brad Sherman | House | CA | D | 2 | 2 | 2 | 4800.00 | 4800.00 | 0.00 | 2 | Goldman Sachs | 3800.00 |
| shreve | S001229 | Jefferson Shreve | House | IN | R | 3 | 1 | 1 | 3500.56 | 3500.56 | 0.00 | 9 | Anthropic | 3500.00 |
| simon | S001231 | Lateefah Simon | House | CA | D | 12 | 9 | 6 | 26673.17 | 26673.17 | 0.00 | 73 | Broadcom | 10545.00 |
| simpson | S001148 | Michael K. Simpson | House | ID | R | 1 | 1 | 1 | 1500.00 | 1500.00 | 0.00 | 1 | Micron | 1500.00 |
| slotkin | S001208 | Elissa Slotkin | Senate | MI | D | 18 | 16 | 9 | 40747.36 | 14372.36 | 26375.00 | 554 | Comcast | 8325.00 |
| smith | S000510 | Adam Smith | House | WA | D | 10 | 10 | 10 | 210012.00 | 184012.00 | 26000.00 | 210 | Anthropic | 70000.00 |
| smith-mn | S001203 | Tina Smith | Senate | MN | D | 3 | 1 | 0 | 280.00 | 30.00 | 250.00 | 5 | Amazon | 255.00 |
| smith-mo | S001195 | Jason Smith | House | MO | R | 6 | 3 | 2 | 46770.62 | 46770.62 | 0.00 | 45 | Google | 40250.00 |
| smith-ne | S001172 | Adrian Smith | House | NE | R | 1 | 1 | 1 | 2000.00 | 2000.00 | 0.00 | 1 | Google | 2000.00 |
| smith-nj | S000522 | Christopher H. Smith | House | NJ | R | 5 | 4 | 3 | 7550.00 | 7550.00 | 0.00 | 6 | Google | 2500.00 |
| smucker | S001199 | Lloyd Smucker | House | PA | R | 1 | 0 | 0 | 25.00 | 25.00 | 0.00 | 1 | Comcast | 25.00 |
| sorensen | S001225 | Eric Sorensen | House | IL | D | 9 | 4 | 3 | 12217.50 | 12217.50 | 0.00 | 49 | AMD | 7000.00 |
| soto | S001200 | Darren Soto | House | FL | D | 13 | 9 | 6 | 47810.54 | 32810.54 | 15000.00 | 33 | Anthropic | 38500.00 |
| spartz | S000929 | Victoria Spartz | House | IN | R | 2 | 2 | 0 | 700.00 | 700.00 | 0.00 | 3 | Amazon | 500.00 |
| stansbury | S001218 | Melanie A. Stansbury | House | NM | D | 13 | 5 | 0 | 2427.35 | 2427.35 | 0.00 | 83 | Google | 660.00 |
| stanton | S001211 | Greg Stanton | House | AZ | D | 8 | 6 | 4 | 9979.00 | 7479.00 | 2500.00 | 35 | Broadcom | 3600.00 |
| stauber | S001212 | Pete Stauber | House | MN | R | 0 | 0 | 0 | 0.00 | 0.00 | 0.00 | 0 |  |  |
| stefanik | S001196 | Elise M. Stefanik | House | NY | R | 4 | 2 | 0 | 910.05 | 790.05 | 120.00 | 31 | Walmart | 500.00 |
| steil | S001213 | Bryan Steil | House | WI | R | 6 | 2 | 2 | 8619.50 | 8619.50 | 0.00 | 46 | Microsoft | 7000.00 |
| steube | S001214 | W. Gregory Steube | House | FL | R | 4 | 2 | 2 | 5385.51 | 5385.51 | 0.00 | 5 | Anthropic | 3500.00 |
| stevens | S001215 | Haley M. Stevens | House | MI | D | 20 | 17 | 14 | 68582.70 | 68082.70 | 500.00 | 352 | Google | 10714.00 |
| strickland | S001159 | Marilyn Strickland | House | WA | D | 8 | 8 | 6 | 62547.44 | 41547.44 | 21000.00 | 54 | Anthropic | 37500.00 |
| strong | S001220 | Dale W. Strong | House | AL | R | 5 | 4 | 4 | 10245.09 | 10245.09 | 0.00 | 10 | Boeing | 6000.00 |
| stutzman | S001188 | Marlin A. Stutzman | House | IN | R | 4 | 1 | 1 | 1174.89 | 1174.89 | 0.00 | 17 | Microsoft | 1041.02 |
| subramanyam | S001230 | Suhas Subramanyam | House | VA | D | 11 | 5 | 4 | 12829.54 | 12829.54 | 0.00 | 34 | Google | 7600.00 |
| sullivan | S001198 | Dan Sullivan | Senate | AK | R | 15 | 12 | 6 | 50439.87 | 50439.87 | 0.00 | 186 | Anthropic | 21000.00 |
| suozzi | S001201 | Thomas R. Suozzi | House | NY | D | 14 | 12 | 9 | 71827.82 | 66827.82 | 5000.00 | 113 | JPMorgan Chase | 26577.94 |
| sykes | S001223 | Emilia Strong Sykes | House | OH | D | 15 | 10 | 4 | 19201.52 | 19201.52 | 0.00 | 138 | Microsoft | 6347.98 |
| takano | T000472 | Mark Takano | House | CA | D | 8 | 2 | 2 | 9406.00 | 9406.00 | 0.00 | 40 | Apple | 6130.00 |
| taylor | T000490 | David J. Taylor | House | OH | R | 5 | 2 | 0 | 1313.69 | 916.59 | 397.10 | 81 | Walmart | 598.25 |
| tenney | T000478 | Claudia Tenney | House | NY | R | 2 | 2 | 1 | 2275.36 | 2275.36 | 0.00 | 9 | JPMorgan Chase | 2000.00 |
| thanedar | T000488 | Shri Thanedar | House | MI | D | 5 | 2 | 0 | 1175.00 | 1175.00 | 0.00 | 26 | Amazon | 505.00 |
| thompson | T000193 | Bennie G. Thompson | House | MS | D | 1 | 0 | 0 | 100.00 | 100.00 | 0.00 | 1 | Google | 100.00 |
| thompson-ca | T000460 | Mike Thompson | House | CA | D | 6 | 4 | 2 | 10989.76 | 10989.76 | 0.00 | 17 | JPMorgan Chase | 7506.00 |
| thompson-pa | T000467 | Glenn Thompson | House | PA | R | 0 | 0 | 0 | 0.00 | 0.00 | 0.00 | 0 |  |  |
| thune | T000250 | John Thune | Senate | SD | R | 8 | 2 | 1 | 8647.00 | 125.85 | 8521.15 | 18 | Anthropic | 8000.00 |
| tiffany | T000165 | Thomas P. Tiffany | House | WI | R | 0 | 0 | 0 | 0.00 | 0.00 | 0.00 | 0 |  |  |
| tillis | T000476 | Thom Tillis | Senate | NC | R | 6 | 2 | 2 | 11314.61 | 11314.61 | 0.00 | 18 | Meta | 7500.00 |
| timmons | T000480 | William R. Timmons IV | House | SC | R | 1 | 1 | 0 | 500.00 | 500.00 | 0.00 | 1 | Meta | 500.00 |
| titus | T000468 | Dina Titus | House | NV | D | 7 | 3 | 1 | 4495.00 | 4495.00 | 0.00 | 10 | Qualcomm | 3500.00 |
| tlaib | T000481 | Rashida Tlaib | House | MI | D | 19 | 15 | 7 | 55891.94 | 54768.61 | 1123.33 | 1051 | Microsoft | 21987.20 |
| tokuda | T000487 | Jill N. Tokuda | House | HI | D | 4 | 2 | 2 | 47200.00 | 27200.00 | 20000.00 | 13 | Anthropic | 44500.00 |
| tonko | T000469 | Paul Tonko | House | NY | D | 2 | 2 | 1 | 5500.00 | 500.00 | 5000.00 | 2 | Anthropic | 5000.00 |
| torres | T000474 | Norma J. Torres | House | CA | D | 3 | 1 | 1 | 1345.00 | 1345.00 | 0.00 | 3 | Goldman Sachs | 1300.00 |
| torres-ny | T000486 | Ritchie Torres | House | NY | D | 8 | 3 | 3 | 7029.14 | 7029.14 | 0.00 | 39 | JPMorgan Chase | 4538.50 |
| trahan | T000482 | Lori Trahan | House | MA | D | 2 | 1 | 1 | 43578.00 | 3578.00 | 40000.00 | 12 | Anthropic | 43500.00 |
| tran | T000491 | Derek Tran | House | CA | D | 20 | 15 | 9 | 62925.12 | 47925.12 | 15000.00 | 534 | Anthropic | 31500.00 |
| tuberville | T000278 | Tommy Tuberville | Senate | AL | R | 3 | 0 | 0 | 12.00 | 12.00 | 0.00 | 3 | Apple | 10.00 |
| turner | T000463 | Michael R. Turner | House | OH | R | 12 | 4 | 2 | 3140.82 | 3140.82 | 0.00 | 85 | Boeing | 1037.17 |
| underwood | U000040 | Lauren Underwood | House | IL | D | 9 | 3 | 1 | 3863.75 | 3863.75 | 0.00 | 85 | Apple | 2525.00 |
| valadao | V000129 | David G. Valadao | House | CA | R | 10 | 6 | 3 | 6843.19 | 6843.19 | 0.00 | 63 | Boeing | 2510.49 |
| vandrew | V000133 | Jefferson Van Drew | House | NJ | R | 3 | 2 | 1 | 1312.30 | 1312.30 | 0.00 | 3 | Goldman Sachs | 1000.00 |
| vanduyne | V000134 | Beth Van Duyne | House | TX | R | 3 | 1 | 0 | 317.52 | 317.52 | 0.00 | 4 | Lockheed Martin | 260.25 |
| vanepps | V000139 | Matt Van Epps | House | TN | R | 7 | 2 | 0 | 1505.54 | 1505.54 | 0.00 | 84 | Amazon | 698.18 |
| vanhollen | V000128 | Chris Van Hollen | Senate | MD | D | 15 | 11 | 6 | 26659.40 | 26659.40 | 0.00 | 104 | AMD | 10000.00 |
| vanorden | V000135 | Derrick Van Orden | House | WI | R | 15 | 5 | 1 | 6177.36 | 6177.36 | 0.00 | 607 | Walmart | 3411.24 |
| vargas | V000130 | Juan Vargas | House | CA | D | 0 | 0 | 0 | 0.00 | 0.00 | 0.00 | 0 |  |  |
| vasquez | V000136 | Gabe Vasquez | House | NM | D | 18 | 11 | 9 | 43699.80 | 43699.80 | 0.00 | 221 | Anthropic | 23500.00 |
| veasey | V000131 | Marc A. Veasey | House | TX | D | 4 | 1 | 1 | 2059.00 | 2059.00 | 0.00 | 5 | AT&T | 2025.00 |
| velazquez | V000081 | Nydia M. Velázquez | House | NY | D | 2 | 1 | 0 | 512.10 | 512.10 | 0.00 | 4 | Microsoft | 502.10 |
| vindman | V000138 | Eugene Simon Vindman | House | VA | D | 20 | 20 | 16 | 56050.46 | 56050.46 | 0.00 | 1713 | Anthropic | 6000.00 |
| wagner | W000812 | Ann Wagner | House | MO | R | 7 | 3 | 1 | 2405.65 | 2405.65 | 0.00 | 49 | Comcast | 1500.00 |
| wahab | W000832 | Aisha Wahab | House | CA | D | 16 | 9 | 7 | 54061.65 | 54061.65 | 0.00 | 87 | Anthropic | 14000.00 |
| walberg | W000798 | Tim Walberg | House | MI | R | 3 | 2 | 2 | 2882.62 | 2882.62 | 0.00 | 5 | JPMorgan Chase | 1800.00 |
| walkinshaw | W000831 | James R. Walkinshaw | House | VA | D | 11 | 10 | 7 | 29020.00 | 28928.00 | 92.00 | 54 | Amazon | 8623.00 |
| warner | W000805 | Mark R. Warner | Senate | VA | D | 19 | 17 | 12 | 371916.64 | 350916.64 | 21000.00 | 420 | Goldman Sachs | 98400.00 |
| warnock | W000790 | Raphael G. Warnock | Senate | GA | D | 19 | 14 | 10 | 78965.52 | 17465.52 | 61500.00 | 860 | Anthropic | 45000.00 |
| warren | W000817 | Elizabeth Warren | Senate | MA | D | 17 | 16 | 11 | 24989.09 | 24892.59 | 96.50 | 1145 | Google | 5042.34 |
| waters | W000187 | Maxine Waters | House | CA | D | 8 | 2 | 1 | 3884.35 | 3884.35 | 0.00 | 13 | JPMorgan Chase | 3500.00 |
| weber | W000814 | Randy K. Weber, Sr. | House | TX | R | 0 | 0 | 0 | 0.00 | 0.00 | 0.00 | 0 |  |  |
| webster | W000806 | Daniel Webster | House | FL | R | 0 | 0 | 0 | 0.00 | 0.00 | 0.00 | 0 |  |  |
| welch | W000800 | Peter Welch | Senate | VT | D | 4 | 3 | 3 | 11011.09 | 11.09 | 11000.00 | 7 | Anthropic | 5000.00 |
| westerman | W000821 | Bruce Westerman | House | AR | R | 0 | 0 | 0 | 0.00 | 0.00 | 0.00 | 0 |  |  |
| whitehouse | W000802 | Sheldon Whitehouse | Senate | RI | D | 7 | 5 | 5 | 11705.00 | 6705.00 | 5000.00 | 16 | Microsoft | 5000.00 |
| whitesides | W000830 | George Whitesides | House | CA | D | 17 | 11 | 9 | 42866.36 | 42866.36 | 0.00 | 181 | Google | 13331.86 |
| wicker | W000437 | Roger F. Wicker | Senate | MS | R | 3 | 3 | 3 | 87500.00 | 23000.00 | 64500.00 | 58 | Lockheed Martin | 49500.00 |
| wied | W000829 | Tony Wied | House | WI | R | 2 | 0 | 0 | 42.50 | 42.50 | 0.00 | 4 | AT&T | 23.75 |
| williams | W000788 | Nikema Williams | House | GA | D | 6 | 0 | 0 | 213.00 | 213.00 | 0.00 | 6 | Intel | 100.00 |
| williams-tx | W000816 | Roger Williams | House | TX | R | 0 | 0 | 0 | 0.00 | 0.00 | 0.00 | 0 |  |  |
| wilson | W000808 | Frederica S. Wilson | House | FL | D | 0 | 0 | 0 | 0.00 | 0.00 | 0.00 | 0 |  |  |
| wilson-sc | W000795 | Joe Wilson | House | SC | R | 0 | 0 | 0 | 0.00 | 0.00 | 0.00 | 0 |  |  |
| wittman | W000804 | Robert J. Wittman | House | VA | R | 7 | 6 | 4 | 54617.49 | 54617.49 | 0.00 | 79 | Lockheed Martin | 43615.41 |
| womack | W000809 | Steve Womack | House | AR | R | 2 | 2 | 1 | 21951.00 | 21951.00 | 0.00 | 19 | Walmart | 21451.00 |
| wyden | W000779 | Ron Wyden | Senate | OR | D | 8 | 3 | 1 | 20021.44 | 20021.44 | 0.00 | 79 | Anthropic | 19000.00 |
| yakym | Y000067 | Rudy Yakym III | House | IN | R | 16 | 7 | 3 | 10129.05 | 10129.05 | 0.00 | 382 | Amazon | 5689.81 |
| young | Y000064 | Todd Young | Senate | IN | R | 5 | 3 | 3 | 16357.95 | 5357.95 | 11000.00 | 7 | Microsoft | 10000.00 |
| zinke | Z000018 | Ryan K. Zinke | House | MT | R | 10 | 4 | 0 | 3477.52 | 2512.36 | 965.16 | 321 | Walmart | 826.45 |
