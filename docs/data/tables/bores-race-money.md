# Outside spending in New York’s 12th District primary

Table `bores-race-money` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One committee that spent on its own for or against Alex Bores in the 2026 primary.

Note: Money spent for and against is never added together. A funder of a committee did not choose how each dollar was spent as far as the filings show.

- Rows: 5
- CSV: [bores-race-money.csv](bores-race-money.csv)
- Key: `committee_id`
- Shown on the site at: `#/analysis/bores-race-money`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| committee_id | id | FEC committee ID. |
| committee | string | Name of the committee. |
| side | string | For or against Bores. |
| spent_usd | usd | Independent spending that names Bores. No row here: two committees that named only the winner, Micah Lasher. Stand for New York PAC reported $10.8 million for Lasher, and Nuestro PAC reported $3.0 million against Lasher. By their own reports, Stand for New York PAC received $11.2 million, $11.0 million of it from Michael R. Bloomberg (March 5, May 14 and June 11, 2026). Nuestro PAC received $4.2 million for all its races of 2025 and 2026, $2.4 million of it from Somos PAC (May 28 and June 4, 2026) and $750,000 from UnidosUS Action Fund (June 17, 2026). |
| payments | integer | Number of payments that name the candidate. |
| first_payment | date | Date of the first payment. |
| last_payment | date | Date of the last payment. |
| all_spending_usd | usd | The committee’s independent spending on all candidates. |
| share_of_spending | number | Share of it that names Bores. |
| receipts_usd | usd | Everything the committee took in, by its own reports. |
| largest_funder | string | The largest source of its receipts, as the filings print it, with the employer named for a person. Forms of one name are joined. |
| largest_funder_usd | usd | What that source gave the committee, for all its races. |
| second_source | string | The second-largest source. |
| second_source_usd | usd | What the second-largest source gave. |
| third_source | string | The third-largest source. |
| third_source_usd | usd | What the third-largest source gave. |
| anthropic_people | integer | People who name Anthropic as employer and gave to the committee themselves. |
| anthropic_people_usd | usd | What those people gave. It is their own money. |
| source_committee | string | A political committee among the three largest sources, where there is one. |
| source_committee_usd | usd | Everything that source committee took in itself, for all its work. |
| behind_first_source | string | The largest source of the source committee. |
| behind_first_source_usd | usd | What it gave the source committee. |
| behind_second_source | string | The second-largest source of the source committee. |
| behind_second_source_usd | usd | What it gave the source committee. |
| behind_third_source | string | The third-largest source of the source committee. |
| behind_third_source_usd | usd | What it gave the source committee. |
| source_committee_anthropic_people | integer | People who name Anthropic as employer and gave to the source committee. |
| source_committee_anthropic_usd | usd | What those people gave the source committee. Which dollars went on is not on record. |
| candidate | string | The candidate named. |
| primary_date | date | Day of the Democratic primary. |
| candidate_votes | integer | Votes for that candidate in it. |
| winner | string | Name of the candidate who won the primary. |
| winner_votes | integer | Votes for the winner. |
| committee_url | url | The committee’s page at the FEC. |

## Rows

All 5 rows.

| committee_id | committee | side | spent_usd | payments | first_payment | last_payment | all_spending_usd | share_of_spending | receipts_usd | largest_funder | largest_funder_usd | second_source | second_source_usd | third_source | third_source_usd | anthropic_people | anthropic_people_usd | source_committee | source_committee_usd | behind_first_source | behind_first_source_usd | behind_second_source | behind_second_source_usd | behind_third_source | behind_third_source_usd | source_committee_anthropic_people | source_committee_anthropic_usd | candidate | primary_date | candidate_votes | winner | winner_votes | committee_url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| C00928374 | Jobs and Democracy PAC | For | 15034048.24 | 115 | 2026-02-17 | 2026-06-18 | 18474781.49 | 0.813761 | 21025723.37 | Public First Action | 15398985.04 | Public First | 4239000.00 | Bryson Gillette | 1037128.33 | 1 | 100000.00 | Public First | 4910100.00 | Dario Amodei (Anthropic PBC) | 1000000.00 | Public First Action | 1000000.00 | Peter Lofgren (Anthropic PBC) | 999900.00 | 6 | 3154900.00 | Alex Bores | 2026-06-23 | 37637 | Micah Lasher | 41940 | https://www.fec.gov/data/committee/C00928374/ |
| C00923417 | Think Big | Against | 8155897.68 | 56 | 2025-12-10 | 2026-08-21 | 18787298.15 | 0.434118 | 25027804.81 | Leading the Future | 24500000.00 | Ronald Conway (SV Angel) | 500000.00 | Chain Bridge Bank (interest) | 27804.81 | 0 | 0.00 | Leading the Future | 76021919.08 | a16z Capital Management | 50000000.00 | Anna Brockman | 12500000.00 | Greg Brockman (OpenAI) | 12500000.00 | 0 | 0.00 | Alex Bores | 2026-06-23 | 37637 | Micah Lasher | 41940 | https://www.fec.gov/data/committee/C00923417/ |
| C00946830 | You Can Push Back | For | 3338530.00 | 14 | 2026-04-14 | 2026-06-22 | 4315473.57 | 0.773618 | 4515911.93 | Christian Larsen (Ripple) | 4514411.93 | Rutan & Tucker | 1500.00 |  |  | 0 | 0.00 |  |  |  |  |  |  |  |  |  |  | Alex Bores | 2026-06-23 | 37637 | Micah Lasher | 41940 | https://www.fec.gov/data/committee/C00946830/ |
| C00928069 | Dream NYC | For | 2482687.65 | 37 | 2026-02-05 | 2026-06-25 | 2482687.65 | 1.000000 | 2829010.00 | Elevate America | 1150000.00 | Daniel Ziegler (Anthropic PBC) | 790000.00 | Liam Donavan | 250000.00 | 1 | 790000.00 |  |  |  |  |  |  |  |  |  |  | Alex Bores | 2026-06-23 | 37637 | Micah Lasher | 41940 | https://www.fec.gov/data/committee/C00928069/ |
| C00949487 | Guardrails Alliance | For | 284974.94 | 4 | 2026-06-03 | 2026-06-17 | 3635305.44 | 0.078391 | 4273688.24 | Guardrails Action | 2885075.20 | Way To Win Action Fund | 250000.02 | Juan Ceron Uribe (OpenAI) | 200000.00 | 0 | 0.00 |  |  |  |  |  |  |  |  |  |  | Alex Bores | 2026-06-23 | 37637 | Micah Lasher | 41940 | https://www.fec.gov/data/committee/C00949487/ |
