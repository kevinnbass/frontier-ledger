# Every recipient of Reid Hoffman’s political money in the count

Table `reid-hoffman-recipients` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One recipient of political money in Reid Hoffman’s name, all election cycles added.

Note: Side follows the study’s rule: the party of a candidate or party committee, or the side a committee’s own spending took. A name can mislead: a committee called Republican can spend for Democrats.

- Rows: 523
- CSV: [reid-hoffman-recipients.csv](reid-hoffman-recipients.csv)
- Key: `recipient_id`
- Shown on the site at: `#/analysis/reid-hoffman-giving`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| recipient_id | id | FEC committee ID, tax number or state filer ID. |
| recipient | string | Name as filed, or a fuller public name where one was found. For one Virginia committee no name was found. |
| name_as_filed | list | Every form of the name in the filings used. |
| kind | string | Kind of recipient. |
| money | string | Given, or spent by Hoffman directly. |
| side | string | Democratic, Republican or no party side. |
| usd | usd | Net dollars after refunds. |
| probable_usd | usd | Part of it on lines the study rates as probably, not certainly, Hoffman’s. Below zero where those lines are refunds. |
| first_cycle | integer | First election cycle with a line, named by its last year. |
| last_cycle | integer | Last election cycle with a line. |

## Rows

All 523 rows.

