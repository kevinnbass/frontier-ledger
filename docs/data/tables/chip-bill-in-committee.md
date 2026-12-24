# Senators and the Chip Security Act

Table `chip-bill-in-committee` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One senator on the study’s list of Dec. 7, 2026, with any role on S. 1705.

Note: Cosponsors are those in the bill file updated Nov. 17, 2026. The senator from Oklahoma who joined after the site’s roster date appears under a House seat on the site. Cosponsoring is separate from attending or speaking at a hearing.

- Rows: 100
- CSV: [chip-bill-in-committee.csv](chip-bill-in-committee.csv)
- Key: `bioguide`
- Shown on the site at: `#/analysis/chip-bill-in-committee`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| bioguide | members | bioguide | 100 | 0 |
| congress,bill | ai-bills | congress,bill | 100 | 0 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| member_key | id | The site’s short key for the member, used in the address of the member’s page. |
| member | string | The member’s name as the site shows it. |
| bioguide | id | The member’s Bioguide ID. |
| state | string | Two-letter postal code. |
| party | string | D means Democrat, R Republican and I independent. |
| on_banking | string | Whether the senator is on the Banking Committee. |
| committee_order | integer | Place on the Banking Committee’s own list. Blank for other senators. |
| banking_role | string | Chairman or Ranking Member, where the committee page says so. |
| role_on_bill | string | Sponsor, Cosponsor or Not listed. |
| cosponsored | date | Date the senator became a cosponsor. |
| cosponsored_label | string | That date as printed. |
| congress | integer | Number of the Congress. |
| bill | string | Number of the Senate bill. |
| bill_file_date | date | Date the bill file was last updated. |
| file_checked | date | Day this site fetched the bill file again and found it unchanged. |
| source_url | url | Address of the bill file. |

## Rows

All 100 rows.

