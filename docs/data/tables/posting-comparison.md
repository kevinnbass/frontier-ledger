# Posting outcomes

Table `posting-comparison` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One outcome in one window of the draft study of posts on X, with counts and the published confidence interval.

Note: The posting comparison is a draft study with a separate sample.

- Rows: 9
- CSV: [posting-comparison.csv](posting-comparison.csv)
- Key: `window`, `outcome`
- Shown on the site at: no page of its own (a study table used inside analysis pages)
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| window | string | The time window of posts on X: first month, hearing week or both. |
| outcome | string | The posting outcome measured. |
| gifts_with_outcome | integer | Members with a gift who had the outcome. |
| gifts_without_outcome | integer | Members with a gift who did not. |
| no_gifts_with_outcome | integer | Members with no gift who had the outcome. |
| no_gifts_without_outcome | integer | Members with no gift who did not. |
| odds_ratio | number | Odds ratio from the draft study. |
| ci_low | number | Lower bound of the published confidence interval. |
| ci_high | number | Upper bound of the published confidence interval. |
| study_source | url | Address of the study's results row. |

## Rows

All 9 rows.

| window | outcome | gifts_with_outcome | gifts_without_outcome | no_gifts_with_outcome | no_gifts_without_outcome | odds_ratio | ci_low | ci_high | study_source |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| First month | Posted on the subject | 83 | 129 | 61 | 260 | 2.74 | 1.85 | 4.06 | https://github.com/kevinnbass/congress-nvidia-posts-anthropic-gifts/blob/4d38614a95f778aabb6dc822adfae0c09779f8a5/expected/analysis_w1/results_or.tsv#L135 |
| First month | Posted criticism | 58 | 154 | 41 | 280 | 2.57 | 1.65 | 4.02 | https://github.com/kevinnbass/congress-nvidia-posts-anthropic-gifts/blob/4d38614a95f778aabb6dc822adfae0c09779f8a5/expected/analysis_w1/results_or.tsv#L79 |
| First month | Criticism among subject posters | 58 | 25 | 41 | 20 | 1.13 | 0.56 | 2.3 | https://github.com/kevinnbass/congress-nvidia-posts-anthropic-gifts/blob/4d38614a95f778aabb6dc822adfae0c09779f8a5/expected/analysis_w1/results_or.tsv#L142 |
| Hearing week | Posted on the subject | 78 | 132 | 54 | 264 | 2.89 | 1.93 | 4.33 | https://github.com/kevinnbass/congress-nvidia-posts-anthropic-gifts/blob/4d38614a95f778aabb6dc822adfae0c09779f8a5/expected/analysis_w2/results_or.tsv#L135 |
| Hearing week | Posted criticism | 53 | 157 | 34 | 284 | 2.82 | 1.76 | 4.52 | https://github.com/kevinnbass/congress-nvidia-posts-anthropic-gifts/blob/4d38614a95f778aabb6dc822adfae0c09779f8a5/expected/analysis_w2/results_or.tsv#L79 |
| Hearing week | Criticism among subject posters | 53 | 25 | 34 | 20 | 1.25 | 0.6 | 2.58 | https://github.com/kevinnbass/congress-nvidia-posts-anthropic-gifts/blob/4d38614a95f778aabb6dc822adfae0c09779f8a5/expected/analysis_w2/results_or.tsv#L142 |
| Both windows | Posted on the subject | 104 | 106 | 84 | 234 | 2.73 | 1.89 | 3.95 | https://github.com/kevinnbass/congress-nvidia-posts-anthropic-gifts/blob/4d38614a95f778aabb6dc822adfae0c09779f8a5/expected/analysis_both/results_or.tsv#L135 |
| Both windows | Posted criticism | 74 | 136 | 56 | 262 | 2.55 | 1.7 | 3.81 | https://github.com/kevinnbass/congress-nvidia-posts-anthropic-gifts/blob/4d38614a95f778aabb6dc822adfae0c09779f8a5/expected/analysis_both/results_or.tsv#L79 |
| Both windows | Criticism among subject posters | 74 | 30 | 56 | 28 | 1.23 | 0.66 | 2.3 | https://github.com/kevinnbass/congress-nvidia-posts-anthropic-gifts/blob/4d38614a95f778aabb6dc822adfae0c09779f8a5/expected/analysis_both/results_or.tsv#L142 |
