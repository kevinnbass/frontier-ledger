# How each member voted on AI

Table `ai-member-votes` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One member on one of the recorded votes in ai-roll-call-votes.

Note: Party is the party printed on the roll that day. Member_key is blank for people who are not on this site’s roster. No score is made from these rows.

- Rows: 4422
- CSV: [ai-member-votes.csv](ai-member-votes.csv)
- Key: `vote_id`, `bioguide`
- Shown on the site at: `#/analysis/ai-votes-by-party`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| vote_id | ai-roll-call-votes | vote_id | 4422 | 0 |
| bioguide | members | bioguide | 3826 | 596 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| vote_id | id | The recorded vote in ai-roll-call-votes. |
| bioguide | id | Congressional Bioguide ID. |
| member_key | id | Member key used in this site’s addresses. Blank for people not on the roster. |
| member | string | Name of the member. |
| party | string | Party printed on the roll. D means Democrat, R Republican and I independent. |
| state | string | State or territory of the member. For delegates the House Clerk prints XX; this table prints their own place, such as DC or PR. |
| chamber | string | House or Senate on the day of the vote. |
| vote_date | date | Day of the vote. |
| scope | string | main for a vote on one whole bill, part for an amendment or a group of bills. |
| bill | string | Bill of the vote, as in ai-roll-call-votes. |
| amendment | string | Amendment number. Blank for whole bills. |
| vote | string | yes, no, present or not voting. |
| vote_as_printed | string | Word on the roll: Yea or Aye, Nay or No, Present or Not Voting. |
| yes_meant | string | What a yes vote did, in plain words, as in ai-roll-call-votes. A yes on an amendment can take a section out of a bill. |

## Rows

First 20 of 4422 rows. The whole table is the CSV.

| vote_id | bioguide | member_key | member | party | state | chamber | vote_date | scope | bill | amendment | vote | vote_as_printed | yes_meant |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| house-2026-382 | B001323 | begich | Nicholas J. Begich III | R | AK | House | 2026-12-21 | main | S. 6088 |  | yes | Yea | Require a license to export certain advanced computer chips to countries of concern. |
| house-2026-382 | M001212 | moore | Barry Moore | R | AL | House | 2026-12-21 | main | S. 6088 |  | yes | Yea | Require a license to export certain advanced computer chips to countries of concern. |
| house-2026-382 | S001220 | strong | Dale W. Strong | R | AL | House | 2026-12-21 | main | S. 6088 |  | yes | Yea | Require a license to export certain advanced computer chips to countries of concern. |
| house-2026-382 | P000609 | palmer | Gary J. Palmer | R | AL | House | 2026-12-21 | main | S. 6088 |  | yes | Yea | Require a license to export certain advanced computer chips to countries of concern. |
| house-2026-382 | R000575 | rogers | Mike Rogers | R | AL | House | 2026-12-21 | main | S. 6088 |  | yes | Yea | Require a license to export certain advanced computer chips to countries of concern. |
| house-2026-382 | A000055 | aderholt | Robert B. Aderholt | R | AL | House | 2026-12-21 | main | S. 6088 |  | yes | Yea | Require a license to export certain advanced computer chips to countries of concern. |
| house-2026-382 | F000481 | figures | Shomari Figures | D | AL | House | 2026-12-21 | main | S. 6088 |  | yes | Yea | Require a license to export certain advanced computer chips to countries of concern. |
| house-2026-382 | S001185 | sewell | Terri A. Sewell | D | AL | House | 2026-12-21 | main | S. 6088 |  | not voting | Not Voting | Require a license to export certain advanced computer chips to countries of concern. |
| house-2026-382 | W000821 | westerman | Bruce Westerman | R | AR | House | 2026-12-21 | main | S. 6088 |  | yes | Yea | Require a license to export certain advanced computer chips to countries of concern. |
| house-2026-382 | C001087 | crawford | Eric A. "Rick" Crawford | R | AR | House | 2026-12-21 | main | S. 6088 |  | yes | Yea | Require a license to export certain advanced computer chips to countries of concern. |
| house-2026-382 | H001072 | hill | J. French Hill | R | AR | House | 2026-12-21 | main | S. 6088 |  | yes | Yea | Require a license to export certain advanced computer chips to countries of concern. |
| house-2026-382 | W000809 | womack | Steve Womack | R | AR | House | 2026-12-21 | main | S. 6088 |  | yes | Yea | Require a license to export certain advanced computer chips to countries of concern. |
| house-2026-382 | H001098 | hamadeh | Abraham J. Hamadeh | R | AZ | House | 2026-12-21 | main | S. 6088 |  | yes | Yea | Require a license to export certain advanced computer chips to countries of concern. |
| house-2026-382 | G000606 | grijalva | Adelita S. Grijalva | D | AZ | House | 2026-12-21 | main | S. 6088 |  | yes | Yea | Require a license to export certain advanced computer chips to countries of concern. |
| house-2026-382 | B001302 | biggs | Andy Biggs | R | AZ | House | 2026-12-21 | main | S. 6088 |  | yes | Yea | Require a license to export certain advanced computer chips to countries of concern. |
| house-2026-382 | S001183 | schweikert | David Schweikert | R | AZ | House | 2026-12-21 | main | S. 6088 |  | yes | Yea | Require a license to export certain advanced computer chips to countries of concern. |
| house-2026-382 | C001132 | crane | Elijah Crane | R | AZ | House | 2026-12-21 | main | S. 6088 |  | yes | Yea | Require a license to export certain advanced computer chips to countries of concern. |
| house-2026-382 | S001211 | stanton | Greg Stanton | D | AZ | House | 2026-12-21 | main | S. 6088 |  | yes | Yea | Require a license to export certain advanced computer chips to countries of concern. |
| house-2026-382 | C001133 | ciscomani | Juan Ciscomani | R | AZ | House | 2026-12-21 | main | S. 6088 |  | yes | Yea | Require a license to export certain advanced computer chips to countries of concern. |
| house-2026-382 | G000565 | gosar | Paul A. Gosar | R | AZ | House | 2026-12-21 | main | S. 6088 |  | yes | Yea | Require a license to export certain advanced computer chips to countries of concern. |
