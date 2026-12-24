# Witnesses at “Winning the AI Race”

Table `winning-ai-race-witnesses` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One witness at the Senate Commerce hearing of May 8, 2025, as the printed hearing (S. Hrg. 119-143) lists them.

Note: Compiled for this site from the saved official page (sources/edition-hearings-20261219). A witness list shows who testified, not what was said; no official transcript with page numbers is saved, so no words are quoted.

- Rows: 4
- CSV: [winning-ai-race-witnesses.csv](winning-ai-race-witnesses.csv)
- Key: `key`
- Shown on the site at: `#/analysis/winning-ai-race-hearing`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| organization_key | organizations | organization_id | 2 | 0 |
| official_url | hearings | official_url | 4 | 0 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| key | id | Row key: the hearing date and the witness's last name in lower case. |
| date | date | The hearing's date as the printed hearing gives it, written YYYY-MM-DD. |
| committee | string | The full committee as the official page prints it. |
| hearing_title | string | The hearing's title as the official page prints it. |
| witness | string | The witness's name as printed, without the honorific (Mr., Dr., The Honorable). |
| witness_title | string | The witness's title and organization as the printed contents give them. |
| organization | string | The organization printed with the witness; empty when the page prints none beside a former office. |
| organization_key | id | The organization's organization_id in the site's table organizations; empty when the site has none. |
| testimony_url | url | Address of the written testimony as the official page links it; for the printed hearing, the printed hearing itself. |
| testimony_page | integer | Page of the printed hearing where the witness's prepared statement begins, as its contents give it. |
| official_url | url | Address of the official hearing page the row was read from. |

## Rows

All 4 rows.

| key | date | committee | hearing_title | witness | witness_title | organization | organization_key | testimony_url | testimony_page | official_url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 2025-05-08-altman | 2025-05-08 | Committee on Commerce, Science, and Transportation | Winning the AI Race: Strengthening U.S. Capabilities in Computing and Innovation | Sam Altman | Co-Founder and Chief Executive Officer, OpenAI | OpenAI | openai | https://www.govinfo.gov/content/pkg/CHRG-119shrg61426/html/CHRG-119shrg61426.htm | 7 | https://www.govinfo.gov/content/pkg/CHRG-119shrg61426/html/CHRG-119shrg61426.htm |
| 2025-05-08-su | 2025-05-08 | Committee on Commerce, Science, and Transportation | Winning the AI Race: Strengthening U.S. Capabilities in Computing and Innovation | Lisa Su | Chief Executive Officer and Chair, Advanced Micro Devices (AMD) | Advanced Micro Devices (AMD) |  | https://www.govinfo.gov/content/pkg/CHRG-119shrg61426/html/CHRG-119shrg61426.htm | 10 | https://www.govinfo.gov/content/pkg/CHRG-119shrg61426/html/CHRG-119shrg61426.htm |
| 2025-05-08-intrator | 2025-05-08 | Committee on Commerce, Science, and Transportation | Winning the AI Race: Strengthening U.S. Capabilities in Computing and Innovation | Michael Intrator | Co-Founder and Chief Executive Officer, CoreWeave | CoreWeave |  | https://www.govinfo.gov/content/pkg/CHRG-119shrg61426/html/CHRG-119shrg61426.htm | 14 | https://www.govinfo.gov/content/pkg/CHRG-119shrg61426/html/CHRG-119shrg61426.htm |
| 2025-05-08-smith | 2025-05-08 | Committee on Commerce, Science, and Transportation | Winning the AI Race: Strengthening U.S. Capabilities in Computing and Innovation | Brad Smith | Vice Chair and President, Microsoft Corporation | Microsoft Corporation | microsoft | https://www.govinfo.gov/content/pkg/CHRG-119shrg61426/html/CHRG-119shrg61426.htm | 22 | https://www.govinfo.gov/content/pkg/CHRG-119shrg61426/html/CHRG-119shrg61426.htm |
