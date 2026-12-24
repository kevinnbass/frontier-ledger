# Average per donor

Table `average-per-donor` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One employer or the pool of 12 others on one of EM13's two bases for personal gifts to member-linked committees.

Note: Summary of the study. Use the second basis for comparisons. It applies the same filing correction wherever it changes the records. The correction leaves OpenAI, Qualcomm and Micron unchanged. The main basis mixes corrected records for Anthropic, Google, Microsoft and Amazon with the first count for the rest. Use one basis at a time. The study includes itemized gifts dated Jan. 1, 2025 or later to campaigns, leadership PACs and joint fundraisers linked to the 533 members serving Nov. 26, 2026. The Dec. 3, 2026 archive includes conduit reports through Nov. 23. Individual committees have different end dates. Only members with positive net gifts for an employer enter its count. A positive-net donor name key counts once per employer. The same person may count under several employers. Employer matching and refund checks vary. The study retained possible duplicates and did not recheck amendments or voids for this calculation. [EM13 limits](https://github.com/kevinnbass/congress-nvidia-posts-anthropic-gifts/blob/4d38614a95f778aabb6dc822adfae0c09779f8a5/figures/EM13-average-given-per-donor-thirteen-companies/LIMITS.md). Study files at 4d38614a95f778aabb6dc822adfae0c09779f8a5 with SHA-256. figures/EM13-average-given-per-donor-thirteen-companies/record/averages.tsv (7fe8f3aae16e230885270cd88cbd82046af9333314418cbcc23b954b2e64ea84). figures/EM13-average-given-per-donor-thirteen-companies/elements.tsv (92ec0259fba65e2a40e5df58704dd058e37e0551a8336d59c969208b2cf80fdd). figures/EM13-average-given-per-donor-thirteen-companies/README.md (afee9e3ba23d5864dee4d454c4e0090d82a9fb3e1addcd4f78906ed7259e7a98). figures/EM13-average-given-per-donor-thirteen-companies/LIMITS.md (8d2c8bc7d970da5551fb79f2763db7dcdb3c68d26d89bc85e1f32071275b5fbe).

- Rows: 28
- CSV: [average-per-donor.csv](average-per-donor.csv)
- Key: `basis`, `company`
- Shown on the site at: `#/industry/giving`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| basis | string | Use second for the common filing correction across companies. The main basis uses mixed corrections. Keep the bases separate. |
| company | string | Employer or the pool of the other 12 employers excluding Anthropic. The pooled row already includes those employers. |
| net_dollars_usd | usd | Net dollars of itemized personal gifts in the study's selected records for this basis. |
| donors | integer | Positive-net donor name keys, one count per employer. The pool adds those counts. Different people can share a key and one person can have several keys. |
| average_usd | usd | Net dollars divided by donors, rounded to cents. The pooled mean uses combined net dollars and the sum of employer donor counts. |
| median_usd | usd | Median net amount per donor key. The pool uses all employer and donor combinations. |
| lines_used | string | The study labels each employer's records corrected or first count. The pooled row gives the number of employers using each. |

## Rows

All 28 rows.

| basis | company | net_dollars_usd | donors | average_usd | median_usd | lines_used |
| --- | --- | --- | --- | --- | --- | --- |
| main | Anthropic | 7404930.40 | 96 | 77134.69 | 14750.00 | corrected |
| main | Google | 2083180.15 | 2520 | 826.66 | 100.00 | corrected |
| main | Microsoft | 1446461.11 | 1875 | 771.45 | 62.50 | corrected |
| main | Amazon | 856031.01 | 4131 | 207.22 | 25.00 | corrected |
| main | Apple | 744345.74 | 1870 | 398.05 | 50.00 | first count |
| main | Meta | 636233.34 | 1086 | 585.85 | 66.68 | first count |
| main | OpenAI | 331850.63 | 74 | 4484.47 | 250.00 | first count |
| main | Nvidia | 289483.13 | 352 | 822.40 | 100.00 | first count |
| main | Broadcom | 236491.54 | 327 | 723.22 | 100.00 | first count |
| main | Intel | 196101.30 | 667 | 294.00 | 50.00 | first count |
| main | Qualcomm | 190305.30 | 215 | 885.14 | 80.00 | first count |
| main | AMD | 114223.43 | 194 | 588.78 | 50.00 | first count |
| main | Micron | 26272.21 | 92 | 285.57 | 50.00 | first count |
| main | pooled 12 (all but Anthropic) | 7150978.89 | 13403 | 533.54 | 50.00 | corrected 3, first count 9 |
| second | Anthropic | 7404930.40 | 96 | 77134.69 | 14750.00 | corrected |
| second | Google | 2083180.15 | 2520 | 826.66 | 100.00 | corrected |
| second | Microsoft | 1446461.11 | 1875 | 771.45 | 62.50 | corrected |
| second | Amazon | 856031.01 | 4131 | 207.22 | 25.00 | corrected |
| second | Apple | 735569.41 | 1870 | 393.35 | 50.00 | corrected |
| second | Meta | 619658.34 | 1086 | 570.59 | 66.68 | corrected |
| second | OpenAI | 331850.63 | 74 | 4484.47 | 250.00 | first count |
| second | Nvidia | 287256.13 | 352 | 816.07 | 100.00 | corrected |
| second | Broadcom | 233966.54 | 326 | 717.69 | 100.00 | corrected |
| second | Intel | 195751.30 | 667 | 293.48 | 50.00 | corrected |
| second | Qualcomm | 190305.30 | 215 | 885.14 | 80.00 | first count |
| second | AMD | 114171.38 | 194 | 588.51 | 50.00 | corrected |
| second | Micron | 26272.21 | 92 | 285.57 | 50.00 | first count |
| second | pooled 12 (all but Anthropic) | 7120473.51 | 13402 | 531.30 | 50.00 | corrected 9, first count 3 |
