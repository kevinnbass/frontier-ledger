# AI companies named in House trip forms

Table `house-trip-names` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One AI company or AI group named in the form of one trip that a technology sponsor paid for.

Note: Twelve companies and the AI groups this site covers were searched by one rule, as whole words. An agenda shows what was planned, not who met whom. Forms that are pictures were not searched, so counts are floors.

- Rows: 703
- CSV: [house-trip-names.csv](house-trip-names.csv)
- Key: `form_id`, `name`
- Shown on the site at: `#/analysis/technology-paid-trips`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| form_id | house-technology-trips | form_id | 703 | 0 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| form_id | id | Number of the trip’s travel form in the table house-technology-trips. |
| name | string | AI company or AI group named in the form. Google DeepMind counts for Google and for DeepMind. |
| name_kind | string | AI company or AI group. |
| named_as | string | One role coded per name, including sponsor, visit, speaker, listed attendee, meeting or passing mention. Sponsor can mask a visit. |
| traveler_role | string | member or staff. |
| sponsor | string | Sponsor or program grouping used here. A trip may have several sponsors. |
| program | string | What the trip was, in this site’s words. |
| place | string | Place as the Clerk’s file prints it. |
| start | date | First day in the Clerk’s index. |
| page | number | Page of the form that shows the name. Blank when only the sponsor line of the Clerk’s list was read. |
| form_url | url | The travel form at the Clerk of the House. |

## Rows

First 20 of 703 rows. The whole table is the CSV.

| form_id | name | name_kind | named_as | traveler_role | sponsor | program | place | start | page | form_url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 600009984 | Amazon | AI company | visit | staff | Women’s High Tech Coalition | Company visits | San Diego, CA | 2026-10-21 | 17 | https://disclosures-clerk.house.gov/gtimages/ST/2026/600009984.pdf |
| 600010173 | Amazon | AI company | visit | staff | Women’s High Tech Coalition | Company visits | San Diego, CA | 2026-10-21 | 10 | https://disclosures-clerk.house.gov/gtimages/ST/2026/600010012.pdf |
| 600010038 | Amazon | AI company | visit | staff | Women’s High Tech Coalition | Company visits | San Diego, CA | 2026-10-20 | 12 | https://disclosures-clerk.house.gov/gtimages/ST/2026/600010038.pdf |
| 600009827 | Microsoft | AI company | sponsor | staff | Microsoft | Visit to Microsoft | Seattle, WA | 2026-10-07 | 2 | https://disclosures-clerk.house.gov/gtimages/ST/2026/600009827.pdf |
| 600009840 | Microsoft | AI company | sponsor | staff | Microsoft | Visit to Microsoft | Redmond, WA | 2026-10-07 | 2 | https://disclosures-clerk.house.gov/gtimages/ST/2026/600009840.pdf |
| 600009848 | Microsoft | AI company | sponsor | staff | Microsoft | Visit to Microsoft | Redmond, WA | 2026-10-07 | 11 | https://disclosures-clerk.house.gov/gtimages/ST/2026/600009848.pdf |
| 600009853 | Amazon | AI company | visit | staff | ITI Institute | Technology site visits | Phoenix, AZ | 2026-10-06 | 19 | https://disclosures-clerk.house.gov/gtimages/ST/2026/600009853.pdf |
| 600009853 | Microsoft | AI company | visit | staff | ITI Institute | Technology site visits | Phoenix, AZ | 2026-10-06 | 15 | https://disclosures-clerk.house.gov/gtimages/ST/2026/600009853.pdf |
| 600009853 | Nvidia | AI company | speaker | staff | ITI Institute | Technology site visits | Phoenix, AZ | 2026-10-06 | 15 | https://disclosures-clerk.house.gov/gtimages/ST/2026/600009853.pdf |
| 600009875 | Amazon | AI company | visit | staff | ITI Institute | Technology site visits | Phoenix, AZ | 2026-10-06 | 20 | https://disclosures-clerk.house.gov/gtimages/ST/2026/600009875.pdf |
| 600009875 | Microsoft | AI company | visit | staff | ITI Institute | Technology site visits | Phoenix, AZ | 2026-10-06 | 16 | https://disclosures-clerk.house.gov/gtimages/ST/2026/600009875.pdf |
| 600009875 | Nvidia | AI company | speaker | staff | ITI Institute | Technology site visits | Phoenix, AZ | 2026-10-06 | 16 | https://disclosures-clerk.house.gov/gtimages/ST/2026/600009875.pdf |
| 600009885 | Amazon | AI company | visit | staff | ITI Institute | Technology site visits | Phoenix, AZ | 2026-10-06 | 22 | https://disclosures-clerk.house.gov/gtimages/ST/2026/600009885.pdf |
| 600009885 | Microsoft | AI company | visit | staff | ITI Institute | Technology site visits | Phoenix, AZ | 2026-10-06 | 18 | https://disclosures-clerk.house.gov/gtimages/ST/2026/600009885.pdf |
| 600009885 | Nvidia | AI company | speaker | staff | ITI Institute | Technology site visits | Phoenix, AZ | 2026-10-06 | 18 | https://disclosures-clerk.house.gov/gtimages/ST/2026/600009885.pdf |
| 600009922 | Amazon | AI company | visit | staff | ITI Institute | Technology site visits | Phoenix, AZ | 2026-10-06 | 21 | https://disclosures-clerk.house.gov/gtimages/ST/2026/600009922.pdf |
| 600009922 | Microsoft | AI company | visit | staff | ITI Institute | Technology site visits | Phoenix, AZ | 2026-10-06 | 17 | https://disclosures-clerk.house.gov/gtimages/ST/2026/600009922.pdf |
| 600009922 | Nvidia | AI company | speaker | staff | ITI Institute | Technology site visits | Phoenix, AZ | 2026-10-06 | 17 | https://disclosures-clerk.house.gov/gtimages/ST/2026/600009922.pdf |
| 600009934 | Amazon | AI company | visit | staff | ITI Institute | Technology site visits | Phoenix, AZ | 2026-10-06 | 22 | https://disclosures-clerk.house.gov/gtimages/ST/2026/600009934.pdf |
| 600009934 | Microsoft | AI company | visit | staff | ITI Institute | Technology site visits | Phoenix, AZ | 2026-10-06 | 18 | https://disclosures-clerk.house.gov/gtimages/ST/2026/600009934.pdf |