| recipient_id | recipient | name_as_filed | kind | money | side | usd | probable_usd | first_cycle | last_cycle |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| WI:300054 | Democratic Party of Wisconsin | Democratic Party of Wisconsin | State and local committees | Given | Democratic | 23910000.00 | 23910000.00 | 2020 | 2026 |
| C00918268 | Lone Star Rising PAC | LONE STAR RISING PAC | Super PACs | Given | Democratic | 16500000.00 | 0.00 | 2026 | 2026 |
| C00495028 | House Majority PAC | HOUSE MAJORITY PAC \| HMP | Hybrid PACs | Given | Democratic | 15803000.00 | 0.00 | 2018 | 2026 |
| C00669259 | FF PAC | FF PAC | Hybrid PACs | Given | Democratic | 10250000.00 | 0.00 | 2024 | 2024 |
| C00804856 | Republican Accountability PAC | REPUBLICAN ACCOUNTABILITY PAC | Super PACs | Given | Democratic | 9490000.00 | 0.00 | 2022 | 2024 |
| C00484642 | SMP | SMP | Super PACs | Given | Democratic | 8550000.00 | 0.00 | 2018 | 2026 |
| C00915595 | Government That Works PAC | GOVERNMENT THAT WORKS PAC | Hybrid PACs | Given | Democratic | 5500000.00 | 0.00 | 2026 | 2026 |
| C90019498 | Reid Hoffman’s own campaign spending | HOFFMAN, REID (Form 5, own independent expenditures) | Own campaign spending | Spent | Democratic | 4514212.00 | 0.00 | 2020 | 2020 |
| C00752691 | One for All Committee | ONE FOR ALL COMMITTEE | Super PACs | Given | Democratic | 4228000.00 | 0.00 | 2020 | 2024 |
| C00658476 | Democratic Grassroots Victory Fund | DEMOCRATIC GRASSROOTS VICTORY FUND | Joint fundraising committees | Given | Democratic | 3141207.62 | -25720.00 | 2020 | 2022 |
| PA:20160016 | Shapiro for Pennsylvania | Shapiro for Pennsylvania | State and local committees | Given | Democratic | 2150000.00 | 0.00 | 2022 | 2026 |
| C00492140 | AB PAC | AB PAC | Hybrid PACs | Given | Democratic | 2000000.00 | 0.00 | 2020 | 2024 |
| C00857177 | Granite for America | GRANITE FOR AMERICA | Super PACs | Given | Democratic | 2000000.00 | 2000000.00 | 2024 | 2024 |
| C00804823 | Mainstream Democrats PAC | MAINSTREAM DEMOCRATS PAC | Super PACs | Given | Democratic | 1880000.00 | 0.00 | 2022 | 2024 |
| C00786830 | Welcomepac | WELCOMEPAC | Hybrid PACs | Given | Democratic | 1781000.00 | 0.00 | 2022 | 2024 |
| C00744946 | Harris Victory Fund | BIDEN VICTORY FUND \| HARRIS VICTORY FUND | Joint fundraising committees | Given | Democratic | 1685400.00 | 0.00 | 2020 | 2024 |
| EIN823276502 | The Arena 527 | The Arena 527 | Groups that report to the IRS | Given | No party side | 1675000.00 | 0.00 | 2018 | 2024 |
| C00042366 | DSCC | DSCC | Party committees | Given | Democratic | 1647700.00 | 0.00 | 2020 | 2026 |
| EIN521304889 | Democratic Governors Association | Democratic Governors Association | Groups that report to the IRS | Given | Democratic | 1543333.00 | 0.00 | 2018 | 2026 |
| C00701888 | Unite the Country | UNITE THE COUNTRY | Super PACs | Given | Democratic | 1500000.00 | 0.00 | 2020 | 2020 |
| C00850040 | Free and Fair PAC, Inc. | FREE AND FAIR PAC, INC. | Super PACs | Given | No party side | 1500000.00 | 0.00 | 2024 | 2024 |
| C00000935 | DCCC | DCCC | Party committees | Given | Democratic | 1040100.00 | 0.00 | 2020 | 2026 |
| C00495861 | Priorities USA Action | PRIORITIES USA ACTION | Super PACs | Given | Democratic | 1000000.00 | 0.00 | 2012 | 2012 |
| C00562587 | Mayday PAC | MAYDAY PAC | Super PACs | Given | Democratic | 1000000.00 | 0.00 | 2014 | 2014 |
| C00631556 | Forward Majority Action | FORWARD MAJORITY ACTION | Super PACs | Given | No party side | 1000000.00 | 0.00 | 2018 | 2018 |
| C00743682 | Straight Talk Politics PAC | STRAIGHT TALK POLITICS PAC | Hybrid PACs | Given | Democratic | 1000000.00 | 0.00 | 2020 | 2022 |
| C00851584 | New Engagement PAC | NEW ENGAGEMENT PAC | Super PACs | Given | No party side | 1000000.00 | 0.00 | 2026 | 2026 |
| CO:20175032146 | Frontier Fairness PAC | FRONTIER FAIRNESS PAC | State and local committees | Given | No party side | 1000000.00 | 0.00 | 2018 | 2018 |
| EIN822384417 | The PAC for America's Future | The PAC for America's Future | Groups that report to the IRS | Given | No party side | 800000.00 | 0.00 | 2022 | 2022 |
| C00754069 | PAF | PAF | Hybrid PACs | Given | Democratic | 770000.00 | 0.00 | 2024 | 2024 |
| C00609388 | Blackpac | BLACK PAC \| BLACKPAC | Super PACs | Given | Democratic | 750000.00 | 0.00 | 2020 | 2024 |
| C00679191 | Digidems PAC | DIGIDEMS PAC | Hybrid PACs | Given | Democratic | 718900.00 | -26200.00 | 2020 | 2026 |
| C00812495 | State Democracy Defenders PAC | STATE DEMOCRACY DEFENDERS PAC | Hybrid PACs | Given | Democratic | 650000.00 | 0.00 | 2024 | 2024 |
| C00634584 | The Arena PAC | THE ARENA PAC | Super PACs | Given | No party side | 625000.00 | 0.00 | 2018 | 2018 |
| CA1366671 | San Franciscans to Hold Campos Accountable, Vote No On Campos for Assembly 2014, With Major Funding By Reid Hoffman | SAN FRANCISCANS TO HOLD CAMPOS ACCOUNTABLE, VOTE NO ON CAMPOS FOR ASSEMBLY 2014, WITH MAJOR FUNDING BY REID HOFFMAN | State and local committees | Given | No party side | 600000.00 | 0.00 | 2014 | 2014 |
| C00884239 | Women4Us, Inc. | WOMEN4US, INC. | Super PACs | Given | Democratic | 518000.00 | 0.00 | 2024 | 2024 |
| C00523589 | American Unity PAC Inc | AMERICAN UNITY PAC INC | Super PACs | Given | Republican | 500000.00 | 0.00 | 2022 | 2022 |
| C00693515 | Fair Fight | FAIR FIGHT | Hybrid PACs | Given | Democratic | 500000.00 | 0.00 | 2020 | 2020 |
| C00887125 | Montana Voters PAC | MONTANA VOTERS PAC | Super PACs | Given | Democratic | 500000.00 | 0.00 | 2026 | 2026 |
| C00912444 | New Jersey Voices and Families | NEW JERSEY VOICES AND FAMILIES | Super PACs | Given | No party side | 500000.00 | 0.00 | 2026 | 2026 |
| C00958843 | Kentuckians Not Corruption |  | Other federal committees | Given | No party side | 500000.00 | 0.00 | 2026 | 2026 |
| CA1422708 | Committee for Positive Social Change Supporting Josh Becker for Senate 2020 | Committee for Positive Social Change Supporting Josh Becker for Senate 2020 | State and local committees | Given | No party side | 500000.00 | 0.00 | 2020 | 2020 |
| NC:STA-29M3E4-C-001 | NC Democratic Leadership Committee (NCDLC) | NC DEMOCRATIC LEADERSHIP COMMITTEE (NCDLC) | State and local committees | Given | Democratic | 500000.00 | 0.00 | 2024 | 2024 |
| NC:STA-C3839N-C-001 | NC Dec - State | NC DEC - STATE | State and local committees | Given | Democratic | 453200.00 | 0.00 | 2024 | 2024 |
| C00586537 | Hillary Victory Fund | HILLARY VICTORY FUND | Joint fundraising committees | Given | Democratic | 413400.00 | 0.00 | 2016 | 2016 |
| C00687459 | Republican Women for Progress PAC | REPUBLICAN WOMEN FOR PROGRESS PAC | Super PACs | Given | Democratic | 400000.00 | 0.00 | 2018 | 2018 |
| C00492421 | Nancy Pelosi Victory Fund | NANCY PELOSI VICTORY FUND | Joint fundraising committees | Given | Democratic | 363400.00 | 0.00 | 2020 | 2022 |
| EIN263881408 | Progressive Change Campaign Committee Non-Federal Account | Progressive Change Campaign Committee Non-Federal Account | Groups that report to the IRS | Given | No party side | 355000.00 | 0.00 | 2020 | 2024 |
| C00768200 | Jeffries Victory Fund | JEFFRIES VICTORY FUND | Joint fundraising committees | Given | Democratic | 322100.00 | 0.00 | 2026 | 2026 |
| C00631549 | Forward Majority Action | FORWARD MAJORITY ACTION | Super PACs | Given | Democratic | 300000.00 | 0.00 | 2020 | 2024 |
| C00690784 | Common Ground | COMMON GROUND | Hybrid PACs | Given | Democratic | 300000.00 | 0.00 | 2018 | 2018 |
| VA:PAC-17-00392 | Win Virginia LLC | WIN VIRGINIA LLC | State and local committees | Given | No party side | 300000.00 | 0.00 | 2018 | 2018 |
| C00589507 | AAPI Victory Fund, Inc. | AAPI VICTORY FUND, INC. | Other PACs | Given | Democratic | 270000.00 | 0.00 | 2018 | 2020 |
| C00626887 | Fifty Second Street Fund | FIFTY SECOND STREET FUND | Super PACs | Given | Democratic | 265385.00 | 15385.00 | 2016 | 2016 |
| C00639997 | The People's House Project, Inc. | THE PEOPLE'S HOUSE PROJECT, INC. | Hybrid PACs | Given | Democratic | 250000.00 | 0.00 | 2018 | 2018 |
| C00687897 | Partnership for An Opiod-Free Appalachia | PARTNERSHIP FOR AN OPIOD-FREE APPALACHIA | Super PACs | Given | Democratic | 250000.00 | 0.00 | 2018 | 2018 |
| C00792259 | Put Utah First PAC | PUT UTAH FIRST PAC | Super PACs | Given | Democratic | 250000.00 | 0.00 | 2022 | 2022 |
| C00797829 | Stop Him Now | STOP HIM NOW | Super PACs | Given | Democratic | 250000.00 | 0.00 | 2022 | 2022 |
| C00824342 | Way Back PAC | WAY BACK PAC | Hybrid PACs | Given | Democratic | 250000.00 | 0.00 | 2026 | 2026 |
| C00828061 | SFA Fund, Inc | SFA FUND, INC | Hybrid PACs | Given | Republican | 250000.00 | 0.00 | 2024 | 2024 |
| C00893362 | Forward PAC Inc. | FORWARD PAC INC. | Hybrid PACs | Given | Democratic | 250000.00 | 0.00 | 2024 | 2024 |
| C00944389 | Wheel Dog PAC | WHEEL DOG PAC | Super PACs | Given | No party side | 250000.00 | 0.00 | 2026 | 2026 |
| EIN815222116 | Run for Something PAC | Run for Something PAC | Groups that report to the IRS | Given | No party side | 250000.00 | 0.00 | 2018 | 2018 |
| IA:5185 | Rob Sand for Iowa | Rob Sand for Iowa | State and local committees | Given | Democratic | 250000.00 | 250000.00 | 2026 | 2026 |
| VA:CC-23-02436 | Spanberger for Governor | Spanberger for Governor | State and local committees | Given | Democratic | 250000.00 | 0.00 | 2024 | 2024 |
| C00679209 | Digidems Committee | DIGIDEMS COMMITTEE | Joint fundraising committees | Given | Democratic | 215839.00 | -28261.00 | 2018 | 2018 |
| C00854059 | One Giant Leap PAC | ONE GIANT LEAP PAC | Super PACs | Given | Democratic | 200000.00 | 0.00 | 2024 | 2026 |
| EIN823878834 | Rust Belt Rising Inc | Rust Belt Rising Inc | Groups that report to the IRS | Given | No party side | 200000.00 | 0.00 | 2018 | 2018 |
| C00679191:not_mapped | DigiDems PAC | DIGIDEMS PAC (destination not mapped) | Other federal committees | Given | Democratic | 199700.00 | 0.00 | 2020 | 2024 |
| EIN831479660 | Vote Tripling | Vote Tripling | Groups that report to the IRS | Given | No party side | 195000.00 | 0.00 | 2020 | 2020 |
| WI:0400001 | Assembly Democratic Camp Comm | Assembly Democratic Camp Comm | State and local committees | Given | Democratic | 175000.00 | 175000.00 | 2026 | 2026 |
| C00341396 | Moveon.Org Political Action | MOVEON.ORG POLITICAL ACTION | Hybrid PACs | Given | Democratic | 156723.86 | 0.00 | 2024 | 2026 |
| C00868935 | Buckeyes for Values | BUCKEYES FOR VALUES | Super PACs | Given | Republican | 150000.00 | 0.00 | 2024 | 2024 |
| NY:22031 | Working Families Party Inc. | Working Families Party Inc. | State and local committees | Given | No party side | 150000.00 | 150000.00 | 2018 | 2018 |
| C00868448 | Clear Choice PAC, Inc | CLEAR CHOICE PAC, INC | Super PACs | Given | No party side | 125000.00 | 0.00 | 2024 | 2024 |
| C00660985 | Democratic Victory Fund | DEMOCRATIC VICTORY FUND | Hybrid PACs | Given | Democratic | 110000.00 | 0.00 | 2018 | 2020 |
| C00010603 | DNC Services Corp./Dem. Nat'l Committee | DNC SERVICES CORPORATION/DEMOCRATIC NATIONAL COMMITTEE \| DNC SERVICES CORP./DEM. NAT'L COMMITTEE | Party committees | Given | Democratic | 106570.00 | 0.00 | 2014 | 2018 |
| C00675488 | House Victory Project | HOUSE VICTORY PROJECT | Joint fundraising committees | Given | Democratic | 105300.00 | 0.00 | 2018 | 2018 |
| C00854893 | Railroaders for Public Safety | RAILROADERS FOR PUBLIC SAFETY | Super PACs | Given | Democratic | 100000.00 | 0.00 | 2024 | 2024 |
| OR:21681 | Nick for Oregon | Nick for Oregon | State and local committees | Given | Democratic | 100000.00 | 0.00 | 2022 | 2022 |
| VA:report:436643 | Virginia committee, name not found | VA report 430605 (recipient not in the table) | State and local committees | Given | No party side | 100000.00 | 0.00 | 2026 | 2026 |
| C00619411 | Hillary Action Fund | HILLARY ACTION FUND | Joint fundraising committees | Given | Democratic | 89425.00 | 0.00 | 2016 | 2016 |
| NY:16851 | Friends for Kathy Hochul | Friends for Kathy Hochul | State and local committees | Given | Democratic | 87700.00 | 87700.00 | 2022 | 2024 |
| NJ:467197 | NJ Democratic State Committee | NJ DEMOCRATIC STATE COMMITTEE | State and local committees | Given | Democratic | 79000.00 | 0.00 | 2026 | 2026 |
| C00845289 | Democratic Future Leadership Fund | DEMOCRATIC FUTURE LEADERSHIP FUND | Joint fundraising committees | Given | Democratic | 77600.00 | -13200.00 | 2024 | 2024 |
| CA1319411 | Californians for Trust, Responsibility, Unity & Empowerment PAC | Californians for Trust, Responsibility, Unity & Empowerment PAC | State and local committees | Given | No party side | 75000.00 | 0.00 | 2012 | 2012 |
| C00494740 | Obama Victory Fund 2012 | OBAMA VICTORY FUND 2012 | Joint fundraising committees | Given | Democratic | 71600.00 | 0.00 | 2012 | 2012 |
| C00019331 | Democratic Party of Wisconsin Federal | DEMOCRATIC PARTY OF WISCONSIN \| DEMOCRATIC PARTY OF WISCONSIN FEDERAL | Party committees | Given | Democratic | 60000.00 | 0.00 | 2020 | 2024 |
| CA1375287 | Newsom for California Governor 2018 | Newsom for California Governor 2018 | State and local committees | Given | No party side | 58400.00 | 0.00 | 2016 | 2018 |
| PA:20220295 | Friends of Anna Thomas | FRIENDS OF ANNA THOMAS | State and local committees | Given | Democratic | 56600.00 | 0.00 | 2024 | 2024 |
| CA1333789 | Brown for Governor 2014 | Brown for Governor 2014 | State and local committees | Given | No party side | 54400.00 | 0.00 | 2014 | 2014 |
| EIN202517748 | ActBlue Non-Federal | ActBlue Non-Federal | Groups that report to the IRS | Given | No party side | 50400.00 | 5400.00 | 2018 | 2026 |
| C00099267 | Texas Democratic Party | TEXAS DEMOCRATIC PARTY | Party committees | Given | Democratic | 50000.00 | 0.00 | 2020 | 2024 |
| C00623371 | American Values PAC Inc. | AMERICAN VALUES PAC INC. | Super PACs | Given | Democratic | 50000.00 | 0.00 | 2020 | 2020 |
| C00716423 | The Next 50 PAC | THE NEXT 50 PAC | Hybrid PACs | Given | Democratic | 50000.00 | 0.00 | 2024 | 2024 |
| C00774463 | Democrats Serve | DEMOCRATS SERVE | Hybrid PACs | Given | Democratic | 50000.00 | 0.00 | 2022 | 2022 |
| C00807321 | Project Democracy | PROJECT DEMOCRACY | Hybrid PACs | Given | Democratic | 50000.00 | 0.00 | 2024 | 2024 |
| C00821355 | People for Good Sense | PEOPLE FOR GOOD SENSE | Super PACs | Given | Democratic | 50000.00 | 0.00 | 2022 | 2022 |
| C00824458 | Principled Leaders PAC | PRINCIPLED LEADERS PAC | Hybrid PACs | Given | Democratic | 50000.00 | 0.00 | 2022 | 2022 |
| C00885749 | Consensus Democrats PAC | CONSENSUS DEMOCRATS PAC | Hybrid PACs | Given | Democratic | 50000.00 | 0.00 | 2024 | 2024 |
| CA1380590 | Yes on 62, No on 66. Replace the Costly, Failed Death Penalty System. Sponsored by Taxpayers for Sentencing Reform. | Yes on 62, No on 66. Replace the Costly, Failed Death Penalty System. Sponsored by Taxpayers for Sentencing Reform. | State and local committees | Given | No party side | 50000.00 | 0.00 | 2016 | 2016 |
| CA1381519 | Progress San Francisco | Progress San Francisco | State and local committees | Given | No party side | 50000.00 | 0.00 | 2016 | 2016 |
| GA:NC2006000251 | Democratic Party of Georgia | Democratic Party of Georgia | State and local committees | Given | Democratic | 50000.00 | 0.00 | 2018 | 2018 |
| IA:9098 | Iowa Democratic Party | Iowa Democratic Party | State and local committees | Given | Democratic | 50000.00 | 50000.00 | 2022 | 2022 |
| CA1390562 | We Can't Trust Jane Kim for Senate 2016 Committee | WE CAN'T TRUST JANE KIM FOR SENATE 2016 COMMITTEE | State and local committees | Given | No party side | 49000.00 | 0.00 | 2016 | 2016 |
| NY:1383 | James For NY | James For NY | State and local committees | Given | Democratic | 47100.00 | 47100.00 | 2022 | 2022 |
| C00734319 | Booker Victory Fund | BOOKER VICTORY FUND | Joint fundraising committees | Given | Democratic | 42000.00 | 0.00 | 2020 | 2026 |
| C00031054 | Michigan Democratic State Central Committee | MICHIGAN DEMOCRATIC STATE CENTRAL COMMITTEE | Party committees | Given | Democratic | 40000.00 | 0.00 | 2020 | 2024 |
| C00041269 | Georgia Federal Elections Committee | GEORGIA FEDERAL ELECTIONS COMMITTEE | Party committees | Given | Democratic | 40000.00 | 0.00 | 2020 | 2024 |
| C00167130 | Pennsylvania Democratic Party | PENNSYLVANIA DEMOCRATIC PARTY | Party committees | Given | Democratic | 40000.00 | 0.00 | 2020 | 2024 |
| C00178038 | New Hampshire Democratic Party | NEW HAMPSHIRE DEMOCRATIC PARTY | Party committees | Given | Democratic | 40000.00 | 0.00 | 2020 | 2024 |
| C00636027 | Tech for Campaigns | TECH FOR CAMPAIGNS | Hybrid PACs | Given | No party side | 40000.00 | 0.00 | 2024 | 2024 |
| CA1486858 | Mahan for Governor 2026 | Mahan for Governor 2026 | State and local committees | Given | No party side | 39200.00 | 0.00 | 2026 | 2026 |
| C00165688 | North Carolina Democratic Party - Federal | NORTH CAROLINA DEMOCRATIC PARTY - FEDERAL | Party committees | Given | Democratic | 38714.92 | 0.00 | 2020 | 2024 |
| OH:6167 | Ohio Democratic Party State Candidate Fund | OHIO DEMOCRATIC PARTY STATE CANDIDATE FUND | State and local committees | Given | Democratic | 38123.00 | 0.00 | 2018 | 2018 |
| C00740597 | Warnock Victory Fund | WARNOCK VICTORY FUND | Joint fundraising committees | Given | Democratic | 35700.00 | 0.00 | 2022 | 2026 |
| C00503185 | Ro for Congress Inc | RO FOR CONGRESS, INC \| RO FOR CONGRESS INC. \| RO FOR CONGRESS INC | Federal candidates | Given | Democratic | 35600.00 | 0.00 | 2012 | 2026 |
| C00859611 | Ring the Bell | RING THE BELL | Super PACs | Given | Democratic | 35000.00 | 0.00 | 2024 | 2024 |
| C00025254 | Minnesota Democratic-Farmer-Labor Party | MINNESOTA DEMOCRATIC-FARMER-LABOR PARTY | Party committees | Given | Democratic | 34357.46 | 0.00 | 2020 | 2024 |
| C00166710 | Arizona Democratic Party | ARIZONA DEMOCRATIC PARTY | Party committees | Given | Democratic | 34357.46 | 0.00 | 2020 | 2024 |
| MI:518014 | Gretchen Whitmer for Governor | GRETCHEN WHITMER FOR GOVERNOR | State and local committees | Given | Democratic | 32150.00 | 0.00 | 2022 | 2022 |
| MI:380 | Democratic State Central Committee | DEMOCRATIC STATE CENTRAL COMMITTEE | State and local committees | Given | Democratic | 30000.00 | 0.00 | 2020 | 2020 |
| OH:15484 | Friends of Vince Peterson | FRIENDS OF VINCE PETERSON | State and local committees | Given | Democratic | 27408.82 | 0.00 | 2022 | 2022 |
| OH:15630 | Friends of Rachel Baker | FRIENDS OF RACHEL BAKER | State and local committees | Given | Democratic | 27408.82 | 0.00 | 2022 | 2022 |
| C00752378 | Our Future United | OUR FUTURE UNITED | Super PACs | Given | No party side | 25000.00 | 0.00 | 2020 | 2020 |
| C00765040 | Pic 2021, Inc. | PIC 2021, INC. | Party committees | Given | No party side | 25000.00 | 25000.00 | 2022 | 2022 |
| C00827022 | 2024 Democratic National Convention Committee | 2024 DEMOCRATIC NATIONAL CONVENTION COMMITTEE | Party committees | Given | Democratic | 25000.00 | 0.00 | 2024 | 2024 |
| C00877191 | Common Sense New York | COMMON SENSE NEW YORK | Hybrid PACs | Given | Democratic | 25000.00 | 0.00 | 2024 | 2024 |
| CA1386601 | Committee to Recall Judge Persky | Committee to Recall Judge Persky | State and local committees | Given | No party side | 25000.00 | 0.00 | 2016 | 2016 |
| CA598026 | San Francisco Tenants Union | SAN FRANCISCO TENANTS UNION | State and local committees | Given | No party side | 25000.00 | 0.00 | 2010 | 2010 |
| EIN202921366 | Asian American Small Business PAC | Asian American Small Business PAC | Groups that report to the IRS | Given | No party side | 25000.00 | 0.00 | 2012 | 2012 |
| NJ:408068 | NJ Democratic State Committee | NJ DEMOCRATIC STATE COMMITTEE | State and local committees | Given | Democratic | 25000.00 | 0.00 | 2020 | 2020 |
| C00289603 | Lofgren for Congress | LOFGREN FOR CONGRESS | Federal candidates | Given | Democratic | 22200.00 | 0.00 | 2016 | 2022 |
| C00831164 | New York Majority Fund | NEW YORK MAJORITY FUND | Joint fundraising committees | Given | Democratic | 22000.00 | 0.00 | 2026 | 2026 |
| C00830687 | Baldwin for Wisconsin | BALDWIN FOR WISCONSIN | Joint fundraising committees | Given | Democratic | 21600.00 | 0.00 | 2024 | 2024 |
| NY:11831 | Zephyr For New York | Zephyr For New York | State and local committees | Given | Democratic | 21100.00 | 21100.00 | 2018 | 2018 |
| C00136200 | Rhode Island Democratic State Committee | RHODE ISLAND DEMOCRATIC STATE COMMITTEE | Party committees | Given | Democratic | 20000.00 | 0.00 | 2018 | 2022 |
| C00208991 | Nevada State Democratic Party | NEVADA STATE DEMOCRATIC PARTY | Party committees | Given | Democratic | 20000.00 | 0.00 | 2024 | 2024 |
| C00549782 | Massachusetts Victory Committee | MASSACHUSETTS VICTORY COMMITTEE | Joint fundraising committees | Given | Republican | 20000.00 | 0.00 | 2018 | 2018 |
| C00706861 | Mark Kelly Victory Fund | MARK KELLY VICTORY FUND | Joint fundraising committees | Given | Democratic | 20000.00 | 0.00 | 2022 | 2022 |
| WI:103465 | Tony for Wisconsin | Tony for Wisconsin | State and local committees | Given | Democratic | 20000.00 | 20000.00 | 2022 | 2022 |
| GA:C2022000008 | Abrams for Governor | Abrams for Governor | State and local committees | Given | Democratic | 19700.00 | 0.00 | 2022 | 2022 |
| C00815290 | Pat Ryan for Congress | PAT RYAN FOR CONGRESS | Federal candidates | Given | Democratic | 19400.00 | 0.00 | 2022 | 2026 |
| NY:7331 | Samra Brouk For State Senate | Samra Brouk For State Senate | State and local committees | Given | Democratic | 19300.00 | 19300.00 | 2020 | 2022 |
| CA1287846 | ActBlue California | ActBlue California | State and local committees | Given | No party side | 18800.00 | 0.00 | 2020 | 2024 |
| CA1456428 | Rob Bonta for CA Attorney General 2026 | Rob Bonta for CA Attorney General 2026 | State and local committees | Given | No party side | 18200.00 | 0.00 | 2024 | 2024 |
| CA1471234 | Michael Tubbs for Lieutenant Governor 2026 | Michael Tubbs for Lieutenant Governor 2026 | State and local committees | Given | No party side | 18200.00 | 0.00 | 2024 | 2024 |
| C00634253 | Mike Levin for Congress | MIKE LEVIN FOR CONGRESS | Federal candidates | Given | Democratic | 18000.00 | 0.00 | 2020 | 2024 |
| C00655613 | Susie Lee for Congress | SUSIE LEE FOR CONGRESS | Federal candidates | Given | Democratic | 18000.00 | 0.00 | 2020 | 2024 |
| C00658567 | Susan Wild for Congress | SUSAN WILD FOR CONGRESS | Federal candidates | Given | Democratic | 18000.00 | 0.00 | 2020 | 2024 |
| NY:308810 | James for NY 2026 | James for NY 2026 | State and local committees | Given | Democratic | 18000.00 | 18000.00 | 2024 | 2024 |
| C00750919 | Ossoff Victory Fund | OSSOFF VICTORY FUND | Joint fundraising committees | Given | Democratic | 17000.00 | 0.00 | 2026 | 2026 |
| C00913574 | Cooper Victory Fund | COOPER VICTORY FUND | Joint fundraising committees | Given | Democratic | 17000.00 | 0.00 | 2026 | 2026 |
| CA1437201 | Rob Bonta for CA Attorney General 2022 | Rob Bonta for CA Attorney General 2022 | State and local committees | Given | No party side | 16200.00 | 0.00 | 2022 | 2022 |
| C00540500 | Cory Booker for Senate | CORY BOOKER FOR SENATE | Federal candidates | Given | Democratic | 16000.00 | -2700.00 | 2014 | 2020 |
| C00431056 | Bob Casey for Senate Inc | BOB CASEY FOR SENATE INC | Federal candidates | Given | Democratic | 15300.00 | 0.00 | 2018 | 2024 |
| C00509968 | Cartwright for Congress | CARTWRIGHT FOR CONGRESS | Federal candidates | Given | Democratic | 15100.00 | 0.00 | 2020 | 2024 |
| C00648220 | Andy Kim for New Jersey | ANDY KIM FOR CONGRESS \| ANDY KIM FOR NEW JERSEY | Federal candidates | Given | Democratic | 15100.00 | 0.00 | 2020 | 2024 |
| C00668228 | Nevadans for Steven Horsford | NEVADANS FOR STEVEN HORSFORD | Federal candidates | Given | Democratic | 15100.00 | 0.00 | 2020 | 2024 |
| C00458000 | Progressive Change Campaign Committee | PROGRESSIVE CHANGE CAMPAIGN COMMITTEE | Other PACs | Given | Democratic | 15000.00 | 0.00 | 2018 | 2024 |
| C00479501 | Menendez Victory Fund | MENENDEZ VICTORY FUND | Joint fundraising committees | Given | Democratic | 15000.00 | 0.00 | 2018 | 2018 |
| C00497131 | Purpose PAC | PURPOSE PAC | Other PACs | Given | Democratic | 15000.00 | 0.00 | 2018 | 2022 |
| C00784579 | Cortez Masto Victory 2022 | CORTEZ MASTO VICTORY 2022 | Joint fundraising committees | Given | Democratic | 15000.00 | 0.00 | 2022 | 2022 |
| C00653816 | Committee to Elect Jared Golden | COMMITTEE TO ELECT JARED GOLDEN | Federal candidates | Given | Democratic | 14700.00 | 0.00 | 2020 | 2024 |
| C00711762 | The Top 4 2020 Committee | THE TOP 4 2020 COMMITTEE | Joint fundraising committees | Given | Democratic | 14000.00 | 0.00 | 2020 | 2020 |
| OH:12883 | Larose for Ohio | LAROSE FOR OHIO | State and local committees | Given | Republican | 13704.41 | 0.00 | 2022 | 2022 |
| OH:13185 | Kathleen Clyde Committee | KATHLEEN CLYDE COMMITTEE | State and local committees | Given | Democratic | 13704.41 | 0.00 | 2022 | 2022 |
| OH:13647 | Harris for Ohio | HARRIS FOR OHIO | State and local committees | Given | Democratic | 13704.41 | 0.00 | 2022 | 2022 |
| OH:14702 | Friends of Louise Valentine | FRIENDS OF LOUISE VALENTINE | State and local committees | Given | Democratic | 13704.41 | 0.00 | 2022 | 2022 |
| OH:14855 | Committee to Elect Matt Shaughnessy | COMMITTEE TO ELECT MATT SHAUGHNESSY | State and local committees | Given | Democratic | 13704.41 | 0.00 | 2022 | 2022 |
| OH:15179 | Friends of Nancy Larson | FRIENDS OF NANCY LARSON | State and local committees | Given | Democratic | 13704.41 | 0.00 | 2022 | 2022 |
| OH:15562 | Friends of Sean Brennan | FRIENDS OF SEAN BRENNAN | State and local committees | Given | Democratic | 13704.41 | 0.00 | 2022 | 2022 |
| OH:15564 | Friends of Erika White | FRIENDS OF ERIKA WHITE | State and local committees | Given | Democratic | 13704.41 | 0.00 | 2022 | 2022 |
| OH:15575 | Jim Obergefell for Ohio | JIM OBERGEFELL FOR OHIO | State and local committees | Given | Democratic | 13704.41 | 13704.41 | 2022 | 2022 |
| OH:15587 | Friends of Larry Mulligan | FRIENDS OF LARRY MULLIGAN | State and local committees | Given | Democratic | 13704.41 | 0.00 | 2022 | 2022 |
| OH:15634 | Friends of Joy Bennett | FRIENDS OF JOY BENNETT | State and local committees | Given | Democratic | 13704.41 | 0.00 | 2022 | 2022 |
| OH:15641 | Every Day People to Elect Regan Phillips | EVERY DAY PEOPLE TO ELECT REGAN PHILLIPS | State and local committees | Given | Democratic | 13704.41 | 0.00 | 2022 | 2022 |
| OH:15700 | Friends of Anita Somani | FRIENDS OF ANITA SOMANI | State and local committees | Given | Democratic | 13704.41 | 0.00 | 2022 | 2022 |
| NJ:316470 | Booker Gonzalez Onque Green & Cobb Latham (Scott) Booker Team for Newark 2014 Inc | BOOKER GONZALEZ ONQUE GREEN & COBB LATHAM (SCOTT) BOOKER TEAM FOR NEWARK 2014 INC | State and local committees | Given | No party side | 13000.00 | 0.00 | 2012 | 2012 |
| C00751339 | Georgia Senate Victory Fund | GEORGIA SENATE VICTORY FUND | Joint fundraising committees | Given | Democratic | 12800.00 | 0.00 | 2020 | 2022 |
| OH:562 | Cordray/Sutton Committee | CORDRAY/SUTTON COMMITTEE | State and local committees | Given | Democratic | 12707.00 | 0.00 | 2018 | 2018 |
| C00637215 | Brittany Pettersen for Colorado | BRITTANY PETTERSEN FOR COLORADO | Federal candidates | Given | Democratic | 12400.00 | 0.00 | 2022 | 2024 |
| C00787820 | Christina Bohannan for Congress | CHRISTINA BOHANNAN FOR CONGRESS | Federal candidates | Given | Democratic | 12400.00 | 0.00 | 2022 | 2024 |
| C00789404 | Gabe Vasquez for Congress | GABE VASQUEZ FOR CONGRESS | Federal candidates | Given | Democratic | 12400.00 | 0.00 | 2022 | 2024 |
| C00793703 | Andrea Salinas for Oregon | ANDREA SALINAS FOR OREGON | Federal candidates | Given | Democratic | 12400.00 | 0.00 | 2022 | 2024 |
| C00801274 | Emilia Sykes for Congress | EMILIA SYKES FOR CONGRESS | Federal candidates | Given | Democratic | 12400.00 | 0.00 | 2022 | 2024 |
| C00264697 | Friends of Sherrod Brown | FRIENDS OF SHERROD BROWN | Federal candidates | Given | Democratic | 12000.00 | 0.00 | 2018 | 2024 |
| C00412304 | Montanans for Tester | MONTANANS FOR TESTER | Federal candidates | Given | Democratic | 12000.00 | 0.00 | 2018 | 2024 |
| C00746073 | Meidastouch | MEIDASTOUCH | Super PACs | Given | Democratic | 12000.00 | 0.00 | 2020 | 2020 |
| C00838896 | Schiff Victory Fund | SCHIFF VICTORY FUND | Joint fundraising committees | Given | Democratic | 12000.00 | 0.00 | 2026 | 2026 |
| C00893230 | Liccardo Victory Fund | LICCARDO VICTORY FUND | Joint fundraising committees | Given | Democratic | 12000.00 | 0.00 | 2026 | 2026 |
| NC:STA-4P6QA8-C-001 | Chaudhuri for New NC | CHAUDHURI FOR NEW NC | State and local committees | Given | Democratic | 12000.00 | 0.00 | 2022 | 2024 |
| C00831750 | Aguilar House Majority Fund | AGUILAR HOUSE MAJORITY FUND | Joint fundraising committees | Given | Democratic | 11600.00 | 0.00 | 2024 | 2024 |
| C00258475 | Anna Eshoo for Congress | ANNA ESHOO FOR CONGRESS | Federal candidates | Given | Democratic | 11500.00 | 0.00 | 2020 | 2022 |
| C00575209 | Angie Craig for Congress | ANGIE CRAIG FOR CONGRESS | Federal candidates | Given | Democratic | 11400.00 | 0.00 | 2020 | 2022 |
| C00582890 | Tom O'halleran for Congress | TOM O'HALLERAN FOR CONGRESS | Federal candidates | Given | Democratic | 11400.00 | 0.00 | 2020 | 2022 |
| C00646844 | Cindy Axne for Congress | CINDY AXNE FOR CONGRESS | Federal candidates | Given | Democratic | 11400.00 | 0.00 | 2020 | 2022 |
| C00649913 | Spanberger for Congress | SPANBERGER FOR CONGRESS | Federal candidates | Given | Democratic | 11400.00 | 0.00 | 2020 | 2022 |
| C00652628 | Dr Kim Schrier for Congress | DR KIM SCHRIER FOR CONGRESS | Federal candidates | Given | Democratic | 11400.00 | 0.00 | 2020 | 2022 |
| C00652719 | Lauren Underwood for Congress | LAUREN UNDERWOOD FOR CONGRESS | Federal candidates | Given | Democratic | 11400.00 | 0.00 | 2020 | 2022 |
| C00656686 | Tom Malinowski for Congress | TOM MALINOWSKI FOR CONGRESS | Federal candidates | Given | Democratic | 11400.00 | 0.00 | 2020 | 2022 |
| C00660464 | Chris Pappas for Congress | CHRIS PAPPAS FOR CONGRESS | Federal candidates | Given | Democratic | 11400.00 | 0.00 | 2020 | 2022 |
| C00696526 | Mark Kelly for Senate | MARK KELLY FOR SENATE | Federal candidates | Given | Democratic | 11400.00 | 0.00 | 2020 | 2022 |
| C00346312 | Friends of Schumer | FRIENDS OF SCHUMER | Federal candidates | Given | Democratic | 11200.00 | 0.00 | 2016 | 2022 |
| C00695940 | Kaine for Common Ground PAC | KAINE FOR COMMON GROUND PAC | Joint fundraising committees | Given | Democratic | 10800.00 | 0.00 | 2022 | 2022 |
| C00512970 | Joe Kennedy for Congress | JOE KENNEDY FOR CONGRESS | Federal candidates | Given | Democratic | 10400.00 | 0.00 | 2012 | 2018 |
| C00878454 | Maggie for Congress | MAGGIE FOR CONGRESS | Federal candidates | Given | Democratic | 10100.00 | 0.00 | 2024 | 2026 |
| C00005561 | Democratic Executive Committee of Florida | DEMOCRATIC EXECUTIVE COMMITTEE OF FLORIDA | Party committees | Given | Democratic | 10000.00 | 0.00 | 2020 | 2020 |
| C00016899 | Ohio Democratic Party - Federal | OHIO DEMOCRATIC PARTY - FEDERAL | Party committees | Given | Democratic | 10000.00 | 0.00 | 2024 | 2024 |
| C00019380 | Kansas Democratic Party- Federal | KANSAS DEMOCRATIC PARTY- FEDERAL | Party committees | Given | Democratic | 10000.00 | 0.00 | 2026 | 2026 |
| C00035600 | Iowa Democratic Party | IOWA DEMOCRATIC PARTY | Party committees | Given | Democratic | 10000.00 | 0.00 | 2022 | 2022 |
| C00042622 | Massachusetts Republican Party | MASSACHUSETTS REPUBLICAN PARTY | Party committees | Given | Republican | 10000.00 | 0.00 | 2018 | 2018 |
| C00161786 | Colorado Democratic Party | COLORADO DEMOCRATIC PARTY | Party committees | Given | Democratic | 10000.00 | 0.00 | 2020 | 2020 |
| C00161810 | Democratic Party of New Mexico | DEMOCRATIC PARTY OF NEW MEXICO | Party committees | Given | Democratic | 10000.00 | 0.00 | 2020 | 2020 |
| C00451393 | Obama Victory Fund | OBAMA VICTORY FUND | Joint fundraising committees | Given | Democratic | 10000.00 | 0.00 | 2008 | 2008 |
| C00548586 | Booker Senate Victory | BOOKER SENATE VICTORY | Joint fundraising committees | Given | Democratic | 10000.00 | 0.00 | 2014 | 2014 |
| C00629378 | Kaine Victory Fund | KAINE VICTORY FUND | Joint fundraising committees | Given | Democratic | 10000.00 | 0.00 | 2018 | 2018 |
| C00781971 | Nevada Democratic Victory | NEVADA DEMOCRATIC VICTORY | Party committees | Given | Democratic | 10000.00 | 0.00 | 2022 | 2022 |
| C00849216 | Jones Victory Fund | JONES VICTORY FUND | Joint fundraising committees | Given | Democratic | 10000.00 | 0.00 | 2024 | 2024 |
| C00895219 | Mark Warner Victory Fund | MARK WARNER VICTORY FUND | Joint fundraising committees | Given | Democratic | 10000.00 | 0.00 | 2026 | 2026 |
| C00343871 | Schiff for Senate | SCHIFF FOR SENATE | Federal candidates | Given | Democratic | 9900.00 | 0.00 | 2024 | 2024 |
| C00793760 | Josh Riley for Congress | JOSH RILEY FOR CONGRESS | Federal candidates | Given | Democratic | 9900.00 | 0.00 | 2024 | 2024 |
| C00806174 | Marie for Congress | MARIE FOR CONGRESS | Federal candidates | Given | Democratic | 9900.00 | 0.00 | 2024 | 2024 |
| C00840165 | Gillen for NY | GILLEN FOR NY | Federal candidates | Given | Democratic | 9900.00 | 0.00 | 2024 | 2024 |
| CA1435512 | Josh Becker for Senate 2024 | Josh Becker for Senate 2024 | State and local committees | Given | No party side | 9800.00 | 0.00 | 2022 | 2022 |
| C00154625 | Kaptur for Congress | KAPTUR FOR CONGRESS | Federal candidates | Given | Democratic | 9500.00 | 0.00 | 2022 | 2024 |
| C00499467 | Titus for Congress | TITUS FOR CONGRESS | Federal candidates | Given | Democratic | 9500.00 | 0.00 | 2022 | 2024 |
| C00787648 | Chris Deluzio for Congress | CHRIS DELUZIO FOR CONGRESS | Federal candidates | Given | Democratic | 9500.00 | 0.00 | 2022 | 2024 |
| C00787788 | Caraveo for Congress | CARAVEO FOR CONGRESS | Federal candidates | Given | Democratic | 9500.00 | 0.00 | 2022 | 2024 |
| C00793935 | Eric Sorensen for Illinois | ERIC SORENSEN FOR ILLINOIS | Federal candidates | Given | Democratic | 9500.00 | 0.00 | 2022 | 2024 |
| CA1409764 | Josh Becker for Senate 2020 | Josh Becker for Senate 2020 | State and local committees | Given | No party side | 9400.00 | 0.00 | 2018 | 2020 |
| CA1415828 | Ann Ravel for Senate 2020 | Ann Ravel for Senate 2020 | State and local committees | Given | No party side | 9400.00 | 0.00 | 2020 | 2020 |
| C00711317 | Scholten for Congress | SCHOLTEN FOR CONGRESS | Federal candidates | Given | Democratic | 9100.00 | 0.00 | 2022 | 2024 |
| C00791756 | Rudy Salas for Congress | RUDY SALAS FOR CONGRESS | Federal candidates | Given | Democratic | 9100.00 | 0.00 | 2022 | 2024 |
| CA1396734 | Buffy Wicks for Assembly 2018 | Buffy Wicks for Assembly 2018 | State and local committees | Given | No party side | 8800.00 | 0.00 | 2018 | 2018 |
| C00716720 | Hickenlooper for Colorado | HICKENLOOPER FOR COLORADO | Federal candidates | Given | Democratic | 8736.00 | -1064.00 | 2020 | 2026 |
| C00636571 | Katie Porter for Congress | KATIE PORTER FOR CONGRESS | Federal candidates | Given | Democratic | 8600.00 | 0.00 | 2020 | 2022 |
| C00573949 | Josh Gottheimer for Congress | JOSH GOTTHEIMER FOR CONGRESS | Federal candidates | Given | Democratic | 8500.00 | 0.00 | 2018 | 2022 |
| C00633859 | Delgado for Congress | DELGADO FOR CONGRESS | Federal candidates | Given | Democratic | 8500.00 | -2900.00 | 2020 | 2022 |
| C00664375 | Elaine for Congress | ELAINE FOR CONGRESS | Federal candidates | Given | Democratic | 8500.00 | 0.00 | 2020 | 2022 |
| C00670034 | Sharice for Congress | SHARICE FOR CONGRESS | Federal candidates | Given | Democratic | 8500.00 | 0.00 | 2020 | 2022 |
| C00736876 | Warnock for Georgia | WARNOCK FOR GEORGIA | Federal candidates | Given | Democratic | 8500.00 | 0.00 | 2020 | 2022 |
| C00732800 | Patricia Timmons-Goodson for Congress | PATRICIA TIMMONS-GOODSON FOR CONGRESS | Federal candidates | Given | Democratic | 8400.00 | 0.00 | 2020 | 2020 |
| EIN134220019 | Democratic Attorneys General Association, Inc. | Democratic Attorneys General Association, Inc. | Groups that report to the IRS | Given | Democratic | 8333.00 | 0.00 | 2022 | 2022 |
| EIN263853861 | Democratic Association of Secretaries of State | Democratic Association of Secretaries of State | Groups that report to the IRS | Given | Democratic | 8333.00 | 0.00 | 2022 | 2022 |
| MI:514336 | Jocelyn Benson for Secretary of State | JOCELYN BENSON FOR SECRETARY OF STATE | State and local committees | Given | Democratic | 8325.00 | 0.00 | 2024 | 2024 |
| MI:520558 | Keep Kyra Harris Bolden for Justice | KEEP KYRA HARRIS BOLDEN FOR JUSTICE | State and local committees | Given | No party side | 8325.00 | 0.00 | 2024 | 2024 |
| CA1357987 | Hertzberg for Senate 2014 | Hertzberg for Senate 2014 | State and local committees | Given | No party side | 8200.00 | 0.00 | 2014 | 2014 |
| C00744599 | Hickenlooper Victory Fund | HICKENLOOPER VICTORY FUND | Joint fundraising committees | Given | Democratic | 7800.00 | 0.00 | 2020 | 2020 |
| CA1395234 | Marshall Tuck for State Superintendent of Public Instruction 2018 | Marshall Tuck for State Superintendent of Public Instruction 2018 | State and local committees | Given | No party side | 7300.00 | 0.00 | 2018 | 2018 |
| C00916288 | Friends of Sherrod Brown | FRIENDS OF SHERROD BROWN | Federal candidates | Given | Democratic | 7000.00 | 0.00 | 2026 | 2026 |
| C00941708 | Seth Bodnar for Montana | SETH BODNAR FOR MONTANA | Federal candidates | Given | No party side | 7000.00 | 0.00 | 2026 | 2026 |
| C00349506 | Friends of Maria | FRIENDS OF MARIA | Federal candidates | Given | Democratic | 6600.00 | 0.00 | 2024 | 2024 |
| C00434563 | Martin Heinrich for Senate | MARTIN HEINRICH FOR SENATE | Federal candidates | Given | Democratic | 6600.00 | 0.00 | 2024 | 2024 |
| C00503052 | Jeffries for Congress | JEFFRIES FOR CONGRESS | Federal candidates | Given | Democratic | 6600.00 | 0.00 | 2024 | 2024 |
| C00558627 | Gallego for Arizona | GALLEGO FOR ARIZONA | Federal candidates | Given | Democratic | 6600.00 | 0.00 | 2024 | 2024 |
| C00606939 | Rosen for Nevada | ROSEN FOR NEVADA | Federal candidates | Given | Democratic | 6600.00 | 0.00 | 2024 | 2024 |
| C00711150 | Mondaire for Congress | MONDAIRE FOR CONGRESS | Federal candidates | Given | Democratic | 6600.00 | 0.00 | 2024 | 2024 |
| C00791335 | Ehasz for Congress | EHASZ FOR CONGRESS | Federal candidates | Given | Democratic | 6600.00 | 0.00 | 2024 | 2024 |
| C00792507 | Will Rollins for Congress | WILL ROLLINS FOR CONGRESS | Federal candidates | Given | Democratic | 6600.00 | 0.00 | 2024 | 2024 |
| C00801431 | Adam Gray for Congress | ADAM GRAY FOR CONGRESS | Federal candidates | Given | Democratic | 6600.00 | 0.00 | 2024 | 2024 |
| C00805275 | Adam for Colorado | ADAM FOR COLORADO | Federal candidates | Given | Democratic | 6600.00 | 0.00 | 2024 | 2024 |
| C00834028 | George Whitesides for Congress | GEORGE WHITESIDES FOR CONGRESS | Federal candidates | Given | Democratic | 6600.00 | 0.00 | 2024 | 2024 |
| C00834218 | Elissa Slotkin for Michigan | ELISSA SLOTKIN FOR MICHIGAN | Federal candidates | Given | Democratic | 6600.00 | 0.00 | 2024 | 2024 |
| C00838060 | Gabe Amo for Congress | GABE AMO FOR CONGRESS | Federal candidates | Given | Democratic | 6600.00 | 0.00 | 2024 | 2024 |
| C00842336 | Bellformissouri | BELLFORMISSOURI | Federal candidates | Given | Democratic | 6600.00 | 0.00 | 2024 | 2024 |
| C00849836 | Missy for Congress | MISSY FOR CONGRESS | Federal candidates | Given | Democratic | 6600.00 | 0.00 | 2024 | 2024 |
| C00856955 | Vindman for Congress | VINDMAN FOR CONGRESS | Federal candidates | Given | Democratic | 6600.00 | 0.00 | 2024 | 2024 |
| C00858688 | Liccardo for Congress | LICCARDO FOR CONGRESS | Federal candidates | Given | Democratic | 6600.00 | 0.00 | 2024 | 2024 |
| C00859421 | Friends of Julie | FRIENDS OF JULIE | Federal candidates | Given | Democratic | 6600.00 | 0.00 | 2024 | 2024 |
| C00864207 | Kristen for Michigan | KRISTEN FOR MICHIGAN | Federal candidates | Given | Democratic | 6600.00 | 0.00 | 2024 | 2024 |
| C00866384 | Matt Davie for Congress | MATT DAVIE FOR CONGRESS | Federal candidates | Given | Democratic | 6600.00 | 0.00 | 2024 | 2024 |
| C00870568 | John Avlon for Congress | JOHN AVLON FOR CONGRESS | Federal candidates | Given | Democratic | 6600.00 | -3300.00 | 2024 | 2024 |
| GA:C2017000285 | Stacy Abrams for Governor | Stacy Abrams for Governor | State and local committees | Given | Democratic | 6600.00 | 0.00 | 2018 | 2018 |
| PA:20230303 | Friends of Anna Payne | FRIENDS OF ANNA PAYNE | State and local committees | Given | Democratic | 6600.00 | 0.00 | 2024 | 2024 |
| CA1318050 | Kelly for Attorney General 2010 | Kelly for Attorney General 2010 | State and local committees | Given | No party side | 6500.00 | 0.00 | 2010 | 2010 |
| CA1333762 | Newsom for California Lieutenant Governor 2014 | Newsom for California Lieutenant Governor 2014 | State and local committees | Given | No party side | 6500.00 | 0.00 | 2012 | 2012 |
| NC:STA-WP1LKA-C-001 | Josh Stein for North Carolina | JOSH STEIN FOR NORTH CAROLINA | State and local committees | Given | Democratic | 6400.00 | 0.00 | 2024 | 2024 |
| C00784371 | Vargas for Congress | VARGAS FOR CONGRESS | Federal candidates | Given | Democratic | 6200.00 | 0.00 | 2022 | 2024 |
| C00795211 | Don Davis for NC | DON DAVIS FOR NC | Federal candidates | Given | Democratic | 6200.00 | 0.00 | 2022 | 2024 |
| C00800276 | Landsman for Congress | LANDSMAN FOR CONGRESS | Federal candidates | Given | Democratic | 6200.00 | 0.00 | 2022 | 2024 |
| MD:name:ROSSALECFORMARYLAND | Ross Alec for Maryland | Ross Alec for Maryland | State and local committees | Given | Democratic | 6000.00 | 0.00 | 2018 | 2018 |
| MD:name:VERRATTIJULIEFORMARYLAND | Verratti Julie for Maryland | Verratti Julie for Maryland | State and local committees | Given | Democratic | 6000.00 | 0.00 | 2018 | 2018 |
| C00266940 | Sanford Bishop for Congress | SANFORD BISHOP FOR CONGRESS | Federal candidates | Given | Democratic | 5800.00 | 0.00 | 2022 | 2022 |
| C00384529 | Lisa Murkowski for US Senate | LISA MURKOWSKI FOR US SENATE | Federal candidates | Given | Republican | 5800.00 | 0.00 | 2022 | 2022 |
| C00435099 | Bill Foster for Congress | BILL FOSTER FOR CONGRESS | Federal candidates | Given | Democratic | 5800.00 | 0.00 | 2022 | 2022 |
| C00445163 | Taddeo for Congress | TADDEO FOR CONGRESS | Federal candidates | Given | Democratic | 5800.00 | 0.00 | 2022 | 2022 |
| C00458398 | Bennet for Colorado | BENNET FOR COLORADO | Federal candidates | Given | Democratic | 5800.00 | 0.00 | 2022 | 2022 |
| C00575548 | Catherine Cortez Masto for Senate | CATHERINE CORTEZ MASTO FOR SENATE | Federal candidates | Given | Democratic | 5800.00 | 0.00 | 2022 | 2022 |
| C00638023 | Wexton for Congress | WEXTON FOR CONGRESS | Federal candidates | Given | Democratic | 5800.00 | 0.00 | 2022 | 2022 |
| C00640003 | Mikie Sherrill for Congress | MIKIE SHERRILL FOR CONGRESS | Federal candidates | Given | Democratic | 5800.00 | 0.00 | 2022 | 2022 |
| C00657304 | Stanton for Congress | STANTON FOR CONGRESS | Federal candidates | Given | Democratic | 5800.00 | 0.00 | 2022 | 2022 |
| C00662577 | Kathy Manning for Congress | KATHY MANNING FOR CONGRESS | Federal candidates | Given | Democratic | 5800.00 | 0.00 | 2022 | 2022 |
| C00665695 | Jay Chen for Congress | JAY CHEN FOR CONGRESS | Federal candidates | Given | Democratic | 5800.00 | 0.00 | 2022 | 2022 |
| C00677898 | Friends of Jahana Hayes | FRIENDS OF JAHANA HAYES | Federal candidates | Given | Democratic | 5800.00 | 0.00 | 2022 | 2022 |
| C00693655 | Zoe 2024 | ZOE 2024 | Joint fundraising committees | Given | Democratic | 5800.00 | 0.00 | 2022 | 2022 |
| C00702191 | Conole for Congress | CONOLE FOR CONGRESS | Federal candidates | Given | Democratic | 5800.00 | 0.00 | 2022 | 2022 |
| C00706549 | Jackie Gordon for Congress | JACKIE GORDON FOR CONGRESS | Federal candidates | Given | Democratic | 5800.00 | 0.00 | 2022 | 2022 |
| C00768762 | Gillibrand Victory Fund | GILLIBRAND VICTORY FUND | Joint fundraising committees | Given | Democratic | 5800.00 | 0.00 | 2022 | 2022 |
| C00777771 | Tim Ryan for Ohio | TIM RYAN FOR OHIO | Federal candidates | Given | Democratic | 5800.00 | 0.00 | 2022 | 2022 |
| C00777904 | Cheri Beasley for North Carolina | CHERI BEASLEY FOR NORTH CAROLINA | Federal candidates | Given | Democratic | 5800.00 | 0.00 | 2022 | 2022 |
| C00784959 | Mandela Barnes for Wisconsin | MANDELA BARNES FOR WISCONSIN | Federal candidates | Given | Democratic | 5800.00 | 0.00 | 2022 | 2022 |
| C00785675 | Liz Mathis for Congress | LIZ MATHIS FOR CONGRESS | Federal candidates | Given | Democratic | 5800.00 | 0.00 | 2022 | 2022 |
| C00787812 | Nikki for Congress | NIKKI FOR CONGRESS | Federal candidates | Given | Democratic | 5800.00 | 0.00 | 2022 | 2022 |
| C00790733 | Mcmullin for Utah | MCMULLIN FOR UTAH | Federal candidates | Given | No party side | 5800.00 | 0.00 | 2022 | 2022 |
| C00801688 | Dr. Asif Mahmood for Congress | DR. ASIF MAHMOOD FOR CONGRESS | Federal candidates | Given | Democratic | 5800.00 | 0.00 | 2022 | 2022 |
| C00807974 | Neighbors for Samuels | NEIGHBORS FOR SAMUELS | Federal candidates | Given | Democratic | 5800.00 | 0.00 | 2022 | 2022 |
| NJ:466307 | Sherrill, Mikie | SHERRILL, MIKIE | State and local committees | Given | Democratic | 5800.00 | 0.00 | 2026 | 2026 |
| NJ:473742 | Sherrill, Mikie | SHERRILL, MIKIE | State and local committees | Given | Democratic | 5800.00 | 0.00 | 2026 | 2026 |
| C00639146 | Josh Harder for Congress | JOSH HARDER FOR CONGRESS | Federal candidates | Given | Democratic | 5700.00 | 0.00 | 2020 | 2022 |
| C00196774 | The Markey Committee | THE MARKEY COMMITTEE | Federal candidates | Given | Democratic | 5600.00 | 0.00 | 2020 | 2020 |
| C00443689 | People for Ben | PEOPLE FOR BEN | Federal candidates | Given | Democratic | 5600.00 | 0.00 | 2020 | 2020 |
| C00457325 | Shaheen for Senate | SHAHEEN FOR SENATE | Federal candidates | Given | Democratic | 5600.00 | 0.00 | 2020 | 2020 |
| C00633982 | Harley Rouda for Congress | HARLEY ROUDA FOR CONGRESS | Federal candidates | Given | Democratic | 5600.00 | 0.00 | 2020 | 2020 |
| C00637074 | Finkenauer for Congress | FINKENAUER FOR CONGRESS | Federal candidates | Given | Democratic | 5600.00 | 0.00 | 2020 | 2020 |
| C00637868 | Colin Allred for Congress | COLIN ALLRED FOR CONGRESS | Federal candidates | Given | Democratic | 5600.00 | 0.00 | 2020 | 2020 |
| C00639310 | Eastman for Congress | EASTMAN FOR CONGRESS | Federal candidates | Given | Democratic | 5600.00 | 0.00 | 2020 | 2020 |
| C00648493 | Casten for Congress | CASTEN FOR CONGRESS | Federal candidates | Given | Democratic | 5600.00 | 0.00 | 2020 | 2020 |
| C00648725 | Brindisi for Congress | BRINDISI FOR CONGRESS | Federal candidates | Given | Democratic | 5600.00 | 0.00 | 2020 | 2020 |
| C00648915 | Kendra Horn for Congress | KENDRA HORN FOR CONGRESS | Federal candidates | Given | Democratic | 5600.00 | 0.00 | 2020 | 2020 |
| C00648956 | Tj Cox for Congress | TJ COX FOR CONGRESS | Federal candidates | Given | Democratic | 5600.00 | 0.00 | 2020 | 2020 |
| C00649327 | Friends of Dan Feehan | FRIENDS OF DAN FEEHAN | Federal candidates | Given | Democratic | 5600.00 | 0.00 | 2020 | 2020 |
| C00649483 | Betsy Dirksen Londrigan for Congress | BETSY DIRKSEN LONDRIGAN FOR CONGRESS | Federal candidates | Given | Democratic | 5600.00 | 0.00 | 2020 | 2020 |
| C00650507 | Joe Cunningham for Congress | JOE CUNNINGHAM FOR CONGRESS | Federal candidates | Given | Democratic | 5600.00 | 0.00 | 2020 | 2020 |
| C00650622 | Scholten4Iowa Campaign Committee | SCHOLTEN4IOWA CAMPAIGN COMMITTEE | Federal candidates | Given | Democratic | 5600.00 | 0.00 | 2020 | 2020 |
| C00650648 | Cisneros for Congress | CISNEROS FOR CONGRESS | Federal candidates | Given | Democratic | 5600.00 | 0.00 | 2020 | 2020 |
| C00652248 | Max Rose for Congress | MAX ROSE FOR CONGRESS | Federal candidates | Given | Democratic | 5600.00 | 0.00 | 2020 | 2020 |
| C00652297 | Gina Ortiz Jones for Congress | GINA ORTIZ JONES FOR CONGRESS | Federal candidates | Given | Democratic | 5600.00 | 0.00 | 2020 | 2020 |
| C00658633 | Friends of Ben Mcadams | FRIENDS OF BEN MCADAMS | Federal candidates | Given | Democratic | 5600.00 | 0.00 | 2020 | 2020 |
| C00662874 | Sri for Congress | SRI FOR CONGRESS | Federal candidates | Given | Democratic | 5600.00 | 0.00 | 2020 | 2020 |
| C00666149 | Xochitl for New Mexico | XOCHITL FOR NEW MEXICO | Federal candidates | Given | Democratic | 5600.00 | 0.00 | 2020 | 2020 |
| C00696153 | Jaime Harrison for US Senate | JAIME HARRISON FOR US SENATE | Federal candidates | Given | Democratic | 5600.00 | 0.00 | 2020 | 2020 |
| C00706457 | Rita Hart for Iowa | RITA HART FOR IOWA | Federal candidates | Given | Democratic | 5600.00 | 0.00 | 2020 | 2020 |
| C00709899 | Sara Gideon for Maine | SARA GIDEON FOR MAINE | Federal candidates | Given | Democratic | 5600.00 | 0.00 | 2020 | 2020 |
| C00710533 | Depasquale for PA 10 | DEPASQUALE FOR PA 10 | Federal candidates | Given | Democratic | 5600.00 | 0.00 | 2020 | 2020 |
| C00713297 | Wendy Davis for Congress | WENDY DAVIS FOR CONGRESS | Federal candidates | Given | Democratic | 5600.00 | 0.00 | 2020 | 2020 |
| C00713693 | Finello for Congress | FINELLO FOR CONGRESS | Federal candidates | Given | Democratic | 5600.00 | 0.00 | 2020 | 2020 |
| C00723122 | Bollier for Kansas | BOLLIER FOR KANSAS | Federal candidates | Given | Democratic | 5600.00 | 0.00 | 2020 | 2020 |
| C00751834 | Win the Senate 2020 | WIN THE SENATE 2020 | Joint fundraising committees | Given | Democratic | 5600.00 | 0.00 | 2020 | 2020 |
| IL:name:CHICAGOFORRAHMEMANUEL | Chicago for Rahm Emanuel | Chicago for Rahm Emanuel | State and local committees | Given | No party side | 5600.00 | 0.00 | 2018 | 2018 |
| C00635888 | Ammar Campa-Najjar for Congress | AMMAR CAMPA FOR CONGRESS \| AMMAR CAMPA-NAJJAR FOR CONGRESS | Federal candidates | Given | Democratic | 5500.00 | 0.00 | 2018 | 2020 |
| C00672295 | Friends of Lucy Mcbath | FRIENDS OF LUCY MCBATH INC. \| FRIENDS OF LUCY MCBATH | Federal candidates | Given | Democratic | 5500.00 | 0.00 | 2018 | 2020 |
| C00264564 | Menendez for Senate | MENENDEZ FOR SENATE | Federal candidates | Given | Democratic | 5400.00 | 0.00 | 2018 | 2018 |
| C00326801 | Tammy Baldwin for Senate | TAMMY BALDWIN FOR SENATE | Federal candidates | Given | Democratic | 5400.00 | 5400.00 | 2018 | 2018 |
| C00344051 | Bill Nelson for US Senate | BILL NELSON FOR US SENATE | Federal candidates | Given | Democratic | 5400.00 | 0.00 | 2018 | 2018 |
| C00344473 | Stabenow for US Senate | STABENOW FOR US SENATE | Federal candidates | Given | Democratic | 5400.00 | 0.00 | 2018 | 2018 |
| C00393652 | Donnelly for Indiana | DONNELLY FOR INDIANA | Federal candidates | Given | Democratic | 5400.00 | 0.00 | 2018 | 2018 |
| C00431304 | Mccaskill for Missouri | MCCASKILL FOR MISSOURI | Federal candidates | Given | Democratic | 5400.00 | 0.00 | 2018 | 2018 |
| C00486563 | Manchin for West Virginia | MANCHIN FOR WEST VIRGINIA | Federal candidates | Given | Democratic | 5400.00 | 0.00 | 2018 | 2018 |
| C00505552 | Heidi for Senate | HEIDI FOR SENATE | Federal candidates | Given | Democratic | 5400.00 | 5400.00 | 2018 | 2018 |
| C00663658 | Bredesen for Senate | BREDESEN FOR SENATE | Federal candidates | Given | Democratic | 5400.00 | 0.00 | 2018 | 2018 |
| C00541227 | Sean Eldridge for Congress | SEAN ELDRIDGE FOR CONGRESS | Federal candidates | Given | Democratic | 5200.00 | 0.00 | 2014 | 2014 |
| AZ:201800550 | Elect Aaron Lieberman | Elect Aaron Lieberman | State and local committees | Given | Democratic | 5100.00 | 0.00 | 2018 | 2018 |
| C00417584 | America 2.0 PAC | AMERICA 2.0 PAC | Other PACs | Given | Democratic | 5000.00 | 0.00 | 2022 | 2022 |
| C00506022 | Carmona for Arizona | CARMONA FOR ARIZONA | Federal candidates | Given | Democratic | 5000.00 | 0.00 | 2012 | 2012 |
| C00564187 | Educate and Innovate PAC | EDUCATE AND INNOVATE PAC | Other PACs | Given | Democratic | 5000.00 | 0.00 | 2020 | 2020 |
| C00685628 | Vote Tripling PAC | VOTE TRIPLING PAC | Hybrid PACs | Given | Democratic | 5000.00 | 0.00 | 2020 | 2020 |
| C00689430 | Jones Victory Fund | JONES VICTORY FUND | Joint fundraising committees | Given | Democratic | 5000.00 | 0.00 | 2020 | 2020 |
| C00693853 | Peters Victory 2020 | PETERS VICTORY 2020 | Joint fundraising committees | Given | Democratic | 5000.00 | 0.00 | 2020 | 2020 |
| C00700237 | Service First Women's Victory Fund | SERVICE FIRST WOMEN'S VICTORY FUND | Joint fundraising committees | Given | Democratic | 5000.00 | 0.00 | 2022 | 2022 |
| C00782011 | Tim Ryan Victory Fund 2022 | TIM RYAN VICTORY FUND 2022 | Joint fundraising committees | Given | Democratic | 5000.00 | 0.00 | 2022 | 2022 |
| C00830398 | Joby Aero PAC | JOBY AERO PAC | Other PACs | Given | No party side | 5000.00 | 0.00 | 2022 | 2022 |
| MA:11035 | Republican State Committee | Republican State Committee | State and local committees | Given | Republican | 5000.00 | 0.00 | 2018 | 2018 |
| NY:360789 | Samra Brouk for State Senate | Samra Brouk for State Senate | State and local committees | Given | Democratic | 5000.00 | 5000.00 | 2024 | 2024 |
| RI:name:GINAMRAIMONDO | Gina M. Raimondo | GINA M. RAIMONDO | State and local committees | Given | Democratic | 5000.00 | 0.00 | 2014 | 2020 |
| NY:7473 | New Yorkers For De Blasio | New Yorkers For De Blasio | State and local committees | Given | Democratic | 4950.00 | 4950.00 | 2014 | 2014 |
| NJ:424811 | Murphy, Philip | MURPHY, PHILIP | State and local committees | Given | Democratic | 4900.00 | 0.00 | 2022 | 2022 |
| C00637371 | Chrissy Houlahan for Congress | CHRISSY HOULAHAN FOR CONGRESS | Federal candidates | Given | Democratic | 4800.00 | -1000.00 | 2022 | 2022 |
| CA1374666 | David Chiu for Assembly 2016 | David Chiu for Assembly 2016 | State and local committees | Given | No party side | 4200.00 | 0.00 | 2016 | 2016 |
| CA1378224 | Scott Wiener for State Senate 2016 | Scott Wiener for State Senate 2016 | State and local committees | Given | No party side | 4200.00 | 0.00 | 2016 | 2016 |
| CA1360422 | David Chiu for Assembly 2014 | David Chiu for Assembly 2014 | State and local committees | Given | No party side | 4100.00 | 0.00 | 2014 | 2014 |
| CO:20115021084 | Happy for Denver's Kids | HAPPY FOR DENVER'S KIDS | State and local committees | Given | No party side | 4000.00 | 0.00 | 2016 | 2016 |
| CO:20155028968 | Flores for School Board | FLORES FOR SCHOOL BOARD | State and local committees | Given | No party side | 4000.00 | 0.00 | 2016 | 2016 |
| LA:name:JADALEWIS | Jada Lewis | Jada Lewis | State and local committees | Given | Democratic | 4000.00 | 4000.00 | 2016 | 2016 |
| VT:name:DUNNEMATT | Dunne, Matt | Dunne, Matt | State and local committees | Given | Democratic | 4000.00 | 4000.00 | 2016 | 2016 |
| CA1322581 | Josh Becker Democrat for Assembly 2010 | Josh Becker Democrat for Assembly 2010 | State and local committees | Given | No party side | 3900.00 | 0.00 | 2010 | 2010 |
| NJ:327298 | Christie, Chris | CHRISTIE, CHRIS | State and local committees | Given | Republican | 3800.00 | 0.00 | 2014 | 2014 |
| C00878603 | Lamonica Mciver for Congress | LAMONICA MCIVER FOR CONGRESS | Federal candidates | Given | Democratic | 3500.00 | 0.00 | 2026 | 2026 |
| C00903948 | Denise Powell for Congress | DENISE POWELL FOR CONGRESS | Federal candidates | Given | Democratic | 3500.00 | 0.00 | 2026 | 2026 |
| C00913871 | Elkind for New York | ELKIND FOR NEW YORK | Federal candidates | Given | Democratic | 3500.00 | -3500.00 | 2026 | 2026 |
| C00607200 | Suozzi for Congress | SUOZZI FOR CONGRESS | Federal candidates | Given | Democratic | 3300.00 | 0.00 | 2024 | 2024 |
| C00812388 | Mary Peltola for Alaska | MARY PELTOLA FOR ALASKA | Federal candidates | Given | Democratic | 3300.00 | 0.00 | 2024 | 2024 |
| C00831107 | Katie Porter for Senate | KATIE PORTER FOR SENATE | Federal candidates | Given | Democratic | 3300.00 | -3300.00 | 2024 | 2024 |
| C00831537 | Dave Min for Congress | DAVE MIN FOR CONGRESS | Federal candidates | Given | Democratic | 3300.00 | 0.00 | 2024 | 2024 |
| C00832584 | Joanna Weiss for Congress | JOANNA WEISS FOR CONGRESS | Federal candidates | Given | Democratic | 3300.00 | -3300.00 | 2024 | 2024 |
| C00836502 | Amish for Arizona | AMISH FOR ARIZONA | Federal candidates | Given | Democratic | 3300.00 | 0.00 | 2024 | 2024 |
| C00840306 | Zak for Congress | ZAK FOR CONGRESS | Federal candidates | Given | Democratic | 3300.00 | -3300.00 | 2024 | 2024 |
| C00841643 | Altman for Congress | ALTMAN FOR CONGRESS | Federal candidates | Given | Democratic | 3300.00 | 0.00 | 2024 | 2024 |
| C00843425 | Janelle Bynum for Congress | JANELLE BYNUM FOR CONGRESS | Federal candidates | Given | Democratic | 3300.00 | 0.00 | 2024 | 2024 |
| C00844480 | Hertel for Michigan | HERTEL FOR MICHIGAN | Federal candidates | Given | Democratic | 3300.00 | 0.00 | 2024 | 2024 |
| C00845461 | Mannion for New York | MANNION FOR NEW YORK | Federal candidates | Given | Democratic | 3300.00 | 0.00 | 2024 | 2024 |
| C00851790 | Derek Tran for Congress | DEREK TRAN FOR CONGRESS | Federal candidates | Given | Democratic | 3300.00 | 0.00 | 2024 | 2024 |
| C00854307 | Whitney Fox for Congress | WHITNEY FOX FOR CONGRESS | Federal candidates | Given | Democratic | 3300.00 | 0.00 | 2024 | 2024 |
| C00856021 | Baccam for Iowa | BACCAM FOR IOWA | Federal candidates | Given | Democratic | 3300.00 | 0.00 | 2024 | 2024 |
| C00859439 | Dixon for Congress | DIXON FOR CONGRESS | Federal candidates | Given | Democratic | 3300.00 | -3300.00 | 2024 | 2024 |
| NC:STA-AR4PU0-C-001 | Committee to Elect Diamond Staton-Williams | COMMITTEE TO ELECT DIAMOND STATON-WILLIAMS | State and local committees | Given | Democratic | 3200.00 | 0.00 | 2024 | 2024 |
| CO:20135025658 | Taylor for Dps | TAYLOR FOR DPS | State and local committees | Given | No party side | 3000.00 | 0.00 | 2014 | 2014 |
| FL:name:FRIENDSOFCHARLIECRISTPAC | Friends of Charlie Crist (PAC) | Friends of Charlie Crist (PAC) | State and local committees | Given | Democratic | 3000.00 | 3000.00 | 2022 | 2022 |
| C00410233 | Courtney for Congress | COURTNEY FOR CONGRESS | Federal candidates | Given | Democratic | 2900.00 | 0.00 | 2022 | 2022 |
| C00499947 | Friends of Dan Kildee | FRIENDS OF DAN KILDEE | Federal candidates | Given | Democratic | 2900.00 | 0.00 | 2022 | 2022 |
| C00588772 | Maggie for NH | MAGGIE FOR NH | Federal candidates | Given | Democratic | 2900.00 | 0.00 | 2022 | 2022 |
| C00607556 | The Great Task | THE GREAT TASK | Other PACs | Given | Republican | 2900.00 | 0.00 | 2022 | 2022 |
| C00767400 | Jeff Jackson for Congress | JEFF JACKSON FOR CONGRESS | Federal candidates | Given | Democratic | 2900.00 | 0.00 | 2022 | 2022 |
| C00767657 | Heather Mizeur for Congress | HEATHER MIZEUR FOR CONGRESS | Federal candidates | Given | Democratic | 2900.00 | 0.00 | 2022 | 2022 |
| C00786087 | Kermit Jones for Congress | KERMIT JONES FOR CONGRESS | Federal candidates | Given | Democratic | 2900.00 | 0.00 | 2022 | 2022 |
| C00796144 | Val Hoyle for Congress | VAL HOYLE FOR CONGRESS | Federal candidates | Given | Democratic | 2900.00 | 0.00 | 2022 | 2022 |
| C00796540 | Max Rose for Congress | MAX ROSE FOR CONGRESS | Federal candidates | Given | Democratic | 2900.00 | 0.00 | 2022 | 2022 |
| C00817940 | Rollins Victory Fund | ROLLINS VICTORY FUND | Joint fundraising committees | Given | Democratic | 2900.00 | 0.00 | 2022 | 2022 |
| C00822023 | Frontline Nine | FRONTLINE NINE | Joint fundraising committees | Given | Democratic | 2900.00 | 0.00 | 2022 | 2022 |
| C00504613 | Horsford for Congress | HORSFORD FOR CONGRESS | Federal candidates | Given | Democratic | 2800.00 | 0.00 | 2020 | 2020 |
| C00578476 | Susie Lee for Nevada | SUSIE LEE FOR NEVADA | Federal candidates | Given | Democratic | 2800.00 | 0.00 | 2020 | 2020 |
| C00640045 | Elizabeth Pannill Fletcher for Congress | ELIZABETH PANNILL FLETCHER FOR CONGRESS | Federal candidates | Given | Democratic | 2800.00 | 0.00 | 2020 | 2020 |
| C00641381 | Mccready for Congress | MCCREADY FOR CONGRESS | Federal candidates | Given | Democratic | 2800.00 | 0.00 | 2020 | 2020 |
| C00650150 | Elissa Slotkin for Congress | ELISSA SLOTKIN FOR CONGRESS | Federal candidates | Given | Democratic | 2800.00 | 0.00 | 2020 | 2020 |
| C00690172 | Mike Espy Victory Fund | MIKE ESPY VICTORY FUND | Joint fundraising committees | Given | Democratic | 2800.00 | 0.00 | 2020 | 2020 |
| C00694018 | Gillibrand 2020 | GILLIBRAND 2020 | Federal candidates | Given | Democratic | 2800.00 | 0.00 | 2020 | 2020 |
| C00694455 | Kamala Harris for the People | KAMALA HARRIS FOR THE PEOPLE | Federal candidates | Given | Democratic | 2800.00 | 0.00 | 2020 | 2020 |
| C00695411 | Mike Johnston for US Senate | MIKE JOHNSTON FOR US SENATE | Federal candidates | Given | Democratic | 2800.00 | -2800.00 | 2020 | 2020 |
| C00695510 | Cory 2020 | CORY 2020 | Federal candidates | Given | Democratic | 2800.00 | 0.00 | 2020 | 2020 |
| C00696419 | Amy for America | AMY FOR AMERICA | Federal candidates | Given | Democratic | 2800.00 | 0.00 | 2020 | 2020 |
| C00697441 | Win the Era PAC | WIN THE ERA PAC | Other PACs | Given | Democratic | 2800.00 | 0.00 | 2020 | 2020 |
| C00698050 | Inslee for America | INSLEE FOR AMERICA | Federal candidates | Given | Democratic | 2800.00 | 0.00 | 2020 | 2020 |
| C00701748 | Kathleen Williams for Montana | KATHLEEN WILLIAMS FOR MONTANA | Federal candidates | Given | Democratic | 2800.00 | 0.00 | 2020 | 2020 |
| C00703231 | Lindsey Boylan for Congress | LINDSEY BOYLAN FOR CONGRESS | Federal candidates | Given | Democratic | 2800.00 | 0.00 | 2020 | 2020 |
| C00703975 | Biden for President | BIDEN FOR PRESIDENT | Federal candidates | Given | Democratic | 2800.00 | 0.00 | 2020 | 2020 |
| C00705186 | Bennet for America | BENNET FOR AMERICA | Federal candidates | Given | Democratic | 2800.00 | 0.00 | 2020 | 2020 |
| C00706416 | Bullock for President | BULLOCK FOR PRESIDENT | Federal candidates | Given | Democratic | 2800.00 | 0.00 | 2020 | 2020 |
| C00711887 | Hoosiers for Hale | HOOSIERS FOR HALE | Federal candidates | Given | Democratic | 2800.00 | 0.00 | 2020 | 2020 |
| C00720516 | Khazei for Congress | KHAZEI FOR CONGRESS | Federal candidates | Given | Democratic | 2800.00 | -2800.00 | 2020 | 2020 |
| C00725101 | Christy Smith for Congress | CHRISTY SMITH FOR CONGRESS | Federal candidates | Given | Democratic | 2800.00 | 0.00 | 2020 | 2020 |
| C00730697 | Dr. Al Gross Victory 2020 | DR. AL GROSS VICTORY 2020 | Joint fundraising committees | Given | Democratic | 2800.00 | 0.00 | 2020 | 2020 |
| C00742742 | Cal Cunningham Victory Fund | CAL CUNNINGHAM VICTORY FUND | Joint fundraising committees | Given | Democratic | 2800.00 | 0.00 | 2020 | 2020 |
| C00744128 | Bullock Victory Fund | BULLOCK VICTORY FUND | Joint fundraising committees | Given | Democratic | 2800.00 | 0.00 | 2020 | 2020 |
| C00749200 | Iowa Grassroots Victory Fund | IOWA GRASSROOTS VICTORY FUND | Joint fundraising committees | Given | Democratic | 2800.00 | 0.00 | 2020 | 2020 |
| C00753145 | Mj Victory Fund | MJ VICTORY FUND | Joint fundraising committees | Given | Democratic | 2800.00 | 0.00 | 2020 | 2020 |
| C00762229 | Biden Fight Fund | BIDEN FIGHT FUND | Joint fundraising committees | Given | Democratic | 2800.00 | 0.00 | 2020 | 2020 |
| C00443218 | Wicker for Senate | WICKER FOR SENATE | Federal candidates | Given | Republican | 2700.00 | 2700.00 | 2018 | 2018 |
| C00458828 | Team Graham Inc | TEAM GRAHAM INC | Federal candidates | Given | No party side | 2700.00 | 2700.00 | 2018 | 2018 |
| C00473827 | Friends of Mike Lee Inc | FRIENDS OF MIKE LEE INC | Federal candidates | Given | Republican | 2700.00 | 2700.00 | 2018 | 2018 |
| C00540302 | Tim Scott for Senate | TIM SCOTT FOR SENATE | Federal candidates | Given | Republican | 2700.00 | 0.00 | 2018 | 2018 |
| C00571919 | Kamala Harris for Senate | KAMALA HARRIS FOR SENATE | Federal candidates | Given | Democratic | 2700.00 | 0.00 | 2016 | 2016 |
| C00583146 | Lessig2016.Us | LESSIG2016.US | Other PACs | Given | No party side | 2700.00 | -2700.00 | 2016 | 2016 |
| C00638510 | Andrew Janz for Congress | ANDREW JANZ FOR CONGRESS | Federal candidates | Given | Democratic | 2700.00 | 0.00 | 2018 | 2018 |
| C00640714 | Dean Phillips for Congress | DEAN PHILLIPS FOR CONGRESS | Federal candidates | Given | Democratic | 2700.00 | 0.00 | 2018 | 2018 |
| C00649376 | Carolyn for Congress | CAROLYN FOR CONGRESS | Federal candidates | Given | Democratic | 2700.00 | 0.00 | 2018 | 2018 |
| C00649798 | Soderberg for Congress | SODERBERG FOR CONGRESS | Federal candidates | Given | Democratic | 2700.00 | 0.00 | 2018 | 2018 |
| C00650440 | Cort Vanostran for Congress | CORT VANOSTRAN FOR CONGRESS | Federal candidates | Given | Democratic | 2700.00 | 0.00 | 2018 | 2018 |
| C00650457 | Perry Gershon for Congress | PERRY GERSHON FOR CONGRESS | Federal candidates | Given | Democratic | 2700.00 | 0.00 | 2018 | 2018 |
| C00650689 | Matt Longjohn for Congress | MATT LONGJOHN FOR CONGRESS | Federal candidates | Given | Democratic | 2700.00 | 0.00 | 2018 | 2018 |
| C00651471 | Mary Barzee Flores for Congress | MARY BARZEE FLORES FOR CONGRESS | Federal candidates | Given | Democratic | 2700.00 | 0.00 | 2018 | 2018 |
| C00658286 | Linda Coleman for Congress | LINDA COLEMAN FOR CONGRESS | Federal candidates | Given | Democratic | 2700.00 | 0.00 | 2018 | 2018 |
| C00658773 | Kevin De Leon for Senate | KEVIN DE LEON FOR SENATE | Federal candidates | Given | Democratic | 2700.00 | 0.00 | 2018 | 2018 |
| C00659177 | Williams for Montana | WILLIAMS FOR MONTANA | Federal candidates | Given | Democratic | 2700.00 | 0.00 | 2018 | 2018 |
| C00662213 | Gupta for Congress | GUPTA FOR CONGRESS | Federal candidates | Given | Democratic | 2700.00 | 2700.00 | 2018 | 2018 |
| C00666453 | Nate Mcmurray for Congress | NATE MCMURRAY FOR CONGRESS | Federal candidates | Given | Democratic | 2700.00 | -2700.00 | 2018 | 2018 |
| C00677096 | Kristen Carlson for Congress Committee | KRISTEN CARLSON FOR CONGRESS COMMITTEE | Federal candidates | Given | Democratic | 2700.00 | 0.00 | 2018 | 2018 |
| C00557256 | Matt Miller for Congress 2014 | MATT MILLER FOR CONGRESS 2014 | Federal candidates | Given | Democratic | 2600.00 | -2600.00 | 2014 | 2014 |
| AZ:201600418 | Daniel for Arizona | Daniel for Arizona | State and local committees | Given | Democratic | 2500.00 | 2500.00 | 2016 | 2016 |
| C00515122 | Nebraskans for Kerrey | NEBRASKANS FOR KERREY | Federal candidates | Given | Democratic | 2500.00 | 0.00 | 2012 | 2012 |
| LA:name:CHRISDELINKELLYLYLES | Chrisdelin &quot;Kelly&quot; Lyles | Chrisdelin &quot;Kelly&quot; Lyles | State and local committees | Given | Democratic | 2500.00 | 2500.00 | 2018 | 2018 |
| LA:name:TRAMELLEHOWARD | Tramelle Howard | Tramelle Howard | State and local committees | Given | Democratic | 2500.00 | 2500.00 | 2018 | 2018 |
| NY:9171 | New Yorkers For Klein | New Yorkers For Klein | State and local committees | Given | Democratic | 2500.00 | 2500.00 | 2012 | 2012 |
| OH:8992 | Citizens for Jolley | CITIZENS FOR JOLLEY | State and local committees | Given | Democratic | 2500.00 | 0.00 | 2012 | 2012 |
| VA:CC-22-00174 | Hala for State Senate | Hala for State Senate | State and local committees | Given | Democratic | 2500.00 | 0.00 | 2024 | 2024 |
| C00468678 | Surya for Congress | SURYA FOR CONGRESS | Federal candidates | Given | No party side | 2400.00 | 0.00 | 2010 | 2010 |
| C00711549 | Amy Mcgrath for Senate, Inc. | AMY MCGRATH FOR SENATE, INC. | Federal candidates | Given | Democratic | 2240.00 | -560.00 | 2020 | 2020 |
| AZ:201600101 | Friends of Reginald Bolding | Friends of Reginald Bolding | State and local committees | Given | Democratic | 2100.00 | 2100.00 | 2016 | 2016 |
| AZ:201400243 | Marquez for Arizona | Marquez for Arizona | State and local committees | Given | Democratic | 2000.00 | 0.00 | 2014 | 2014 |
| CO:20135025461 | Mike Johnson for Denver Kids | MIKE JOHNSON FOR DENVER KIDS | State and local committees | Given | No party side | 2000.00 | 0.00 | 2014 | 2014 |
| MA:19588 | Lander, Daniel | Lander, Daniel | State and local committees | Given | Democratic | 2000.00 | 0.00 | 2026 | 2026 |
| C00708164 | Theresa Greenfield for Iowa | THERESA GREENFIELD FOR IOWA | Federal candidates | Given | Democratic | 1736.00 | -1064.00 | 2020 | 2020 |
| C00709410 | Cal for NC | CAL FOR NC | Federal candidates | Given | Democratic | 1736.00 | -1064.00 | 2020 | 2020 |
| IN:6190 | DeLaney for Senate | DeLaney for Senate | State and local committees | Given | Democratic | 1500.00 | 1500.00 | 2012 | 2012 |
| MI:520095 | Friends of Jaime Churches | FRIENDS OF JAIME CHURCHES | State and local committees | Given | Democratic | 1225.00 | 0.00 | 2024 | 2024 |
| MI:521292 | Friends of Mai Xiong | FRIENDS OF MAI XIONG | State and local committees | Given | Democratic | 1225.00 | 0.00 | 2024 | 2024 |
| CO:20115022040 | Dave Young for Colorado | DAVE YOUNG FOR COLORADO | State and local committees | Given | Democratic | 1200.00 | 0.00 | 2012 | 2016 |
| CO:20175032217 | Jena Griswold for Colorado | JENA GRISWOLD FOR COLORADO | State and local committees | Given | Democratic | 1150.00 | 0.00 | 2018 | 2018 |
| CO:20105016956 | Hickenlooper for Colorado | HICKENLOOPER FOR COLORADO | State and local committees | Given | Democratic | 1100.00 | 0.00 | 2014 | 2014 |
| AZ:201400464 | Friends for Reginald Bolding | Friends for Reginald Bolding | State and local committees | Given | Democratic | 1000.00 | 0.00 | 2014 | 2014 |
| C00829812 | Mcclellan for Congress | MCCLELLAN FOR CONGRESS | Federal candidates | Given | Democratic | 1000.00 | 0.00 | 2024 | 2024 |
| CO:20125023197 | Committee to Elect Millie Hamner | COMMITTEE TO ELECT MILLIE HAMNER | State and local committees | Given | Democratic | 1000.00 | 0.00 | 2012 | 2016 |
| CO:20135025495 | Barbara O'brien for Denver School Board At-Large | BARBARA O'BRIEN FOR DENVER SCHOOL BOARD AT-LARGE | State and local committees | Given | No party side | 1000.00 | 0.00 | 2014 | 2014 |
| CO:20135025502 | Rosemary for Denver's Kids | ROSEMARY FOR DENVER'S KIDS | State and local committees | Given | No party side | 1000.00 | 0.00 | 2014 | 2014 |
| GA:C2011000657 | Friends of Courtney English | Friends of Courtney English | State and local committees | Given | No party side | 1000.00 | 1000.00 | 2014 | 2014 |
| HI:CC10808 | Ohno, Takashi | Ohno, Takashi | State and local committees | Given | Democratic | 1000.00 | 1000.00 | 2014 | 2016 |
| MA:13045 | Committee to Elect Barry R. Finegold | Committee to Elect Barry R. Finegold | State and local committees | Given | Democratic | 1000.00 | 0.00 | 2014 | 2014 |
| MA:14955 | Baker Committee | Baker Committee | State and local committees | Given | Republican | 1000.00 | 0.00 | 2018 | 2018 |
| MD:name:BERZOFFCOHENZEKEFRIENDSOF | Berzoff Cohen Zeke Friends of | Berzoff Cohen Zeke Friends of | State and local committees | Given | Democratic | 1000.00 | 0.00 | 2016 | 2016 |
| RI:name:DANIELJMCKEE | Daniel J Mckee | DANIEL J MCKEE | State and local committees | Given | Democratic | 1000.00 | 0.00 | 2014 | 2014 |
| RI:name:HELENABUONANNOFOULKES | Helena Buonanno Foulkes | HELENA BUONANNO FOULKES | State and local committees | Given | Democratic | 1000.00 | 0.00 | 2022 | 2022 |
| RI:name:RIDEMOCRATICSTATECOMMITTEE | Ri Democratic State Committee | RI DEMOCRATIC STATE COMMITTEE | State and local committees | Given | Democratic | 1000.00 | 0.00 | 2018 | 2018 |
| RI:name:STEFANPRYOR | Stefan Pryor | STEFAN PRYOR | State and local committees | Given | Democratic | 1000.00 | 0.00 | 2022 | 2022 |
| CO:20095613597 | Committee to Elect Pete Lee | COMMITTEE TO ELECT PETE LEE | State and local committees | Given | Democratic | 800.00 | 0.00 | 2012 | 2014 |
| CO:20135025549 | Donovan for State Senate | DONOVAN FOR STATE SENATE | State and local committees | Given | Democratic | 800.00 | 0.00 | 2014 | 2018 |
| CO:20135026579 | Rachel for Colorado | RACHEL FOR COLORADO | State and local committees | Given | Democratic | 800.00 | 0.00 | 2014 | 2016 |
| MD:name:FERGUSONBILLCITIZENSFOR | Ferguson Bill Citizens for | Ferguson Bill Citizens for | State and local committees | Given | Democratic | 800.00 | 0.00 | 2014 | 2014 |
| CO:20125023281 | Committee to Elect Brittany Pettersen | COMMITTEE TO ELECT BRITTANY PETTERSEN | State and local committees | Given | Democratic | 780.00 | 0.00 | 2012 | 2014 |
| CA1441936 | David Chiu for City Attorney 2022 | David Chiu for City Attorney 2022 | State and local committees | Given | No party side | 500.00 | 0.00 | 2022 | 2022 |
| CO:20155029092 | Committee to Elect Paola Urgiles | COMMITTEE TO ELECT PAOLA URGILES | State and local committees | Given | No party side | 500.00 | 0.00 | 2016 | 2016 |
| MA:14361 | Connolly John Committee | Connolly John Committee | State and local committees | Given | Democratic | 500.00 | 0.00 | 2014 | 2014 |
| NY:16522 | Jeff Klein For New York | Jeff Klein For New York | State and local committees | Given | Democratic | 500.00 | 500.00 | 2014 | 2014 |
| RI:name:HEATHERPTOWYICK | Heather P Tow-Yick | HEATHER P TOW-YICK | State and local committees | Given | No party side | 500.00 | 0.00 | 2014 | 2014 |
| VA:CC-15-00746 | Veronica Nolan for School Board | Veronica Nolan for School Board | State and local committees | Given | Democratic | 500.00 | 0.00 | 2016 | 2016 |
| CO:20075615876 | Friends of Mary Hodge | FRIENDS OF MARY HODGE | State and local committees | Given | Democratic | 400.00 | 0.00 | 2012 | 2012 |
| CO:20085603331 | Committee to Elect Jane Goff | COMMITTEE TO ELECT JANE GOFF | State and local committees | Given | Democratic | 400.00 | 0.00 | 2014 | 2014 |
| CO:20085621506 | Citizens for Linda Newell | CITIZENS FOR LINDA NEWELL | State and local committees | Given | Democratic | 400.00 | 0.00 | 2012 | 2012 |
| CO:20115023013 | Citizens for Andy Kerr (Sd 22) | CITIZENS FOR ANDY KERR (SD 22) | State and local committees | Given | Democratic | 400.00 | 0.00 | 2014 | 2014 |
| CO:20125023117 | Committee to Elect Chuck Rodosevich | COMMITTEE TO ELECT CHUCK RODOSEVICH | State and local committees | Given | Democratic | 400.00 | 0.00 | 2012 | 2012 |
| CO:20125024246 | Elect Thomas Tony Exum | ELECT THOMAS TONY EXUM | State and local committees | Given | Democratic | 400.00 | 0.00 | 2018 | 2018 |
| CO:20135025282 | Garnett for Colorado | GARNETT FOR COLORADO | State and local committees | Given | Democratic | 400.00 | 0.00 | 2014 | 2014 |
| CO:20135025443 | Faith for Hd 35 | FAITH FOR HD 35 | State and local committees | Given | Democratic | 400.00 | 0.00 | 2014 | 2014 |
| CO:20145028811 | Citizens for Lois Court | CITIZENS FOR LOIS COURT | State and local committees | Given | Democratic | 400.00 | 0.00 | 2016 | 2016 |
| CO:20155028813 | Leslie Herod for Colorado | LESLIE HEROD FOR COLORADO | State and local committees | Given | Democratic | 400.00 | 400.00 | 2016 | 2016 |
| CO:20155028864 | Rhonda Fields for Colorado | RHONDA FIELDS FOR COLORADO | State and local committees | Given | Democratic | 400.00 | 0.00 | 2016 | 2016 |
| CO:20155029008 | Jeff Bridges for Colorado | JEFF BRIDGES FOR COLORADO | State and local committees | Given | Democratic | 400.00 | 400.00 | 2016 | 2016 |
| CO:20155029156 | Dafna Michaelson Jenet for Colorado Hd30 | DAFNA MICHAELSON JENET FOR COLORADO HD30 | State and local committees | Given | Democratic | 400.00 | 0.00 | 2018 | 2018 |
| CO:20155029760 | Committee to Elect Barbara Mclachlan | COMMITTEE TO ELECT BARBARA MCLACHLAN | State and local committees | Given | Democratic | 400.00 | 0.00 | 2018 | 2018 |
| CO:20165030080 | Fields for Colorado Leadership Fund | FIELDS FOR COLORADO LEADERSHIP FUND | State and local committees | Given | No party side | 400.00 | 0.00 | 2016 | 2016 |
| CO:20175032074 | Faith for Sd 24 | FAITH FOR SD 24 | State and local committees | Given | Democratic | 400.00 | 0.00 | 2018 | 2018 |
| CO:20175032083 | Story for Colorado Senate | STORY FOR COLORADO SENATE | State and local committees | Given | Democratic | 400.00 | 0.00 | 2018 | 2018 |
| C00401224 | Actblue | ACTBLUE | Other federal committees | Given | Democratic | 250.00 | 0.00 | 2010 | 2010 |
| C00446906 | Kurt Schrader for Congress | KURT SCHRADER FOR CONGRESS | Federal candidates | Given | Democratic | 0.00 | -2900.00 | 2022 | 2022 |
| CA1382320 | Becker for Assembly 2016 | Becker for Assembly 2016 | State and local committees | Given | No party side | 0.00 | 0.00 | 2016 | 2016 |
