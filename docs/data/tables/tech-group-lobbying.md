# Lobbying reports of those groups, by quarter

Table `tech-group-lobbying` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One quarter’s lobbying report by a group, or by a firm it hired.

Note: Never add a hired firm’s row to a group’s own: the group’s sum already holds the fee. CTIA, NCTA and the Entertainment Software Association are not in tech-groups; their 2026 reports are here to show size.

- Rows: 336
- CSV: [tech-group-lobbying.csv](tech-group-lobbying.csv)
- Key: `report_key`
- Shown on the site at: `#/analysis/tech-trade-groups-money-and-members`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| group_id | tech-groups | group_id | 301 | 0 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| report_key | id | Group, year, quarter and, for a hired firm, its name. |
| group_id | id | Short key of the group. Blank for bodies that are not in tech-groups: the Future of Life Institute, and CTIA, NCTA and the Entertainment Software Association, three larger trade groups listed for size. |
| group | string | The group whose lobbying is reported. |
| year | string | Year of the report. |
| quarter | string | Quarter, 1 to 4. |
| reported_by | string | Its own report, or a firm it hired. Never add the two: the group’s own sum already holds the firms’ fees. Firms are listed only for NetChoice and the Future of Life Institute. |
| firm | string | The hired firm. Blank for the group’s own reports. |
| amount_usd | number | What the group spent on lobbying, or what the firm was paid. Blank where the report gives no amount. |
| amount_label | string | That amount in words. Under $5,000 where the report gives none. |
| change_percent | number | Change in percent from the group’s own report for the quarter before. Blank for firms, and where one of the two gives no amount. |
| method | string | Counting rule marked on the report: A, B or C. Blank for firms. |
| method_label | string | That rule in words. |
| versions | integer | Reports and corrections filed for the quarter. The last one posted is used. |
| posted_on | date | Day it was posted. |
| filing_id | id | Number of the report in the register. |
| filing_url | url | Address of the report in the federal register of lobbyists. |

## Rows

First 20 of 336 rows. The whole table is the CSV.

