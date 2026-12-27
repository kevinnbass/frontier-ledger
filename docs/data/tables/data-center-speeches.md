# Speeches in Congress on data centers

Table `data-center-speeches` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One speech or statement by a member of Congress that speaks of data centers.

Note: Extensions of Remarks are in the table and not in the floor counts. To speak of data centers is not to take a side. The topics are this site’s reading. Read to December 21, 2026.

- Rows: 234
- CSV: [data-center-speeches.csv](data-center-speeches.csv)
- Key: `speech_id`
- Shown on the site at: `#/analysis/data-centers-in-congress-speeches`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| bioguide | members | bioguide | 228 | 6 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| speech_id | id | Item of the Congressional Record and the member’s Bioguide ID. One speech is all the words of one member in one item of one day, at least 100 words. |
| date | date | Day of the Record. Read to December 21, 2026. |
| date_label | string | That day in words. |
| section | string | House floor, Senate floor or Extensions of Remarks, where House members hand in statements. |
| bioguide | id | Congressional Bioguide ID of the member. |
| member_key | id | Member key used in this site’s addresses. Blank for people not on the roster. |
| member | string | Member who spoke or handed in the statement. |
| party | string | Party in the official list of speakers of that day. |
| state | string | State in that list. |
| seat | string | Party and state. |
| mentions | integer | Times the member’s own words say data center or datacenter, one or many. Letters, articles and bill texts set in small type are left out. |
| topics | string | What the paragraphs with the words speak of, with a semicolon between topics. Whether a pause or a ban is a topic was read in the whole speech. This site’s reading. Two AI models gave the same answer for 131 of 143 speeches. |
| pause | string | Where a pause or a ban on building is a topic: whether the member asks for one, speaks against one or only speaks of one. Blank for the others. |
| most_in_group | string | yes for the speech that says the words most often among House Democrats, House Republicans, Senate Democrats, Senate Republicans and independents. |
| quote | string | The first sentence with the words, as the Record prints it, at most 45 words. For the five speeches marked yes in most_in_group this site chose the sentence. |
| item_title | string | Title the Government Publishing Office gives the item. It can be the title of the speech before. |
| page | string | Page of the Record where the paragraph with the quoted sentence begins. H is the House, S the Senate, E the Extensions. |
| url | url | Address of the item at the Government Publishing Office. |

## Rows

First 20 of 234 rows. The whole table is the CSV.

