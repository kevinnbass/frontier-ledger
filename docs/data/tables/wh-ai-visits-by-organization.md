# White House meetings by organization

Table `wh-ai-visits-by-organization` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One company, funder or policy group, with its confirmed White House meetings and the people who came, by year.

Note: A meeting with people from several organizations counts once for each, so do not add up the meetings column. The count is a floor and no measure of access, because a name match without proof is left out. Column unconfirmed_meetings says how many meetings those matches would add. Oracle, IBM, Intel, AMD and others are counted for all their business with the White House, not only AI.

- Rows: 23
- CSV: [wh-ai-visits-by-organization.csv](wh-ai-visits-by-organization.csv)
- Key: `organization`
- Shown on the site at: `#/analysis/white-house-ai-visits`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| organization_id | organizations | organization_id | 13 | 0 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| organization | string | Company, funder or policy group. |
| organization_id | id | The site’s key for the organization. Blank if it has none. |
| organization_kind | string | Company, AI funder or policy group. |
| counted | boolean | True if at least one meeting counts. |
| meetings | integer | Confirmed meetings the people came to, each once. |
| meetings_2021 | integer | Confirmed meetings in 2021. |
| meetings_2022 | integer | Confirmed meetings in 2022. |
| meetings_2023 | integer | Confirmed meetings in 2023. |
| meetings_2024 | integer | Confirmed meetings in 2024, through August. |
| persons | integer | People from the organization who came to those meetings. |
| persons_2021 | integer | People who came in 2021. |
| persons_2022 | integer | People who came in 2022. |
| persons_2023 | integer | People who came in 2023. |
| persons_2024 | integer | People who came in 2024, through August. |
| first_meeting | date | Date of the first counted meeting. Blank if none. |
| last_meeting | date | Date of the last counted meeting. Blank if none. |
| meetings_without_arrival | integer | Confirmed appointments for which the log shows neither an arrival nor a badge. Not in meetings. |
| tour_or_event_entries | integer | Confirmed entries for tours, receptions and large groups. Not in meetings. |
| unconfirmed_meetings | integer | Meetings in small groups that match a name without proof. Not in meetings. |

## Rows

All 23 rows.

| organization | organization_id | organization_kind | counted | meetings | meetings_2021 | meetings_2022 | meetings_2023 | meetings_2024 | persons | persons_2021 | persons_2022 | persons_2023 | persons_2024 | first_meeting | last_meeting | meetings_without_arrival | tour_or_event_entries | unconfirmed_meetings |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Google | google | company | true | 26 | 4 | 3 | 13 | 6 | 11 | 5 | 3 | 10 | 4 | 2021-08-25 | 2024-05-23 | 3 | 6 | 24 |
| Amazon | amazon | company | true | 21 | 2 | 0 | 9 | 10 | 14 | 3 | 0 | 10 | 11 | 2021-08-25 | 2024-08-06 | 0 | 7 | 24 |
| Meta | meta | company | true | 20 | 1 | 5 | 8 | 6 | 12 | 1 | 4 | 8 | 5 | 2021-09-08 | 2024-08-05 | 1 | 6 | 6 |
| IBM |  | company | true | 19 | 3 | 5 | 4 | 7 | 13 | 4 | 7 | 5 | 8 | 2021-05-27 | 2024-08-21 | 2 | 6 | 19 |
| Microsoft | microsoft | company | true | 16 | 4 | 0 | 10 | 2 | 6 | 2 | 0 | 5 | 2 | 2021-05-24 | 2024-07-30 | 2 | 6 | 13 |
| Intel |  | company | true | 14 | 4 | 3 | 6 | 1 | 3 | 2 | 2 | 3 | 1 | 2021-07-12 | 2024-03-07 | 1 | 12 | 7 |
| RAND Corporation | rand | policy group | true | 12 | 0 | 0 | 6 | 6 | 1 | 0 | 0 | 1 | 1 | 2023-03-09 | 2024-08-26 | 3 | 0 | 3 |
| Anthropic | anthropic | company | true | 11 | 0 | 1 | 8 | 2 | 7 | 0 | 1 | 5 | 3 | 2022-04-07 | 2024-06-26 | 0 | 0 | 6 |
| OpenAI | openai | company | true | 11 | 0 | 1 | 6 | 4 | 8 | 0 | 2 | 5 | 6 | 2022-03-30 | 2024-06-10 | 1 | 1 | 23 |
| AMD |  | company | true | 10 | 2 | 1 | 3 | 4 | 4 | 3 | 2 | 3 | 2 | 2021-07-13 | 2024-06-20 | 2 | 2 | 0 |
| Inflection AI |  | company | true | 7 | 0 | 3 | 4 | 0 | 2 | 0 | 1 | 2 | 0 | 2022-06-02 | 2023-12-21 | 2 | 1 | 0 |
| Palantir |  | company | true | 6 | 0 | 0 | 3 | 3 | 5 | 0 | 0 | 3 | 4 | 2023-05-31 | 2024-02-26 | 2 | 2 | 14 |
| Center for a New American Security | cnas | policy group | true | 5 | 1 | 0 | 0 | 4 | 1 | 1 | 0 | 0 | 1 | 2021-11-15 | 2024-08-19 | 0 | 1 | 3 |
| Nvidia | nvidia | company | true | 5 | 0 | 0 | 3 | 2 | 4 | 0 | 0 | 3 | 2 | 2023-07-17 | 2024-02-21 | 1 | 0 | 0 |
| Scale AI | scale | company | true | 4 | 0 | 1 | 3 | 0 | 3 | 0 | 1 | 3 | 0 | 2022-04-19 | 2023-09-18 | 0 | 0 | 8 |
| Center for AI Safety Action Fund | caisaf | policy group | true | 3 | 0 | 0 | 1 | 2 | 1 | 0 | 0 | 1 | 1 | 2023-11-08 | 2024-07-23 | 0 | 1 | 0 |
| Oracle |  | company | true | 3 | 0 | 0 | 2 | 1 | 5 | 0 | 0 | 3 | 2 | 2023-03-16 | 2024-04-17 | 1 | 2 | 25 |
| Center for AI Safety | cais | policy group | true | 1 | 0 | 0 | 0 | 1 | 2 | 0 | 0 | 0 | 2 | 2024-07-23 | 2024-07-23 | 0 | 0 | 1 |
| Cohere |  | company | true | 1 | 0 | 0 | 1 | 0 | 1 | 0 | 0 | 1 | 0 | 2023-09-12 | 2023-09-12 | 0 | 0 | 0 |
| METR |  | policy group | true | 1 | 0 | 0 | 0 | 1 | 2 | 0 | 0 | 0 | 2 | 2024-02-08 | 2024-02-08 | 0 | 0 | 6 |
| Schmidt Futures |  | AI funder | true | 1 | 0 | 0 | 0 | 1 | 1 | 0 | 0 | 0 | 1 | 2024-04-05 | 2024-04-05 | 0 | 0 | 0 |
| xAI | xai | company | true | 1 | 0 | 0 | 1 | 0 | 1 | 0 | 0 | 1 | 0 | 2023-09-13 | 2023-09-13 | 0 | 0 | 0 |
| Survival and Flourishing Fund |  | AI funder | false | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  |  | 1 | 0 | 0 |
