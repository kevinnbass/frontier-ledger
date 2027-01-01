# Gifts to a former boss

Table `former-boss-gifts` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One campaign gift by a lobbyist to a former boss in Congress.

Note: The lobbyist’s own gift as reported on form LD-203. Add only rows with yes under counted.

- Rows: 907
- CSV: [former-boss-gifts.csv](former-boss-gifts.csv)
- Key: `gift_id`
- Shown on the site at: `#/analysis/lobbyists-who-give-to-former-bosses`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| gift_id | id | Tie and number of the gift. |
| tie_id | id | Lobbyist and member. |
| lobbyist | string | Name of the lobbyist as filed. |
| member_id | id | Bioguide ID of the member of Congress. |
| member | string | Member of Congress on the November 26, 2026 roster. |
| date | date | Day of the gift. |
| amount_usd | usd | Amount of the gift. A report must name the recipient from $200 in a half year. |
| paid_to_as_filed | string | Committee or person paid, as filed. |
| honoree_as_filed | string | Person for whom the gift was made, as filed. |
| joint_fund | string | yes where the FEC lists the committee as a joint fund, which can share the money with a party committee or other candidates. |
| counted | string | no where the lobbyist was only an intern or a clerk. |
| report_url | url | The gift report at lda.gov. |

## Rows

First 20 of 907 rows. The whole table is the CSV.

