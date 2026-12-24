# Public First Action’s gifts

Table `posted-public-first` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One gift by Public First Action to a political committee, from the recipient's report.

- Rows: 25
- CSV: [posted-public-first.csv](posted-public-first.csv)
- Key: `origin`
- Shown on the site at: no page of its own (a study table used inside analysis pages)
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| set | id | Key of the set of cards posted on X that this row belongs to (one person per set); several keys are joined by a comma and a space. |
| from | string | The giver, Public First Action. |
| to | string | The receiving committee. |
| to_id | id | FEC ID of the receiving committee. |
| date | date | Date of the gift. |
| amount_usd | usd | Amount of the gift as the recipient's report lists it. |
| fec_file | id | FEC file number of the recipient's report. |
| fec_line | string | Schedule line of the entry. |
| origin | string | The research file, and line where given, from which the site read this row (a path in the research record, not an address on this site). |

## Rows

All 25 rows.

| set | from | to | to_id | date | amount_usd | fec_file | fec_line | origin |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| ricketts, wiener | Public First Action | LATINO VICTORY FUND | C00562777 | 2026-06-04 | 1000000.00 | 2000860 | SA17 | public/congress-nvidia-posts-anthropic-gifts/figures/EM12-money-by-month-in-rows-gifts-pacs-lobbying-public-first/record/public_first_action_gave.tsv:2 |
| ricketts, wiener | Public First Action | LATINO VICTORY FUND | C00562777 | 2026-06-12 | 1000000.00 | 2000860 | SA17 | public/congress-nvidia-posts-anthropic-gifts/figures/EM12-money-by-month-in-rows-gifts-pacs-lobbying-public-first/record/public_first_action_gave.tsv:3 |
| ricketts, wiener | Public First Action | UNIDOSUS ACTION PAC | C00684258 | 2026-10-27 | 50000.00 | 2059224 | SA11AI | public/congress-nvidia-posts-anthropic-gifts/figures/EM12-money-by-month-in-rows-gifts-pacs-lobbying-public-first/record/public_first_action_gave.tsv:4 |
| ricketts, wiener | Public First Action | ABUNDANT FUTURE | C00922229 | 2026-04-13 | 500000.00 | 2011820 | SA11AI | public/congress-nvidia-posts-anthropic-gifts/figures/EM12-money-by-month-in-rows-gifts-pacs-lobbying-public-first/record/public_first_action_gave.tsv:5 = research/money-trace-20261126/dossier-wiener/spender_receipts.csv:238844 |
| ricketts, wiener | Public First Action | ABUNDANT FUTURE | C00922229 | 2026-08-10 | 1000000.00 | 2047581 | SA11AI | public/congress-nvidia-posts-anthropic-gifts/figures/EM12-money-by-month-in-rows-gifts-pacs-lobbying-public-first/record/public_first_action_gave.tsv:6 = research/money-trace-20261126/dossier-wiener/spender_receipts.csv:238853 |
| ricketts, wiener | Public First Action | ABUNDANT FUTURE | C00922229 | 2026-09-16 | 2000000.00 | 2047581 | SA11AI | public/congress-nvidia-posts-anthropic-gifts/figures/EM12-money-by-month-in-rows-gifts-pacs-lobbying-public-first/record/public_first_action_gave.tsv:7 = research/money-trace-20261126/dossier-wiener/spender_receipts.csv:238861 |
| ricketts, wiener | Public First Action | JOBS AND DEMOCRACY PAC | C00928374 | 2026-02-17 | 650000.00 | 2020738 | SA17 | public/congress-nvidia-posts-anthropic-gifts/figures/EM12-money-by-month-in-rows-gifts-pacs-lobbying-public-first/record/public_first_action_gave.tsv:8 |
| ricketts, wiener | Public First Action | JOBS AND DEMOCRACY PAC | C00928374 | 2026-02-23 | 1500000.00 | 2020738 | SA17 | public/congress-nvidia-posts-anthropic-gifts/figures/EM12-money-by-month-in-rows-gifts-pacs-lobbying-public-first/record/public_first_action_gave.tsv:9 |
| ricketts, wiener | Public First Action | JOBS AND DEMOCRACY PAC | C00928374 | 2026-02-24 | 500000.00 | 2020738 | SA17 | public/congress-nvidia-posts-anthropic-gifts/figures/EM12-money-by-month-in-rows-gifts-pacs-lobbying-public-first/record/public_first_action_gave.tsv:10 |
| ricketts, wiener | Public First Action | JOBS AND DEMOCRACY PAC | C00928374 | 2026-04-15 | 3000000.00 | 2056808 | SA17 | public/congress-nvidia-posts-anthropic-gifts/figures/EM12-money-by-month-in-rows-gifts-pacs-lobbying-public-first/record/public_first_action_gave.tsv:11 |
| ricketts, wiener | Public First Action | JOBS AND DEMOCRACY PAC | C00928374 | 2026-06-09 | 415000.00 | 2056821 | SA17 | public/congress-nvidia-posts-anthropic-gifts/figures/EM12-money-by-month-in-rows-gifts-pacs-lobbying-public-first/record/public_first_action_gave.tsv:12 |
| ricketts, wiener | Public First Action | JOBS AND DEMOCRACY PAC | C00928374 | 2026-06-10 | 3285000.00 | 2056821 | SA17 | public/congress-nvidia-posts-anthropic-gifts/figures/EM12-money-by-month-in-rows-gifts-pacs-lobbying-public-first/record/public_first_action_gave.tsv:13 |
| ricketts, wiener | Public First Action | JOBS AND DEMOCRACY PAC | C00928374 | 2026-06-12 | 3000000.00 | 2056821 | SA17 | public/congress-nvidia-posts-anthropic-gifts/figures/EM12-money-by-month-in-rows-gifts-pacs-lobbying-public-first/record/public_first_action_gave.tsv:14 |
| ricketts, wiener | Public First Action | JOBS AND DEMOCRACY PAC | C00928374 | 2026-06-16 | 3000000.00 | 2056821 | SA17 | public/congress-nvidia-posts-anthropic-gifts/figures/EM12-money-by-month-in-rows-gifts-pacs-lobbying-public-first/record/public_first_action_gave.tsv:15 |
| ricketts, wiener | Public First Action | JOBS AND DEMOCRACY PAC | C00928374 | 2026-06-30 | 39985.04 | 2056821 | SA17 | public/congress-nvidia-posts-anthropic-gifts/figures/EM12-money-by-month-in-rows-gifts-pacs-lobbying-public-first/record/public_first_action_gave.tsv:16 |
| ricketts, wiener | Public First Action | JOBS AND DEMOCRACY PAC | C00928374 | 2026-06-30 | 9000.00 | 2056821 | SA17 | public/congress-nvidia-posts-anthropic-gifts/figures/EM12-money-by-month-in-rows-gifts-pacs-lobbying-public-first/record/public_first_action_gave.tsv:17 |
| ricketts, wiener | Public First Action | DEFENDING OUR VALUES PAC | C00928390 | 2025-12-24 | 50000.00 | 1942380 | SA11AI | public/congress-nvidia-posts-anthropic-gifts/figures/EM12-money-by-month-in-rows-gifts-pacs-lobbying-public-first/record/public_first_action_gave.tsv:18 |
| ricketts, wiener | Public First Action | DEFENDING OUR VALUES PAC | C00928390 | 2026-02-17 | 350000.00 | 2007298 | SA17 | public/congress-nvidia-posts-anthropic-gifts/figures/EM12-money-by-month-in-rows-gifts-pacs-lobbying-public-first/record/public_first_action_gave.tsv:19 |
| ricketts, wiener | Public First Action | DEFENDING OUR VALUES PAC | C00928390 | 2026-02-24 | 1500000.00 | 2007298 | SA17 | public/congress-nvidia-posts-anthropic-gifts/figures/EM12-money-by-month-in-rows-gifts-pacs-lobbying-public-first/record/public_first_action_gave.tsv:20 |
| ricketts, wiener | Public First Action | DEFENDING OUR VALUES PAC | C00928390 | 2026-04-16 | 3000000.00 | 1975047 | SA17 | public/congress-nvidia-posts-anthropic-gifts/figures/EM12-money-by-month-in-rows-gifts-pacs-lobbying-public-first/record/public_first_action_gave.tsv:21 |
| ricketts, wiener | Public First Action | DEFENDING OUR VALUES PAC | C00928390 | 2026-04-30 | 16483.90 | 1975047 | SA17 | public/congress-nvidia-posts-anthropic-gifts/figures/EM12-money-by-month-in-rows-gifts-pacs-lobbying-public-first/record/public_first_action_gave.tsv:22 |
| ricketts, wiener | Public First Action | DEFENDING OUR VALUES PAC | C00928390 | 2026-06-30 | 18583.73 | 1997889 | SA17 | public/congress-nvidia-posts-anthropic-gifts/figures/EM12-money-by-month-in-rows-gifts-pacs-lobbying-public-first/record/public_first_action_gave.tsv:23 |
| ricketts, wiener | Public First Action | DEFENDING OUR VALUES PAC | C00928390 | 2026-07-16 | 3000000.00 | 2004796 | SA17 | public/congress-nvidia-posts-anthropic-gifts/figures/EM12-money-by-month-in-rows-gifts-pacs-lobbying-public-first/record/public_first_action_gave.tsv:24 |
| ricketts, wiener | Public First Action | PUBLIC FIRST | C00930503 | 2026-02-24 | 1000000.00 | 2020829 | SA17 | public/congress-nvidia-posts-anthropic-gifts/figures/EM12-money-by-month-in-rows-gifts-pacs-lobbying-public-first/record/public_first_action_gave.tsv:25 |
| ricketts, wiener | Public First Action | COMMONWEALTH TOGETHER PAC | C00933564 | 2026-08-03 | 500000.00 | 2009185 | SA17 | public/congress-nvidia-posts-anthropic-gifts/figures/EM12-money-by-month-in-rows-gifts-pacs-lobbying-public-first/record/public_first_action_gave.tsv:26 |
