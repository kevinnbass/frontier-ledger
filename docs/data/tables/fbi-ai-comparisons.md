# Different bases for reported fraud

Table `fbi-ai-comparisons` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One published comparison series.

Note: Two views of the additional cryptocurrency mark and one broader FTC series. Do not sum these.

- Rows: 3
- CSV: [fbi-ai-comparisons.csv](fbi-ai-comparisons.csv)
- Key: `which`
- Shown on the site at: `#/analysis/losses-to-ai-scams-reported-to-the-fbi`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| which | string | Section or agency. |
| year | year | Calendar year covered by the report. |
| entries | integer | Reported complaints or reports at published precision. |
| loss_usd | usd | Reported losses at published precision. |
| scope | string | What the number measures. |
| paper_url | url | Page with the count. |

## Rows

All 3 rows.

| which | year | entries | loss_usd | scope | paper_url |
| --- | --- | --- | --- | --- | --- |
| Cryptocurrency in the AI section | 2025 | 7623 | 658714247 | Additional mark, pages 41 and 42 | https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf#page=41 |
| AI in the cryptocurrency section | 2025 | 8712 | 741639787 | Additional mark, pages 54 and 55 | https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf#page=54 |
| FTC fraud reports | 2025 | 3000000 | 15900000000 | Consumer Sentinel, all fraud. Rounded figures in testimony on March 25, 2026, page 3. | https://www.ftc.gov/system/files/ftc_gov/pdf/ftc-testimony-jec-hearing-on-the-rising-scam-economy.pdf#page=3 |
