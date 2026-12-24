# Clients naming the FRONTIER Act

Table `frontier-act-clients` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One lobbying client whose report for the third quarter of 2026 names the FRONTIER Act or a bill called much like it.

Note: Count the rows where in_count is yes. The others print no number or another bill’s number.

- Rows: 29
- CSV: [frontier-act-clients.csv](frontier-act-clients.csv)
- Key: `client_id`
- Shown on the site at: `#/analysis/who-lobbied-on-the-frontier-act`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| client_id | id | Number of the client in the federal lobbying register. |
| client | string | Client as the register prints it, or the name this site uses for an AI or technology company, as of the day of the report. An organization with several entries stands under one name. |
| kind | string | Kind of organization, read from its name and the register’s description. |
| prints | string | Bill number printed beside the name. |
| in_count | string | yes where the report prints H.R. 9925. |
| words | string | Words of the report, copied. |
| report | string | quarterly report, final report (the lobbying for this client ended) or registration. |
| filed_by | string | Outside firm that filed the report, or its own staff. |
| posted | date | Day the report was posted. |
| report_url | url | Address of the report. |

## Rows

All 29 rows.

| client_id | client | kind | prints | in_count | words | report | filed_by | posted | report_url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 59201 | Anthropic | AI company | H.R. 9925 | yes | H.R.9925 - FRONTIER Act | quarterly report | its own staff | 2026-10-20 | https://lda.gov/filings/public/filing/d0b9f104-2212-4fcc-8304-5c978c366768/print/ |
| 152847 | FEDEX CORPORATION | other company or health plan | H.R. 9925 | yes | H.R.9925 - FRONTIER ACT | quarterly report | its own staff | 2026-10-20 | https://lda.gov/filings/public/filing/9717c12d-4329-4bd1-9688-c64ffa2aa4c3/print/ |
| 201038 | JPMORGAN CHASE HOLDINGS LLC | other company or health plan | H.R. 9925 | yes | H.R. 9925 | quarterly report | its own staff | 2026-10-20 | https://lda.gov/filings/public/filing/9be97df8-a0d0-4574-8566-b6c1ec9dea10/print/ |
| 127757 | KAISER FOUNDATION HEALTH PLAN INC | other company or health plan | H.R. 9925 | yes | H.R.9925 - FRONTIER Act | quarterly report | its own staff | 2026-10-16 | https://lda.gov/filings/public/filing/b0a4902c-6633-4648-b5ae-b94aa817c247/print/ |
| 199618 | PALO ALTO NETWORKS, INC. | other company or health plan | H.R. 9925 | yes | H.R. 9925, the FRONTIER Act | quarterly report | its own staff | 2026-10-16 | https://lda.gov/filings/public/filing/4f3e7247-951b-43a7-a7f1-12b65e8b279f/print/ |
| 177668 | TNC (US) HOLDINGS INC | other company or health plan | H.R. 9925 | yes | H.R.9925 - FRONTIER Act | quarterly report | its own staff | 2026-10-19 | https://lda.gov/filings/public/filing/ff56bc5b-921e-4e9c-9625-1f360340ce3a/print/ |
| 149707 | WALMART INC | other company or health plan | H.R. 9925 | yes | H.R.9925, the Frontier AI Act | quarterly report | its own staff | 2026-10-19 | https://lda.gov/filings/public/filing/b08665ed-884a-4920-af01-80a135ef105d/print/ |
| 67260 | AI INTEGRATORS COUNCIL | trade or professional group | H.R. 9925 | yes | H.R. 9925, FRONTEIR Act | quarterly report | FRANKLIN SQUARE GROUP, LLC | 2026-10-20 | https://lda.gov/filings/public/filing/62c99b5d-020c-4219-93bb-5faa8431d74c/print/ |
| 74562 | AMERICAN INNOVATORS NETWORK | trade or professional group | H.R. 9925 | yes | H.R. 9925, Frontier Risk Oversight, National Transparency, Independent Evaluation, and Reporting (FRONTEIR) Act | quarterly report | FRANKLIN SQUARE GROUP, LLC | 2026-10-20 | https://lda.gov/filings/public/filing/e6e16978-4827-451b-b1b9-4295bd211f67/print/ |
| 110754 | BUSINESS SOFTWARE ALLIANCE | trade or professional group | H.R. 9925 | yes | H.R. 9925 - FRONTIER Act | quarterly report | its own staff | 2026-10-23 | https://lda.gov/filings/public/filing/5ba3c793-d597-45e1-896b-4f44b0e904db/print/ |
| 146969 | CHAMBER OF COMMERCE OF THE U.S.A. | trade or professional group | H.R. 9925 | yes | H.R. 9925, Frontier Risk Oversight, National Transparency, Independent Evaluation, and Reporting (FRONTIER) Act | quarterly report | its own staff | 2026-10-20 | https://lda.gov/filings/public/filing/3754d07c-7ecc-4531-85c0-e4c3de7642a6/print/ |
| 134220 | NATIONAL ASSOCIATION OF CONVENIENCE STORES | trade or professional group | H.R. 9925 | yes | HR 9925 - Frontier Risk Oversight, National Transparency, Independent Evaluation, and Reporting Act | quarterly report | its own staff | 2026-10-20 | https://lda.gov/filings/public/filing/fe44cbcf-b64b-4403-b92e-5d8a3421fb75/print/ |
| 134255 | NATIONAL ASSOCIATION OF REALTORS | trade or professional group | H.R. 9925 | yes | H.R. 9925 FRONTIER Act | quarterly report | its own staff | 2026-10-20 | https://lda.gov/filings/public/filing/42cee678-7b46-4fec-bcc9-d67a7b34c86e/print/ |
| 134269 | NATIONAL ASSOCIATION OF WHOLESALER-DISTRIBUTORS | trade or professional group | H.R. 9925 | yes | H.R. 9925, Frontier Risk Oversight, National Transparency, Independent Evaluation and Reporting (FRONTIER) Act | quarterly report | its own staff | 2026-10-13 | https://lda.gov/filings/public/filing/4bcc7cd8-f649-4434-ab7b-c6414244f1c1/print/ |
| 156026 | SOFTWARE & INFORMATION INDUSTRY ASSOCIATION | trade or professional group | H.R. 9925 | yes | H.R.9925 - FRONTIER Act | quarterly report | its own staff | 2026-10-20 | https://lda.gov/filings/public/filing/ac082771-05ae-4460-85b7-e2130233bb8d/print/ |
| 201734 | THE INSTITUTE OF INTERNAL AUDITORS | trade or professional group | H.R. 9925 | yes | recommendations for strengthening the Frontier Risk Oversight, National Transparency, Independent Evaluation, and Reporting Act (FRONTIER ACT; H.R. 9925) | quarterly report | its own staff | 2026-10-20 | https://lda.gov/filings/public/filing/39e429b6-80ba-4185-83da-5b069be79065/print/ |
| 102662 | AMERICAN CIVIL LIBERTIES UNION | nonprofit or advocacy group | H.R. 9925 | yes | H.R. 9925-FRONTIER Act | quarterly report | its own staff | 2026-10-19 | https://lda.gov/filings/public/filing/37c0b26b-2987-4420-8d92-b9c395b8f811/print/ |
| 67891 | CONTROL AI US, INC. | nonprofit or advocacy group | H.R. 9925 | yes | H.R. 9925 FRONTEIR Act | quarterly report | its own staff | 2026-10-19 | https://lda.gov/filings/public/filing/6596dda6-fa1c-448a-9967-688ee49e3b6b/print/ |
| 74573 | GUARDRAILS ACTION, INC. | nonprofit or advocacy group | H.R. 9925 | yes | H.R. 9925 - Frontier Risk Oversight, National Transparency, Independent Evaluation, and Reporting Act - opposed | quarterly report | PORT SIDE STRATEGIES, LLC | 2026-10-19 | https://lda.gov/filings/public/filing/9c415108-dbc3-4540-809a-eb402d2c6afd/print/ |
| 70193 | INCLUSIVE ABUNDANCE ACTION | nonprofit or advocacy group | H.R. 9925 | yes | FRONTIER Act (HR 9925) and other related AI legislation | quarterly report | its own staff | 2026-10-20 | https://lda.gov/filings/public/filing/be7aa42a-24b7-4bcb-a98d-debeb9e001bd/print/ |
| 193732 | P STREET PROJECT, INC. | nonprofit or advocacy group | H.R. 9925 | yes | in opposition to artificial intelligence legislation preempting existing state laws, including the Frontier Act (H.R. 9925) | quarterly report | its own staff | 2026-10-20 | https://lda.gov/filings/public/filing/ad329e7d-4a70-4958-9ea8-4d7a6d930e6c/print/ |
| 66471 | THE AI POLICY NETWORK INC. | nonprofit or advocacy group | H.R. 9925 | yes | Frontier Act (H.R. 9925) | quarterly report | its own staff | 2026-10-16 | https://lda.gov/filings/public/filing/1aaac5db-7283-4c33-9685-2b4bda32ef08/print/ |
| 75413 | THE PREDISTRIBUTION INITIATIVE (PDI) | nonprofit or advocacy group | H.R. 9925 | yes | H.R.9925 - FRONTIER Act | final report | THORN RUN PARTNERS | 2026-10-20 | https://lda.gov/filings/public/filing/ba49b18d-b4c3-4c9c-afbc-2b4fa5024ae8/print/ |
| 100404 | AFL-CIO | labor federation | H.R. 9925 | yes | HR 9925 FRONTIER Act | quarterly report | its own staff | 2026-10-20 | https://lda.gov/filings/public/filing/81e8f17a-e7cc-456f-9c97-fd1429a14646/print/ |
| 176236 | UNIFORM LAW COMMISSION (NAT'L CONFERENCE OF COMMISSIONERS ON UNIFORM STATE LAWS) | state law commission | H.R. 9925 | yes | H.R. 9925 | quarterly report | NELSON MULLINS RILEY & SCARBOROUGH | 2026-10-19 | https://lda.gov/filings/public/filing/d05fe810-f549-4973-9280-92131edc576a/print/ |
| 57805 | OpenAI | AI company | no number | no | Secure Frontier AI Act | quarterly report | its own staff | 2026-10-20 | https://lda.gov/filings/public/filing/81e83fa3-9a11-4cbd-be37-3032cb4696f4/print/ |
| 132539 | MEDTRONIC INC | other company or health plan | H.R. 9924, another bill | no | H.R. 9924, the FRONTIER Act | quarterly report | its own staff | 2026-10-20 | https://lda.gov/filings/public/filing/dba17d5d-3a11-4616-841b-3b02109e0c5a/print/ |
| 185295 | PUBLIC KNOWLEDGE | nonprofit or advocacy group | no number | no | Discussed Frontier AI Act with Rep. Trahan | quarterly report | its own staff | 2026-11-12 | https://lda.gov/filings/public/filing/1a1df71a-c08a-4e7f-8fe8-c6fa90f6c53f/print/ |
| 75368 | SECURE AI PROJECT INC. | nonprofit or advocacy group | no number | no | FRONTIER Act, MATCH Act, CATS Risk Act, etc. | registration | its own staff | 2026-10-09 | https://lda.gov/filings/public/filing/11156344-0c6e-4ca3-90a0-bb311af8cb68/print/ |
