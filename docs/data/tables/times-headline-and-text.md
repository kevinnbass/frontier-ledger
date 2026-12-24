# The Times headline and the article

Table `times-headline-and-text` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One statement tagged SPY in a Times report, with the study’s classification.

Note: A statement can address different aspects of an allegation. The classification describes how the article reports each aspect. A speaker can recur. The study’s automated coding had no line-by-line human check. Its article date can differ from the date of a later revision or a post. [Public study](https://github.com/kevinnbass/huang-claims-who-said-what/tree/211321854e3633106bd0767efac2187c58f0b8bb). SHA-256 of claims_public.tsv is 631f95ecf799dc20873c5903d13fbca5e2b6ec754e7054ab801b72967cb9bd30.

- Rows: 25
- CSV: [times-headline-and-text.csv](times-headline-and-text.csv)
- Key: `source_line`
- Shown on the site at: `#/analysis/times-headline-and-text`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| group_key | huang-claims-by-day | key | 25 | 0 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| source_line | integer | Line in the public claims_public.tsv file, counting the header as line 1. |
| article_date | date | Day assigned by the coding study. A saved article can include later edits. |
| source | string | Outlet in the study’s source column. |
| kind | string | The study uses paper:news for a news article in a newspaper it tracked. |
| claim | string | SPY is the study’s topic tag for an intelligence allegation, including discussion of evidence and assessments. |
| where_in_it | string | Position assigned by the study. The values are headline, top for near the beginning, and body. |
| aspect | string | Main topic of the statement. The codes is_spy, recruited, us_judgment, what_passed, huang_knew and evidence refer to the allegation itself, recruitment, a U.S. assessment, information at issue, prior knowledge or warning, and evidence. |
| how_stated | string | The study codes an unqualified statement as asserts, a qualified one as hedged and a mention without a judgment as context. Other codes are question, disputes, denial and declined for no comment or reply. |
| who_says_it | string | Attribution code. outlet_own_voice means the outlet in its own words. The other codes are unnamed_source, named_person and document. |
| group_key | id | The corresponding key in huang-claims-by-day. It combines date, intelligence, how_stated, who_says_it and kind with a vertical bar. |
| study_row | url | Link to this classification in the pinned public coding study. |

## Rows

All 25 rows.

| source_line | article_date | source | kind | claim | where_in_it | aspect | how_stated | who_says_it | group_key | study_row |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 11716 | 2026-11-13 | The New York Times | paper:news | SPY | headline | is_spy | question | outlet_own_voice | 2026-11-13\|intelligence\|question\|outlet_own_voice\|paper:news | https://github.com/kevinnbass/huang-claims-who-said-what/blob/211321854e3633106bd0767efac2187c58f0b8bb/claims_public.tsv?plain=1#L11716 |
| 11717 | 2026-11-13 | The New York Times | paper:news | SPY | top | us_judgment | hedged | unnamed_source | 2026-11-13\|intelligence\|hedged\|unnamed_source\|paper:news | https://github.com/kevinnbass/huang-claims-who-said-what/blob/211321854e3633106bd0767efac2187c58f0b8bb/claims_public.tsv?plain=1#L11717 |
| 11718 | 2026-11-13 | The New York Times | paper:news | SPY | top | us_judgment | context | unnamed_source | 2026-11-13\|intelligence\|context\|unnamed_source\|paper:news | https://github.com/kevinnbass/huang-claims-who-said-what/blob/211321854e3633106bd0767efac2187c58f0b8bb/claims_public.tsv?plain=1#L11718 |
| 11719 | 2026-11-13 | The New York Times | paper:news | SPY | top | is_spy | hedged | unnamed_source | 2026-11-13\|intelligence\|hedged\|unnamed_source\|paper:news | https://github.com/kevinnbass/huang-claims-who-said-what/blob/211321854e3633106bd0767efac2187c58f0b8bb/claims_public.tsv?plain=1#L11719 |
| 11720 | 2026-11-13 | The New York Times | paper:news | SPY | top | us_judgment | context | unnamed_source | 2026-11-13\|intelligence\|context\|unnamed_source\|paper:news | https://github.com/kevinnbass/huang-claims-who-said-what/blob/211321854e3633106bd0767efac2187c58f0b8bb/claims_public.tsv?plain=1#L11720 |
| 11721 | 2026-11-13 | The New York Times | paper:news | SPY | top | what_passed | hedged | outlet_own_voice | 2026-11-13\|intelligence\|hedged\|outlet_own_voice\|paper:news | https://github.com/kevinnbass/huang-claims-who-said-what/blob/211321854e3633106bd0767efac2187c58f0b8bb/claims_public.tsv?plain=1#L11721 |
| 11722 | 2026-11-13 | The New York Times | paper:news | SPY | body | is_spy | context | outlet_own_voice | 2026-11-13\|intelligence\|context\|outlet_own_voice\|paper:news | https://github.com/kevinnbass/huang-claims-who-said-what/blob/211321854e3633106bd0767efac2187c58f0b8bb/claims_public.tsv?plain=1#L11722 |
| 11723 | 2026-11-13 | The New York Times | paper:news | SPY | body | us_judgment | disputes | named_person | 2026-11-13\|intelligence\|disputes\|named_person\|paper:news | https://github.com/kevinnbass/huang-claims-who-said-what/blob/211321854e3633106bd0767efac2187c58f0b8bb/claims_public.tsv?plain=1#L11723 |
| 11724 | 2026-11-13 | The New York Times | paper:news | SPY | body | what_passed | hedged | outlet_own_voice | 2026-11-13\|intelligence\|hedged\|outlet_own_voice\|paper:news | https://github.com/kevinnbass/huang-claims-who-said-what/blob/211321854e3633106bd0767efac2187c58f0b8bb/claims_public.tsv?plain=1#L11724 |
| 11725 | 2026-11-13 | The New York Times | paper:news | SPY | body | us_judgment | disputes | named_person | 2026-11-13\|intelligence\|disputes\|named_person\|paper:news | https://github.com/kevinnbass/huang-claims-who-said-what/blob/211321854e3633106bd0767efac2187c58f0b8bb/claims_public.tsv?plain=1#L11725 |
| 11726 | 2026-11-13 | The New York Times | paper:news | SPY | body | is_spy | context | named_person | 2026-11-13\|intelligence\|context\|named_person\|paper:news | https://github.com/kevinnbass/huang-claims-who-said-what/blob/211321854e3633106bd0767efac2187c58f0b8bb/claims_public.tsv?plain=1#L11726 |
| 11727 | 2026-11-13 | The New York Times | paper:news | SPY | body | is_spy | context | named_person | 2026-11-13\|intelligence\|context\|named_person\|paper:news | https://github.com/kevinnbass/huang-claims-who-said-what/blob/211321854e3633106bd0767efac2187c58f0b8bb/claims_public.tsv?plain=1#L11727 |
| 11728 | 2026-11-13 | The New York Times | paper:news | SPY | body | us_judgment | hedged | unnamed_source | 2026-11-13\|intelligence\|hedged\|unnamed_source\|paper:news | https://github.com/kevinnbass/huang-claims-who-said-what/blob/211321854e3633106bd0767efac2187c58f0b8bb/claims_public.tsv?plain=1#L11728 |
| 11729 | 2026-11-13 | The New York Times | paper:news | SPY | body | evidence | context | outlet_own_voice | 2026-11-13\|intelligence\|context\|outlet_own_voice\|paper:news | https://github.com/kevinnbass/huang-claims-who-said-what/blob/211321854e3633106bd0767efac2187c58f0b8bb/claims_public.tsv?plain=1#L11729 |
| 11730 | 2026-11-13 | The New York Times | paper:news | SPY | body | evidence | asserts | document | 2026-11-13\|intelligence\|asserts\|document\|paper:news | https://github.com/kevinnbass/huang-claims-who-said-what/blob/211321854e3633106bd0767efac2187c58f0b8bb/claims_public.tsv?plain=1#L11730 |
| 11731 | 2026-11-13 | The New York Times | paper:news | SPY | body | huang_knew | denial | named_person | 2026-11-13\|intelligence\|denial\|named_person\|paper:news | https://github.com/kevinnbass/huang-claims-who-said-what/blob/211321854e3633106bd0767efac2187c58f0b8bb/claims_public.tsv?plain=1#L11731 |
| 11732 | 2026-11-13 | The New York Times | paper:news | SPY | body | is_spy | declined | named_person | 2026-11-13\|intelligence\|declined\|named_person\|paper:news | https://github.com/kevinnbass/huang-claims-who-said-what/blob/211321854e3633106bd0767efac2187c58f0b8bb/claims_public.tsv?plain=1#L11732 |
| 11733 | 2026-11-13 | The New York Times | paper:news | SPY | body | us_judgment | declined | named_person | 2026-11-13\|intelligence\|declined\|named_person\|paper:news | https://github.com/kevinnbass/huang-claims-who-said-what/blob/211321854e3633106bd0767efac2187c58f0b8bb/claims_public.tsv?plain=1#L11733 |
| 11734 | 2026-11-13 | The New York Times | paper:news | SPY | body | recruited | asserts | unnamed_source | 2026-11-13\|intelligence\|asserts\|unnamed_source\|paper:news | https://github.com/kevinnbass/huang-claims-who-said-what/blob/211321854e3633106bd0767efac2187c58f0b8bb/claims_public.tsv?plain=1#L11734 |
| 11735 | 2026-11-13 | The New York Times | paper:news | SPY | body | is_spy | hedged | unnamed_source | 2026-11-13\|intelligence\|hedged\|unnamed_source\|paper:news | https://github.com/kevinnbass/huang-claims-who-said-what/blob/211321854e3633106bd0767efac2187c58f0b8bb/claims_public.tsv?plain=1#L11735 |
| 11736 | 2026-11-13 | The New York Times | paper:news | SPY | body | us_judgment | asserts | unnamed_source | 2026-11-13\|intelligence\|asserts\|unnamed_source\|paper:news | https://github.com/kevinnbass/huang-claims-who-said-what/blob/211321854e3633106bd0767efac2187c58f0b8bb/claims_public.tsv?plain=1#L11736 |
| 11737 | 2026-11-13 | The New York Times | paper:news | SPY | body | evidence | asserts | unnamed_source | 2026-11-13\|intelligence\|asserts\|unnamed_source\|paper:news | https://github.com/kevinnbass/huang-claims-who-said-what/blob/211321854e3633106bd0767efac2187c58f0b8bb/claims_public.tsv?plain=1#L11737 |
| 11738 | 2026-11-13 | The New York Times | paper:news | SPY | body | evidence | asserts | unnamed_source | 2026-11-13\|intelligence\|asserts\|unnamed_source\|paper:news | https://github.com/kevinnbass/huang-claims-who-said-what/blob/211321854e3633106bd0767efac2187c58f0b8bb/claims_public.tsv?plain=1#L11738 |
| 11739 | 2026-11-13 | The New York Times | paper:news | SPY | body | what_passed | hedged | outlet_own_voice | 2026-11-13\|intelligence\|hedged\|outlet_own_voice\|paper:news | https://github.com/kevinnbass/huang-claims-who-said-what/blob/211321854e3633106bd0767efac2187c58f0b8bb/claims_public.tsv?plain=1#L11739 |
| 11740 | 2026-11-13 | The New York Times | paper:news | SPY | body | is_spy | context | outlet_own_voice | 2026-11-13\|intelligence\|context\|outlet_own_voice\|paper:news | https://github.com/kevinnbass/huang-claims-who-said-what/blob/211321854e3633106bd0767efac2187c58f0b8bb/claims_public.tsv?plain=1#L11740 |
