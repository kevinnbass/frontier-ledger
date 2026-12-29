# AI and chip companies’ gifts to state political groups

Table `ai-company-party-group-gifts` of Frontier Ledger. Roster as of 2026-11-26.

One row is: One entry of a gift from an AI or chip company to a political group that reports to the IRS, or of money paid back.

Note: Add by side: Meta’s own groups are not party groups. Money paid back is negative. Rows with counted = no are in no sum. The file is of December 20, 2026.

- Rows: 452
- CSV: [ai-company-party-group-gifts.csv](ai-company-party-group-gifts.csv)
- Key: `entry_id`
- Shown on the site at: `#/analysis/ai-company-money-to-governors-groups`
- Start of the site: [llms.txt](../../llms.txt). All tables: [directory-tables.html](../../directory-tables.html). Field guide: [README.md](../README.md). Catalog: [catalog.json](../catalog.json).

## Joins

| columns | to table | to columns | matched | unmatched |
| --- | --- | --- | --- | --- |
| company | ai-company-party-group-totals | company | 452 | 0 |

matched counts the rows whose join columns are not all blank and find a row of the other table; unmatched counts those that find none.

## Columns

| name | type | meaning |
| --- | --- | --- |
| entry_id | id | The IRS file’s own number for the entry. |
| day | date | Day of the gift or of the money paid back, as the group reports it. |
| company | id | Company or unit, under one name in every row. |
| group | string | Group that reported the entry. |
| side | string | Party whose candidates the group says it helps, by its registration with the IRS; or Meta’s own group; or a group that names neither party; or ActBlue, which passes money on. |
| amount_usd | usd | Amount as reported. Money paid back to the company is negative. |
| kind | string | Gift, In kind (goods or services) or Paid back. |
| giver_as_filed | string | Company’s name as the group wrote it. |
| group_ein | id | Tax number of the group. |
| report | id | Number of the group’s report, Form 8872. |
| counted | string | yes: in the sums for its side and company. no: in no sum, because the giver is not settled. |
| giver_open | string | What is unusual about the giver’s address: why the giver is not settled, or on what ground the gift counts. Blank for all other gifts. |
| source_url | url | IRS download page. After the # sign: the numbers of the report and the entry. |

## Rows

First 20 of 452 rows. The whole table is the CSV.

