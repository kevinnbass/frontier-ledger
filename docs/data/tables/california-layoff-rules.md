# Rules and side numbers of California layoff notices

Table `california-layoff-rules` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One number of the rule or of the state’s list, with the words or lines it rests on.

Note: Read on Dec. 25, 2026.

- Rows: 8
- CSV: [california-layoff-rules.csv](california-layoff-rules.csv)
- Key: `rule_id`
- Shown on the site at: `#/analysis/tech-layoff-notices-in-california`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| rule_id | id | Short name of the number. |
| what | string | What the number means. |
| value | integer | The number itself. |
| words_of_the_state | string | The state’s own words, or its lines the number rests on. |
| url | url | The state’s page or file. |

## Rows

All 8 rows.

| rule_id | what | value | words_of_the_state | url |
| --- | --- | --- | --- | --- |
| size | Full-time and part-time employees a site has or had in the last year, at least | 75 | Applicable to a “covered establishment” that employs or has employed in the preceding 12 months, 75 or more full and part-time employees. | https://edd.ca.gov/en/jobs_and_training/Layoff_Services_WARN |
| layoff | Employees laid off at one site, at least | 50 | A layoff of 50 or more employees within a 30-day period at one employment site | https://edd.ca.gov/en/jobs_and_training/Layoff_Services_WARN |
| period | Days in which they are laid off | 30 | A layoff of 50 or more employees within a 30-day period at one employment site | https://edd.ca.gov/en/jobs_and_training/Layoff_Services_WARN |
| ahead | Days before the layoff that the notice is due | 60 | employers must provide written notice that includes all required information at least 60 days before a mass layoff, closure, or relocation occurs | https://edd.ca.gov/en/jobs_and_training/Layoff_Services_WARN |
| move | Miles from which a move of a site needs a notice | 100 | Relocation of at least 100 miles affecting any amount of employees. | https://edd.ca.gov/en/jobs_and_training/Layoff_Services_WARN |
| ai | Year from which a notice must say more if AI or automation is the cause | 2027 | New for 2027: Senate Bill (SB 951) requires employers to provide additional information in WARN Notices when layoffs, terminations, or relocations are caused by Artificial Intelligence (AI) systems or other automated technologies. | https://edd.ca.gov/en/jobs_and_training/Layoff_Services_WARN |
| list-over | Workers by which the lines for July 2022 to June 2023 exceed the state’s own total | 52 | Total 888 90,693 | https://edd.ca.gov/siteassets/files/jobs_and_training/warn/warn-report-for-7-1-2022-to-06-30-2023.pdf |
| verily | Workers in the notices of Verily, which are not counted for Google | 177 | Verily Life Sciences LLC, notice of 2023-01-11: 119; Verily Health Inc., notice of 2026-06-08: 58 | https://edd.ca.gov/en/jobs_and_training/Layoff_Services_WARN |
