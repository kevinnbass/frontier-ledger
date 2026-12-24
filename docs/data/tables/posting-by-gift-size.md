# Criticism by gift size

Table `posting-by-gift-size` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One bracket of total personal gifts per member from people who named Anthropic as employer, in the draft study’s first month.

Note: The study used frozen employee totals for committees linked to members. Reposts count. The comparison among posters was added after the initial results. These observations cannot establish causation.

- Rows: 4
- CSV: [posting-by-gift-size.csv](posting-by-gift-size.csv)
- Key: `tier`
- Shown on the site at: `#/analysis/posts`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

No joins are declared for this table.

## Columns

| name | type | meaning |
| --- | --- | --- |
| tier | integer | Ordered bracket score used in the trend test, starting at zero for no recorded gift. |
| gift_bracket | string | Total net employee gifts per member in US dollars, as grouped by the draft study. |
| members | integer | Serving members in this gift bracket, including members with no saved posts. |
| subject_posters | integer | Members with a post about Nvidia, Jensen Huang or advanced chips for China under the study’s consensus rule. |
| critical_posters | integer | Members with a post both primary classifications counted as critical or hostile toward Nvidia or Jensen Huang. |
| criticism_share | number | Fraction for criticism among all members, critical_posters divided by members. |
| criticism_ci_low | number | Lower bound of the Wilson 95% interval for criticism among all members, on the fraction scale. |
| criticism_ci_high | number | Upper bound of the Wilson 95% interval for criticism among all members, on the fraction scale. |
| criticism_trend_p | number | Two-sided Cochran–Armitage trend p-value for criticism among all members across all brackets, repeated on each row. |
| criticism_url | url | Published result for criticism among all members in this bracket, at the pinned study revision. |
| among_posters_share | number | Fraction for criticism among members who posted on the topic, critical_posters divided by subject_posters. |
| among_posters_ci_low | number | Lower bound of the Wilson 95% interval for criticism among members who posted on the topic, on the fraction scale. |
| among_posters_ci_high | number | Upper bound of the Wilson 95% interval for criticism among members who posted on the topic, on the fraction scale. |
| among_posters_trend_p | number | Two-sided Cochran–Armitage trend p-value for criticism among members who posted on the topic across all brackets, repeated on each row. |
| among_posters_url | url | Published result for criticism among members who posted on the topic in this bracket, at the pinned study revision. |
| subject_share | number | Fraction for posting on the topic among all members, subject_posters divided by members. |
| subject_ci_low | number | Lower bound of the Wilson 95% interval for posting on the topic among all members, on the fraction scale. |
| subject_ci_high | number | Upper bound of the Wilson 95% interval for posting on the topic among all members, on the fraction scale. |
| subject_trend_p | number | Two-sided Cochran–Armitage trend p-value for posting on the topic among all members across all brackets, repeated on each row. |
| subject_url | url | Published result for posting on the topic among all members in this bracket, at the pinned study revision. |
| post_start | date | First day of the study’s first posting window. |
| post_end | date | Last day of the first posting window, inclusive. |
| time_zone | string | Local time zone of the posting dates. |
| gift_start | date | Earliest receipt in the frozen employee gift extract. |
| gift_end | date | Latest receipt in the frozen employee gift extract. |
| members_url | url | First-window member table at the study revision used. |
| methods_url | url | Definitions of the study population, money and statistical methods. |
| codebook_url | url | Rules for identifying posts on the topic and posts with criticism. |
| limits_url | url | Limitations in the published analysis report. |

## Rows

All 4 rows.

