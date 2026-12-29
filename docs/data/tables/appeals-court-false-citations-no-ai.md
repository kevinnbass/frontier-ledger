# False citations in appeals court papers, AI not named

Table `appeals-court-false-citations-no-ai` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One case in which a federal appeals court found a false citation in a paper filed with it and did not name AI.

Note: The cause is not known.

- Rows: 16
- CSV: [appeals-court-false-citations-no-ai.csv](appeals-court-false-citations-no-ai.csv)
- Key: `case_id`
- Shown on the site at: `#/analysis/court-opinions-on-invented-citations`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| case_id | id | Court code of the collection and docket number. |
| court | string | Federal appeals court that decided the case. |
| docket | string | Docket number, the number the court gives the case. The first where several cases are decided together. |
| day | date | Day of the opinion. |
| year | string | Year of the opinion. |
| filed_by | string | Lawyer or Person without a lawyer: who filed the paper with the false citation. |
| consequence | string | The strongest step that followed, in groups made by this site. |
| court_words | string | Words of the court, at most 30. |
| certainty | string | Does not exist, or Appears not to exist where the court writes only that or could not find the quotation. |
| opinion_url | url | Address of the court’s opinion or order. |
| copy_from | string | Whose copy it is: the court, govinfo.gov or CourtListener. |

## Rows

All 16 rows.

| case_id | court | docket | day | year | filed_by | consequence | court_words | certainty | opinion_url | copy_from |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| ca5-22-50979 | 5th Circuit | No. 22-50979 | 2023-08-29 | 2023 | Person without a lawyer | No penalty | citing nonexistent cases | Does not exist | https://www.govinfo.gov/content/pkg/USCOURTS-ca5-22-50979/pdf/USCOURTS-ca5-22-50979-0.pdf | govinfo.gov |
| ca5-23-20178 | 5th Circuit | No. 23-20178 | 2024-03-21 | 2024 | Person without a lawyer | No penalty | are nonexistent, and those cited cases that do exist are largely irrelevant | Does not exist | https://www.govinfo.gov/content/pkg/USCOURTS-ca5-23-20178/pdf/USCOURTS-ca5-23-20178-0.pdf | govinfo.gov |
| ca9-22-56121 | 9th Circuit | No. 22-56121 | 2024-03-22 | 2024 | Lawyer | Appeal dismissed | replete with misrepresentations and fabricated case law | Does not exist | https://cdn.ca9.uscourts.gov/datastore/opinions/2024/03/22/22-56121.pdf | The court |
| ca3-24-1448 | 3rd Circuit | No. 24-1448 | 2024-12-17 | 2024 | Person without a lawyer | No penalty | we note that no such case exists | Does not exist | https://www.govinfo.gov/content/pkg/USCOURTS-ca3-24-01448/pdf/USCOURTS-ca3-24-01448-0.pdf | govinfo.gov |
| ca5-24-50053 | 5th Circuit | No. 24-50053 | 2025-04-04 | 2025 | Person without a lawyer | No penalty | cites in her table of authorities do not appear to exist | Appears not to exist | https://www.govinfo.gov/content/pkg/USCOURTS-ca5-24-50053/pdf/USCOURTS-ca5-24-50053-0.pdf | govinfo.gov |
| ca2-24-3252 | 2nd Circuit | No. 24-3252 | 2026-03-16 | 2026 | Lawyer | Reprimand, referral or course | do not appear to exist, nor could we locate decisions resembling those citations | Appears not to exist | https://storage.courtlistener.com/pdf/2026/03/16/ioio_v._city_of_new_york.pdf | CourtListener |
| ca9-25-1689 | 9th Circuit | No. 25-1689 | 2026-04-07 | 2026 | Lawyer | No penalty | appear to contain a hallucinated block quotation | Does not exist | https://cdn.ca9.uscourts.gov/datastore/memoranda/2026/04/07/25-1689.pdf | The court |
| ca5-25-50067 | 5th Circuit | No. 25-50067 | 2026-06-15 | 2026 | Lawyer | No penalty | also cites a nonexistent quote from that case | Does not exist | https://www.govinfo.gov/content/pkg/USCOURTS-ca5-25-50067/pdf/USCOURTS-ca5-25-50067-0.pdf | govinfo.gov |
| ca5-25-10865 | 5th Circuit | No. 25-10865 | 2026-06-25 | 2026 | Person without a lawyer | No penalty | (beyond a nonexistent case) | Does not exist | https://www.govinfo.gov/content/pkg/USCOURTS-ca5-25-10865/pdf/USCOURTS-ca5-25-10865-0.pdf | govinfo.gov |
| ca10-25-6135 | 10th Circuit | No. 25-6135 | 2026-07-01 | 2026 | Person without a lawyer | Warning | Citations to nonexistent cases violate 10th Cir. R. 46.5(B)(2)’s requirement | Does not exist | https://www.govinfo.gov/content/pkg/USCOURTS-ca10-25-06135/pdf/USCOURTS-ca10-25-06135-0.pdf | govinfo.gov |
| ca5-25-10555 | 5th Circuit | No. 25-10555 | 2026-08-14 | 2026 | Lawyer | No penalty | This court’s research has failed to locate this quote | Appears not to exist | https://www.govinfo.gov/content/pkg/USCOURTS-ca5-25-10555/pdf/USCOURTS-ca5-25-10555-0.pdf | govinfo.gov |
| ca5-26-30009 | 5th Circuit | No. 26-30009 | 2026-11-06 | 2026 | Person without a lawyer | Appeal dismissed | which include fictitious caselaw citations, are not even arguable | Does not exist | https://www.govinfo.gov/content/pkg/USCOURTS-ca5-26-30009/pdf/USCOURTS-ca5-26-30009-0.pdf | govinfo.gov |
| ca3-25-3398 | 3rd Circuit | No. 25-3398 | 2026-11-12 | 2026 | Person without a lawyer | Warning | contains citations and quotations that do not exist | Does not exist | https://www.govinfo.gov/content/pkg/USCOURTS-ca3-25-03398/pdf/USCOURTS-ca3-25-03398-0.pdf | govinfo.gov |
| ca2-24-3286 | 2nd Circuit | No. 24-3286 | 2026-11-17 | 2026 | Lawyer | Reprimand, referral or course | None of the cases cited in the standard of review section of counsel’s brief exist | Does not exist | https://storage.courtlistener.com/pdf/2026/11/17/phoenix_fashion_inc._v._yakoub_n._saadia.pdf | CourtListener |
| ca2-25-1556 | 2nd Circuit | No. 25-1556 | 2026-11-18 | 2026 | Lawyer | Reprimand, referral or course | cited to a non-existent case | Does not exist | https://storage.courtlistener.com/pdf/2026/11/18/ricketts_v._westwood_condo._assn.pdf | CourtListener |
| ca6-25-3945 | 6th Circuit | No. 25-3945 | 2026-12-07 | 2026 | Lawyer | Warning | only irrelevant or nonexistent cases | Does not exist | https://www.govinfo.gov/content/pkg/USCOURTS-ca6-25-03945/pdf/USCOURTS-ca6-25-03945-0.pdf | govinfo.gov |
