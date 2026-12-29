# Shares in AI companies by House member

Table `house-members-ai-shares-by-member` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One voting House member, with the annual report for 2025 that was read.

Note: Missing reports and incomplete holdings have blank counts. Counts are minimums from reported rows.

- Rows: 433
- CSV: [house-members-ai-shares-by-member.csv](house-members-ai-shares-by-member.csv)
- Key: `bioguide`
- Shown on the site at: `#/analysis/house-members-ai-shares`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| bioguide | members | bioguide | 433 | 0 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| bioguide | id | Congressional Bioguide ID. |
| member_key | id | Member key used in this site’s addresses. |
| member | string | Voting House member on this site’s roster. |
| party | string | Party on this site’s roster. |
| state | string | State on this site’s roster. |
| report_status | string | Read, holdings not listed, or no annual report for 2025. The House index used runs through Dec. 17, 2026. |
| listed_shares | string | Whether the report lists shares, options or stock units of a listed company at the end of 2025. Blank without a report. |
| companies | integer | Listed companies with at least one line. |
| company_names | list | Names of these companies. |
| lines | integer | Reported rows including repeats and rows grouping several positions. Blank for missing or incomplete holdings. |
| lines_spouse_or_child | integer | Lines with a spouse or dependent child as the owner. |
| any_single_company | string | Whether a report lists shares or equity awards such as restricted stock units in a publicly traded company, including family holdings. Excludes funds and private companies. Blank without a report. 16 members marked no list stock of a private company. |
| on_ai_committee | string | Yes if the member held a seat on one of seven House committees that handle AI or chips: Energy and Commerce, Science, Foreign Affairs, Armed Services, Intelligence, Financial Services and the Select Committee on China. Seats of Dec. 7, 2026. |
| ai_committees | list | Those of the seven committees on which the member held a seat on Dec. 7, 2026. |
| report_id | id | House document number of the report used. |
| report_type | string | Annual report, or the latest amendment that replaces it. |
| report_date | date | Date the report was filed. |
| how_read | string | Text or picture. See house-members-ai-shares. |
| note | string | What a reader must know about this report. Blank for most. |
| report_url | url | Official report at the Clerk of the House. |

## Rows

First 20 of 433 rows. The whole table is the CSV.

