# Staff moves

Table `staff-moves` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One person tied to a member's office, with the group that ties them (Anthropic's lobbyists, its advisory council, Americans for Responsible Innovation, or a Horizon fellowship in that office) and the post in the source's words.

- Rows: 42
- CSV: [staff-moves.csv](staff-moves.csv)
- Key: `person`, `bioguide`
- Shown on the site at: `#/staff`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| bioguide | members | bioguide | 42 | 0 |
| organization_id | organizations | organization_id | 42 | 0 |
| lobbyist_id | lobbyists | lobbyist_id | 20 | 0 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| person | string | Name of the person who worked for the member. |
| group | string | The group that ties the person to the member, as the site groups them: Anthropic's lobbyists, Anthropic's advisory council, Americans for Responsible Innovation, or Horizon fellows (placed in the office by the Horizon Institute). |
| organization_id | id | Key of the organization; joins organizations.organization_id. |
| organization | string | Name of the organization. |
| firm | string | Lobbying firm, for lobbyists who work through one. |
| bioguide | id | The member's Bioguide ID, the identifier Congress assigns to each member. |
| member_key | id | The site's short key for the member, used in the address of the member's page (#/member/<key>). |
| member | string | The member's name as the site shows it. |
| state | string | Two-letter postal code of the state the member represents. |
| seat | string | The member's seat on the November 26, 2026 roster: state and district for representatives (AL-04), state and Senate class for senators (CA-S3). |
| chamber | string | The chamber the member sits in: House or Senate. |
| party | string | The member's party letter: D, R or I. |
| as_stated | string | The person's post as the source words it: for lobbyists the earlier government job listed on the disclosure, for council members the announcement's biography, for Americans for Responsible Innovation its team page, for Horizon fellows the office and years of the fellowship. |
| source_date | date | Date of the source. |
| lobbyist_id | id | The lobbyist's ID in lobbying disclosures, where the person is a lobbyist. |
| source | url | Address of the source. |

## Rows

All 42 rows.

| person | group | organization_id | organization | firm | bioguide | member_key | member | state | seat | chamber | party | as_stated | source_date | lobbyist_id | source |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Jacobus Vreeburg | Anthropic’s lobbyists | anthropic | Anthropic | Fierce Government Relations | S001196 | stefanik | Elise M. Stefanik | NY | NY-21 | House | R | Rep. Stefanik-Policy Dir. | 2025-12-01 | 152778 | https://lda.gov/filings/public/filing/172432ea-dba7-488d-a8de-b4744a91d884/print/ |
| James Williams | Anthropic’s lobbyists | anthropic | Anthropic | Fierce Government Relations | T000250 | thune | John Thune | SD | SD-S3 | Senate | R | Sen. Thune: Sr Policy/Tax/Trade Policy Adv | 2026-07-20 | 153955 | https://lda.gov/filings/public/filing/9389667a-a5ea-4572-bf77-a71207627990/print/ |
| Adam Hechavarria | Anthropic’s lobbyists | anthropic | Anthropic | Kountoupes Denham Carr & Reid, LLC | Y000064 | young | Todd Young | IN | IN-S3 | Senate | R | Legislative Director - Sen.Todd Young,R-IN | 2026-01-16 | 72966 | https://lda.gov/filings/public/filing/3dba673f-65d4-48b5-abdd-b2ab11c0fd82/print/ |
| Austin Higginbotham | Anthropic’s lobbyists | anthropic | Anthropic | Aquia Group Inc. | F000246 | fallon | Pat Fallon | TX | TX-04 | House | R | Chief of Staff for Rep. Pat Fallon (June 2024-February 2026) | 2026-10-18 | 153161 | https://lda.gov/filings/public/filing/7c921e66-2c9a-4838-afc6-82fc4633c673/print/ |
| Austin Higginbotham | Anthropic’s lobbyists | anthropic | Anthropic | Aquia Group Inc. | A000379 | alford | Mark Alford | MO | MO-04 | House | R | Deputy Chief of Staff for Rep. Mark Alford (March 2023-June 2024) | 2026-10-18 | 153161 | https://lda.gov/filings/public/filing/7c921e66-2c9a-4838-afc6-82fc4633c673/print/ |
| Austin Higginbotham | Anthropic’s lobbyists | anthropic | Anthropic | Aquia Group Inc. | N000190 | norman | Ralph Norman | SC | SC-05 | House | R | Press Secretary for Rep. Ralph Norman (May 2020-October 2021) | 2026-10-18 | 153161 | https://lda.gov/filings/public/filing/7c921e66-2c9a-4838-afc6-82fc4633c673/print/ |
| Benjamin Merkel | Anthropic’s lobbyists | anthropic | Anthropic |  | M001111 | murray | Patty Murray | WA | WA-S3 | Senate | D | Leg Director, Sen. Murray (May 2019 - Feb 2024); Leg Asst, Sen. Murray (Mar 2015 - Apr 2019); Leg Aide, Sen. Murray (June 2012 - Feb 2015); Staff Asst, Sen. Murray (Feb 2012-June 2012) | 2026-04-20 | 153791 | https://lda.gov/filings/public/filing/90cc74f3-1bd5-40c1-bba0-8d6e00fbb200/print/ |
| Brianne Miller | Anthropic’s lobbyists | anthropic | Anthropic |  | R000584 | risch | James E. Risch | ID | ID-S2 | Senate | R | Sen Risch Nov2011-Feb2015 Staff | 2026-10-20 | 155735 | https://lda.gov/filings/public/filing/d0b9f104-2212-4fcc-8304-5c978c366768/print/ |
| David Paul Peluso | Anthropic’s lobbyists | anthropic | Anthropic | Kountoupes Denham Carr & Reid, LLC | B001257 | bilirakis | Gus M. Bilirakis | FL | FL-12 | House | R | Chief of Staff, Communications Director, Legislative Assistant, Deputy Press Secretary and Executive Assistant - Rep. Gus Bilirakis, R-FL | 2026-01-16 | 65235 | https://lda.gov/filings/public/filing/3dba673f-65d4-48b5-abdd-b2ab11c0fd82/print/ |
| Holli Pandol | Anthropic’s lobbyists | anthropic | Anthropic |  | B001236 | boozman | John Boozman | AR | AR-S3 | Senate | R | Intern; Sen Boozman Feb2011-May2011 | 2026-10-20 | 155733 | https://lda.gov/filings/public/filing/d0b9f104-2212-4fcc-8304-5c978c366768/print/ |
| Holli Pandol | Anthropic’s lobbyists | anthropic | Anthropic |  | H001072 | hill | J. French Hill | AR | AR-02 | House | R | Rep Hill; Jan2015-May2017 | 2026-10-20 | 155733 | https://lda.gov/filings/public/filing/d0b9f104-2212-4fcc-8304-5c978c366768/print/ |
| Jared Kersey Powell | Anthropic’s lobbyists | anthropic | Anthropic |  | L000597 | lee-fl | Laurel M. Lee | FL | FL-15 | House | R | COS, Rep.Lee(May24-Apr25) | 2025-08-01 | 151129 | https://lda.gov/filings/public/filing/df03939f-9d1d-4d6f-8798-54d9204993d7/print/ |
| Justin Maturo | Anthropic’s lobbyists | anthropic | Anthropic |  | T000472 | takano | Mark Takano | CA | CA-39 | House | D | DepCOS RepTakano(Jun23May24);LDir RepTakano(Aug18Jun23) | 2026-04-20 | 153792 | https://lda.gov/filings/public/filing/90cc74f3-1bd5-40c1-bba0-8d6e00fbb200/print/ |
| Justin Maturo | Anthropic’s lobbyists | anthropic | Anthropic |  | T000491 | tran | Derek Tran | CA | CA-45 | House | D | DepCOS RepTran(Jan25Jan26) | 2026-04-20 | 153792 | https://lda.gov/filings/public/filing/90cc74f3-1bd5-40c1-bba0-8d6e00fbb200/print/ |
| Leslie Zelenko | Anthropic’s lobbyists | anthropic | Anthropic | Kountoupes Denham Carr & Reid, LLC | P000607 | pocan | Mark Pocan | WI | WI-02 | House | D | Legislative Director,Senior Legislative Assistant,Legislative Assistant,Legislative Correspondent-Cong. Mark Pocan, D-WI | 2026-04-20 | 144880 | https://lda.gov/filings/public/filing/2af89927-4a25-4f9b-86d4-d63de40bb85c/print/ |
| Leslie Zelenko | Anthropic’s lobbyists | anthropic | Anthropic | Kountoupes Denham Carr & Reid, LLC | B001230 | baldwin | Tammy Baldwin | WI | WI-S1 | Senate | D | Staff Assistant-Cong. Tammy Baldwin, D-WI | 2026-04-20 | 144880 | https://lda.gov/filings/public/filing/2af89927-4a25-4f9b-86d4-d63de40bb85c/print/ |
| Michael Chappell | Anthropic’s lobbyists | anthropic | Anthropic | Fierce Government Relations | W000437 | wicker | Roger F. Wicker | MS | MS-S1 | Senate | R | Press Aide/Office Manager to Rep. Roger Wicker | 2025-12-01 | 62662 | https://lda.gov/filings/public/filing/172432ea-dba7-488d-a8de-b4744a91d884/print/ |
| MJ Kenny | Anthropic’s lobbyists | anthropic | Anthropic | Kountoupes Denham Carr & Reid, LLC | D000563 | durbin | Richard J. Durbin | IL | IL-S2 | Senate | D | Legislative Aide, Legislative Correspondent - Senator Richard J. Durbin , D-IL | 2026-04-20 | 70770 | https://lda.gov/filings/public/filing/2af89927-4a25-4f9b-86d4-d63de40bb85c/print/ |
| Ryan Berger | Anthropic’s lobbyists | anthropic | Anthropic | Navigators Global LLC (formerly DC Navigators, LLC) | E000295 | ernst | Joni Ernst | IA | IA-S2 | Senate | R | Deputy Chief of Staff and Legislative Director, Sen. Joni Ernst | 2026-04-20 | 70436 | https://lda.gov/filings/public/filing/2797e93c-4d13-4570-aee7-d61488b3023e/print/ |
| Sarah Rogers Burke | Anthropic’s lobbyists | anthropic | Anthropic | Aquia Group Inc. | S001195 | smith-mo | Jason Smith | MO | MO-08 | House | R | Deputy Chief of Staff Representative Jason Smith (2018-2020) | 2026-10-18 | 151193 | https://lda.gov/filings/public/filing/7c921e66-2c9a-4838-afc6-82fc4633c673/print/ |
| Josh Hodges | Anthropic’s advisory council | anthropic | Anthropic |  | J000299 | johnson-la | Mike Johnson | LA | LA-04 | House | R | Mr. Hodges was formerly the National Security Advisor to Speaker of the House Mike Johnson | 2025-08-27 |  | https://www.anthropic.com/news/introducing-the-anthropic-national-security-and-public-sector-advisory-council |
| Mike Kuiken | Anthropic’s advisory council | anthropic | Anthropic |  | S000148 | schumer | Charles E. Schumer | NY | NY-S3 | Senate | D | He was formerly National Security Advisor to Senate Majority Leader Chuck Schumer. | 2025-08-27 |  | https://www.anthropic.com/news/introducing-the-anthropic-national-security-and-public-sector-advisory-council |
| Doug Calidas | Americans for Responsible Innovation | ari | Americans for Responsible Innovation |  | K000367 | klobuchar | Amy Klobuchar | MN | MN-S1 | Senate | D | Former Chief of Staff to Senator Amy Klobuchar | 2026-09-15 |  | https://ari.us/team/ |
| Blair Mallin | Americans for Responsible Innovation | ari | Americans for Responsible Innovation |  | K000367 | klobuchar | Amy Klobuchar | MN | MN-S1 | Senate | D | Former Director of Operations to Senator Amy Klobuchar | 2026-09-15 |  | https://ari.us/team/ |
| Mitch Kominsky | Americans for Responsible Innovation | ari | Americans for Responsible Innovation |  | B001261 | barrasso | John Barrasso | WY | WY-S1 | Senate | R | Former Technology Policy Counsel to Sen. John Barrasso | 2026-09-15 |  | https://ari.us/team/ |
| Chris MacKenzie | Americans for Responsible Innovation | ari | Americans for Responsible Innovation |  | S001185 | sewell | Terri A. Sewell | AL | AL-07 | House | D | Former Communications Director to Rep. Kendra Horn and to Rep. Terri Sewell | 2026-09-15 |  | https://ari.us/team/ |
| Scott Weathers | Americans for Responsible Innovation | ari | Americans for Responsible Innovation |  | D000197 | degette | Diana DeGette | CO | CO-01 | House | D | Former Policy Advisor to Rep. Diana DeGette | 2026-09-15 |  | https://ari.us/team/ |
| Scott Weathers | Americans for Responsible Innovation | ari | Americans for Responsible Innovation |  | B001285 | brownley | Julia Brownley | CA | CA-26 | House | D | former Legislative Assistant to Rep. Julia Brownley | 2026-09-15 |  | https://ari.us/team/ |
| Sarthak Agrawal | Horizon fellows | horizon | Horizon Institute for Public Service |  | B001277 | blumenthal | Richard Blumenthal | CT | CT-S3 | Senate | D | Sen. Blumenthal (D-CT) (2023-2024) | 2026-09-23 |  | https://horizonpublicservice.org/programs/meet-our-fellows/ |
| Sarthak Agrawal | Horizon fellows | horizon | Horizon Institute for Public Service |  | H001047 | himes | James A. Himes | CT | CT-04 | House | D | Rep. Himes (D-CT) (2024-2025) | 2026-09-23 |  | https://horizonpublicservice.org/programs/meet-our-fellows/ |
| Victoria Anderson | Horizon fellows | horizon | Horizon Institute for Public Service |  | C001095 | cotton | Tom Cotton | AR | AR-S2 | Senate | R | Sen. Tom Cotton (R-AR); Senate Homeland Security Committee (2024-2025) | 2026-09-23 |  | https://horizonpublicservice.org/programs/meet-our-fellows/ |
| Joel Burke | Horizon fellows | horizon | Horizon Institute for Public Service |  | R000605 | rounds | Mike Rounds | SD | SD-S2 | Senate | R | Sen. Mike Rounds (R-SD) (2023-2024) | 2026-09-23 |  | https://horizonpublicservice.org/programs/meet-our-fellows/ |
| Joel Gardner | Horizon fellows | horizon | Horizon Institute for Public Service |  | R000605 | rounds | Mike Rounds | SD | SD-S2 | Senate | R | Sen. Mike Rounds (2024-2025) | 2026-09-23 |  | https://horizonpublicservice.org/programs/meet-our-fellows/ |
| Willy Chertman | Horizon fellows | horizon | Horizon Institute for Public Service |  | Y000064 | young | Todd Young | IN | IN-S3 | Senate | R | Sen. Todd Young (R-IN) (2023-2024) | 2026-09-23 |  | https://horizonpublicservice.org/programs/meet-our-fellows/ |
| Nicolas Oliver | Horizon fellows | horizon | Horizon Institute for Public Service |  | Y000064 | young | Todd Young | IN | IN-S3 | Senate | R | Sen. Todd Young (R-IN) (2026) | 2026-09-23 |  | https://horizonpublicservice.org/programs/meet-our-fellows/ |
| Harrison Durland | Horizon fellows | horizon | Horizon Institute for Public Service |  | B001299 | banks | Jim Banks | IN | IN-S1 | Senate | R | Sen. Jim Banks (R-IN) (2025) | 2026-09-23 |  | https://horizonpublicservice.org/programs/meet-our-fellows/ |
| William Sirotkin | Horizon fellows | horizon | Horizon Institute for Public Service |  | B001299 | banks | Jim Banks | IN | IN-S1 | Senate | R | Sen. Jim Banks (R-IN) (2026) | 2026-09-23 |  | https://horizonpublicservice.org/programs/meet-our-fellows/ |
| Max Katz | Horizon fellows | horizon | Horizon Institute for Public Service |  | H001046 | heinrich | Martin Heinrich | NM | NM-S1 | Senate | D | Sen. Martin Heinrich (D-NM) (2022-2024) | 2026-09-23 |  | https://horizonpublicservice.org/programs/meet-our-fellows/ |
| Kevin Li | Horizon fellows | horizon | Horizon Institute for Public Service |  | H001046 | heinrich | Martin Heinrich | NM | NM-S1 | Senate | D | House Science, Space and Technology Committee; Sen. Martin Heinrich (D-NM) (2024-2025) | 2026-09-23 |  | https://horizonpublicservice.org/programs/meet-our-fellows/ |
| Gavriel Kleinwaks | Horizon fellows | horizon | Horizon Institute for Public Service |  | H000273 | hickenlooper | John W. Hickenlooper | CO | CO-S2 | Senate | D | Sen. John Hickenlooper (D-CO) (2026) | 2026-09-23 |  | https://horizonpublicservice.org/programs/meet-our-fellows/ |
| Ashley Nagel | Horizon fellows | horizon | Horizon Institute for Public Service |  | S001194 | schatz | Brian Schatz | HI | HI-S3 | Senate | D | Sen. Schatz (D-HI) (2024-2025) | 2026-09-23 |  | https://horizonpublicservice.org/programs/meet-our-fellows/ |
| James Ostrowski | Horizon fellows | horizon | Horizon Institute for Public Service |  | S001227 | schmitt | Eric Schmitt | MO | MO-S3 | Senate | R | Sen. Eric Schmitt (R-MO) (2025-2026) | 2026-09-23 |  | https://horizonpublicservice.org/programs/meet-our-fellows/ |
