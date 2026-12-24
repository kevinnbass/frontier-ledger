# AI company payment lines under the lobbying law

Table `ai-company-contribution-lines` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One payment line on a twice-yearly contribution report of an AI company or of a lobbyist it employs.

Note: Money of four kinds that must not be added: the company’s own payments, its PAC’s gifts, a lobbyist’s own gifts and gifts of other committees (money_from). Campaign gifts (kind FECA) also stand in FEC records and in other tables of this site. Sum only rows with counted = yes. Outside lobbying firms are not included.

- Rows: 11134
- CSV: [ai-company-contribution-lines.csv](ai-company-contribution-lines.csv)
- Key: `line_key`
- Shown on the site at: `#/analysis/ai-company-event-payments`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| report_uuid | ai-company-contribution-reports | report_uuid | 11134 | 0 |
| member_id | network-index | id | 9048 | 0 |
| company | ai-company-event-totals | company | 11134 | 0 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| line_key | id | Report identifier and line number. |
| company | string | Company the row is counted for. A unit that files for itself, such as Waymo, counts for its owner. |
| company_kind | string | Kind of organization: lab, big technology, chips and computing, enterprise software, defense and space, or investor. This site’s grouping. |
| unit | string | Name of the company or unit that filed. |
| filer_kind | string | company, or in-house lobbyist (a lobbyist the company itself employs). |
| filer | string | Company, by its name in the register, or lobbyist. |
| year | year | Year of the report. |
| half | string | Half year the report covers, such as 2025 H1. |
| kind | string | Kind of payment as filed: FECA (campaign gifts), Honorary Expenses, Meeting Expenses, Presidential Library Expenses or Presidential Inaugural Committee. |
| kind_read | string | The kind this site counts the line under. It differs from the filed kind only where a company filed an inaugural gift or an event payment as a campaign gift. |
| money_from | string | Whose money: company, company PAC, company or its PAC (the report prints SELF for a campaign gift), lobbyist, or another committee. |
| paid_by_as_filed | string | Contributor as filed. SELF is the filer. |
| payee_as_filed | string | Payee as filed. |
| honoree_as_filed | string | Honoree as filed. It can name several people, a group or a committee. |
| member_id | id | ID in the site’s member index. Filled only when the honoree is exactly one person on that index, who can be a former member or a candidate. |
| member | string | Name of that person on this site. |
| date | date | Date of the payment, as filed. |
| amount_usd | usd | Amount as filed. Negative for a returned or voided gift. |
| counted | string | no when a lobbyist reports again a PAC gift that already stands on another report. |
| repeats_line | id | For such a line, the line_key it repeats. |
| report_uuid | id | Report identifier in the register. |
| line | integer | Number of the line on the report, from 1. The printed form counts from 0. |
| report_url | url | Address of the printed report. |

## Rows

First 20 of 11134 rows. The whole table is the CSV.

