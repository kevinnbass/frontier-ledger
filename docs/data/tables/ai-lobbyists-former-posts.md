# Lobbyists with past government posts

Table `ai-lobbyists-former-posts` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One company, with the people named as its lobbyists and how many list a covered government post.

Note: People are counted once a company by first and last name. The office columns overlap. A blank post on a report does not show that a person never held one. The first row counts each person once across companies, so companies must not be added.

- Rows: 27
- CSV: [ai-lobbyists-former-posts.csv](ai-lobbyists-former-posts.csv)
- Key: `company`
- Shown on the site at: `#/analysis/ai-lobbyists-former-posts`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| company | ai-lobbying-growth | company | 26 | 1 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| company | string | Company, or All companies with each person counted once. |
| lobbyists | integer | People named as lobbyists for it, 2021 Q1 to 2026 Q3. |
| with_post | integer | Those with a covered government post stated on a report. |
| share_percent | number | With a post, per 100 people, one decimal. |
| with_post_on_reports_since_2021 | integer | Those with a post stated on a quarterly report for 2021 Q1 or later, without registrations and older reports. |
| only_internships | integer | Those whose stated posts are all internships. Part of with_post. |
| own_staff | integer | People named on the company’s or its units’ own reports. |
| own_staff_with_post | integer | Those with a stated post. |
| outside | integer | People named only by outside firms. |
| outside_with_post | integer | Those with a stated post. |
| post_congress | integer | People whose listed posts name Congress. The office columns overlap. |
| post_white_house | integer | People whose listed posts name the White House or an office of the president. The office columns overlap. |
| post_commerce | integer | People whose listed posts name the Commerce Department or its bureaus. The office columns overlap. |
| post_defense | integer | People whose listed posts name the Defense Department or a military service. The office columns overlap. |
| post_state | integer | People whose listed posts name the State Department. The office columns overlap. |
| post_treasury | integer | People whose listed posts name the Treasury. The office columns overlap. |
| post_justice | integer | People whose listed posts name the Justice Department. The office columns overlap. |
| post_homeland_security | integer | People whose listed posts name Homeland Security. The office columns overlap. |
| post_other | integer | People whose posts match no office rule. |

## Rows

All 27 rows.

| company | lobbyists | with_post | share_percent | with_post_on_reports_since_2021 | only_internships | own_staff | own_staff_with_post | outside | outside_with_post | post_congress | post_white_house | post_commerce | post_defense | post_state | post_treasury | post_justice | post_homeland_security | post_other |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| All companies | 1220 | 966 | 79.2 | 685 | 12 | 283 | 200 | 937 | 766 | 915 | 100 | 26 | 20 | 10 | 22 | 12 | 11 | 13 |
| Amazon | 221 | 189 | 85.5 | 122 | 2 | 54 | 46 | 167 | 143 | 182 | 20 | 7 | 3 | 2 | 2 | 2 | 2 | 2 |
| Google | 195 | 154 | 79.0 | 108 | 4 | 28 | 22 | 167 | 132 | 144 | 10 | 3 | 2 | 0 | 3 | 1 | 5 | 6 |
| Microsoft | 189 | 149 | 78.8 | 87 | 1 | 30 | 18 | 159 | 131 | 141 | 17 | 2 | 1 | 1 | 1 | 2 | 1 | 1 |
| Meta | 131 | 114 | 87.0 | 60 | 0 | 20 | 19 | 111 | 95 | 110 | 10 | 5 | 0 | 0 | 1 | 1 | 1 | 0 |
| Oracle | 126 | 103 | 81.7 | 60 | 0 | 14 | 8 | 112 | 95 | 94 | 16 | 2 | 2 | 1 | 2 | 1 | 3 | 0 |
| Apple | 99 | 89 | 89.9 | 51 | 2 | 11 | 10 | 88 | 79 | 83 | 13 | 2 | 0 | 0 | 4 | 2 | 0 | 0 |
| Palantir | 105 | 89 | 84.8 | 72 | 1 | 8 | 7 | 97 | 82 | 82 | 11 | 2 | 7 | 2 | 3 | 1 | 0 | 1 |
| Intel | 90 | 72 | 80.0 | 53 | 0 | 19 | 12 | 71 | 60 | 69 | 8 | 2 | 0 | 0 | 2 | 2 | 2 | 0 |
| Anduril | 72 | 65 | 90.3 | 42 | 0 | 8 | 8 | 64 | 57 | 63 | 3 | 1 | 4 | 0 | 0 | 0 | 1 | 1 |
| AMD | 63 | 56 | 88.9 | 25 | 0 | 7 | 5 | 56 | 51 | 54 | 4 | 2 | 1 | 2 | 1 | 0 | 0 | 0 |
| SpaceX | 78 | 54 | 69.2 | 38 | 0 | 8 | 3 | 70 | 51 | 51 | 5 | 1 | 4 | 0 | 0 | 1 | 0 | 1 |
| IBM | 83 | 52 | 62.7 | 27 | 0 | 27 | 5 | 56 | 47 | 50 | 2 | 2 | 1 | 1 | 1 | 0 | 0 | 0 |
| Scale AI | 58 | 49 | 84.5 | 27 | 0 | 5 | 5 | 53 | 44 | 48 | 2 | 1 | 0 | 0 | 0 | 0 | 0 | 1 |
| Andreessen Horowitz | 51 | 47 | 92.2 | 27 | 0 | 6 | 6 | 45 | 41 | 46 | 6 | 1 | 0 | 1 | 0 | 0 | 0 | 1 |
| Salesforce | 60 | 45 | 75.0 | 29 | 1 | 4 | 3 | 56 | 42 | 42 | 2 | 2 | 2 | 0 | 1 | 0 | 0 | 3 |
| Anthropic | 46 | 38 | 82.6 | 29 | 0 | 10 | 10 | 36 | 28 | 29 | 11 | 2 | 0 | 1 | 3 | 1 | 0 | 3 |
| Nvidia | 37 | 31 | 83.8 | 19 | 1 | 6 | 5 | 31 | 26 | 30 | 5 | 1 | 0 | 0 | 1 | 0 | 1 | 0 |
| OpenAI | 33 | 27 | 81.8 | 22 | 0 | 6 | 5 | 27 | 22 | 26 | 3 | 2 | 0 | 0 | 0 | 2 | 0 | 0 |
| Americans for Responsible Innovation | 22 | 18 | 81.8 | 11 | 0 | 7 | 5 | 15 | 13 | 17 | 4 | 0 | 0 | 1 | 0 | 0 | 0 | 0 |
| Cohere | 19 | 13 | 68.4 | 4 | 1 | 0 | 0 | 19 | 13 | 13 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| CoreWeave | 18 | 11 | 61.1 | 4 | 1 | 3 | 0 | 15 | 11 | 11 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 |
| Center for AI Safety Action Fund | 12 | 10 | 83.3 | 2 | 0 | 2 | 1 | 10 | 9 | 9 | 2 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Databricks | 11 | 10 | 90.9 | 3 | 0 | 0 | 0 | 11 | 10 | 10 | 2 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| xAI | 9 | 6 | 66.7 | 6 | 0 | 3 | 1 | 6 | 5 | 6 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Hugging Face | 6 | 5 | 83.3 | 1 | 0 | 0 | 0 | 6 | 5 | 5 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 |
| Encode AI | 6 | 4 | 66.7 | 2 | 0 | 2 | 0 | 4 | 4 | 4 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 |