| gift_id | tie_id | lobbyist | member_id | member | date | amount_usd | paid_to_as_filed | honoree_as_filed | joint_fund | counted | report_url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| martin-reiser-s001176-1 | martin-reiser-s001176 | MARTIN REISER | S001176 | Steve Scalise | 2022-03-22 | 1500.00 | STEVE SCALISE FOR CONGRESS | Steve Scalise | no | yes | https://lda.gov/filings/public/contribution/1deb9a1d-3daa-4215-a430-9a7a196a11f6/print/ |
| martin-reiser-s001176-2 | martin-reiser-s001176 | MARTIN REISER | S001176 | Steve Scalise | 2022-06-22 | 2000.00 | STEVE SCALISE FOR CONGRESS | Steve Scalise | no | yes | https://lda.gov/filings/public/contribution/1deb9a1d-3daa-4215-a430-9a7a196a11f6/print/ |
| martin-reiser-s001176-3 | martin-reiser-s001176 | MARTIN REISER | S001176 | Steve Scalise | 2022-09-01 | 2500.00 | STEVE SCALISE | Steve Scalise | no | yes | https://lda.gov/filings/public/contribution/b494720a-0543-4915-a93b-5ff4bfd7cc54/print/ |
| martin-reiser-s001176-4 | martin-reiser-s001176 | MARTIN REISER | S001176 | Steve Scalise | 2023-06-23 | 2500.00 | STEVE SCALISE | Steve Scalise | no | yes | https://lda.gov/filings/public/contribution/24032aa3-fe82-403d-8a97-69dd3d6ed02f/print/ |
| martin-reiser-s001176-5 | martin-reiser-s001176 | MARTIN REISER | S001176 | Steve Scalise | 2023-09-26 | 2500.00 | SCALISE LEADERSHIP FUND | Steve Scalise | yes | yes | https://lda.gov/filings/public/contribution/a49a53cb-7f81-496c-b8b7-74ebd6f1d700/print/ |
| martin-reiser-s001176-6 | martin-reiser-s001176 | MARTIN REISER | S001176 | Steve Scalise | 2023-11-27 | 2500.00 | SCALISE LEADERSHIP FUND | Steve Scalise | yes | yes | https://lda.gov/filings/public/contribution/a49a53cb-7f81-496c-b8b7-74ebd6f1d700/print/ |
| martin-reiser-s001176-7 | martin-reiser-s001176 | MARTIN REISER | S001176 | Steve Scalise | 2024-03-11 | 5000.00 | SCALISE LEADERSHIP FUND | Steve Scalise | yes | yes | https://lda.gov/filings/public/contribution/50c3cdba-80b5-413e-9914-b8a850fb1052/print/ |
| martin-reiser-s001176-8 | martin-reiser-s001176 | MARTIN REISER | S001176 | Steve Scalise | 2024-06-26 | 2500.00 | SCALISE LEADERSHIP FUND | Steve Scalise | yes | yes | https://lda.gov/filings/public/contribution/50c3cdba-80b5-413e-9914-b8a850fb1052/print/ |
| martin-reiser-s001176-9 | martin-reiser-s001176 | MARTIN REISER | S001176 | Steve Scalise | 2025-01-27 | 5000.00 | SCALISE LEADERSHIP FUND | Steve Scalise | yes | yes | https://lda.gov/filings/public/contribution/2ed055d9-c901-44ea-8dc0-0fb5037ef803/print/ |
| martin-reiser-s001176-10 | martin-reiser-s001176 | MARTIN REISER | S001176 | Steve Scalise | 2025-06-02 | 5000.00 | SCALISE LEADERSHIP FUND | Steve Scalise | yes | yes | https://lda.gov/filings/public/contribution/2ed055d9-c901-44ea-8dc0-0fb5037ef803/print/ |
| martin-reiser-s001176-11 | martin-reiser-s001176 | MARTIN REISER | S001176 | Steve Scalise | 2025-09-29 | 5000.00 | SCALISE LEADERSHIP FUN | Steve Scalise | yes | yes | https://lda.gov/filings/public/contribution/3cbe7d7c-704c-4f41-b56b-08b34ed15724/print/ |
| martin-reiser-s001176-12 | martin-reiser-s001176 | MARTIN REISER | S001176 | Steve Scalise | 2025-12-08 | 5000.00 | SCALISE LEADERSHIP FUND | Steve Scalise | yes | yes | https://lda.gov/filings/public/contribution/3cbe7d7c-704c-4f41-b56b-08b34ed15724/print/ |
| martin-reiser-s001176-13 | martin-reiser-s001176 | MARTIN REISER | S001176 | Steve Scalise | 2026-03-04 | 5000.00 | SCALISE LEADERSHIP FUND | Steve Scalise | yes | yes | https://lda.gov/filings/public/contribution/70892ffe-0e0f-48d5-a979-8dba5c2b83e6/print/ |
| martin-reiser-s001176-14 | martin-reiser-s001176 | MARTIN REISER | S001176 | Steve Scalise | 2026-06-08 | 5000.00 | SCALISE LEADERSHIP FUND | Steve Scalise | yes | yes | https://lda.gov/filings/public/contribution/70892ffe-0e0f-48d5-a979-8dba5c2b83e6/print/ |
| matt-bravo-s001176-1 | matt-bravo-s001176 | MATT BRAVO | S001176 | Steve Scalise | 2021-03-29 | 5000.00 | SCALISE LEADERSHIP FUND | Scalise | yes | yes | https://lda.gov/filings/public/contribution/c2146658-2143-4a2d-827f-12af7ebbf2a6/print/ |
| matt-bravo-s001176-2 | matt-bravo-s001176 | MATT BRAVO | S001176 | Steve Scalise | 2021-12-29 | 5000.00 | SCALISE LEADERSHIP FUND | Steve Scalise | yes | yes | https://lda.gov/filings/public/contribution/c8ed2e92-f377-4c6b-bd20-62ea5210c251/print/ |
| matt-bravo-s001176-3 | matt-bravo-s001176 | MATT BRAVO | S001176 | Steve Scalise | 2022-03-30 | 5000.00 | SCALISE FOR CONGRESS | Steve Scalise | no | yes | https://lda.gov/filings/public/contribution/bd90cb57-e95a-4743-b485-ab1c62b9f815/print/ |
| matt-bravo-s001176-4 | matt-bravo-s001176 | MATT BRAVO | S001176 | Steve Scalise | 2022-08-29 | 5000.00 | SCALISE LEADERSHIP FUND | Steve Scalise | yes | yes | https://lda.gov/filings/public/contribution/dff387aa-6a6d-46b1-97ff-8175d698608a/print/ |
| matt-bravo-s001176-5 | matt-bravo-s001176 | MATT BRAVO | S001176 | Steve Scalise | 2023-03-28 | 5000.00 | STEVE SCALISE | Steve Scalise | no | yes | https://lda.gov/filings/public/contribution/42689c8c-5dbf-4653-8d7f-2a05c484a0cd/print/ |
| matt-bravo-s001176-6 | matt-bravo-s001176 | MATT BRAVO | S001176 | Steve Scalise | 2023-10-02 | 5000.00 | STEVE SCALISE FOR CONGRESS | Steve Scalise | no | yes | https://lda.gov/filings/public/contribution/dc5b3e5a-a35e-4315-bbe6-12920df5ba96/print/ |
