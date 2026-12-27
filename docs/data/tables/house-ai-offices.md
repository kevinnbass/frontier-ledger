# House offices and the AI tools they bought

Table `house-ai-offices` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One House office that paid for an AI tool.

Note: House Statement of Disbursements, April 2023 to Sept. 2026. Only purchases that name OpenAI, ChatGPT, Anthropic, Claude or xAI as the seller, or Copilot as the program, are here. AI inside other contracts is not. Copilot was bought centrally, by the House’s computer office, and stands apart: paid_usd never includes it. Sums are net of refunds. The same office under two congresses is one row.

- Rows: 135
- CSV: [house-ai-offices.csv](house-ai-offices.csv)
- Key: `office_key`
- Shown on the site at: `#/analysis/house-offices-buy-ai`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| member_key | members | member_key | 100 | 0 |
| bioguide | members | bioguide | 100 | 9 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| office_key | id | Bioguide identifier for a member’s office, else a short key. |
| office | string | Member or office. |
| office_kind | id | member, committee, leadership, house or central. Central is the House’s computer office, which bought Copilot. |
| kind_name | string | The kind in words. |
| bioguide | id | Congressional Bioguide identifier of the member. |
| member_key | id | The site’s key for the sitting member. Blank for all others. |
| party | string | Party in the House Clerk’s newest record of the member. Blank for offices that are not a member’s. |
| state | string | Two-letter postal code of the member’s state. |
| clerk_list | string | Whether the member is in the House Clerk’s list of members, with the day of the list. Blank for other offices. |
| payments | integer | Payment lines, refunds included. |
| paid_usd | usd | Net payments for ChatGPT, Claude and Grok together. Copilot is not in it. |
| openai_usd | usd | Part paid to OpenAI. |
| anthropic_usd | usd | Part paid to Anthropic. |
| other_usd | usd | Part paid to other AI toolmakers. |
| copilot_usd | usd | Paid for Microsoft’s Copilot, bought centrally. |
| tools | string | Tools with net payments above zero. |
| first_paid | date | Day of the first payment line. |
| last_paid | date | Day of the last payment line. A refund does not count. |

## Rows

All 135 rows.

