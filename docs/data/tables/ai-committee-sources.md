# Sources of AI committees’ money

Table `ai-committee-sources` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One listed committee with its receipts divided by kind of source.

Note: The eight kinds add up to the committee’s receipts. People at Anthropic are people whose receipt names Anthropic as employer. They, the company and Public First Action are different givers. Do not add their columns together or carry a share through a nonprofit or another committee.

- Rows: 11
- CSV: [ai-committee-sources.csv](ai-committee-sources.csv)
- Key: `committee_id`
- Shown on the site at: `#/analysis/ai-committees-by-source`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| committee_id | ai-political-committees | committee_id | 11 | 0 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| committee_id | id | FEC ID of the committee. |
| committee | string | Name used on this site. |
| money_group | string | Group used for the totals in ai-political-committees. |
| receipts_usd | usd | All receipts of this committee. |
| people_at_anthropic_usd | usd | Receipts from people whose receipt names Anthropic as employer. |
| public_first_action_usd | usd | Receipts from the nonprofit Public First Action. |
| other_people_usd | usd | Receipts from all other people, with small gifts reported as one sum. |
| companies_usd | usd | Receipts from companies. |
| other_committees_usd | usd | Receipts from other political committees, listed or not. |
| other_nonprofits_usd | usd | Receipts from nonprofits other than Public First Action, by their websites or the IRS list. |
| other_organizations_usd | usd | Receipts from unions, union funds, trusts and organizations whose kind the report does not show. |
| refunds_interest_other_usd | usd | Receipts from refunds, bank interest, loans and receipts with no source listed. |
| people_at_anthropic_share | number | Fraction of this committee’s receipts from people whose receipt names Anthropic as employer. |
| public_first_action_share | number | Fraction of this committee’s receipts from the nonprofit Public First Action. |
| other_people_share | number | Fraction of this committee’s receipts from all other people, with small gifts reported as one sum. |
| companies_share | number | Fraction of this committee’s receipts from companies. |
| other_committees_share | number | Fraction of this committee’s receipts from other political committees, listed or not. |
| other_nonprofits_share | number | Fraction of this committee’s receipts from nonprofits other than Public First Action, by their websites or the IRS list. |
| other_organizations_share | number | Fraction of this committee’s receipts from unions, union funds, trusts and organizations whose kind the report does not show. |
| refunds_interest_other_share | number | Fraction of this committee’s receipts from refunds, bank interest, loans and receipts with no source listed. |
| everything_else_share | number | Fraction from other nonprofits, other organizations and the last kind together. |
| small_gifts_usd | usd | Small gifts the committee reported as one sum without names. Included in other_people_usd. |
| fec_url | url | The committee’s page at the FEC. |

## Rows

All 11 rows.

