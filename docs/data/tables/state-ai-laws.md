# State laws with a part on AI

Table `state-ai-laws` of Frontier Ledger. Roster as of 2026-11-26.

One row is: Listed measures and laws counted for AI.

Note: Flagged broad acts, budgets among them, are left out. The bill category includes prefilings. A law has several subjects, so the rows of subjects must not be added.

- Rows: 99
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
| bills_introduced | integer | Listed measures classified as bills, counted once. Includes prefilings and potential AI links. Blank for a year. |
| became_law | integer | Of these, bills that became law, with or without the part on AI. |
| ai_laws | integer | Laws whose final text has a part with effect that names AI or machine learning, or that is about pictures, voices or likenesses made or altered by computer. Counted on Dec. 29, 2026. Budgets and other broad acts are left out. Subject counts use assigned tags only. |
| ai_laws_twins_once | integer | The same laws with two bills of one text counted once. |
| laws_from_an_earlier_text | integer | Of these, laws whose enacted text could not be opened. The answer is read from the last text that could. |
| laws_without_ai | integer | Laws whose part on AI was taken out before they passed, or hung on another bill that was vetoed. |
| laws_with_older_ai_only | integer | Laws that only print older law on AI again. |
| laws_not_known | integer | Laws whose final text could not be opened, so that it cannot be told. |
| laws_on_related_tools | integer | Laws about a related tool or practice, such as risk scores, face recognition or profiling, whose final text does not name AI. |
| laws_with_ai_as_background | integer | Laws that name AI only in their reasons, in an opening paragraph or as one example in a list for a report. |
| laws_that_never_name_ai | integer | Laws that are on the list because an index or another list names them, while no text of theirs that was read names AI. |
| introduced_per_ai_law | number | Bills introduced for each law with a part on AI. Blank for a year. |

## Rows

All 99 rows.