| member_key | member | bioguide | state | party | on_banking | committee_order | banking_role | role_on_bill | cosponsored | cosponsored_label | congress | bill | bill_file_date | file_checked | source_url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| lummis | Cynthia M. Lummis | L000571 | WY | R | yes | 7 |  | Cosponsor | 2025-06-04 | June 4, 2025 | 119 | S. 1705 | 2026-11-17 | 2026-12-23 | https://www.govinfo.gov/bulkdata/BILLSTATUS/119/s/BILLSTATUS-119s1705.xml |
| banks | Jim Banks | B001299 | IN | R | yes | 10 |  | Cosponsor | 2025-09-11 | Sept. 11, 2025 | 119 | S. 1705 | 2026-11-17 | 2026-12-23 | https://www.govinfo.gov/bulkdata/BILLSTATUS/119/s/BILLSTATUS-119s1705.xml |
| ricketts | Pete Ricketts | R000618 | NE | R | yes | 9 |  | Cosponsor | 2025-10-30 | Oct. 30, 2025 | 119 | S. 1705 | 2026-11-17 | 2026-12-23 | https://www.govinfo.gov/bulkdata/BILLSTATUS/119/s/BILLSTATUS-119s1705.xml |
| mccormick | David McCormick | M001243 | PA | R | yes | 13 |  | Cosponsor | 2025-11-04 | Nov. 4, 2025 | 119 | S. 1705 | 2026-11-17 | 2026-12-23 | https://www.govinfo.gov/bulkdata/BILLSTATUS/119/s/BILLSTATUS-119s1705.xml |
| warren | Elizabeth Warren | W000817 | MA | D | yes | 14 | Ranking Member | Cosponsor | 2026-02-12 | Feb. 12, 2026 | 119 | S. 1705 | 2026-11-17 | 2026-12-23 | https://www.govinfo.gov/bulkdata/BILLSTATUS/119/s/BILLSTATUS-119s1705.xml |
| cramer | Kevin Cramer | C001096 | ND | R | yes | 11 |  | Cosponsor | 2026-02-26 | Feb. 26, 2026 | 119 | S. 1705 | 2026-11-17 | 2026-12-23 | https://www.govinfo.gov/bulkdata/BILLSTATUS/119/s/BILLSTATUS-119s1705.xml |
| masto | Catherine Cortez Masto | C001113 | NV | D | yes | 18 |  | Cosponsor | 2026-04-13 | April 13, 2026 | 119 | S. 1705 | 2026-11-17 | 2026-12-23 | https://www.govinfo.gov/bulkdata/BILLSTATUS/119/s/BILLSTATUS-119s1705.xml |
| kennedy | John Kennedy | K000393 | LA | R | yes | 5 |  | Cosponsor | 2026-04-27 | April 27, 2026 | 119 | S. 1705 | 2026-11-17 | 2026-12-23 | https://www.govinfo.gov/bulkdata/BILLSTATUS/119/s/BILLSTATUS-119s1705.xml |
| tillis | Thom Tillis | T000476 | NC | R | yes | 4 |  | Cosponsor | 2026-05-11 | May 11, 2026 | 119 | S. 1705 | 2026-11-17 | 2026-12-23 | https://www.govinfo.gov/bulkdata/BILLSTATUS/119/s/BILLSTATUS-119s1705.xml |
| alsobrooks | Angela D. Alsobrooks | A000382 | MD | D | yes | 24 |  | Cosponsor | 2026-05-21 | May 21, 2026 | 119 | S. 1705 | 2026-11-17 | 2026-12-23 | https://www.govinfo.gov/bulkdata/BILLSTATUS/119/s/BILLSTATUS-119s1705.xml |
| bluntrochester | Lisa Blunt Rochester | B001303 | DE | D | yes | 23 |  | Cosponsor | 2026-11-16 | Nov. 16, 2026 | 119 | S. 1705 | 2026-11-17 | 2026-12-23 | https://www.govinfo.gov/bulkdata/BILLSTATUS/119/s/BILLSTATUS-119s1705.xml |
| britt | Katie Boyd Britt | B001319 | AL | R | yes | 8 |  | Not listed |  | Not a cosponsor | 119 | S. 1705 | 2026-11-17 | 2026-12-23 | https://www.govinfo.gov/bulkdata/BILLSTATUS/119/s/BILLSTATUS-119s1705.xml |
| crapo | Mike Crapo | C000880 | ID | R | yes | 2 |  | Not listed |  | Not a cosponsor | 119 | S. 1705 | 2026-11-17 | 2026-12-23 | https://www.govinfo.gov/bulkdata/BILLSTATUS/119/s/BILLSTATUS-119s1705.xml |
| gallego | Ruben Gallego | G000574 | AZ | D | yes | 22 |  | Not listed |  | Not a cosponsor | 119 | S. 1705 | 2026-11-17 | 2026-12-23 | https://www.govinfo.gov/bulkdata/BILLSTATUS/119/s/BILLSTATUS-119s1705.xml |
| hagerty | Bill Hagerty | H000601 | TN | R | yes | 6 |  | Not listed |  | Not a cosponsor | 119 | S. 1705 | 2026-11-17 | 2026-12-23 | https://www.govinfo.gov/bulkdata/BILLSTATUS/119/s/BILLSTATUS-119s1705.xml |
| vanhollen | Chris Van Hollen | V000128 | MD | D | yes | 17 |  | Not listed |  | Not a cosponsor | 119 | S. 1705 | 2026-11-17 | 2026-12-23 | https://www.govinfo.gov/bulkdata/BILLSTATUS/119/s/BILLSTATUS-119s1705.xml |
| kim | Andy Kim | K000394 | NJ | D | yes | 21 |  | Not listed |  | Not a cosponsor | 119 | S. 1705 | 2026-11-17 | 2026-12-23 | https://www.govinfo.gov/bulkdata/BILLSTATUS/119/s/BILLSTATUS-119s1705.xml |
| moreno | Bernie Moreno | M001242 | OH | R | yes | 12 |  | Not listed |  | Not a cosponsor | 119 | S. 1705 | 2026-11-17 | 2026-12-23 | https://www.govinfo.gov/bulkdata/BILLSTATUS/119/s/BILLSTATUS-119s1705.xml |
| reed | Jack Reed | R000122 | RI | D | yes | 15 |  | Not listed |  | Not a cosponsor | 119 | S. 1705 | 2026-11-17 | 2026-12-23 | https://www.govinfo.gov/bulkdata/BILLSTATUS/119/s/BILLSTATUS-119s1705.xml |
| rounds | Mike Rounds | R000605 | SD | R | yes | 3 |  | Not listed |  | Not a cosponsor | 119 | S. 1705 | 2026-11-17 | 2026-12-23 | https://www.govinfo.gov/bulkdata/BILLSTATUS/119/s/BILLSTATUS-119s1705.xml |
| scott | Tim Scott | S001184 | SC | R | yes | 1 | Chairman | Not listed |  | Not a cosponsor | 119 | S. 1705 | 2026-11-17 | 2026-12-23 | https://www.govinfo.gov/bulkdata/BILLSTATUS/119/s/BILLSTATUS-119s1705.xml |
| smith-mn | Tina Smith | S001203 | MN | D | yes | 19 |  | Not listed |  | Not a cosponsor | 119 | S. 1705 | 2026-11-17 | 2026-12-23 | https://www.govinfo.gov/bulkdata/BILLSTATUS/119/s/BILLSTATUS-119s1705.xml |
| warner | Mark R. Warner | W000805 | VA | D | yes | 16 |  | Not listed |  | Not a cosponsor | 119 | S. 1705 | 2026-11-17 | 2026-12-23 | https://www.govinfo.gov/bulkdata/BILLSTATUS/119/s/BILLSTATUS-119s1705.xml |
| warnock | Raphael G. Warnock | W000790 | GA | D | yes | 20 |  | Not listed |  | Not a cosponsor | 119 | S. 1705 | 2026-11-17 | 2026-12-23 | https://www.govinfo.gov/bulkdata/BILLSTATUS/119/s/BILLSTATUS-119s1705.xml |
| hassan | Margaret Wood Hassan | H001076 | NH | D | no |  |  | Cosponsor | 2025-05-20 | May 20, 2025 | 119 | S. 1705 | 2026-11-17 | 2026-12-23 | https://www.govinfo.gov/bulkdata/BILLSTATUS/119/s/BILLSTATUS-119s1705.xml |
| schatz | Brian Schatz | S001194 | HI | D | no |  |  | Cosponsor | 2025-06-16 | June 16, 2025 | 119 | S. 1705 | 2026-11-17 | 2026-12-23 | https://www.govinfo.gov/bulkdata/BILLSTATUS/119/s/BILLSTATUS-119s1705.xml |
| coons | Christopher A. Coons | C001088 | DE | D | no |  |  | Cosponsor | 2025-11-04 | Nov. 4, 2025 | 119 | S. 1705 | 2026-11-17 | 2026-12-23 | https://www.govinfo.gov/bulkdata/BILLSTATUS/119/s/BILLSTATUS-119s1705.xml |
| hawley | Josh Hawley | H001089 | MO | R | no |  |  | Cosponsor | 2025-12-17 | Dec. 17, 2025 | 119 | S. 1705 | 2026-11-17 | 2026-12-23 | https://www.govinfo.gov/bulkdata/BILLSTATUS/119/s/BILLSTATUS-119s1705.xml |
| tuberville | Tommy Tuberville | T000278 | AL | R | no |  |  | Cosponsor | 2026-05-14 | May 14, 2026 | 119 | S. 1705 | 2026-11-17 | 2026-12-23 | https://www.govinfo.gov/bulkdata/BILLSTATUS/119/s/BILLSTATUS-119s1705.xml |
| kelly | Mark Kelly | K000377 | AZ | D | no |  |  | Cosponsor | 2026-06-02 | June 2, 2026 | 119 | S. 1705 | 2026-11-17 | 2026-12-23 | https://www.govinfo.gov/bulkdata/BILLSTATUS/119/s/BILLSTATUS-119s1705.xml |
| slotkin | Elissa Slotkin | S001208 | MI | D | no |  |  | Cosponsor | 2026-06-02 | June 2, 2026 | 119 | S. 1705 | 2026-11-17 | 2026-12-23 | https://www.govinfo.gov/bulkdata/BILLSTATUS/119/s/BILLSTATUS-119s1705.xml |
| schumer | Charles E. Schumer | S000148 | NY | D | no |  |  | Cosponsor | 2026-06-15 | June 15, 2026 | 119 | S. 1705 | 2026-11-17 | 2026-12-23 | https://www.govinfo.gov/bulkdata/BILLSTATUS/119/s/BILLSTATUS-119s1705.xml |
| moody | Ashley Moody | M001244 | FL | R | no |  |  | Cosponsor | 2026-06-17 | June 17, 2026 | 119 | S. 1705 | 2026-11-17 | 2026-12-23 | https://www.govinfo.gov/bulkdata/BILLSTATUS/119/s/BILLSTATUS-119s1705.xml |
| schmitt | Eric Schmitt | S001227 | MO | R | no |  |  | Cosponsor | 2026-06-18 | June 18, 2026 | 119 | S. 1705 | 2026-11-17 | 2026-12-23 | https://www.govinfo.gov/bulkdata/BILLSTATUS/119/s/BILLSTATUS-119s1705.xml |
| scott-fl | Rick Scott | S001217 | FL | R | no |  |  | Cosponsor | 2026-06-23 | June 23, 2026 | 119 | S. 1705 | 2026-11-17 | 2026-12-23 | https://www.govinfo.gov/bulkdata/BILLSTATUS/119/s/BILLSTATUS-119s1705.xml |
| baldwin | Tammy Baldwin | B001230 | WI | D | no |  |  | Not listed |  | Not a cosponsor | 119 | S. 1705 | 2026-11-17 | 2026-12-23 | https://www.govinfo.gov/bulkdata/BILLSTATUS/119/s/BILLSTATUS-119s1705.xml |
| barrasso | John Barrasso | B001261 | WY | R | no |  |  | Not listed |  | Not a cosponsor | 119 | S. 1705 | 2026-11-17 | 2026-12-23 | https://www.govinfo.gov/bulkdata/BILLSTATUS/119/s/BILLSTATUS-119s1705.xml |
| bennet | Michael F. Bennet | B001267 | CO | D | no |  |  | Not listed |  | Not a cosponsor | 119 | S. 1705 | 2026-11-17 | 2026-12-23 | https://www.govinfo.gov/bulkdata/BILLSTATUS/119/s/BILLSTATUS-119s1705.xml |
| blackburn | Marsha Blackburn | B001243 | TN | R | no |  |  | Not listed |  | Not a cosponsor | 119 | S. 1705 | 2026-11-17 | 2026-12-23 | https://www.govinfo.gov/bulkdata/BILLSTATUS/119/s/BILLSTATUS-119s1705.xml |
| blumenthal | Richard Blumenthal | B001277 | CT | D | no |  |  | Not listed |  | Not a cosponsor | 119 | S. 1705 | 2026-11-17 | 2026-12-23 | https://www.govinfo.gov/bulkdata/BILLSTATUS/119/s/BILLSTATUS-119s1705.xml |
| booker | Cory A. Booker | B001288 | NJ | D | no |  |  | Not listed |  | Not a cosponsor | 119 | S. 1705 | 2026-11-17 | 2026-12-23 | https://www.govinfo.gov/bulkdata/BILLSTATUS/119/s/BILLSTATUS-119s1705.xml |
| boozman | John Boozman | B001236 | AR | R | no |  |  | Not listed |  | Not a cosponsor | 119 | S. 1705 | 2026-11-17 | 2026-12-23 | https://www.govinfo.gov/bulkdata/BILLSTATUS/119/s/BILLSTATUS-119s1705.xml |
| budd | Ted Budd | B001305 | NC | R | no |  |  | Not listed |  | Not a cosponsor | 119 | S. 1705 | 2026-11-17 | 2026-12-23 | https://www.govinfo.gov/bulkdata/BILLSTATUS/119/s/BILLSTATUS-119s1705.xml |
| cantwell | Maria Cantwell | C000127 | WA | D | no |  |  | Not listed |  | Not a cosponsor | 119 | S. 1705 | 2026-11-17 | 2026-12-23 | https://www.govinfo.gov/bulkdata/BILLSTATUS/119/s/BILLSTATUS-119s1705.xml |
| capito | Shelley Moore Capito | C001047 | WV | R | no |  |  | Not listed |  | Not a cosponsor | 119 | S. 1705 | 2026-11-17 | 2026-12-23 | https://www.govinfo.gov/bulkdata/BILLSTATUS/119/s/BILLSTATUS-119s1705.xml |
| cassidy | Bill Cassidy | C001075 | LA | R | no |  |  | Not listed |  | Not a cosponsor | 119 | S. 1705 | 2026-11-17 | 2026-12-23 | https://www.govinfo.gov/bulkdata/BILLSTATUS/119/s/BILLSTATUS-119s1705.xml |
| collins | Susan M. Collins | C001035 | ME | R | no |  |  | Not listed |  | Not a cosponsor | 119 | S. 1705 | 2026-11-17 | 2026-12-23 | https://www.govinfo.gov/bulkdata/BILLSTATUS/119/s/BILLSTATUS-119s1705.xml |
| cornyn | John Cornyn | C001056 | TX | R | no |  |  | Not listed |  | Not a cosponsor | 119 | S. 1705 | 2026-11-17 | 2026-12-23 | https://www.govinfo.gov/bulkdata/BILLSTATUS/119/s/BILLSTATUS-119s1705.xml |
| cotton | Tom Cotton | C001095 | AR | R | no |  |  | Sponsor |  | Not a cosponsor | 119 | S. 1705 | 2026-11-17 | 2026-12-23 | https://www.govinfo.gov/bulkdata/BILLSTATUS/119/s/BILLSTATUS-119s1705.xml |
| cruz | Ted Cruz | C001098 | TX | R | no |  |  | Not listed |  | Not a cosponsor | 119 | S. 1705 | 2026-11-17 | 2026-12-23 | https://www.govinfo.gov/bulkdata/BILLSTATUS/119/s/BILLSTATUS-119s1705.xml |
| curtis | John R. Curtis | C001114 | UT | R | no |  |  | Not listed |  | Not a cosponsor | 119 | S. 1705 | 2026-11-17 | 2026-12-23 | https://www.govinfo.gov/bulkdata/BILLSTATUS/119/s/BILLSTATUS-119s1705.xml |
| daines | Steve Daines | D000618 | MT | R | no |  |  | Not listed |  | Not a cosponsor | 119 | S. 1705 | 2026-11-17 | 2026-12-23 | https://www.govinfo.gov/bulkdata/BILLSTATUS/119/s/BILLSTATUS-119s1705.xml |
| duckworth | Tammy Duckworth | D000622 | IL | D | no |  |  | Not listed |  | Not a cosponsor | 119 | S. 1705 | 2026-11-17 | 2026-12-23 | https://www.govinfo.gov/bulkdata/BILLSTATUS/119/s/BILLSTATUS-119s1705.xml |
| durbin | Richard J. Durbin | D000563 | IL | D | no |  |  | Not listed |  | Not a cosponsor | 119 | S. 1705 | 2026-11-17 | 2026-12-23 | https://www.govinfo.gov/bulkdata/BILLSTATUS/119/s/BILLSTATUS-119s1705.xml |
| ernst | Joni Ernst | E000295 | IA | R | no |  |  | Not listed |  | Not a cosponsor | 119 | S. 1705 | 2026-11-17 | 2026-12-23 | https://www.govinfo.gov/bulkdata/BILLSTATUS/119/s/BILLSTATUS-119s1705.xml |
| fetterman | John Fetterman | F000479 | PA | D | no |  |  | Not listed |  | Not a cosponsor | 119 | S. 1705 | 2026-11-17 | 2026-12-23 | https://www.govinfo.gov/bulkdata/BILLSTATUS/119/s/BILLSTATUS-119s1705.xml |
| fischer | Deb Fischer | F000463 | NE | R | no |  |  | Not listed |  | Not a cosponsor | 119 | S. 1705 | 2026-11-17 | 2026-12-23 | https://www.govinfo.gov/bulkdata/BILLSTATUS/119/s/BILLSTATUS-119s1705.xml |
| gillibrand | Kirsten E. Gillibrand | G000555 | NY | D | no |  |  | Not listed |  | Not a cosponsor | 119 | S. 1705 | 2026-11-17 | 2026-12-23 | https://www.govinfo.gov/bulkdata/BILLSTATUS/119/s/BILLSTATUS-119s1705.xml |
| graham | Darline Graham | G000608 | SC | R | no |  |  | Not listed |  | Not a cosponsor | 119 | S. 1705 | 2026-11-17 | 2026-12-23 | https://www.govinfo.gov/bulkdata/BILLSTATUS/119/s/BILLSTATUS-119s1705.xml |
| grassley | Chuck Grassley | G000386 | IA | R | no |  |  | Not listed |  | Not a cosponsor | 119 | S. 1705 | 2026-11-17 | 2026-12-23 | https://www.govinfo.gov/bulkdata/BILLSTATUS/119/s/BILLSTATUS-119s1705.xml |
| heinrich | Martin Heinrich | H001046 | NM | D | no |  |  | Not listed |  | Not a cosponsor | 119 | S. 1705 | 2026-11-17 | 2026-12-23 | https://www.govinfo.gov/bulkdata/BILLSTATUS/119/s/BILLSTATUS-119s1705.xml |
| hern | Kevin Hern | H001082 | OK | R | no |  |  | Not listed |  | Not a cosponsor | 119 | S. 1705 | 2026-11-17 | 2026-12-23 | https://www.govinfo.gov/bulkdata/BILLSTATUS/119/s/BILLSTATUS-119s1705.xml |
| hickenlooper | John W. Hickenlooper | H000273 | CO | D | no |  |  | Not listed |  | Not a cosponsor | 119 | S. 1705 | 2026-11-17 | 2026-12-23 | https://www.govinfo.gov/bulkdata/BILLSTATUS/119/s/BILLSTATUS-119s1705.xml |
| hirono | Mazie K. Hirono | H001042 | HI | D | no |  |  | Not listed |  | Not a cosponsor | 119 | S. 1705 | 2026-11-17 | 2026-12-23 | https://www.govinfo.gov/bulkdata/BILLSTATUS/119/s/BILLSTATUS-119s1705.xml |
| hoeven | John Hoeven | H001061 | ND | R | no |  |  | Not listed |  | Not a cosponsor | 119 | S. 1705 | 2026-11-17 | 2026-12-23 | https://www.govinfo.gov/bulkdata/BILLSTATUS/119/s/BILLSTATUS-119s1705.xml |
| husted | Jon Husted | H001104 | OH | R | no |  |  | Not listed |  | Not a cosponsor | 119 | S. 1705 | 2026-11-17 | 2026-12-23 | https://www.govinfo.gov/bulkdata/BILLSTATUS/119/s/BILLSTATUS-119s1705.xml |
| hydesmith | Cindy Hyde-Smith | H001079 | MS | R | no |  |  | Not listed |  | Not a cosponsor | 119 | S. 1705 | 2026-11-17 | 2026-12-23 | https://www.govinfo.gov/bulkdata/BILLSTATUS/119/s/BILLSTATUS-119s1705.xml |
| johnson | Ron Johnson | J000293 | WI | R | no |  |  | Not listed |  | Not a cosponsor | 119 | S. 1705 | 2026-11-17 | 2026-12-23 | https://www.govinfo.gov/bulkdata/BILLSTATUS/119/s/BILLSTATUS-119s1705.xml |
| king | Angus S. King, Jr. | K000383 | ME | I | no |  |  | Not listed |  | Not a cosponsor | 119 | S. 1705 | 2026-11-17 | 2026-12-23 | https://www.govinfo.gov/bulkdata/BILLSTATUS/119/s/BILLSTATUS-119s1705.xml |
| justice | James C. Justice | J000312 | WV | R | no |  |  | Not listed |  | Not a cosponsor | 119 | S. 1705 | 2026-11-17 | 2026-12-23 | https://www.govinfo.gov/bulkdata/BILLSTATUS/119/s/BILLSTATUS-119s1705.xml |
| kaine | Tim Kaine | K000384 | VA | D | no |  |  | Not listed |  | Not a cosponsor | 119 | S. 1705 | 2026-11-17 | 2026-12-23 | https://www.govinfo.gov/bulkdata/BILLSTATUS/119/s/BILLSTATUS-119s1705.xml |
| klobuchar | Amy Klobuchar | K000367 | MN | D | no |  |  | Not listed |  | Not a cosponsor | 119 | S. 1705 | 2026-11-17 | 2026-12-23 | https://www.govinfo.gov/bulkdata/BILLSTATUS/119/s/BILLSTATUS-119s1705.xml |
| lankford | James Lankford | L000575 | OK | R | no |  |  | Not listed |  | Not a cosponsor | 119 | S. 1705 | 2026-11-17 | 2026-12-23 | https://www.govinfo.gov/bulkdata/BILLSTATUS/119/s/BILLSTATUS-119s1705.xml |
| lee-ut | Mike Lee | L000577 | UT | R | no |  |  | Not listed |  | Not a cosponsor | 119 | S. 1705 | 2026-11-17 | 2026-12-23 | https://www.govinfo.gov/bulkdata/BILLSTATUS/119/s/BILLSTATUS-119s1705.xml |
| lujan | Ben Ray Luján | L000570 | NM | D | no |  |  | Not listed |  | Not a cosponsor | 119 | S. 1705 | 2026-11-17 | 2026-12-23 | https://www.govinfo.gov/bulkdata/BILLSTATUS/119/s/BILLSTATUS-119s1705.xml |
| markey | Edward J. Markey | M000133 | MA | D | no |  |  | Not listed |  | Not a cosponsor | 119 | S. 1705 | 2026-11-17 | 2026-12-23 | https://www.govinfo.gov/bulkdata/BILLSTATUS/119/s/BILLSTATUS-119s1705.xml |
| marshall | Roger Marshall | M001198 | KS | R | no |  |  | Not listed |  | Not a cosponsor | 119 | S. 1705 | 2026-11-17 | 2026-12-23 | https://www.govinfo.gov/bulkdata/BILLSTATUS/119/s/BILLSTATUS-119s1705.xml |
| mcconnell | Mitch McConnell | M000355 | KY | R | no |  |  | Not listed |  | Not a cosponsor | 119 | S. 1705 | 2026-11-17 | 2026-12-23 | https://www.govinfo.gov/bulkdata/BILLSTATUS/119/s/BILLSTATUS-119s1705.xml |
| merkley | Jeff Merkley | M001176 | OR | D | no |  |  | Not listed |  | Not a cosponsor | 119 | S. 1705 | 2026-11-17 | 2026-12-23 | https://www.govinfo.gov/bulkdata/BILLSTATUS/119/s/BILLSTATUS-119s1705.xml |
| moran-ks | Jerry Moran | M000934 | KS | R | no |  |  | Not listed |  | Not a cosponsor | 119 | S. 1705 | 2026-11-17 | 2026-12-23 | https://www.govinfo.gov/bulkdata/BILLSTATUS/119/s/BILLSTATUS-119s1705.xml |
| murkowski | Lisa Murkowski | M001153 | AK | R | no |  |  | Not listed |  | Not a cosponsor | 119 | S. 1705 | 2026-11-17 | 2026-12-23 | https://www.govinfo.gov/bulkdata/BILLSTATUS/119/s/BILLSTATUS-119s1705.xml |
| murphy | Christopher Murphy | M001169 | CT | D | no |  |  | Not listed |  | Not a cosponsor | 119 | S. 1705 | 2026-11-17 | 2026-12-23 | https://www.govinfo.gov/bulkdata/BILLSTATUS/119/s/BILLSTATUS-119s1705.xml |
| murray | Patty Murray | M001111 | WA | D | no |  |  | Not listed |  | Not a cosponsor | 119 | S. 1705 | 2026-11-17 | 2026-12-23 | https://www.govinfo.gov/bulkdata/BILLSTATUS/119/s/BILLSTATUS-119s1705.xml |
| ossoff | Jon Ossoff | O000174 | GA | D | no |  |  | Not listed |  | Not a cosponsor | 119 | S. 1705 | 2026-11-17 | 2026-12-23 | https://www.govinfo.gov/bulkdata/BILLSTATUS/119/s/BILLSTATUS-119s1705.xml |
| padilla | Alex Padilla | P000145 | CA | D | no |  |  | Not listed |  | Not a cosponsor | 119 | S. 1705 | 2026-11-17 | 2026-12-23 | https://www.govinfo.gov/bulkdata/BILLSTATUS/119/s/BILLSTATUS-119s1705.xml |
| paul | Rand Paul | P000603 | KY | R | no |  |  | Not listed |  | Not a cosponsor | 119 | S. 1705 | 2026-11-17 | 2026-12-23 | https://www.govinfo.gov/bulkdata/BILLSTATUS/119/s/BILLSTATUS-119s1705.xml |
| peters-mi | Gary C. Peters | P000595 | MI | D | no |  |  | Not listed |  | Not a cosponsor | 119 | S. 1705 | 2026-11-17 | 2026-12-23 | https://www.govinfo.gov/bulkdata/BILLSTATUS/119/s/BILLSTATUS-119s1705.xml |
| risch | James E. Risch | R000584 | ID | R | no |  |  | Not listed |  | Not a cosponsor | 119 | S. 1705 | 2026-11-17 | 2026-12-23 | https://www.govinfo.gov/bulkdata/BILLSTATUS/119/s/BILLSTATUS-119s1705.xml |
| rosen | Jacky Rosen | R000608 | NV | D | no |  |  | Not listed |  | Not a cosponsor | 119 | S. 1705 | 2026-11-17 | 2026-12-23 | https://www.govinfo.gov/bulkdata/BILLSTATUS/119/s/BILLSTATUS-119s1705.xml |
| sanders | Bernard Sanders | S000033 | VT | I | no |  |  | Not listed |  | Not a cosponsor | 119 | S. 1705 | 2026-11-17 | 2026-12-23 | https://www.govinfo.gov/bulkdata/BILLSTATUS/119/s/BILLSTATUS-119s1705.xml |
| schiff | Adam B. Schiff | S001150 | CA | D | no |  |  | Not listed |  | Not a cosponsor | 119 | S. 1705 | 2026-11-17 | 2026-12-23 | https://www.govinfo.gov/bulkdata/BILLSTATUS/119/s/BILLSTATUS-119s1705.xml |
| shaheen | Jeanne Shaheen | S001181 | NH | D | no |  |  | Not listed |  | Not a cosponsor | 119 | S. 1705 | 2026-11-17 | 2026-12-23 | https://www.govinfo.gov/bulkdata/BILLSTATUS/119/s/BILLSTATUS-119s1705.xml |
| sheehy | Tim Sheehy | S001232 | MT | R | no |  |  | Not listed |  | Not a cosponsor | 119 | S. 1705 | 2026-11-17 | 2026-12-23 | https://www.govinfo.gov/bulkdata/BILLSTATUS/119/s/BILLSTATUS-119s1705.xml |
| sullivan | Dan Sullivan | S001198 | AK | R | no |  |  | Not listed |  | Not a cosponsor | 119 | S. 1705 | 2026-11-17 | 2026-12-23 | https://www.govinfo.gov/bulkdata/BILLSTATUS/119/s/BILLSTATUS-119s1705.xml |
| thune | John Thune | T000250 | SD | R | no |  |  | Not listed |  | Not a cosponsor | 119 | S. 1705 | 2026-11-17 | 2026-12-23 | https://www.govinfo.gov/bulkdata/BILLSTATUS/119/s/BILLSTATUS-119s1705.xml |
| welch | Peter Welch | W000800 | VT | D | no |  |  | Not listed |  | Not a cosponsor | 119 | S. 1705 | 2026-11-17 | 2026-12-23 | https://www.govinfo.gov/bulkdata/BILLSTATUS/119/s/BILLSTATUS-119s1705.xml |
| whitehouse | Sheldon Whitehouse | W000802 | RI | D | no |  |  | Not listed |  | Not a cosponsor | 119 | S. 1705 | 2026-11-17 | 2026-12-23 | https://www.govinfo.gov/bulkdata/BILLSTATUS/119/s/BILLSTATUS-119s1705.xml |
| wicker | Roger F. Wicker | W000437 | MS | R | no |  |  | Not listed |  | Not a cosponsor | 119 | S. 1705 | 2026-11-17 | 2026-12-23 | https://www.govinfo.gov/bulkdata/BILLSTATUS/119/s/BILLSTATUS-119s1705.xml |
| wyden | Ron Wyden | W000779 | OR | D | no |  |  | Not listed |  | Not a cosponsor | 119 | S. 1705 | 2026-11-17 | 2026-12-23 | https://www.govinfo.gov/bulkdata/BILLSTATUS/119/s/BILLSTATUS-119s1705.xml |
| young | Todd Young | Y000064 | IN | R | no |  |  | Not listed |  | Not a cosponsor | 119 | S. 1705 | 2026-11-17 | 2026-12-23 | https://www.govinfo.gov/bulkdata/BILLSTATUS/119/s/BILLSTATUS-119s1705.xml |