| committee_id | committee | money_group | receipts_usd | people_at_anthropic_usd | public_first_action_usd | other_people_usd | companies_usd | other_committees_usd | other_nonprofits_usd | other_organizations_usd | refunds_interest_other_usd | people_at_anthropic_share | public_first_action_share | other_people_share | companies_share | other_committees_share | other_nonprofits_share | other_organizations_share | refunds_interest_other_share | everything_else_share | small_gifts_usd | fec_url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| C00916114 | Leading the Future | Leading the Future group | 76021919.08 | 0.00 | 0.00 | 25000000.00 | 50100000.00 | 0.00 | 0.00 | 0.00 | 921919.08 | 0.000000 | 0.000000 | 0.328853 | 0.659020 | 0.000000 | 0.000000 | 0.000000 | 0.012127 | 0.012127 | 0.00 | https://www.fec.gov/data/committee/C00916114/?cycle=2026 |
| C00923417 | Think Big | Leading the Future group | 25027804.81 | 0.00 | 0.00 | 500000.00 | 0.00 | 24500000.00 | 0.00 | 0.00 | 27804.81 | 0.000000 | 0.000000 | 0.019978 | 0.000000 | 0.978911 | 0.000000 | 0.000000 | 0.001111 | 0.001111 | 0.00 | https://www.fec.gov/data/committee/C00923417/?cycle=2026 |
| C00916692 | American Mission | Leading the Future group | 23984491.65 | 0.00 | 0.00 | 0.00 | 250000.00 | 22500000.00 | 0.00 | 0.00 | 1234491.65 | 0.000000 | 0.000000 | 0.000000 | 0.010423 | 0.938106 | 0.000000 | 0.000000 | 0.051470 | 0.051470 | 0.00 | https://www.fec.gov/data/committee/C00916692/?cycle=2026 |
| C00930503 | Public First | Public First group | 4910655.00 | 3154900.00 | 1000000.00 | 755755.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.642460 | 0.203639 | 0.153901 | 0.000000 | 0.000000 | 0.000000 | 0.000000 | 0.000000 | 0.000000 | 555.00 | https://www.fec.gov/data/committee/C00930503/?cycle=2026 |
| C00928374 | Jobs and Democracy PAC | Public First group | 21025723.37 | 100000.00 | 15398985.04 | 237110.00 | 0.00 | 4252500.00 | 0.00 | 0.00 | 1037128.33 | 0.004756 | 0.732388 | 0.011277 | 0.000000 | 0.202252 | 0.000000 | 0.000000 | 0.049327 | 0.049327 | 110.00 | https://www.fec.gov/data/committee/C00928374/?cycle=2026 |
| C00928390 | Defending Our Values PAC | Public First group | 8466067.63 | 105000.00 | 7935067.63 | 56000.00 | 0.00 | 370000.00 | 0.00 | 0.00 | 0.00 | 0.012402 | 0.937279 | 0.006615 | 0.000000 | 0.043704 | 0.000000 | 0.000000 | 0.000000 | 0.000000 | 0.00 | https://www.fec.gov/data/committee/C00928390/?cycle=2026 |
| C00922229 | Abundant Future | Other committees | 5139101.00 | 0.00 | 3500000.00 | 1069101.00 | 50000.00 | 520000.00 | 0.00 | 0.00 | 0.00 | 0.000000 | 0.681053 | 0.208033 | 0.009729 | 0.101185 | 0.000000 | 0.000000 | 0.000000 | 0.000000 | 101.00 | https://www.fec.gov/data/committee/C00922229/?cycle=2026 |
| C00949487 | Guardrails Alliance | Other committees | 4273688.24 | 0.00 | 0.00 | 737173.39 | 0.00 | 80000.01 | 3180075.22 | 275000.00 | 1439.62 | 0.000000 | 0.000000 | 0.172491 | 0.000000 | 0.018719 | 0.744106 | 0.064347 | 0.000337 | 0.808790 | 7313.39 | https://www.fec.gov/data/committee/C00949487/?cycle=2026 |
| C00960328 | Building the Future | Other committees | 4000000.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 4000000.00 | 0.00 | 0.00 | 0.000000 | 0.000000 | 0.000000 | 0.000000 | 0.000000 | 1.000000 | 0.000000 | 0.000000 | 1.000000 | 0.00 | https://www.fec.gov/data/committee/C00960328/?cycle=2026 |
| C00562777 | Latino Victory Fund | Other committees | 3625644.55 | 0.00 | 2000000.00 | 561771.62 | 261600.00 | 61000.00 | 100000.00 | 625288.60 | 15984.33 | 0.000000 | 0.551626 | 0.154944 | 0.072153 | 0.016825 | 0.027581 | 0.172463 | 0.004409 | 0.204453 | 14336.77 | https://www.fec.gov/data/committee/C00562777/?cycle=2026 |
| C00946855 | Humanity Above AI PAC | Other committees | 21380.60 | 0.00 | 0.00 | 21180.60 | 0.00 | 0.00 | 0.00 | 0.00 | 200.00 | 0.000000 | 0.000000 | 0.990646 | 0.000000 | 0.000000 | 0.000000 | 0.000000 | 0.009354 | 0.009354 | 0.00 | https://www.fec.gov/data/committee/C00946855/?cycle=2026 |
