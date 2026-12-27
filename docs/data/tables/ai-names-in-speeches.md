# AI companies named in Congress

Table `ai-names-in-speeches` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One speech or statement by a member of Congress and one AI company or product it named.

Note: A speech that names several has several lines: count distinct speech_id for speeches. Extensions of Remarks and Senate statements that were handed in and not spoken are in the table and not in the floor counts: see section. To name a company is not to take a side. Read to December 21, 2026.

- Rows: 423
- CSV: [ai-names-in-speeches.csv](ai-names-in-speeches.csv)
- Key: `speech_id`, `name`
- Shown on the site at: `#/analysis/ai-companies-named-in-congress`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| bioguide | members | bioguide | 408 | 15 |
| name | ai-names-in-speeches-totals | name | 423 | 0 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| speech_id | id | Item of the Congressional Record and the member’s Bioguide ID. One speech is all the words of one member in one item of one day. |
| name | string | Company or product the member named. A name counts only where it means the AI company or its product. |
| kind | string | company or product. |
| date | date | Day of the Record. |
| section | string | House floor, Senate floor, Extensions of Remarks, where House members hand in statements, or “Senate, handed in and not spoken”: a statement the Record prints between two bullets, its sign for one that was not spoken on the floor. |
| bioguide | id | Congressional Bioguide ID of the member who spoke. |
| member_key | id | Member key used in this site’s addresses. Blank for people not on the roster. |
| member | string | Member who spoke or handed in the statement. |
| party | string | Party in the official list of speakers of that day. |
| state | string | State in that list. |
| mentions | integer | Times the member’s own words name it in this speech. Letters and articles set in small type are left out. |
| subject | string | What the speech, or its part around the name, was about. This site’s reading, one subject a speech. |
| about | string | The subject in a few words of this site. A claim the member made is not repeated here as a fact. |
| quote | string | For Anthropic, the member’s words as the Record prints them, at most 40 words, in quotation marks. A quotation inside them has single marks. Blank for other names. |
| item_title | string | Title the Government Publishing Office gives the item. |
| page | string | Page of the Record with the first mention, or with the quoted words. H is the House, S the Senate, E the Extensions. |
| url | url | Address of the item at the Government Publishing Office. |

## Rows

First 20 of 423 rows. The whole table is the CSV.

