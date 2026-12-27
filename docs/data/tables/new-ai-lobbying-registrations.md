# New lobbying registrations that name AI

Table `new-ai-lobbying-registrations` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One new federal lobbying registration that names artificial intelligence.

Note: Since January 2020. There may be more than were found. A client can have several. Forms that name only machine learning are not here.

- Rows: 737
- CSV: [new-ai-lobbying-registrations.csv](new-ai-lobbying-registrations.csv)
- Key: `registration_id`
- Shown on the site at: `#/analysis/new-lobbying-registrations-on-ai`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| registration_id | id | Number of the filing in the federal lobbying register. |
| year | year | Year under which the register files the form. |
| posted_day | date | Day on which the register posted it. |
| short_name | string | Name used in the text of the page, for the first ten newcomers of 2026. |
| client | string | Client as the register named it when this site saved the form. Some names have changed since. Where this site found another name on the form, that name follows in parentheses. |
| client_id | string | One client under all its spellings. |
| kind | string | Kind of client, this site’s own label from the description on the form or, where that is general, the name and issues. |
| country | string | Country of the client’s address on the form. |
| firm | string | Who registered: a lobbying firm, or the client itself, as the register named it when this site saved the form. |
| files_itself | string | yes if the client registered itself. |
| words | string | Words of the form around the first place that names AI. A slash parts two entries of the form. |
| named_as | string | artificial intelligence if the form writes it out, misspelled or not, else AI. |
| new_to_lobbying | string | yes if this site found no filing of an earlier year under the client’s name or a former name. |
| first_year | string | Earliest year in which this site found the client in the register’s records. The true start can be earlier. |
| first_seen_in | string | Where that year was read: the first registration, an older filing, the start date in the register’s client list, or by hand. |
| url | url | The registration. |
| first_ten_2026 | integer | Place among the first ten newcomers of 2026, by the time of posting. Blank for the rest. |

## Rows

First 20 of 737 rows. The whole table is the CSV.

