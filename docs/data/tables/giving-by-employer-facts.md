# Sources for the employer figures

Table `giving-by-employer-facts` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One value from a study entry on selected employers, with its source and how the site obtained it.

Note: The site copies selected rows from WG2's limits_facts.tsv and study_facts_for_the_card.tsv, including the latter's keys with study_ prefixes. Other values come from WG2's picture text, claim, limits and largest lines, the EM12 pictures' element files and EM13's README. Each build checks pinned file hashes. It compares selected figures across files. The copied facts retain the study's own source notes. The field em12_pac_end gives the last day of super PAC reports. For the donor comparison, em13_period_from gives the first eligible date, em13_roster the roster date, em13_members the roster size, em13_archive the archive date and em13_conduit the conduit cutoff.

- Rows: 110
- CSV: [giving-by-employer-facts.csv](giving-by-employer-facts.csv)
- Key: `fact`
- Shown on the site at: `#/industry/giving`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| fact | id | Unique key, taken from WG2's selected limit rows, prefixed with study_ for its study facts or assigned by the site for extracted and calculated values. |
| value | string | Value as text, including amounts, counts, dates, names and wording from the study. |
| entry | string | Source entry of the gifts study. WG2 covers selected employers, EM12 the monthly pictures and EM13 the donor comparison. SITE is this site’s own list of lines counted twice and refunds. |
| file | string | The entry's file the figure is read from, as its path in the entry. |
| how | string | Source location or calculation. The EM12 cutoff comes from r2.mark in the rests_on field. EM13 coverage comes from README.md line 16. |

## Rows

All 110 rows.

