# Amendments to the defense bill that name AI, by member

Table `defense-bill-ai-amendments-by-sponsor` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One amendment that names AI, offered to a yearly defense bill, and one member who filed or joined it.

Note: about_ai=Yes is the count on the member’s page: the others name AI in passing. House amendments come from the Rules Committee, Senate ones from the Congressional Record. A House name is matched by last name, state and Congress. The linked paper names the first sponsor only; the names of those who joined come from the committee’s list. Amendments filed a second time stay marked in result.

- Rows: 619
- CSV: [defense-bill-ai-amendments-by-sponsor.csv](defense-bill-ai-amendments-by-sponsor.csv)
- Key: `row_id`
- Shown on the site at: `#/analysis/ai-amendments-to-the-defense-bill`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| bioguide | members | bioguide | 545 | 74 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| row_id | id | Amendment and place of the name in its list. |
| amendment | string | Key or number of the amendment in its own table. |
| chamber | string | House or Senate. |
| fiscal_year | year | Fiscal year of the defense bill. |
| filed | date | Day it was filed, for the Senate. Blank for the House. |
| bioguide | id | Congressional Bioguide ID. Blank for people not on the roster. |
| member_key | id | Member key used in this site’s addresses. Blank for people not on the roster. |
| member | string | Name on the roster. Blank for people not on it. |
| printed_name | string | Name as the source prints it. |
| place | string | First for the first name on the amendment, else Joined. |
| about_ai | string | Whether the text is on AI, as sorted in the table of the amendments. |
| idea | string | What the amendment would do, in short. |
| result | string | What became of it. |
| url | url | Text of the amendment. |

## Rows

First 20 of 619 rows. The whole table is the CSV.

