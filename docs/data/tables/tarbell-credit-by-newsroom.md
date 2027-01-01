# Credits to Tarbell by newsroom

Table `tarbell-credit-by-newsroom` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One newsroom where Tarbell fellows were placed, with the stories read and how many name Tarbell on the page.

Note: All counts are as of December 2026, and pages change. A story counts once per fellow. No fellow is named. Newsrooms build these pages, and a missing credit alone breaks no rule. The rows of the four newsrooms that refuse automated readers rest on saved text and page code. Do not add this table to tarbell-credit-by-cohort: the same stories stand in both.

- Rows: 31
- CSV: [tarbell-credit-by-newsroom.csv](tarbell-credit-by-newsroom.csv)
- Key: `newsroom`
- Shown on the site at: `#/analysis/tarbell-credit-31-newsrooms`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| newsroom | tarbell-by-newsroom | outlet | 16 | 15 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| newsroom | id | Name of the newsroom. |
| story_rows | integer | Stories found that a fellow wrote for the newsroom of the placement, during the fellowship. A story by two fellows, or a page filed twice, counts twice. |
| rows_read | integer | Stories whose page or saved copy could be read. |
| rows_naming_tarbell | integer | Stories read that name Tarbell in text visible without a click. A mention need not describe a fellowship. |
| share | number | Stories naming Tarbell divided by stories read, as a fraction from zero to one. Blank where none was read. |
| share_shown | string | The share as a percentage, or none read. |
| rows_not_readable | integer | Stories found but not read. |
| prints_writer_biography | string | Whether the newsroom prints a sentence about the writer with its stories: yes, no, or not seen. |
| how_read | string | story pages: saved copies or pages opened. saved text and page code: the newsroom refuses automated readers, so a zero there does not show what readers see. not in the totals: no story could be read as of December 2026. |
| rows_only_after_a_click | integer | Stories that name Tarbell only in a box that opens after a click. Not in rows_naming_tarbell. |
| rows_whose_credit_was_removed | integer | Stories whose earlier copy named Tarbell and whose page no longer does, after the newsroom rewrote a biography. A floor, because few stories have an early copy. |
| pages_read | integer | Different pages read. A page filed under two fellows counts once. |
| pages_naming_tarbell | integer | Different pages that name Tarbell in text visible without a click. |
| in_older_comparison | string | Yes if the newsroom is one of those compared in tarbell-by-newsroom. |
| as_of | string | When the pages were as counted. |
| newsroom_page | url | The newsroom’s own page on its standards or funding, or its front page. It leads to no story, because many story addresses hold a writer’s name. |

## Rows

All 31 rows.

