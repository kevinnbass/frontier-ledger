# Anthropic’s outside lobbyists

Table `anthropic-outside-lobbyists` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One person an outside firm named as lobbyist for Anthropic since 2025.

Note: Federal lobbying reports, 2025 Q1 to 2026 Q3, posted by Dec. 23, 2026. A client counts when the same firm’s report for the same quarter names the same person. Sharing a lobbyist is usual and shows no conflict. Private persons among the clients are only counted.

- Rows: 36
- CSV: [anthropic-outside-lobbyists.csv](anthropic-outside-lobbyists.csv)
- Key: `lobbyist_id`
- Shown on the site at: `#/analysis/anthropics-lobbyists-other-clients`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| lobbyist_id | id | Number of the person in the lobbying register. |
| lobbyist | string | Name as printed. |
| firm | string | Outside firm that files the reports. |
| first_quarter | string | First quarter counted. |
| last_quarter | string | Last quarter counted. |
| quarters | integer | Quarters with a report for Anthropic that names the person. |
| other_clients | integer | Other clients in those quarters. |
| other_clients_latest | integer | Other clients in 2026 Q3. Blank if not named for Anthropic then. |
| technology_clients | string | Companies of the page’s list among them. |
| technology_count | integer | How many companies of that list there are. |
| private_clients | integer | Private persons among the other clients. |
| anthropic_report_url | url | Latest report for Anthropic that names the person. |

## Rows

All 36 rows.

