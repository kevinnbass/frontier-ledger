# State laws with a part on AI

Table `state-ai-laws` of Frontier Ledger. Roster as of 2026-11-26.

One row is: Listed measures and laws counted for AI, including estimates.

Note: Only flagged broad acts are removed as such. The bill category includes prefilings and a resolution. A law has several subjects, so the rows of subjects must not be added.

- Rows: 98
- CSV: [state-ai-laws.csv](state-ai-laws.csv)
- Key: `row_key`
- Shown on the site at: `#/analysis/state-ai-laws`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| row_key | id | Group and name. |
| group | string | All, Year, State or Subject. |
| name | string | The year the law was made, the state or the subject. |
| bills_introduced | integer | Listed measures classified as bills, counted once. Includes prefilings, potential AI links and Rhode Island H 6423, a resolution. Blank for a year. |
| became_law | integer | Of these, bills that became law, with or without the part on AI. |
| ai_laws | integer | Listed laws judged to include AI, including estimates from earlier texts. Subject counts use assigned tags only. Left out of the list, as counted on Dec. 27, 2026: 702 state bills whose text prints the words artificial intelligence; and, in part the same, 573 bills left out that this site looked at, found by their text or as related programs such as face recognition, among them 67 laws with a part on AI, budgets and other broad acts included. |
| ai_laws_twins_once | integer | The same laws with two bills of one text counted once. |
| laws_from_an_earlier_text | integer | Of these, laws whose enacted text could not be opened. The answer is read from the last text that could. |
| laws_without_ai | integer | Laws whose part on AI was taken out before they passed. |
| laws_with_older_ai_only | integer | Laws that only print older law on AI again. |
| laws_not_known | integer | Laws where it cannot be told, for want of a text or because the text names no AI. |
| introduced_per_ai_law | number | Bills introduced for each law with a part on AI. Blank for a year. |

## Rows

All 98 rows.