| newsroom | story_rows | rows_read | rows_naming_tarbell | share | share_shown | rows_not_readable | prints_writer_biography | how_read | rows_only_after_a_click | rows_whose_credit_was_removed | pages_read | pages_naming_tarbell | in_older_comparison | as_of | newsroom_page |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Scientific American | 32 | 32 | 32 | 1.000000 | 100.0% | 0 | yes | story pages | 0 | 0 | 32 | 32 | yes | December 2026 | https://www.scientificamerican.com/standards-and-ethics/ |
| TechCrunch | 32 | 32 | 32 | 1.000000 | 100.0% | 0 | yes | story pages | 0 | 0 | 30 | 30 | yes | December 2026 | https://techcrunch.com/techcrunch-affiliate-monetization-standards/ |
| The Seattle Times | 17 | 17 | 17 | 1.000000 | 100.0% | 0 | yes | story pages | 0 | 0 | 17 | 17 | no | December 2026 | https://www.seattletimes.com/ |
| Science | 10 | 10 | 10 | 1.000000 | 100.0% | 0 | not seen | saved text and page code | 0 | 0 | 10 | 10 | no | December 2026 | https://www.science.org/ |
| Rest of World | 8 | 8 | 8 | 1.000000 | 100.0% | 0 | yes | story pages | 0 | 0 | 6 | 6 | no | December 2026 | https://restofworld.org/about/conflict-of-interest-policy/ |
| Transformer | 8 | 8 | 8 | 1.000000 | 100.0% | 0 | no | story pages | 0 | 0 | 8 | 8 | no | December 2026 | https://www.transformernews.ai/p/standards-and-ethics |
| Coda | 2 | 2 | 2 | 1.000000 | 100.0% | 0 | yes | story pages | 0 | 0 | 2 | 2 | no | December 2026 | https://www.codastory.com/about/our-policies/ |
| Los Angeles Times | 104 | 104 | 102 | 0.980769 | 98.1% | 0 | yes | story pages | 0 | 0 | 100 | 98 | yes | December 2026 | https://www.latimes.com/ethics |
| Defense One and Nextgov | 22 | 22 | 20 | 0.909091 | 90.9% | 0 | no | story pages | 0 | 0 | 12 | 10 | no | December 2026 | https://www.defenseone.com/about/writers-guidelines/ |
| San Francisco Standard | 23 | 23 | 18 | 0.782609 | 78.3% | 0 | no | story pages | 0 | 0 | 17 | 13 | no | December 2026 | https://sfstandard.com/ethics-standards/ |
| USA TODAY | 57 | 57 | 43 | 0.754386 | 75.4% | 0 | yes | story pages | 0 | 0 | 57 | 43 | yes | December 2026 | https://www.usatoday.com/ |
| Lawfare | 26 | 26 | 17 | 0.653846 | 65.4% | 0 | yes | story pages | 0 | 0 | 25 | 16 | no | December 2026 | https://www.lawfaremedia.org/about/editorial-guidelines |
| The Dispatch | 35 | 35 | 18 | 0.514286 | 51.4% | 0 | yes | story pages | 0 | 14 | 35 | 18 | yes | December 2026 | https://thedispatch.com/ |
| The Verge | 410 | 410 | 207 | 0.504878 | 50.5% | 0 | no | story pages | 101 | 0 | 408 | 207 | yes | December 2026 | https://www.theverge.com/ethics-statement |
| ChinaTalk | 20 | 20 | 3 | 0.150000 | 15.0% | 0 | no | story pages | 0 | 0 | 16 | 2 | no | December 2026 | https://www.chinatalk.media/about |
| Understanding AI | 25 | 25 | 2 | 0.080000 | 8.0% | 0 | no | story pages | 0 | 0 | 22 | 2 | yes | December 2026 | https://www.understandingai.org/ |
| NPR | 17 | 17 | 1 | 0.058824 | 5.9% | 0 | no | story pages | 0 | 0 | 17 | 1 | no | December 2026 | https://www.npr.org/about-npr/688413859/transparency |
| NBC News | 109 | 109 | 3 | 0.027523 | 2.8% | 0 | yes | story pages | 0 | 30 | 109 | 3 | no | December 2026 | https://www.nbcnews.com/ |
| Platformer | 69 | 69 | 1 | 0.014493 | 1.4% | 0 | no | story pages | 0 | 0 | 67 | 1 | yes | December 2026 | https://www.platformer.news/ethics/ |
| MIT Technology Review | 120 | 120 | 1 | 0.008333 | 0.8% | 0 | no | story pages | 0 | 0 | 118 | 1 | yes | December 2026 | https://www.technologyreview.com/editorial-guidelines/ |
| TIME | 357 | 357 | 0 | 0.000000 | 0.0% | 0 | no | story pages | 0 | 0 | 345 | 0 | yes | December 2026 | https://time.com/about-time/ |
| South China Morning Post | 283 | 280 | 0 | 0.000000 | 0.0% | 3 | not seen | saved text and page code | 0 | 0 | 258 | 0 | no | December 2026 | https://www.scmp.com/policies-and-standards |
| The Information | 159 | 158 | 0 | 0.000000 | 0.0% | 1 | not seen | saved text and page code | 0 | 0 | 158 | 0 | no | December 2026 | https://www.theinformation.com/about |
| The Guardian | 124 | 119 | 0 | 0.000000 | 0.0% | 5 | no | story pages | 0 | 0 | 119 | 0 | yes | December 2026 | https://www.theguardian.com/info/2016/jan/25/content-funding |
| CNBC | 29 | 29 | 0 | 0.000000 | 0.0% | 0 | no | story pages | 0 | 0 | 29 | 0 | yes | December 2026 | https://www.cnbc.com/ |
| Fortune | 26 | 26 | 0 | 0.000000 | 0.0% | 0 | yes | story pages | 0 | 0 | 24 | 0 | yes | December 2026 | https://fortune.com/ |
| Bloomberg | 23 | 22 | 0 | 0.000000 | 0.0% | 1 | not seen | saved text and page code | 0 | 0 | 22 | 0 | no | December 2026 | https://www.bloomberg.com/ |
| Newcomer | 19 | 19 | 0 | 0.000000 | 0.0% | 0 | no | story pages | 0 | 0 | 19 | 0 | no | December 2026 | https://www.newcomer.co/about |
| CBS News | 17 | 17 | 0 | 0.000000 | 0.0% | 0 | no | story pages | 15 | 0 | 8 | 0 | no | December 2026 | https://www.cbsnews.com/news/cbs-news-publishing-principles/ |
| Bureau of Investigative Journalism | 14 | 13 | 0 | 0.000000 | 0.0% | 1 | no | story pages | 0 | 0 | 13 | 0 | no | December 2026 | https://www.thebureauinvestigates.com/about-us/our-funding/ |
| Euractiv | 86 | 0 | 0 |  | none read | 86 | not seen | not in the totals | 0 | 0 | 0 | 0 | no | December 2026 | https://www.euractiv.com/ |
