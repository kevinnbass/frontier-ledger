# Interests map: companies

Table `ai-interest-companies` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One company of the map, with its answers on each kind of bill and its political committee.

Note: A committee gives money from its donors, not from the company.

- Rows: 16
- CSV: [ai-interest-companies.csv](ai-interest-companies.csv)
- Key: `company`
- Shown on the site at: `#/analysis/ai-company-interests-map`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| company | id | Name of the company. |
| company_key | string | Company, short. |
| chips | string | Tighter chip export controls. Yes, No, Mixed, No side or Nothing found. |
| largest_models | string | Duties for the largest models. Yes, No, Mixed, No side or Nothing found. |
| testing | string | Required outside testing. Yes, No, Mixed, No side or Nothing found. |
| minors | string | Duties to protect minors. Yes, No, Mixed, No side or Nothing found. |
| deepfakes | string | Rules against deepfakes. Yes, No, Mixed, No side or Nothing found. |
| decisions | string | Rules for AI that judges people. Yes, No, Mixed, No side or Nothing found. |
| privacy | string | Stricter privacy law. Yes, No, Mixed, No side or Nothing found. |
| training_data | string | Duties on training data. Yes, No, Mixed, No side or Nothing found. |
| liability | string | More liability for harm. Yes, No, Mixed, No side or Nothing found. |
| federal_bar | string | Federal bar on state AI laws. Yes, No, Mixed, No side or Nothing found. |
| data_centers | string | Faster data center building. Yes, No, Mixed, No side or Nothing found. |
| government_use | string | More AI in government. Yes, No, Mixed, No side or Nothing found. |
| training_visas | string | Job training and visas. Yes, No, Mixed, No side or Nothing found. |
| public_money | string | Public money. Yes, No, Mixed, No side or Nothing found. |
| yes | integer | Kinds with the answer yes. |
| no | integer | Kinds with the answer no. |
| mixed | integer | Kinds with a mixed answer. |
| no_side | integer | Kinds with lobbying or words and no side found. |
| nothing | integer | Kinds with nothing found. |
| pac | string | Name of the political committee, as filed. Blank where none was found. |
| members_paid | integer | Members of Congress paid by it. Blank without a committee. |
| members_usd | usd | Sum of those payments. |
| pac_read_to | date | Last day of its reports read. |
| pac_url | url | Page of the committee at the Federal Election Commission. |
| read_to | date | Last day to which the statements and reports were read. |

## Rows

All 16 rows.

