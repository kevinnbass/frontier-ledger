# Tarbell mentions by newsroom

Table `tarbell-by-newsroom` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One newsroom in the published study of visible mentions on story pages by Tarbell fellows.

Note: Use in_entry_chart = yes for the comparison. Each story counts once per fellow. A click or page code alone does not count. Blank results indicate an exclusion or unavailable finding. See note for the reason.

- Rows: 19
- CSV: [tarbell-by-newsroom.csv](tarbell-by-newsroom.csv)
- Key: `outlet`
- Shown on the site at: `#/analysis/tarbell-by-newsroom`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| outlet | id | Name of the newsroom in the study table. |
| placement | string | Yes for a fellowship placement and no for an outlet outside the fellow’s placement. |
| stories_read | integer | Stories read, counting one record per fellow who wrote a story. Partial pages can count for coverage. The study withholds the NBC News counts here. |
| names_tarbell_on_page | integer | Stories naming Tarbell in visible text without a click. A blank means the study withheld the comparison or could not see the complete page. |
| only_in_a_box_one_click_away | integer | Stories naming Tarbell only in a box opened from the byline. Excluded from the visible count. Blank means no finding here. |
| share_on_page | number | Visible count divided by stories read, as a fraction from zero to one rounded to six decimals. Blank for every outlet outside the published chart. |
| period | string | Stories appeared during the fellowship. Pages reflect the later reading period shown. |
| in_entry_chart | string | Yes if drawn in the published comparison of placements with readable pages. No means excluded for the reason in note. |
| where_named | string | Where the study found or looked for a mention. A blank means no finding on this table. |
| note | string | Access, coverage and interpretation notes from the study. Blank means no additional note. |
| source_row | url | This newsroom in the study’s published source table at the cited revision. |

## Rows

All 19 rows.

