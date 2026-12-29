# Passages on the orders

Table `plant-order-papers` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One passage of a ruling, a decision or an order that the page relies on.

Note: Exact words. Marks of footnotes are taken out.

- Rows: 14
- CSV: [plant-order-papers.csv](plant-order-papers.csv)
- Key: `passage_id`
- Shown on the site at: `#/analysis/power-plants-ordered-to-stay-open`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| passage_id | id | Short name of the passage. |
| day | date | Day of the paper. |
| issuer | string | Court or office that issued the paper. |
| about | string | Power plant or grid that the passage is about. |
| words | string | Exact words of the passage in the paper. |
| paper_url | url | Address of the paper that holds the passage. |

## Rows

All 14 rows.

| passage_id | day | issuer | about | words | paper_url |
| --- | --- | --- | --- | --- | --- |
| court-vacates | 2026-09-11 | Appeals court, D.C. Circuit | J.H. Campbell | the circumstances DOE identified in the challenged order do not warrant resort to section 202(c) as correctly interpreted, we grant the petitions for review and vacate the Order | https://media.cadc.uscourts.gov/opinions/docs/2026/09/25-1159.pdf |
| court-limit | 2026-09-11 | Appeals court, D.C. Circuit | J.H. Campbell | a risk of substantial harm from inadequate electricity supply that calls for immediate action by DOE in particular, as opposed to by the states | https://media.cadc.uscourts.gov/opinions/docs/2026/09/25-1159.pdf |
| court-expired | 2026-09-11 | Appeals court, D.C. Circuit | J.H. Campbell | the Order under review has already expired | https://media.cadc.uscourts.gov/opinions/docs/2026/09/25-1159.pdf |
| department-disagrees | 2026-12-18 | Energy Department, order 202-26-59 | J.H. Campbell | DOE disagrees with the Michigan decision | https://www.energy.gov/documents/202-26-59-order-sherco-1 |
| department-consistent | 2026-12-18 | Energy Department, order 202-26-59 | Sherburne County Unit 1 | this order is consistent with the opinion in Michigan | https://www.energy.gov/documents/202-26-59-order-sherco-1 |
| department-rehearing | 2026-12-18 | Energy Department, order 202-26-59 | J.H. Campbell | is evaluating its options in light of the court’s December 4, 2026, denial of DOE’s rehearing petition | https://www.energy.gov/documents/202-26-59-order-sherco-1 |
| department-risk | 2026-12-18 | Energy Department, order 202-26-59 | Midwest grid | NERC assessed that the MISO region is at high risk of energy shortfalls over the next five years | https://www.energy.gov/documents/202-26-59-order-sherco-1 |
| department-growth | 2026-12-11 | Energy Department, order 202-26-54 | Centralia Unit 2 | The prolific growth of data centers for the development of SI, as well as their immense energy needs, presents a new and unexpected source of load growth. | https://www.energy.gov/documents/202-26-54-202c-centralia-order |
| approved-schahfer | 2026-12-18 | Energy Department, order 202-26-56 | R.M. Schahfer Units 17 and 18 | MISO approved the planned retirement, with Indiana’s support. | https://www.energy.gov/documents/202-26-56-order-schahfer-5 |
| rates-schahfer | 2026-03-19 | Federal Energy Regulatory Commission | R.M. Schahfer Units 17 and 18 | we accept NIPSCO’s proposal to allocate the costs of keeping the Schahfer Units in operation, in response to the DOE Order, to LSEs within Local Resource Zones 1-7 | https://www.ferc.gov/sites/default/files/2026-03/EL26-36-000.pdf |
| rates-later | 2026-03-19 | Federal Energy Regulatory Commission | R.M. Schahfer Units 17 and 18 | it does not approve recovery of actual costs | https://www.ferc.gov/sites/default/files/2026-03/EL26-36-000.pdf |
| rates-culley | 2026-03-19 | Federal Energy Regulatory Commission | F.B. Culley Unit 2 | it does not approve recovery of actual costs | https://www.ferc.gov/sites/default/files/2026-03/EL26-38-000.pdf |
| owner-cumberland | 2026-12-14 | Energy Department, order 202-26-55 | Cumberland Units 1 and 2 | the current TVA Board of Directors authorized TVA to take steps to continue operation past this date | https://www.energy.gov/documents/202-26-55-order |
| data-center-diesel | 2022-09-04 | Energy Department, order 202-22-2 | Backup generators, Sacramento | 24 diesel-fired generator units owned by NTT Global Data Centers Americas | https://www.energy.gov/sites/default/files/2022-09/Order%20202-22-2%20Final%20for%20BANC%20.pdf |
