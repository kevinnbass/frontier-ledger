# Gifts by employer and member

Table `employer-gifts-by-member` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One employer and one member whose own committees received gifts from its people. One row an employer holds all gifts not assigned to a member.

Note: Personal gifts dated Jan. 1, 2025 or later, in filings received through Dec. 9, 2026, after matched refunds. Each is the giver’s own money. The employer match is that of WG2, the source of giving-by-employer. A gift that two reports print counts once, and refunds the study missed or took off twice are corrected, as in counted_once_usd there. campaign_usd and leadership_usd count only committees that were the member’s own on the day of the gift. Six committees changed kind during the period. The day the FEC received the form decides, which leaves $8,274.03 out of the members’ columns. Joint fundraising committees, parties, super PACs, other PACs and other candidates stand in the row with member_key not-assigned. The three amount columns together give the employer’s counted_once_usd in giving-by-employer to the cent. Leave out the not-assigned rows before counting members. Do not add this table to two-companies-by-member or contributions: they hold many of the same gifts and also share out joint gifts. Pairs whose gifts were all refunded have no row.

- Rows: 3991
- CSV: [employer-gifts-by-member.csv](employer-gifts-by-member.csv)
- Key: `employer_key`, `member_key`
- Shown on the site at: `#/analysis/employers-by-member`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| bioguide | members | bioguide | 3970 | 0 |
| employer_key | employers-member-reach | employer_key | 3991 | 0 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| employer | string | Company the giver’s filing names, as in giving-by-employer. |
| employer_key | id | Short key of the employer in the study. |
| member_key | id | The site’s key for the member. not-assigned marks the one row an employer for all other committees. |
| bioguide | id | Congressional Bioguide identifier. Blank in the not-assigned rows. |
| member | string | Name of the member. |
| chamber | string | House or Senate. |
| state | string | Two-letter postal code. |
| party | string | Party on the roster date. D means Democrat, R Republican and I independent. |
| campaign_usd | usd | Net gifts to the member’s own campaign committees. Blank in the not-assigned rows. |
| leadership_usd | usd | Net gifts to the member’s leadership PAC. Blank in the not-assigned rows. |
| not_assigned_usd | usd | Net gifts to all other committees, including joint fundraising committees tied to a member. Filled only in the not-assigned rows. |
| gifts | integer | Gift lines counted, before refunds. |
| givers | integer | Names with a net gift above zero. A name is one last name, first name, ZIP code and state as filed. Blank in the not-assigned rows. |
| first_gift | date | Date of the first counted line. |
| last_gift | date | Date of the last counted line. |

## Rows

First 20 of 3991 rows. The whole table is the CSV.

| employer | employer_key | member_key | bioguide | member | chamber | state | party | campaign_usd | leadership_usd | not_assigned_usd | gifts | givers | first_gift | last_gift |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| OpenAI | openai | amo | A000380 | Gabe Amo | House | RI | D | 1000.00 | 0.00 |  | 2 | 1 | 2026-04-22 | 2026-10-22 |
| OpenAI | openai | auchincloss | A000148 | Jake Auchincloss | House | MA | D | 500.00 | 0.00 |  | 1 | 1 | 2026-05-12 | 2026-05-12 |
| OpenAI | openai | banks | B001299 | Jim Banks | Senate | IN | R | 3500.00 | 0.00 |  | 1 | 1 | 2026-10-27 | 2026-10-27 |
| OpenAI | openai | blair | B001328 | Everton Blair Jr. | House | GA | D | 100.00 | 0.00 |  | 1 | 1 | 2025-09-25 | 2025-09-25 |
| OpenAI | openai | booker | B001288 | Cory A. Booker | Senate | NJ | D | 525.00 | 0.00 |  | 2 | 2 | 2025-04-02 | 2025-04-03 |
| OpenAI | openai | budzinski | B001315 | Nikki Budzinski | House | IL | D | 1000.00 | 0.00 |  | 1 | 1 | 2026-10-20 | 2026-10-20 |
| OpenAI | openai | castor | C001066 | Kathy Castor | House | FL | D | 20.00 | 0.00 |  | 1 | 1 | 2026-09-30 | 2026-09-30 |
| OpenAI | openai | clarke | C001067 | Yvette D. Clarke | House | NY | D | 5500.00 | 0.00 |  | 2 | 2 | 2025-06-26 | 2026-02-11 |
| OpenAI | openai | clyburn | C000537 | James E. Clyburn | House | SC | D | 2000.00 | 0.00 |  | 1 | 1 | 2026-10-16 | 2026-10-16 |
| OpenAI | openai | cotton | C001095 | Tom Cotton | Senate | AR | R | 3500.00 | 0.00 |  | 1 | 1 | 2026-10-21 | 2026-10-21 |
| OpenAI | openai | craig | C001119 | Angie Craig | House | MN | D | 2500.00 | 0.00 |  | 2 | 2 | 2025-11-10 | 2025-12-09 |
| OpenAI | openai | cramer | C001096 | Kevin Cramer | Senate | ND | R | 7000.00 | 0.00 |  | 1 | 1 | 2025-06-27 | 2025-06-27 |
| OpenAI | openai | crockett | C001130 | Jasmine Crockett | House | TX | D | 25.00 | 0.00 |  | 1 | 1 | 2026-02-15 | 2026-02-15 |
| OpenAI | openai | davis | D000230 | Donald G. Davis | House | NC | D | 3769.23 | 0.00 |  | 3 | 3 | 2025-05-23 | 2026-07-22 |
| OpenAI | openai | foster | F000454 | Bill Foster | House | IL | D | 1000.00 | 0.00 |  | 1 | 1 | 2026-03-10 | 2026-03-10 |
| OpenAI | openai | frost | F000476 | Maxwell Frost | House | FL | D | 3500.00 | 0.00 |  | 1 | 1 | 2026-09-19 | 2026-09-19 |
| OpenAI | openai | garcia-ca | G000598 | Robert Garcia | House | CA | D | 4500.00 | 0.00 |  | 2 | 2 | 2026-10-20 | 2026-10-20 |
| OpenAI | openai | gillen | G000602 | Laura Gillen | House | NY | D | 500.00 | 0.00 |  | 1 | 1 | 2025-05-23 | 2025-05-23 |
| OpenAI | openai | golden | G000592 | Jared F. Golden | House | ME | D | 4833.34 | 0.00 |  | 3 | 2 | 2025-11-06 | 2025-11-06 |
| OpenAI | openai | goldman-ny | G000599 | Daniel S. Goldman | House | NY | D | 500.00 | 0.00 |  | 1 | 1 | 2026-03-16 | 2026-03-16 |