| line_key | company | company_kind | unit | filer_kind | filer | year | half | kind | kind_read | money_from | paid_by_as_filed | payee_as_filed | honoree_as_filed | member_id | member | date | amount_usd | counted | repeats_line | report_uuid | line | report_url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| e75b2cf0-9ad9-460e-b7b0-4d9d4a00fa06-1 | Anthropic | lab | Anthropic | company | ANTHROPIC | 2025 | 2025 H1 | FECA | Presidential Inaugural Committee | company | SELF | TRUMP VANCE INAUGURAL COMMITTEE, INC. | President Donald Trump Vice President JD Vance |  |  | 2025-01-08 | 50000.00 | yes |  | e75b2cf0-9ad9-460e-b7b0-4d9d4a00fa06 | 1 | https://lda.gov/filings/public/contribution/e75b2cf0-9ad9-460e-b7b0-4d9d4a00fa06/print/ |
| 6afdebeb-bb68-4a2b-b39a-25a64731df07-1 | Anthropic | lab | Anthropic | in-house lobbyist | JARED KERSEY POWELL | 2025 | 2025 H2 | FECA | FECA | lobbyist | SELF | TOM KEAN FOR CONGRESS | Rep. Thomas H. Kean, Jr. | K000398 | Thomas H. Kean, Jr. | 2025-09-26 | 1500.00 | yes |  | 6afdebeb-bb68-4a2b-b39a-25a64731df07 | 1 | https://lda.gov/filings/public/contribution/6afdebeb-bb68-4a2b-b39a-25a64731df07/print/ |
| 6afdebeb-bb68-4a2b-b39a-25a64731df07-2 | Anthropic | lab | Anthropic | in-house lobbyist | JARED KERSEY POWELL | 2025 | 2025 H2 | FECA | FECA | lobbyist | SELF | GUTHRIE FOR CONGRESS | Rep. Brett Guthrie | G000558 | Brett Guthrie | 2025-12-08 | 500.00 | yes |  | 6afdebeb-bb68-4a2b-b39a-25a64731df07 | 2 | https://lda.gov/filings/public/contribution/6afdebeb-bb68-4a2b-b39a-25a64731df07/print/ |
| 6afdebeb-bb68-4a2b-b39a-25a64731df07-3 | Anthropic | lab | Anthropic | in-house lobbyist | JARED KERSEY POWELL | 2025 | 2025 H2 | FECA | FECA | lobbyist | SELF | GUY FOR CONGRESS | Rep. Guy Reschenthaler | R000610 | Guy Reschenthaler | 2025-10-23 | 750.00 | yes |  | 6afdebeb-bb68-4a2b-b39a-25a64731df07 | 3 | https://lda.gov/filings/public/contribution/6afdebeb-bb68-4a2b-b39a-25a64731df07/print/ |
| 6afdebeb-bb68-4a2b-b39a-25a64731df07-4 | Anthropic | lab | Anthropic | in-house lobbyist | JARED KERSEY POWELL | 2025 | 2025 H2 | FECA | FECA | lobbyist | SELF | PFLUGER VICTORY COMMITTEE | Rep. August Pfluger | P000048 | August Pfluger | 2025-11-19 | 500.00 | yes |  | 6afdebeb-bb68-4a2b-b39a-25a64731df07 | 4 | https://lda.gov/filings/public/contribution/6afdebeb-bb68-4a2b-b39a-25a64731df07/print/ |
| 377e1f48-d989-43f0-9b9d-61c72a75d90d-1 | Anthropic | lab | Anthropic | company | ANTHROPIC | 2026 | 2026 H1 | FECA | FECA | company PAC | ANTHROPIC PBC POLITICAL ACTION COMMITTEE (ANTHROPAC) | NRCC | NRCC |  |  | 2026-06-29 | 15000.00 | yes |  | 377e1f48-d989-43f0-9b9d-61c72a75d90d | 1 | https://lda.gov/filings/public/contribution/377e1f48-d989-43f0-9b9d-61c72a75d90d/print/ |
| 377e1f48-d989-43f0-9b9d-61c72a75d90d-2 | Anthropic | lab | Anthropic | company | ANTHROPIC | 2026 | 2026 H1 | FECA | FECA | company PAC | ANTHROPIC PBC POLITICAL ACTION COMMITTEE (ANTHROPAC) | EXPECT MORE LEADERSHIP PAC | Rep. Blake Moore | M001213 | Blake D. Moore | 2026-06-29 | 2500.00 | yes |  | 377e1f48-d989-43f0-9b9d-61c72a75d90d | 2 | https://lda.gov/filings/public/contribution/377e1f48-d989-43f0-9b9d-61c72a75d90d/print/ |
| 377e1f48-d989-43f0-9b9d-61c72a75d90d-3 | Anthropic | lab | Anthropic | company | ANTHROPIC | 2026 | 2026 H1 | FECA | FECA | company PAC | ANTHROPIC PBC POLITICAL ACTION COMMITTEE (ANTHROPAC) | JAY OBERNOLTE FOR CONGRESS | Rep. Jay Obernolte | O000019 | Jay Obernolte | 2026-06-29 | 3500.00 | yes |  | 377e1f48-d989-43f0-9b9d-61c72a75d90d | 3 | https://lda.gov/filings/public/contribution/377e1f48-d989-43f0-9b9d-61c72a75d90d/print/ |
| 377e1f48-d989-43f0-9b9d-61c72a75d90d-4 | Anthropic | lab | Anthropic | company | ANTHROPIC | 2026 | 2026 H1 | FECA | FECA | company PAC | ANTHROPIC PBC POLITICAL ACTION COMMITTEE (ANTHROPAC) | GOP WINNING WOMEN 2026 | JFC for 33 women candidates |  |  | 2026-06-29 | 5000.00 | yes |  | 377e1f48-d989-43f0-9b9d-61c72a75d90d | 4 | https://lda.gov/filings/public/contribution/377e1f48-d989-43f0-9b9d-61c72a75d90d/print/ |
| 377e1f48-d989-43f0-9b9d-61c72a75d90d-5 | Anthropic | lab | Anthropic | company | ANTHROPIC | 2026 | 2026 H1 | FECA | FECA | company PAC | ANTHROPIC PBC POLITICAL ACTION COMMITTEE (ANTHROPAC) | HUIZENGA FOR CONGRESS | Rep. William Huizenga | H001058 | Bill Huizenga | 2026-06-29 | 2500.00 | yes |  | 377e1f48-d989-43f0-9b9d-61c72a75d90d | 5 | https://lda.gov/filings/public/contribution/377e1f48-d989-43f0-9b9d-61c72a75d90d/print/ |
| 377e1f48-d989-43f0-9b9d-61c72a75d90d-6 | Anthropic | lab | Anthropic | company | ANTHROPIC | 2026 | 2026 H1 | FECA | FECA | company PAC | ANTHROPIC PBC POLITICAL ACTION COMMITTEE (ANTHROPAC) | RUDY FOR INDIANA | Rep. Rudy Yakym | Y000067 | Rudy Yakym III | 2026-06-29 | 1000.00 | yes |  | 377e1f48-d989-43f0-9b9d-61c72a75d90d | 6 | https://lda.gov/filings/public/contribution/377e1f48-d989-43f0-9b9d-61c72a75d90d/print/ |
| 377e1f48-d989-43f0-9b9d-61c72a75d90d-7 | Anthropic | lab | Anthropic | company | ANTHROPIC | 2026 | 2026 H1 | FECA | FECA | company PAC | ANTHROPIC PBC POLITICAL ACTION COMMITTEE (ANTHROPAC) | TOM BARRETT FOR CONGRESS | Rep. Thomas Barrett | B001321 | Tom Barrett | 2026-06-29 | 2500.00 | yes |  | 377e1f48-d989-43f0-9b9d-61c72a75d90d | 7 | https://lda.gov/filings/public/contribution/377e1f48-d989-43f0-9b9d-61c72a75d90d/print/ |
| 377e1f48-d989-43f0-9b9d-61c72a75d90d-8 | Anthropic | lab | Anthropic | company | ANTHROPIC | 2026 | 2026 H1 | FECA | FECA | company PAC | ANTHROPIC PBC POLITICAL ACTION COMMITTEE (ANTHROPAC) | PEOPLE FOR PATTY MURRAY | Sen. Patty Murray | M001111 | Patty Murray | 2026-06-29 | 3500.00 | yes |  | 377e1f48-d989-43f0-9b9d-61c72a75d90d | 8 | https://lda.gov/filings/public/contribution/377e1f48-d989-43f0-9b9d-61c72a75d90d/print/ |
| 377e1f48-d989-43f0-9b9d-61c72a75d90d-9 | Anthropic | lab | Anthropic | company | ANTHROPIC | 2026 | 2026 H1 | FECA | FECA | company PAC | ANTHROPIC PBC POLITICAL ACTION COMMITTEE (ANTHROPAC) | FRIENDS FOR GREGORY MEEKS | Rep. Gregory Meeks | M001137 | Gregory W. Meeks | 2026-06-29 | 2500.00 | yes |  | 377e1f48-d989-43f0-9b9d-61c72a75d90d | 9 | https://lda.gov/filings/public/contribution/377e1f48-d989-43f0-9b9d-61c72a75d90d/print/ |
| 377e1f48-d989-43f0-9b9d-61c72a75d90d-10 | Anthropic | lab | Anthropic | company | ANTHROPIC | 2026 | 2026 H1 | FECA | FECA | company PAC | ANTHROPIC PBC POLITICAL ACTION COMMITTEE (ANTHROPAC) | ELECT DEMOCRATIC WOMEN | Elect Democratic Women |  |  | 2026-06-29 | 5000.00 | yes |  | 377e1f48-d989-43f0-9b9d-61c72a75d90d | 10 | https://lda.gov/filings/public/contribution/377e1f48-d989-43f0-9b9d-61c72a75d90d/print/ |
| 377e1f48-d989-43f0-9b9d-61c72a75d90d-11 | Anthropic | lab | Anthropic | company | ANTHROPIC | 2026 | 2026 H1 | FECA | FECA | company PAC | ANTHROPIC PBC POLITICAL ACTION COMMITTEE (ANTHROPAC) | CONGRESSIONAL BLACK CAUCUS PAC | Congressional Black Caucus PAC |  |  | 2026-06-29 | 5000.00 | yes |  | 377e1f48-d989-43f0-9b9d-61c72a75d90d | 11 | https://lda.gov/filings/public/contribution/377e1f48-d989-43f0-9b9d-61c72a75d90d/print/ |
| 377e1f48-d989-43f0-9b9d-61c72a75d90d-12 | Anthropic | lab | Anthropic | company | ANTHROPIC | 2026 | 2026 H1 | FECA | FECA | company PAC | ANTHROPIC PBC POLITICAL ACTION COMMITTEE (ANTHROPAC) | CHC BOLD PAC | CHC Bold PAC |  |  | 2026-06-29 | 5000.00 | yes |  | 377e1f48-d989-43f0-9b9d-61c72a75d90d | 12 | https://lda.gov/filings/public/contribution/377e1f48-d989-43f0-9b9d-61c72a75d90d/print/ |
| 377e1f48-d989-43f0-9b9d-61c72a75d90d-13 | Anthropic | lab | Anthropic | company | ANTHROPIC | 2026 | 2026 H1 | FECA | FECA | company PAC | ANTHROPIC PBC POLITICAL ACTION COMMITTEE (ANTHROPAC) | ASPIRE PAC | Aspire PAC |  |  | 2026-06-29 | 5000.00 | yes |  | 377e1f48-d989-43f0-9b9d-61c72a75d90d | 13 | https://lda.gov/filings/public/contribution/377e1f48-d989-43f0-9b9d-61c72a75d90d/print/ |
| 4929fffa-404d-4e30-bb36-da3e6ae73834-1 | Anthropic | lab | Anthropic | in-house lobbyist | JARED KERSEY POWELL | 2026 | 2026 H1 | FECA | FECA | lobbyist | SELF | HUSTED FOR SENATE | Sen. Jon Husted | H001104 | Jon Husted | 2026-03-19 | 500.00 | yes |  | 4929fffa-404d-4e30-bb36-da3e6ae73834 | 1 | https://lda.gov/filings/public/contribution/4929fffa-404d-4e30-bb36-da3e6ae73834/print/ |
| 4929fffa-404d-4e30-bb36-da3e6ae73834-2 | Anthropic | lab | Anthropic | in-house lobbyist | JARED KERSEY POWELL | 2026 | 2026 H1 | FECA | FECA | lobbyist | SELF | TEAM JORDAN | Rep. James Jordan | J000289 | Jim Jordan | 2026-05-26 | 1500.00 | yes |  | 4929fffa-404d-4e30-bb36-da3e6ae73834 | 2 | https://lda.gov/filings/public/contribution/4929fffa-404d-4e30-bb36-da3e6ae73834/print/ |
