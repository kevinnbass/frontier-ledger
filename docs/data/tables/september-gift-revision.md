# Historical September tallies of direct contributions

Table `september-gift-revision` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One historical edition of the direct contribution study. Both September editions counted the same ARI PAC gift to Friends of Mark Warner twice.

Note: The morning and evening totals cover the same period. Do not add them. Only positive tallies enter the ranks. Outside spending is excluded. The evening revision changed the roster. The later correction covers multiple members. See correction_url and the supporting table links. All totals and ranks remain as published in September.

- Rows: 2
- CSV: [september-gift-revision.csv](september-gift-revision.csv)
- Key: `revision`
- Shown on the site at: `#/analysis/september-gift-revision`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| edition | string | Morning edition or evening revision of the same historical tally. |
| revision_day | date | Date of the public revision in US Central time. |
| central_time | string | Central daylight time of the revision to the minute. The committed_at field includes seconds. |
| committed_at | string | Timestamp of the public commit with UTC offset, in ISO format. |
| first_cycle | year | Earlier election cycle in the contribution records. |
| last_cycle | year | Later election cycle, still open on the date of both editions. |
| roster_size | integer | Number of sitting members in the study’s stated roster, including those with no positive total. |
| line_count | integer | All signed records as counted in this historical edition, including negative entries and repeated gifts. |
| negative_lines | integer | Count of negative records already included in line_count and the dollar totals. |
| members | integer | Distinct members with a positive tally in this historical edition, the denominator for its ranks. |
| total_usd | usd | Original signed study total from people and PACs in Anthropic’s network. Both editions counted the same ARI PAC gift to Friends of Mark Warner twice. |
| warner_name | string | Member whose rank is compared, from the recipient name in both editions. |
| warner_usd | usd | Original study tally for Friends of Mark Warner. Both September editions counted the same ARI PAC gift twice. |
| warner_rank | integer | Original September rank, including the ARI PAC gift counted twice for Warner. Rank equals one plus the number of larger tallies. |
| tied_members | integer | Members with precisely Warner’s historical tally in this edition, including Warner himself. |
| revision | id | Full public repository commit identifying this edition. |
| source_url | url | Scope and method in the public README at the corresponding historical commit. |
| warner_committee | string | The sole recipient committee for Warner in both September editions. |
| warner_pac | string | PAC whose gift to Friends of Mark Warner both September editions counted twice. |
| warner_gift_day | date | Date on both election entries and on the lobbying disclosure for the same gift. |
| warner_duplicate_usd | usd | Value of the ARI PAC gift counted twice for Warner. This amount is already included twice in each historical tally. |
| correction_day | date | Date the study stopped counting the lobbying copy alongside the election entries. |
| correction_note | string | Why these original September study totals and ranks include a double count for Warner. |
| contributions_url | url | The election entries and the matching lobbying entry in this edition’s public contribution table. |
| correction_url | url | Published correction naming Warner and explaining why the lobbying disclosure repeats the gift. |
| before_url | url | Warner’s row in the wider study before the correction. The counted PAC records appear in t2_ids. |
| after_url | url | Warner’s row after the correction. The lobbying entry moved to t2_ctx_ids and the election entries stayed in t2_ids. |

## Rows

All 2 rows.

| edition | revision_day | central_time | committed_at | first_cycle | last_cycle | roster_size | line_count | negative_lines | members | total_usd | warner_name | warner_usd | warner_rank | tied_members | revision | source_url | warner_committee | warner_pac | warner_gift_day | warner_duplicate_usd | correction_day | correction_note | contributions_url | correction_url | before_url | after_url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Morning | 2026-09-25 | 10:17 AM | 2026-09-25T10:17:58-05:00 | 2024 | 2026 | 535 | 758 | 3 | 185 | 2184513.23 | Mark R. Warner | 62500.00 | 4 | 1 | 80dc57f3ad35bb5ab77bc86496ca0d2c6814ccc4 | https://github.com/kevinnbass/anthropic-network-money-congress/blob/80dc57f3ad35bb5ab77bc86496ca0d2c6814ccc4/README.md | Friends of Mark Warner | ARI PAC | 2025-06-23 | 2500.00 | 2026-11-30 | Historical study totals and ranks. Both September editions counted the same ARI PAC gift to Friends of Mark Warner twice. The study later corrected the double count. | https://github.com/kevinnbass/anthropic-network-money-congress/blob/80dc57f3ad35bb5ab77bc86496ca0d2c6814ccc4/data/contributions.csv#L493-L495 | https://github.com/kevinnbass/anthropic-network-money-congress/blob/1abad0ee86424e64b65364cd81906c026bd190f7/HISTORY.md#17ae5fe | https://github.com/kevinnbass/anthropic-network-money-congress/blob/dc633a19cca30d5df57f4498b2dacb4440c0b357/research/members_network.csv#L524 | https://github.com/kevinnbass/anthropic-network-money-congress/blob/17ae5fe80fd2ca6af46ce1db03307fe443042a8e/research/members_network.csv#L524 |
| Evening | 2026-09-25 | 6:18 PM | 2026-09-25T18:18:41-05:00 | 2024 | 2026 | 535 | 739 | 3 | 183 | 2141813.23 | Mark R. Warner | 62500.00 | 3 | 1 | 17786073c38c70994a62b1aa3d2da050e6393bd5 | https://github.com/kevinnbass/anthropic-network-money-congress/blob/17786073c38c70994a62b1aa3d2da050e6393bd5/README.md | Friends of Mark Warner | ARI PAC | 2025-06-23 | 2500.00 | 2026-11-30 | Historical study totals and ranks. Both September editions counted the same ARI PAC gift to Friends of Mark Warner twice. The study later corrected the double count. | https://github.com/kevinnbass/anthropic-network-money-congress/blob/17786073c38c70994a62b1aa3d2da050e6393bd5/data/contributions.csv#L483-L485 | https://github.com/kevinnbass/anthropic-network-money-congress/blob/1abad0ee86424e64b65364cd81906c026bd190f7/HISTORY.md#17ae5fe | https://github.com/kevinnbass/anthropic-network-money-congress/blob/dc633a19cca30d5df57f4498b2dacb4440c0b357/research/members_network.csv#L524 | https://github.com/kevinnbass/anthropic-network-money-congress/blob/17ae5fe80fd2ca6af46ce1db03307fe443042a8e/research/members_network.csv#L524 |