| lobbyist_id | lobbyist | firm | first_quarter | last_quarter | quarters | other_clients | other_clients_latest | technology_clients | technology_count | private_clients | anthropic_report_url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 65360 | BRIAN BALLARD | Ballard Partners | 2026 Q1 | 2026 Q3 | 3 | 364 | 299 | AMD; Amazon; Cisco; Equinix; Lenovo; Palantir; SK Americas; Solidigm; Supermicro; TP-Link Systems; TikTok | 11 | 5 | https://lda.gov/filings/public/filing/62079cf1-23ea-4988-918e-c690b0f61217/print/ |
| 65365 | SYLVESTER LUKIS | Ballard Partners | 2026 Q1 | 2026 Q3 | 3 | 58 | 43 | Supermicro | 1 | 1 | https://lda.gov/filings/public/filing/62079cf1-23ea-4988-918e-c690b0f61217/print/ |
| 152778 | JACOBUS VREEBURG | Fierce Government Relations | 2025 Q4 | 2026 Q3 | 4 | 57 | 51 | Apple; Cisco | 2 | 0 | https://lda.gov/filings/public/filing/2cc797fa-e091-4272-96a3-bc0f11dc1c3e/print/ |
| 61342 | KATE HULL | Fierce Government Relations | 2025 Q4 | 2026 Q3 | 4 | 57 | 51 | Apple; Cisco | 2 | 0 | https://lda.gov/filings/public/filing/2cc797fa-e091-4272-96a3-bc0f11dc1c3e/print/ |
| 61343 | KIRSTEN CHADWICK | Fierce Government Relations | 2025 Q4 | 2026 Q3 | 4 | 57 | 51 | Apple; Cisco | 2 | 0 | https://lda.gov/filings/public/filing/2cc797fa-e091-4272-96a3-bc0f11dc1c3e/print/ |
| 150286 | PATRICK CLIFTON | Fierce Government Relations | 2025 Q4 | 2026 Q3 | 4 | 57 | 50 | Apple; Cisco | 2 | 0 | https://lda.gov/filings/public/filing/2cc797fa-e091-4272-96a3-bc0f11dc1c3e/print/ |
| 62605 | WILLIAM BLALOCK | Fierce Government Relations | 2025 Q4 | 2026 Q3 | 4 | 56 | 50 | Apple; Cisco | 2 | 0 | https://lda.gov/filings/public/filing/2cc797fa-e091-4272-96a3-bc0f11dc1c3e/print/ |
| 153955 | JAMES WILLIAMS | Fierce Government Relations | 2026 Q2 | 2026 Q3 | 2 | 52 | 51 | Apple; Cisco | 2 | 0 | https://lda.gov/filings/public/filing/2cc797fa-e091-4272-96a3-bc0f11dc1c3e/print/ |
| 62662 | MICHAEL CHAPPELL | Fierce Government Relations | 2025 Q4 | 2026 Q1 | 2 | 52 |  | Apple; Cisco | 2 | 0 | https://lda.gov/filings/public/filing/8fa765f2-dcfb-4741-8fd7-9b0856c5b417/print/ |
| 114736 | CARLOS TRUJILLO | Continental Strategy | 2026 Q1 | 2026 Q3 | 3 | 48 | 36 | None on this list | 0 | 0 | https://lda.gov/filings/public/filing/abc974e3-a2b3-41a8-aa82-08e2fae4756c/print/ |
| 152173 | MICAH KETCHEL | Ballard Partners | 2026 Q1 | 2026 Q3 | 3 | 41 | 27 | Amazon; Cisco; Solidigm; Supermicro | 4 | 1 | https://lda.gov/filings/public/filing/62079cf1-23ea-4988-918e-c690b0f61217/print/ |
| 150036 | PAUL CALKINS | Continental Strategy | 2025 Q2 | 2026 Q3 | 6 | 37 | 19 | Google; Tesla | 2 | 0 | https://lda.gov/filings/public/filing/abc974e3-a2b3-41a8-aa82-08e2fae4756c/print/ |
| 69148 | STONEY BURKE | Aquia Group | 2025 Q1 | 2026 Q3 | 7 | 34 | 29 | Amazon; Imbue | 2 | 0 | https://lda.gov/filings/public/filing/7c921e66-2c9a-4838-afc6-82fc4633c673/print/ |
| 142331 | LISA KOUNTOUPES | Kountoupes Denham Carr & Reid | 2025 Q4 | 2026 Q3 | 4 | 31 | 22 | Google | 1 | 0 | https://lda.gov/filings/public/filing/53c96e3d-6604-4e42-91bb-12f51686106c/print/ |
| 148927 | ALBERTO MARTINEZ | Continental Strategy | 2025 Q2 | 2026 Q3 | 6 | 30 | 14 | Applied Materials; Google; Samsung Electronics | 3 | 0 | https://lda.gov/filings/public/filing/abc974e3-a2b3-41a8-aa82-08e2fae4756c/print/ |
| 70436 | RYAN BERGER | Navigators Global | 2026 Q1 | 2026 Q3 | 3 | 30 | 27 | None on this list | 0 | 0 | https://lda.gov/filings/public/filing/7b077098-cf19-45e1-a46c-f609c31f41de/print/ |
| 68975 | SARAH (BEATTY) ROGERS | Navigators Global | 2026 Q1 | 2026 Q3 | 3 | 30 | 28 | None on this list | 0 | 0 | https://lda.gov/filings/public/filing/7b077098-cf19-45e1-a46c-f609c31f41de/print/ |
| 70770 | MJ KENNY | Kountoupes Denham Carr & Reid | 2026 Q1 | 2026 Q3 | 3 | 27 | 26 | None on this list | 0 | 0 | https://lda.gov/filings/public/filing/53c96e3d-6604-4e42-91bb-12f51686106c/print/ |
| 65235 | DAVID PELUSO | Kountoupes Denham Carr & Reid | 2025 Q4 | 2026 Q3 | 3 | 26 | 21 | Google | 1 | 0 | https://lda.gov/filings/public/filing/53c96e3d-6604-4e42-91bb-12f51686106c/print/ |
| 23462 | TRACY SPICER | Avenue Solutions | 2026 Q2 | 2026 Q2 | 1 | 26 |  | Oracle | 1 | 0 | https://lda.gov/filings/public/filing/4ebe1bae-e70b-4df7-83d1-bd39890b565c/print/ |
| 144880 | LESLIE ZELENKO | Kountoupes Denham Carr & Reid | 2026 Q1 | 2026 Q3 | 3 | 24 | 24 | None on this list | 0 | 0 | https://lda.gov/filings/public/filing/53c96e3d-6604-4e42-91bb-12f51686106c/print/ |
| 145627 | AUSTIN AGRELLA | Aquia Group | 2025 Q1 | 2026 Q3 | 7 | 21 | 16 | Amazon; Imbue | 2 | 0 | https://lda.gov/filings/public/filing/7c921e66-2c9a-4838-afc6-82fc4633c673/print/ |
| 142229 | RYAN DATTILO | Aquia Group | 2025 Q1 | 2026 Q3 | 7 | 21 | 18 | Amazon; Imbue | 2 | 0 | https://lda.gov/filings/public/filing/7c921e66-2c9a-4838-afc6-82fc4633c673/print/ |
| 65212 | ANDY KEISER | Navigators Global | 2026 Q1 | 2026 Q3 | 3 | 20 | 17 | None on this list | 0 | 0 | https://lda.gov/filings/public/filing/7b077098-cf19-45e1-a46c-f609c31f41de/print/ |
| 64036 | STUART CHAPMAN | Thorn Run Partners | 2025 Q4 | 2026 Q3 | 4 | 18 | 16 | None on this list | 0 | 0 | https://lda.gov/filings/public/filing/d27fb382-5dd0-4b1c-9039-3a3b2c7ab9f7/print/ |
| 152567 | JAMES CARTER | Navigators Global | 2026 Q1 | 2026 Q2 | 2 | 17 |  | None on this list | 0 | 0 | https://lda.gov/filings/public/filing/e9f20834-c97d-47da-bf85-890683dca9f1/print/ |
| 154914 | HAYDEN JEWETT | Thorn Run Partners | 2025 Q4 | 2026 Q3 | 4 | 16 | 9 | None on this list | 0 | 0 | https://lda.gov/filings/public/filing/d27fb382-5dd0-4b1c-9039-3a3b2c7ab9f7/print/ |
| 151193 | SARAH BURKE | Aquia Group | 2025 Q1 | 2026 Q3 | 7 | 16 | 12 | Amazon | 1 | 0 | https://lda.gov/filings/public/filing/7c921e66-2c9a-4838-afc6-82fc4633c673/print/ |
| 32310 | CHRISTOPHER COX | Navigators Global | 2026 Q1 | 2026 Q3 | 3 | 15 | 13 | None on this list | 0 | 0 | https://lda.gov/filings/public/filing/7b077098-cf19-45e1-a46c-f609c31f41de/print/ |
| 63195 | JORDAN LACROSSE | Avenue Solutions | 2026 Q1 | 2026 Q3 | 3 | 14 | 9 | Oracle | 1 | 0 | https://lda.gov/filings/public/filing/19b2d9ce-3a3c-4892-823a-d38a680c48a7/print/ |
| 153908 | RICHARD HASELWOOD | Ballard Partners | 2026 Q2 | 2026 Q3 | 2 | 12 | 12 | Supermicro | 1 | 0 | https://lda.gov/filings/public/filing/62079cf1-23ea-4988-918e-c690b0f61217/print/ |
| 155100 | AMARYLLIS FOX KENNEDY | Ballard Partners | 2026 Q3 | 2026 Q3 | 1 | 10 | 10 | Cisco; Solidigm | 2 | 0 | https://lda.gov/filings/public/filing/62079cf1-23ea-4988-918e-c690b0f61217/print/ |
| 153161 | AUSTIN HIGGINBOTHAM | Aquia Group | 2026 Q1 | 2026 Q3 | 3 | 9 | 9 | None on this list | 0 | 0 | https://lda.gov/filings/public/filing/7c921e66-2c9a-4838-afc6-82fc4633c673/print/ |
| 96834 | JED BHUTA | Tower 19 | 2025 Q1 | 2026 Q3 | 7 | 9 | 8 | None on this list | 0 | 0 | https://lda.gov/filings/public/filing/1643d159-7d88-4054-9411-bac151815127/print/ |
| 10838 | AMY TEJRAL | Avenue Solutions | 2026 Q1 | 2026 Q3 | 3 | 8 | 4 | None on this list | 0 | 0 | https://lda.gov/filings/public/filing/19b2d9ce-3a3c-4892-823a-d38a680c48a7/print/ |
| 154391 | CAROLINE FARR | Continental Strategy | 2026 Q3 | 2026 Q3 | 1 | 6 | 6 | Applied Materials | 1 | 0 | https://lda.gov/filings/public/filing/abc974e3-a2b3-41a8-aa82-08e2fae4756c/print/ |