| registration_id | year | posted_day | short_name | client | client_id | kind | country | firm | files_itself | words | named_as | new_to_lobbying | first_year | first_seen_in | url | first_ten_2026 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 4d7578d9-1f17-4331-954c-ac8ced285367 | 2020 | 2020-03-10 |  | BSA, THE SOFTWARE ALLIANCE | bsa-the-software-alliance | Trade or professional group | United States of America | TIM YEHL, LLC | no | Issues related to privacy, AI, encryption and cybersecurity. | AI | no | 1999 or earlier | older filing | https://lda.gov/filings/public/filing/4d7578d9-1f17-4331-954c-ac8ced285367/print/ |  |
| a267e673-30a7-49c6-934b-15b37b464ffe | 2020 | 2020-03-13 |  | BSA, THE SOFTWARE ALLIANCE | bsa-the-software-alliance | Trade or professional group | United States of America | CAPITOL HILL POLICY GROUP LLC | no | Federal legislative and regulatory matters related to artificial intelligence, appropriations, crossborder data, cybersecurity, data security, and privacy. | artificial intelligence | no | 1999 or earlier | older filing | https://lda.gov/filings/public/filing/a267e673-30a7-49c6-934b-15b37b464ffe/print/ |  |
| fcea66a7-8a27-47f5-81c6-0f8d411b99a5 | 2020 | 2020-03-27 |  | ARTIS TECHNONOGIES | artis-technonogies | Investor or financial company | United States of America | 1607 STRATEGIES, LLC | no | Consumer lending issues as they relates to artificial intelligence. | artificial intelligence | yes | 2020 | registration | https://lda.gov/filings/public/filing/fcea66a7-8a27-47f5-81c6-0f8d411b99a5/print/ |  |
| 0f979aa2-1274-4281-92b3-61820606d81a | 2020 | 2020-04-06 |  | BSA, THE SOFTWARE ALLIANCE | bsa-the-software-alliance | Trade or professional group | United States of America | ICE MILLER STRATEGIES LLC | no | Federal issues related to artificial intelligence. | artificial intelligence | no | 1999 or earlier | older filing | https://lda.gov/filings/public/filing/0f979aa2-1274-4281-92b3-61820606d81a/print/ |  |
| 4e95e48a-e725-4823-8ea9-58c63d5f19cb | 2020 | 2020-04-14 |  | GIANT OAK, INC. | giant-oak | Other tech company | United States of America | CORNERSTONE GOVERNMENT AFFAIRS, INC. | no | congress and congressional committees on authorization, funding and procurement of artificial intelligence systems. Monitor federal and congressional issues related to operations and fielding | artificial intelligence | yes | 2020 | registration | https://lda.gov/filings/public/filing/4e95e48a-e725-4823-8ea9-58c63d5f19cb/print/ |  |
| a8bb1dae-7030-447b-b29c-f51f93c8ae43 | 2020 | 2020-04-16 |  | REVERT HEALTH, INC. | revert-health | Health care | United States of America | DLA PIPER LLP (US) | no | Health care, prescription drugs, and artificial intelligence. | artificial intelligence | yes | 2020 | registration | https://lda.gov/filings/public/filing/a8bb1dae-7030-447b-b29c-f51f93c8ae43/print/ |  |
| 5e2fb89b-229f-48fa-8750-b7b9ad720cbf | 2020 | 2020-05-15 |  | ZETA GLOBAL | zeta-global | Other tech company | United States of America | BALLARD PARTNERS | no | Data marketing powered by artificial intelligence. | artificial intelligence | yes | 2020 | registration | https://lda.gov/filings/public/filing/5e2fb89b-229f-48fa-8750-b7b9ad720cbf/print/ |  |
| b4c28d39-3980-42dd-ab51-d311cfa15d50 | 2020 | 2020-07-03 |  | AMERICAN INNOVATION: THE AI PROJECT, INC | american-innovation-the-ai-project | Trade or professional group | United States of America | HARBINGER STRATEGIES, LLC | no | Related to legislation on U.S investment in artificial intelligence, science, and technology. | artificial intelligence | yes | 2020 | registration | https://lda.gov/filings/public/filing/b4c28d39-3980-42dd-ab51-d311cfa15d50/print/ |  |
| e86d9e40-3211-47cc-9444-b2c76c2238d6 | 2020 | 2020-07-20 |  | TENSORX INC. | tensorx | AI company | United States of America | NAVIGATORS GLOBAL LLC (FORMERLY DC NAVIGATORS, LLC) | no | Issues related to machine learning and artificial intelligence solutions. | artificial intelligence | yes | 2020 | registration | https://lda.gov/filings/public/filing/e86d9e40-3211-47cc-9444-b2c76c2238d6/print/ |  |
| 1221b694-b1b1-4580-8a6c-3ec1ac078e4a | 2020 | 2020-09-08 |  | DATA ROBOT | datarobot | AI company | United States of America | COVE STRATEGIES | no | General conversations around machine learning artificial intelligence. | artificial intelligence | no | 2019 | by hand | https://lda.gov/filings/public/filing/1221b694-b1b1-4580-8a6c-3ec1ac078e4a/print/ |  |
| cd86a4c0-5d6c-42a5-9ca3-d09c624556aa | 2020 | 2020-09-17 |  | RHOMBUS POWER | rhombus-power | AI company | United States of America | PILLSBURY WINTHROP SHAW PITTMAN LLP | no | Artificial Intelligence issues. | artificial intelligence | yes | 2020 | registration | https://lda.gov/filings/public/filing/cd86a4c0-5d6c-42a5-9ca3-d09c624556aa/print/ |  |
| b5abfc69-c405-46c5-b092-9db90f9fe9e7 | 2020 | 2020-10-07 |  | PYMETRICS | pymetrics | AI company | United States of America | THE RABEN GROUP | no | Issues relating to legislation that concerns the use and development of fair and ethical artificial intelligence (AI) in hiring. | artificial intelligence | no | 2018 | client list | https://lda.gov/filings/public/filing/b5abfc69-c405-46c5-b092-9db90f9fe9e7/print/ |  |
| cd5cfbc9-c6a3-4f3a-8495-e474565bb576 | 2020 | 2020-10-15 |  | DATAROBOT, INC. | datarobot | AI company | United States of America | AVOQ, LLC | no | Issues related to Artificial Intelligence and data | artificial intelligence | no | 2019 | by hand | https://lda.gov/filings/public/filing/cd5cfbc9-c6a3-4f3a-8495-e474565bb576/print/ |  |
| cc677e87-13bc-4ef4-8b85-f6443145087b | 2020 | 2020-10-19 |  | INDIANA INNOVATION INSTITUTE | indiana-innovation-institute | Advocacy group or other nonprofit | United States of America | INNOVATIVE FEDERAL STRATEGIES, LLC | no | Hypersonics, Cyber-Physical Systems, Trusted Microelectronics, Artificial Intelligence, Next generation wireless networks. | artificial intelligence | yes | 2020 | registration | https://lda.gov/filings/public/filing/cc677e87-13bc-4ef4-8b85-f6443145087b/print/ |  |
| 2d058eba-a9c5-4c05-a1ba-04c0df63a795 | 2020 | 2020-11-20 |  | SERVICENOW, INC. | servicenow | Other tech company | United States of America | SERVICENOW, INC. | yes | Issues related to artificial intelligence, privacy, data protection, workforce development, healthcare and financial services. | artificial intelligence | no | 2016 | by hand | https://lda.gov/filings/public/filing/2d058eba-a9c5-4c05-a1ba-04c0df63a795/print/ |  |
| 125fd6d8-c2cd-46a8-a887-70811d28da34 | 2020 | 2021-01-12 |  | BAYLOR UNIVERSITY | baylor-university | School, university or education company | United States of America | AMERICAN DEFENSE INTERNATIONAL, INC. | no | Issues related to Artificial Intelligence and power/energy technology for the military. | artificial intelligence | no | 2006 | older filing | https://lda.gov/filings/public/filing/125fd6d8-c2cd-46a8-a887-70811d28da34/print/ |  |
| a0eb5d81-5d31-4ca4-8d94-eec8bbef99bd | 2020 | 2021-01-20 |  | FUTURE OF LIFE INSTITUTE | future-of-life-institute | Advocacy group or other nonprofit | United States of America | DLA PIPER LLP (US) | no | Policies and funding that support beneficial research and development of artificial intelligence. | artificial intelligence | yes | 2020 | registration | https://lda.gov/filings/public/filing/a0eb5d81-5d31-4ca4-8d94-eec8bbef99bd/print/ |  |
| 0b11a3e5-f1df-4e67-b883-459c4cf6e8a1 | 2020 | 2021-01-20 |  | AVATHON, INC. | avathon | AI company | United States of America | DLA PIPER LLP (US) | no | Artificial intelligence provisions and funding in defense appropriations and authorization legislation. | artificial intelligence | yes | 2020 | registration | https://lda.gov/filings/public/filing/0b11a3e5-f1df-4e67-b883-459c4cf6e8a1/print/ |  |
| ee78d240-9647-487f-aa5c-f7a711f2b417 | 2020 | 2021-02-03 |  | DATAROBOT, INC | datarobot | AI company | United States of America | FEROX STRATEGIES | no | Issues related to Artificial Intelligence and data | artificial intelligence | no | 2019 | by hand | https://lda.gov/filings/public/filing/ee78d240-9647-487f-aa5c-f7a711f2b417/print/ |  |
| 31ef1ccf-55a5-4c2e-998f-bce04f92b02d | 2021 | 2021-02-08 |  | CROWDAI, INC. | crowdai | AI company | United States of America | BECKER & POLIAKOFF, P.A. | no | Artificial Intelligence, Imagery Analytics, Disaster Mitigation, Counter-Trafficking | artificial intelligence | yes | 2021 | registration | https://lda.gov/filings/public/filing/31ef1ccf-55a5-4c2e-998f-bce04f92b02d/print/ |  |