| fact | value | entry | file | how |
| --- | --- | --- | --- | --- |
| unmarked_lines_all | 77 | WG2 | tables/limits_facts.tsv | tables/limits_by_employer.tsv: sum of unmarked_lines over the 21 employers |
| unmarked_dollars_all | 16310.25 | WG2 | tables/limits_facts.tsv | tables/limits_by_employer.tsv: sum of unmarked_dollars over the 21 employers |
| walmart_largest_line_amount | 500000.00 | WG2 | tables/limits_facts.tsv | tables/limits_by_employer.tsv: walmart largest_line_amount |
| walmart_largest_line_employer_field | CEO | WG2 | tables/limits_facts.tsv | tables/limits_by_employer.tsv: walmart largest_line_employer_as_filed |
| walmart_largest_line_occupation_field | Walmart | WG2 | tables/limits_facts.tsv | tables/limits_by_employer.tsv: walmart largest_line_occupation_as_filed |
| walmart_largest_line_file_line | 2017423:18 | WG2 | tables/limits_facts.tsv | tables/limits_by_employer.tsv: walmart largest_line_file_line |
| possible_doubles_all | 138574.91 | WG2 | tables/limits_facts.tsv | tables/limits_by_employer.tsv: sum of possible_doubles_bound |
| line_11c_lines | 4 | WG2 | tables/limits_facts.tsv | classes.out of the reconciliation of the two counts of Anthropic: class "line 11(c) lines", lines |
| line_11c_dollars | 20000.00 | WG2 | tables/limits_facts.tsv | classes.out of the reconciliation of the two counts of Anthropic: class "line 11(c) lines", dollars |
| memo_own_dollars | 7000.00 | WG2 | tables/limits_facts.tsv | classes.out of the reconciliation of the two counts of Anthropic: class "memo reattribution: OWN holds", dollars |
| net_part_memo | 5000.00 | WG2 | tables/limits_facts.tsv | classes.out of the reconciliation of the two counts of Anthropic: class "memo reattribution: M counts the gift" |
| net_part_refund_zip | 3500.00 | WG2 | tables/limits_facts.tsv | classes.out of the reconciliation of the two counts of Anthropic: class "refund under another ZIP M does not net" |
| net_part_doubles | 9156.38 | WG2 | tables/limits_facts.tsv | classes.out of the reconciliation of the two counts of Anthropic: class "doubles still in M" |
| net_part_doubles_lines | 3 | WG2 | tables/limits_facts.tsv | classes.out of the reconciliation of the two counts of Anthropic: class "doubles still in M", lines |
| net_part_chargeback | 500.00 | WG2 | tables/limits_facts.tsv | classes.out of the reconciliation of the two counts of Anthropic: class "chargeback M nets twice" (taken off) |
| own_count_nets_or_leaves_out | 17156.38 | WG2 | tables/limits_facts.tsv | classes.out of the reconciliation of the two counts of Anthropic: the four classes above added (5,000.00 + 3,500.00 + 9,156.38 - 500.00) |
| own_count_all | 17563030.75 | WG2 | tables/limits_facts.tsv | tables/study_facts_for_the_card.tsv: key own_count_all_usd |
| own_count_difference | 66343.62 | WG2 | tables/limits_facts.tsv | tables/study_facts_for_the_card.tsv and tables/by_employer_category.tsv: key own_count_all_usd less anthropic ALL dollars |
| first_filed_lines | 12 | WG2 | tables/limits_facts.tsv | tables/study_facts_for_the_card.tsv: key first_filed_lines |
| first_filed_dollars | 56500.00 | WG2 | tables/limits_facts.tsv | tables/study_facts_for_the_card.tsv: key first_filed_usd |
| own_members_anthropic | 7431430.40 | WG2 | tables/limits_facts.tsv | tables/study_facts_for_the_card.tsv: key own_count_members_usd |
| own_names_anthropic | 345 | WG2 | tables/limits_facts.tsv | tables/study_facts_for_the_card.tsv: key own_count_names |
| wg1_people_words | About 340 people | WG2 | tables/limits_facts.tsv | tables/study_facts_for_the_card.tsv: key own_count_title_people |
| members_row_difference | 343731.44 | WG2 | tables/limits_facts.tsv | tables/study_facts_for_the_card.tsv: key members_row_difference_usd (equal to own_count_members_usd less anthropic members) |
| roster_date | Nov. 26, 2026 | WG2 | tables/limits_facts.tsv | tables/study_facts_for_the_card.tsv: key roster_date (2026-11-26), written as month day, year |
| roster_members | 533 | WG2 | tables/limits_facts.tsv | tables/study_facts_for_the_card.tsv: key roster_date, its "read from" words "the <n> members serving on <date>" |
| joint_shared_anthropic | 509392.55 | WG2 | tables/limits_facts.tsv | tables/study_facts_for_the_card.tsv: key joint_shared_with_outside_candidates_anthropic_usd |
| joint_one_team_senate_majority | 487392.55 | WG2 | tables/limits_facts.tsv | tables/study_facts_for_the_card.tsv: key joint_shared_with_outside_candidates_anthropic_usd, its "read from" words |
| joint_grow_the_majority | 22000.00 | WG2 | tables/limits_facts.tsv | tables/study_facts_for_the_card.tsv: key joint_shared_with_outside_candidates_anthropic_usd, its "read from" words |
| joint_members_no_outside | 13125.00 | WG2 | tables/limits_facts.tsv | tables/study_facts_for_the_card.tsv: key joint_members_no_outside_candidate_anthropic_usd |
| joint_strongest_america | 13000.00 | WG2 | tables/limits_facts.tsv | tables/study_facts_for_the_card.tsv: key joint_members_no_outside_candidate_anthropic_usd, its "read from" words |
| members_set_ids | 1584 | WG2 | tables/limits_facts.tsv | MEMBERS_SET.tsv (the roster's committee ids): distinct committee_id |
| cutoff_last_name_anthropic | 3643.56 | WG2 | tables/limits_facts.tsv | tables/study_facts_for_the_card.tsv: key cutoff_last_name_anthropic_usd |
| anthropic_names_without_zip | 349 | WG2 | tables/limits_facts.tsv | tables/study_facts_for_the_card.tsv: key anthropic_names_without_zip |
| google_names_without_zip | 7111 | WG2 | tables/limits_facts.tsv | tables/study_facts_for_the_card.tsv: key google_names_without_zip |
| conduit_side_anthropic_google | 34500.00 | WG2 | tables/limits_facts.tsv | tables/study_facts_for_the_card.tsv: key conduit_anthropic_committee_google_usd (seven committee lines under google whose conduit line is under anthropic; files and lines in its "read from") |
| conduit_side_anthropic_openai | 12000.00 | WG2 | tables/limits_facts.tsv | tables/study_facts_for_the_card.tsv: key conduit_anthropic_committee_openai_usd (three committee lines under openai whose conduit line is under anthropic; files and lines in its "read from") |
| chc_bold_pac_earmarked_lines_not_mapped | 921 | WG2 | tables/limits_facts.tsv | tables/study_facts_for_the_card.tsv: key chc_bold_pac_earmarked_lines_not_mapped |
| chc_bold_pac_earmarked_usd_not_mapped | 15987.60 | WG2 | tables/limits_facts.tsv | tables/study_facts_for_the_card.tsv: key chc_bold_pac_earmarked_usd_not_mapped |
| chc_bold_pac_committee_lines_beside | 116 | WG2 | tables/limits_facts.tsv | tables/study_facts_for_the_card.tsv: key chc_bold_pac_committee_lines_beside |
| chc_bold_pac_committee_usd_beside | 6420.00 | WG2 | tables/limits_facts.tsv | tables/study_facts_for_the_card.tsv: key chc_bold_pac_committee_usd_beside |
| refunds_under_another_address_lines | 6 | WG2 | tables/limits_facts.tsv | tables/study_facts_for_the_card.tsv: key refunds_under_another_address_lines |
| refunds_under_another_address_usd | 10516.54 | WG2 | tables/limits_facts.tsv | tables/study_facts_for_the_card.tsv: key refunds_under_another_address_usd |
| refunds_under_another_address_openai_usd | 7000.00 | WG2 | tables/limits_facts.tsv | tables/study_facts_for_the_card.tsv: key refunds_under_another_address_openai_usd |
| refunds_under_another_address_microsoft_usd | 2110.54 | WG2 | tables/limits_facts.tsv | tables/study_facts_for_the_card.tsv: key refunds_under_another_address_microsoft_usd |
| refunds_under_another_address_pfizer_usd | 1200.00 | WG2 | tables/limits_facts.tsv | tables/study_facts_for_the_card.tsv: key refunds_under_another_address_pfizer_usd |
| refunds_under_another_address_jpmorgan_chase_usd | 206.00 | WG2 | tables/limits_facts.tsv | tables/study_facts_for_the_card.tsv: key refunds_under_another_address_jpmorgan_chase_usd |
| refund_netted_under_openai_file_2024825_line_210_usd | 3500.00 | WG2 | tables/limits_facts.tsv | tables/study_facts_for_the_card.tsv: key refund_netted_under_openai_file_2024825_line_210_usd |
| meta_part_of_anthropic_committee_lines_usd | 110500.00 | WG2 | tables/limits_facts.tsv | tables/study_facts_for_the_card.tsv: key meta_part_of_anthropic_committee_lines_usd |
| meta_part_names_as_filed | 1 | WG2 | tables/limits_facts.tsv | tables/study_facts_for_the_card.tsv: key meta_part_names_as_filed |
| second_sentence_five_employers_usd | 16445062.88 | WG2 | tables/limits_facts.tsv | tables/study_facts_for_the_card.tsv: key second_sentence_five_employers_usd |
| second_sentence_room_usd | 1051624.25 | WG2 | tables/limits_facts.tsv | tables/study_facts_for_the_card.tsv: key second_sentence_room_usd |
| anthropic_largest_name_net_usd | 1984183.01 | WG2 | tables/limits_facts.tsv | tables/study_facts_for_the_card.tsv: key anthropic_largest_name_net_usd |
| anthropic_largest_name_lines | 153 | WG2 | tables/limits_facts.tsv | tables/study_facts_for_the_card.tsv: key anthropic_largest_name_lines |
| anthropic_without_largest_name_usd | 15512504.12 | WG2 | tables/limits_facts.tsv | tables/study_facts_for_the_card.tsv: key anthropic_without_largest_name_usd |
| study_own_count_members_usd | 7431430.40 | WG2 | tables/study_facts_for_the_card.tsv | the public repository at commit 3b7a0f4bfd6d45ea7eabb9128cac62cddea35ac6, figures/WG1-all-federal-giving-by-people-who-name-anthropic-by-category/record/categories.tsv (sha256 65a1e9d28e82c320a3162fa9e7f115bfe11f84238b3ae15342442f8082890783), row key members, column usd |
| study_own_count_names | 345 | WG2 | tables/study_facts_for_the_card.tsv | the same file, row key total, column givers |
| study_own_count_all_usd | 17563030.75 | WG2 | tables/study_facts_for_the_card.tsv | the same file, row key total, column usd |
| study_own_count_title_people | About 340 people | WG2 | tables/study_facts_for_the_card.tsv | the same entry, elements.tsv (sha256 30cbe4f2b263d238fff0a098a7444a296e961d1dc0d209d68e5c59fb46553e1d), element title, its first three words |
| study_roster_date | 2026-11-26 | WG2 | tables/study_facts_for_the_card.tsv | the public repository, METHODS.md line 5: "The population is the 533 members serving on 2026-11-26" |
| study_members_row_difference_usd | 343731.44 | WG2 | tables/study_facts_for_the_card.tsv | 7431430.40 less 7087698.96 (tables/by_employer_category.tsv, anthropic, members) |
| study_first_filed_lines | 12 | WG2 | tables/study_facts_for_the_card.tsv | the public repository, figures/WG1-all-federal-giving-by-people-who-name-anthropic-by-category/record/donor_gifts.tsv (sha256 ef14c16c1855cfda50853ff97f12f52751f6c9f36bc3479056ff66fc97c620c6): the twelve rows whose pointer_source is amended_first_filed (nine at the campaign committee C00577999, 31500.00; three at the joint committee C00734913, 25000.00; all in the Members row of that count) |
| study_first_filed_usd | 56500.00 | WG2 | tables/study_facts_for_the_card.tsv | the same |
| study_joint_shared_with_outside_candidates_anthropic_usd | 509392.55 | WG2 | tables/study_facts_for_the_card.tsv | the frozen count, lines of employer anthropic counted in category joint_other at joint committees whose registration lists committees of members and committees of candidates outside Congress: C00897918 ONE TEAM SENATE MAJORITY 487392.55 (26 lines); C00858373 GROW THE MAJORITY 22000.00 (2 lines) |
| study_joint_members_no_outside_candidate_anthropic_usd | 13125.00 | WG2 | tables/study_facts_for_the_card.tsv | the frozen count, lines of employer anthropic counted in category members at joint committees outside the roster set whose registration lists a member committee and no candidate committee outside Congress (9 lines; the largest C00896746 STRONGEST AMERICA JFC 13000.00) |
| study_cutoff_last_name_anthropic_usd | 3643.56 | WG2 | tables/study_facts_for_the_card.tsv | two counted lines of the frozen count for one gift of 2026-08-13 to committee C00720078: the conduit's line, FEC file 2026143 line 3331259, name as filed "SohlDickstein, Jascha", ZIP code 94103; and the committee's own line, FEC file 2046400 line 96, name as filed "Sohldicks, Jascha", ZIP code 74103 |
| study_anthropic_names_without_zip | 349 | WG2 | tables/study_facts_for_the_card.tsv | the frozen count's lines: distinct last name and first name among the counted lines of employer anthropic whose amounts add to more than zero (452 when the ZIP code and state are part of the name, which is the count's key) |
| study_google_names_without_zip | 7111 | WG2 | tables/study_facts_for_the_card.tsv | the same for employer google (7690 with the ZIP code and state) |
| study_conduit_anthropic_committee_google_usd | 34500.00 | WG2 | tables/study_facts_for_the_card.tsv | the frozen count: seven committee lines counted under employer google (tables/earmarks_unpaired.tsv, reason EARMARK_CONDUIT_OTHER_EMPLOYER) whose conduit line of the same gift is counted under employer anthropic: FEC file 1937983 line 166, 15000.00 (conduit file 1953256 line 1873363); file 1943064 line 19, 5000.00 (conduit 1953256 line 1873372); file 1965606 lines 90 and 10085, 3500.00 each (conduit 1953256 line 1873361, 7000.00); file 1966670 lines 787 and 3217, 3500.00 each (conduit file 2034257 line 3560080, 7000.00); file 2027577 line 37905, 500.00 (conduit file 2034264 line 4728424); three givers by name |
| study_conduit_anthropic_committee_openai_usd | 12000.00 | WG2 | tables/study_facts_for_the_card.tsv | the same for employer openai: three committee lines: FEC file 1958064 lines 225 and 227, 3500.00 each (conduit file 1953256 line 3462677, 7000.00); file 2038118 line 3, 5000.00 (conduit file 2038132 line 2621275); two givers by name |
| study_chc_bold_pac_earmarked_lines_not_mapped | 921 | WG2 | tables/study_facts_for_the_card.tsv | the frozen count, tables/lines.tsv: lines with counted = 1 whose memo text names CHC BOLD or whose destination is C0036553; every one has category not_mapped; first FEC file 1909062 line 393400, last file 2058201 line 10376422 |
| study_chc_bold_pac_earmarked_usd_not_mapped | 15987.60 | WG2 | tables/study_facts_for_the_card.tsv | the same 921 lines, sum of amount |
| study_chc_bold_pac_committee_lines_beside | 116 | WG2 | tables/study_facts_for_the_card.tsv | the frozen count, tables/lines.tsv: lines filed by C00365536 (CHC BOLD PAC) with counted = 1 whose name, ZIP code and state equal those of one of the 921 lines; first FEC file 1896914 line 4263, last file 2059451 line 597 |
| study_chc_bold_pac_committee_usd_beside | 6420.00 | WG2 | tables/study_facts_for_the_card.tsv | the same 116 lines, sum of amount |
| study_refunds_under_another_address_lines | 6 | WG2 | tables/study_facts_for_the_card.tsv | six refund lines read in the committees' own filings at docquery.fec.gov/dcdev/posted/<file>.fec on 2026-12-19; none is a row of the frozen count (a control line of the same kind, file 2024825 line 210, is a row); the gift each refunds is counted whole: FEC file 2024825 line 136 (Schedule B line 20A, committee C00923706, Wu, Gabriel, ZIP 94158, 2026-08-06, 3500.00; file sha256 4b32f022162a3171); FEC file 1994249 line 1896 (Schedule B line 20A, committee C00907923, Wu, Gabriel, ZIP 94158, 2026-06-22, 3500.00; file sha256 7bda962fa8037360); FEC file 2026843 line 327 (Schedule B line 20A, committee C00943001, Scott, Kevin, ZIP 95031, 2026-07-21, 2110.54; file sha256 bb3763dd85c75f8c); FEC file 2023276 line 1343 (Schedule B line 20A, committee C00543983, BOURLA, ALBERT, ZIP 10001, 2026-07-09, 200.00; file sha256 8b48277706be9069); FEC file 2023276 line 1344 (Schedule B line 20A, committee C00543983, BOURLA, ALBERT, ZIP 10001, 2026-07-09, 1000.00; file sha256 8b48277706be9069); FEC file 1996044 line 194 (Schedule B line 20A, committee C00920934, Shapiro, EYtan, ZIP 10118, 2026-05-25, 206.00; file sha256 46f8e82d365c7824) |
| study_refunds_under_another_address_usd | 10516.54 | WG2 | tables/study_facts_for_the_card.tsv | the sum of the six lines above as filed |
| study_refunds_under_another_address_openai_usd | 7000.00 | WG2 | tables/study_facts_for_the_card.tsv | two of the six lines, one name (Wu, Gabriel), two gifts: FEC file 2024825 line 136 (Schedule B line 20A, committee C00923706, Wu, Gabriel, ZIP 94158, 2026-08-06, 3500.00; file sha256 4b32f022162a3171); FEC file 1994249 line 1896 (Schedule B line 20A, committee C00907923, Wu, Gabriel, ZIP 94158, 2026-06-22, 3500.00; file sha256 7bda962fa8037360) |
| study_refunds_under_another_address_microsoft_usd | 2110.54 | WG2 | tables/study_facts_for_the_card.tsv | FEC file 2026843 line 327 (Schedule B line 20A, committee C00943001, Scott, Kevin, ZIP 95031, 2026-07-21, 2110.54; file sha256 bb3763dd85c75f8c) |
| study_refunds_under_another_address_pfizer_usd | 1200.00 | WG2 | tables/study_facts_for_the_card.tsv | two of the six lines, one name: FEC file 2023276 line 1343 (Schedule B line 20A, committee C00543983, BOURLA, ALBERT, ZIP 10001, 2026-07-09, 200.00; file sha256 8b48277706be9069); FEC file 2023276 line 1344 (Schedule B line 20A, committee C00543983, BOURLA, ALBERT, ZIP 10001, 2026-07-09, 1000.00; file sha256 8b48277706be9069) |
| study_refunds_under_another_address_jpmorgan_chase_usd | 206.00 | WG2 | tables/study_facts_for_the_card.tsv | FEC file 1996044 line 194 (Schedule B line 20A, committee C00920934, Shapiro, EYtan, ZIP 10118, 2026-05-25, 206.00; file sha256 46f8e82d365c7824) |
| study_refund_netted_under_openai_file_2024825_line_210_usd | 3500.00 | WG2 | tables/study_facts_for_the_card.tsv | FEC file 2024825 line 210 (Schedule B line 20A, committee C00923706, Carlsmith, Joseph, 2026-08-06, 3500.00; file sha256 4b32f022162a3171); in the frozen count a row under openai, netted |
| study_meta_part_of_anthropic_committee_lines_usd | 110500.00 | WG2 | tables/study_facts_for_the_card.tsv | the frozen count: 25 committee lines counted under anthropic (tables/earmarks_unpaired.tsv, reason EARMARK_CONDUIT_OTHER_EMPLOYER) whose conduit line is counted under meta; one name as filed (Templeton, Adly) with two ZIP codes (98103 and 98109); largest: FEC file 1996950 line 657, 20000.00 |
| study_meta_part_names_as_filed | 1 | WG2 | tables/study_facts_for_the_card.tsv | the same 25 lines: one last name and first name, two ZIP codes |
| study_second_sentence_five_employers_usd | 16445062.88 | WG2 | tables/study_facts_for_the_card.tsv | tables/by_employer_category.tsv, rows ALL of microsoft, amazon, apple, nvidia and meta, sum of dollars |
| study_second_sentence_room_usd | 1051624.25 | WG2 | tables/study_facts_for_the_card.tsv | tables/by_employer_category.tsv: anthropic ALL 17496687.13 less the five employers' 16445062.88 |
| study_anthropic_largest_name_net_usd | 1984183.01 | WG2 | tables/study_facts_for_the_card.tsv | tables/concentration.tsv, row anthropic, column largest_name_net (share 0.113403); in the frozen count 153 lines under one last name and first name, refunds netted |
| study_anthropic_largest_name_lines | 153 | WG2 | tables/study_facts_for_the_card.tsv | the frozen count, tables/lines.tsv: lines with employer anthropic and counted = 1 under the last name and first name of tables/concentration.tsv column largest_name (143 gift lines and 10 netted refund lines) |
| study_anthropic_without_largest_name_usd | 15512504.12 | WG2 | tables/study_facts_for_the_card.tsv | anthropic ALL 17496687.13 less 1984183.01 |
| period_from | Jan. 1, 2025 | WG2 | elements.tsv | the foot of the picture: gifts dated this day or later |
| filings_received_to | Dec. 9, 2026 | WG2 | elements.tsv | the foot of the picture: filings received to this day |
| first_two_lines_count | 2 | WG2 | tables/largest_lines.tsv | rows of rank 1 and 2 of employer openai |
| first_two_lines_amount | 12500000.00 | WG2 | tables/largest_lines.tsv | column amount of each of the two rows |
| first_two_lines_date | 2025-09-12 | WG2 | tables/largest_lines.tsv | column date of both rows |
| first_two_lines_giver | Greg Brockman | WG2 | LIMITS.md | the giver as LIMITS.md names the giver; as filed in tables/largest_lines.tsv: BROCKMAN, GREG |
| first_two_lines_committee_1 | MAGA Inc. | WG2 | LIMITS.md | the committee as LIMITS.md names it, its own receipt FEC file 1930534 line 21 (tables/largest_lines.tsv) |
| first_two_lines_committee_2 | Leading the Future | WG2 | LIMITS.md | the committee as LIMITS.md names it, its own receipt FEC file 1939734 line 4 (tables/largest_lines.tsv) |
| first_as_one_payment | 14064391.02 | WG2 | LIMITS.md | the first employer's ALL dollars less one of the two lines; LIMITS.md prints it |
| claim_a2 | People who list Anthropic as their employer gave $17,496,687 in federal political gifts since the start of 2025. More than the employees of Microsoft, Amazon, Apple, Nvidia and Meta combined ($16,445,063). | WG2 | claim_A2.txt | the two sentences of the picture, the whole file |
| em12_last_months_note | Oct. and Nov. 2026: later reports can add gifts | EM12 | elements.tsv | element r1.mark, the note on the picture |
| em12_headline | Since January 2025, people who list Anthropic as their employer gave $7.4 million to sitting members of Congress and put $5.4 million into super PACs. Anthropic's own lobbying reports rose from $360,000 in the first quarter of 2025 to $2.1 million in the third quarter of 2026. | EM12 | elements.tsv | element h1, the headline of the first picture |
| em12_headline_b | Anthropic announced $40 million in donations to Public First Action, a nonprofit: $20 million on Feb. 12 and $20 million on July 21, 2026 | EM12 | elements_b.tsv | element b.h1, the headline of the second picture |
| em12_pac_end | Nov. 23, 2026 | EM12 | elements.tsv | r2.mark, rests_on, last day covered by the super PAC reports |
| em13_period_from | Jan. 1, 2025 | EM13 | README.md | line 16, earliest gift date included |
| em13_roster | Nov. 26, 2026 | EM13 | README.md | line 16, roster date |
| em13_members | 533 | EM13 | README.md | line 16, members on the roster |
| em13_archive | Dec. 3, 2026 | EM13 | README.md | line 16, matched filing archive date |
| em13_conduit | Nov. 23 | EM13 | README.md | line 16, last day covered by conduit reports |
| site_twice_lines | 299 | SITE | lines.tsv | lines of gifts the study counts twice, taken out of counted_once_usd |
| site_refunds_missed | 32 | SITE | lines.tsv | refunds the study missed in whole or in part, taken off counted_once_usd |
| site_refunds_put_back | 102 | SITE | lines.tsv | refund lines put back: refunds the study took off twice, from two reports, or although the gift counts under another employer or the check was voided |
