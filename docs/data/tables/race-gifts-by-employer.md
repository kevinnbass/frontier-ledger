# Races with gifts and AI committees’ spending, by employer

Table `race-gifts-by-employer` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One employer, with the number of races where people who name it gave to a candidate and AI committees spent money.

Note: The rule is the same for all four employers. The two shares compare seats with and without the committees’ spending, by one test without ballots. Far more people name Google or Meta, and most of their gifts are small. AI committees are the eleven of the table ai-political-committees.

- Rows: 4
- CSV: [race-gifts-by-employer.csv](race-gifts-by-employer.csv)
- Key: `employer_key`
- Shown on the site at: `#/analysis/gifts-and-ads-in-one-race`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| employer_key | id | Short key of the employer. |
| employer | string | Employer these people name on the filings. Google includes Alphabet, DeepMind, Waymo and YouTube. Meta includes Facebook. |
| races_with_ads | integer | Races for Congress in 2026 with independent spending by the listed AI committees. |
| races_with_gifts | integer | Those in which people who name this employer also gave to a candidate who stood, by Election Day and after refunds. A gift counts when it went to the candidate’s own campaign or to a joint fund with no other candidate’s campaign. |
| same_side_only | integer | Races where every dollar the committees spent was for a candidate these people gave to or against someone on the same ballot. |
| same_side_and_other_primary | integer | Races where that holds on every shared ballot, and a committee also spent in the primary or runoff of a party to which none of the candidates given to belongs. |
| both_sides | integer | Races with spending on the same side and on the other side. |
| other_side_only | integer | Races where all spending on a shared ballot was against a candidate these people gave to or for an opponent. |
| no_shared_ballot | integer | Races where the committees spent only on people who never shared a ballot with the candidate given to. |
| not_settled | integer | Races where no official page read here shows whether the candidate shared a ballot. They are not part of races_with_gifts. |
| any_same_side | integer | same_side_only, same_side_and_other_primary and both_sides together. |
| any_other_side | integer | Other side only and both sides together. |
| races_with_gifts_any_day | integer | Races with gifts when those after November 3, 2026 are counted too. |
| seats_with_ads | integer | House and Senate seats of 2026 where the listed committees spent. |
| seats_with_ads_and_gifts | integer | Those where people who name this employer gave to any candidate on file. No ballot is checked, so the number can be higher than races_with_gifts. |
| share_with_ads | number | seats_with_ads_and_gifts divided by seats_with_ads. |
| seats_with_ads_and_1000 | integer | seats_with_ads_and_gifts when only candidates who received $1,000 or more in all from these people count. |
| share_with_ads_1000 | number | seats_with_ads_and_1000 divided by seats_with_ads. |
| seats_without_ads | integer | House and Senate seats of 2026 with a candidate on file where the listed committees reported no spending. |
| seats_without_ads_and_gifts | integer | Those where people who name this employer gave to any candidate on file, counted in the same way. |
| share_without_ads | number | seats_without_ads_and_gifts divided by seats_without_ads. |
| seats_without_ads_and_1000 | integer | seats_without_ads_and_gifts when only candidates who received $1,000 or more in all from these people count. |
| share_without_ads_1000 | number | seats_without_ads_and_1000 divided by seats_without_ads. |
| candidates | integer | Candidates in those races who received gifts. |
| givers | integer | Number of people. One first and last name counts once, and clear spellings of one name are joined by rule. A few people may still stand twice. |
| gifts_usd | usd | Their gifts after refunds. The people gave, not the company. The sum of direct_usd and joint_funds_usd. |
| direct_usd | usd | The part paid straight to the candidates’ own campaigns. |
| joint_funds_usd | usd | The part paid to joint funds with one candidate’s campaign. Part of such a gift can go to a party or another committee. |
| gifts | integer | Number of gifts. |
| gifts_under_200 | integer | Gifts below $200. |
| gifts_under_1000 | integer | Gifts below $1,000. |
| gifts_under_3500 | integer | Gifts below $3,500, the limit for one person and one election. |
| races_from_200 | integer | Races where at least one candidate received $200 or more in all from these people. |
| races_from_1000 | integer | The same with $1,000 or more. |
| races_from_3500 | integer | The same with $3,500 or more. |
| gift_first_races | integer | Races where the first gift came before the first spending by a listed committee. Gifts are counted from January 1, 2025. The first spending came in December 2025. |
| gift_after_same_side_races | integer | Races where the first gift to a candidate with spending on the same side came after the last of that spending. |
| direct_races_with_gifts | integer | races_with_gifts when only gifts paid straight to campaigns count. |
| direct_same_side_only | integer | same_side_only when only gifts paid straight to campaigns count. |
| direct_same_side_and_other_primary | integer | same_side_and_other_primary when only gifts paid straight to campaigns count. |
| direct_candidates | integer | candidates when only gifts paid straight to campaigns count. |
| own_aim_races_with_ads | integer | races_with_ads without the three committees listed only because a nonprofit with an AI policy aim gave most of their money. |
| own_aim_races_with_gifts | integer | races_with_gifts without those three committees. |
| own_aim_same_side_only | integer | same_side_only without those three committees. |
| own_aim_same_side_and_other_primary | integer | same_side_and_other_primary without those three committees. |
| same_side_races | list | Race keys behind same_side_only. A vertical bar separates values. |
| same_side_and_other_primary_races | list | Race keys behind same_side_and_other_primary. |
| both_sides_races | list | Race keys behind both_sides. |
| other_side_races | list | Race keys behind other_side_only. |
| no_shared_ballot_races | list | Race keys behind no_shared_ballot. |
| not_settled_races | list | Race keys behind not_settled. |

