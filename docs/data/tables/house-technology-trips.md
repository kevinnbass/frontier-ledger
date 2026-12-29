# House trips paid by technology sponsors

Table `house-technology-trips` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One trip of a House member or staff member since 2023 that a technology sponsor paid for.

Note: House rules permit qualifying travel with prior ethics approval and other conditions. Costs were read for all members and for 60 staff trips drawn at random, so never add them up as the cost of all trips. Senate trips are not here.

- Rows: 541
- CSV: [house-technology-trips.csv](house-technology-trips.csv)
- Key: `form_id`
- Shown on the site at: `#/analysis/technology-paid-trips`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| sponsor | house-trip-sponsors | sponsor | 541 | 0 |
| bioguide | members | bioguide | 23 | 0 |
| form_url | funded-travel | form_url | 28 | 513 |
| office_bioguide | members | bioguide | 489 | 52 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| form_id | id | Number of the travel form at the Clerk of the House. Of several reports of one trip, the last. |
| traveler | string | Name in the index, corrected from the form where identified. |
| traveler_role | string | Member or staff from the folder unless corrected from a form. |
| office | string | Member’s office, corrected from the form where identified. For committees the member signed for the committee. |
| state | string | Postal code of that member’s state. |
| district | string | House district of that member. |
| bioguide | id | Biographical Directory ID of a member who traveled. Blank for staff. |
| sponsor | string | Sponsor or program grouping used here. A trip may have several sponsors. |
| sponsor_kind | string | Company, trade group, policy group, foundation or university program. |
| sponsor_as_listed | string | Sponsor as the Clerk’s file of Dec. 23, 2026 prints it. |
| program | string | What the trip was, in this site’s words, from the forms and agendas read. For Stanford and MIT each program was read or matched by its days. |
| place | string | Place as the Clerk’s file prints it. |
| start | date | First day in the Clerk’s index. |
| end | date | Last day in the Clerk’s index. |
| days | number | Inclusive days, including personal time. Five durations use the traveler’s return date instead of the index. |
| reports | number | Reports filed for this trip, amendments included. |
| cost_read | string | yes when this site read the costs in the form: every trip of a member and 60 staff trips drawn at random. |
| transport_usd | usd | Transport the sponsor paid for the traveler. Blank when the form was not read or leaves it blank. |
| lodging_usd | usd | Lodging the sponsor paid for the traveler. |
| meals_usd | usd | Meals the sponsor paid for the traveler. |
| other_usd | usd | Other expenses. Blank if omitted or given only for a group. Explicit N/A counts as zero. |
| traveler_usd | usd | The four parts added. Blank when one is blank. |
| family_usd | usd | What the sponsor paid for a family member who came along. |
| cost_note | string | What the form leaves open about the costs. |
| funder_named | string | Funder covered by this site that the form names. Read in the forms opened and in the Clerk’s sponsor line. |
| funder_words | string | Words of the form or of the Clerk’s file that name the funder. |
| on_travel_page | string | yes when the trip is also in the table funded-travel. |
| form_text | string | How the form was searched for names. text: every page with a text layer was searched by computer. text, some pages by eye: the same, and pages whose text layer cannot be read were read by eye. mostly pictures and pictures: more than half of the pages, or nearly all, hold no text. Pages that are pictures were not searched in any of these forms. read by eye: the forms of members, every page. |
| form_url | url | The travel form at the Clerk of the House. |
| office_bioguide | id | Congressional Bioguide ID of the member whose office it is, for trips of members and of staff. Blank if not on the roster. |

## Rows

First 20 of 541 rows. The whole table is the CSV.

