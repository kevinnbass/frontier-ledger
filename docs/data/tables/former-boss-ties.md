# Former boss ties

Table `former-boss-ties` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One lobbyist and one member of Congress for whom the lobbyist once worked.

Note: A lobbyist with two former bosses has two rows. Rows with no under counted are internships or clerkships alone and stand in no total. Gifts are the lobbyist’s own money, not the company’s.

- Rows: 454
- CSV: [former-boss-ties.csv](former-boss-ties.csv)
- Key: `tie_id`
- Shown on the site at: `#/analysis/lobbyists-who-give-to-former-bosses`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| tie_id | id | Lobbyist and member. |
| lobbyist | string | Name of the lobbyist as filed. |
| member_id | id | Bioguide ID of the member of Congress. |
| member_key | id | Member key used in this site’s addresses. |
| member | string | Member of Congress on the November 26, 2026 roster. |
| chamber | string | House or Senate. |
| party | string | Party of the member: R, D or I. |
| state | string | State of the member. |
| counted | string | yes, or no where the only post was an internship or a clerkship. |
| gave | string | yes where at least one gift to the member was found. |
| gifts | integer | Number of gifts found. |
| total_usd | usd | Sum of these gifts. |
| first_gift | date | Day of the first gift. Blank without a gift. |
| last_gift | date | Day of the last gift. Blank without a gift. |
| while_named | string | yes where a gift falls between the first and the last quarter in which these companies’ reports name the lobbyist. |
| companies | string | Companies and groups whose lobbying reports name this person since 2021. |
| first_quarter | string | First quarter in which such a report names this person. |
| last_quarter | string | Last quarter in which such a report names this person. |
| post_as_filed | string | Past posts in the words of the report. |
| post_url | url | Report that states the post. |
| other_members | integer | Other sitting members of the same party and chamber, without other former bosses. |
| other_members_given | integer | Those of them to whom this lobbyist gave. |
| other_lobbyists | integer | Other lobbyists of the list who never reported a job with this member and gave to a sitting member of that party. |
| other_lobbyists_giving | integer | Those of them who gave to this member. |

## Rows

First 20 of 454 rows. The whole table is the CSV.