| row_id | amendment | chamber | fiscal_year | filed | bioguide | member_key | member | printed_name | place | about_ai | idea | result | url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 2027-114/1 | 114 | House | 2027 |  | B001260 | buchanan | Vern Buchanan | Buchanan (FL) | First | Yes | Report on AI-powered attacks and scams against the military | Allowed | https://amendments-rules.house.gov/amendments/FY27%20NDAA%20AI%20Fraud%20Threat260616143952045.pdf |
| 2027-172/1 | 172 | House | 2027 |  | J000304 | jackson-tx | Ronny Jackson | Jackson (TX) | First | Yes | Guide AI contractors on insiders and spies | Allowed | https://amendments-rules.house.gov/amendments/JACKTX_146_xml260622091211905.pdf |
| 2027-172/2 | 172 | House | 2027 |  | S001183 | schweikert | David Schweikert | Schweikert (AZ) | Joined | Yes | Guide AI contractors on insiders and spies | Allowed | https://amendments-rules.house.gov/amendments/JACKTX_146_xml260622091211905.pdf |
| 2027-172/3 | 172 | House | 2027 |  | W000830 | whitesides | George Whitesides | Whitesides (CA) | Joined | Yes | Guide AI contractors on insiders and spies | Allowed | https://amendments-rules.house.gov/amendments/JACKTX_146_xml260622091211905.pdf |
| 2027-172/4 | 172 | House | 2027 |  | M001233 | messmer | Mark B. Messmer | Messmer (IN) | Joined | Yes | Guide AI contractors on insiders and spies | Allowed | https://amendments-rules.house.gov/amendments/JACKTX_146_xml260622091211905.pdf |
| 2027-215/1 | 215 | House | 2027 |  | D000230 | davis | Donald G. Davis | Davis (NC) | First | Yes | Brief Congress on ways to develop and buy small drone autonomy modules faster | Allowed | https://amendments-rules.house.gov/amendments/DAVINC_087_xml260618120824199.pdf |
| 2027-521/1 | 521 | House | 2027 |  | C001072 | carson | André Carson | Carson (IN) | First | Yes | Publish summaries of AI and autonomous weapons policy reports where practicable | Allowed | https://amendments-rules.house.gov/amendments/CARSIN_087_xml260618134235564.pdf |
| 2027-586/1 | 586 | House | 2027 |  | H001101 | harrigan | Pat Harrigan | Harrigan (NC) | First | Yes | Track China’s AI and prepare for hostile AI | Allowed | https://amendments-rules.house.gov/amendments/HARRIG_082_xml260618121838730.pdf |
| 2027-704/1 | 704 | House | 2027 |  | C001039 | cammack | Kat Cammack | Cammack (FL) | First | Yes | Write a strategy for AI across the Defense Department and its suppliers | Allowed | https://amendments-rules.house.gov/amendments/CAMMAC_101_xml260623092649610.pdf |
| 2027-753/1 | 753 | House | 2027 |  | H001093 | houchin | Erin Houchin | Houchin (IN) | First | Yes | Build trial data centers that keep AI safe from spies | Allowed | https://amendments-rules.house.gov/amendments/HOUCHI_098_xml260618143113054.pdf |
| 2027-753/2 | 753 | House | 2027 |  | G000592 | golden | Jared F. Golden | Golden (ME) | Joined | Yes | Build trial data centers that keep AI safe from spies | Allowed | https://amendments-rules.house.gov/amendments/HOUCHI_098_xml260618143113054.pdf |
| 2027-753/3 | 753 | House | 2027 |  | C001072 | carson | André Carson | Carson (IN) | Joined | Yes | Build trial data centers that keep AI safe from spies | Allowed | https://amendments-rules.house.gov/amendments/HOUCHI_098_xml260618143113054.pdf |
| 2027-753/4 | 753 | House | 2027 |  | S001183 | schweikert | David Schweikert | Schweikert (AZ) | Joined | Yes | Build trial data centers that keep AI safe from spies | Allowed | https://amendments-rules.house.gov/amendments/HOUCHI_098_xml260618143113054.pdf |
| 2027-753/5 | 753 | House | 2027 |  | M001233 | messmer | Mark B. Messmer | Messmer (IN) | Joined | Yes | Build trial data centers that keep AI safe from spies | Allowed | https://amendments-rules.house.gov/amendments/HOUCHI_098_xml260618143113054.pdf |
| 2027-753/6 | 753 | House | 2027 |  | W000830 | whitesides | George Whitesides | Whitesides (CA) | Joined | Yes | Build trial data centers that keep AI safe from spies | Allowed | https://amendments-rules.house.gov/amendments/HOUCHI_098_xml260618143113054.pdf |
| 2027-1254/1 | 1254 | House | 2027 |  | T000467 | thompson-pa | Glenn Thompson | Thompson (PA) | First | Yes | Report on AI-aided cyberattacks on university research centers | Allowed | https://amendments-rules.house.gov/amendments/THOMPA_083_xml260623163752007.pdf |
| 2027-1281/1 | 1281 | House | 2027 |  | S001183 | schweikert | David Schweikert | Schweikert (AZ) | First | Yes | Encourage AI in military audits where practicable | Allowed | https://amendments-rules.house.gov/amendments/SCHWEI_136_xml260624124950617.pdf |
| 2027-98/1 | 98 | House | 2027 |  | F000484 | fine | Randy Fine | Fine (FL) | First | Yes | Promote exports of American AI to allies | Not allowed | https://amendments-rules.house.gov/amendments/FINEFL_123_xml260616124743371.pdf |
| 2027-115/1 | 115 | House | 2027 |  | B001260 | buchanan | Vern Buchanan | Buchanan (FL) | First | Yes | Defend power, water and other civilian systems from AI-aided cyberattacks | Not allowed | https://amendments-rules.house.gov/amendments/FY27%20NDAA%20AI%20Infrastructure%20Cyberattack%20Program260616145340532.pdf |
| 2027-117/1 | 117 | House | 2027 |  | B001322 | baumgartner | Michael Baumgartner | Baumgartner (WA) | First | Yes | Report on how foreign rivals misuse generative AI | Not allowed | https://amendments-rules.house.gov/amendments/BAUMGA_062_xml260616150911571.pdf |
