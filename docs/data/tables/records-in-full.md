# Records in full

Table `records-in-full` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One member and one kind of record, in one of the two views of the chamber of dots.

Note: Read the view column first. Rows of the view Anthropic and its network count the wider network study's records (people, PACs and lobbyists of the wider network, and committees they fund), over that study's own period; they are not the member's amounts in the contribution ledger and must not be added to them or to the rows of the other view. Exception: a row whose joined column begins 'added' counts the member's own contribution ledger rows of the channels it names, which the site joins to the story's table.

- Rows: 1888
- CSV: [records-in-full.csv](records-in-full.csv)
- Key: `view`, `bioguide`, `kind`, `records`
- Shown on the site at: `#/kinds`
- All tables: [llms.txt](../../llms.txt). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| bioguide | members | bioguide | 1888 | 0 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| view | string | Which view of the chamber of dots the row belongs to: Anthropic alone, or Anthropic and its network. |
| member | string | The member's name as the site shows it. |
| bioguide | id | The member's Bioguide ID, the identifier Congress assigns to each member. |
| member_key | id | The site's short key for the member, used in the address of the member's page (#/member/<key>). |
| chamber | string | The chamber the member sits in: House or Senate. |
| state | string | Two-letter postal code of the state the member represents. |
| party | string | The member's party letter: D, R or I. |
| kind | string | Kind of record, such as campaign gifts. |
| records | string | What the records of this kind are for this member, in the site's words. |
| count | integer | Number of records of this kind. |
| usd | usd | Dollar total of the records of this kind the site holds for the member, where they carry money: gifts by their givers, or outside spending by committees; never money the member holds. |
| open | string | Site address (from #/) where the records are held. |
| note | string | What is shown, or why the site does not hold the rows. |
| joined | string | Blank where the row is the story series' own. Otherwise what this site's own gift records add to the story's table for the member, by money channel (employee, pac, lobbyist): 'added: ...' where the member's campaign-gifts row comes from those records alone; 'filled: ...' where they give the member a gift of the network's own people or groups that the story's table lacks. Rows of the view Anthropic alone are always blank. |

## Rows

First 20 of 1888 rows. The whole table is the CSV.

| view | member | bioguide | member_key | chamber | state | party | kind | records | count | usd | open | note | joined |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Anthropic and its network | Jake Auchincloss | A000148 | auchincloss | House | MA | D | Campaign gifts | Gifts from network people, PACs or lobbyists to the member’s committees | 12 | 53250.00 | #/network/A000148 |  |  |
| Anthropic and its network | Jake Auchincloss | A000148 | auchincloss | House | MA | D | Other records, such as public statements and bill mentions | In the story: named the network in public |  |  |  | This site does not hold these rows. The kinds come from the story series’ current cover, “Anthropic’s network and Congress” (its table is pinned with the site’s sources as edition-network459-20261218, before this site joins its own gift records to it). |  |
| Anthropic and its network | Mark E. Amodei | A000369 | amodei | House | NV | R | Campaign gifts | Gifts from network people, PACs or lobbyists to the member’s committees | 2 | 1500.00 | #/network/A000369?by=t4b |  |  |
| Anthropic and its network | Pete Aguilar | A000371 | aguilar | House | CA | D | Campaign gifts | Gifts from network people, PACs or lobbyists to the member’s committees | 18 | 62750.00 | #/network/A000371 |  |  |
| Anthropic and its network | Pete Aguilar | A000371 | aguilar | House | CA | D | Other records, such as public statements and bill mentions | In the story: trip or event with the network |  |  |  | This site does not hold these rows. The kinds come from the story series’ current cover, “Anthropic’s network and Congress” (its table is pinned with the site’s sources as edition-network459-20261218, before this site joins its own gift records to it). |  |
| Anthropic and its network | Jodey C. Arrington | A000375 | arrington | House | TX | R | Campaign gifts | Gifts from network people, PACs or lobbyists to the member’s committees | 2 | 1750.00 | #/network/A000375?by=t4b |  |  |
| Anthropic and its network | Mark Alford | A000379 | alford | House | MO | R | Campaign gifts | Gifts from network people, PACs or lobbyists to the member’s committees | 1 | 500.00 | #/network/A000379?by=t4b |  |  |
| Anthropic and its network | Mark Alford | A000379 | alford | House | MO | R | Other records, such as public statements and bill mentions | In the story: staff or fellows moved |  |  |  | This site does not hold these rows. The kinds come from the story series’ current cover, “Anthropic’s network and Congress” (its table is pinned with the site’s sources as edition-network459-20261218, before this site joins its own gift records to it). |  |
| Anthropic and its network | Gabe Amo | A000380 | amo | House | RI | D | Campaign gifts | Gifts from network people, PACs or lobbyists to the member’s committees | 23 | 44750.00 | #/network/A000380 | 23 of the 24 records that link opens are of this kind |  |
| Anthropic and its network | Gabe Amo | A000380 | amo | House | RI | D | Outside spending for members | Outside spending for the member by committees that took network money, from all their donors | 1 | 129.17 | #/network/A000380?by=t3b&side=support |  |  |
| Anthropic and its network | Gabe Amo | A000380 | amo | House | RI | D | Other records, such as public statements and bill mentions | In the story: trip or event with the network |  |  |  | This site does not hold these rows. The kinds come from the story series’ current cover, “Anthropic’s network and Congress” (its table is pinned with the site’s sources as edition-network459-20261218, before this site joins its own gift records to it). |  |
| Anthropic and its network | Yassamin Ansari | A000381 | ansari | House | AZ | D | Campaign gifts | Gifts in this site’s own records that the story’s table does not count: employees’ gifts | 4 | 14000.00 | #/member/ansari?view=records&by=employee |  | added: employee |
| Anthropic and its network | Yassamin Ansari | A000381 | ansari | House | AZ | D | Other records, such as public statements and bill mentions | In the story: named the network in public |  |  |  | This site does not hold these rows. The kinds come from the story series’ current cover, “Anthropic’s network and Congress” (its table is pinned with the site’s sources as edition-network459-20261218, before this site joins its own gift records to it). |  |
| Anthropic and its network | Angela D. Alsobrooks | A000382 | alsobrooks | Senate | MD | D | Campaign gifts | Gifts from network people, PACs or lobbyists to the member’s committees | 16 | 32400.00 | #/network/A000382 | 16 of the 18 records that link opens are of this kind |  |
| Anthropic and its network | Angela D. Alsobrooks | A000382 | alsobrooks | Senate | MD | D | Outside spending for members | Outside spending for the member by committees that took network money, from all their donors | 2 | 1604.89 | #/network/A000382?by=t3b&side=support |  |  |
| Anthropic and its network | Cliff Bentz | B000668 | bentz | House | OR | R | Campaign gifts | Gifts from network people, PACs or lobbyists to the member’s committees | 1 | 500.00 | #/network/B000668?by=t4b |  |  |
| Anthropic and its network | Stephanie I. Bice | B000740 | bice | House | OK | R | Campaign gifts | Gifts from network people, PACs or lobbyists to the member’s committees | 7 | 6020.51 | #/network/B000740?by=t4b |  |  |
| Anthropic and its network | Lauren Boebert | B000825 | boebert | House | CO | R | Outside spending against members | Outside spending against the member by the same committees, from all their donors | 5 | 508695.64 | #/network/B000825?by=t3b&side=oppose |  |  |
| Anthropic and its network | Tammy Baldwin | B001230 | baldwin | Senate | WI | D | Campaign gifts | Gifts from network people, PACs or lobbyists to the member’s committees | 19 | 45850.00 | #/network/B001230 | 19 of the 71 records that link opens are of this kind |  |
| Anthropic and its network | Tammy Baldwin | B001230 | baldwin | Senate | WI | D | Outside spending for members | Outside spending for the member by committees that took network money, from all their donors | 52 | 1746123.75 | #/network/B001230?by=t3b&side=support |  |  |