| tier | gift_bracket | members | subject_posters | critical_posters | criticism_share | criticism_ci_low | criticism_ci_high | criticism_trend_p | criticism_url | among_posters_share | among_posters_ci_low | among_posters_ci_high | among_posters_trend_p | among_posters_url | subject_share | subject_ci_low | subject_ci_high | subject_trend_p | subject_url | post_start | post_end | time_zone | gift_start | gift_end | members_url | methods_url | codebook_url | limits_url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 0 | $0 | 321 | 61 | 41 | 0.1277258567 | 0.09556460877 | 0.1686918662 | 0.000001566538637 | https://github.com/kevinnbass/congress-nvidia-posts-anthropic-gifts/blob/4d38614a95f778aabb6dc822adfae0c09779f8a5/expected/analysis_w1/results_dose.tsv#L2 | 0.6721311475 | 0.5472180631 | 0.776648802 | 0.7411664089 | https://github.com/kevinnbass/congress-nvidia-posts-anthropic-gifts/blob/4d38614a95f778aabb6dc822adfae0c09779f8a5/expected/analysis_w1/results_dose.tsv#L10 | 0.1900311526 | 0.1508758133 | 0.2365176533 | 0.000000005638776122 | https://github.com/kevinnbass/congress-nvidia-posts-anthropic-gifts/blob/4d38614a95f778aabb6dc822adfae0c09779f8a5/expected/analysis_w1/results_dose.tsv#L6 | 2026-10-27 | 2026-11-26 | America/Chicago | 2022-10-30 | 2026-10-29 | https://github.com/kevinnbass/congress-nvidia-posts-anthropic-gifts/blob/4d38614a95f778aabb6dc822adfae0c09779f8a5/expected/analysis_w1/member_table.tsv | https://github.com/kevinnbass/congress-nvidia-posts-anthropic-gifts/blob/4d38614a95f778aabb6dc822adfae0c09779f8a5/METHODS.md | https://github.com/kevinnbass/congress-nvidia-posts-anthropic-gifts/blob/4d38614a95f778aabb6dc822adfae0c09779f8a5/data/coding/CODEBOOK.md | https://github.com/kevinnbass/congress-nvidia-posts-anthropic-gifts/blob/4d38614a95f778aabb6dc822adfae0c09779f8a5/expected/analysis_report.md#9-limits |
| 1 | Above $0 to under $10,000 | 72 | 20 | 15 | 0.2083333333 | 0.1305205498 | 0.3156926342 | 0.000001566538637 | https://github.com/kevinnbass/congress-nvidia-posts-anthropic-gifts/blob/4d38614a95f778aabb6dc822adfae0c09779f8a5/expected/analysis_w1/results_dose.tsv#L3 | 0.75 | 0.5312991224 | 0.8881382986 | 0.7411664089 | https://github.com/kevinnbass/congress-nvidia-posts-anthropic-gifts/blob/4d38614a95f778aabb6dc822adfae0c09779f8a5/expected/analysis_w1/results_dose.tsv#L11 | 0.2777777778 | 0.1876028586 | 0.3904643293 | 0.000000005638776122 | https://github.com/kevinnbass/congress-nvidia-posts-anthropic-gifts/blob/4d38614a95f778aabb6dc822adfae0c09779f8a5/expected/analysis_w1/results_dose.tsv#L7 | 2026-10-27 | 2026-11-26 | America/Chicago | 2022-10-30 | 2026-10-29 | https://github.com/kevinnbass/congress-nvidia-posts-anthropic-gifts/blob/4d38614a95f778aabb6dc822adfae0c09779f8a5/expected/analysis_w1/member_table.tsv | https://github.com/kevinnbass/congress-nvidia-posts-anthropic-gifts/blob/4d38614a95f778aabb6dc822adfae0c09779f8a5/METHODS.md | https://github.com/kevinnbass/congress-nvidia-posts-anthropic-gifts/blob/4d38614a95f778aabb6dc822adfae0c09779f8a5/data/coding/CODEBOOK.md | https://github.com/kevinnbass/congress-nvidia-posts-anthropic-gifts/blob/4d38614a95f778aabb6dc822adfae0c09779f8a5/expected/analysis_report.md#9-limits |
| 2 | $10,000 to under $50,000 | 92 | 39 | 25 | 0.2717391304 | 0.1913577565 | 0.3704185299 | 0.000001566538637 | https://github.com/kevinnbass/congress-nvidia-posts-anthropic-gifts/blob/4d38614a95f778aabb6dc822adfae0c09779f8a5/expected/analysis_w1/results_dose.tsv#L4 | 0.641025641 | 0.4841814856 | 0.7725791454 | 0.7411664089 | https://github.com/kevinnbass/congress-nvidia-posts-anthropic-gifts/blob/4d38614a95f778aabb6dc822adfae0c09779f8a5/expected/analysis_w1/results_dose.tsv#L12 | 0.4239130435 | 0.327979849 | 0.5259455798 | 0.000000005638776122 | https://github.com/kevinnbass/congress-nvidia-posts-anthropic-gifts/blob/4d38614a95f778aabb6dc822adfae0c09779f8a5/expected/analysis_w1/results_dose.tsv#L8 | 2026-10-27 | 2026-11-26 | America/Chicago | 2022-10-30 | 2026-10-29 | https://github.com/kevinnbass/congress-nvidia-posts-anthropic-gifts/blob/4d38614a95f778aabb6dc822adfae0c09779f8a5/expected/analysis_w1/member_table.tsv | https://github.com/kevinnbass/congress-nvidia-posts-anthropic-gifts/blob/4d38614a95f778aabb6dc822adfae0c09779f8a5/METHODS.md | https://github.com/kevinnbass/congress-nvidia-posts-anthropic-gifts/blob/4d38614a95f778aabb6dc822adfae0c09779f8a5/data/coding/CODEBOOK.md | https://github.com/kevinnbass/congress-nvidia-posts-anthropic-gifts/blob/4d38614a95f778aabb6dc822adfae0c09779f8a5/expected/analysis_report.md#9-limits |
| 3 | $50,000 or more | 48 | 24 | 18 | 0.375 | 0.2521526676 | 0.5163723648 | 0.000001566538637 | https://github.com/kevinnbass/congress-nvidia-posts-anthropic-gifts/blob/4d38614a95f778aabb6dc822adfae0c09779f8a5/expected/analysis_w1/results_dose.tsv#L5 | 0.75 | 0.5510055599 | 0.8800063377 | 0.7411664089 | https://github.com/kevinnbass/congress-nvidia-posts-anthropic-gifts/blob/4d38614a95f778aabb6dc822adfae0c09779f8a5/expected/analysis_w1/results_dose.tsv#L13 | 0.5 | 0.363893305 | 0.636106695 | 0.000000005638776122 | https://github.com/kevinnbass/congress-nvidia-posts-anthropic-gifts/blob/4d38614a95f778aabb6dc822adfae0c09779f8a5/expected/analysis_w1/results_dose.tsv#L9 | 2026-10-27 | 2026-11-26 | America/Chicago | 2022-10-30 | 2026-10-29 | https://github.com/kevinnbass/congress-nvidia-posts-anthropic-gifts/blob/4d38614a95f778aabb6dc822adfae0c09779f8a5/expected/analysis_w1/member_table.tsv | https://github.com/kevinnbass/congress-nvidia-posts-anthropic-gifts/blob/4d38614a95f778aabb6dc822adfae0c09779f8a5/METHODS.md | https://github.com/kevinnbass/congress-nvidia-posts-anthropic-gifts/blob/4d38614a95f778aabb6dc822adfae0c09779f8a5/data/coding/CODEBOOK.md | https://github.com/kevinnbass/congress-nvidia-posts-anthropic-gifts/blob/4d38614a95f778aabb6dc822adfae0c09779f8a5/expected/analysis_report.md#9-limits |
