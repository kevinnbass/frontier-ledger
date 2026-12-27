# Ten AI bills and what each asks of a developer

Table `model-testing-bills` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One bill on AI developers: eight the study read in full, and two newer ones this site read.

Note: Six bills are counted on the page. The FRONTIER Act and the RSI Safety Act are listed but not counted, because neither has a government body test the model. H.R. 11497 and H.R. 11563 were introduced in the week of Dec. 14, 2026, after the study’s list. This site read their texts on Dec. 25, 2026.

- Rows: 10
- CSV: [model-testing-bills.csv](model-testing-bills.csv)
- Key: `congress`, `bill`
- Shown on the site at: `#/analysis/model-testing-bills-gifts`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| congress,bill | ai-bills | congress,bill | 9 | 1 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| congress | integer | Number of the Congress. |
| bill | id | Number of the bill in that Congress. |
| title | string | Short title printed in the bill. |
| counted | boolean | Whether the bill is one of the six on the page. |
| introduced | date | Date introduced. |
| members | integer | Sponsor and cosponsors in the status file. |
| power | string | What the text would let the government do before a model is released, in this site’s words. |
| section | string | Section of the bill. |
| quotation | string | Words of the bill. Three dots mark a cut. This site copied those of the two newer bills, the study the others. |
| status_date | date | Date the bill’s status file was last updated. |
| text_url | url | Address of the bill’s official text. |
| bill_url | url | Page of the bill on Congress.gov. |

## Rows

All 10 rows.

| congress | bill | title | counted | introduced | members | power | section | quotation | status_date | text_url | bill_url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 119 | H.R. 9925 | FRONTIER Act | false | 2026-07-23 | 13 | Audit of the developer’s own rules | sec. 4(c); also sec. 4(a), 5(b) | annually thereafter, a large frontier developer shall retain a third party to perform an independent audit of compliance with the frontier AI framework of such developer | 2026-12-15 | https://www.govinfo.gov/content/pkg/BILLS-119hr9925ih/xml/BILLS-119hr9925ih.xml | https://www.congress.gov/bill/119th-congress/house-bill/9925 |
| 119 | S. 2938 | Artificial Intelligence Risk Evaluation Act of 2025 | true | 2025-09-29 | 3 | Can block a release | sec. 4(a) and (b) | No person may deploy an advanced artificial intelligence system for use in interstate or foreign commerce unless that person is in compliance with subsection (a) | 2026-10-07 | https://www.govinfo.gov/content/pkg/BILLS-119s2938is/xml/BILLS-119s2938is.xml | https://www.congress.gov/bill/119th-congress/senate-bill/2938 |
| 119 | S. 5576 | Artificial Intelligence Risk Management and Security Act of 2026 | true | 2026-09-29 | 3 | Access before release | sec. 3(f); also sec. 4 | Not later than 45 calendar days before a developer introduces into interstate or foreign commerce a frontier artificial intelligence model, the developer shall make available to the Board access to the frontier artificial intelligence model | 2026-10-20 | https://www.govinfo.gov/content/pkg/BILLS-119s5576is/xml/BILLS-119s5576is.xml | https://www.congress.gov/bill/119th-congress/senate-bill/5576 |
| 119 | S. 5856 | MONITOR Act | true | 2026-12-03 | 1 | Can block a release | sec. 9(a) | a covered developer may not deploy an artificial intelligence model until an independent evaluation of the artificial intelligence model has been completed and the Director has approved the deployment | 2026-12-14 | https://www.govinfo.gov/content/pkg/BILLS-119s5856is/xml/BILLS-119s5856is.xml | https://www.congress.gov/bill/119th-congress/senate-bill/5856 |
| 119 | H.R. 9965 | AI Threat Output and Monitoring Incident Containment Act | true | 2026-07-27 | 3 | Testing program only | sec. 2(b) and (c)(5) | Large advanced artificial intelligence developers shall participate in the Program. ... fail to provide secure access to artificial intelligence, including model weights | 2026-08-21 | https://www.govinfo.gov/content/pkg/BILLS-119hr9965ih/xml/BILLS-119hr9965ih.xml | https://www.congress.gov/bill/119th-congress/house-bill/9965 |
| 119 | S. 5061 | Secure A.I. Development Act of 2026 | true | 2026-07-21 | 1 | Access before release | sec. 3(c); also sec. 3(d)(3) | Not later than 21 calendar days before a provider introduces into interstate or foreign commerce a frontier artificial intelligence model, the provider shall make available to the Artificial Intelligence Security Center ... access to the frontier artificial intelligence model | 2026-09-08 | https://www.govinfo.gov/content/pkg/BILLS-119s5061is/xml/BILLS-119s5061is.xml | https://www.congress.gov/bill/119th-congress/senate-bill/5061 |
| 119 | H.R. 10981 | American AI Security Act | true | 2026-11-10 | 2 | Can block a release | sec. 2(a)(2) and (3) | Require a developer of a covered foundation model to provide to the Director of the National Security Agency, prior to the initial deployment of a covered foundation model ... full access to the covered foundation model | 2026-11-14 | https://www.govinfo.gov/content/pkg/BILLS-119hr10981ih/xml/BILLS-119hr10981ih.xml | https://www.congress.gov/bill/119th-congress/house-bill/10981 |
| 119 | H.R. 11157 | RSI Safety Act of 2026 | false | 2026-11-24 | 3 | Reports only | sec. 2(c)(1) | A covered developer shall submit to the Secretary a disclosure report each calendar quarter | 2026-12-09 | https://www.govinfo.gov/content/pkg/BILLS-119hr11157ih/xml/BILLS-119hr11157ih.xml | https://www.congress.gov/bill/119th-congress/house-bill/11157 |
| 119 | H.R. 11497 | Federal AI Regulator Act | false | 2026-12-16 | 1 | Can block a release | sec. 5(d)(1) | Each developer of a general purpose AI model with systemic risk shall obtain from the Director a license with respect to such model to make such model available to the public | 2026-12-23 | https://www.govinfo.gov/content/pkg/BILLS-119hr11497ih/xml/BILLS-119hr11497ih.xml | https://www.congress.gov/bill/119th-congress/house-bill/11497 |
| 119 | H.R. 11563 | Funding for AI Evaluations Act | false | 2026-12-17 | 2 | Funds a testing center only | sec. 2 | There is authorized to be appropriated to the Center for AI Standards and Innovation (CAISI) of the National Institute of Standards and Technology (NIST) $400,000,000 for fiscal year 2027 and each fiscal year thereafter. | 2026-12-24 | https://www.govinfo.gov/content/pkg/BILLS-119hr11563ih/xml/BILLS-119hr11563ih.xml | https://www.congress.gov/bill/119th-congress/house-bill/11563 |