| outlet | placement | stories_read | names_tarbell_on_page | only_in_a_box_one_click_away | share_on_page | period | in_entry_chart | where_named | note | source_row |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Scientific American | yes | 32 | 32 | 0 | 1.000000 | Published during the fellowship, pages as seen in late 2026 | yes | Author box under the story | The site refused our browser; counts rest on saved copies, which show the line in the text | https://github.com/kevinnbass/tarbell-fellowship-credit-by-outlet/blob/71d68def8acaceaefca7b181d9b5ef1c8e20a7db/TD1-tarbell-named-on-the-story-page-by-outlet/record/owner_disclosure_by_outlet.tsv#L2 |
| TechCrunch | yes | 32 | 32 | 0 | 1.000000 | Published during the fellowship, pages as seen in late 2026 | yes | Author box under the story |  | https://github.com/kevinnbass/tarbell-fellowship-credit-by-outlet/blob/71d68def8acaceaefca7b181d9b5ef1c8e20a7db/TD1-tarbell-named-on-the-story-page-by-outlet/record/owner_disclosure_by_outlet.tsv#L3 |
| Los Angeles Times | yes | 104 | 102 | 0 | 0.980769 | Published during the fellowship, pages as seen in late 2026 | yes | Author box under the story | The site refused our browser; counts rest on saved copies, which show the line in the text | https://github.com/kevinnbass/tarbell-fellowship-credit-by-outlet/blob/71d68def8acaceaefca7b181d9b5ef1c8e20a7db/TD1-tarbell-named-on-the-story-page-by-outlet/record/owner_disclosure_by_outlet.tsv#L4 |
| The Fulcrum | no | 28 | 26 | 0 |  | Published during the fellowship, pages as seen in late 2026 | no | Author line with the column | Outside the comparison because the outlet was not the fellowship placement. | https://github.com/kevinnbass/tarbell-fellowship-credit-by-outlet/blob/71d68def8acaceaefca7b181d9b5ef1c8e20a7db/TD1-tarbell-named-on-the-story-page-by-outlet/record/owner_disclosure_by_outlet.tsv#L5 |
| USA TODAY | yes | 57 | 43 | 0 | 0.754386 | Published during the fellowship, pages as seen in late 2026 | yes | Closing line under the story ("through a fellowship from the Tarbell Center") |  | https://github.com/kevinnbass/tarbell-fellowship-credit-by-outlet/blob/71d68def8acaceaefca7b181d9b5ef1c8e20a7db/TD1-tarbell-named-on-the-story-page-by-outlet/record/owner_disclosure_by_outlet.tsv#L6 |
| The Dispatch | yes | 35 | 18 | 0 | 0.514286 | Published during the fellowship, pages as seen in late 2026 | yes | Author box under the story, on about half the stories | At least 14 more showed the credit in copies from before this autumn; the line was dropped since | https://github.com/kevinnbass/tarbell-fellowship-credit-by-outlet/blob/71d68def8acaceaefca7b181d9b5ef1c8e20a7db/TD1-tarbell-named-on-the-story-page-by-outlet/record/owner_disclosure_by_outlet.tsv#L7 |
| The Verge | yes | 410 | 207 | 101 | 0.504878 | Published during the fellowship, pages as seen in late 2026 | yes | Author box on the story page | A box that opens only after a click does not count. | https://github.com/kevinnbass/tarbell-fellowship-credit-by-outlet/blob/71d68def8acaceaefca7b181d9b5ef1c8e20a7db/TD1-tarbell-named-on-the-story-page-by-outlet/record/owner_disclosure_by_outlet.tsv#L8 |
| Understanding AI | yes | 25 | 2 | 0 | 0.080000 | Published during the fellowship, pages as seen in late 2026 | yes | Story text or editor's introduction on 2 posts; on 17 only in the page code (from the writer's linked profile) | One fellow's author page named Tarbell; the other's profile did not, though an editor's introduction names Tarbell | https://github.com/kevinnbass/tarbell-fellowship-credit-by-outlet/blob/71d68def8acaceaefca7b181d9b5ef1c8e20a7db/TD1-tarbell-named-on-the-story-page-by-outlet/record/owner_disclosure_by_outlet.tsv#L9 |
| NBC News | yes |  |  |  |  | Published during the fellowship, pages as seen in late 2026 | no |  | Excluded because earlier archived pages and the later reading differ. See the full explanation in the published limits. | https://github.com/kevinnbass/tarbell-fellowship-credit-by-outlet/blob/71d68def8acaceaefca7b181d9b5ef1c8e20a7db/TD1-tarbell-named-on-the-story-page-by-outlet/record/owner_disclosure_by_outlet.tsv#L10 |
| Platformer | yes | 69 | 1 | 0 | 0.014493 | Published during the fellowship, pages as seen in late 2026 | yes | Newsletter text | The issue thanks podcast funders. It does not identify a fellowship. | https://github.com/kevinnbass/tarbell-fellowship-credit-by-outlet/blob/71d68def8acaceaefca7b181d9b5ef1c8e20a7db/TD1-tarbell-named-on-the-story-page-by-outlet/record/owner_disclosure_by_outlet.tsv#L11 |
| MIT Technology Review | yes | 124 | 1 | 0 | 0.008065 | Published during the fellowship, pages as seen in late 2026 | yes | One closing line at the end of the story text; none on the others | Three library names joined (two site names and its newsletter, The Download) | https://github.com/kevinnbass/tarbell-fellowship-credit-by-outlet/blob/71d68def8acaceaefca7b181d9b5ef1c8e20a7db/TD1-tarbell-named-on-the-story-page-by-outlet/record/owner_disclosure_by_outlet.tsv#L12 |
| TIME | yes | 358 | 0 | 0 | 0.000000 | Published during the fellowship, pages as seen in late 2026 | yes | Not shown to readers; 38 pages hold a Tarbell line in the page code | Three 2023 fellows wrote most of these; no copy of Tarbell's rule before September 2025 is held, so no rule is applied to them | https://github.com/kevinnbass/tarbell-fellowship-credit-by-outlet/blob/71d68def8acaceaefca7b181d9b5ef1c8e20a7db/TD1-tarbell-named-on-the-story-page-by-outlet/record/owner_disclosure_by_outlet.tsv#L13 |
| South China Morning Post | yes | 280 |  |  |  | Published during the fellowship, pages as seen in late 2026 | no |  | The full page was unavailable. Read coverage alone, with no finding about visible credits. | https://github.com/kevinnbass/tarbell-fellowship-credit-by-outlet/blob/71d68def8acaceaefca7b181d9b5ef1c8e20a7db/TD1-tarbell-named-on-the-story-page-by-outlet/record/owner_disclosure_by_outlet.tsv#L14 |
| The Information | yes | 158 |  |  |  | Published during the fellowship, pages as seen in late 2026 | no |  | The full page was unavailable. Read coverage alone, with no finding about visible credits. | https://github.com/kevinnbass/tarbell-fellowship-credit-by-outlet/blob/71d68def8acaceaefca7b181d9b5ef1c8e20a7db/TD1-tarbell-named-on-the-story-page-by-outlet/record/owner_disclosure_by_outlet.tsv#L15 |
| The Guardian | yes | 124 | 0 | 0 | 0.000000 | Published during the fellowship, pages as seen in late 2026 | yes | Not on the story page; the fellow's author page named Tarbell in February 2026 | The Guardian's code asks for declarations on online biographies; the author page did that during the fellowship | https://github.com/kevinnbass/tarbell-fellowship-credit-by-outlet/blob/71d68def8acaceaefca7b181d9b5ef1c8e20a7db/TD1-tarbell-named-on-the-story-page-by-outlet/record/owner_disclosure_by_outlet.tsv#L16 |
| Semafor | no | 39 | 0 | 0 |  | Published during the fellowship, pages as seen in late 2026 | no | Not shown | Outside the comparison because the outlet was not the fellowship placement. | https://github.com/kevinnbass/tarbell-fellowship-credit-by-outlet/blob/71d68def8acaceaefca7b181d9b5ef1c8e20a7db/TD1-tarbell-named-on-the-story-page-by-outlet/record/owner_disclosure_by_outlet.tsv#L17 |
| Fast Company | no | 31 | 0 | 0 |  | Published during the fellowship, pages as seen in late 2026 | no | Not shown | Outside the comparison because the outlet was not the fellowship placement. | https://github.com/kevinnbass/tarbell-fellowship-credit-by-outlet/blob/71d68def8acaceaefca7b181d9b5ef1c8e20a7db/TD1-tarbell-named-on-the-story-page-by-outlet/record/owner_disclosure_by_outlet.tsv#L18 |
| CNBC | yes | 29 | 0 | 0 | 0.000000 | Published during the fellowship, pages as seen in late 2026 | yes | Not shown on the story page | The fellow's author page names Tarbell | https://github.com/kevinnbass/tarbell-fellowship-credit-by-outlet/blob/71d68def8acaceaefca7b181d9b5ef1c8e20a7db/TD1-tarbell-named-on-the-story-page-by-outlet/record/owner_disclosure_by_outlet.tsv#L19 |
| Fortune | yes | 27 | 0 | 0 | 0.000000 | Published during the fellowship, pages as seen in late 2026 | yes | Not shown on the story page |  | https://github.com/kevinnbass/tarbell-fellowship-credit-by-outlet/blob/71d68def8acaceaefca7b181d9b5ef1c8e20a7db/TD1-tarbell-named-on-the-story-page-by-outlet/record/owner_disclosure_by_outlet.tsv#L20 |