| company | company_key | chips | largest_models | testing | minors | deepfakes | decisions | privacy | training_data | liability | federal_bar | data_centers | government_use | training_visas | public_money | yes | no | mixed | no_side | nothing | pac | members_paid | members_usd | pac_read_to | pac_url | read_to |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Anthropic | anthropic | Yes | Yes | Yes | Yes | No side | No side | Nothing found | No | Mixed | Mixed | Mixed | Mixed | Yes | Yes | 6 | 1 | 4 | 2 | 1 | ANTHROPIC PBC POLITICAL ACTION COMMITTEE | 87 | 216500.00 | 2026-11-23 | https://www.fec.gov/data/committee/C00946111/?cycle=2026 | 2026-12-17 |
| OpenAI | openai | Mixed | Mixed | Mixed | Yes | Yes | No | Yes | No | Mixed | Mixed | Mixed | Yes | Yes | Yes | 6 | 2 | 6 | 0 | 0 |  |  |  |  |  | 2026-12-17 |
| Google | google | Mixed | Mixed | Mixed | Mixed | Yes | Mixed | Mixed | Mixed | No | Yes | Mixed | Yes | Yes | Yes | 5 | 1 | 8 | 0 | 0 | GOOGLE LLC NETPAC | 264 | 1553384.32 | 2026-11-23 | https://www.fec.gov/data/committee/C00428623/?cycle=2026 | 2026-12-17 |
| Meta | meta | Mixed | Mixed | No | Mixed | Mixed | No side | Yes | No | Mixed | Yes | Yes | Yes | Yes | Yes | 6 | 2 | 5 | 1 | 0 | META PLATFORMS, INC. PAC | 97 | 321000.00 | 2026-11-23 | https://www.fec.gov/data/committee/C00502906/?cycle=2026 | 2026-12-17 |
| Microsoft | microsoft | Mixed | Yes | Yes | Yes | Yes | Yes | Yes | No | Yes | Yes | Mixed | Mixed | Yes | Yes | 10 | 1 | 3 | 0 | 0 | MICROSOFT CORPORATION STAKEHOLDERS VOLUNTARY PAC - MSVPAC | 190 | 969000.00 | 2026-11-23 | https://www.fec.gov/data/committee/C00227546/?cycle=2026 | 2026-12-17 |
| Amazon | amazon | Mixed | No | No side | No | Yes | No | Yes | No side | No side | No side | Mixed | Yes | Yes | Yes | 5 | 3 | 2 | 4 | 0 | AMAZON.COM SERVICES LLC SEPARATE SEGREGATED FUND (AMAZON PAC) | 261 | 1361500.00 | 2026-11-23 | https://www.fec.gov/data/committee/C00360354/?cycle=2026 | 2026-12-17 |
| Apple | apple | No side | No side | Nothing found | Mixed | No | No side | Yes | No side | No side | Nothing found | No side | No side | Yes | Yes | 3 | 1 | 1 | 7 | 2 |  |  |  |  |  | 2026-12-17 |
| Nvidia | nvidia | Mixed | Mixed | No side | Nothing found | Nothing found | Nothing found | Nothing found | No side | Nothing found | Yes | No side | Yes | Mixed | Yes | 3 | 0 | 3 | 3 | 5 | NVIDIA CORPORATION EMPLOYEES FEDERAL POLITICAL ACTION COMMITTEE (NVPAC) | 0 | 0.00 | 2026-11-23 | https://www.fec.gov/data/committee/C00960070/?cycle=2026 | 2026-12-17 |
| AMD | amd | No | Nothing found | Nothing found | Nothing found | Nothing found | No side | Nothing found | Nothing found | Nothing found | Yes | No side | Nothing found | Yes | Yes | 3 | 1 | 0 | 2 | 8 | ADVANCED MICRO DEVICES, INC. PAC | 12 | 45500.00 | 2026-11-23 | https://www.fec.gov/data/committee/C00404483/?cycle=2026 | 2026-12-17 |
| Intel | intel | No | No side | No side | Nothing found | No side | Nothing found | Yes | Nothing found | Nothing found | Nothing found | No side | Yes | Yes | Yes | 4 | 1 | 0 | 4 | 5 | INTEL CORPORATION POLITICAL ACTION COMMITTEE | 69 | 173500.00 | 2026-11-23 | https://www.fec.gov/data/committee/C00125641/?cycle=2026 | 2026-12-17 |
| xAI | xai | No side | Mixed | No side | Yes | Mixed | No | No side | No | No side | No side | No side | No side | Mixed | No side | 1 | 2 | 3 | 8 | 0 | SPACE EXPLORATION TECHNOLOGIES CORP. PAC | 186 | 2037500.00 | 2026-11-23 | https://www.fec.gov/data/committee/C00411116/?cycle=2026 | 2026-12-17 |
| Palantir | palantir | Yes | No side | No side | Nothing found | Nothing found | No side | Yes | Nothing found | Yes | No side | Nothing found | Yes | Nothing found | Yes | 5 | 0 | 0 | 4 | 5 | EMPLOYEES OF PALANTIR TECHNOLOGIES INC. PAC | 16 | 60000.00 | 2026-11-23 | https://www.fec.gov/data/committee/C00498691/?cycle=2026 | 2026-12-17 |
| IBM | ibm | Mixed | No | No | No side | Yes | Mixed | Yes | Mixed | Mixed | Yes | No side | Mixed | Yes | Yes | 5 | 2 | 5 | 2 | 0 |  |  |  |  |  | 2026-12-17 |
| Oracle | oracle | No | Nothing found | Nothing found | Nothing found | Nothing found | No side | No side | No side | Yes | Nothing found | No side | No side | No side | No side | 1 | 1 | 0 | 7 | 5 | ORACLE AMERICA, INC. POLITICAL ACTION COMMITTEE (ORACLE PAC) | 85 | 211270.00 | 2026-11-23 | https://www.fec.gov/data/committee/C00323048/?cycle=2026 | 2026-12-17 |
| Salesforce | salesforce | No side | No side | No side | No side | No side | Yes | Yes | No side | Yes | Nothing found | No side | Yes | Yes | Yes | 6 | 0 | 0 | 7 | 1 | SALESFORCE, INC VOLUNTARY POLITICAL PARTICIPATION NETWORK | 0 | 0.00 | 2026-11-23 | https://www.fec.gov/data/committee/C00511600/?cycle=2026 | 2026-12-17 |
| Andreessen Horowitz | a16z | Mixed | Mixed | No | Yes | No side | No | Nothing found | No | Mixed | Mixed | Mixed | Yes | Yes | Mixed | 3 | 3 | 6 | 1 | 1 |  |  |  |  |  | 2026-12-17 |
