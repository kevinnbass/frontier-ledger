# Senate examples on federal restrictions

Table `pentagon-dispute-hearings` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One selected example of a senator discussing federal restrictions on Anthropic in a hearing record.

Note: Each row identifies an example from a different hearing. Hearing means a spoken remark. Written question means a submission for the record. Other senators may also have raised the subject at that hearing.

- Rows: 6
- CSV: [pentagon-dispute-hearings.csv](pentagon-dispute-hearings.csv)
- Key: `hearing_key`
- Shown on the site at: `#/analysis/pentagon-dispute-hearings`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| bioguide | members | bioguide | 6 | 0 |
| member_key | members | member_key | 6 | 0 |
| site_hearings_key | hearings | key | 6 | 0 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| hearing_key | id | Stable key assigned in date order. Gaps preserve the keys of the original selection. |
| date | date | The hearing's date, as the official record gives it. |
| chamber | string | Chamber of Congress that held the hearing. |
| committee | string | The full committee, as the official record names it. |
| subcommittee | string | The subcommittee where the record names one. Otherwise empty. |
| title | string | The hearing's title as the official record prints it (Senate transcripts' capitals set in title case where the site's hearings table already holds the row). |
| site_hearings_key | id | Foreign key in the hearing index, hearings.key. |
| official_record | string | Official source of the selected example and of the date, committee and hearing title. |
| record_url | url | That record's public address. |
| member | string | Senator whose words were selected. |
| member_key | id | Key for the senator in members.member_key. |
| words | string | An excerpt of up to 25 words from the selected remark or written question. |
| words_where | string | Form of this example. Hearing means spoken and Written question means submitted for the record. |
| words_source | string | statements:<statement_id>, or the official transcript's printed page. |
| bioguide | id | Congressional Bioguide ID of the senator. |

## Rows

All 6 rows.

| hearing_key | date | chamber | committee | subcommittee | title | site_hearings_key | official_record | record_url | member | member_key | words | words_where | words_source | bioguide |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| PD1 | 2026-03-03 | Senate | Committee on Commerce, Science, and Transportation | Subcommittee on Science, Manufacturing, and Competitiveness | Less Hype, More Help: AI that Improves Safety, Productivity, and Care | HR17 | GPO hearing text, S. Hrg. 119-505 | https://www.govinfo.gov/content/pkg/CHRG-119shrg64384/html/CHRG-119shrg64384.htm | Tammy Baldwin | baldwin | The Trump administration then labeled Anthropic as a security risk, and Secretary Hegseth has taken the unprecedented step to blacklist the company. | Hearing | statements:MS9415 | B001230 |
| PD3 | 2026-03-05 | Senate | Committee on Commerce, Science, and Transportation |  | Nomination to the National Aeronautics and Space Administration and the National Institute of Standards and Technology | HR34 | GPO hearing text, S. Hrg. 119-525 | https://www.govinfo.gov/content/pkg/CHRG-119shrg64619/html/CHRG-119shrg64619.htm | Ben Ray Luján | lujan | The Department of Defense recently declined to proceed with a leading AI developer, Anthropic, after the company raised reasonable concerns | Written question | statements:MS9439 | L000570 |
| PD6 | 2026-04-28 | Senate | Committee on Armed Services |  | To Receive Testimony on the Posture of United States Special Operations Command and United States Cyber Command in Review of the Defense Authorization Request for Fiscal Year 2027 and the Future Years Defense Program | HR37 | Committee's posted transcript | https://www.armed-services.senate.gov/imo/media/doc/full_transcript-04-28-2026.pdf | Elissa Slotkin | slotkin | the Pentagon has had a very public fight with Anthropic. | Hearing | transcript p. 80 | S001208 |
| PD7 | 2026-04-30 | Senate | Committee on Armed Services |  | To Receive Testimony on the Department of Defense Budget Request for Fiscal Year 2027 and the Future Years Defense Program | HR20 | Committee's posted transcript | https://www.armed-services.senate.gov/imo/media/doc/04-30-2026_transcript-full.pdf | Jacky Rosen | rosen | In February, on the eve of Operation Epic Fury, you publicly designated Anthropic as a supply chain risk. | Hearing | statements:MS9414 | R000608 |
| PD8 | 2026-05-13 | Senate | Committee on Armed Services |  | To Receive Testimony on the Department of Energy and National Nuclear Security Administration Atomic Energy Defense Activities in Review of the Defense Authorization Request for Fiscal Year 2027 and the Future Years Nuclear Security Program | HR21 | Committee's posted transcript | https://www.armed-services.senate.gov/imo/media/doc/05-13-2026_full-transcript.pdf | Kirsten E. Gillibrand | gillibrand | how has the decision by the Administration to bar Anthropic impacted CESER’s ability to have access to all the frontier models to do this work? | Hearing | statements:MS9412 | G000555 |
| PD9 | 2026-05-19 | Senate | Committee on Armed Services | Subcommittee on Energy Threats and Capabilities | To Receive Testimony on the Science and Technology Priorities in Review of the Defense Authorization Request for Fiscal Year 2027 and the Future Years Defense Program | HR22 | Committee's posted transcript | https://www.armed-services.senate.gov/imo/media/doc/05-19-2026_sub-transcript.pdf | Mark Kelly | kelly | if Anthropic’s product is genuinely what Section 3252 contemplates, a national security supply chain risk capable of sabotage, subversion, or a mid-fight refusal | Hearing | statements:MS9409 | K000377 |
