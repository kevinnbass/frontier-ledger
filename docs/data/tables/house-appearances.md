# Three House committees

Table `house-appearances` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One testimony or closed roundtable at one of three House committees.

- Rows: 3
- CSV: [house-appearances.csv](house-appearances.csv)
- Key: `chair_id`
- Shown on the site at: no page of its own (a study table used inside analysis pages)
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| chair_id | members | bioguide | 3 | 0 |
| committee | panels | code | 3 | 0 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| chair_id | id | Bioguide ID of the committee chair. |
| chair | string | The chair's name. |
| committee | id | Code of the committee. |
| type | string | Testimony or roundtable. |
| date | date | Date of the testimony or roundtable. |
| context | string | What happened at the testimony or roundtable, in the site's words. |
| source | url | Address of the source. |

## Rows

All 3 rows.

| chair_id | chair | committee | type | date | context | source |
| --- | --- | --- | --- | --- | --- | --- |
| M001199 | Brian J. Mast | FA00 | roundtable | 2025-03-11 | Brian Mast hosted a closed committee roundtable with Anthropic CEO Dario Amodei on DeepSeek, export controls and competition in AI. The House recap lists topics without giving a transcript. | https://www.majorityleader.gov/news/documentsingle.aspx?DocumentID=4453 |
| M001194 | John R. Moolenaar | ZS00 | testimony | 2025-06-25 | John Moolenaar presided when Jack Clark, Anthropic’s co-founder and head of policy, testified. Clark called for stronger controls on exports of advanced semiconductors to China. | https://docs.house.gov/meetings/ZS/ZS00/20250625/118428/HHRG-119-ZS00-Wstate-ClarkJ-20250625.pdf |
| C001087 | Eric A. "Rick" Crawford | IG00 | testimony | 2026-07-21 | The Intelligence Committee listed Ben Buchanan with Johns Hopkins. His written statement disclosed outside advisory work for companies including Anthropic. | https://docs.house.gov/meetings/IG/IG00/20260721/119472/HHRG-119-IG00-Wstate-BuchananB-20260721.pdf |
