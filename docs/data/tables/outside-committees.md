# Outside committees

Table `outside-committees` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One outside committee with super PAC receipts from Anthropic employees or receipts from Public First Action.

Note: Covers super PACs that reported money from people who list Anthropic as employer, dated January 2025 to Nov. 23, 2026, and every committee that reported money from Public First Action. Those people’s gifts to hybrid PACs are left out. The row super_hybrid of giving-by-category counts their gifts to super PACs and hybrid PACs together and is larger. Do not add the two amount columns.

- Rows: 13
- CSV: [outside-committees.csv](outside-committees.csv)
- Key: `committee_id`
- Shown on the site at: `#/funds`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| name | string | Name of the outside committee. |
| committee_id | id | FEC ID of the committee. |
| employee_receipts_at_super_pac_usd | usd | Receipts the committee reported from individuals listing Anthropic as employer; their own money, outside member totals. |
| reported_from_public_first_action_usd | usd | Receipts the committee reported from Public First Action; the money's source inside the nonprofit is unknown. |
| reports | integer | Number of records for this committee: its rows in super and nonprofit together. It does not count the reports filed; one report can hold several of these records. |
| fec_profile | url | FEC page of the committee. |

## Rows

All 13 rows.

| name | committee_id | employee_receipts_at_super_pac_usd | reported_from_public_first_action_usd | reports | fec_profile |
| --- | --- | --- | --- | --- | --- |
| Dream Nyc | C00928069 | 790000.00 |  | 6 | https://www.fec.gov/data/committee/C00928069/ |
| Jobs and Democracy PAC | C00928374 | 100000.00 | 15398985.04 | 11 | https://www.fec.gov/data/committee/C00928374/ |
| Defending Our Values PAC | C00928390 | 105000.00 | 7935067.63 | 9 | https://www.fec.gov/data/committee/C00928390/ |
| Public First | C00930503 | 3154900.00 | 1000000.00 | 7 | https://www.fec.gov/data/committee/C00930503/ |
| Project 218 | C00871368 | 925000.00 |  | 3 | https://www.fec.gov/data/committee/C00871368/ |
| Everyday People | C00720029 | 550.00 |  | 2 | https://www.fec.gov/data/committee/C00720029/ |
| Slf PAC | C00571703 | 250000.00 |  | 1 | https://www.fec.gov/data/committee/C00571703/ |
| Families for An Affordable San Francisco | C00923813 | 30000.00 |  | 1 | https://www.fec.gov/data/committee/C00923813/ |
| Security Is Strength PAC | C00573733 | 34300.00 |  | 1 | https://www.fec.gov/data/committee/C00573733/ |
| Latino Victory Fund | C00562777 |  | 2000000.00 | 2 | https://www.fec.gov/data/committee/C00562777/ |
| Unidosus Action PAC | C00684258 |  | 50000.00 | 1 | https://www.fec.gov/data/committee/C00684258/ |
| Abundant Future | C00922229 |  | 3500000.00 | 3 | https://www.fec.gov/data/committee/C00922229/ |
| Commonwealth Together PAC | C00933564 |  | 500000.00 | 1 | https://www.fec.gov/data/committee/C00933564/ |
