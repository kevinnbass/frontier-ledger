# AI measures passed without names

Table `ai-measures-passed-without-names` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One time a chamber passed an AI or chip export measure, or agreed to an amendment about AI, without recording names.

Note: A bill can stand here twice, once for each chamber. Submitted Senate amendments without a printed purpose could not be checked.

- Rows: 35
- CSV: [ai-measures-passed-without-names.csv](ai-measures-passed-without-names.csv)
- Key: `action_id`
- Shown on the site at: `#/analysis/how-congress-voted-on-ai`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| congress,bill | ai-bills | congress,bill | 26 | 9 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| action_id | id | Congress and measure, with the chamber for bills and resolutions. |
| kind | string | bill, resolution or amendment. |
| congress | integer | Number of the Congress. |
| measure | string | Number of the bill, resolution or amendment. |
| title | string | Title of the bill, or of the bill an amendment belongs to. |
| bill | string | Bill number, or the bill an amendment belongs to. |
| chamber | string | Chamber that acted. |
| action_date | date | Day of the action. |
| how | string | voice vote, unanimous consent or without objection, as the action line says. |
| rule_basis | string | Why the measure is counted here. |
| amendment_purpose | string | Official purpose or description of the amendment. Blank for bills and resolutions. |
| official_action | string | The action line of the status file, unchanged. |
| in_ai_bills_table | string | Whether the bill is in ai-bills under the title rule or as a chip export bill. Always no for amendments. |
| measure_url | url | Bill or amendment on congress.gov. |

## Rows

All 35 rows.