| speech_id | name | kind | date | section | bioguide | member_key | member | party | state | mentions | subject | about | quote | item_title | page | url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| CREC-2023-01-25-pt1-PgH315-4-J000299 | Huawei | company | 2023-01-25 | House floor | J000299 | johnson-la | Mike Johnson | R | LA | 1 | Chinese technology and security | introducing a new member who worked on a case against Huawei |  | INTRODUCING FRESHMAN REPUBLICAN MEMBERS | H319 | https://www.govinfo.gov/content/pkg/CREC-2023-01-25/html/CREC-2023-01-25-pt1-PgH315-4.htm |
| CREC-2023-01-25-pt1-PgS84-2-C001056 | Google | company | 2023-01-25 | Senate floor | C001056 | cornyn | John Cornyn | R | TX | 1 | other | an officer using Google Translate at the border |  | BORDER SECURITY | S85 | https://www.govinfo.gov/content/pkg/CREC-2023-01-25/html/CREC-2023-01-25-pt1-PgS84-2.htm |
| CREC-2023-01-30-pt1-PgE70-3-N000002 | Google | company | 2023-01-30 | Extensions of Remarks | N000002 | nadler | Jerrold Nadler | D | NY | 2 | market power | tribute to an aide who worked on the House inquiry into large tech firms |  | RECOGNIZING SLADE BOND AND HIS SERVICE TO THE HOUSE JUDICIARY COMMITTEE | E70 | https://www.govinfo.gov/content/pkg/CREC-2023-01-30/html/CREC-2023-01-30-pt1-PgE70-3.htm |
| CREC-2023-01-31-pt1-PgH560-B001297 | Meta | company | 2023-01-31 | House floor | B001297 |  | Ken Buck | R | CO | 1 | posts on platforms | officials and what platforms let users post |  | THREATS FACING CONSERVATIVE SPEECH | H564 | https://www.govinfo.gov/content/pkg/CREC-2023-01-31/html/CREC-2023-01-31-pt1-PgH560.htm |
| CREC-2023-01-31-pt1-PgH560-G000578 | Google | company | 2023-01-31 | House floor | G000578 |  | Matt Gaetz | R | FL | 2 | posts on platforms | a news site and its ads |  | THREATS FACING CONSERVATIVE SPEECH | H564 | https://www.govinfo.gov/content/pkg/CREC-2023-01-31/html/CREC-2023-01-31-pt1-PgH560.htm |
| CREC-2023-01-31-pt1-PgH560-H001096 | Google | company | 2023-01-31 | House floor | H001096 | hageman | Harriet M. Hageman | R | WY | 1 | posts on platforms | which users platforms remove |  | THREATS FACING CONSERVATIVE SPEECH | H564 | https://www.govinfo.gov/content/pkg/CREC-2023-01-31/html/CREC-2023-01-31-pt1-PgH560.htm |
| CREC-2023-02-15-pt1-PgS414-B001261 | Huawei | company | 2023-02-15 | Senate floor | B001261 | barrasso | John Barrasso | R | WY | 2 | Chinese technology and security | a nominee’s former work for Huawei |  | China (Executive Calendar) | S415 | https://www.govinfo.gov/content/pkg/CREC-2023-02-15/html/CREC-2023-02-15-pt1-PgS414.htm |
| CREC-2023-03-08-pt1-PgH1161-4-M001184 | Google | company | 2023-03-08 | House floor | M001184 | massie | Thomas Massie | R | KY | 1 | posts on platforms | searches on the origin of COVID |  | PROVIDING FOR CONSIDERATION OF H.R. 140, PROTECTING SPEECH FROM GOVERNMENT INTERFERENCE ACT; PROVIDING FOR CONSIDERATION OF H.J. RES. | H1168 | https://www.govinfo.gov/content/pkg/CREC-2023-03-08/html/CREC-2023-03-08-pt1-PgH1161-4.htm |
| CREC-2023-03-14-pt1-PgE219-3-S001200 | Microsoft | company | 2023-03-14 | Extensions of Remarks | S001200 | soto | Darren Soto | D | FL | 1 | other | tribute to an artist who once worked there |  | HONORING JENNY MOHESS AS A DISTINGUISHED LEADER IN CENTRAL FLORIDA FOR WOMEN'S HISTORY MONTH | E219 | https://www.govinfo.gov/content/pkg/CREC-2023-03-14/html/CREC-2023-03-14-pt1-PgE219-3.htm |
| CREC-2023-03-22-pt1-PgS885-T000250 | Huawei | company | 2023-03-22 | Senate floor | T000250 | thune | John Thune | R | SD | 2 | Chinese technology and security | TikTok and Chinese network equipment |  | RESTRICT Act (Executive Session) | S885 | https://www.govinfo.gov/content/pkg/CREC-2023-03-22/html/CREC-2023-03-22-pt1-PgS885.htm |
| CREC-2023-03-22-pt1-PgS887-2-M000133 | Google | company | 2023-03-22 | Senate floor | M000133 | markey | Edward J. Markey | D | MA | 2 | children online and chatbots | children’s privacy on video platforms |  | LEGISLATIVE SESSION | S887 | https://www.govinfo.gov/content/pkg/CREC-2023-03-22/html/CREC-2023-03-22-pt1-PgS887-2.htm |
| CREC-2023-03-28-pt1-PgS994-C000880 | Microsoft | company | 2023-03-28 | Senate floor | C000880 | crapo | Mike Crapo | R | ID | 1 | other | tribute to an aide |  | TRIBUTE TO JEFF WRASE | S995 | https://www.govinfo.gov/content/pkg/CREC-2023-03-28/html/CREC-2023-03-28-pt1-PgS994.htm |
| CREC-2023-03-29-pt1-PgS1028-P000603 | Google | company | 2023-03-29 | Senate floor | P000603 | paul | Rand Paul | R | KY | 1 | privacy and surveillance | data that tech firms hand to the government |  | RELATING TO A NATIONAL EMERGENCY DECLARED BY THE PRESIDENT ON MARCH 13, 2020 | S1034 | https://www.govinfo.gov/content/pkg/CREC-2023-03-29/html/CREC-2023-03-29-pt1-PgS1028.htm |
| CREC-2023-03-29-pt1-PgS1028-P000603 | Microsoft | company | 2023-03-29 | Senate floor | P000603 | paul | Rand Paul | R | KY | 1 | privacy and surveillance | data that tech firms hand to the government |  | RELATING TO A NATIONAL EMERGENCY DECLARED BY THE PRESIDENT ON MARCH 13, 2020 | S1034 | https://www.govinfo.gov/content/pkg/CREC-2023-03-29/html/CREC-2023-03-29-pt1-PgS1028.htm |
| CREC-2023-04-17-pt1-PgH1733-M001137 | Huawei | company | 2023-04-17 | House floor | M001137 | meeks | Gregory W. Meeks | D | NY | 1 | Chinese technology and security | Chinese telecom equipment at embassies |  | COUNTERING UNTRUSTED TELECOMMUNICATIONS ABROAD ACT | H1734 | https://www.govinfo.gov/content/pkg/CREC-2023-04-17/html/CREC-2023-04-17-pt1-PgH1733.htm |
| CREC-2023-04-17-pt1-PgH1733-M001199 | Huawei | company | 2023-04-17 | House floor | M001199 | mast | Brian J. Mast | R | FL | 4 | Chinese technology and security | Chinese telecom equipment abroad |  | COUNTERING UNTRUSTED TELECOMMUNICATIONS ABROAD ACT | H1734 | https://www.govinfo.gov/content/pkg/CREC-2023-04-17/html/CREC-2023-04-17-pt1-PgH1733.htm |
| CREC-2023-04-19-pt1-PgS1219-7-K000367 | Google | company | 2023-04-19 | Senate floor | K000367 | klobuchar | Amy Klobuchar | D | MN | 1 | market power | large platforms and small newspapers |  | LEGISLATIVE SESSION | S1224 | https://www.govinfo.gov/content/pkg/CREC-2023-04-19/html/CREC-2023-04-19-pt1-PgS1219-7.htm |
| CREC-2023-04-19-pt1-PgS1219-7-T000250 | Huawei | company | 2023-04-19 | Senate floor | T000250 | thune | John Thune | R | SD | 3 | Chinese technology and security | TikTok and Chinese network equipment |  | LEGISLATIVE SESSION | S1224 | https://www.govinfo.gov/content/pkg/CREC-2023-04-19/html/CREC-2023-04-19-pt1-PgS1219-7.htm |
| CREC-2023-04-26-pt1-PgS1379-M000133 | Google | company | 2023-04-26 | Senate, handed in and not spoken | M000133 | markey | Edward J. Markey | D | MA | 1 | other | tribute to a scholar cited in Google Scholar |  | TRIBUTE TO AARON SETH KESSELHEIM | S1379 | https://www.govinfo.gov/content/pkg/CREC-2023-04-26/html/CREC-2023-04-26-pt1-PgS1379.htm |
| CREC-2023-04-28-pt1-PgH2112-S000344 | ChatGPT | product | 2023-04-28 | House floor | S000344 | sherman | Brad Sherman | D | CA | 2 | AI rules and risks | how close computers are to human intelligence |  | ISSUES OF THE DAY | H2113 | https://www.govinfo.gov/content/pkg/CREC-2023-04-28/html/CREC-2023-04-28-pt1-PgH2112.htm |
