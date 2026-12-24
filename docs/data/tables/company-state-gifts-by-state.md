# Company gifts by state

Table `company-state-gifts-by-state` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One tech company, with its gifts in six states since January 2025.

Note: Company money only. State rules differ, so a zero does not mean the same in every state.

- Rows: 8
- CSV: [company-state-gifts-by-state.csv](company-state-gifts-by-state.csv)
- Key: `company`
- Shown on the site at: `#/analysis/company-money-in-other-states`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| organization_id | organizations | organization_id | 7 | 0 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| company | id | Company, one of the eight that were looked up. |
| organization_id | id | Key of the company on this site. Blank for Apple. |
| ca_usd | usd | California since January 2025, from the state’s file of Dec. 23, 2026 and San Francisco’s register. Meta’s sum is after a $3 million refund. |
| wa_usd | usd | Washington State since January 2025. All registers were read on Dec. 23, 2026. |
| tx_usd | usd | Texas since January 2025. Not in it: the Texas committee in Anthropic’s name. Its reports to Oct. 25, 2026, saved on Nov. 27, 2026, list $1,021,000 from six givers, who all name Anthropic as employer; two gave $500,000 each. |
| fl_usd | usd | Florida since January 2025. |
| ny_usd | usd | New York since January 2025. The register was last updated on Dec. 22, 2026. |
| il_usd | usd | Illinois since January 2025. |
| other_five_usd | usd | The five states other than California, since January 2025. |
| ca_before_usd | usd | California in 2023 and 2024. |
| other_five_before_usd | usd | The other five states in 2023 and 2024. |
| gifts | integer | Rows in the table of gifts since January 2023. |
| last_day | date | Day of the newest gift. Blank where there is none. |

## Rows

All 8 rows.

| company | organization_id | ca_usd | wa_usd | tx_usd | fl_usd | ny_usd | il_usd | other_five_usd | ca_before_usd | other_five_before_usd | gifts | last_day |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Meta | meta | 24432300.00 | 15600.00 | 1365000.00 | 110000.00 | 420000.00 | 780561.00 | 2691161.00 | 808600.00 | 21639.06 | 283 | 2026-11-19 |
| Google | google | 18308999.00 | 345400.00 | 125000.00 | 1100000.00 | 55000.00 | 544400.00 | 2169800.00 | 1243000.00 | 595500.00 | 824 | 2026-12-21 |
| OpenAI | openai | 11250000.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 2500.00 | 5 | 2026-10-13 |
| Anthropic | anthropic | 3358700.00 | 219200.00 | 0.00 | 415000.00 | 24012.50 | 292900.00 | 951112.50 | 0.00 | 0.00 | 207 | 2026-12-18 |
| Amazon | amazon | 2804900.00 | 1347311.50 | 150000.00 | 729860.35 | 211804.14 | 441500.00 | 2880475.99 | 1844200.00 | 3055303.30 | 1687 | 2026-12-22 |
| Microsoft | microsoft | 15000.00 | 7601309.44 | 0.00 | 0.00 | 3857.25 | 250.00 | 7605416.69 | 10180.00 | 1226000.00 | 375 | 2026-12-16 |
| Apple |  | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 10000.00 | 2 | 2024-08-02 |
| Nvidia | nvidia | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0.00 | 0 |  |
