# Anthropic’s PAC and lobbyists named for Anthropic

Table `posted-channels` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One gift by AnthroPAC or by a lobbyist named for Anthropic in a set.

- Rows: 14
- CSV: [posted-channels.csv](posted-channels.csv)
- Key: `set`, `date`, `giver`, `to`
- Shown on the site at: no page of its own (a study table used inside analysis pages)
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| set | id | Key of the set of cards posted on X that this row belongs to (one person per set); several keys are joined by a comma and a space. |
| channel | string | Lobbyists named for Anthropic, or Anthropic's PAC. |
| date | date | Date of the gift. |
| amount_usd | usd | Amount of the gift; a lobbyist's gift is that lobbyist's own. |
| giver | string | The giver: AnthroPAC, or the lobbyist by name. |
| firm | string | The lobbyist's firm. |
| to | string | The receiving committee. |
| link | url | Address of the filing. |
| origin | string | The research file, and line where given, from which the site read this row (a path in the research record, not an address on this site). |

## Rows

All 14 rows.

| set | channel | date | amount_usd | giver | firm | to | link | origin |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| warner | Lobbyists named for Anthropic | 2026-06-24 | 1000.00 | Amy Tejral | Avenue Solutions | Mark Warner Victory Fund | https://lda.gov/filings/public/contribution/b030ac64-ec03-4ba4-915c-8deda99a9aaa/print/ | research/money-trace-20261126/lobbyists/lob_named.tsv:483 |
| warner | Lobbyists named for Anthropic | 2026-06-24 | 1000.00 | Tracy Spicer | Avenue Solutions | Mark Warner Victory Fund | https://lda.gov/filings/public/contribution/010481c7-e826-4cdc-b788-08258b5a4d4d/print/ | research/money-trace-20261126/lobbyists/lob_named.tsv:484 |
| warner | Anthropic’s PAC | 2026-07-07 | 2500.00 | AnthroPAC |  | Friends Of Mark Warner | https://docquery.fec.gov/cgi-bin/forms/C00946111/2007147/ | research/money-trace-20261126/network/anthropac_gifts.tsv:23 |
| ricketts | Lobbyists named for Anthropic | 2026-06-30 | 1000.00 | Kate Hull | Fierce Government Relations | Pete Ricketts For Senate | https://lda.gov/filings/public/contribution/9f9a7181-d985-49f4-b7b1-5bfdb547b5e7/print/ | research/money-trace-20261126/lobbyists/lob_named.tsv:400 |
| ricketts | Anthropic’s PAC | 2026-09-25 | 2000.00 | AnthroPAC |  | Pete Ricketts For Senate | https://docquery.fec.gov/cgi-bin/forms/C00946111/2031402/ | research/money-trace-20261126/network/anthropac_gifts.tsv:58 |
| britt | Lobbyists named for Anthropic | 2023-05-03 | 250.00 | Stoney Burke | Aquia Group Inc. | Britt For Senate | https://lda.gov/filings/public/contribution/e4dffe2a-dc68-487a-8527-63c698ed6b46/print/ | research/money-trace-20261126/lobbyists/lob_named.tsv:41 |
| britt | Lobbyists named for Anthropic | 2023-06-02 | 3050.00 | Stoney Burke | Aquia Group Inc. | Britt For Senate | https://lda.gov/filings/public/contribution/e4dffe2a-dc68-487a-8527-63c698ed6b46/print/ | research/money-trace-20261126/lobbyists/lob_named.tsv:42 |
| britt | Lobbyists named for Anthropic | 2024-03-29 | 1000.00 | Stoney Burke | Aquia Group Inc. | Alabama First | https://lda.gov/filings/public/contribution/96699f26-76be-4d92-b4e8-e60f0da600c8/print/ | research/money-trace-20261126/lobbyists/lob_named.tsv:43 |
| britt | Lobbyists named for Anthropic | 2025-06-02 | 1000.00 | Stoney Burke | Aquia Group Inc. | Team Katie | https://lda.gov/filings/public/contribution/907c5b82-5384-476f-a7d9-05b47de7dee4/print/ | research/money-trace-20261126/lobbyists/lob_named.tsv:44 |
| britt | Lobbyists named for Anthropic | 2025-11-04 | 500.00 | Patrick Clifton | Fierce Government Relations | Alabama First Inc Pac | https://lda.gov/filings/public/contribution/06ea476c-c8df-400a-ad7b-a0f806e92cd9/print/ | research/money-trace-20261126/lobbyists/lob_named.tsv:45 |
| britt | Lobbyists named for Anthropic | 2025-11-04 | 3500.00 | William Kirk Blalock | Fierce Government Relations | Britt For Alabama | https://lda.gov/filings/public/contribution/7ad65371-dcc8-46ca-9203-9ed56dcc0948/print/ | research/money-trace-20261126/lobbyists/lob_named.tsv:46 |
| britt | Lobbyists named for Anthropic | 2025-12-31 | 1000.00 | Kate Hull | Fierce Government Relations | Britt For Alabama | https://lda.gov/filings/public/contribution/7f847372-b4f3-44a1-806f-d50919a52a64/print/ | research/money-trace-20261126/lobbyists/lob_named.tsv:47 |
| britt | Lobbyists named for Anthropic | 2026-06-30 | 1000.00 | Kirsten Chadwick | Fierce Government Relations | Britt For Senate | https://lda.gov/filings/public/contribution/6800b722-3478-47ca-a7a2-d88bac90f179/print/ | research/money-trace-20261126/lobbyists/lob_named.tsv:48 |
| britt | Anthropic’s PAC | 2026-09-25 | 3500.00 | AnthroPAC |  | Alabama First Pac | https://docquery.fec.gov/cgi-bin/forms/C00946111/2031402/ | research/money-trace-20261126/network/anthropac_gifts.tsv:93 |