| form_id | traveler | traveler_role | office | state | district | bioguide | sponsor | sponsor_kind | sponsor_as_listed | program | place | start | end | days | reports | cost_read | transport_usd | lodging_usd | meals_usd | other_usd | traveler_usd | family_usd | cost_note | funder_named | funder_words | on_travel_page | form_text | form_url | office_bioguide |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 500031267 | Darrell Issa | member | Darrell Issa | CA | 48 | I000056 | Aspen Institute and Center for Responsible Innovation | Policy group | Aspen Institute, Inc., and Center for Responsible Innovation | Conference on AI | Spain | 2025-05-27 | 2025-06-02 | 7 | 1 | yes | 5707.00 | 1440.00 | 494.00 | 287.00 | 7928.00 | 6214.00 |  |  |  | yes | read by eye | https://disclosures-clerk.house.gov/gtimages/MT/2025/500031267.pdf | I000056 |
| 500031254 | Adam Smith | member | Adam Smith | WA | 09 | S000510 | Aspen Institute and Center for Responsible Innovation | Policy group | Aspen Institute, Inc., and Center for Responsible Innovation | Conference on AI | Spain | 2025-05-26 | 2025-05-31 | 6 | 1 | yes | 7073.00 | 1440.00 | 494.00 | 287.00 | 9294.00 | 7580.00 |  |  |  | yes | read by eye | https://disclosures-clerk.house.gov/gtimages/MT/2025/500031254.pdf | S000510 |
| 500031266 | Dan Crenshaw | member | Daniel Crenshaw | TX | 02 | C001120 | Aspen Institute and Center for Responsible Innovation | Policy group | Aspen Institute, Inc., and Center for Responsible Innovation | Conference on AI | Spain | 2025-05-26 | 2025-06-02 | 8 | 1 | yes | 10602.00 | 1440.00 | 494.00 | 287.00 | 12823.00 | 11281.00 |  |  |  | yes | read by eye | https://disclosures-clerk.house.gov/gtimages/MT/2025/500031266.pdf | C001120 |
| 500031248 | Diana DeGette | member | Diana DeGette | CO | 01 | D000197 | Aspen Institute and Center for Responsible Innovation | Policy group | Aspen Institute, Inc., and Center for Responsible Innovation | Conference on AI | Spain | 2025-05-26 | 2025-05-31 | 6 | 1 | yes | 7329.00 | 1440.00 | 494.00 | 287.00 | 9550.00 | 7973.00 |  |  |  | yes | read by eye | https://disclosures-clerk.house.gov/gtimages/MT/2025/500031248.pdf | D000197 |
| 500031241 | James Baird | member | James Baird | IN | 04 | B001307 | Aspen Institute and Center for Responsible Innovation | Policy group | Aspen Institute, Inc., and Center for Responsible Innovation | Conference on AI | Spain | 2025-05-26 | 2025-05-31 | 6 | 1 | yes | 7662.00 | 1440.00 | 494.00 | 287.00 | 9883.00 | 8306.00 |  |  |  | yes | read by eye | https://disclosures-clerk.house.gov/gtimages/MT/2025/500031241.pdf | B001307 |
| 500031270 | James P. McGovern | member | James McGovern | MA | 02 | M000312 | Aspen Institute and Center for Responsible Innovation | Policy group | Aspen Institute, Inc., and Center for Responsible Innovation | Conference on AI | Spain | 2025-05-26 | 2025-05-31 | 6 | 1 | yes | 6825.00 | 1440.00 | 494.00 | 287.00 | 9046.00 | 7585.00 |  |  |  | yes | read by eye | https://disclosures-clerk.house.gov/gtimages/MT/2025/500031270.pdf | M000312 |
| 500031247 | Jay Obernolte | member | Jay Obernolte | CA | 23 | O000019 | Aspen Institute and Center for Responsible Innovation | Policy group | Aspen Institute, Inc., and Center for Responsible Innovation | Conference on AI | Spain | 2025-05-26 | 2025-05-31 | 6 | 1 | yes | 7591.00 | 1440.00 | 494.00 | 287.00 | 9812.00 | 8098.00 |  |  |  | yes | read by eye | https://disclosures-clerk.house.gov/gtimages/MT/2025/500031247.pdf | O000019 |
| 500031242 | John Joyce | member | John Joyce | PA | 13 | J000302 | Aspen Institute and Center for Responsible Innovation | Policy group | Aspen Institute, Inc., and Center for Responsible Innovation | Conference on AI | Spain | 2025-05-26 | 2025-05-31 | 5 | 1 | yes | 5814.00 | 1040.00 | 369.00 | 287.00 | 7510.00 | 0.00 |  |  |  | yes | read by eye | https://disclosures-clerk.house.gov/gtimages/MT/2025/500031242.pdf | J000302 |
| 500031303 | Neal P. Dunn | member | Neal Dunn | FL | 02 | D000628 | Aspen Institute and Center for Responsible Innovation | Policy group | Aspen Institute, Inc., and Center for Responsible Innovation | Conference on AI | Spain | 2025-05-26 | 2025-05-31 | 6 | 1 | yes | 7588.00 | 1440.00 | 494.00 | 287.00 | 9809.00 | 8232.00 |  |  |  | yes | read by eye | https://disclosures-clerk.house.gov/gtimages/MT/2025/500031303.pdf | D000628 |
| 500031283 | Pete Aguilar | member | Peter Aguilar | CA | 33 | A000371 | Aspen Institute and Center for Responsible Innovation | Policy group | Aspen Institute, Inc., and Center for Responsible Innovation | Conference on AI | Spain | 2025-05-26 | 2025-05-31 | 6 | 1 | yes | 7544.00 | 1440.00 | 494.00 | 287.00 | 9765.00 | 8051.00 |  |  |  | yes | read by eye | https://disclosures-clerk.house.gov/gtimages/MT/2025/500031283.pdf | A000371 |
| 500031286 | Rick Larsen | member | Richard Larsen | WA | 02 | L000560 | Aspen Institute and Center for Responsible Innovation | Policy group | Aspen Institute, Inc., and Center for Responsible Innovation | Conference on AI | Spain | 2025-05-26 | 2025-05-31 | 6 | 1 | yes | 6044.00 | 1440.00 | 494.00 | 287.00 | 8265.00 | 6551.00 |  |  |  | yes | read by eye | https://disclosures-clerk.house.gov/gtimages/MT/2025/500031286.pdf | L000560 |
| 500031287 | Sara Jacobs | member | Sara Jacobs | CA | 51 | J000305 | Aspen Institute and Center for Responsible Innovation | Policy group | Aspen Institute, Inc., and Center for Responsible Innovation | Conference on AI | Spain | 2025-05-26 | 2025-05-31 | 6 | 1 | yes | 7052.00 | 1360.00 | 494.00 | 287.00 | 9193.00 | 0.00 |  |  |  | yes | read by eye | https://disclosures-clerk.house.gov/gtimages/MT/2025/500031287.pdf | J000305 |
| 500031258 | Andy Harris | member | Andy Harris | MD | 01 | H001052 | Aspen Institute and Center for Responsible Innovation | Policy group | Aspen Institute, Inc., and Center for Responsible Innovation | Conference on AI | Spain | 2025-05-25 | 2025-05-31 | 7 | 1 | yes | 6396.00 | 1440.00 | 494.00 | 287.00 | 8617.00 | 10735.00 |  |  |  | yes | read by eye | https://disclosures-clerk.house.gov/gtimages/MT/2025/500031258.pdf | H001052 |
| 500031274 | Kim Schrier | member | Kim Schrier | WA | 08 | S001216 | Aspen Institute and Center for Responsible Innovation | Policy group | Aspen Institute, Inc., and Center for Responsible Innovation | Conference on AI | Spain | 2025-05-25 | 2025-06-02 | 9 | 1 | yes | 5681.00 | 1440.00 | 494.00 | 287.00 | 7902.00 | 6188.00 |  |  |  | yes | read by eye | https://disclosures-clerk.house.gov/gtimages/MT/2025/500031274.pdf | S001216 |
| 500031257 | Ami Bera | member | Ami Bera | CA | 06 | B001287 | Aspen Institute and Center for Responsible Innovation | Policy group | Aspen Institute, Inc., and Center for Responsible Innovation | Conference on AI | Spain | 2025-05-24 | 2025-05-31 | 8 | 1 | yes | 7212.00 | 1440.00 | 494.00 | 287.00 | 9433.00 | 7594.00 |  |  |  | yes | read by eye | https://disclosures-clerk.house.gov/gtimages/MT/2025/500031257.pdf | B001287 |
| 500031239 | Darin LaHood | member | Darin Lahood | IL | 16 | L000585 | Aspen Institute and Center for Responsible Innovation | Policy group | Aspen Institute, Inc., and Center for Responsible Innovation | Conference on AI | Spain | 2025-05-24 | 2025-05-31 | 8 | 1 | yes | 6767.00 | 1440.00 | 494.00 | 287.00 | 8988.00 | 7274.00 |  |  |  | yes | read by eye | https://disclosures-clerk.house.gov/gtimages/MT/2025/500031239.pdf | L000585 |
| 500031259 | Bill Foster | member | Bill Foster | IL | 11 | F000454 | Aspen Institute and Center for Responsible Innovation | Policy group | Aspen Institute, Inc., and Center for Responsible Innovation | Conference on AI | Spain | 2025-05-23 | 2025-05-31 | 9 | 1 | yes | 6716.00 | 1440.00 | 494.00 | 287.00 | 8937.00 | 7223.00 |  |  |  | yes | read by eye | https://disclosures-clerk.house.gov/gtimages/MT/2025/500031259.pdf | F000454 |
| 500031390 | Pete Sessions | member | Pete Sessions | TX | 17 | S000250 | Aspen Institute and Center for Responsible Innovation | Policy group | Aspen Institute, Inc., and Center for Responsible Innovation | Conference on AI | Spain | 2025-05-23 | 2025-05-31 | 9 | 1 | yes | 5511.00 | 1440.00 | 494.00 | 287.00 | 7732.00 | 6078.00 |  |  |  | yes | read by eye | https://disclosures-clerk.house.gov/gtimages/MT/2025/500031390.pdf | S000250 |
| 500031250 | Ted Lieu | member | Ted Lieu | CA | 36 | L000582 | Aspen Institute and Center for Responsible Innovation | Policy group | Aspen Institute, Inc., and Center for Responsible Innovation | Conference on AI | Spain | 2025-05-23 | 2025-05-31 | 9 | 1 | yes | 7320.00 | 1440.00 | 494.00 | 287.00 | 9541.00 | 7827.00 |  |  |  | yes | read by eye | https://disclosures-clerk.house.gov/gtimages/ST/2025/500031250.pdf | L000582 |
| 500029649 | Ron Estes | member | Ron Estes | KS | 04 | E000298 | Information Technology and Innovation Foundation | Policy group | Information Technology and Innovation Foundation | Policy conference | Miami, FL | 2025-02-14 | 2025-02-16 | 3 | 1 | yes | 657.00 | 1250.00 | 500.00 | 0.00 | 2407.00 | 0.00 |  |  |  | no | read by eye | https://disclosures-clerk.house.gov/gtimages/MT/2025/500029649.pdf | E000298 |
