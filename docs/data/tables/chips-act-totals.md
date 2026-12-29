# CHIPS Act totals of the auditors

Table `chips-act-totals` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One total on CHIPS Act money or stakes as the government’s auditors print it.

Note: Never add the rows: some are parts of others.

- Rows: 6
- CSV: [chips-act-totals.csv](chips-act-totals.csv)
- Key: `total_id`
- Shown on the site at: `#/analysis/government-shares-in-chip-companies`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| total_id | id | Short key of the row. |
| what | string | What the amount counts. |
| amount_usd | usd | The amount as the auditors print it. Never add these: some are parts of others. |
| as_of | date | Last day the amount covers. |
| as_of_label | string | That day or month in words. |
| quote | string | Words of the report, exact. |
| paper | string | Name of the report. |
| source_url | url | Address of the report. |
| source_sha256 | string | Checksum of the saved copy. |
| saved_day | date | Day the copy was saved. |
| note | string | What a reader should know about this row. |
| amount_label | string | The amount in words. |

## Rows

All 6 rows.

| total_id | what | amount_usd | as_of | as_of_label | quote | paper | source_url | source_sha256 | saved_day | note | amount_label |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| awarded-factories | Awarded for factories, packaging and suppliers, by April 2026 | 31200000000 | 2026-04-30 | April 2026 | As of April 2026, Commerce disbursed $13.1 billion to awardees. This was approximately 42 percent of the total $31.2 billion in direct funding awards Commerce had made as of April 2026. | GAO report of August 2026 | https://files.gao.gov/reports/GAO-26-109121/index.html | 3116c9e527343d6236db4515cca2bab3ec9b4b7b51d0943fd7dbb9f2ac4a2492 | 2026-12-24 | The summary page of the same report prints $31.5 billion; its text prints $31.2 billion. | $31.2 billion |
| paid-factories | Paid to those companies, by April 2026 | 13100000000 | 2026-04-30 | April 2026 | As of April 2026, Commerce disbursed $13.1 billion to awardees. This was approximately 42 percent of the total $31.2 billion in direct funding awards Commerce had made as of April 2026. | GAO report of August 2026 | https://files.gao.gov/reports/GAO-26-109121/index.html | 3116c9e527343d6236db4515cca2bab3ec9b4b7b51d0943fd7dbb9f2ac4a2492 | 2026-12-24 | From January 2025 through April 2026 Commerce changed awards of 14 companies. Profit sharing above agreed thresholds was dropped for two projects and revised for one more. | $13.1 billion |
| paid-intel | Paid to Intel, part of the line above | 7865000000 | 2026-04-30 | April 2026 | Intel received disbursements totaling $7.865 billion | GAO report of August 2026 | https://files.gao.gov/reports/GAO-26-109121/index.html | 3116c9e527343d6236db4515cca2bab3ec9b4b7b51d0943fd7dbb9f2ac4a2492 | 2026-12-24 | Intel reports $5.7 billion plus $2.3 billion, together $8.0 billion across the factory and Secure Enclave programs. GAO excludes Secure Enclave. | $7.865 billion |
| awarded-factories-july | Awarded for factories, packaging and suppliers, by July 15, 2026 | 31700000000 | 2026-07-15 | July 15, 2026 | awarded a total of 24 companies approximately $31.7 billion in direct funding for 49 projects | GAO report of August 2026 | https://files.gao.gov/reports/GAO-26-109121/index.html | 3116c9e527343d6236db4515cca2bab3ec9b4b7b51d0943fd7dbb9f2ac4a2492 | 2026-12-24 |  | $31.7 billion |
| research-canceled | Research awards canceled, out of $11 billion for research | 7800000000 | 2026-07-15 | July 15, 2026 | canceled awards representing approximately $7.8 billion of the $11 billion appropriated | GAO report of August 2026 | https://files.gao.gov/reports/GAO-26-109121/index.html | 3116c9e527343d6236db4515cca2bab3ec9b4b7b51d0943fd7dbb9f2ac4a2492 | 2026-12-24 | Canceled funding for three recipients. | $7.8 billion |
| intel-stake-july | Worth of the government’s Intel shares at the close on July 15, 2026 | 44600000000 | 2026-07-15 | July 15, 2026 | Commerce’s equity in Intel was valued at approximately $44.6 billion ($102.99 per share). | GAO report of August 2026 | https://files.gao.gov/reports/GAO-26-109121/index.html | 3116c9e527343d6236db4515cca2bab3ec9b4b7b51d0943fd7dbb9f2ac4a2492 | 2026-12-24 | All 433.3 million shares, with those still in escrow. The rights to buy more are not in it. | $44.6 billion |