| row_key | group | name | bills_introduced | became_law | ai_laws | ai_laws_twins_once | laws_from_an_earlier_text | laws_without_ai | laws_with_older_ai_only | laws_not_known | introduced_per_ai_law |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| All\|All places | All | All places | 3059 | 449 | 404 | 388 | 18 | 27 | 5 | 13 | 7.6 |
| Year\|2018 | Year | 2018 |  | 1 | 1 | 1 | 0 | 0 | 0 | 0 |  |
| Year\|2019 | Year | 2019 |  | 8 | 7 | 7 | 1 | 0 | 0 | 1 |  |
| Year\|2020 | Year | 2020 |  | 2 | 2 | 2 | 0 | 0 | 0 | 0 |  |
| Year\|2021 | Year | 2021 |  | 6 | 5 | 5 | 0 | 0 | 0 | 1 |  |
| Year\|2022 | Year | 2022 |  | 10 | 9 | 8 | 1 | 1 | 0 | 0 |  |
| Year\|2023 | Year | 2023 |  | 25 | 23 | 23 | 4 | 0 | 0 | 2 |  |
| Year\|2024 | Year | 2024 |  | 97 | 91 | 88 | 0 | 5 | 0 | 1 |  |
| Year\|2025 | Year | 2025 |  | 152 | 136 | 131 | 11 | 6 | 3 | 7 |  |
| Year\|2026 | Year | 2026 |  | 147 | 129 | 122 | 0 | 15 | 2 | 1 |  |
| Year\|Day not printed | Year | Day not printed |  | 1 | 1 | 1 | 1 | 0 | 0 | 0 |  |
| State\|California | State | California | 181 | 76 | 66 | 66 | 0 | 9 | 0 | 1 | 2.7 |
| State\|Maryland | State | Maryland | 129 | 31 | 26 | 21 | 0 | 5 | 0 | 0 | 5.0 |
| State\|New York | State | New York | 359 | 21 | 21 | 21 | 0 | 0 | 0 | 0 | 17.1 |
| State\|Texas | State | Texas | 132 | 19 | 17 | 17 | 16 | 0 | 0 | 2 | 7.8 |
| State\|Illinois | State | Illinois | 183 | 17 | 16 | 16 | 0 | 1 | 0 | 0 | 11.4 |
| State\|Rhode Island | State | Rhode Island | 62 | 16 | 16 | 8 | 0 | 0 | 0 | 0 | 3.9 |
| State\|Utah | State | Utah | 33 | 20 | 16 | 16 | 0 | 0 | 0 | 4 | 2.1 |
| State\|Colorado | State | Colorado | 30 | 14 | 14 | 14 | 0 | 0 | 0 | 0 | 2.1 |
| State\|North Dakota | State | North Dakota | 14 | 12 | 12 | 12 | 0 | 0 | 0 | 0 | 1.2 |
| State\|Tennessee | State | Tennessee | 82 | 12 | 11 | 11 | 0 | 1 | 0 | 0 | 7.5 |
| State\|Virginia | State | Virginia | 82 | 16 | 11 | 8 | 0 | 2 | 3 | 0 | 7.5 |
| State\|Louisiana | State | Louisiana | 37 | 10 | 10 | 10 | 0 | 0 | 0 | 0 | 3.7 |
| State\|Montana | State | Montana | 15 | 10 | 10 | 10 | 0 | 0 | 0 | 0 | 1.5 |
| State\|Hawaii | State | Hawaii | 96 | 9 | 9 | 9 | 0 | 0 | 0 | 0 | 10.7 |
| State\|Washington | State | Washington | 70 | 9 | 9 | 9 | 0 | 0 | 0 | 0 | 7.8 |
| State\|Arizona | State | Arizona | 42 | 8 | 7 | 7 | 0 | 1 | 0 | 0 | 6.0 |
| State\|Idaho | State | Idaho | 31 | 8 | 7 | 7 | 0 | 0 | 0 | 1 | 4.4 |
| State\|Oregon | State | Oregon | 22 | 7 | 7 | 7 | 0 | 0 | 0 | 0 | 3.1 |
| State\|Vermont | State | Vermont | 48 | 7 | 7 | 7 | 0 | 0 | 0 | 0 | 6.9 |
| State\|Arkansas | State | Arkansas | 15 | 6 | 6 | 6 | 0 | 0 | 0 | 0 | 2.5 |
| State\|Connecticut | State | Connecticut | 45 | 9 | 6 | 6 | 0 | 3 | 0 | 0 | 7.5 |
| State\|Delaware | State | Delaware | 9 | 6 | 6 | 6 | 0 | 0 | 0 | 0 | 1.5 |
| State\|Alabama | State | Alabama | 27 | 6 | 5 | 5 | 1 | 0 | 0 | 1 | 5.4 |
| State\|Florida | State | Florida | 64 | 6 | 5 | 5 | 0 | 0 | 1 | 0 | 12.8 |
| State\|Georgia | State | Georgia | 40 | 6 | 5 | 5 | 0 | 0 | 0 | 1 | 8.0 |
| State\|Indiana | State | Indiana | 20 | 7 | 5 | 5 | 0 | 2 | 0 | 0 | 4.0 |
| State\|Michigan | State | Michigan | 31 | 5 | 5 | 5 | 0 | 0 | 0 | 0 | 6.2 |
| State\|Mississippi | State | Mississippi | 47 | 5 | 5 | 5 | 0 | 0 | 0 | 0 | 9.4 |
| State\|New Jersey | State | New Jersey | 240 | 5 | 5 | 5 | 0 | 0 | 0 | 0 | 48.0 |
| State\|South Carolina | State | South Carolina | 37 | 5 | 5 | 5 | 0 | 0 | 0 | 0 | 7.4 |
| State\|West Virginia | State | West Virginia | 29 | 5 | 5 | 5 | 0 | 0 | 0 | 0 | 5.8 |
| State\|Kansas | State | Kansas | 17 | 6 | 4 | 4 | 0 | 2 | 0 | 0 | 4.2 |
| State\|Nevada | State | Nevada | 19 | 4 | 4 | 4 | 0 | 0 | 0 | 0 | 4.8 |
| State\|Pennsylvania | State | Pennsylvania | 77 | 4 | 4 | 4 | 0 | 0 | 0 | 0 | 19.2 |
| State\|Puerto Rico | State | Puerto Rico | 48 | 4 | 4 | 4 | 0 | 0 | 0 | 0 | 12.0 |
| State\|South Dakota | State | South Dakota | 13 | 4 | 4 | 4 | 0 | 0 | 0 | 0 | 3.2 |
| State\|Maine | State | Maine | 19 | 3 | 3 | 3 | 0 | 0 | 0 | 0 | 6.3 |
| State\|Minnesota | State | Minnesota | 91 | 3 | 3 | 3 | 0 | 0 | 0 | 0 | 30.3 |
| State\|Nebraska | State | Nebraska | 11 | 3 | 3 | 3 | 0 | 0 | 0 | 0 | 3.7 |
| State\|New Hampshire | State | New Hampshire | 18 | 4 | 3 | 3 | 0 | 0 | 0 | 1 | 6.0 |
| State\|New Mexico | State | New Mexico | 22 | 3 | 3 | 3 | 0 | 0 | 0 | 0 | 7.3 |
| State\|Oklahoma | State | Oklahoma | 55 | 3 | 3 | 3 | 0 | 0 | 0 | 0 | 18.3 |
| State\|Iowa | State | Iowa | 56 | 2 | 2 | 2 | 0 | 0 | 0 | 0 | 28.0 |
| State\|Massachusetts | State | Massachusetts | 119 | 2 | 2 | 2 | 0 | 0 | 0 | 0 | 59.5 |
| State\|Wisconsin | State | Wisconsin | 36 | 2 | 2 | 2 | 0 | 0 | 0 | 0 | 18.0 |
| State\|Guam | State | Guam | 1 | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1.0 |
| State\|Kentucky | State | Kentucky | 29 | 2 | 1 | 1 | 0 | 0 | 1 | 0 | 29.0 |
| State\|Missouri | State | Missouri | 70 | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 70.0 |
| State\|North Carolina | State | North Carolina | 57 | 4 | 1 | 1 | 0 | 1 | 0 | 2 | 57.0 |
| State\|Wyoming | State | Wyoming | 3 | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 3.0 |
| State\|Alaska | State | Alaska | 14 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  |
| State\|District of Columbia | State | District of Columbia | 5 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  |
| State\|Ohio | State | Ohio | 27 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  |
| Subject\|disclosure and provenance | Subject | disclosure and provenance | 689 | 104 | 101 | 97 | 3 | 3 | 0 | 0 | 6.8 |
| Subject\|crimes and penalties | Subject | crimes and penalties | 449 | 89 | 85 | 83 | 6 | 3 | 0 | 1 | 5.3 |
| Subject\|sexual deepfakes | Subject | sexual deepfakes | 283 | 75 | 72 | 72 | 8 | 2 | 0 | 1 | 3.9 |
| Subject\|liability for harm | Subject | liability for harm | 540 | 65 | 63 | 62 | 2 | 1 | 0 | 1 | 8.6 |
| Subject\|children and teenagers | Subject | children and teenagers | 271 | 55 | 54 | 54 | 5 | 1 | 0 | 0 | 5.0 |
| Subject\|elections and political ads | Subject | elections and political ads | 268 | 45 | 43 | 42 | 1 | 2 | 0 | 0 | 6.2 |
| Subject\|health care | Subject | health care | 312 | 46 | 42 | 39 | 3 | 4 | 0 | 0 | 7.4 |
| Subject\|the government’s own use of AI | Subject | the government’s own use of AI | 402 | 45 | 41 | 41 | 5 | 4 | 0 | 0 | 9.8 |
| Subject\|schools and universities | Subject | schools and universities | 281 | 42 | 37 | 36 | 0 | 5 | 0 | 0 | 7.6 |
| Subject\|copies of a person’s voice or likeness | Subject | copies of a person’s voice or likeness | 188 | 36 | 34 | 33 | 0 | 1 | 0 | 1 | 5.5 |
| Subject\|studies and task forces | Subject | studies and task forces | 240 | 37 | 34 | 33 | 2 | 2 | 0 | 1 | 7.1 |
| Subject\|consumer protection and scams | Subject | consumer protection and scams | 324 | 32 | 29 | 28 | 2 | 3 | 0 | 0 | 11.2 |
| Subject\|chatbots | Subject | chatbots | 213 | 30 | 28 | 26 | 0 | 2 | 0 | 0 | 7.6 |
| Subject\|personal data | Subject | personal data | 287 | 29 | 25 | 23 | 1 | 3 | 0 | 1 | 11.5 |
| Subject\|jobs and training | Subject | jobs and training | 154 | 14 | 14 | 14 | 1 | 0 | 0 | 0 | 11.0 |
| Subject\|police and courts | Subject | police and courts | 120 | 14 | 14 | 14 | 2 | 0 | 0 | 0 | 8.6 |
| Subject\|AI research and industry | Subject | AI research and industry | 74 | 13 | 13 | 12 | 1 | 0 | 0 | 0 | 5.7 |
| Subject\|insurance | Subject | insurance | 181 | 16 | 13 | 13 | 1 | 3 | 0 | 0 | 13.9 |
| Subject\|face recognition and surveillance | Subject | face recognition and surveillance | 146 | 12 | 11 | 11 | 2 | 0 | 0 | 1 | 13.3 |
| Subject\|an AI office or regulator | Subject | an AI office or regulator | 89 | 10 | 10 | 9 | 2 | 0 | 0 | 0 | 8.9 |
| Subject\|hiring and employment | Subject | hiring and employment | 132 | 10 | 10 | 10 | 0 | 0 | 0 | 0 | 13.2 |
| Subject\|public money for AI | Subject | public money for AI | 175 | 10 | 10 | 10 | 0 | 0 | 0 | 0 | 17.5 |
| Subject\|automated decisions about people | Subject | automated decisions about people | 186 | 11 | 9 | 7 | 1 | 1 | 0 | 1 | 20.7 |
| Subject\|standards, tests and audits | Subject | standards, tests and audits | 187 | 9 | 9 | 8 | 0 | 0 | 0 | 0 | 20.8 |
| Subject\|cybersecurity | Subject | cybersecurity | 34 | 6 | 6 | 5 | 0 | 0 | 0 | 0 | 5.7 |
| Subject\|data centers and energy | Subject | data centers and energy | 49 | 5 | 5 | 5 | 0 | 0 | 0 | 0 | 9.8 |
| Subject\|prices and rents set by software | Subject | prices and rents set by software | 177 | 7 | 5 | 5 | 0 | 2 | 0 | 0 | 35.4 |
| Subject\|the most capable AI models | Subject | the most capable AI models | 56 | 5 | 5 | 5 | 0 | 0 | 0 | 0 | 11.2 |
| Subject\|competition law | Subject | competition law | 52 | 3 | 3 | 3 | 0 | 0 | 0 | 0 | 17.3 |
| Subject\|copyright and patents | Subject | copyright and patents | 12 | 3 | 3 | 3 | 0 | 0 | 0 | 0 | 4.0 |
| Subject\|AI from foreign adversaries | Subject | AI from foreign adversaries | 15 | 2 | 2 | 2 | 0 | 0 | 0 | 0 | 7.5 |
| Subject\|general duties for companies | Subject | general duties for companies | 65 | 2 | 2 | 2 | 0 | 0 | 0 | 0 | 32.5 |
| Subject\|limits on state AI rules | Subject | limits on state AI rules | 6 | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 6.0 |
| Subject\|banking and credit | Subject | banking and credit | 17 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  |
