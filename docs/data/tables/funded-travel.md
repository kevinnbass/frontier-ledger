# Funded travel

Table `funded-travel` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One traveler on one of three privately sponsored programs, with the travel form.

Note: Three programs only, not all trips. Who paid: the Aspen Institute for its conference in Spain, with a grant from the charity tied to Americans for Responsible Innovation; Stanford University for its workshop, with funding from Good Ventures; the Institute for Progress for the Bay Area trip. Trips that technology sponsors paid for since 2023 are in house-technology-trips.

- Rows: 35
- CSV: [funded-travel.csv](funded-travel.csv)
- Key: `trip`, `traveler`
- Shown on the site at: `#/travel`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| bioguide | members | bioguide | 35 | 0 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| trip | string | The privately sponsored program the trip was for. |
| traveler | string | Name of the traveler. |
| traveler_role | string | Whether the traveler is the member or a staff member. |
| committee_staff | string | Committee whose staff the traveler is, for committee staff. |
| bioguide | id | The member's Bioguide ID, the identifier Congress assigns to each member. |
| member_key | id | The site's short key for the member, used in the address of the member's page (#/member/<key>). |
| member | string | The member's name as the site shows it. |
| state | string | Two-letter postal code of the state the member represents. |
| seat | string | The member's seat on the November 26, 2026 roster: state and district for representatives (AL-04), state and Senate class for senators (CA-S3). |
| chamber | string | The chamber the member sits in: House or Senate. |
| party | string | The member's party letter: D, R or I. |
| start | date | First day of travel. |
| end | date | Last day of travel. |
| form_url | url | Address of the travel disclosure form. |

## Rows

All 35 rows.

| trip | traveler | traveler_role | committee_staff | bioguide | member_key | member | state | seat | chamber | party | start | end | form_url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| An AI conference in Spain | Pete Aguilar | member |  | A000371 | aguilar | Pete Aguilar | CA | CA-33 | House | D | 2025-05-26 | 2025-05-31 | https://disclosures-clerk.house.gov/gtimages/MT/2025/500031283.pdf |
| An AI conference in Spain | James R. Baird | member |  | B001307 | baird | James R. Baird | IN | IN-04 | House | R | 2025-05-26 | 2025-05-31 | https://disclosures-clerk.house.gov/gtimages/MT/2025/500031241.pdf |
| An AI conference in Spain | Ami Bera | member |  | B001287 | bera | Ami Bera | CA | CA-06 | House | D | 2025-05-24 | 2025-05-31 | https://disclosures-clerk.house.gov/gtimages/MT/2025/500031257.pdf |
| An AI conference in Spain | Dan Crenshaw | member |  | C001120 | crenshaw | Dan Crenshaw | TX | TX-02 | House | R | 2025-05-26 | 2025-06-02 | https://disclosures-clerk.house.gov/gtimages/MT/2025/500031266.pdf |
| An AI conference in Spain | Diana DeGette | member |  | D000197 | degette | Diana DeGette | CO | CO-01 | House | D | 2025-05-26 | 2025-05-31 | https://disclosures-clerk.house.gov/gtimages/MT/2025/500031248.pdf |
| An AI conference in Spain | Neal P. Dunn | member |  | D000628 | dunn | Neal P. Dunn | FL | FL-02 | House | R | 2025-05-26 | 2025-05-31 | https://disclosures-clerk.house.gov/gtimages/MT/2025/500031303.pdf |
| An AI conference in Spain | Bill Foster | member |  | F000454 | foster | Bill Foster | IL | IL-11 | House | D | 2025-05-23 | 2025-05-31 | https://disclosures-clerk.house.gov/gtimages/MT/2025/500031259.pdf |
| An AI conference in Spain | Andy Harris | member |  | H001052 | harris | Andy Harris | MD | MD-01 | House | R | 2025-05-25 | 2025-05-31 | https://disclosures-clerk.house.gov/gtimages/MT/2025/500031258.pdf |
| An AI conference in Spain | Darrell Issa | member |  | I000056 | issa | Darrell Issa | CA | CA-48 | House | R | 2025-05-27 | 2025-06-02 | https://disclosures-clerk.house.gov/gtimages/MT/2025/500031267.pdf |
| An AI conference in Spain | Sara Jacobs | member |  | J000305 | jacobs | Sara Jacobs | CA | CA-51 | House | D | 2025-05-26 | 2025-05-31 | https://disclosures-clerk.house.gov/gtimages/MT/2025/500031287.pdf |
| An AI conference in Spain | John Joyce | member |  | J000302 | joyce-pa | John Joyce | PA | PA-13 | House | R | 2025-05-26 | 2025-05-30 | https://disclosures-clerk.house.gov/gtimages/MT/2025/500031242.pdf |
| An AI conference in Spain | Darin LaHood | member |  | L000585 | lahood | Darin LaHood | IL | IL-16 | House | R | 2025-05-24 | 2025-05-31 | https://disclosures-clerk.house.gov/gtimages/MT/2025/500031239.pdf |
| An AI conference in Spain | Rick Larsen | member |  | L000560 | larsen | Rick Larsen | WA | WA-02 | House | D | 2025-05-26 | 2025-05-31 | https://disclosures-clerk.house.gov/gtimages/MT/2025/500031286.pdf |
| An AI conference in Spain | Ted Lieu | member |  | L000582 | lieu | Ted Lieu | CA | CA-36 | House | D | 2025-05-23 | 2025-05-31 | https://disclosures-clerk.house.gov/gtimages/ST/2025/500031250.pdf |
| An AI conference in Spain | James P. McGovern | member |  | M000312 | mcgovern | James P. McGovern | MA | MA-02 | House | D | 2025-05-26 | 2025-05-31 | https://disclosures-clerk.house.gov/gtimages/MT/2025/500031270.pdf |
| An AI conference in Spain | Jay Obernolte | member |  | O000019 | obernolte | Jay Obernolte | CA | CA-23 | House | R | 2025-05-26 | 2025-05-31 | https://disclosures-clerk.house.gov/gtimages/MT/2025/500031247.pdf |
| An AI conference in Spain | Kim Schrier | member |  | S001216 | schrier | Kim Schrier | WA | WA-08 | House | D | 2025-05-25 | 2025-06-02 | https://disclosures-clerk.house.gov/gtimages/MT/2025/500031274.pdf |
| An AI conference in Spain | Pete Sessions | member |  | S000250 | sessions | Pete Sessions | TX | TX-17 | House | R | 2025-05-23 | 2025-05-31 | https://disclosures-clerk.house.gov/gtimages/MT/2025/500031390.pdf |
| An AI conference in Spain | Adam Smith | member |  | S000510 | smith | Adam Smith | WA | WA-09 | House | D | 2025-05-26 | 2025-05-31 | https://disclosures-clerk.house.gov/gtimages/MT/2025/500031254.pdf |
| A biosecurity workshop at Stanford | Kevin Griffen | staff |  | C001072 | carson | André Carson | IN | IN-07 | House | D | 2023-08-07 | 2023-08-10 | https://disclosures-clerk.house.gov/gtimages/ST/2023/500026833.pdf |
| A biosecurity workshop at Stanford | Colin Yokanovich | staff |  | C001120 | crenshaw | Dan Crenshaw | TX | TX-02 | House | R | 2023-08-07 | 2023-08-12 | https://disclosures-clerk.house.gov/gtimages/ST/2023/500026716.pdf |
| A biosecurity workshop at Stanford | Claire Wengrod | staff |  | H001046 | heinrich | Martin Heinrich | NM | NM-S1 | Senate | D | 2023-08-07 | 2023-08-10 | https://giftrule-disclosure.senate.gov/media/2023/PfBzu6nV8EuB1cXMDsRIGQ.pdf |
| A biosecurity workshop at Stanford | Dahlia Sokolov | staff | House Science Committee | L000397 | lofgren | Zoe Lofgren | CA | CA-18 | House | D | 2023-08-06 | 2023-08-10 | https://disclosures-clerk.house.gov/gtimages/ST/2023/500027036.pdf |
| A biosecurity workshop at Stanford | Emily Victoria Rubin | staff | House Science Committee | L000491 | lucas | Frank D. Lucas | OK | OK-03 | House | R | 2023-08-07 | 2023-08-10 | https://disclosures-clerk.house.gov/gtimages/ST/2023/500026877.pdf |
| A biosecurity workshop at Stanford | Jose Villalvazo | staff |  | P000145 | padilla | Alex Padilla | CA | CA-S3 | Senate | D | 2023-08-07 | 2023-08-10 | https://giftrule-disclosure.senate.gov/media/2024/dLk46piptUSPripKZaYv6w.pdf |
| A biosecurity workshop at Stanford | Jonathan Clifford | staff | House Intelligence Committee | T000463 | turner | Michael R. Turner | OH | OH-10 | House | R | 2023-08-07 | 2023-08-11 | https://disclosures-clerk.house.gov/gtimages/ST/2023/500026729.pdf |
| A biosecurity workshop at Stanford | Beth Nelson | staff |  | Y000064 | young | Todd Young | IN | IN-S3 | Senate | R | 2023-08-07 | 2023-08-10 | https://giftrule-disclosure.senate.gov/media/2023/BXhDcbWUMU24xpSeXrf4fQ.pdf |
| A biosecurity trip to the Bay Area | Andrew Wood Smith | staff |  | B001305 | budd | Ted Budd | NC | NC-S3 | Senate | R | 2023-08-07 | 2023-08-10 | https://giftrule-disclosure.senate.gov/media/2023/9xJXp3NsIEaxIG5vCmbMw.pdf |
| A biosecurity trip to the Bay Area | Nimit Jindal | staff |  | D000197 | degette | Diana DeGette | CO | CO-01 | House | D | 2023-08-07 | 2023-08-10 | https://disclosures-clerk.house.gov/gtimages/ST/2023/500026800.pdf |
| A biosecurity trip to the Bay Area | Molly Martin | staff |  | G000558 | guthrie | Brett Guthrie | KY | KY-02 | House | R | 2023-08-07 | 2023-08-10 | https://disclosures-clerk.house.gov/gtimages/ST/2023/500026798.pdf |
| A biosecurity trip to the Bay Area | Hannah King | staff |  | H001052 | harris | Andy Harris | MD | MD-01 | House | R | 2023-08-07 | 2023-08-10 | https://disclosures-clerk.house.gov/gtimages/ST/2023/500026725.pdf |
| A biosecurity trip to the Bay Area | Calli Shapiro | staff |  | L000570 | lujan | Ben Ray Luján | NM | NM-S2 | Senate | D | 2023-08-07 | 2023-08-10 | https://giftrule-disclosure.senate.gov/media/2023/Wumo6834KE2MTDqFkYL1rQ.pdf |
| A biosecurity trip to the Bay Area | Katie Mertens | staff |  | L000570 | lujan | Ben Ray Luján | NM | NM-S2 | Senate | D | 2023-08-07 | 2023-08-10 | https://giftrule-disclosure.senate.gov/media/2023/gwNPXvEb80eOiFGzatO4Mg.pdf |
| A biosecurity trip to the Bay Area | Blake Thelander | staff |  | M001215 | millermeeks | Mariannette Miller-Meeks | IA | IA-01 | House | R | 2023-08-07 | 2023-08-12 | https://disclosures-clerk.house.gov/gtimages/ST/2023/500027034.pdf |
| A biosecurity trip to the Bay Area | Andrew Murray | staff |  | Y000064 | young | Todd Young | IN | IN-S3 | Senate | R | 2023-08-07 | 2023-08-10 | https://giftrule-disclosure.senate.gov/media/2023/3zSieGWdE06Ihl3aTJI3QA.pdf |