| speech_id | date | date_label | section | bioguide | member_key | member | party | state | seat | mentions | topics | pause | most_in_group | quote | item_title | page | url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| CREC-2023-09-26-pt1-PgH4475-B001295 | 2023-09-26 | Sept. 26, 2023 | House floor | B001295 | bost | Mike Bost | R | IL | R-IL | 1 | none of these |  |  | “Essential IT functions, network data centers, cybersecurity operations, are still all going to be done with VA.” | EXTENDING AND MODIFYING CERTAIN AUTHORITIES AND REQUIREMENTS RELATING TO THE DEPARTMENT OF VETERANS AFFAIRS | H4478 | https://www.govinfo.gov/content/pkg/CREC-2023-09-26/html/CREC-2023-09-26-pt1-PgH4475.htm |
| CREC-2024-02-13-pt1-PgH558-G000583 | 2024-02-13 | Feb. 13, 2024 | House floor | G000583 | gottheimer | Josh Gottheimer | D | NJ | D-NJ | 1 | none of these |  |  | “... United Nations and UNRWA, in particular, and what has come out even in the last days about UNRWA— which is, again, part of the United Nations playing host to a Hamas data center—we know that a significant number of Hamas fighters are employees at UNWRA.” | IGO ANTI-BOYCOTT ACT | H560 | https://www.govinfo.gov/content/pkg/CREC-2024-02-13/html/CREC-2024-02-13-pt1-PgH558.htm |
| CREC-2024-03-20-pt1-PgH1239-4-P000608 | 2024-03-20 | March 20, 2024 | House floor | P000608 | peters | Scott H. Peters | D | CA | D-CA | 1 | power demand or supply only |  |  | “We are facing extraordinary growth in energy demand from electric vehicles, AI, data centers, and the reshoring of domestic manufacturing, again thanks to the efforts and leadership of President Biden and his administration.” | LOOKING BEYOND OIL AND GAS | H1239 | https://www.govinfo.gov/content/pkg/CREC-2024-03-20/html/CREC-2024-03-20-pt1-PgH1239-4.htm |
| CREC-2024-03-21-pt1-PgE275-4-M001204 | 2024-03-21 | March 21, 2024 | Extensions of Remarks | M001204 | meuser | Daniel Meuser | R | PA | R-PA | 1 | none of these |  |  | “Fifty percent of the world’s energy storage capacity is reliant on lead batteries, which are a particularly vital part of virtually every industry sector, including transportation, traditional vehicles, electric vehicles, autonomous vehicles emergency and remote power, data centers, telecommunications, and renewable energy storage.” | HONORING THE 100TH ANNIVERSARY OF BATTERY COUNCIL INTERNATIONAL | E276 | https://www.govinfo.gov/content/pkg/CREC-2024-03-21/html/CREC-2024-03-21-pt1-PgE275-4.htm |
| CREC-2024-04-17-pt1-PgS2799-W000805 | 2024-04-17 | April 17, 2024 | Senate floor | W000805 | warner | Mark R. Warner | D | VA | D-VA | 3 | none of these |  |  | “Again, I could get into the complexities of how there are some data centers, as has been reported in the press, that at certain times activity will take place in the data center that don’t fall into the old definition of 2008.” | REFORMING INTELLIGENCE AND SECURING AMERICA ACT--MOTION TO PROCEED-- Continued | S2802 | https://www.govinfo.gov/content/pkg/CREC-2024-04-17/html/CREC-2024-04-17-pt1-PgS2799.htm |
| CREC-2024-04-18-pt1-PgS2833-7-W000805 | 2024-04-18 | April 18, 2024 | Senate floor | W000805 | warner | Mark R. Warner | D | VA | D-VA | 2 | none of these |  |  | “Well, one of these communication providers—remember I talked about clouds, data centers, how these networks come together and how network traffic is intertangled at these data centers?” | LEGISLATIVE SESSION | S2836 | https://www.govinfo.gov/content/pkg/CREC-2024-04-18/html/CREC-2024-04-18-pt1-PgS2833-7.htm |
| CREC-2024-04-18-pt1-PgS2846-L000577 | 2024-04-18 | April 18, 2024 | Senate floor | L000577 | lee-ut | Mike Lee | R | UT | R-UT | 1 | none of these |  |  | “Apparently, this provision is the result of the intelligence community’s ire at being told by the Feds that data centers for cloud computing do not have to comply with FISA-compelled disclosures.” | REFORMING INTELLIGENCE AND SECURING AMERICA ACT--MOTION TO PROCEED-- Continued | S2864 | https://www.govinfo.gov/content/pkg/CREC-2024-04-18/html/CREC-2024-04-18-pt1-PgS2846.htm |
| CREC-2024-04-19-pt1-PgS2907-7-L000577 | 2024-04-19 | April 19, 2024 | Senate floor | L000577 | lee-ut | Mike Lee | R | UT | R-UT | 1 | none of these |  |  | “... this provision is a result of the intelligence community’s ire at being told by the Foreign Intelligence Surveillance Act Court, or the FISC as it is sometimes described, that data centers or cloud computing do not, under existing law, have to comply with FISA-compelled disclosures.” | LEGISLATIVE SESSION | S2918 | https://www.govinfo.gov/content/pkg/CREC-2024-04-19/html/CREC-2024-04-19-pt1-PgS2907-7.htm |
| CREC-2024-04-19-pt1-PgS2921-W000805 | 2024-04-19 | April 19, 2024 | Senate floor | W000805 | warner | Mark R. Warner | D | VA | D-VA | 1 | none of these |  |  | “Things like cloud and data centers didn’t exist.” | REFORMING INTELLIGENCE AND SECURING AMERICA ACT | S2923 | https://www.govinfo.gov/content/pkg/CREC-2024-04-19/html/CREC-2024-04-19-pt1-PgS2921.htm |
| CREC-2024-04-19-pt1-PgS2929-4-V000128 | 2024-04-19 | April 19, 2024 | Senate floor | V000128 | vanhollen | Chris Van Hollen | D | MD | D-MD | 2 | none of these |  |  | “I understand that this provision was added after the Foreign Intelligence Surveillance Court—FISC—ruled that the government could not use section 702 to compel a data center’s compliance with an order to produce communications.” | FISA | S2930 | https://www.govinfo.gov/content/pkg/CREC-2024-04-19/html/CREC-2024-04-19-pt1-PgS2929-4.htm |
| CREC-2024-05-01-pt1-PgE420-F000246 | 2024-05-01 | May 1, 2024 | Extensions of Remarks | F000246 | fallon | Pat Fallon | R | TX | R-TX | 1 | none of these |  |  | “Peinado Construction specializes in industrial, data center, and office construction projects to deliver stellar results for clients.” | RECOGNIZING CONGRESSIONAL PATRIOT AWARD RECIPIENT TEDDY PEINADO | E420 | https://www.govinfo.gov/content/pkg/CREC-2024-05-01/html/CREC-2024-05-01-pt1-PgE420.htm |
| CREC-2024-05-01-pt1-PgE427-F000246 | 2024-05-01 | May 1, 2024 | Extensions of Remarks | F000246 | fallon | Pat Fallon | R | TX | R-TX | 1 | none of these |  |  | “Currently, Thomas is working on a billion-dollar project to construct a data center.” | RECOGNIZING CONGRESSIONAL PATRIOT AWARD RECIPIENT THOMAS LEISER | E427 | https://www.govinfo.gov/content/pkg/CREC-2024-05-01/html/CREC-2024-05-01-pt1-PgE427.htm |
| CREC-2024-06-12-pt1-PgS4038-H001061 | 2024-06-12 | June 12, 2024 | Senate floor | H001061 | hoeven | John Hoeven | R | ND | R-ND | 1 | power demand or supply only |  |  | “Much of the demand is coming from things like data centers, for example, that support cloud computing and artificial intelligence.” | Energy Regulation (Executive Calendar) | S4038 | https://www.govinfo.gov/content/pkg/CREC-2024-06-12/html/CREC-2024-06-12-pt1-PgS4038.htm |
| CREC-2024-08-01-pt1-PgS5723-T000250 | 2024-08-01 | Aug. 1, 2024 | Senate floor | T000250 | thune | John Thune | R | SD | R-SD | 1 | power demand or supply only |  |  | “... is running out of power,” noted “Vast swaths of the United States are at risk of running short of power as electricity-hungry data centers and clean-technology factors proliferate around the country, leaving utilities and regulators grasping for credible plans to expand the nation’s creaking power ...” | LEGISLATIVE SESSION | S5723 | https://www.govinfo.gov/content/pkg/CREC-2024-08-01/html/CREC-2024-08-01-pt1-PgS5723.htm |
| CREC-2024-09-09-pt1-PgH5086-R000600 | 2024-09-09 | Sept. 9, 2024 | House floor | R000600 |  | Aumua Amata Coleman Radewagen | R | AS | R-AS | 1 | China |  |  | “This bill requires the Secretary of State to develop a strategy to promote secure telecommunication infrastructure globally, including mobile networks, data centers, and 6G and beyond.” | SECURING GLOBAL TELECOMMUNICATIONS ACT | H5087 | https://www.govinfo.gov/content/pkg/CREC-2024-09-09/html/CREC-2024-09-09-pt1-PgH5086.htm |
| CREC-2024-09-19-pt1-PgS6319-5-L000575 | 2024-09-19 | Sept. 19, 2024 | Senate floor | L000575 | lankford | James Lankford | R | OK | R-OK | 1 | power demand or supply only |  |  | “We just need energy, period, because our electric grid is being strained across the entire country because we have more data centers, because we have AI coming on board, which uses a tremendous amount of electricity.” | GOVERNMENT FUNDING | S6320 | https://www.govinfo.gov/content/pkg/CREC-2024-09-19/html/CREC-2024-09-19-pt1-PgS6319-5.htm |
| CREC-2024-09-24-pt1-PgH5722-O000086 | 2024-09-24 | Sept. 24, 2024 | House floor | O000086 | owens | Burgess Owens | R | UT | R-UT | 1 | none of these |  |  | “The existing road is vital, serving as the only public access to the headquarters of the Utah National Guard complex and providing essential access to the National Security Agency’s datacenter.” | MOUNTAIN VIEW CORRIDOR COMPLETION ACT | H5723 | https://www.govinfo.gov/content/pkg/CREC-2024-09-24/html/CREC-2024-09-24-pt1-PgH5722.htm |
| CREC-2024-12-05-pt1-PgS6832-V000128 | 2024-12-05 | Dec. 5, 2024 | Senate floor | V000128 | vanhollen | Chris Van Hollen | D | MD | D-MD | 1 | none of these |  |  | “Major American companies, like Microsoft, are talking about collaborating on building data centers for advanced AI in the UAE with companies like G42.” | CLOTURE MOTION | S6838 | https://www.govinfo.gov/content/pkg/CREC-2024-12-05/html/CREC-2024-12-05-pt1-PgS6832.htm |
| CREC-2024-12-11-pt1-PgS6947-3-B001310 | 2024-12-11 | Dec. 11, 2024 | Senate floor | B001310 |  | Mike Braun | R | IN | R-IN | 1 | power demand or supply only |  |  | “And now, in Indiana, one of the best places to have a business, all the data centers want to come there.” | Farewell to the Senate (Executive Calendar) | S6947 | https://www.govinfo.gov/content/pkg/CREC-2024-12-11/html/CREC-2024-12-11-pt1-PgS6947-3.htm |
| CREC-2025-01-06-pt1-PgE4-2-C001078 | 2025-01-06 | Jan. 6, 2025 | Extensions of Remarks | C001078 |  | Gerald E. Connolly | D | VA | D-VA | 1 | none of these |  |  | “IT-ISAC has SIGs for issues such as data centers, the semiconductor industry, the election industry, insider threats, and more.” | RECOGNIZING THE 25TH ANNIVERSARY OF THE INFORMATION TECHNOLOGY- INFORMATION SHARING AND ANALYSIS CENTER (IT-ISAC) | E4 | https://www.govinfo.gov/content/pkg/CREC-2025-01-06/html/CREC-2025-01-06-pt1-PgE4-2.htm |