| report_key | group_id | group | year | quarter | reported_by | firm | amount_usd | amount_label | change_percent | method | method_label | versions | posted_on | filing_id | filing_url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| ai-policy-network-2025-2 | ai-policy-network | AI Policy Network | 2025 | 2 | Its own report |  | 140000.00 | $140,000 |  | A | Lobbying law’s own rule | 1 | 2025-07-21 | 35374046-e4c9-40c5-ae58-dc56e8f03084 | https://lda.gov/filings/public/filing/35374046-e4c9-40c5-ae58-dc56e8f03084/print/ |
| ai-policy-network-2025-3 | ai-policy-network | AI Policy Network | 2025 | 3 | Its own report |  | 124000.00 | $124,000 | -11.4 | A | Lobbying law’s own rule | 1 | 2025-11-04 | 6c550e18-7629-4d50-8601-325974fcdb64 | https://lda.gov/filings/public/filing/6c550e18-7629-4d50-8601-325974fcdb64/print/ |
| ai-policy-network-2025-4 | ai-policy-network | AI Policy Network | 2025 | 4 | Its own report |  | 202518.00 | $202,518 | 63.3 | A | Lobbying law’s own rule | 1 | 2026-01-08 | 65ea7ddf-457e-472b-8893-731f29c11339 | https://lda.gov/filings/public/filing/65ea7ddf-457e-472b-8893-731f29c11339/print/ |
| ai-policy-network-2026-1 | ai-policy-network | AI Policy Network | 2026 | 1 | Its own report |  | 110000.00 | $110,000 | -45.7 | A | Lobbying law’s own rule | 1 | 2026-04-20 | e4a3ee49-e8ca-48cc-b58f-90872aea4959 | https://lda.gov/filings/public/filing/e4a3ee49-e8ca-48cc-b58f-90872aea4959/print/ |
| ai-policy-network-2026-2 | ai-policy-network | AI Policy Network | 2026 | 2 | Its own report |  | 188894.00 | $188,894 | 71.7 | A | Lobbying law’s own rule | 1 | 2026-07-15 | 706c7878-74ba-415d-8e05-9b2dcf2668e7 | https://lda.gov/filings/public/filing/706c7878-74ba-415d-8e05-9b2dcf2668e7/print/ |
| ai-policy-network-2026-3 | ai-policy-network | AI Policy Network | 2026 | 3 | Its own report |  | 543600.00 | $543,600 | 187.8 | A | Lobbying law’s own rule | 1 | 2026-10-16 | 1aaac5db-7283-4c33-9685-2b4bda32ef08 | https://lda.gov/filings/public/filing/1aaac5db-7283-4c33-9685-2b4bda32ef08/print/ |
| ari-2024-1 | ari | Americans for Responsible Innovation | 2024 | 1 | Its own report |  | 50000.00 | $50,000 |  | A | Lobbying law’s own rule | 1 | 2024-04-19 | 120b68b6-035d-4a56-a7d7-f0e6d555a874 | https://lda.gov/filings/public/filing/120b68b6-035d-4a56-a7d7-f0e6d555a874/print/ |
| ari-2024-2 | ari | Americans for Responsible Innovation | 2024 | 2 | Its own report |  | 220000.00 | $220,000 | 340 | A | Lobbying law’s own rule | 1 | 2024-07-12 | 86d79e50-b786-4726-97a8-b3f4d252b8be | https://lda.gov/filings/public/filing/86d79e50-b786-4726-97a8-b3f4d252b8be/print/ |
| ari-2024-3 | ari | Americans for Responsible Innovation | 2024 | 3 | Its own report |  | 230000.00 | $230,000 | 4.5 | A | Lobbying law’s own rule | 1 | 2024-10-17 | c8ff328e-88a5-4fc0-9d03-a3d7e3a25fe2 | https://lda.gov/filings/public/filing/c8ff328e-88a5-4fc0-9d03-a3d7e3a25fe2/print/ |
| ari-2024-4 | ari | Americans for Responsible Innovation | 2024 | 4 | Its own report |  | 200000.00 | $200,000 | -13 | A | Lobbying law’s own rule | 1 | 2025-01-16 | 70399436-6a76-4db3-84d0-f9f90b7ba0f7 | https://lda.gov/filings/public/filing/70399436-6a76-4db3-84d0-f9f90b7ba0f7/print/ |
| ari-2025-1 | ari | Americans for Responsible Innovation | 2025 | 1 | Its own report |  | 260000.00 | $260,000 | 30 | A | Lobbying law’s own rule | 1 | 2025-04-21 | 51ebf5c8-b72a-41c6-a6e8-7df9036d96a1 | https://lda.gov/filings/public/filing/51ebf5c8-b72a-41c6-a6e8-7df9036d96a1/print/ |
| ari-2025-2 | ari | Americans for Responsible Innovation | 2025 | 2 | Its own report |  | 330000.00 | $330,000 | 26.9 | A | Lobbying law’s own rule | 1 | 2025-07-21 | f53fa320-6978-4562-a852-6e1e46854727 | https://lda.gov/filings/public/filing/f53fa320-6978-4562-a852-6e1e46854727/print/ |
| ari-2025-3 | ari | Americans for Responsible Innovation | 2025 | 3 | Its own report |  | 450000.00 | $450,000 | 36.4 | A | Lobbying law’s own rule | 1 | 2025-10-20 | 6c6a29a9-c1cc-4a9e-9915-ee2ceab8947c | https://lda.gov/filings/public/filing/6c6a29a9-c1cc-4a9e-9915-ee2ceab8947c/print/ |
| ari-2025-4 | ari | Americans for Responsible Innovation | 2025 | 4 | Its own report |  | 470000.00 | $470,000 | 4.4 | A | Lobbying law’s own rule | 1 | 2026-01-20 | b4ea86c7-5666-45dc-a8f1-ba5c5efeba05 | https://lda.gov/filings/public/filing/b4ea86c7-5666-45dc-a8f1-ba5c5efeba05/print/ |
| ari-2026-1 | ari | Americans for Responsible Innovation | 2026 | 1 | Its own report |  | 480000.00 | $480,000 | 2.1 | A | Lobbying law’s own rule | 1 | 2026-04-20 | eb32987d-e00f-4e2b-bdd0-5368504eb93b | https://lda.gov/filings/public/filing/eb32987d-e00f-4e2b-bdd0-5368504eb93b/print/ |
| ari-2026-2 | ari | Americans for Responsible Innovation | 2026 | 2 | Its own report |  | 620000.00 | $620,000 | 29.2 | A | Lobbying law’s own rule | 1 | 2026-07-20 | 4030f996-05ba-4b4f-bd25-afe841930b06 | https://lda.gov/filings/public/filing/4030f996-05ba-4b4f-bd25-afe841930b06/print/ |
| ari-2026-3 | ari | Americans for Responsible Innovation | 2026 | 3 | Its own report |  | 610000.00 | $610,000 | -1.6 | A | Lobbying law’s own rule | 1 | 2026-10-20 | bc5fb431-e543-4c7c-9854-96995c9e9a28 | https://lda.gov/filings/public/filing/bc5fb431-e543-4c7c-9854-96995c9e9a28/print/ |
| bsa-2021-1 | bsa | BSA, the Software Alliance | 2021 | 1 | Its own report |  | 360000.00 | $360,000 |  | A | Lobbying law’s own rule | 1 | 2021-04-20 | eb718095-e7bb-433b-8f2f-62c6dfa0b5c4 | https://lda.gov/filings/public/filing/eb718095-e7bb-433b-8f2f-62c6dfa0b5c4/print/ |
| bsa-2021-2 | bsa | BSA, the Software Alliance | 2021 | 2 | Its own report |  | 290000.00 | $290,000 | -19.4 | A | Lobbying law’s own rule | 1 | 2021-07-20 | db493ad1-7749-47ce-8134-027a08d8e823 | https://lda.gov/filings/public/filing/db493ad1-7749-47ce-8134-027a08d8e823/print/ |
| bsa-2021-3 | bsa | BSA, the Software Alliance | 2021 | 3 | Its own report |  | 260000.00 | $260,000 | -10.3 | A | Lobbying law’s own rule | 1 | 2021-10-20 | 9a4a71b8-633b-4bbd-bc86-fa39a1034866 | https://lda.gov/filings/public/filing/9a4a71b8-633b-4bbd-bc86-fa39a1034866/print/ |