| row_key | group | name | bills_introduced | became_law | ai_laws | ai_laws_twins_once | laws_from_an_earlier_text | laws_without_ai | laws_with_older_ai_only | laws_not_known | laws_on_related_tools | laws_with_ai_as_background | laws_that_never_name_ai | introduced_per_ai_law |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| All\|All places | All | All places | 3159 | 508 | 441 | 426 | 0 | 31 | 5 | 0 | 16 | 6 | 9 | 7.2 |
| Year\|2017 | Year | 2017 |  | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  |
| Year\|2018 | Year | 2018 |  | 2 | 2 | 2 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  |
| Year\|2019 | Year | 2019 |  | 14 | 13 | 12 | 0 | 1 | 0 | 0 | 0 | 0 | 0 |  |
| Year\|2020 | Year | 2020 |  | 3 | 3 | 3 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  |
| Year\|2021 | Year | 2021 |  | 10 | 10 | 10 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  |
| Year\|2022 | Year | 2022 |  | 15 | 13 | 12 | 0 | 2 | 0 | 0 | 0 | 0 | 0 |  |
| Year\|2023 | Year | 2023 |  | 26 | 22 | 22 | 0 | 1 | 0 | 0 | 2 | 0 | 1 |  |
| Year\|2024 | Year | 2024 |  | 109 | 98 | 97 | 0 | 5 | 0 | 0 | 6 | 0 | 0 |  |
| Year\|2025 | Year | 2025 |  | 166 | 138 | 133 | 0 | 7 | 3 | 0 | 6 | 5 | 7 |  |
| Year\|2026 | Year | 2026 |  | 161 | 140 | 133 | 0 | 15 | 2 | 0 | 2 | 1 | 1 |  |
| Year\|Day not printed | Year | Day not printed |  | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  |
| State\|California | State | California | 202 | 79 | 66 | 66 | 0 | 10 | 0 | 0 | 1 | 1 | 1 | 3.1 |
| State\|Maryland | State | Maryland | 134 | 36 | 29 | 24 | 0 | 5 | 0 | 0 | 2 | 0 | 0 | 4.6 |
| State\|New York | State | New York | 359 | 21 | 20 | 20 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 17.9 |
| State\|Utah | State | Utah | 44 | 25 | 19 | 19 | 0 | 0 | 0 | 0 | 2 | 0 | 4 | 2.3 |
| State\|Illinois | State | Illinois | 186 | 20 | 18 | 18 | 0 | 1 | 0 | 0 | 1 | 0 | 0 | 10.3 |
| State\|Texas | State | Texas | 133 | 20 | 17 | 17 | 0 | 2 | 0 | 0 | 0 | 0 | 1 | 7.8 |
| State\|Rhode Island | State | Rhode Island | 63 | 18 | 16 | 9 | 0 | 0 | 0 | 0 | 2 | 0 | 0 | 3.9 |
| State\|Virginia | State | Virginia | 85 | 19 | 14 | 11 | 0 | 2 | 3 | 0 | 0 | 0 | 0 | 6.1 |
| State\|Colorado | State | Colorado | 30 | 14 | 13 | 13 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 2.3 |
| State\|Louisiana | State | Louisiana | 39 | 12 | 12 | 12 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 3.2 |
| State\|Tennessee | State | Tennessee | 84 | 13 | 12 | 12 | 0 | 1 | 0 | 0 | 0 | 0 | 0 | 7.0 |
| State\|North Dakota | State | North Dakota | 15 | 12 | 11 | 11 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 1.4 |
| State\|Washington | State | Washington | 70 | 9 | 9 | 9 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 7.8 |
| State\|Arizona | State | Arizona | 43 | 9 | 8 | 8 | 0 | 1 | 0 | 0 | 0 | 0 | 0 | 5.4 |
| State\|Florida | State | Florida | 67 | 9 | 8 | 8 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | 8.4 |
| State\|Hawaii | State | Hawaii | 96 | 9 | 8 | 8 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 12.0 |
| State\|Idaho | State | Idaho | 32 | 9 | 8 | 8 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 4.0 |
| State\|Montana | State | Montana | 15 | 10 | 8 | 8 | 0 | 0 | 0 | 0 | 2 | 0 | 0 | 1.9 |
| State\|Mississippi | State | Mississippi | 49 | 7 | 7 | 7 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 7.0 |
| State\|Oregon | State | Oregon | 23 | 8 | 7 | 7 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 3.3 |
| State\|South Carolina | State | South Carolina | 39 | 7 | 7 | 7 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 5.6 |
| State\|Vermont | State | Vermont | 48 | 7 | 7 | 7 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 6.9 |
| State\|Alabama | State | Alabama | 28 | 7 | 6 | 6 | 0 | 1 | 0 | 0 | 0 | 0 | 0 | 4.7 |
| State\|Georgia | State | Georgia | 40 | 6 | 6 | 6 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 6.7 |
| State\|Indiana | State | Indiana | 23 | 8 | 6 | 6 | 0 | 2 | 0 | 0 | 0 | 0 | 0 | 3.8 |
| State\|Maine | State | Maine | 23 | 6 | 6 | 6 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 3.8 |
| State\|Michigan | State | Michigan | 32 | 6 | 6 | 6 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 5.3 |
| State\|New Hampshire | State | New Hampshire | 28 | 6 | 6 | 6 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 4.7 |
| State\|Arkansas | State | Arkansas | 16 | 6 | 5 | 5 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 3.2 |
| State\|Connecticut | State | Connecticut | 45 | 9 | 5 | 5 | 0 | 3 | 0 | 0 | 1 | 0 | 0 | 9.0 |
| State\|Delaware | State | Delaware | 9 | 6 | 5 | 5 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 1.8 |
| State\|Minnesota | State | Minnesota | 93 | 5 | 5 | 5 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 18.6 |
| State\|Nevada | State | Nevada | 20 | 5 | 5 | 5 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 4.0 |
| State\|Pennsylvania | State | Pennsylvania | 78 | 5 | 5 | 5 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 15.6 |
| State\|West Virginia | State | West Virginia | 30 | 6 | 5 | 5 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 6.0 |
| State\|Iowa | State | Iowa | 58 | 4 | 4 | 4 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 14.5 |
| State\|Kansas | State | Kansas | 17 | 6 | 4 | 4 | 0 | 2 | 0 | 0 | 0 | 0 | 0 | 4.2 |
| State\|Kentucky | State | Kentucky | 32 | 5 | 4 | 4 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | 8.0 |
| State\|Nebraska | State | Nebraska | 12 | 4 | 4 | 4 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 3.0 |
| State\|New Jersey | State | New Jersey | 241 | 6 | 4 | 4 | 0 | 0 | 0 | 0 | 2 | 0 | 0 | 60.2 |
| State\|Oklahoma | State | Oklahoma | 60 | 4 | 4 | 4 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 15.0 |
| State\|Puerto Rico | State | Puerto Rico | 48 | 4 | 4 | 4 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 12.0 |
| State\|South Dakota | State | South Dakota | 13 | 4 | 4 | 4 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 3.2 |
| State\|Wisconsin | State | Wisconsin | 38 | 4 | 4 | 4 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 9.5 |
| State\|New Mexico | State | New Mexico | 22 | 3 | 3 | 3 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 7.3 |
| State\|Massachusetts | State | Massachusetts | 119 | 2 | 2 | 2 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 59.5 |
| State\|Wyoming | State | Wyoming | 4 | 2 | 2 | 2 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 2.0 |
| State\|Guam | State | Guam | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1.0 |
| State\|Missouri | State | Missouri | 70 | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 70.0 |
| State\|North Carolina | State | North Carolina | 57 | 4 | 1 | 1 | 0 | 1 | 0 | 0 | 0 | 0 | 2 | 57.0 |
| State\|Alaska | State | Alaska | 14 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  |
| State\|District of Columbia | State | District of Columbia | 5 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  |
| State\|Ohio | State | Ohio | 27 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  |
| Subject\|crimes and penalties | Subject | crimes and penalties | 485 | 123 | 119 | 116 | 0 | 3 | 0 | 0 | 0 | 0 | 1 | 4.1 |
| Subject\|sexual deepfakes | Subject | sexual deepfakes | 326 | 117 | 114 | 113 | 0 | 2 | 0 | 0 | 0 | 0 | 1 | 2.9 |
| Subject\|disclosure and provenance | Subject | disclosure and provenance | 697 | 107 | 103 | 99 | 0 | 3 | 0 | 0 | 1 | 0 | 0 | 6.8 |
| Subject\|children and teenagers | Subject | children and teenagers | 300 | 80 | 78 | 77 | 0 | 1 | 0 | 0 | 1 | 0 | 0 | 3.8 |
| Subject\|liability for harm | Subject | liability for harm | 554 | 76 | 73 | 72 | 0 | 2 | 0 | 0 | 1 | 0 | 0 | 7.6 |
| Subject\|health care | Subject | health care | 320 | 50 | 45 | 42 | 0 | 4 | 0 | 0 | 1 | 0 | 0 | 7.1 |
| Subject\|elections and political ads | Subject | elections and political ads | 270 | 46 | 44 | 43 | 0 | 2 | 0 | 0 | 0 | 0 | 0 | 6.1 |
| Subject\|the government’s own use of AI | Subject | the government’s own use of AI | 408 | 48 | 43 | 43 | 0 | 5 | 0 | 0 | 0 | 0 | 0 | 9.5 |
| Subject\|schools and universities | Subject | schools and universities | 289 | 44 | 38 | 37 | 0 | 5 | 0 | 0 | 1 | 0 | 0 | 7.6 |
| Subject\|copies of a person’s voice or likeness | Subject | copies of a person’s voice or likeness | 190 | 38 | 36 | 35 | 0 | 2 | 0 | 0 | 0 | 0 | 0 | 5.3 |
| Subject\|studies and task forces | Subject | studies and task forces | 239 | 37 | 35 | 34 | 0 | 2 | 0 | 0 | 0 | 0 | 0 | 6.8 |
| Subject\|consumer protection and scams | Subject | consumer protection and scams | 331 | 36 | 31 | 30 | 0 | 3 | 0 | 0 | 2 | 0 | 0 | 10.7 |
| Subject\|chatbots | Subject | chatbots | 216 | 30 | 28 | 26 | 0 | 2 | 0 | 0 | 0 | 0 | 0 | 7.7 |
| Subject\|personal data | Subject | personal data | 293 | 29 | 18 | 18 | 0 | 4 | 0 | 0 | 7 | 0 | 0 | 16.3 |
| Subject\|jobs and training | Subject | jobs and training | 156 | 15 | 15 | 15 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 10.4 |
| Subject\|AI research and industry | Subject | AI research and industry | 77 | 14 | 14 | 13 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 5.5 |
| Subject\|insurance | Subject | insurance | 185 | 17 | 12 | 12 | 0 | 3 | 0 | 0 | 2 | 0 | 0 | 15.4 |
| Subject\|public money for AI | Subject | public money for AI | 179 | 12 | 12 | 12 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 14.9 |
| Subject\|police and courts | Subject | police and courts | 122 | 14 | 11 | 11 | 0 | 2 | 0 | 0 | 1 | 0 | 0 | 11.1 |
| Subject\|an AI office or regulator | Subject | an AI office or regulator | 94 | 10 | 10 | 9 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 9.4 |
| Subject\|hiring and employment | Subject | hiring and employment | 136 | 10 | 10 | 10 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 13.6 |
| Subject\|standards, tests and audits | Subject | standards, tests and audits | 194 | 9 | 9 | 8 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 21.6 |
| Subject\|face recognition and surveillance | Subject | face recognition and surveillance | 149 | 12 | 7 | 7 | 0 | 1 | 0 | 0 | 3 | 0 | 1 | 21.3 |
| Subject\|cybersecurity | Subject | cybersecurity | 35 | 6 | 6 | 5 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 5.8 |
| Subject\|the most capable AI models | Subject | the most capable AI models | 63 | 5 | 5 | 5 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 12.6 |
| Subject\|automated decisions about people | Subject | automated decisions about people | 189 | 11 | 4 | 4 | 0 | 2 | 0 | 0 | 5 | 0 | 0 | 47.2 |
| Subject\|copyright and patents | Subject | copyright and patents | 12 | 3 | 3 | 3 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 4.0 |
| Subject\|AI from foreign adversaries | Subject | AI from foreign adversaries | 15 | 2 | 2 | 2 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 7.5 |
| Subject\|data centers and energy | Subject | data centers and energy | 50 | 5 | 2 | 2 | 0 | 0 | 0 | 0 | 0 | 3 | 0 | 25.0 |
| Subject\|competition law | Subject | competition law | 52 | 3 | 1 | 1 | 0 | 0 | 0 | 0 | 2 | 0 | 0 | 52.0 |
| Subject\|general duties for companies | Subject | general duties for companies | 69 | 2 | 1 | 1 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 69.0 |
| Subject\|limits on state AI rules | Subject | limits on state AI rules | 6 | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 6.0 |
| Subject\|prices and rents set by software | Subject | prices and rents set by software | 177 | 7 | 1 | 1 | 0 | 2 | 0 | 0 | 4 | 0 | 0 | 177.0 |
| Subject\|banking and credit | Subject | banking and credit | 18 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  |
