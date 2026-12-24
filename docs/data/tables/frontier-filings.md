# FRONTIER Act filings

Table `frontier-filings` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One lobbying report naming H.R. 9925.

- Rows: 26
- CSV: [frontier-filings.csv](frontier-filings.csv)
- Key: `filing`
- Shown on the site at: no page of its own (a study table used inside analysis pages)
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| organization_id | organizations | organization_id | 26 | 0 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| client | string | The lobbying client as filed. |
| organization_id | id | The site's organization key for the client; joins organizations.organization_id. |
| client_id | id | The client's identifier in lobbying disclosures. |
| registrant | string | The registrant that filed the report. |
| filed | date | Date the report was filed. |
| role | string | Whether the client lobbied in-house or through an outside firm. |
| bill_language | string | The words the report uses for the bill, as filed. |
| position | string | Explicit position language in the report, where present: opposed, or sought changes or provisions. |
| filing | url | Address of the lobbying report. |

## Rows

All 26 rows.

| client | organization_id | client_id | registrant | filed | role | bill_language | position | filing |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| AFL-CIO | client-100404 | 100404 | AFL-CIO | 2026-10-20 | in-house | HR 9925 FRONTIER Act |  | https://lda.gov/filings/public/filing/81e8f17a-e7cc-456f-9c97-fd1429a14646/print/ |
| AI INTEGRATORS COUNCIL | client-67260 | 67260 | FRANKLIN SQUARE GROUP, LLC | 2026-10-20 | outside firm | H.R. 9925, FRONTEIR Act |  | https://lda.gov/filings/public/filing/62c99b5d-020c-4219-93bb-5faa8431d74c/print/ |
| AMERICAN CIVIL LIBERTIES UNION | client-102662 | 102662 | AMERICAN CIVIL LIBERTIES UNION | 2026-10-19 | in-house | H.R. 9925-FRONTIER Act |  | https://lda.gov/filings/public/filing/37c0b26b-2987-4420-8d92-b9c395b8f811/print/ |
| AMERICAN INNOVATORS NETWORK | client-74562 | 74562 | FRANKLIN SQUARE GROUP, LLC | 2026-10-20 | outside firm | H.R. 9925, Frontier Risk Oversight, National Transparency, Independent Evaluation, and Reporting (FRONTEIR) Act |  | https://lda.gov/filings/public/filing/e6e16978-4827-451b-b1b9-4295bd211f67/print/ |
| ANTHROPIC | anthropic | 59201 | ANTHROPIC | 2026-10-20 | in-house | H.R.9925 - FRONTIER Act |  | https://lda.gov/filings/public/filing/d0b9f104-2212-4fcc-8304-5c978c366768/print/ |
| BUSINESS SOFTWARE ALLIANCE | client-110754 | 110754 | BUSINESS SOFTWARE ALLIANCE | 2026-10-23 | in-house | H.R. 9925 - FRONTIER Act |  | https://lda.gov/filings/public/filing/5ba3c793-d597-45e1-896b-4f44b0e904db/print/ |
| CHAMBER OF COMMERCE OF THE U.S.A. | client-146969 | 146969 | CHAMBER OF COMMERCE OF THE U.S.A. | 2026-10-20 | in-house | H.R. 9925, Frontier Risk Oversight, National Transparency, Independent Evaluation, and Reporting (FRONTIER) Act |  | https://lda.gov/filings/public/filing/3754d07c-7ecc-4531-85c0-e4c3de7642a6/print/ |
| CONTROL AI US, INC. | client-67891 | 67891 | CONTROL AI US, INC. | 2026-10-19 | in-house | H.R. 9925 FRONTEIR Act. |  | https://lda.gov/filings/public/filing/6596dda6-fa1c-448a-9967-688ee49e3b6b/print/ |
| FEDEX CORPORATION | client-152847 | 152847 | FEDEX CORPORATION | 2026-10-20 | in-house | H.R.9925 - FRONTIER ACT |  | https://lda.gov/filings/public/filing/9717c12d-4329-4bd1-9688-c64ffa2aa4c3/print/ |
| GUARDRAILS ACTION, INC. | client-74573 | 74573 | PORT SIDE STRATEGIES, LLC | 2026-10-19 | outside firm | H.R. 9925 - Frontier Risk Oversight, National Transparency, Independent Evaluation, and Reporting Act | opposed | https://lda.gov/filings/public/filing/9c415108-dbc3-4540-809a-eb402d2c6afd/print/ |
| INCLUSIVE ABUNDANCE ACTION | client-70193 | 70193 | INCLUSIVE ABUNDANCE ACTION | 2026-10-20 | in-house | FRONTIER Act (HR 9925) |  | https://lda.gov/filings/public/filing/be7aa42a-24b7-4bcb-a98d-debeb9e001bd/print/ |
| JPMORGAN CHASE HOLDINGS LLC | client-201038 | 201038 | JPMORGAN CHASE HOLDINGS LLC | 2026-10-20 | in-house | H.R. 9925 |  | https://lda.gov/filings/public/filing/9be97df8-a0d0-4574-8566-b6c1ec9dea10/print/ |
| KAISER FOUNDATION HEALTH PLAN INC | client-127757 | 127757 | KAISER FOUNDATION HEALTH PLAN INC. | 2026-10-16 | in-house | H.R.9925 - FRONTIER Act |  | https://lda.gov/filings/public/filing/b0a4902c-6633-4648-b5ae-b94aa817c247/print/ |
| MEDTRONIC INC | client-132539 | 132539 | MEDTRONIC, INC. | 2026-10-20 | in-house | H.R. 9924, the FRONTIER Act |  | https://lda.gov/filings/public/filing/dba17d5d-3a11-4616-841b-3b02109e0c5a/print/ |
| NATIONAL ASSOCIATION OF CONVENIENCE STORES | client-134220 | 134220 | NATIONAL ASSOCIATION OF CONVENIENCE STORES | 2026-10-20 | in-house | HR 9925 - Frontier Risk Oversight, National Transparency, Independent Evaluation, and Reporting Act |  | https://lda.gov/filings/public/filing/fe44cbcf-b64b-4403-b92e-5d8a3421fb75/print/ |
| NATIONAL ASSOCIATION OF REALTORS | client-134255 | 134255 | NATIONAL ASSOCIATION OF REALTORS | 2026-10-20 | in-house | H.R. 9925 FRONTIER Act |  | https://lda.gov/filings/public/filing/42cee678-7b46-4fec-bcc9-d67a7b34c86e/print/ |
| NATIONAL ASSOCIATION OF WHOLESALER-DISTRIBUTORS | client-134269 | 134269 | NATIONAL ASSOCIATION OF WHOLESALER-DISTRIBUTORS | 2026-10-13 | in-house | H.R. 9925, Frontier Risk Oversight, National Transparency, Independent Evaluation and Reporting (FRONTIER) Act |  | https://lda.gov/filings/public/filing/4bcc7cd8-f649-4434-ab7b-c6414244f1c1/print/ |
| P STREET PROJECT, INC. | client-193732 | 193732 | P STREET PROJECT, INC. | 2026-10-20 | in-house | the Frontier Act (H.R. 9925) | opposed | https://lda.gov/filings/public/filing/ad329e7d-4a70-4958-9ea8-4d7a6d930e6c/print/ |
| PALO ALTO NETWORKS, INC. | client-199618 | 199618 | PALO ALTO NETWORKS, INC. | 2026-10-16 | in-house | H.R. 9925, the FRONTIER Act. | sought changes or provisions | https://lda.gov/filings/public/filing/4f3e7247-951b-43a7-a7f1-12b65e8b279f/print/ |
| SOFTWARE & INFORMATION INDUSTRY ASSOCIATION | client-156026 | 156026 | SIIA | 2026-10-20 | in-house | H.R.9925 - FRONTIER Act |  | https://lda.gov/filings/public/filing/ac082771-05ae-4460-85b7-e2130233bb8d/print/ |
| THE AI POLICY NETWORK INC. | client-66471 | 66471 | THE AI POLICY NETWORK INC. | 2026-10-16 | in-house | Frontier Act (H.R. 9925) |  | https://lda.gov/filings/public/filing/1aaac5db-7283-4c33-9685-2b4bda32ef08/print/ |
| THE INSTITUTE OF INTERNAL AUDITORS | client-201734 | 201734 | THE INSTITUTE OF INTERNAL AUDITORS | 2026-10-20 | in-house | the Frontier Risk Oversight, National Transparency, Independent Evaluation, and Reporting Act (FRONTIER ACT; H.R. 9925) | sought changes or provisions | https://lda.gov/filings/public/filing/39e429b6-80ba-4185-83da-5b069be79065/print/ |
| THE PREDISTRIBUTION INITIATIVE (PDI) | client-75413 | 75413 | THORN RUN PARTNERS | 2026-10-20 | outside firm | H.R.9925 - FRONTIER Act. |  | https://lda.gov/filings/public/filing/ba49b18d-b4c3-4c9c-afbc-2b4fa5024ae8/print/ |
| TNC (US) HOLDINGS INC | client-177668 | 177668 | TNC (US) HOLDINGS, INC. | 2026-10-19 | in-house | H.R.9925 - FRONTIER Act. |  | https://lda.gov/filings/public/filing/ff56bc5b-921e-4e9c-9625-1f360340ce3a/print/ |
| UNIFORM LAW COMMISSION (NAT'L CONFERENCE OF COMMISSIONERS ON UNIFORM STATE LAWS) | client-176236 | 176236 | NELSON MULLINS RILEY & SCARBOROUGH | 2026-10-19 | outside firm | H.R. 9925 |  | https://lda.gov/filings/public/filing/d05fe810-f549-4973-9280-92131edc576a/print/ |
| WALMART INC | client-149707 | 149707 | WALMART INC. | 2026-10-19 | in-house | H.R.9925, the Frontier AI Act |  | https://lda.gov/filings/public/filing/b08665ed-884a-4920-af01-80a135ef105d/print/ |
