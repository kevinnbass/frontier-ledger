# AI and tech companies by number of donor lists

Table `ai-companies-by-donor-lists` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One company, with the number of donor lists that name it.

Note: Counts lists, not gifts or dollars. The companies were fixed before the lists were read.

- Rows: 14
- CSV: [ai-companies-by-donor-lists.csv](ai-companies-by-donor-lists.csv)
- Key: `company`
- Shown on the site at: `#/analysis/ai-companies-on-think-tank-donor-lists`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| company | string | Name of the company. |
| group | string | Maker of large AI models or their chips, or other chip and software company. |
| lists_naming_it | integer | Donor lists that name the company. |
| lists_read | integer | Donor lists read. |
| institutes | string | The institutes whose lists name it. |
| governors_tier | string | Tier at the National Governors Association. With several tiers, each has its printed name. |
| read_on | date | Day the lists were read. |

## Rows

All 14 rows.

| company | group | lists_naming_it | lists_read | institutes | governors_tier | read_on |
| --- | --- | --- | --- | --- | --- | --- |
| Amazon | Makes large AI models or their chips | 13 | 14 | Aspen Institute; Urban Institute; Brookings Institution; Atlantic Council; Center for Strategic and International Studies; Carnegie Endowment for International Peace; German Marshall Fund; Bipartisan Policy Center; New America; Hudson Institute; Resources for the Future; Stimson Center; Center for a New American Security | Platinum | 2026-12-25 |
| Google | Makes large AI models or their chips | 12 | 14 | Aspen Institute; Urban Institute; Brookings Institution; Atlantic Council; Center for Strategic and International Studies; Carnegie Endowment for International Peace; German Marshall Fund; Bipartisan Policy Center; New America; Hudson Institute; Peterson Institute for International Economics; Center for a New American Security | Diamond (Intersect); Platinum (Google); Silver (Waymo) | 2026-12-25 |
| Microsoft | Makes large AI models or their chips | 11 | 14 | Aspen Institute; Urban Institute; Brookings Institution; Atlantic Council; Center for Strategic and International Studies; Carnegie Endowment for International Peace; German Marshall Fund; Bipartisan Policy Center; Resources for the Future; Stimson Center; Center for a New American Security | Platinum | 2026-12-25 |
| Meta | Makes large AI models or their chips | 10 | 14 | Aspen Institute; Brookings Institution; Atlantic Council; Center for Strategic and International Studies; Carnegie Endowment for International Peace; Bipartisan Policy Center; New America; Hudson Institute; Stimson Center; Center for a New American Security | Silver | 2026-12-25 |
| Nvidia | Makes large AI models or their chips | 5 | 14 | Atlantic Council; Center for Strategic and International Studies; Bipartisan Policy Center; Stimson Center; Center for a New American Security | Silver | 2026-12-25 |
| Apple | Other chip and software companies | 4 | 14 | Aspen Institute; Center for Strategic and International Studies; Bipartisan Policy Center; New America | Not listed | 2026-12-25 |
| IBM | Other chip and software companies | 3 | 14 | Aspen Institute; Center for Strategic and International Studies; Carnegie Endowment for International Peace | Silver | 2026-12-25 |
| Intel | Other chip and software companies | 3 | 14 | Aspen Institute; German Marshall Fund; Center for a New American Security | Silver | 2026-12-25 |
| Palantir | Other chip and software companies | 3 | 14 | Atlantic Council; Center for Strategic and International Studies; Hudson Institute | Not listed | 2026-12-25 |
| Anthropic | Makes large AI models or their chips | 2 | 14 | Bipartisan Policy Center; New America | Silver | 2026-12-25 |
| OpenAI | Makes large AI models or their chips | 2 | 14 | Aspen Institute; Center for Strategic and International Studies | Diamond | 2026-12-25 |
| Oracle | Other chip and software companies | 2 | 14 | Center for Strategic and International Studies; German Marshall Fund | Not listed | 2026-12-25 |
| AMD | Other chip and software companies | 0 | 14 | None | Not listed | 2026-12-25 |
| xAI | Makes large AI models or their chips | 0 | 14 | None | Not listed | 2026-12-25 |