| action_id | kind | congress | measure | title | bill | chamber | action_date | how | rule_basis | amendment_purpose | official_action | in_ai_bills_table | measure_url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 119-s6088-senate | bill | 119 | S. 6088 | Export Controls Modernization Act of 2026 | S. 6088 | Senate | 2026-12-20 | unanimous consent | title, read as a chip export bill |  | Passed Senate: Introduced in the Senate, read twice, considered, read the third time, and passed without amendment by Unanimous Consent. | no | https://www.congress.gov/bill/119th-congress/senate-bill/6088 |
| 119-hr5584-house | bill | 119 | H.R. 5584 | LIFT AI Act | H.R. 5584 | House | 2026-12-14 | voice vote | title |  | Passed/agreed to in House: On motion to suspend the rules and pass the bill Agreed to by voice vote. (text: CR H7118) | yes | https://www.congress.gov/bill/119th-congress/house-bill/5584 |
| 119-hr2385-house | bill | 119 | H.R. 2385 | CREATE AI Act of 2026 | H.R. 2385 | House | 2026-12-14 | voice vote | title |  | Passed/agreed to in House: On motion to suspend the rules and pass the bill, as amended Agreed to by voice vote. (text: CR H7120-7121) | yes | https://www.congress.gov/bill/119th-congress/house-bill/2385 |
| 119-s5171-senate | bill | 119 | S. 5171 | Children's Artificial Intelligence Toy Safety Act of 2026 | S. 5171 | Senate | 2026-12-10 | unanimous consent | title |  | Passed/agreed to in Senate: Passed Senate with an amendment by Unanimous Consent. | yes | https://www.congress.gov/bill/119th-congress/senate-bill/5171 |
| 119-sres896-senate | resolution | 119 | S.Res. 896 | A resolution expressing the sense of the Senate regarding the importance of religious freedom, authoritative texts, and transparency in artificial intelligence systems. | S.Res. 896 | Senate | 2026-09-23 | unanimous consent | title |  | Passed/agreed to in Senate: Submitted in the Senate, considered, and agreed to without amendment and with a preamble by Unanimous Consent. (consideration: CR S4958; text: CR S4951) | yes | https://www.congress.gov/bill/119th-congress/senate-resolution/896 |
| 119-hr9339-house | bill | 119 | H.R. 9339 | Affordable Innovation for the Grid Act | H.R. 9339 | House | 2026-09-15 | voice vote | title |  | Passed/agreed to in House: On motion to suspend the rules and pass the bill Agreed to by voice vote. | yes | https://www.congress.gov/bill/119th-congress/house-bill/9339 |
| 119-hr8881-house | bill | 119 | H.R. 8881 | SBA Artificial Intelligence Utilization Act of 2026 | H.R. 8881 | House | 2026-06-23 | voice vote | title |  | Passed/agreed to in House: On motion to suspend the rules and pass the bill Agreed to by voice vote. (text: CR H4148) | yes | https://www.congress.gov/bill/119th-congress/house-bill/8881 |
| 119-s1473-senate | bill | 119 | S. 1473 | Stop Stealing our Chips Act | S. 1473 | Senate | 2026-05-20 | unanimous consent | title, read as a chip export bill |  | Passed/agreed to in Senate: Passed Senate with an amendment by Unanimous Consent. | yes | https://www.congress.gov/bill/119th-congress/senate-bill/1473 |
| 119-hr3679-house | bill | 119 | H.R. 3679 | Small Business Artificial Intelligence Advancement Act | H.R. 3679 | House | 2026-02-23 | voice vote | title |  | Passed/agreed to in House: On motion to suspend the rules and pass the bill, as amended Agreed to by voice vote. (text: CR H2244) | yes | https://www.congress.gov/bill/119th-congress/house-bill/3679 |
| 119-hr5784-house | bill | 119 | H.R. 5784 | AI–WISE Act | H.R. 5784 | House | 2026-01-20 | voice vote | title |  | Passed/agreed to in House: On motion to suspend the rules and pass the bill Agreed to by voice vote. (text: CR H934-935) | yes | https://www.congress.gov/bill/119th-congress/house-bill/5784 |
| 119-s1837-senate | bill | 119 | S. 1837 | DEFIANCE Act of 2025 | S. 1837 | Senate | 2026-01-13 | unanimous consent | title |  | Passed/agreed to in Senate: Passed Senate without amendment by Unanimous Consent. | yes | https://www.congress.gov/bill/119th-congress/senate-bill/1837 |
| 119-hamdt120 | amendment | 119 | H.Amdt. 120 | Electric Supply Chain Act | H.R. 3638 | House | 2025-12-10 | voice vote | amendment purpose | An amendment numbered 3 printed in Part C of House Report 119-399 to include a new line about foreign entities of concern disrupting supply chains to undermine United States leadership in artificial intelligence development. | On agreeing to the McGuire amendment (A003) Agreed to by voice vote. | no | https://www.congress.gov/amendment/119th-congress/house-amendment/120 |
| 119-hr1736-house | bill | 119 | H.R. 1736 | Generative AI Terrorism Risk Assessment Act | H.R. 1736 | House | 2025-11-19 | voice vote | title |  | Passed/agreed to in House: On motion to suspend the rules and pass the bill, as amended Agreed to by voice vote. (text: CR H4783-4784) | yes | https://www.congress.gov/bill/119th-congress/house-bill/1736 |
| 119-samdt3136 | amendment | 119 | S.Amdt. 3136 | National Defense Authorization Act for Fiscal Year 2026 | S. 2296 | Senate | 2025-10-09 | voice vote | amendment purpose | To require a report on the feasibility of implementing artificial intelligence into anti-money laundering investigations relating to activity by foreign terrorist organizations, drug cartels, and other transnational criminal organizations. | Amendment SA 3136 agreed to in Senate by Voice Vote. | no | https://www.congress.gov/amendment/119th-congress/senate-amendment/3136 |
| 119-s146-senate | bill | 119 | S. 146 | TAKE IT DOWN Act | S. 146 | Senate | 2025-02-13 | unanimous consent | title |  | Passed/agreed to in Senate: Passed Senate without amendment by Unanimous Consent. | yes | https://www.congress.gov/bill/119th-congress/senate-bill/146 |
| 118-s4569-senate | bill | 118 | S. 4569 | TAKE IT DOWN Act | S. 4569 | Senate | 2024-12-03 | voice vote | title |  | Passed/agreed to in Senate: Passed Senate with an amendment by Voice Vote. | yes | https://www.congress.gov/bill/118th-congress/senate-bill/4569 |
| 118-hamdt1212 | amendment | 118 | H.Amdt. 1212 | Fix Our Forests Act | H.R. 8790 | House | 2024-09-24 | voice vote | amendment purpose | An amendment numbered 9 printed in Part D of House Report 118-705 to add artificial intelligence and other decision support tools for use by the Fireshed Center. | On agreeing to the Mullin amendment (A009) Agreed to by voice vote. | no | https://www.congress.gov/amendment/118th-congress/house-amendment/1212 |
| 118-hr8152-house | bill | 118 | H.R. 8152 | Remote Access Security Act | H.R. 8152 | House | 2024-09-09 | voice vote | title, read as a chip export bill |  | Passed/agreed to in House: On motion to suspend the rules and pass the bill, as amended Agreed to by voice vote. (text: CR H5077-5078) | yes | https://www.congress.gov/bill/118th-congress/house-bill/8152 |
| 118-s3696-senate | bill | 118 | S. 3696 | DEFIANCE Act of 2024 | S. 3696 | Senate | 2024-07-23 | voice vote | title |  | Passed/agreed to in Senate: Passed Senate with an amendment by Voice Vote. | yes | https://www.congress.gov/bill/118th-congress/senate-bill/3696 |
| 118-hr4814-house | bill | 118 | H.R. 4814 | Consumer Safety Technology Act | H.R. 4814 | House | 2024-05-14 | voice vote | title |  | Passed/agreed to in House: On motion to suspend the rules and pass the bill, as amended Agreed to by voice vote. (text: CR H3032-3033) | yes | https://www.congress.gov/bill/118th-congress/house-bill/4814 |
| 117-s2551-senate | bill | 117 | S. 2551 | AI Training Act | S. 2551 | Senate | 2021-12-18 | unanimous consent | title |  | Passed/agreed to in Senate: Passed Senate with an amendment by Unanimous Consent. | yes | https://www.congress.gov/bill/117th-congress/senate-bill/2551 |
| 116-s2904-house | bill | 116 | S. 2904 | IOGAN Act | S. 2904 | House | 2020-12-08 | without objection | title |  | Passed/agreed to in House: On passage Passed without objection. | yes | https://www.congress.gov/bill/116th-congress/senate-bill/2904 |
| 116-hres1250-house | resolution | 116 | H.Res. 1250 | Expressing the sense of the House of Representatives with respect to the principles that should guide the national artificial intelligence strategy of the United States. | H.Res. 1250 | House | 2020-12-08 | without objection | title |  | Passed/agreed to in House: On agreeing to the resolution Agreed to without objection. | yes | https://www.congress.gov/bill/116th-congress/house-resolution/1250 |
| 116-s2904-senate | bill | 116 | S. 2904 | IOGAN Act | S. 2904 | Senate | 2020-11-18 | unanimous consent | title |  | Passed/agreed to in Senate: Passed Senate with an amendment by Unanimous Consent.(consideration: CR S7082-7083; text of amendment in the nature of a substitute: CR S7082-7083) | yes | https://www.congress.gov/bill/116th-congress/senate-bill/2904 |
| 116-hr8132-house | bill | 116 | H.R. 8132 | American Competitiveness Of a More Productive Emerging Tech Economy Act | H.R. 8132 | House | 2020-09-29 | voice vote | title |  | Passed/agreed to in House: On motion to suspend the rules and pass the bill, as amended Agreed to by voice vote. | yes | https://www.congress.gov/bill/116th-congress/house-bill/8132 |
| 116-hr8128-house | bill | 116 | H.R. 8128 | Consumer Safety Technology Act | H.R. 8128 | House | 2020-09-29 | voice vote | title |  | Passed/agreed to in House: On motion to suspend the rules and pass the bill, as amended Agreed to by voice vote. | yes | https://www.congress.gov/bill/116th-congress/house-bill/8128 |
| 116-hr2575-house | bill | 116 | H.R. 2575 | AI in Government Act of 2020 | H.R. 2575 | House | 2020-09-14 | voice vote | title |  | Passed/agreed to in House: On motion to suspend the rules and pass the bill, as amended Agreed to by voice vote. | yes | https://www.congress.gov/bill/116th-congress/house-bill/2575 |
| 116-samdt1977 | amendment | 116 | S.Amdt. 1977 | National Defense Authorization Act for Fiscal Year 2021 | S. 4049 | Senate | 2020-07-02 | voice vote | amendment purpose | To require a briefing on the assignment of members of the Armed Forces on active duty to the Joint Artificial Intelligence Center of the Department of Defense. | Amendment SA 1977 agreed to in Senate by Voice Vote. | no | https://www.congress.gov/amendment/116th-congress/senate-amendment/1977 |
| 116-samdt1891 | amendment | 116 | S.Amdt. 1891 | National Defense Authorization Act for Fiscal Year 2021 | S. 4049 | Senate | 2020-07-02 | voice vote | amendment purpose | To require the Secretary of Homeland Security to publish an annual report on the use of deepfake technology, and for other purposes. | Amendment SA 1891 agreed to in Senate by Voice Vote. | no | https://www.congress.gov/amendment/116th-congress/senate-amendment/1891 |
| 116-hr4355-house | bill | 116 | H.R. 4355 | IOGAN Act | H.R. 4355 | House | 2019-12-09 | voice vote | title |  | Passed/agreed to in House: On motion to suspend the rules and pass the bill, as amended Agreed to by voice vote.(text: CR H9363-9364) | yes | https://www.congress.gov/bill/116th-congress/house-bill/4355 |
| 116-s2065-senate | bill | 116 | S. 2065 | Deepfake Report Act of 2019 | S. 2065 | Senate | 2019-10-24 | unanimous consent | title |  | Passed/agreed to in Senate: Passed Senate with an amendment by Unanimous Consent.(consideration: CR S6176) | yes | https://www.congress.gov/bill/116th-congress/senate-bill/2065 |
| 116-hamdt640 | amendment | 116 | H.Amdt. 640 | SHIELD Act | H.R. 4617 | House | 2019-10-23 | voice vote | amendment purpose | An amendment numbered 3 printed in Part B of House Report 116-253 to generally prohibit the use of deepfakes within 60 days of a federal election and establish corresponding criminal and civil penalties. | On agreeing to the Lynch amendment (A003) Agreed to by voice vote. | no | https://www.congress.gov/amendment/116th-congress/house-amendment/640 |
| 116-hr2613-house | bill | 116 | H.R. 2613 | Advancing Innovation to Assist Law Enforcement Act | H.R. 2613 | House | 2019-09-19 | voice vote | first sentence of the official summary |  | Passed/agreed to in House: On motion to suspend the rules and pass the bill Agreed to by voice vote.(text: CR H7810-7811) | no | https://www.congress.gov/bill/116th-congress/house-bill/2613 |
| 116-hr617-house | bill | 116 | H.R. 617 | Department of Energy Veterans’ Health Initiative Act | H.R. 617 | House | 2019-07-23 | voice vote | first sentence of the official summary |  | Passed/agreed to in House: On motion to suspend the rules and pass the bill, as amended Agreed to by voice vote.(text: CR H7179-7180) | no | https://www.congress.gov/bill/116th-congress/house-bill/617 |
| 116-hamdt578 | amendment | 116 | H.Amdt. 578 | Damon Paul Nelson and Matthew Young Pollard Intelligence Authorization Act for Fiscal Years 2018, 2019, and 2020 | H.R. 3494 | House | 2019-07-16 | voice vote | amendment purpose | An amendment numbered 14 printed in Part B of House Report 116-154 to add a new section to Title VII (Report on Foreign Weaponization of Deepfakes and Deepfake Technology and Related Notifications) requiring the Director of National Intelligence to prepare an unclassified report for Congress on the potential impact to U.S. national security from the use of deepfake technology by foreign governments (especially the Russian Federation and the Peoples Republic of China), including foreign intelligence services, foreign government-affiliated entities, and foreign individuals. | On agreeing to the Murphy amendment (A014) Agreed to by voice vote. | no | https://www.congress.gov/amendment/116th-congress/house-amendment/578 |