| bioguide | member_key | member | party | state | report_status | listed_shares | companies | company_names | lines | lines_spouse_or_child | any_single_company | on_ai_committee | ai_committees | report_id | report_type | report_date | how_read | note | report_url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| K000389 | khanna | Ro Khanna | D | CA | read | yes | 27 | Alphabet; Amazon; AMD; Apple; Applied Materials; Arista; ASML; Broadcom; CoreWeave; Dell; IBM; Intel; KLA; Lam Research; Meta; Micron; Microsoft; Nvidia; Oracle; Palantir; Qualcomm; Salesforce; Snowflake; Super Micro; Tesla; TSMC; Vertiv | 136 | 136 | yes | yes | Armed Services; Select Committee on China | 9116272 | annual report | 2026-08-10 | picture |  | https://disclosures-clerk.house.gov/public_disc/financial-pdfs/2025/9116272.pdf |
| M001208 | mcbath | Lucy McBath | D | GA | read | yes | 24 | Alphabet; Amazon; AMD; Apple; Applied Materials; Arista; ASML; Broadcom; IBM; Intel; KLA; Lam Research; Meta; Micron; Microsoft; Nvidia; Oracle; Palantir; Qualcomm; Salesforce; Snowflake; Tesla; TSMC; Vertiv | 58 | 43 | yes | no |  | 10074842 | annual report | 2026-09-11 | text |  | https://disclosures-clerk.house.gov/public_disc/financial-pdfs/2025/10074842.pdf |
| B001327 | bresnahan | Robert P. Bresnahan, Jr. | R | PA | read | yes | 24 | Alphabet; Amazon; AMD; Apple; Applied Materials; Arista; ASML; Broadcom; Dell; IBM; Intel; KLA; Lam Research; Meta; Micron; Microsoft; Nvidia; Oracle; Palantir; Qualcomm; Salesforce; Snowflake; Tesla; TSMC | 47 | 0 | yes | no |  | 10075331 | annual report | 2026-08-13 | text |  | https://disclosures-clerk.house.gov/public_disc/financial-pdfs/2025/10075331.pdf |
| C001123 | cisneros | Gilbert Ray Cisneros, Jr. | D | CA | read | yes | 22 | Alphabet; Amazon; AMD; Apple; Applied Materials; Arista; Broadcom; IBM; Intel; KLA; Lam Research; Meta; Micron; Microsoft; Nvidia; Oracle; Palantir; Qualcomm; Salesforce; Tesla; TSMC; Vertiv | 27 | 0 | yes | yes | Armed Services | 10074952 | annual report | 2026-08-13 | text |  | https://disclosures-clerk.house.gov/public_disc/financial-pdfs/2025/10074952.pdf |
| G000583 | gottheimer | Josh Gottheimer | D | NJ | read | yes | 15 | Alphabet; Amazon; Apple; Arista; ASML; Broadcom; IBM; Lam Research; Meta; Microsoft; Nvidia; Oracle; Snowflake; Tesla; TSMC | 26 | 0 | yes | yes | Intelligence; Financial Services | 10074410 | annual report | 2026-08-10 | text |  | https://disclosures-clerk.house.gov/public_disc/financial-pdfs/2025/10074410.pdf |
| R000619 | rulli | Michael A. Rulli | R | OH | read | yes | 15 | Alphabet; Amazon; Apple; Applied Materials; Broadcom; Dell; IBM; Lam Research; Meta; Microsoft; Nvidia; Oracle; Qualcomm; Tesla; Vertiv | 17 | 0 | yes | yes | Energy and Commerce | 10081567 | annual report | 2026-08-11 | text |  | https://disclosures-clerk.house.gov/public_disc/financial-pdfs/2025/10081567.pdf |
| J000310 | johnson-tx | Julie Johnson | D | TX | read | yes | 15 | Alphabet; Amazon; AMD; Apple; Applied Materials; Broadcom; IBM; Lam Research; Meta; Micron; Microsoft; Nvidia; Oracle; Qualcomm; Salesforce | 16 | 0 | yes | yes | Foreign Affairs | 10075196 | annual report | 2026-08-13 | text |  | https://disclosures-clerk.house.gov/public_disc/financial-pdfs/2025/10075196.pdf |
| M001217 | moskowitz | Jared Moskowitz | D | FL | read | yes | 12 | Alphabet; Amazon; Apple; Broadcom; Dell; Meta; Microsoft; Nvidia; Oracle; Qualcomm; Tesla; TSMC | 49 | 30 | yes | yes | Foreign Affairs | 10074897 | annual report | 2026-08-13 | text |  | https://disclosures-clerk.house.gov/public_disc/financial-pdfs/2025/10074897.pdf |
| F000110 | fields | Cleo Fields | D | LA | read | yes | 12 | Alphabet; Amazon; AMD; Apple; Broadcom; Meta; Microsoft; Nvidia; Oracle; Palantir; Qualcomm; TSMC | 25 | 0 | yes | yes | Financial Services | 10074378 | annual report | 2026-05-14 | text |  | https://disclosures-clerk.house.gov/public_disc/financial-pdfs/2025/10074378.pdf |
| H001096 | hageman | Harriet M. Hageman | R | WY | read | yes | 12 | Alphabet; Amazon; AMD; Apple; Broadcom; IBM; Meta; Microsoft; Nvidia; Oracle; Salesforce; Snowflake | 16 | 16 | yes | no |  | 10076067 | annual report | 2026-08-13 | text |  | https://disclosures-clerk.house.gov/public_disc/financial-pdfs/2025/10076067.pdf |
| M001157 | mccaul | Michael T. McCaul | R | TX | read | yes | 12 | Alphabet; Amazon; Arista; ASML; Broadcom; IBM; Intel; Meta; Microsoft; Nvidia; Oracle; TSMC | 13 | 13 | yes | yes | Foreign Affairs | 9116377 | annual report | 2026-10-14 | picture |  | https://disclosures-clerk.house.gov/public_disc/financial-pdfs/2025/9116377.pdf |
| H001086 | harshbarger | Diana Harshbarger | R | TN | read | yes | 11 | Alphabet; Amazon; AMD; Apple; Broadcom; KLA; Meta; Microsoft; Nvidia; Oracle; Qualcomm | 43 | 22 | yes | yes | Energy and Commerce | 9116296 | annual report | 2026-08-13 | picture |  | https://disclosures-clerk.house.gov/public_disc/financial-pdfs/2025/9116296.pdf |
| L000595 | letlow | Julia Letlow | R | LA | read | yes | 11 | Alphabet; Amazon; AMD; Apple; Broadcom; IBM; Intel; Micron; Microsoft; Nvidia; TSMC | 11 | 0 | yes | no |  | 10076014 | annual report | 2026-08-13 | text |  | https://disclosures-clerk.house.gov/public_disc/financial-pdfs/2025/10076014.pdf |
| P000622 | patronis | Jimmy Patronis | R | FL | read | yes | 10 | Alphabet; Amazon; Apple; Dell; Intel; Meta; Microsoft; Nvidia; Oracle; Tesla | 23 | 12 | yes | no |  | 10076284 | annual report | 2026-08-13 | text |  | https://disclosures-clerk.house.gov/public_disc/financial-pdfs/2025/10076284.pdf |
| C001108 | comer | James Comer | R | KY | read | yes | 10 | Alphabet; Amazon; Apple; Arista; Broadcom; Meta; Microsoft; Nvidia; Palantir; Salesforce | 10 | 0 | yes | no |  | 10083052 | amendment | 2026-10-19 | text |  | https://disclosures-clerk.house.gov/public_disc/financial-pdfs/2025/10083052.pdf |
| N000189 | newhouse | Dan Newhouse | R | WA | read | yes | 10 | Alphabet; Amazon; AMD; Apple; Applied Materials; Broadcom; Microsoft; Nvidia; Salesforce; Tesla | 10 | 10 | yes | yes | Select Committee on China | 10078107 | annual report | 2026-05-15 | text |  | https://disclosures-clerk.house.gov/public_disc/financial-pdfs/2025/10078107.pdf |
| W000829 | wied | Tony Wied | R | WI | read | yes | 9 | Alphabet; Amazon; AMD; Apple; Arista; Broadcom; Lam Research; Microsoft; Salesforce | 16 | 2 | yes | no |  | 10076758 | annual report | 2026-05-15 | text |  | https://disclosures-clerk.house.gov/public_disc/financial-pdfs/2025/10076758.pdf |
| M001239 | mcguire | John J. McGuire III | R | VA | read | yes | 9 | Alphabet; Amazon; Apple; Broadcom; Dell; Meta; Microsoft; Nvidia; Tesla | 11 | 11 | yes | yes | Armed Services | 10075908 | annual report | 2026-08-03 | text |  | https://disclosures-clerk.house.gov/public_disc/financial-pdfs/2025/10075908.pdf |
| M001234 | morrison | Kelly Morrison | D | MN | read | yes | 8 | Alphabet; Amazon; Apple; Broadcom; IBM; Meta; Microsoft; TSMC | 26 | 19 | yes | no |  | 10075173 | annual report | 2026-08-12 | text |  | https://disclosures-clerk.house.gov/public_disc/financial-pdfs/2025/10075173.pdf |
| H001102 | harris-nc | Mark Harris | R | NC | read | yes | 8 | Alphabet; Amazon; Apple; Microsoft; Oracle; Qualcomm; Salesforce; Snowflake | 18 | 3 | yes | no |  | 10076282 | annual report | 2026-05-14 | text |  | https://disclosures-clerk.house.gov/public_disc/financial-pdfs/2025/10076282.pdf |