| entry_id | day | company | group | side | amount_usd | kind | giver_as_filed | group_ein | report | counted | giver_open | source_url |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 168531203 | 2026-11-16 | LinkedIn | Democratic Governors Association | Democratic | 10000.00 | Gift | LinkedIn Corporation | 521304889 | 9778691 | yes |  | https://forms.irs.gov/app/pod/dataDownload/dataDownload#9778691-168531203 |
| 168552602 | 2026-11-16 | CoreWeave | GOPAC | Republican | 15000.00 | Gift | Coreweave | 521237780 | 9778767 | yes |  | https://forms.irs.gov/app/pod/dataDownload/dataDownload#9778767-168552602 |
| 168552601 | 2026-11-16 | CoreWeave | GOPAC | Republican | 20000.00 | Gift | Coreweave | 521237780 | 9778767 | yes |  | https://forms.irs.gov/app/pod/dataDownload/dataDownload#9778767-168552601 |
| 168552600 | 2026-11-16 | CoreWeave | GOPAC | Republican | 15000.00 | Gift | Coreweave | 521237780 | 9778767 | yes |  | https://forms.irs.gov/app/pod/dataDownload/dataDownload#9778767-168552600 |
| 168552623 | 2026-11-11 | Google | GOPAC | Republican | 10000.00 | Gift | Google Inc. | 521237780 | 9778767 | yes |  | https://forms.irs.gov/app/pod/dataDownload/dataDownload#9778767-168552623 |
| 168535934 | 2026-11-10 | Meta | American Technology Excellence Project | Meta’s own | -3158000.00 | Paid back | Meta Platforms, Inc. | 394485462 | 9778709 | yes |  | https://forms.irs.gov/app/pod/dataDownload/dataDownload#9778709-168535934 |
| 168473776 | 2026-11-06 | Oracle | New Wisconsin Majority | Neither party named | 25000.00 | Gift | Oracle America, Inc. | 994319993 | 9778444 | yes |  | https://forms.irs.gov/app/pod/dataDownload/dataDownload#9778444-168473776 |
| 168532581 | 2026-11-05 | Waymo | Democratic Governors Association | Democratic | 100000.00 | Gift | Waymo LLC | 521304889 | 9778691 | yes |  | https://forms.irs.gov/app/pod/dataDownload/dataDownload#9778691-168532581 |
| 168468973 | 2026-11-05 | Meta | Republican Mayors Association | Republican | 30000.00 | Gift | Meta Platforms Inc | 933905072 | 9778358 | yes |  | https://forms.irs.gov/app/pod/dataDownload/dataDownload#9778358-168468973 |
| 168545557 | 2026-11-05 | Google | Republican Governors Association | Republican | 500.00 | Gift | GOOGLE CLIENT SERVICES | 113655877 | 9778736 | yes |  | https://forms.irs.gov/app/pod/dataDownload/dataDownload#9778736-168545557 |
| 168536040 | 2026-11-03 | Meta | Forge the Future Project | Meta’s own | -10116.00 | Paid back | Meta Platforms, Inc. | 412667041 | 9778711 | yes |  | https://forms.irs.gov/app/pod/dataDownload/dataDownload#9778711-168536040 |
| 168553044 | 2026-11-03 | Amazon | Republican Attorneys General Association | Republican | 50000.00 | Gift | AMAZON.COM SERVICES INC. | 464501717 | 9778769 | yes |  | https://forms.irs.gov/app/pod/dataDownload/dataDownload#9778769-168553044 |
| 168485121 | 2026-10-30 | Meta | Community Leaders of America | Republican | 27500.00 | Gift | META PLATFORMS INC. | 463149989 | 9778525 | yes |  | https://forms.irs.gov/app/pod/dataDownload/dataDownload#9778525-168485121 |
| 168547432 | 2026-10-30 | Intel | Republican Governors Association | Republican | 10000.00 | Gift | INTEL CORPORATION | 113655877 | 9778736 | yes |  | https://forms.irs.gov/app/pod/dataDownload/dataDownload#9778736-168547432 |
| 168515222 | 2026-10-30 | Amazon | Democratic Attorneys General Association | Democratic | 50000.00 | Gift | Amazon.com Services LLC | 134220019 | 9778647 | yes |  | https://forms.irs.gov/app/pod/dataDownload/dataDownload#9778647-168515222 |
| 168532580 | 2026-10-29 | Waymo | Democratic Governors Association | Democratic | 50000.00 | Gift | Waymo LLC | 521304889 | 9778691 | yes |  | https://forms.irs.gov/app/pod/dataDownload/dataDownload#9778691-168532580 |
| 168546313 | 2026-10-29 | Microsoft | Republican Governors Association | Republican | 125000.00 | Gift | MICROSOFT CORPORATION, | 113655877 | 9778736 | yes |  | https://forms.irs.gov/app/pod/dataDownload/dataDownload#9778736-168546313 |
| 168490332 | 2026-10-29 | Meta | Democratic Legislative Campaign Committee | Democratic | 25000.00 | Gift | Meta Platforms | 521870839 | 9778532 | yes |  | https://forms.irs.gov/app/pod/dataDownload/dataDownload#9778532-168490332 |
| 168490331 | 2026-10-29 | Meta | Democratic Legislative Campaign Committee | Democratic | 100000.00 | Gift | Meta Platforms | 521870839 | 9778532 | yes |  | https://forms.irs.gov/app/pod/dataDownload/dataDownload#9778532-168490331 |
| 168552624 | 2026-10-28 | Google | GOPAC | Republican | 100000.00 | Gift | Google Inc. | 521237780 | 9778767 | yes |  | https://forms.irs.gov/app/pod/dataDownload/dataDownload#9778767-168552624 |