## Rows

All 4 rows.

| employer_key | employer | races_with_ads | races_with_gifts | same_side_only | same_side_and_other_primary | both_sides | other_side_only | no_shared_ballot | not_settled | any_same_side | any_other_side | races_with_gifts_any_day | seats_with_ads | seats_with_ads_and_gifts | share_with_ads | seats_with_ads_and_1000 | share_with_ads_1000 | seats_without_ads | seats_without_ads_and_gifts | share_without_ads | seats_without_ads_and_1000 | share_without_ads_1000 | candidates | givers | gifts_usd | direct_usd | joint_funds_usd | gifts | gifts_under_200 | gifts_under_1000 | gifts_under_3500 | races_from_200 | races_from_1000 | races_from_3500 | gift_first_races | gift_after_same_side_races | direct_races_with_gifts | direct_same_side_only | direct_same_side_and_other_primary | direct_candidates | own_aim_races_with_ads | own_aim_races_with_gifts | own_aim_same_side_only | own_aim_same_side_and_other_primary | same_side_races | same_side_and_other_primary_races | both_sides_races | other_side_races | no_shared_ballot_races | not_settled_races |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| anthropic | Anthropic | 69 | 41 | 28 | 4 | 6 | 0 | 3 | 0 | 38 | 6 | 48 | 69 | 41 | 0.594203 | 39 | 0.565217 | 401 | 184 | 0.458853 | 172 | 0.428928 | 49 | 141 | 1929273.66 | 1163973.66 | 765300.00 | 464 | 55 | 105 | 146 | 41 | 39 | 39 | 31 | 9 | 35 | 21 | 4 | 41 | 63 | 37 | 24 | 4 | H-CA-11\|H-CO-8\|S-OK\|S-LA\|H-UT-1\|H-UT-3\|H-NY-25\|H-CA-19\|H-OH-7\|H-CA-23\|H-TX-33\|H-OH-13\|H-NV-4\|S-WY\|S-AL\|H-NY-9\|H-WA-10\|S-NE\|H-PA-7\|S-SD\|S-TN\|S-WV\|H-TX-1\|H-PA-14\|H-IN-2\|H-TX-15\|S-TX\|H-NE-2 | H-FL-25\|H-AZ-1\|H-MT-1\|H-NC-1 | H-NY-12\|S-SC\|H-NC-4\|H-MA-6\|H-FL-15\|S-OH |  | H-TX-35\|H-AL-2\|H-GA-11 |  |
| openai | OpenAI | 69 | 27 | 14 | 4 | 5 | 3 | 1 | 0 | 23 | 8 | 27 | 69 | 27 | 0.391304 | 20 | 0.289855 | 401 | 109 | 0.271820 | 65 | 0.162095 | 35 | 102 | 322647.24 | 304847.24 | 17800.00 | 216 | 93 | 135 | 157 | 26 | 20 | 15 | 22 | 4 | 27 | 14 | 4 | 34 | 63 | 23 | 11 | 4 | H-CA-11\|H-CO-8\|H-UT-1\|H-NY-25\|H-NJ-8\|H-OH-7\|H-CA-23\|H-NV-4\|H-NY-9\|S-NE\|S-SD\|S-OH\|H-TX-15\|H-NE-2 | H-FL-25\|H-AZ-1\|H-MT-1\|H-NC-1 | H-NY-12\|S-SC\|H-MA-6\|H-PA-7\|S-TX | H-NC-4\|H-IL-8\|S-MS | H-TX-35 |  |
| google | Google | 69 | 60 | 13 | 2 | 20 | 16 | 9 | 3 | 35 | 36 | 60 | 69 | 64 | 0.927536 | 43 | 0.623188 | 401 | 334 | 0.832918 | 201 | 0.501247 | 114 | 2446 | 1181211.05 | 1128215.61 | 52995.44 | 5963 | 5148 | 5646 | 5832 | 49 | 41 | 31 | 52 | 1 | 60 | 13 | 2 | 113 | 63 | 55 | 12 | 2 | H-CA-34\|H-OH-7\|H-TX-8\|H-CA-23\|H-OH-13\|H-NV-4\|H-NY-9\|H-WA-10\|S-NE\|S-SD\|S-TN\|S-WV\|H-TX-15 | H-AZ-1\|H-MT-1 | H-NY-12\|S-SC\|H-CA-11\|H-CO-8\|H-FL-25\|H-UT-1\|H-NC-1\|H-NY-15\|H-TX-9\|S-KY\|H-MA-6\|H-CA-19\|S-MT\|H-TX-33\|H-MI-11\|H-PA-7\|H-FL-15\|S-OH\|S-TX\|H-NE-2 | H-NC-4\|H-TX-35\|H-IL-2\|S-LA\|H-IL-8\|H-WA-4\|H-GA-11\|H-NY-13\|H-GA-14\|S-MS\|H-PA-13\|H-GA-7\|H-GA-3\|H-TX-1\|H-PA-14\|H-FL-8 | H-UT-3\|H-GA-1\|H-AL-2\|H-TX-10\|S-WY\|S-AL\|H-TN-6\|H-GA-10\|H-IA-4 | S-OK\|H-AZ-4\|H-IN-2 |
| meta | Meta | 69 | 48 | 13 | 3 | 17 | 10 | 5 | 1 | 33 | 27 | 48 | 69 | 50 | 0.724638 | 23 | 0.333333 | 401 | 216 | 0.538653 | 115 | 0.286783 | 80 | 1081 | 341074.31 | 307156.11 | 33918.20 | 2324 | 2046 | 2235 | 2301 | 43 | 22 | 11 | 41 | 5 | 48 | 13 | 3 | 78 | 63 | 43 | 13 | 3 | H-CA-34\|H-NY-25\|H-CA-19\|H-OH-7\|H-CA-23\|H-OH-13\|H-NV-4\|H-WA-10\|S-NE\|S-SD\|S-TN\|S-WV\|H-FL-15 | H-AZ-1\|H-MT-1\|H-NC-1 | H-NY-12\|S-SC\|H-CA-11\|H-CO-8\|H-FL-25\|H-IL-8\|H-UT-1\|H-NY-15\|H-MA-6\|H-GA-14\|H-TX-33\|H-MI-11\|H-PA-7\|S-OH\|H-TX-15\|S-TX\|H-NE-2 | H-NC-4\|H-IL-2\|S-LA\|H-TX-9\|S-KY\|H-WA-4\|H-NY-13\|S-MT\|S-MS\|H-FL-8 | H-TX-35\|H-AL-2\|H-TX-10\|S-AL\|H-TN-6 | S-OK |
