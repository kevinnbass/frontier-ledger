# Groups named in Rep. Trahan’s FRONTIER Act release

Table `frontier-act-statement-groups` of Frontier Ledger. Roster as of 2026-11-26.

One row is: A group named in Rep. Trahan’s FRONTIER Act release as a speaker or a speaker’s affiliation.

Note: Rep. Trahan’s office published these quotations. Each excerpt belongs to its named speaker. Awards cover any subject. The funding table treats two Institute for Law & AI listings with different IDs but the same amount, date and title as one award. A grant does not show who paid for a statement. Zero means no matching Coefficient Giving award in these records.

- Rows: 9
- CSV: [frontier-act-statement-groups.csv](frontier-act-statement-groups.csv)
- Key: `group_id`
- Shown on the site at: `#/analysis/frontier-supporters-funding`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| organization_id | organizations | organization_id | 5 | 0 |
| funder_id | organizations | organization_id | 9 | 0 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| group_id | id | Key for this group within this table only. |
| group | string | Name of the group in the release or in the site’s funding records. |
| organization_id | id | Key in organizations for the same body. Blank if a match is missing, including the Canary Institute for AI Policy. |
| quotations_in_release | integer | Number of statements Rep. Trahan’s office attributed to the group or to people affiliated with it. |
| speakers | string | Speaker or group the release credits. Multiple names follow the excerpts in order, separated by a slash. |
| statement_words | string | Excerpts in release order, separated by a slash. At most 25 quoted words in the row. |
| statement_page | url | Address of Rep. Trahan’s FRONTIER Act release, the source of each quotation. |
| statement_date | date | Publication date printed on the release. |
| funder_id | id | Key in organizations for the grant maker whose awards the table counts. |
| funder | string | The grant maker as named in organizations. |
| coefficient_usd | usd | Total dollars awarded by Coefficient Giving on any subject in the named table. Zero where no award was found. |
| coefficient_grants | integer | Number of awards included in that total. |
| coefficient_first | date | Earliest award counted. Blank where no award was found. |
| coefficient_last | date | Latest award counted. Blank where no award was found. |
| coefficient_table | string | Source of the awards, policy-funding or ai-safety-grants. Blank where no award was found. |

## Rows

All 9 rows.

| group_id | group | organization_id | quotations_in_release | speakers | statement_words | statement_page | statement_date | funder_id | funder | coefficient_usd | coefficient_grants | coefficient_first | coefficient_last | coefficient_table |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| lawai | Institute for Law & AI | lawai | 1 | Charlie Bullock | “This is by far the best AI safety bill ever introduced, in any jurisdiction” | https://trahan.house.gov/news/documentsingle.aspx?DocumentID=3825 | 2026-07-28 | coefficient | Coefficient Giving | 12312054 | 6 | 2023-02-26 | 2026-02-24 | policy-funding |
| fathom | Fathom |  | 1 | Andrew Freedman | “The FRONTIER Act shows we can move fast and still get this right.” | https://trahan.house.gov/news/documentsingle.aspx?DocumentID=3825 | 2026-07-28 | coefficient | Coefficient Giving | 0 | 0 |  |  |  |
| abf | Alliance for a Better Future |  | 1 | Alliance for a Better Future | “FRONTIER Act, is a serious step forward.” | https://trahan.house.gov/news/documentsingle.aspx?DocumentID=3825 | 2026-07-28 | coefficient | Coefficient Giving | 0 | 0 |  |  |  |
| secureai | Alliance for Secure AI |  | 1 | Caleb Knapp | “bipartisan FRONTIER Act deserves a lot of credit here” | https://trahan.house.gov/news/documentsingle.aspx?DocumentID=3825 | 2026-07-28 | coefficient | Coefficient Giving | 0 | 0 |  |  |  |
| averi | AI Verification & Evaluation Research Institute (AVERI) | averi | 2 | AI Verification & Evaluation Research Institute (AVERI) / Nat Purser | “it's the strongest federal proposal to date” / “There’s still some improvements I’d like to see in the text” | https://trahan.house.gov/news/documentsingle.aspx?DocumentID=3825 | 2026-07-28 | coefficient | Coefficient Giving | 5000000 | 1 | 2025-08-12 | 2025-08-12 | ai-safety-grants |
| encode | Encode | encode | 1 | Nathan Calvin | “The revised FRONTIER Act is meaningfully better than GAAIA” | https://trahan.house.gov/news/documentsingle.aspx?DocumentID=3825 | 2026-07-28 | coefficient | Coefficient Giving | 0 | 0 |  |  |  |
| carnegie | Carnegie Endowment for International Peace | carnegie | 1 | Anton Leicht, a Fellow with the Carnegie Endowment’s Technology and International Affairs team | “It's a good bill—actually worth going for, I think” | https://trahan.house.gov/news/documentsingle.aspx?DocumentID=3825 | 2026-07-28 | coefficient | Coefficient Giving | 8366504 | 8 | 2015-03-01 | 2026-03-05 | policy-funding |
| fai | Foundation for American Innovation | fai | 1 | Samuel Hammond | “The FRONTIER Act gets the AI regulatory balance right” | https://trahan.house.gov/news/documentsingle.aspx?DocumentID=3825 | 2026-07-28 | coefficient | Coefficient Giving | 3690000 | 3 | 2023-06-28 | 2026-04-28 | policy-funding |
| canary | Canary Institute for AI Policy |  | 1 | Daniel Parshall, Ph.D. | “the revision shows seven weeks of actual work, with gaps closed, clocks tightened, and new teeth added.” | https://trahan.house.gov/news/documentsingle.aspx?DocumentID=3825 | 2026-07-28 | coefficient | Coefficient Giving | 0 | 0 |  |  |  |