| office_key | office | office_kind | kind_name | bioguide | member_key | party | state | clerk_list | payments | paid_usd | openai_usd | anthropic_usd | other_usd | copilot_usd | tools | first_paid | last_paid |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| chief-administrative-officer | Chief Administrative Officer | house | Other House office or account |  |  |  |  |  | 269 | 35991.40 | 30231.62 | 5759.78 | 0.00 | 0.00 | ChatGPT and Claude | 2023-05-12 | 2026-09-29 |
| appropriations-committee | Appropriations Committee | committee | House committee |  |  |  |  |  | 13 | 13614.40 | 13614.40 | 0.00 | 0.00 | 0.00 | ChatGPT | 2025-01-24 | 2026-08-03 |
| M001206 | Joseph D. Morelle | member | Member’s office | M001206 | morelle | D | NY | One of 432 voting members in the Clerk’s list of 2026-12-03 | 3 | 11418.92 | 11418.92 | 0.00 | 0.00 | 0.00 | ChatGPT | 2025-02-13 | 2026-04-17 |
| M001238 | Sarah McBride | member | Member’s office | M001238 | mcbride | D | DE | One of 432 voting members in the Clerk’s list of 2026-12-03 | 17 | 9593.69 | 9593.69 | 0.00 | 0.00 | 0.00 | ChatGPT | 2025-04-02 | 2026-09-22 |
| S001211 | Greg Stanton | member | Member’s office | S001211 | stanton | D | AZ | One of 432 voting members in the Clerk’s list of 2026-12-03 | 12 | 8692.33 | 4876.35 | 3815.98 | 0.00 | 0.00 | ChatGPT and Claude | 2025-05-29 | 2026-03-03 |
| sergeant-at-arms | Sergeant at Arms | house | Other House office or account |  |  |  |  |  | 14 | 8591.68 | 8591.68 | 0.00 | 0.00 | 0.00 | ChatGPT | 2024-04-16 | 2026-09-09 |
| education-and-workforce-committee | Education and Workforce Committee | committee | House committee |  |  |  |  |  | 9 | 7432.77 | 7432.77 | 0.00 | 0.00 | 0.00 | ChatGPT | 2025-04-04 | 2026-01-16 |
| minority-leader | Minority Leader | leadership | Party leadership office |  |  |  |  |  | 20 | 6323.73 | 3551.31 | 2772.42 | 0.00 | 0.00 | ChatGPT and Claude | 2025-11-14 | 2026-09-03 |
| F000454 | Bill Foster | member | Member’s office | F000454 | foster | D | IL | One of 432 voting members in the Clerk’s list of 2026-12-03 | 4 | 4830.00 | 4830.00 | 0.00 | 0.00 | 0.00 | ChatGPT | 2025-01-24 | 2026-03-02 |
| B001323 | Nicholas J. Begich III | member | Member’s office | B001323 | begich | R | AK | One of 432 voting members in the Clerk’s list of 2026-12-03 | 6 | 4593.06 | 4033.68 | 559.38 | 0.00 | 0.00 | ChatGPT and Claude | 2025-03-07 | 2026-07-29 |
| M001228 | Celeste Maloy | member | Member’s office | M001228 | maloy | R | UT | One of 432 voting members in the Clerk’s list of 2026-12-03 | 19 | 4193.15 | 0.00 | 4193.15 | 0.00 | 0.00 | Claude | 2025-07-29 | 2026-09-09 |
| P000609 | Gary J. Palmer | member | Member’s office | P000609 | palmer | R | AL | One of 432 voting members in the Clerk’s list of 2026-12-03 | 1 | 4070.40 | 0.00 | 4070.40 | 0.00 | 0.00 | Claude | 2026-08-12 | 2026-08-12 |
| whistleblower-ombuds | Whistleblower Ombuds | house | Other House office or account |  |  |  |  |  | 49 | 3983.87 | 3983.87 | 0.00 | 0.00 | 0.00 | ChatGPT | 2023-10-18 | 2026-09-10 |
| G000604 | Maggie Goodlander | member | Member’s office | G000604 | goodlander | D | NH | One of 432 voting members in the Clerk’s list of 2026-12-03 | 4 | 3911.40 | 3911.40 | 0.00 | 0.00 | 0.00 | ChatGPT | 2025-07-08 | 2026-03-19 |
| C001115 | Michael Cloud | member | Member’s office | C001115 | cloud | R | TX | One of 432 voting members in the Clerk’s list of 2026-12-03 | 1 | 3600.00 | 0.00 | 3600.00 | 0.00 | 0.00 | Claude | 2026-07-09 | 2026-07-09 |
| W000831 | James R. Walkinshaw | member | Member’s office | W000831 | walkinshaw | D | VA | One of 432 voting members in the Clerk’s list of 2026-12-03 | 7 | 3600.00 | 3300.00 | 300.00 | 0.00 | 0.00 | ChatGPT and Claude | 2026-01-16 | 2026-09-11 |
| S001205 | Mary Gay Scanlon | member | Member’s office | S001205 | scanlon | D | PA | One of 432 voting members in the Clerk’s list of 2026-12-03 | 15 | 3561.90 | 3561.90 | 0.00 | 0.00 | 0.00 | ChatGPT | 2025-06-04 | 2026-09-15 |
| house-administration-committee | House Administration Committee | committee | House committee |  |  |  |  |  | 11 | 3456.42 | 3414.02 | 42.40 | 0.00 | 0.00 | ChatGPT and Claude | 2024-06-25 | 2026-09-10 |
| V000131 | Marc A. Veasey | member | Member’s office | V000131 | veasey | D | TX | One of 432 voting members in the Clerk’s list of 2026-12-03 | 1 | 3360.00 | 0.00 | 3360.00 | 0.00 | 0.00 | Claude | 2026-06-22 | 2026-06-22 |
| P000610 | Stacey E. Plaskett | member | Member’s office | P000610 |  | D | VI | Delegate in the Clerk’s list of 2026-12-03 | 3 | 3269.19 | 0.00 | 3269.19 | 0.00 | 0.00 | Claude | 2025-06-24 | 2026-06-16 |
| financial-services-committee | Financial Services Committee | committee | House committee |  |  |  |  |  | 9 | 3224.06 | 3224.06 | 0.00 | 0.00 | 0.00 | ChatGPT | 2025-06-24 | 2026-08-21 |
| select-committee-on-china | Select Committee on China | committee | House committee |  |  |  |  |  | 3 | 3107.47 | 1517.47 | 1590.00 | 0.00 | 0.00 | ChatGPT and Claude | 2025-03-03 | 2026-02-10 |
| F000482 | Julie Fedorchak | member | Member’s office | F000482 | fedorchak | R | ND | One of 432 voting members in the Clerk’s list of 2026-12-03 | 49 | 3100.23 | 3100.23 | 0.00 | 0.00 | 0.00 | ChatGPT | 2025-04-21 | 2026-09-04 |
| judiciary-committee | Judiciary Committee | committee | House committee |  |  |  |  |  | 19 | 3057.91 | 831.91 | 2226.00 | 0.00 | 0.00 | ChatGPT and Claude | 2025-07-10 | 2026-09-21 |
| L000597 | Laurel M. Lee | member | Member’s office | L000597 | lee-fl | R | FL | One of 432 voting members in the Clerk’s list of 2026-12-03 | 5 | 3003.60 | 3003.60 | 0.00 | 0.00 | 0.00 | ChatGPT | 2025-04-02 | 2026-06-29 |
| W000804 | Robert J. Wittman | member | Member’s office | W000804 | wittman | R | VA | One of 432 voting members in the Clerk’s list of 2026-12-03 | 69 | 2648.55 | 2648.55 | 0.00 | 0.00 | 0.00 | ChatGPT | 2024-10-11 | 2026-08-24 |
| C001059 | Jim Costa | member | Member’s office | C001059 | costa | D | CA | One of 432 voting members in the Clerk’s list of 2026-12-03 | 35 | 2582.64 | 2582.64 | 0.00 | 0.00 | 0.00 | ChatGPT | 2025-01-09 | 2026-03-17 |
| F000483 | Laura Friedman | member | Member’s office | F000483 | friedman | D | CA | One of 432 voting members in the Clerk’s list of 2026-12-03 | 7 | 2488.82 | 1004.82 | 1484.00 | 0.00 | 0.00 | ChatGPT and Claude | 2025-03-25 | 2026-04-23 |
| K000388 | Trent Kelly | member | Member’s office | K000388 | kelly-ms | R | MS | One of 432 voting members in the Clerk’s list of 2026-12-03 | 20 | 2437.13 | 2437.13 | 0.00 | 0.00 | 0.00 | ChatGPT | 2024-10-31 | 2026-08-26 |
| C001063 | Henry Cuellar | member | Member’s office | C001063 | cuellar | D | TX | One of 432 voting members in the Clerk’s list of 2026-12-03 | 24 | 2343.09 | 2109.89 | 233.20 | 0.00 | 0.00 | ChatGPT and Claude | 2025-06-23 | 2026-08-25 |
| supplies-and-materials-account | Supplies and materials account | house | Other House office or account |  |  |  |  |  | 10 | 2183.60 | 2183.60 | 0.00 | 0.00 | 0.00 | ChatGPT | 2025-03-13 | 2026-06-09 |
| L000582 | Ted Lieu | member | Member’s office | L000582 | lieu | D | CA | One of 432 voting members in the Clerk’s list of 2026-12-03 | 23 | 2171.52 | 2171.52 | 0.00 | 0.00 | 0.00 | ChatGPT | 2023-09-11 | 2026-08-20 |
| S001193 | Eric Swalwell | member | Member’s office | S001193 |  | D | CA | Not in the Clerk’s list of 2026-12-03 | 5 | 2098.80 | 2098.80 | 0.00 | 0.00 | 0.00 | ChatGPT | 2025-08-20 | 2026-04-24 |
| S001224 | Keith Self | member | Member’s office | S001224 | self | R | TX | One of 432 voting members in the Clerk’s list of 2026-12-03 | 30 | 2005.89 | 1654.04 | 351.85 | 0.00 | 0.00 | ChatGPT and Claude | 2025-01-15 | 2026-09-18 |
| H001072 | J. French Hill | member | Member’s office | H001072 | hill | R | AR | One of 432 voting members in the Clerk’s list of 2026-12-03 | 2 | 1908.00 | 1908.00 | 0.00 | 0.00 | 0.00 | ChatGPT | 2025-05-14 | 2026-04-07 |
| K000399 | Jennifer A. Kiggans | member | Member’s office | K000399 | kiggans | R | VA | One of 432 voting members in the Clerk’s list of 2026-12-03 | 1 | 1590.00 | 1590.00 | 0.00 | 0.00 | 0.00 | ChatGPT | 2026-02-23 | 2026-02-23 |
| science-space-and-technology-committee | Science, Space and Technology Committee | committee | House committee |  |  |  |  |  | 1 | 1590.00 | 1590.00 | 0.00 | 0.00 | 0.00 | ChatGPT | 2025-10-08 | 2025-10-08 |
| K000402 | Timothy M. Kennedy | member | Member’s office | K000402 | kennedy-ny | D | NY | One of 432 voting members in the Clerk’s list of 2026-12-03 | 1 | 1566.00 | 0.00 | 1566.00 | 0.00 | 0.00 | Claude | 2026-08-07 | 2026-08-07 |
| office-of-congressional-conduct | Office of Congressional Conduct | house | Other House office or account |  |  |  |  |  | 3 | 1550.70 | 1550.70 | 0.00 | 0.00 | 0.00 | ChatGPT | 2025-07-14 | 2026-07-14 |
| N000188 | Donald Norcross | member | Member’s office | N000188 | norcross | D | NJ | One of 432 voting members in the Clerk’s list of 2026-12-03 | 1 | 1500.00 | 1500.00 | 0.00 | 0.00 | 0.00 | ChatGPT | 2025-07-17 | 2025-07-17 |
| J000307 | John James | member | Member’s office | J000307 | james | R | MI | One of 432 voting members in the Clerk’s list of 2026-12-03 | 13 | 1479.49 | 1479.49 | 0.00 | 0.00 | 0.00 | ChatGPT | 2025-12-30 | 2026-09-23 |
| A000375 | Jodey C. Arrington | member | Member’s office | A000375 | arrington | R | TX | One of 432 voting members in the Clerk’s list of 2026-12-03 | 9 | 1457.12 | 1457.12 | 0.00 | 0.00 | 0.00 | ChatGPT | 2026-02-20 | 2026-09-15 |
| G000577 | Garret Graves | member | Member’s office | G000577 |  | R | LA | Not in the Clerk’s list of 2026-12-03 | 7 | 1416.44 | 1416.44 | 0.00 | 0.00 | 0.00 | ChatGPT | 2024-06-26 | 2024-11-20 |
| inspector-general | Inspector General | house | Other House office or account |  |  |  |  |  | 57 | 1293.20 | 1293.20 | 0.00 | 0.00 | 0.00 | ChatGPT | 2025-09-15 | 2026-09-22 |
| G000583 | Josh Gottheimer | member | Member’s office | G000583 | gottheimer | D | NJ | One of 432 voting members in the Clerk’s list of 2026-12-03 | 3 | 1221.77 | 1221.77 | 0.00 | 0.00 | 0.00 | ChatGPT | 2026-02-18 | 2026-03-27 |
| M001223 | Seth Magaziner | member | Member’s office | M001223 | magaziner | D | RI | One of 432 voting members in the Clerk’s list of 2026-12-03 | 27 | 975.20 | 0.00 | 975.20 | 0.00 | 0.00 | Claude | 2026-05-07 | 2026-09-19 |
| B001260 | Vern Buchanan | member | Member’s office | B001260 | buchanan | R | FL | One of 432 voting members in the Clerk’s list of 2026-12-03 | 23 | 927.65 | 885.25 | 42.40 | 0.00 | 0.00 | ChatGPT and Claude | 2025-02-11 | 2026-09-11 |
| democratic-caucus | Democratic Caucus | leadership | Party leadership office |  |  |  |  |  | 11 | 922.20 | 0.00 | 922.20 | 0.00 | 0.00 | Claude | 2026-03-12 | 2026-09-24 |
| republican-conference | Republican Conference | leadership | Party leadership office |  |  |  |  |  | 12 | 919.79 | 498.20 | 421.59 | 0.00 | 0.00 | ChatGPT and Claude | 2025-12-31 | 2026-09-22 |
| D000197 | Diana DeGette | member | Member’s office | D000197 | degette | D | CO | One of 432 voting members in the Clerk’s list of 2026-12-03 | 39 | 917.37 | 917.37 | 0.00 | 0.00 | 0.00 | ChatGPT | 2024-01-10 | 2026-09-15 |
| M001237 | Kristen McDonald Rivet | member | Member’s office | M001237 | rivet | D | MI | One of 432 voting members in the Clerk’s list of 2026-12-03 | 26 | 890.00 | 0.00 | 890.00 | 0.00 | 0.00 | Claude | 2026-07-13 | 2026-09-29 |
| T000478 | Claudia Tenney | member | Member’s office | T000478 | tenney | R | NY | One of 432 voting members in the Clerk’s list of 2026-12-03 | 3 | 837.40 | 837.40 | 0.00 | 0.00 | 0.00 | ChatGPT | 2026-08-07 | 2026-09-18 |
| M000312 | James P. McGovern | member | Member’s office | M000312 | mcgovern | D | MA | One of 432 voting members in the Clerk’s list of 2026-12-03 | 40 | 820.65 | 820.65 | 0.00 | 0.00 | 0.00 | ChatGPT | 2023-08-03 | 2026-09-17 |
| S000344 | Brad Sherman | member | Member’s office | S000344 | sherman | D | CA | One of 432 voting members in the Clerk’s list of 2026-12-03 | 36 | 762.00 | 762.00 | 0.00 | 0.00 | 0.00 | ChatGPT | 2023-08-25 | 2026-09-21 |
| T000488 | Shri Thanedar | member | Member’s office | T000488 | thanedar | D | MI | One of 432 voting members in the Clerk’s list of 2026-12-03 | 35 | 742.00 | 742.00 | 0.00 | 0.00 | 0.00 | ChatGPT | 2023-10-11 | 2026-09-18 |
| V000138 | Eugene Simon Vindman | member | Member’s office | V000138 | vindman | D | VA | One of 432 voting members in the Clerk’s list of 2026-12-03 | 6 | 742.00 | 742.00 | 0.00 | 0.00 | 0.00 | ChatGPT | 2025-06-12 | 2026-01-13 |
| K000375 | William R. Keating | member | Member’s office | K000375 | keating | D | MA | One of 432 voting members in the Clerk’s list of 2026-12-03 | 34 | 720.80 | 720.80 | 0.00 | 0.00 | 0.00 | ChatGPT | 2023-09-19 | 2026-07-22 |
| M001204 | Daniel Meuser | member | Member’s office | M001204 | meuser | R | PA | One of 432 voting members in the Clerk’s list of 2026-12-03 | 34 | 720.80 | 720.80 | 0.00 | 0.00 | 0.00 | ChatGPT | 2025-03-06 | 2026-09-16 |
| T000472 | Mark Takano | member | Member’s office | T000472 | takano | D | CA | One of 432 voting members in the Clerk’s list of 2026-12-03 | 34 | 720.80 | 720.80 | 0.00 | 0.00 | 0.00 | ChatGPT | 2023-06-26 | 2026-03-03 |
| office-of-congressional-ethics | Office of Congressional Ethics | house | Other House office or account |  |  |  |  |  | 3 | 640.00 | 640.00 | 0.00 | 0.00 | 0.00 | ChatGPT | 2024-07-09 | 2024-08-05 |
| S001214 | W. Gregory Steube | member | Member’s office | S001214 | steube | R | FL | One of 432 voting members in the Clerk’s list of 2026-12-03 | 1 | 636.00 | 636.00 | 0.00 | 0.00 | 0.00 | ChatGPT | 2026-03-25 | 2026-03-25 |
| M001196 | Seth Moulton | member | Member’s office | M001196 | moulton | D | MA | One of 432 voting members in the Clerk’s list of 2026-12-03 | 31 | 634.75 | 528.75 | 106.00 | 0.00 | 0.00 | ChatGPT and Claude | 2024-05-08 | 2026-09-24 |
| N000026 | Troy E. Nehls | member | Member’s office | N000026 | nehls | R | TX | One of 432 voting members in the Clerk’s list of 2026-12-03 | 2 | 600.00 | 0.00 | 0.00 | 600.00 | 0.00 | another tool | 2025-05-12 | 2026-05-27 |
| I000058 | Glenn Ivey | member | Member’s office | I000058 | ivey | D | MD | One of 432 voting members in the Clerk’s list of 2026-12-03 | 28 | 564.80 | 564.80 | 0.00 | 0.00 | 0.00 | ChatGPT | 2023-10-02 | 2026-09-15 |
| veterans-affairs-committee | Veterans’ Affairs Committee | committee | House committee |  |  |  |  |  | 3 | 556.49 | 0.00 | 556.49 | 0.00 | 0.00 | Claude | 2026-07-23 | 2026-09-10 |
| B001300 | Nanette Diaz Barragán | member | Member’s office | B001300 | barragan | D | CA | One of 432 voting members in the Clerk’s list of 2026-12-03 | 26 | 551.20 | 551.20 | 0.00 | 0.00 | 0.00 | ChatGPT | 2024-04-11 | 2026-09-11 |
| L000601 | Greg Landsman | member | Member’s office | L000601 | landsman | D | OH | One of 432 voting members in the Clerk’s list of 2026-12-03 | 26 | 551.20 | 551.20 | 0.00 | 0.00 | 0.00 | ChatGPT | 2024-04-02 | 2026-09-22 |
| B001257 | Gus M. Bilirakis | member | Member’s office | B001257 | bilirakis | R | FL | One of 432 voting members in the Clerk’s list of 2026-12-03 | 27 | 540.00 | 540.00 | 0.00 | 0.00 | 0.00 | ChatGPT | 2023-08-24 | 2025-11-19 |
| B001307 | James R. Baird | member | Member’s office | B001307 | baird | R | IN | One of 432 voting members in the Clerk’s list of 2026-12-03 | 14 | 508.80 | 508.80 | 0.00 | 0.00 | 0.00 | ChatGPT | 2025-09-30 | 2026-09-24 |
| B001318 | Becca Balint | member | Member’s office | B001318 | balint | D | VT | One of 432 voting members in the Clerk’s list of 2026-12-03 | 24 | 508.80 | 508.80 | 0.00 | 0.00 | 0.00 | ChatGPT | 2024-05-13 | 2026-09-10 |
| G000597 | Andrew R. Garbarino | member | Member’s office | G000597 | garbarino | R | NY | One of 432 voting members in the Clerk’s list of 2026-12-03 | 24 | 508.80 | 508.80 | 0.00 | 0.00 | 0.00 | ChatGPT | 2024-10-07 | 2026-09-03 |
| C001091 | Joaquin Castro | member | Member’s office | C001091 | castro | D | TX | One of 432 voting members in the Clerk’s list of 2026-12-03 | 24 | 507.60 | 507.60 | 0.00 | 0.00 | 0.00 | ChatGPT | 2023-09-14 | 2025-09-02 |
| F000446 | Randy Feenstra | member | Member’s office | F000446 | feenstra | R | IA | One of 432 voting members in the Clerk’s list of 2026-12-03 | 23 | 487.60 | 487.60 | 0.00 | 0.00 | 0.00 | ChatGPT | 2024-07-08 | 2026-06-12 |
| K000391 | Raja Krishnamoorthi | member | Member’s office | K000391 | krishnamoorthi | D | IL | One of 432 voting members in the Clerk’s list of 2026-12-03 | 23 | 487.60 | 487.60 | 0.00 | 0.00 | 0.00 | ChatGPT | 2024-10-10 | 2026-09-15 |
| S001226 | Andrea Salinas | member | Member’s office | S001226 | salinas | D | OR | One of 432 voting members in the Clerk’s list of 2026-12-03 | 22 | 487.60 | 487.60 | 0.00 | 0.00 | 0.00 | ChatGPT | 2024-06-06 | 2025-12-03 |
| transportation-and-infrastructure-committee | Transportation and Infrastructure Committee | committee | House committee |  |  |  |  |  | 6 | 477.00 | 477.00 | 0.00 | 0.00 | 0.00 | ChatGPT | 2025-05-21 | 2025-11-19 |
| F000462 | Lois Frankel | member | Member’s office | F000462 | frankel | D | FL | One of 432 voting members in the Clerk’s list of 2026-12-03 | 22 | 466.40 | 466.40 | 0.00 | 0.00 | 0.00 | ChatGPT | 2025-02-03 | 2026-09-17 |
| M001219 | James C. Moylan | member | Member’s office | M001219 |  | R | GU | Delegate in the Clerk’s list of 2026-12-03 | 9 | 460.40 | 248.40 | 212.00 | 0.00 | 0.00 | ChatGPT and Claude | 2026-02-27 | 2026-09-29 |
| N000002 | Jerrold Nadler | member | Member’s office | N000002 | nadler | D | NY | One of 432 voting members in the Clerk’s list of 2026-12-03 | 3 | 452.92 | 0.00 | 452.92 | 0.00 | 0.00 | Claude | 2025-02-27 | 2026-02-24 |
| B001287 | Ami Bera | member | Member’s office | B001287 | bera | D | CA | One of 432 voting members in the Clerk’s list of 2026-12-03 | 21 | 445.20 | 445.20 | 0.00 | 0.00 | 0.00 | ChatGPT | 2025-01-21 | 2026-09-15 |
| H001047 | James A. Himes | member | Member’s office | H001047 | himes | D | CT | One of 432 voting members in the Clerk’s list of 2026-12-03 | 5 | 437.75 | 0.00 | 437.75 | 0.00 | 0.00 | Claude | 2026-07-28 | 2026-08-27 |
| B001326 | Janelle S. Bynum | member | Member’s office | B001326 | bynum | D | OR | One of 432 voting members in the Clerk’s list of 2026-12-03 | 1 | 425.00 | 425.00 | 0.00 | 0.00 | 0.00 | ChatGPT | 2026-09-11 | 2026-09-11 |
| B001292 | Donald S. Beyer, Jr. | member | Member’s office | B001292 | beyer | D | VA | One of 432 voting members in the Clerk’s list of 2026-12-03 | 20 | 412.00 | 412.00 | 0.00 | 0.00 | 0.00 | ChatGPT | 2025-01-10 | 2025-11-20 |
| G000585 | Jimmy Gomez | member | Member’s office | G000585 | gomez | D | CA | Not in the Clerk’s list of 2026-12-03 | 19 | 402.80 | 402.80 | 0.00 | 0.00 | 0.00 | ChatGPT | 2025-03-18 | 2026-09-28 |
| M001163 | Doris O. Matsui | member | Member’s office | M001163 | matsui | D | CA | One of 432 voting members in the Clerk’s list of 2026-12-03 | 18 | 381.60 | 381.60 | 0.00 | 0.00 | 0.00 | ChatGPT | 2026-02-04 | 2026-09-18 |
| V000136 | Gabe Vasquez | member | Member’s office | V000136 | vasquez | D | NM | One of 432 voting members in the Clerk’s list of 2026-12-03 | 17 | 360.40 | 360.40 | 0.00 | 0.00 | 0.00 | ChatGPT | 2026-01-30 | 2026-09-25 |
| B001309 | Tim Burchett | member | Member’s office | B001309 | burchett | R | TN | One of 432 voting members in the Clerk’s list of 2026-12-03 | 16 | 349.60 | 349.60 | 0.00 | 0.00 | 0.00 | ChatGPT | 2025-06-30 | 2026-09-15 |
| H001090 | Josh Harder | member | Member’s office | H001090 | harder | D | CA | One of 432 voting members in the Clerk’s list of 2026-12-03 | 16 | 339.20 | 339.20 | 0.00 | 0.00 | 0.00 | ChatGPT | 2026-02-25 | 2026-09-17 |
| K000389 | Ro Khanna | member | Member’s office | K000389 | khanna | D | CA | One of 432 voting members in the Clerk’s list of 2026-12-03 | 16 | 339.20 | 339.20 | 0.00 | 0.00 | 0.00 | ChatGPT | 2025-06-02 | 2026-09-22 |
| L000607 | Sam T. Liccardo | member | Member’s office | L000607 | liccardo | D | CA | One of 432 voting members in the Clerk’s list of 2026-12-03 | 16 | 339.20 | 339.20 | 0.00 | 0.00 | 0.00 | ChatGPT | 2025-05-07 | 2026-09-18 |
| M001226 | Robert Menendez | member | Member’s office | M001226 | menendez | D | NJ | One of 432 voting members in the Clerk’s list of 2026-12-03 | 16 | 339.20 | 339.20 | 0.00 | 0.00 | 0.00 | ChatGPT | 2025-05-27 | 2026-09-25 |
| S000929 | Victoria Spartz | member | Member’s office | S000929 | spartz | R | IN | One of 432 voting members in the Clerk’s list of 2026-12-03 | 16 | 320.00 | 320.00 | 0.00 | 0.00 | 0.00 | ChatGPT | 2025-05-12 | 2026-09-29 |
| M001217 | Jared Moskowitz | member | Member’s office | M001217 | moskowitz | D | FL | One of 432 voting members in the Clerk’s list of 2026-12-03 | 6 | 315.34 | 315.34 | 0.00 | 0.00 | 0.00 | ChatGPT | 2025-05-28 | 2025-11-19 |
| G000578 | Matt Gaetz | member | Member’s office | G000578 |  | R | FL | Not in the Clerk’s list of 2026-12-03 | 15 | 300.00 | 300.00 | 0.00 | 0.00 | 0.00 | ChatGPT | 2023-08-07 | 2024-10-16 |
| energy-and-commerce-committee | Energy and Commerce Committee | committee | House committee |  |  |  |  |  | 14 | 296.80 | 296.80 | 0.00 | 0.00 | 0.00 | ChatGPT | 2025-07-24 | 2026-09-14 |
| C001090 | Matt Cartwright | member | Member’s office | C001090 |  | D | PA | Not in the Clerk’s list of 2026-12-03 | 13 | 275.60 | 275.60 | 0.00 | 0.00 | 0.00 | ChatGPT | 2023-12-27 | 2024-11-06 |
| F000476 | Maxwell Frost | member | Member’s office | F000476 | frost | D | FL | One of 432 voting members in the Clerk’s list of 2026-12-03 | 13 | 275.60 | 169.60 | 106.00 | 0.00 | 0.00 | ChatGPT and Claude | 2026-03-20 | 2026-09-29 |
| M001241 | Dave Min | member | Member’s office | M001241 | min | D | CA | One of 432 voting members in the Clerk’s list of 2026-12-03 | 13 | 275.60 | 275.60 | 0.00 | 0.00 | 0.00 | ChatGPT | 2025-09-23 | 2026-09-23 |
| V000129 | David G. Valadao | member | Member’s office | V000129 | valadao | R | CA | One of 432 voting members in the Clerk’s list of 2026-12-03 | 13 | 275.60 | 275.60 | 0.00 | 0.00 | 0.00 | ChatGPT | 2025-09-10 | 2026-09-08 |
| L000557 | John B. Larson | member | Member’s office | L000557 | larson | D | CT | One of 432 voting members in the Clerk’s list of 2026-12-03 | 12 | 254.40 | 254.40 | 0.00 | 0.00 | 0.00 | ChatGPT | 2025-10-06 | 2026-08-27 |
| S001183 | David Schweikert | member | Member’s office | S001183 | schweikert | R | AZ | One of 432 voting members in the Clerk’s list of 2026-12-03 | 12 | 254.40 | 254.40 | 0.00 | 0.00 | 0.00 | ChatGPT | 2025-04-25 | 2026-03-20 |
| S001216 | Kim Schrier | member | Member’s office | S001216 | schrier | D | WA | One of 432 voting members in the Clerk’s list of 2026-12-03 | 12 | 254.40 | 0.00 | 254.40 | 0.00 | 0.00 | Claude | 2025-08-26 | 2026-09-16 |
| D000230 | Donald G. Davis | member | Member’s office | D000230 | davis | D | NC | One of 432 voting members in the Clerk’s list of 2026-12-03 | 12 | 250.80 | 250.80 | 0.00 | 0.00 | 0.00 | ChatGPT | 2023-08-28 | 2026-09-03 |
| H001095 | Wesley Hunt | member | Member’s office | H001095 | hunt | R | TX | One of 432 voting members in the Clerk’s list of 2026-12-03 | 8 | 249.10 | 0.00 | 249.10 | 0.00 | 0.00 | Claude | 2026-07-07 | 2026-09-24 |
| O000175 | Andrew Ogles | member | Member’s office | O000175 | ogles | R | TN | One of 432 voting members in the Clerk’s list of 2026-12-03 | 11 | 233.20 | 233.20 | 0.00 | 0.00 | 0.00 | ChatGPT | 2025-11-22 | 2026-09-14 |
| K000400 | Sydney Kamlager-Dove | member | Member’s office | K000400 | kamlagerdove | D | CA | One of 432 voting members in the Clerk’s list of 2026-12-03 | 1 | 212.00 | 0.00 | 212.00 | 0.00 | 0.00 | Claude | 2026-05-27 | 2026-05-27 |
| M001231 | John W. Mannion | member | Member’s office | M001231 | mannion | D | NY | One of 432 voting members in the Clerk’s list of 2026-12-03 | 1 | 212.00 | 0.00 | 212.00 | 0.00 | 0.00 | Claude | 2026-07-29 | 2026-07-29 |
| agriculture-committee | Agriculture Committee | committee | House committee |  |  |  |  |  | 10 | 212.00 | 212.00 | 0.00 | 0.00 | 0.00 | ChatGPT | 2025-12-18 | 2026-09-15 |
| clerk-of-the-house | Clerk of the House | house | Other House office or account |  |  |  |  |  | 1 | 212.00 | 0.00 | 212.00 | 0.00 | 0.00 | Claude | 2026-08-25 | 2026-08-25 |
| legislative-counsel | Legislative Counsel | house | Other House office or account |  |  |  |  |  | 1 | 212.00 | 0.00 | 212.00 | 0.00 | 0.00 | Claude | 2026-07-17 | 2026-07-17 |
| stationery-account | Stationery account | house | Other House office or account |  |  |  |  |  | 9 | 190.80 | 0.00 | 190.80 | 0.00 | 0.00 | Claude | 2025-09-18 | 2026-08-13 |
| P000096 | Bill Pascrell, Jr. | member | Member’s office | P000096 |  | D | NJ | Not in the Clerk’s list of 2026-12-03 | 9 | 180.00 | 180.00 | 0.00 | 0.00 | 0.00 | ChatGPT | 2024-02-22 | 2024-10-21 |
| B001297 | Ken Buck | member | Member’s office | B001297 |  | R | CO | Not in the Clerk’s list of 2026-12-03 | 8 | 169.60 | 169.60 | 0.00 | 0.00 | 0.00 | ChatGPT | 2023-07-18 | 2024-04-10 |
| C001080 | Judy Chu | member | Member’s office | C001080 | chu | D | CA | One of 432 voting members in the Clerk’s list of 2026-12-03 | 7 | 169.60 | 0.00 | 169.60 | 0.00 | 0.00 | Claude | 2026-06-29 | 2026-09-22 |
| V000134 | Beth Van Duyne | member | Member’s office | V000134 | vanduyne | R | TX | One of 432 voting members in the Clerk’s list of 2026-12-03 | 8 | 169.60 | 169.60 | 0.00 | 0.00 | 0.00 | ChatGPT | 2025-03-14 | 2025-11-24 |
| H001101 | Pat Harrigan | member | Member’s office | H001101 | harrigan | R | NC | One of 432 voting members in the Clerk’s list of 2026-12-03 | 6 | 127.20 | 21.20 | 106.00 | 0.00 | 0.00 | ChatGPT and Claude | 2026-04-24 | 2026-08-26 |
| N000190 | Ralph Norman | member | Member’s office | N000190 | norman | R | SC | One of 432 voting members in the Clerk’s list of 2026-12-03 | 6 | 127.20 | 127.20 | 0.00 | 0.00 | 0.00 | ChatGPT | 2025-09-18 | 2026-02-26 |
| R000606 | Jamie Raskin | member | Member’s office | R000606 | raskin | D | MD | One of 432 voting members in the Clerk’s list of 2026-12-03 | 6 | 127.20 | 0.00 | 127.20 | 0.00 | 0.00 | Claude | 2026-05-18 | 2026-09-24 |
| B001278 | Suzanne Bonamici | member | Member’s office | B001278 | bonamici | D | OR | One of 432 voting members in the Clerk’s list of 2026-12-03 | 6 | 126.00 | 0.00 | 126.00 | 0.00 | 0.00 | Claude | 2026-04-17 | 2026-09-08 |
| majority-whip | Majority Whip | leadership | Party leadership office |  |  |  |  |  | 1 | 125.00 | 0.00 | 125.00 | 0.00 | 0.00 | Claude | 2026-09-08 | 2026-09-08 |
| C001114 | John R. Curtis | member | Member’s office | C001114 | curtis | R | UT | Not in the Clerk’s list of 2026-12-03 | 5 | 106.00 | 106.00 | 0.00 | 0.00 | 0.00 | ChatGPT | 2024-10-21 | 2025-02-24 |
| F000477 | Valerie P. Foushee | member | Member’s office | F000477 | foushee | D | NC | One of 432 voting members in the Clerk’s list of 2026-12-03 | 5 | 106.00 | 106.00 | 0.00 | 0.00 | 0.00 | ChatGPT | 2026-05-05 | 2026-09-11 |
| B001327 | Robert P. Bresnahan, Jr. | member | Member’s office | B001327 | bresnahan | R | PA | One of 432 voting members in the Clerk’s list of 2026-12-03 | 3 | 63.60 | 63.60 | 0.00 | 0.00 | 0.00 | ChatGPT | 2025-09-19 | 2025-11-20 |
| S000185 | Robert C. "Bobby" Scott | member | Member’s office | S000185 | scott-va | D | VA | One of 432 voting members in the Clerk’s list of 2026-12-03 | 3 | 63.60 | 63.60 | 0.00 | 0.00 | 0.00 | ChatGPT | 2026-07-06 | 2026-09-02 |
| H001066 | Steven Horsford | member | Member’s office | H001066 | horsford | D | NV | One of 432 voting members in the Clerk’s list of 2026-12-03 | 3 | 60.00 | 60.00 | 0.00 | 0.00 | 0.00 | ChatGPT | 2024-12-26 | 2025-03-06 |
| M001195 | Alexander X. Mooney | member | Member’s office | M001195 |  | R | WV | Not in the Clerk’s list of 2026-12-03 | 2 | 42.40 | 42.40 | 0.00 | 0.00 | 0.00 | ChatGPT | 2024-07-25 | 2024-08-15 |
| M001218 | Richard McCormick | member | Member’s office | M001218 | mccormick-ga | R | GA | One of 432 voting members in the Clerk’s list of 2026-12-03 | 2 | 42.40 | 42.40 | 0.00 | 0.00 | 0.00 | ChatGPT | 2026-08-12 | 2026-09-17 |
| W000788 | Nikema Williams | member | Member’s office | W000788 | williams | D | GA | One of 432 voting members in the Clerk’s list of 2026-12-03 | 2 | 42.40 | 42.40 | 0.00 | 0.00 | 0.00 | ChatGPT | 2024-12-12 | 2025-02-26 |
| G000593 | Carlos A. Gimenez | member | Member’s office | G000593 | gimenez | R | FL | One of 432 voting members in the Clerk’s list of 2026-12-03 | 2 | 40.00 | 40.00 | 0.00 | 0.00 | 0.00 | ChatGPT | 2026-08-14 | 2026-09-18 |
| E000298 | Ron Estes | member | Member’s office | E000298 | estes | R | KS | One of 432 voting members in the Clerk’s list of 2026-12-03 | 1 | 21.20 | 21.20 | 0.00 | 0.00 | 0.00 | ChatGPT | 2025-12-10 | 2025-12-10 |
| J000309 | Jonathan L. Jackson | member | Member’s office | J000309 | jackson | D | IL | One of 432 voting members in the Clerk’s list of 2026-12-03 | 1 | 21.20 | 0.00 | 21.20 | 0.00 | 0.00 | Claude | 2026-09-28 | 2026-09-28 |
| M001188 | Grace Meng | member | Member’s office | M001188 | meng | D | NY | One of 432 voting members in the Clerk’s list of 2026-12-03 | 1 | 21.20 | 21.20 | 0.00 | 0.00 | 0.00 | ChatGPT | 2025-05-07 | 2025-05-07 |
| S001201 | Thomas R. Suozzi | member | Member’s office | S001201 | suozzi | D | NY | One of 432 voting members in the Clerk’s list of 2026-12-03 | 1 | 21.20 | 0.00 | 21.20 | 0.00 | 0.00 | Claude | 2026-09-11 | 2026-09-11 |
| D000635 | Maxine Dexter | member | Member’s office | D000635 | dexter | D | OR | One of 432 voting members in the Clerk’s list of 2026-12-03 | 1 | 20.00 | 0.00 | 20.00 | 0.00 | 0.00 | Claude | 2026-09-11 | 2026-09-11 |
| house-information-resources | House Information Resources | central | House-wide, by the House’s computer office |  |  |  |  |  | 2 | 0.00 | 0.00 | 0.00 | 0.00 | 2942160.00 | Copilot | 2025-08-13 | 2026-07-09 |
