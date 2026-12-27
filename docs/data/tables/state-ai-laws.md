# State laws with a part on AI

Table `state-ai-laws` of Frontier Ledger. Roster as of 2026-11-26.

One row is: Bills introduced and laws with an AI part in the last text: in all places, or in one year, state or subject.

Note: Broad acts, drafts and resolutions are left out. A law has several subjects, so the rows of subjects must not be added.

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
| bills_introduced | integer | Bills on AI introduced, each counted once. Blank for a year. |
| became_law | integer | Of these, bills that became law, with or without the part on AI. |
| ai_laws | integer | Laws whose last text still has a part on AI. |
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
| All\|All places | All | All places | 2855 | 420 | 375 | 361 | 18 | 27 | 5 | 13 | 7.6 |
| Year\|2018 | Year | 2018 |  | 1 | 1 | 1 | 0 | 0 | 0 | 0 |  |
| Year\|2019 | Year | 2019 |  | 6 | 5 | 5 | 1 | 0 | 0 | 1 |  |
| Year\|2020 | Year | 2020 |  | 2 | 2 | 2 | 0 | 0 | 0 | 0 |  |
| Year\|2021 | Year | 2021 |  | 6 | 5 | 5 | 0 | 0 | 0 | 1 |  |
| Year\|2022 | Year | 2022 |  | 8 | 7 | 6 | 1 | 1 | 0 | 0 |  |
| Year\|2023 | Year | 2023 |  | 23 | 21 | 21 | 4 | 0 | 0 | 2 |  |
| Year\|2024 | Year | 2024 |  | 91 | 85 | 83 | 0 | 5 | 0 | 1 |  |
| Year\|2025 | Year | 2025 |  | 148 | 132 | 128 | 11 | 6 | 3 | 7 |  |
| Year\|2026 | Year | 2026 |  | 134 | 116 | 109 | 0 | 15 | 2 | 1 |  |
| Year\|Day not printed | Year | Day not printed |  | 1 | 1 | 1 | 1 | 0 | 0 | 0 |  |
| State\|California | State | California | 171 | 70 | 60 | 60 | 0 | 9 | 0 | 1 | 2.9 |
| State\|Maryland | State | Maryland | 117 | 27 | 22 | 19 | 0 | 5 | 0 | 0 | 5.3 |
| State\|New York | State | New York | 344 | 20 | 20 | 20 | 0 | 0 | 0 | 0 | 17.2 |
| State\|Texas | State | Texas | 128 | 19 | 17 | 17 | 16 | 0 | 0 | 2 | 7.5 |
| State\|Illinois | State | Illinois | 176 | 17 | 16 | 16 | 0 | 1 | 0 | 0 | 11.0 |
| State\|Rhode Island | State | Rhode Island | 62 | 16 | 16 | 8 | 0 | 0 | 0 | 0 | 3.9 |
| State\|Utah | State | Utah | 33 | 20 | 16 | 16 | 0 | 0 | 0 | 4 | 2.1 |
| State\|Colorado | State | Colorado | 29 | 13 | 13 | 13 | 0 | 0 | 0 | 0 | 2.2 |
| State\|North Dakota | State | North Dakota | 14 | 12 | 12 | 12 | 0 | 0 | 0 | 0 | 1.2 |
| State\|Tennessee | State | Tennessee | 82 | 12 | 11 | 11 | 0 | 1 | 0 | 0 | 7.5 |
| State\|Virginia | State | Virginia | 79 | 16 | 11 | 8 | 0 | 2 | 3 | 0 | 7.2 |
| State\|Louisiana | State | Louisiana | 37 | 10 | 10 | 10 | 0 | 0 | 0 | 0 | 3.7 |
| State\|Montana | State | Montana | 14 | 10 | 10 | 10 | 0 | 0 | 0 | 0 | 1.4 |
| State\|Hawaii | State | Hawaii | 96 | 9 | 9 | 9 | 0 | 0 | 0 | 0 | 10.7 |
| State\|Arizona | State | Arizona | 39 | 8 | 7 | 7 | 0 | 1 | 0 | 0 | 5.6 |
| State\|Idaho | State | Idaho | 31 | 8 | 7 | 7 | 0 | 0 | 0 | 1 | 4.4 |
| State\|Oregon | State | Oregon | 22 | 7 | 7 | 7 | 0 | 0 | 0 | 0 | 3.1 |
| State\|Vermont | State | Vermont | 48 | 7 | 7 | 7 | 0 | 0 | 0 | 0 | 6.9 |
| State\|Washington | State | Washington | 60 | 7 | 7 | 7 | 0 | 0 | 0 | 0 | 8.6 |
| State\|Arkansas | State | Arkansas | 15 | 6 | 6 | 6 | 0 | 0 | 0 | 0 | 2.5 |
| State\|Delaware | State | Delaware | 9 | 6 | 6 | 6 | 0 | 0 | 0 | 0 | 1.5 |
| State\|Alabama | State | Alabama | 27 | 6 | 5 | 5 | 1 | 0 | 0 | 1 | 5.4 |
| State\|Florida | State | Florida | 64 | 6 | 5 | 5 | 0 | 0 | 1 | 0 | 12.8 |
| State\|Indiana | State | Indiana | 18 | 7 | 5 | 5 | 0 | 2 | 0 | 0 | 3.6 |
| State\|South Carolina | State | South Carolina | 30 | 5 | 5 | 5 | 0 | 0 | 0 | 0 | 6.0 |
| State\|West Virginia | State | West Virginia | 25 | 5 | 5 | 5 | 0 | 0 | 0 | 0 | 5.0 |
| State\|Connecticut | State | Connecticut | 42 | 7 | 4 | 4 | 0 | 3 | 0 | 0 | 10.5 |
| State\|Georgia | State | Georgia | 38 | 5 | 4 | 4 | 0 | 0 | 0 | 1 | 9.5 |
| State\|Kansas | State | Kansas | 17 | 6 | 4 | 4 | 0 | 2 | 0 | 0 | 4.2 |
| State\|Mississippi | State | Mississippi | 44 | 4 | 4 | 4 | 0 | 0 | 0 | 0 | 11.0 |
| State\|Nevada | State | Nevada | 22 | 4 | 4 | 4 | 0 | 0 | 0 | 0 | 5.5 |
| State\|Pennsylvania | State | Pennsylvania | 75 | 4 | 4 | 4 | 0 | 0 | 0 | 0 | 18.8 |
| State\|Maine | State | Maine | 18 | 3 | 3 | 3 | 0 | 0 | 0 | 0 | 6.0 |
| State\|Michigan | State | Michigan | 25 | 3 | 3 | 3 | 0 | 0 | 0 | 0 | 8.3 |
| State\|Nebraska | State | Nebraska | 11 | 3 | 3 | 3 | 0 | 0 | 0 | 0 | 3.7 |
| State\|New Hampshire | State | New Hampshire | 16 | 4 | 3 | 3 | 0 | 0 | 0 | 1 | 5.3 |
| State\|New Jersey | State | New Jersey | 206 | 3 | 3 | 3 | 0 | 0 | 0 | 0 | 68.7 |
| State\|New Mexico | State | New Mexico | 22 | 3 | 3 | 3 | 0 | 0 | 0 | 0 | 7.3 |
| State\|Oklahoma | State | Oklahoma | 55 | 3 | 3 | 3 | 0 | 0 | 0 | 0 | 18.3 |
| State\|Iowa | State | Iowa | 56 | 2 | 2 | 2 | 0 | 0 | 0 | 0 | 28.0 |
| State\|Massachusetts | State | Massachusetts | 117 | 2 | 2 | 2 | 0 | 0 | 0 | 0 | 58.5 |
| State\|Minnesota | State | Minnesota | 85 | 2 | 2 | 2 | 0 | 0 | 0 | 0 | 42.5 |
| State\|South Dakota | State | South Dakota | 10 | 2 | 2 | 2 | 0 | 0 | 0 | 0 | 5.0 |
| State\|Wisconsin | State | Wisconsin | 35 | 2 | 2 | 2 | 0 | 0 | 0 | 0 | 17.5 |
| State\|Guam | State | Guam | 1 | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1.0 |
| State\|Kentucky | State | Kentucky | 29 | 2 | 1 | 1 | 0 | 0 | 1 | 0 | 29.0 |
| State\|North Carolina | State | North Carolina | 56 | 4 | 1 | 1 | 0 | 1 | 0 | 2 | 56.0 |
| State\|Puerto Rico | State | Puerto Rico | 13 | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 13.0 |
| State\|Wyoming | State | Wyoming | 3 | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 3.0 |
| State\|Alaska | State | Alaska | 13 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  |
| State\|District of Columbia | State | District of Columbia | 5 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  |
| State\|Missouri | State | Missouri | 44 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  |
| State\|Ohio | State | Ohio | 27 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  |
| Subject\|labels on AI content | Subject | labels on AI content | 660 | 96 | 93 | 89 | 3 | 3 | 0 | 0 | 7.1 |
| Subject\|crimes and penalties | Subject | crimes and penalties | 397 | 78 | 74 | 72 | 6 | 3 | 0 | 1 | 5.4 |
| Subject\|sexual deepfakes | Subject | sexual deepfakes | 238 | 66 | 63 | 63 | 8 | 2 | 0 | 1 | 3.8 |
| Subject\|liability for harm | Subject | liability for harm | 487 | 59 | 57 | 56 | 2 | 1 | 0 | 1 | 8.5 |
| Subject\|children and teenagers | Subject | children and teenagers | 256 | 54 | 53 | 53 | 5 | 1 | 0 | 0 | 4.8 |
| Subject\|health care | Subject | health care | 299 | 46 | 42 | 39 | 3 | 4 | 0 | 0 | 7.1 |
| Subject\|the government’s own use of AI | Subject | the government’s own use of AI | 379 | 45 | 41 | 41 | 5 | 4 | 0 | 0 | 9.2 |
| Subject\|schools and universities | Subject | schools and universities | 267 | 41 | 36 | 35 | 0 | 5 | 0 | 0 | 7.4 |
| Subject\|elections and political ads | Subject | elections and political ads | 239 | 37 | 35 | 34 | 1 | 2 | 0 | 0 | 6.8 |
| Subject\|studies and task forces | Subject | studies and task forces | 236 | 35 | 32 | 32 | 2 | 2 | 0 | 1 | 7.4 |
| Subject\|chatbots | Subject | chatbots | 204 | 30 | 28 | 26 | 0 | 2 | 0 | 0 | 7.3 |
| Subject\|consumer protection and scams | Subject | consumer protection and scams | 299 | 29 | 26 | 25 | 2 | 3 | 0 | 0 | 11.5 |
| Subject\|copies of a person’s voice or likeness | Subject | copies of a person’s voice or likeness | 150 | 27 | 25 | 24 | 0 | 1 | 0 | 1 | 6.0 |
| Subject\|personal data | Subject | personal data | 265 | 25 | 21 | 20 | 1 | 3 | 0 | 1 | 12.6 |
| Subject\|jobs and training | Subject | jobs and training | 149 | 14 | 14 | 14 | 1 | 0 | 0 | 0 | 10.6 |
| Subject\|police and courts | Subject | police and courts | 112 | 14 | 14 | 14 | 2 | 0 | 0 | 0 | 8.0 |
| Subject\|AI research and industry | Subject | AI research and industry | 72 | 13 | 13 | 12 | 1 | 0 | 0 | 0 | 5.5 |
| Subject\|insurance | Subject | insurance | 171 | 16 | 13 | 13 | 1 | 3 | 0 | 0 | 13.2 |
| Subject\|an AI office or regulator | Subject | an AI office or regulator | 81 | 10 | 10 | 9 | 2 | 0 | 0 | 0 | 8.1 |
| Subject\|hiring and employment | Subject | hiring and employment | 122 | 10 | 10 | 10 | 0 | 0 | 0 | 0 | 12.2 |
| Subject\|public money for AI | Subject | public money for AI | 172 | 10 | 10 | 10 | 0 | 0 | 0 | 0 | 17.2 |
| Subject\|face recognition and surveillance | Subject | face recognition and surveillance | 137 | 10 | 9 | 9 | 2 | 0 | 0 | 1 | 15.2 |
| Subject\|standards, tests and audits | Subject | standards, tests and audits | 181 | 9 | 9 | 8 | 0 | 0 | 0 | 0 | 20.1 |
| Subject\|automated decisions about people | Subject | automated decisions about people | 175 | 10 | 8 | 7 | 1 | 1 | 0 | 1 | 21.9 |
| Subject\|data centers and energy | Subject | data centers and energy | 46 | 5 | 5 | 5 | 0 | 0 | 0 | 0 | 9.2 |
| Subject\|the most capable AI models | Subject | the most capable AI models | 54 | 5 | 5 | 5 | 0 | 0 | 0 | 0 | 10.8 |
| Subject\|copyright and patents | Subject | copyright and patents | 12 | 3 | 3 | 3 | 0 | 0 | 0 | 0 | 4.0 |
| Subject\|cybersecurity | Subject | cybersecurity | 28 | 3 | 3 | 3 | 0 | 0 | 0 | 0 | 9.3 |
| Subject\|AI from foreign adversaries | Subject | AI from foreign adversaries | 13 | 2 | 2 | 2 | 0 | 0 | 0 | 0 | 6.5 |
| Subject\|competition law | Subject | competition law | 47 | 2 | 2 | 2 | 0 | 0 | 0 | 0 | 23.5 |
| Subject\|prices and rents set by software | Subject | prices and rents set by software | 154 | 4 | 2 | 2 | 0 | 2 | 0 | 0 | 77.0 |
| Subject\|general duties for companies | Subject | general duties for companies | 55 | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 55.0 |
| Subject\|limits on state AI rules | Subject | limits on state AI rules | 5 | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 5.0 |
| Subject\|banking and credit | Subject | banking and credit | 17 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  |