| tie_id | lobbyist | member_id | member_key | member | chamber | party | state | counted | gave | gifts | total_usd | first_gift | last_gift | while_named | companies | first_quarter | last_quarter | post_as_filed | post_url | other_members | other_members_given | other_lobbyists | other_lobbyists_giving |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| martin-reiser-s001176 | MARTIN REISER | S001176 | scalise | Steve Scalise | House | R | LA | yes | yes | 14 | 51000.00 | 2022-03-22 | 2026-06-08 | yes | Intel | 2025 Q1 | 2026 Q3 | Policy Director, Republican Whip Steve Scalise, professional staff House Ways and Means Committee, Chief of Staff, Rep. Dan Miller, Budget Associate, House Budget Committee | https://lda.gov/filings/public/filing/eb370118-0041-4a98-b081-fb7131416590/print/ | 217 | 26 | 144 | 29 |
| matt-bravo-s001176 | MATT BRAVO | S001176 | scalise | Steve Scalise | House | R | LA | yes | yes | 10 | 50000.00 | 2021-03-29 | 2025-12-29 | yes | Google; Intel; Meta | 2021 Q1 | 2026 Q3 | Director of Floor Operations for Maj. Whip Steve Scalise; Prof Staff, E&C; Floor Asst to Maj. Leader Eric Cantor | https://lda.gov/filings/public/filing/91a6689d-64ee-4e62-a170-c4195c2eb462/print/ | 217 | 20 | 144 | 29 |
| eric-zulkosky-s001176 | ERIC ZULKOSKY | S001176 | scalise | Steve Scalise | House | R | LA | yes | yes | 5 | 40000.00 | 2021-03-29 | 2024-03-28 | yes | Apple; Microsoft; Oracle | 2021 Q1 | 2025 Q2 | Director of Member Services, Majority Whip Steve Scalise, LD, Rep. Scalise, LA, Rep. Scalise, LA, Sen. Johanns, LC, Sen. Johanns, LC Sen. Dole, Mail Manager, Sen. Dole, Staff Assistant, Sen. Dole | https://lda.gov/filings/public/filing/09fb36e0-0476-4824-ace2-0ad7115b9d0e/print/ | 217 | 37 | 144 | 29 |
| sam-olswanger-b001243 | SAM OLSWANGER | B001243 | blackburn | Marsha Blackburn | Senate | R | TN | no | yes | 9 | 37000.00 | 2021-03-17 | 2026-03-10 | yes | Amazon; Microsoft; OpenAI | 2021 Q1 | 2026 Q3 | Leg staff, Rep Webster, Jan 11-Jun 11; intrn, Rep Blackburn, Sep 08-Dec 08 / Leg staff, Rep Webster, Jan 11-Jun 11; intrn, Rep Blackburn, Sep 08-Dec 08. | https://lda.gov/filings/public/filing/68344856-c86f-4b76-89a3-4990bfaea288/print/ | 52 | 24 | 148 | 25 |
| matthew-johnson-c001056 | MATTHEW LEE JOHNSON | C001056 | cornyn | John Cornyn | Senate | R | TX | yes | yes | 9 | 33900.00 | 2021-03-31 | 2026-03-06 | yes | Intel; Oracle | 2021 Q1 | 2026 Q3 | Chief Counsel, Sen. John Cornyn; Senate Judiciary Committee | https://lda.gov/filings/public/filing/18e157f7-3459-4fa1-96c8-271c072384a1/print/ | 52 | 25 | 149 | 38 |
| christopher-hodgson-s001176 | CHRISTOPHER HODGSON | S001176 | scalise | Steve Scalise | House | R | LA | yes | yes | 20 | 29100.00 | 2021-05-27 | 2026-06-30 | yes | AMD; Anduril; Google; Scale AI | 2022 Q1 | 2026 Q3 | Legislative Assistant (Scalise), Floor Assistant & Deputy Floor Director for House Majority Whip (Scalise), Deputy Director & Director of Legislative Affairs (Pence) | https://lda.gov/filings/public/filing/d0c0e182-d2de-49b7-8074-2322c128bba8/print/ | 217 | 32 | 144 | 29 |
| scott-riplinger-c000880 | SCOTT RIPLINGER | C000880 | crapo | Mike Crapo | Senate | R | ID | yes | yes | 9 | 28300.00 | 2021-02-21 | 2026-04-02 | yes | Microsoft | 2021 Q1 | 2025 Q1 | (1) Legislative Director, Sen. Mike Crapo, 2019- 2020; Legislative Director, Deputy Legislative Director, Senior Legislative Assistant, Legislative Assistant, Sen. Dean Heller, 2011 - 2018;; (2) Majority Staff Director of the Securities, Insurance, and Investment Subcommittee, U.S. Senate Banking, Housing & Urban Affairs Committee, 2017 - 2018;; (3) Majority and Minority Staff Director of the Economic Policy Subcommittee, U.S. Senate Banking, Housing & Urban Affairs Committee, 2013 - 2016;; (4) Legislative Assistant, Rep. Dean Heller, 2007 - 2011; Shared Employee and Staff Assistant, U.S. House Small Business Committee, Rep. Don Manzullo, 2005 - 2007 | https://lda.gov/filings/public/filing/b342226e-43c2-46f1-a7f6-5cb7a86207e9/print/ | 52 | 24 | 149 | 19 |
| susan-sweat-w000437 | SUSAN SWEAT | W000437 | wicker | Roger F. Wicker | Senate | R | MS | yes | yes | 8 | 28100.00 | 2021-05-24 | 2026-01-31 | yes | Anduril; Google; Microsoft | 2021 Q1 | 2026 Q1 | LC, LA & LD House Office (Wicker); LD Senate Member Office (Wicker) | https://lda.gov/filings/public/filing/aa8ba9d5-0bde-4f0b-aa30-e59922652609/print/ | 52 | 19 | 146 | 28 |
| todd-webster-c001088 | TODD WEBSTER | C001088 | coons | Christopher A. Coons | Senate | D | DE | yes | yes | 11 | 28000.00 | 2021-04-06 | 2026-02-09 | yes | Anduril; Google; Microsoft; Scale AI | 2021 Q1 | 2026 Q3 | Communications Senate Member Office (Murray, Daschle), Chief of Staff Senate Member Office (Coons) | https://lda.gov/filings/public/filing/d0c0e182-d2de-49b7-8074-2322c128bba8/print/ | 43 | 36 | 156 | 20 |
| julie-rokala-m001163 | JULIE EDDY ROKALA | M001163 | matsui | Doris O. Matsui | House | D | CA | yes | yes | 12 | 26000.00 | 2021-11-18 | 2026-03-30 | yes | Intel | 2021 Q1 | 2023 Q4 | Chief of Staff- Congresswoman Doris Matsui; Special Assistant to the President; The White House | https://lda.gov/filings/public/filing/10748cac-9b80-46d6-8bbe-c03de097a173/print/ | 213 | 27 | 156 | 22 |
| russell-thomasson-c001056 | RUSSELL THOMASSON | C001056 | cornyn | John Cornyn | Senate | R | TX | yes | yes | 7 | 26000.00 | 2021-03-18 | 2026-03-11 | yes | Intel | 2021 Q2 | 2023 Q4 | Chief of Staff, Legislative Dir and Legislative Asst to Senator John Cornyn; Legislative Assistant to U.S. Senator Bob Smith | https://lda.gov/filings/public/filing/10748cac-9b80-46d6-8bbe-c03de097a173/print/ | 52 | 8 | 149 | 38 |
| john-bohanan-h000874 | JOHN BOHANAN | H000874 | hoyer | Steny H. Hoyer | House | D | MD | yes | yes | 8 | 25905.00 | 2021-08-31 | 2026-05-06 | no | Anduril | 2026 Q3 | 2026 Q3 | District Director, Senior Advisor in House Member Office (Hoyer), Majority and Minority House Whip Office (Hoyer) | https://lda.gov/filings/public/filing/ec895573-b9c8-4350-99e2-7345efa01f26/print/ | 213 | 12 | 153 | 8 |
| monica-popp-c001056 | MONICA POPP | C001056 | cornyn | John Cornyn | Senate | R | TX | yes | yes | 8 | 25250.00 | 2021-03-30 | 2026-03-30 | yes | Google | 2021 Q3 | 2026 Q3 | Chief of Staff/Deputy Chief of Staff, Office of Senate Republican Whip John Cornyn; Professional Staff Member, U.S. House of Representatives-Energy & Commerce Committee; Legislative Assistant, Senator Jim DeMint | https://lda.gov/filings/public/filing/91ab77a7-9cd8-476f-a04d-1652ec3ef93c/print/ | 52 | 40 | 149 | 38 |
| michael-robinson-r000395 | MICHAEL ROBINSON | R000395 | rogers-ky | Harold Rogers | House | R | KY | yes | yes | 7 | 24050.00 | 2021-05-19 | 2026-02-04 | yes | AMD; Andreessen Horowitz; Anduril; IBM; Meta; Scale AI | 2021 Q1 | 2026 Q3 | Mem Svcs & Coalitions Dir (House Approp C); Pol Adv/Dep CoS (House Maj Ldr DeLay); LD (Rep. Rogers); Sr LA (Rep. Regula); Sr LA (Rep. Franks); LA (Rep. Rogers); Special Proj Asst (House Trans/Infra C); Staff Asst (Rep. Shuster) | https://lda.gov/filings/public/filing/a924d956-ed85-4a8e-a994-e42f1c8551ea/print/ | 217 | 15 | 150 | 9 |
| erskine-wells-w000437 | ERSKINE W WELLS | W000437 | wicker | Roger F. Wicker | Senate | R | MS | yes | yes | 7 | 23800.00 | 2021-12-08 | 2026-06-15 | yes | Databricks; Nvidia | 2025 Q3 | 2026 Q3 | Dep COS Sen. Wicker; COS Rep. Palazzo; Leg Asst Sen Wicker; Intern Sen. Cochran | https://lda.gov/filings/public/filing/00cbefb4-8bd9-4abe-992c-db4d9107ebe1/print/ | 52 | 29 | 146 | 28 |
| jeff-bjornstad-l000560 | JEFF BJORNSTAD | L000560 | larsen | Rick Larsen | House | D | WA | yes | yes | 10 | 23500.00 | 2021-06-07 | 2025-12-19 | yes | Oracle | 2022 Q2 | 2022 Q4 | Chief of Staff Senator Patty Murray; Chief of Staff Rep. Rick Larsen; Chief of Staff Rep. Adam Smith | https://lda.gov/filings/public/filing/ce83d654-df7c-48cc-b028-1b05200fbc5d/print/ | 212 | 45 | 155 | 16 |
| joseph-lai-w000437 | JOSEPH GARY LAI | W000437 | wicker | Roger F. Wicker | Senate | R | MS | yes | yes | 7 | 23300.00 | 2021-12-08 | 2026-03-24 | yes | Andreessen Horowitz; Nvidia | 2025 Q1 | 2026 Q3 | Sp. Asst. to POTUS for Leg Affairs; LD Sen. Wicker; Mil. Leg. Asst. Sen Wicker; Policy Advisor Sen. Voinovich; Policy Advisor Sen. Hagel; Intern U.S. Trade and Development Agency | https://lda.gov/filings/public/filing/00cbefb4-8bd9-4abe-992c-db4d9107ebe1/print/ | 52 | 19 | 146 | 28 |
| paul-sass-g000546 | PAUL SASS | G000546 | graves | Sam Graves | House | R | MO | yes | yes | 9 | 22150.00 | 2022-06-23 | 2025-12-29 | yes | Intel | 2023 Q1 | 2023 Q2 | Staff Director, House Committee on Transportation and Infrastructure; Deputy Staff Director, House Committee on Small Business; Congressman Sam Graves - Chief of Staff, Legislative Director, Legislative Assistant | https://lda.gov/filings/public/filing/5b7ceda9-ed04-4d0c-bf30-84948620f387/print/ | 217 | 23 | 153 | 12 |
| jeff-bjornstad-s000510 | JEFF BJORNSTAD | S000510 | smith | Adam Smith | House | D | WA | yes | yes | 6 | 20400.00 | 2021-04-30 | 2025-05-22 | no | Oracle | 2022 Q2 | 2022 Q4 | Chief of Staff Senator Patty Murray; Chief of Staff Rep. Rick Larsen; Chief of Staff Rep. Adam Smith | https://lda.gov/filings/public/filing/ce83d654-df7c-48cc-b028-1b05200fbc5d/print/ | 212 | 45 | 154 | 11 |
| caroline-canfield-m000934 | CAROLINE CANFIELD | M000934 | moran-ks | Jerry Moran | Senate | R | KS | yes | yes | 6 | 19150.00 | 2023-03-22 | 2025-03-21 | yes | Oracle | 2024 Q3 | 2026 Q3 | Staff Director, Senate Committee on Veterans' Affairs; Deputy Legislative Director, Senator Jerry Moran; Military Legislative Assistant and Appropriations Advisor, Senator Jerry Moran; Special Assistant to White House Liaison, Department of Defense | https://lda.gov/filings/public/filing/53fa74e7-c0bf-4b85-9308-57b748b3e145/print/ | 52 | 11 | 152 | 17 |
