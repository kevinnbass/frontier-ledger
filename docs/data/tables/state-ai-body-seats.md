# Seats on the AI groups

Table `state-ai-body-seats` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One seat, or one kind of seat, that the law or order names.

Note: A few lines stand for several people. Seats that the text only allows are marked.

- Rows: 473
- CSV: [state-ai-body-seats.csv](state-ai-body-seats.csv)
- Key: `seat_id`
- Shown on the site at: `#/analysis/state-ai-task-forces`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| seat_id | id | Key of the body and place of the seat in its text. |
| body_id | id | Key of the body. |
| state | string | State that made the group. |
| body | string | Name of the body. |
| kind | string | Whom the seat is for, one of 16 kinds. Expert is a seat for knowledge, with no side named, also where a university or another body will do. No side named is a seat that the text leaves open. |
| people | integer | Number of people. Blank where the text gives no number. |
| named_by | string | Who chooses the member. By office: the holder of the office sits by law. |
| required | string | Yes, or Allowed only where the text says that such a member may be named. |
| words | string | Words of the text; … stands where words between are left out. Capital letters of two states’ printed laws are set small. |
| text_url | url | Address of the text. |

## Rows

First 20 of 473 rows. The whole table is the CSV.

| seat_id | body_id | state | body | kind | people | named_by | required | words | text_url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| al21-01 | al21 | Alabama | Alabama Council on Advanced Technology and Artificial Intelligence | Expert, no side named | 14 | Governor | Yes | Fourteen members appointed by the Governor … shall have one or more of the following qualifications: Expertise in matters relating to artificial intelligence, workforce development, technology, ethics, privacy, or computer science | https://alison.legislature.state.al.us/files/pdf/SearchableInstruments/2021RS/PrintFiles/SB78-Enr.pdf |
| al21-02 | al21 | Alabama | Alabama Council on Advanced Technology and Artificial Intelligence | State office | 1 | By office | Yes | The Secretary of Commerce, or his or her designee | https://alison.legislature.state.al.us/files/pdf/SearchableInstruments/2021RS/PrintFiles/SB78-Enr.pdf |
| al21-03 | al21 | Alabama | Alabama Council on Advanced Technology and Artificial Intelligence | State office | 1 | By office | Yes | The Secretary of Information Technology, or his or her designee | https://alison.legislature.state.al.us/files/pdf/SearchableInstruments/2021RS/PrintFiles/SB78-Enr.pdf |
| al21-04 | al21 | Alabama | Alabama Council on Advanced Technology and Artificial Intelligence | College or university | 2 | Lieutenant governor | Yes | Two members appointed by the Lieutenant Governor, at least one of whom shall be an employee, board member, or trustee of an Alabama public community college or a four-year public institution of higher education | https://alison.legislature.state.al.us/files/pdf/SearchableInstruments/2021RS/PrintFiles/SB78-Enr.pdf |
| al21-05 | al21 | Alabama | Alabama Council on Advanced Technology and Artificial Intelligence | State legislator | 2 | Speaker of the house | Yes | Two members of the Alabama House of Representatives appointed by the Speaker of the House | https://alison.legislature.state.al.us/files/pdf/SearchableInstruments/2021RS/PrintFiles/SB78-Enr.pdf |
| al21-06 | al21 | Alabama | Alabama Council on Advanced Technology and Artificial Intelligence | State legislator | 2 | Senate president pro tempore | Yes | Two members of the Alabama Senate appointed by the Senate President Pro Tempore | https://alison.legislature.state.al.us/files/pdf/SearchableInstruments/2021RS/PrintFiles/SB78-Enr.pdf |
| al24-01 | al24 | Alabama | Governor’s Task Force on Generative Artificial Intelligence | No side named |  | Governor | Yes | The members of the Task Force shall be appointed by, and serve at the pleasure of, the Governor | https://governor.alabama.gov/assets/2024/02/EO-738-Artificial-Intelligence.pdf |
| ca24-01 | ca24 | California | Working group on AI in public schools | Schools, teachers, students, parents |  | Superintendent | Yes | Current, credentialed public school teachers serving in elementary and secondary teaching positions | https://downloads.leginfo.legislature.ca.gov/pubinfo_2023.zip (member BILL_VERSION_TBL_20456.lob, bill version 20230SB128892CHP) |
| ca24-02 | ca24 | California | Working group on AI in public schools | Schools, teachers, students, parents |  | Superintendent | Yes | Classified public school staff | https://downloads.leginfo.legislature.ca.gov/pubinfo_2023.zip (member BILL_VERSION_TBL_20456.lob, bill version 20230SB128892CHP) |
| ca24-03 | ca24 | California | Working group on AI in public schools | Schools, teachers, students, parents |  | Superintendent | Yes | Schoolsite administrators | https://downloads.leginfo.legislature.ca.gov/pubinfo_2023.zip (member BILL_VERSION_TBL_20456.lob, bill version 20230SB128892CHP) |
| ca24-04 | ca24 | California | Working group on AI in public schools | Schools, teachers, students, parents |  | Superintendent | Yes | School district or county office of education administrators | https://downloads.leginfo.legislature.ca.gov/pubinfo_2023.zip (member BILL_VERSION_TBL_20456.lob, bill version 20230SB128892CHP) |
| ca24-05 | ca24 | California | Working group on AI in public schools | Schools, teachers, students, parents |  | Superintendent | Yes | Pupils enrolled in public school | https://downloads.leginfo.legislature.ca.gov/pubinfo_2023.zip (member BILL_VERSION_TBL_20456.lob, bill version 20230SB128892CHP) |
| ca24-06 | ca24 | California | Working group on AI in public schools | College or university |  | Superintendent | Yes | University and community college faculty, including academics with expertise in artificial intelligence and its uses in education | https://downloads.leginfo.legislature.ca.gov/pubinfo_2023.zip (member BILL_VERSION_TBL_20456.lob, bill version 20230SB128892CHP) |
| ca24-07 | ca24 | California | Working group on AI in public schools | Business that knows or uses AI |  | Superintendent | Yes | Representatives of private sector business or industry, with expertise in artificial intelligence and its uses in education | https://downloads.leginfo.legislature.ca.gov/pubinfo_2023.zip (member BILL_VERSION_TBL_20456.lob, bill version 20230SB128892CHP) |
| ca25-01 | ca25 | California | CalCompute consortium | College or university | 4 | Secretary of government operations | Yes | Four representatives of the University of California and other public and private academic research institutions and national laboratories | https://downloads.leginfo.legislature.ca.gov/pubinfo_2025.zip (member BILL_VERSION_TBL_8965.lob, bill version 20250SB5390CHP) |
| ca25-02 | ca25 | California | CalCompute consortium | Worker or union | 3 | Speaker of the assembly | Yes | Three representatives of impacted workforce labor organizations | https://downloads.leginfo.legislature.ca.gov/pubinfo_2025.zip (member BILL_VERSION_TBL_8965.lob, bill version 20250SB5390CHP) |
| ca25-03 | ca25 | California | CalCompute consortium | Civil rights, privacy or community group | 3 | Senate rules committee | Yes | Three representatives of stakeholder groups with relevant expertise and experience, including, but not limited to, ethicists, consumer rights advocates, and other public interest advocates | https://downloads.leginfo.legislature.ca.gov/pubinfo_2025.zip (member BILL_VERSION_TBL_8965.lob, bill version 20250SB5390CHP) |
| ca25-04 | ca25 | California | CalCompute consortium | Expert, no side named | 4 | Secretary of government operations | Yes | Four experts in technology and artificial intelligence to provide technical assistance | https://downloads.leginfo.legislature.ca.gov/pubinfo_2025.zip (member BILL_VERSION_TBL_8965.lob, bill version 20250SB5390CHP) |
| ca26a-01 | ca26a | California | Working groups on independent verification of AI | Technology or AI industry |  | State agency | Yes | engineers from AI companies that are competitors | https://downloads.leginfo.legislature.ca.gov/pubinfo_2025.zip (member BILL_VERSION_TBL_18606.lob, bill version 20250SB81389CHP) |
| ca26a-02 | ca26a | California | Working groups on independent verification of AI | Expert, no side named |  | State agency | Yes | AI safety experts | https://downloads.leginfo.legislature.ca.gov/pubinfo_2025.zip (member BILL_VERSION_TBL_18606.lob, bill version 20250SB81389CHP) |
