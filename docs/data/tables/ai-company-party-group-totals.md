# Gifts to the parties’ state groups by company

Table `ai-company-party-group-totals` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One AI or chip company or unit that was looked for, with its gifts to the two parties’ state groups.

Note: There may be more in every sum. Seven gifts whose giver is not settled stand apart: see counted in the table of gifts. Do not add them to the tables of company gifts in single states.

- Rows: 34
- CSV: [ai-company-party-group-totals.csv](ai-company-party-group-totals.csv)
- Key: `company`
- Shown on the site at: `#/analysis/ai-company-money-to-governors-groups`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| company | id | Company or unit that was looked for. |
| note | string | What the unit belongs to or was called before, or which units were looked for. Blank for the others. |
| republican_usd | usd | To groups that help Republicans, since January 2023, after money paid back. There may be more: one group names no givers for the second half of 2025 and lists almost no gifts for October and November 2026. |
| democratic_usd | usd | To groups that help Democrats, since January 2023, after money paid back. There may be more. |
| both_usd | usd | The two sums together. |
| days_both | integer | Days on which groups of both parties report a gift from the company. |
| entries | integer | Entries for party groups, money paid back included. |
| last_day | date | Day of the newest entry for a party group. Blank where there is none. |
| gave_to | string | both parties, one party or none found. |
| other_groups_usd | usd | To groups that name neither party in their registration. Not in the party sums. |
| meta_groups_usd | usd | From Meta to three of its own groups, those that report to the IRS, after money paid back. Its group for California is not in it. Not in the party sums. |

## Rows

All 34 rows.

| company | note | republican_usd | democratic_usd | both_usd | days_both | entries | last_day | gave_to | other_groups_usd | meta_groups_usd |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Google | Without two gifts, $50,300 in all, at an address with no known link to the company | 4493500.00 | 4095000.00 | 8588500.00 | 9 | 120 | 2026-11-11 | both parties | 10000.00 | 0.00 |
| OpenAI |  | 3025000.00 | 3000000.00 | 6025000.00 | 1 | 11 | 2026-10-12 | both parties | 0.00 | 0.00 |
| Amazon |  | 2902986.00 | 2715000.00 | 5617986.00 | 7 | 72 | 2026-11-03 | both parties | 0.00 | 0.00 |
| Meta |  | 1618000.00 | 1390000.00 | 3008000.00 | 2 | 39 | 2026-11-05 | both parties | 0.00 | 11131884.00 |
| Microsoft |  | 1385000.00 | 1518500.00 | 2903500.00 | 4 | 26 | 2026-10-29 | both parties | 21000.00 | 0.00 |
| Anthropic | Without four gifts, $1,135,000 in all, that GOPAC lists under this name with a Florida address | 1350000.00 | 1500000.00 | 2850000.00 | 0 | 15 | 2026-10-21 | both parties | 0.00 | 0.00 |
| Waymo | Under Alphabet, like Google; without one gift of $300 at an address with no known link to the company | 727500.00 | 1660600.00 | 2388100.00 | 5 | 71 | 2026-11-05 | both parties | 0.00 | 0.00 |
| Oracle |  | 1020500.00 | 1061402.00 | 2081902.00 | 9 | 35 | 2026-10-01 | both parties | 65000.00 | 0.00 |
| Intel |  | 79600.00 | 130000.00 | 209600.00 | 1 | 12 | 2026-10-30 | both parties | 0.00 | 0.00 |
| CoreWeave |  | 101000.00 | 50000.00 | 151000.00 | 1 | 8 | 2026-11-16 | both parties | 0.00 | 0.00 |
| Micron |  | 50000.00 | 100000.00 | 150000.00 | 0 | 6 | 2026-07-21 | both parties | 0.00 | 0.00 |
| IBM |  | 50500.00 | 50000.00 | 100500.00 | 0 | 3 | 2024-11-01 | both parties | 0.00 | 0.00 |
| X Corp | Formerly Twitter; owned by xAI since March 2025 | 50000.00 | 50000.00 | 100000.00 | 0 | 4 | 2025-09-26 | both parties | 0.00 | 0.00 |
| LinkedIn | Owned by Microsoft | 10000.00 | 20000.00 | 30000.00 | 1 | 3 | 2026-11-16 | both parties | 0.00 | 0.00 |
| xAI | Owned by SpaceX since February 2026 | 0.00 | 25000.00 | 25000.00 | 0 | 1 | 2026-05-04 | one party | 0.00 | 0.00 |
| SK hynix |  | 0.00 | 5000.00 | 5000.00 | 0 | 1 | 2023-03-01 | one party | 0.00 | 0.00 |
| AMD |  | 0.00 | 0.00 | 0.00 | 0 | 0 |  | none found | 0.00 | 0.00 |
| Apple |  | 0.00 | 0.00 | 0.00 | 0 | 0 |  | none found | 0.00 | 0.00 |
| Applied Materials |  | 0.00 | 0.00 | 0.00 | 0 | 0 |  | none found | 0.00 | 0.00 |
| Arm |  | 0.00 | 0.00 | 0.00 | 0 | 0 |  | none found | 0.00 | 0.00 |
| Broadcom |  | 0.00 | 0.00 | 0.00 | 0 | 0 |  | none found | 0.00 | 0.00 |
| GlobalFoundries |  | 0.00 | 0.00 | 0.00 | 0 | 0 |  | none found | 0.00 | 0.00 |
| KLA |  | 0.00 | 0.00 | 0.00 | 0 | 0 |  | none found | 0.00 | 0.00 |
| Lam Research |  | 0.00 | 0.00 | 0.00 | 0 | 0 |  | none found | 0.00 | 0.00 |
| Marvell |  | 0.00 | 0.00 | 0.00 | 0 | 0 |  | none found | 0.00 | 0.00 |
| Nvidia |  | 0.00 | 0.00 | 0.00 | 0 | 0 |  | none found | 0.00 | 0.00 |
| Palantir |  | 0.00 | 0.00 | 0.00 | 0 | 0 |  | none found | 0.00 | 0.00 |
| Qualcomm |  | 0.00 | 0.00 | 0.00 | 0 | 0 |  | none found | 0.00 | 0.00 |
| Samsung | Chip and electronics units only; the battery maker Samsung SDI America gave $10,000 to a Democratic group in 2023 | 0.00 | 0.00 | 0.00 | 0 | 0 |  | none found | 0.00 | 0.00 |
| Scale AI |  | 0.00 | 0.00 | 0.00 | 0 | 0 |  | none found | 0.00 | 0.00 |
| SpaceX |  | 0.00 | 0.00 | 0.00 | 0 | 0 |  | none found | 0.00 | 0.00 |
| TSMC |  | 0.00 | 0.00 | 0.00 | 0 | 0 |  | none found | 0.00 | 0.00 |
| Texas Instruments |  | 0.00 | 0.00 | 0.00 | 0 | 0 |  | none found | 0.00 | 0.00 |
| Zoox | Owned by Amazon | 0.00 | 0.00 | 0.00 | 0 | 0 |  | none found | 0.00 | 0.00 |
